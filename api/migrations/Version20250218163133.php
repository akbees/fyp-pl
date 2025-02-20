<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20250218163133 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'create table role and add user roles';
    }

    public function up(Schema $schema): void
    {
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql(
            'CREATE TABLE role (
                    id int NOT NULL AUTO_INCREMENT,
                    role varchar(25) NOT NULL,
                    role_desc varchar(50) NOT NULL,
                PRIMARY KEY (id)
            )'
        );
        $this->addSql(
            'INSERT INTO role (role, role_desc)
                VALUES 
                ("Admin", "System Admin User"),
                ("Organizer", "Event Organizer"),
                ("Member", "Event Participant")'
        );
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('TRUNCATE TABLE role');
        $this->addSql('DROP TABLE role');
    }
}
