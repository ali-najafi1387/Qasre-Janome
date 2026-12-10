<?php

declare(strict_types=1);

namespace Qasre\Support;

final class Http
{
    public static function method(): string
    {
        return strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
    }

    public static function requireMethod(string ...$methods): void
    {
        if (!in_array(self::method(), $methods, true)) {
            header('Allow: ' . implode(', ', $methods));
            JsonResponse::error('روش ارسال درخواست پشتیبانی نمی‌شود.', 405);
        }
    }

    public static function jsonBody(): array
    {
        $length = (int) ($_SERVER['CONTENT_LENGTH'] ?? 0);
        if ($length > 1_000_000) {
            JsonResponse::error('حجم اطلاعات ارسالی بیش از حد مجاز است.', 413);
        }

        $contents = file_get_contents('php://input');
        if ($contents === false || trim($contents) === '') {
            return [];
        }
        $decoded = json_decode($contents, true);
        if (!is_array($decoded)) {
            JsonResponse::error('ساختار داده ارسالی معتبر نیست.', 400);
        }
        return $decoded;
    }

    public static function normalizeDigits(string $value): string
    {
        return strtr($value, [
            '۰' => '0', '۱' => '1', '۲' => '2', '۳' => '3', '۴' => '4',
            '۵' => '5', '۶' => '6', '۷' => '7', '۸' => '8', '۹' => '9',
            '٠' => '0', '١' => '1', '٢' => '2', '٣' => '3', '٤' => '4',
            '٥' => '5', '٦' => '6', '٧' => '7', '٨' => '8', '٩' => '9',
        ]);
    }

    public static function cleanString(mixed $value, int $maxLength = 5000): string
    {
        if (!is_scalar($value)) {
            return '';
        }
        $text = trim((string) $value);
        return mb_substr($text, 0, $maxLength, 'UTF-8');
    }
}
