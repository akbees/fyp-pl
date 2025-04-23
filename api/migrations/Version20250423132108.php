<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20250423132108 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'migration for table tbl_refund';
    }

    public function up(Schema $schema): void
    {
        $this->addSql(
            'CREATE TABLE IF NOT EXISTS tbl_refund (
                    id INT NOT NULL AUTO_INCREMENT,
                    booking_id INT NULL DEFAULT NULL,
                    refund_status INT NULL DEFAULT NULL,
                PRIMARY KEY (id)
            )'
        );

        $this->addSql(
            'ALTER TABLE tbl_refund
                ADD CONSTRAINT FK_refund_booking_id
                FOREIGN KEY (booking_id)
                REFERENCES tbl_booking (id)
                ON DELETE CASCADE'
        );
    }

    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE tbl_refund DROP FOREIGN KEY FK_refund_booking_id');
        $this->addSql('DROP TABLE tbl_refund');
    }
}
