<?php

declare(strict_types=1);

namespace Qasre\Controllers;

use Qasre\Config\Database;
use Qasre\Support\Csrf;
use Qasre\Support\Http;
use Qasre\Support\JsonResponse;
use Throwable;

final class OrderController
{
    public function handle(): never
    {
        if (Http::method() === 'GET') {
            $this->track();
        }
        Http::requireMethod('POST');
        Csrf::validateRequest();
        $this->store();
    }

    private function store(): never
    {
        $body = Http::jsonBody();
        $customer = is_array($body['customer'] ?? null) ? $body['customer'] : [];
        $address = is_array($body['address'] ?? null) ? $body['address'] : [];
        $items = is_array($body['items'] ?? null) ? $body['items'] : [];

        $name = Http::cleanString($customer['name'] ?? '', 160);
        $mobile = Http::normalizeDigits(Http::cleanString($customer['mobile'] ?? '', 30));
        $email = Http::cleanString($customer['email'] ?? '', 190);
        $province = Http::cleanString($address['province'] ?? '', 100);
        $city = Http::cleanString($address['city'] ?? '', 100);
        $postalCode = Http::normalizeDigits(Http::cleanString($address['postal_code'] ?? '', 20));
        $fullAddress = Http::cleanString($address['address'] ?? '', 1000);
        $deliveryNote = Http::cleanString($address['delivery_note'] ?? '', 500);

        if ($name === '' || !preg_match('/^09\d{9}$/', $mobile)) {
            JsonResponse::error('نام و شماره موبایل معتبر را وارد کنید.', 422);
        }
        if ($province === '' || $city === '' || !preg_match('/^\d{10}$/', $postalCode) || $fullAddress === '') {
            JsonResponse::error('استان، شهر، کد پستی ده‌رقمی و نشانی کامل الزامی است.', 422);
        }
        if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            JsonResponse::error('نشانی ایمیل معتبر نیست.', 422);
        }
        if (count($items) < 1 || count($items) > 30) {
            JsonResponse::error('سبد خرید خالی یا دارای تعداد کالای نامعتبر است.', 422);
        }

        try {
            $pdo = Database::connection();
            $pdo->beginTransaction();
            $preparedItems = [];
            $seenProductIds = [];
            $subtotal = 0;
            $findProduct = $pdo->prepare('SELECT id, sku, name, price, stock FROM products WHERE id = :id AND is_active = 1 FOR UPDATE');

            foreach ($items as $item) {
                if (!is_array($item)) {
                    $pdo->rollBack();
                    JsonResponse::error('یکی از کالاهای سبد خرید معتبر نیست.', 422);
                }
                $productId = filter_var($item['product_id'] ?? null, FILTER_VALIDATE_INT);
                $quantity = filter_var($item['quantity'] ?? null, FILTER_VALIDATE_INT);
                if (!$productId || !$quantity || $quantity < 1 || $quantity > 10) {
                    $pdo->rollBack();
                    JsonResponse::error('شناسه یا تعداد یکی از کالاها معتبر نیست.', 422);
                }
                if (isset($seenProductIds[$productId])) {
                    $pdo->rollBack();
                    JsonResponse::error('سبد خرید شامل کالای تکراری است؛ صفحه را تازه‌سازی کنید.', 422);
                }
                $seenProductIds[$productId] = true;

                $findProduct->execute(['id' => $productId]);
                $product = $findProduct->fetch();
                if (!$product) {
                    $pdo->rollBack();
                    JsonResponse::error('یکی از کالاهای سبد دیگر در فروشگاه فعال نیست.', 409);
                }
                if ((int) $product['price'] < 1) {
                    $pdo->rollBack();
                    JsonResponse::error('قیمت یکی از کالاها هنوز تأیید نشده است؛ پیش از ثبت سفارش با فروشگاه هماهنگ کنید.', 409);
                }
                if ($product['stock'] !== null && (int) $product['stock'] < $quantity) {
                    $pdo->rollBack();
                    JsonResponse::error('موجودی یکی از کالاها برای تعداد انتخاب‌شده کافی نیست.', 409);
                }

                $unitPrice = (int) $product['price'];
                $subtotal += $unitPrice * $quantity;
                $preparedItems[] = [
                    'product_id' => (int) $product['id'],
                    'sku' => $product['sku'],
                    'name' => $product['name'],
                    'unit_price' => $unitPrice,
                    'quantity' => $quantity,
                ];
            }

            $orderNo = 'QJ-' . date('Ymd') . '-' . random_int(100000, 999999);
            $orderInsert = $pdo->prepare(
                'INSERT INTO orders
                    (order_no, customer_name, mobile, email, province, city, postal_code, address, delivery_note,
                     subtotal, discount_total, shipping_cost, grand_total, payment_status, status)
                 VALUES
                    (:order_no, :customer_name, :mobile, :email, :province, :city, :postal_code, :address, :delivery_note,
                     :subtotal, 0, 0, :grand_total, :payment_status, :status)'
            );
            $orderInsert->execute([
                'order_no' => $orderNo,
                'customer_name' => $name,
                'mobile' => $mobile,
                'email' => $email !== '' ? $email : null,
                'province' => $province,
                'city' => $city,
                'postal_code' => $postalCode,
                'address' => $fullAddress,
                'delivery_note' => $deliveryNote !== '' ? $deliveryNote : null,
                'subtotal' => $subtotal,
                'grand_total' => $subtotal,
                'payment_status' => 'unpaid',
                'status' => 'pending_payment',
            ]);
            $orderId = (int) $pdo->lastInsertId();

            $itemInsert = $pdo->prepare(
                'INSERT INTO order_items (order_id, product_id, product_sku, product_name, unit_price, quantity, line_total)
                 VALUES (:order_id, :product_id, :product_sku, :product_name, :unit_price, :quantity, :line_total)'
            );
            foreach ($preparedItems as $item) {
                $itemInsert->execute([
                    'order_id' => $orderId,
                    'product_id' => $item['product_id'],
                    'product_sku' => $item['sku'],
                    'product_name' => $item['name'],
                    'unit_price' => $item['unit_price'],
                    'quantity' => $item['quantity'],
                    'line_total' => $item['unit_price'] * $item['quantity'],
                ]);
            }

            $pdo->commit();
            JsonResponse::send([
                'ok' => true,
                'order_no' => $orderNo,
                'status' => 'pending_payment',
                'message' => 'درخواست سفارش ثبت شد. پرداخت پس از اتصال درگاه فعال می‌شود.',
            ], 201);
        } catch (Throwable $exception) {
            if (isset($pdo) && $pdo->inTransaction()) {
                $pdo->rollBack();
            }
            error_log('[Qasre Janome] Order creation failed: ' . $exception->getMessage());
            JsonResponse::error('ثبت سفارش در حال حاضر ممکن نیست.', 503);
        }
    }

    private function track(): never
    {
        $orderNo = Http::cleanString($_GET['order_no'] ?? '', 40);
        $mobile = Http::normalizeDigits(Http::cleanString($_GET['mobile'] ?? '', 30));
        if ($orderNo === '' || !preg_match('/^09\d{9}$/', $mobile)) {
            JsonResponse::error('شماره سفارش و موبایل معتبر را وارد کنید.', 422);
        }

        try {
            $pdo = Database::connection();
            $statement = $pdo->prepare(
                'SELECT id, order_no, status, payment_status, tracking_code, shipping_method, created_at,
                        grand_total, city
                 FROM orders WHERE order_no = :order_no AND mobile = :mobile LIMIT 1'
            );
            $statement->execute(['order_no' => $orderNo, 'mobile' => $mobile]);
            $order = $statement->fetch();
            if (!$order) {
                JsonResponse::error('سفارشی با این شماره و موبایل پیدا نشد.', 404);
            }

            $items = $pdo->prepare('SELECT product_name AS name, product_sku AS sku, unit_price, quantity FROM order_items WHERE order_id = :id');
            $items->execute(['id' => $order['id']]);
            $order['items'] = $items->fetchAll();
            $order['status_label'] = self::statusLabel((string) $order['status']);
            $order['payment_status_label'] = self::paymentLabel((string) $order['payment_status']);
            $order['grand_total'] = (int) $order['grand_total'];
            unset($order['id']);
            JsonResponse::send(['ok' => true, 'data' => $order]);
        } catch (Throwable $exception) {
            error_log('[Qasre Janome] Order tracking failed: ' . $exception->getMessage());
            JsonResponse::error('پیگیری سفارش در حال حاضر ممکن نیست.', 503);
        }
    }

    private static function statusLabel(string $status): string
    {
        return [
            'pending_payment' => 'در انتظار پرداخت',
            'paid' => 'پرداخت‌شده',
            'preparing' => 'در حال آماده‌سازی',
            'shipped' => 'ارسال‌شده',
            'delivered' => 'تحویل‌شده',
            'cancelled' => 'لغوشده',
            'return_review' => 'در حال بررسی مرجوعی',
        ][$status] ?? 'در حال بررسی';
    }

    private static function paymentLabel(string $status): string
    {
        return [
            'unpaid' => 'پرداخت‌نشده',
            'paid' => 'پرداخت‌شده',
            'failed' => 'ناموفق',
            'refunded' => 'بازپرداخت‌شده',
        ][$status] ?? 'در حال بررسی';
    }
}
