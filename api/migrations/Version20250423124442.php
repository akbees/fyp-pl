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
        $this->addSql(
            'CREATE TABLE IF NOT EXISTS tbl_booking (
                    id int NOT NULL AUTO_INCREMENT,
                    user_id INT NOT NULL,
                    ticket_id INT NOT NULL,
                    qty INT NOT NULL,
                    payment_detail_id INT NOT NULL,
                PRIMARY KEY (id)
            )'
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

        // make payment_detail_id foreign key on tbl_booking referencing table tbl_payment_detail
        $this->addSql(
            'ALTER TABLE tbl_booking
                ADD CONSTRAINT FK_payment_id_booking
                FOREIGN KEY (payment_detail_id)
                REFERENCES tbl_payment_detail (id)
                ON DELETE RESTRICT'
        );
    }

    // reverse mysql commands from method up
    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE tbl_booking DROP FOREIGN KEY FK_user_id_booking');
        $this->addSql('ALTER TABLE tbl_booking DROP FOREIGN KEY FK_ticket_id_booking');
        $this->addSql('ALTER TABLE tbl_booking DROP FOREIGN KEY FK_payment_id_booking');
        $this->addSql('DROP TABLE tbl_booking');
    }
}
