<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20250423112933 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'migration for table tbl_ticket_type';
    }

    public function up(Schema $schema): void
    {
        // create table tbl_ticket_type
        $this->addSql(
            'CREATE TABLE IF NOT EXISTS tbl_ticket_type (
                    id INT NOT NULL AUTO_INCREMENT,
                    event_id INT NOT NULL,
                    ticket_type varchar(20) NOT NULL,
                    ticket_price varchar(20) NOT NULL,
                    quantity INT NOT NULL,
                PRIMARY KEY (id)
            )'
        );

        // make event_id foreign key on tbl_ticket_type referencing table tbl_event
        $this->addSql(
            'ALTER TABLE tbl_ticket_type
                ADD CONSTRAINT FK_event_ticket_type
                FOREIGN KEY (event_id)
                REFERENCES tbl_event (id)
                ON DELETE CASCADE'
        );
    }

    // reverse mysql commands from method up
    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE tbl_ticket_type DROP FOREIGN KEY FK_event_ticket_type');
        $this->addSql('DROP TABLE tbl_ticket_type');
    }
}
