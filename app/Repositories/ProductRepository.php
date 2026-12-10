<?php

declare(strict_types=1);

namespace Qasre\Repositories;

use PDO;
use Qasre\Config\Database;

final class ProductRepository
{
    public function list(array $filters = []): array
    {
        $pdo = Database::connection();
        $where = ['p.is_active = 1'];
        $params = [];

        $query = trim((string) ($filters['q'] ?? ''));
        if ($query !== '') {
            $where[] = '(p.name LIKE :query_name OR p.model LIKE :query_model OR p.sku LIKE :query_sku OR b.name LIKE :query_brand)';
            $like = '%' . $query . '%';
            $params['query_name'] = $like;
            $params['query_model'] = $like;
            $params['query_sku'] = $like;
            $params['query_brand'] = $like;
        }

        if (!empty($filters['category'])) {
            $where[] = 'c.slug = :category_slug';
            $params['category_slug'] = $filters['category'];
        }
        if (!empty($filters['brand'])) {
            $where[] = 'b.slug = :brand_slug';
            $params['brand_slug'] = $filters['brand'];
        }
        if (isset($filters['min_price']) && $filters['min_price'] !== '') {
            $where[] = 'p.price >= :min_price';
            $params['min_price'] = (int) $filters['min_price'];
        }
        if (isset($filters['max_price']) && $filters['max_price'] !== '') {
            $where[] = 'p.price <= :max_price';
            $params['max_price'] = (int) $filters['max_price'];
        }
        if (!empty($filters['in_stock'])) {
            $where[] = 'p.stock > 0';
        }

        $sorts = [
            'recommended' => 'p.is_featured DESC, p.created_at DESC',
            'price-asc' => 'CASE WHEN p.price = 0 THEN 1 ELSE 0 END, p.price ASC',
            'price-desc' => 'p.price DESC',
            'name' => 'p.name ASC',
            'newest' => 'p.created_at DESC',
        ];
        $sort = (string) ($filters['sort'] ?? 'recommended');
        $orderBy = $sorts[$sort] ?? $sorts['recommended'];
        $limit = min(100, max(1, (int) ($filters['limit'] ?? 40)));
        $page = max(1, (int) ($filters['page'] ?? 1));
        $offset = ($page - 1) * $limit;

        $sql = 'SELECT p.id, p.slug, p.sku, p.name, p.model, p.summary, p.price,
                       p.compare_at_price, p.stock, p.badge, p.is_featured AS featured,
                       p.image, p.specs_json AS specs, b.name AS brand, b.slug AS brand_slug,
                       c.name AS category, c.slug AS category_slug
                FROM products p
                INNER JOIN categories c ON c.id = p.category_id
                INNER JOIN brands b ON b.id = p.brand_id
                WHERE ' . implode(' AND ', $where) . '
                ORDER BY ' . $orderBy . '
                LIMIT :limit OFFSET :offset';
        $statement = $pdo->prepare($sql);
        foreach ($params as $key => $value) {
            $statement->bindValue(':' . $key, $value, is_int($value) ? PDO::PARAM_INT : PDO::PARAM_STR);
        }
        $statement->bindValue(':limit', $limit, PDO::PARAM_INT);
        $statement->bindValue(':offset', $offset, PDO::PARAM_INT);
        $statement->execute();

        $rows = $statement->fetchAll();
        foreach ($rows as &$row) {
            $row['id'] = (int) $row['id'];
            $row['price'] = (int) $row['price'];
            $row['compare_at_price'] = $row['compare_at_price'] === null ? null : (int) $row['compare_at_price'];
            $row['stock'] = $row['stock'] === null ? null : (int) $row['stock'];
            $row['featured'] = (int) $row['featured'];
            $row['image'] = '/' . ltrim((string) $row['image'], '/');
            $row['specs'] = $row['specs'] ? (json_decode((string) $row['specs'], true) ?: []) : [];
        }
        unset($row);

        return $rows;
    }
}
