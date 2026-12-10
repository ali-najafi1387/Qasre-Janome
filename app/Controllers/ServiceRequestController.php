<?php

declare(strict_types=1);

namespace Qasre\Controllers;

use Qasre\Config\Database;
use Qasre\Support\Csrf;
use Qasre\Support\Http;
use Qasre\Support\JsonResponse;
use Throwable;

final class ServiceRequestController
{
    public function store(): never
    {
        Http::requireMethod('POST');
        Csrf::validateRequest();
        $body = Http::jsonBody();

        $name = Http::cleanString($body['name'] ?? '', 160);
        $mobile = Http::normalizeDigits(Http::cleanString($body['mobile'] ?? '', 30));
        $city = Http::cleanString($body['city'] ?? '', 100);
        $machineType = Http::cleanString($body['machine_type'] ?? '', 100);
        $machineModel = Http::cleanString($body['machine_model'] ?? '', 160);
        $problem = Http::cleanString($body['problem'] ?? '', 5000);
        $preferredContact = Http::cleanString($body['preferred_contact'] ?? 'phone', 20);

        if ($name === '' || !preg_match('/^09\d{9}$/', $mobile) || $city === '' || $machineType === '' || $problem === '') {
            JsonResponse::error('نام، شماره تماس، شهر، نوع دستگاه و شرح مشکل الزامی است.', 422);
        }
        if (!in_array($preferredContact, ['phone', 'sms'], true)) {
            $preferredContact = 'phone';
        }

        $requestNo = 'SR-' . date('Ymd') . '-' . random_int(100000, 999999);
        try {
            $pdo = Database::connection();
            $statement = $pdo->prepare(
                'INSERT INTO service_requests
                    (request_no, customer_name, mobile, city, machine_type, machine_model, description, preferred_contact, status)
                 VALUES
                    (:request_no, :customer_name, :mobile, :city, :machine_type, :machine_model, :description, :preferred_contact, :status)'
            );
            $statement->execute([
                'request_no' => $requestNo,
                'customer_name' => $name,
                'mobile' => $mobile,
                'city' => $city,
                'machine_type' => $machineType,
                'machine_model' => $machineModel !== '' ? $machineModel : null,
                'description' => $problem,
                'preferred_contact' => $preferredContact,
                'status' => 'registered',
            ]);
            JsonResponse::send(['ok' => true, 'request_no' => $requestNo, 'status' => 'registered'], 201);
        } catch (Throwable $exception) {
            error_log('[Qasre Janome] Service request failed: ' . $exception->getMessage());
            JsonResponse::error('ثبت درخواست خدمات در حال حاضر ممکن نیست.', 503);
        }
    }
}
