<?php

namespace App\Handler;

use Monolog\Level;
use Monolog\LogRecord;
use Monolog\Handler\AbstractProcessingHandler;

// custom monolog handler
// to log errors on database
// created and written as per documentation 
// on: https://github.com/Seldaek/monolog/blob/main/doc/04-extending.md
class DbLoggerHandler extends AbstractProcessingHandler
{
    /**
     * the integer value define the least level to start logging
     * This boolean parameter indicates whether the handler 
     * allows bubbling of log records to other handlers. 
     * If set to true, other handlers can process the log record 
     * even if this handler handles it.
     * If set to false, this handler will stop further processing.
     */
    public function __construct(
        int|string|Level $level = Level::Error,
        bool $bubble = true
    ) {
        parent::__construct($level, $bubble);
    }

    /**
     * implement abstract function write from AbstractProcessingHandler
     * log record in database
     */
    function write(LogRecord $record): void
    {
        $timestamp = $record->datetime->setTimezone(new \DateTimeZone('GMT+4'))->format('Y-m-d H:i:s');
        $logData = $record->toArray();
    }
}
