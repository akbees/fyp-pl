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
        return 'migration for table tbl_role';
    }

    public function up(Schema $schema): void
    {
        $this->addSql(
            'CREATE TABLE IF NOT EXISTS tbl_role (
                    id int NOT NULL AUTO_INCREMENT,
                    user_role varchar(20) NOT NULL,
                    role_desc varchar(45) NOT NULL,
                PRIMARY KEY (id)
            )'
        );
        $this->addSql(
            'INSERT INTO tbl_role (user_role, role_desc)
                VALUES 
                ("ROLE_ADMIN", "System Admin User"),
                ("ROLE_ORGANIZER", "Event Organizer"),
                ("ROLE_MEMBER", "Event Participant")'
        );
    }

    public function down(Schema $schema): void
    {
        $this->addSql('TRUNCATE TABLE tbl_role');
        $this->addSql('DROP TABLE tbl_role');
    }
}
