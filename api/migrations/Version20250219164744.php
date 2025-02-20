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
        return 'create log table to record errors';
    }

    public function up(Schema $schema): void
    {
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql(
            'CREATE TABLE syslog (
                    id INT AUTO_INCREMENT NOT NULL, 
                    level INT NOT NULL, 
                    level_name VARCHAR(20) NOT NULL, 
                    channel VARCHAR(20) NOT NULL, 
                    message VARCHAR(255) NOT NULL, 
                    occur_at DATETIME NOT NULL, 
                PRIMARY KEY(id)
            )'
        );
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('TRUNCATE TABLE syslog');
        $this->addSql('DROP TABLE syslog');
    }
}
