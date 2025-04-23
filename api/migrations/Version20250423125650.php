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
                    firstname VARCHAR(20) NULL DEFAULT NULL,
                    lastname VARCHAR(20) NULL DEFAULT NULL,
                PRIMARY KEY (id)
            )'
        );

        // create table tbl_booking_attendee
        $this->addSql(
            'CREATE TABLE IF NOT EXISTS tbl_booking_attendee (
                    id INT NOT NULL AUTO_INCREMENT,
                    booking_id INT,
                    attendee_id INT,
                PRIMARY KEY (id)
            )'
        );

        // make booking_id foreign key on tbl_booking_attendee referencing table tbl_booking
        $this->addSql(
            'ALTER TABLE tbl_booking_attendee
                ADD CONSTRAINT FK_attendee_booking_id
                FOREIGN KEY (booking_id)
                REFERENCES tbl_booking (id)
                ON DELETE CASCADE'
        );

        // make attendee_id foreign key on tbl_booking_attendee referencing table tbl_attendee
        $this->addSql(
            'ALTER TABLE tbl_booking_attendee
                ADD CONSTRAINT FK_booking_attendee_id
                FOREIGN KEY (attendee_id)
                REFERENCES tbl_attendee (id)
                ON DELETE CASCADE'
        );
    }

    // reverse mysql commands from method up
    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE tbl_booking_attendee DROP FOREIGN KEY FK_booking_attendee_id');
        $this->addSql('ALTER TABLE tbl_booking_attendee DROP FOREIGN KEY FK_attendee_booking_id');
        $this->addSql('DROP TABLE tbl_booking_attendee');
        $this->addSql('DROP TABLE tbl_attendee');
    }
}
