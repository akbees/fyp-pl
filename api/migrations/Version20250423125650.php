<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20250423125650 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'migration for table tbl_attendee and tbl_booking_attendee';
    }

    public function up(Schema $schema): void
    {
        // create table tbl_attendee
        $this->addSql(
            'CREATE TABLE IF NOT EXISTS tbl_attendee (
                    id INT NOT NULL AUTO_INCREMENT,
                    booking_id INT NOT NUll,
                    firstname VARCHAR(20) NULL DEFAULT NULL,
                    lastname VARCHAR(20) NULL DEFAULT NULL,
                PRIMARY KEY (id)
            )'
        );

        // make booking_id foreign key on tbl_qrcode referencing table tbl_booking
        $this->addSql(
            'ALTER TABLE tbl_attendee
                ADD CONSTRAINT FK_booking_id_attendee
                FOREIGN KEY (booking_id)
                REFERENCES tbl_booking (id)
                ON DELETE CASCADE'
        );
    }

    // reverse mysql commands from method up
    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE tbl_attendee DROP FOREIGN KEY FK_booking_id_attendee');
        $this->addSql('DROP TABLE tbl_attendee');
    }
}
