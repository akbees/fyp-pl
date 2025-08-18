<?php

namespace App\Handler;

use App\Model\LogModel;
use DateTimeImmutable;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Security\Core\Exception\AccessDeniedException;
use Symfony\Component\Security\Http\Authorization\AccessDeniedHandlerInterface;

class AccessDeniedHandler implements AccessDeniedHandlerInterface
{
    public function __construct(private LogModel $logger)
    {
    }

    public function handle(Request $request, AccessDeniedException $accessDeniedException): Response
    {
        $dt = new DateTimeImmutable();
        $timestamp = $dt->setTimezone(new \DateTimeZone('GMT+4'))->format('Y-m-d H:i:s');

        $message = $accessDeniedException->getMessage()
            . ' Method: ' . $request->getMethod()
            . ' @: ' . $request->getRequestUri()
            . ' File: ' . $accessDeniedException->getFile()
            . ' line: ' . $accessDeniedException->getLine();

        $this->logger->log([
            'levelCode' => $accessDeniedException->getCode(),
            'levelName' => 'ERROR',
            'channel' => 'request',
            'message' => $message,
            'context' => json_encode(
                [
                    'code' => $accessDeniedException->getCode(),
                    'file' => $accessDeniedException->getFile(),
                    'line' => $accessDeniedException->getLine(),
                    'trace' => $accessDeniedException->getTrace()
                ]
            ),
            'createdAt' => $timestamp
        ]);

        return new Response(
            json_encode(
                [
                    "message" => "User do not have access permission!",
                    "code" => 403
                ]
            ),
            403
        );
    }
}
