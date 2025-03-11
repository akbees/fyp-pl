<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20250221075258 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'create table user';
    }

    public function up(Schema $schema): void
    {
        $this->addSql(
            'CREATE TABLE user (
                    id int NOT NULL AUTO_INCREMENT,
                    name varchar(25) NOT NULL,
                    surname varchar(25) NOT NULL,
                    mobile_no varchar(15) NOT NULL,
                    email varchar(45) NOT NULL,
                    password varchar(45) NOT NULL,
                    role_id int NOT NULL,
                PRIMARY KEY (id),
                UNIQUE INDEX mobile_no_UNIQUE (mobile_no),
                UNIQUE INDEX email_UNIQUE (email)
            )'
        );

        $this->addSql(
            'ALTER TABLE user
                ADD CONSTRAINT FK_user_role_id
                FOREIGN KEY (role_id)
                REFERENCES role (id)
                ON DELETE RESTRICT'
        );

        $this->addSql(
            'INSERT INTO user
                    (name, surname, mobile_no, email, password, role_id)
                VALUES
                    ("Admin", "System", "59293858", "admin@mailto.com", "secretkey", 1),
                    ("Jerry", "Walker", "59293854", "organizer@mailto.com", "secretkey", 2),
                    ("Tom", "Little", "55254864", "member@mailto.com", "secretkey", 3)'
        );
    }

    public function down(Schema $schema): void
    {
        $this->addSql('TRUNCATE TABLE user');
        $this->addSql('ALTER TABLE user DROP FOREIGN KEY FK_user_role_id');
        $this->addSql('DROP TABLE user');
    }
}
