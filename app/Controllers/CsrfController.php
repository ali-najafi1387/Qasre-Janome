<?php

declare(strict_types=1);

namespace Qasre\Controllers;

use Qasre\Support\Http;
use Qasre\Support\Csrf;
use Qasre\Support\JsonResponse;

final class CsrfController
{
    public function token(): never
    {
        Http::requireMethod('GET');
        JsonResponse::send(['ok' => true, 'token' => Csrf::token()]);
    }
}
