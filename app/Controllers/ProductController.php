<?php

declare(strict_types=1);

namespace Qasre\Controllers;

use Qasre\Repositories\ProductRepository;
use Qasre\Support\Http;
use Qasre\Support\JsonResponse;
use Throwable;

final class ProductController
{
    public function index(): never
    {
        Http::requireMethod('GET');
        try {
            $filters = [
                'q' => Http::cleanString($_GET['q'] ?? '', 120),
                'category' => Http::cleanString($_GET['category'] ?? '', 80),
                'brand' => Http::cleanString($_GET['brand'] ?? '', 80),
                'min_price' => isset($_GET['min_price']) ? max(0, (int) Http::normalizeDigits((string) $_GET['min_price'])) : null,
                'max_price' => isset($_GET['max_price']) ? max(0, (int) Http::normalizeDigits((string) $_GET['max_price'])) : null,
                'in_stock' => !empty($_GET['in_stock']),
                'sort' => Http::cleanString($_GET['sort'] ?? 'recommended', 30),
                'limit' => min(100, max(1, (int) ($_GET['limit'] ?? 40))),
                'page' => max(1, (int) ($_GET['page'] ?? 1)),
            ];
            $data = (new ProductRepository())->list($filters);
            JsonResponse::send(['ok' => true, 'data' => $data, 'meta' => ['count' => count($data), 'page' => $filters['page']]]);
        } catch (Throwable $exception) {
            error_log('[Qasre Janome] Product listing failed: ' . $exception->getMessage());
            JsonResponse::error('دریافت فهرست محصولات در حال حاضر ممکن نیست.', 503);
        }
    }
}
