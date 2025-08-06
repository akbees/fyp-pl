<?php

namespace App\Handler;

use Monolog\Level;
use Monolog\LogRecord;
use Monolog\Handler\AbstractProcessingHandler;
use App\Model\LogModel;

// custom monolog handler
// to log errors on database
// created and written as per documentation 
// on: https://github.com/Seldaek/monolog/blob/main/doc/04-extending.md
class LoggerDbHandler extends AbstractProcessingHandler
{
    /**
     * The $level integer value define the least level to start logging
     * 
     * The $bubble boolean parameter indicates whether the handler 
     * allows bubbling of log records to other handlers. 
     * If set to true, other handlers can process the log record 
     * even if this handler handles it.
     * If set to false, this handler will stop further processing.
     */
    public function __construct(
        private LogModel $loggerModel,
        int|string|Level $level = Level::Error,
        bool $bubble = true
    )
    {
        parent::__construct($level, $bubble);
    }

    /**
     * implement abstract function write from AbstractProcessingHandler
     * log record in database
     */
    function write(LogRecord $record): void
    {
        // format datetime and set timezone to gmt+4
        $timestamp = $record->datetime->setTimezone(new \DateTimeZone('GMT+4'))->format('Y-m-d H:i:s');
        $logData = $record->toArray();

        $this->loggerModel->log([
            'levelCode' => $logData['level'],
            'levelName' => $logData['level_name'],
            'channel' => $logData['channel'],
            'message' => $logData['message'],
            'context' => json_encode($logData['context']),
            'createdAt' => $timestamp
        ]);
    }
}
