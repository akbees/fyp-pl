<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20250219164744 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'migration for table tbl_syslog';
    }

    public function up(Schema $schema): void
    {
        // https://dev.mysql.com/doc/refman/8.4/en/timestamp-initialization.html
        // create table tbl_system_log
        $this->addSql(
            'CREATE TABLE IF NOT EXISTS tbl_system_log (
                    id INT AUTO_INCREMENT NOT NULL, 
                    level_code INT NOT NULL, 
                    level_name VARCHAR(20) NOT NULL, 
                    channel VARCHAR(20) NOT NULL, 
                    error_msg VARCHAR(255) NOT NULL,
                    context LONGTEXT NOT NULL,
                    created_at DATETIME NULL DEFAULT CURRENT_TIMESTAMP,
                PRIMARY KEY(id)
            )'
        );
    }

    // reverse mysql commands from method up
    public function down(Schema $schema): void
    {
        $this->addSql('DROP TABLE tbl_syslog');
    }
}
