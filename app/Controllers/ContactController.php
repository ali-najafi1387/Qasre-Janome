<?php

declare(strict_types=1);

namespace Qasre\Controllers;

use Qasre\Config\Database;
use Qasre\Support\Csrf;
use Qasre\Support\Http;
use Qasre\Support\JsonResponse;
use Throwable;

final class ContactController
{
    public function store(): never
    {
        Http::requireMethod('POST');
        Csrf::validateRequest();
        $body = Http::jsonBody();
        $name = Http::cleanString($body['name'] ?? '', 160);
        $mobile = Http::normalizeDigits(Http::cleanString($body['mobile'] ?? '', 30));
        $message = Http::cleanString($body['message'] ?? '', 4000);

        if ($name === '' || !preg_match('/^09\d{9}$/', $mobile) || $message === '') {
            JsonResponse::error('نام، شماره تماس معتبر و متن پیام الزامی است.', 422);
        }

        try {
            $pdo = Database::connection();
            $statement = $pdo->prepare('INSERT INTO contact_messages (customer_name, mobile, message, status) VALUES (:name, :mobile, :message, :status)');
            $statement->execute(['name' => $name, 'mobile' => $mobile, 'message' => $message, 'status' => 'new']);
            JsonResponse::send(['ok' => true, 'message' => 'پیام شما دریافت شد.'], 201);
        } catch (Throwable $exception) {
            error_log('[Qasre Janome] Contact message failed: ' . $exception->getMessage());
            JsonResponse::error('ارسال پیام در حال حاضر ممکن نیست.', 503);
        }
    }
}
