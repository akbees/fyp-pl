<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20250423124442 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'migration for table tbl_booking';
    }

    public function up(Schema $schema): void
    {
        // create table tbl_booking
        // status can be incomplete, succeeded
        $this->addSql(
            'CREATE TABLE IF NOT EXISTS tbl_booking (
                    id int NOT NULL AUTO_INCREMENT,
                    user_id INT NOT NULL,
                    ticket_id INT NOT NULL,
                    stripe_payment_id VARCHAR(45) NOT NULL,
                    quantity INT NOT NULL,
                    total_cost VARCHAR(45),
                    status VARCHAR(45),
                    created_at DATETIME NULL DEFAULT CURRENT_TIMESTAMP,
                    modified_at DATETIME NULL DEFAULT CURRENT_TIMESTAMP 
                    ON UPDATE CURRENT_TIMESTAMP,
                PRIMARY KEY (id)
            )'
        );

        // add constraint on tbl_user for unique stripe_payment_id
        $this->addSql(
            'ALTER TABLE tbl_booking
                ADD CONSTRAINT stripe_payment_id_UNIQUE
                UNIQUE INDEX (stripe_payment_id)'
        );

        // make user_id foreign key on tbl_booking referencing table tbl_user
        $this->addSql(
            'ALTER TABLE tbl_booking
                ADD CONSTRAINT FK_user_id_booking
                FOREIGN KEY (user_id)
                REFERENCES tbl_user (id)
                ON DELETE CASCADE'
        );

        // make ticket_id foreign key on tbl_booking referencing table tbl_ticket_type
        $this->addSql(
            'ALTER TABLE tbl_booking
                ADD CONSTRAINT FK_ticket_id_booking
                FOREIGN KEY (ticket_id)
                REFERENCES tbl_ticket_type (id)
                ON DELETE CASCADE'
        );

        $this->addSql(
            'CREATE TABLE IF NOT EXISTS tbl_qrcode (
                    id int NOT NULL AUTO_INCREMENT,
                    booking_id INT NOT NULL,
                    qr_code MEDIUMTEXT NOT NULL,
                    created_at DATETIME NULL DEFAULT CURRENT_TIMESTAMP,
                PRIMARY KEY (id)
            )'
        );

        // make booking_id foreign key on tbl_qrcode referencing table tbl_booking
        $this->addSql(
            'ALTER TABLE tbl_qrcode
                ADD CONSTRAINT FK_booking_id_qrcode
                FOREIGN KEY (booking_id)
                REFERENCES tbl_booking (id)
                ON DELETE CASCADE'
        );
    }

    // reverse mysql commands from method up
    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE tbl_booking DROP CONSTRAINT stripe_payment_id_UNIQUE');
        $this->addSql('ALTER TABLE tbl_qrcode DROP FOREIGN KEY FK_booking_id_qrcode');
        $this->addSql('ALTER TABLE tbl_booking DROP FOREIGN KEY FK_user_id_booking');
        $this->addSql('ALTER TABLE tbl_booking DROP FOREIGN KEY FK_ticket_id_booking');
        $this->addSql('DROP TABLE tbl_qrcode');
        $this->addSql('DROP TABLE tbl_booking');
    }
}
