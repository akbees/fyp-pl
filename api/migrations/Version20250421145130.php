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
                ("private", "closed door private events"),
                ("workshop", "presentation session"),
                ("musical", "musical concert show"),
                ("football", "football competition matches"),
                ("cinema", "movies on big screen"),
                ("theatre", "live drama")'
        );

        // create table tbl_event
        $this->addSql(
            'CREATE TABLE IF NOT EXISTS tbl_event (
                    id int NOT NULL AUTO_INCREMENT,
                    title varchar(20) NOT NULL,
                    address varchar(45) NOT NULL,
                    location varchar(45) NOT NULL,
                    date datetime NOT NULL,
                    poster_url varchar(45) NOT NULL,
                    event_desc varchar(255) NOT NULL,
                    event_type INT,
                PRIMARY KEY (id)
            )'
        );

        // make event_type foreign key on tbl_event referencing table tbl_event_type
        $this->addSql(
            'ALTER TABLE tbl_event
                ADD CONSTRAINT FK_event_type
                FOREIGN KEY (event_type)
                REFERENCES tbl_event_type (id)
                ON DELETE SET NULL'
        );
    }

    // reverse mysql commands from method up
    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE tbl_event DROP FOREIGN KEY FK_event_type');
        $this->addSql('TRUNCATE TABLE tbl_event_type');
        $this->addSql('DROP TABLE tbl_event_type');
        $this->addSql('DROP TABLE tbl_event');
    }
}
