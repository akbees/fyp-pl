<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20250421145130 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'migration for table tbl_event_type and tbl_event';
    }

    public function up(Schema $schema): void
    {
        // create table tbl_event_type
        $this->addSql(
            'CREATE TABLE IF NOT EXISTS tbl_event_type (
                    id int NOT NULL AUTO_INCREMENT,
                    event_type varchar(20) NOT NULL,
                    event_type_desc varchar(45) NOT NULL,
                PRIMARY KEY (id)
            )'
        );

        // insert event types on table tbl_event_type
        $this->addSql(
            'INSERT INTO tbl_event_type (event_type, event_type_desc)
            VALUES
                ("cinema", "movies on big screen"),
                ("concerts", "live shows"),
                ("football", "football competition matches"),
                ("musical", "musical concert show"),
                ("private", "closed door private events"),
                ("theatre", "live drama"),
                ("workshop", "presentation session")'
        );

        // create table tbl_event
        $this->addSql(
            'CREATE TABLE IF NOT EXISTS tbl_event (
                    id int NOT NULL AUTO_INCREMENT,
                    user_id int NOT NULL,
                    title varchar(75) NOT NULL,
                    address varchar(75) NOT NULL,
                    location varchar(80) NOT NULL,
                    date datetime NOT NULL,
                    capacity int NOT NULL,
                    banner MEDIUMTEXT NOT NULL,
                    event_desc MEDIUMTEXT NOT NULL,
                    event_type INT,
                    status INT,
                    created_at DATETIME NULL DEFAULT CURRENT_TIMESTAMP,
                    modified_at DATETIME NULL DEFAULT CURRENT_TIMESTAMP 
                    ON UPDATE CURRENT_TIMESTAMP,
                PRIMARY KEY (id)
            )'
        );

        // make user id foreign key on tbl_event referencing table tbl_user
        $this->addSql(
            'ALTER TABLE tbl_event
                ADD CONSTRAINT FK_user_id_event
                FOREIGN KEY (user_id)
                REFERENCES tbl_user (id)
                ON DELETE CASCADE
                ON UPDATE CASCADE'
        );

        // make event_type foreign key on tbl_event referencing table tbl_event_type
        $this->addSql(
            'ALTER TABLE tbl_event
                ADD CONSTRAINT FK_event_type
                FOREIGN KEY (event_type)
                REFERENCES tbl_event_type (id)
                ON DELETE SET NULL
                ON UPDATE SET NULL'
        );
    }

    // reverse mysql commands from method up
    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE tbl_event DROP FOREIGN KEY FK_user_id');
        $this->addSql('ALTER TABLE tbl_event DROP FOREIGN KEY FK_event_type');
        $this->addSql('TRUNCATE TABLE tbl_event_type');
        $this->addSql('DROP TABLE tbl_event_type');
        $this->addSql('DROP TABLE tbl_event');
    }
}
