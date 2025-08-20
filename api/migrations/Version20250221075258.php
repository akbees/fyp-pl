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
        return 'migration for table tbl_user';
    }

    public function up(Schema $schema): void
    {
        // create table tbl_user
        $this->addSql(
            'CREATE TABLE IF NOT EXISTS tbl_user (
                    id int NOT NULL AUTO_INCREMENT,
                    firstname varchar(20) NOT NULL,
                    lastname varchar(20) NOT NULL,
                    mobile_no varchar(15) NOT NULL,
                    email varchar(45) NOT NULL,
                    password varchar(255) NOT NULL,
                    role_id int NOT NULL,
                    is_active int NOT NULL,
                    created_at DATETIME NULL DEFAULT CURRENT_TIMESTAMP,
                    modified_at DATETIME NULL DEFAULT CURRENT_TIMESTAMP 
                    ON UPDATE CURRENT_TIMESTAMP,
                PRIMARY KEY (id)
            )'
        );

        // add constraint on tbl_user for unique email
        $this->addSql(
            'ALTER TABLE tbl_user
                ADD CONSTRAINT email_UNIQUE
                UNIQUE INDEX (email)'
        );

        // make role_id foreign key on tbl_user referencing table tbl_role
        $this->addSql(
            'ALTER TABLE tbl_user
                ADD CONSTRAINT FK_user_role_id
                FOREIGN KEY (role_id)
                REFERENCES tbl_role (id)
                ON DELETE RESTRICT'
        );

        // insert users on tbl_user
        // password is "secretKey"
        $this->addSql(
            'INSERT INTO tbl_user
                    (firstname, lastname, mobile_no, email, password, role_id, is_active)
                VALUES
                    ("Admin", "System", "58283757", "admin@mailto.com", "$2y$15$jDxAAMcUVxtLRHbcE8nfyemxdwUoqp3YUd2CLXRrD5DeQgCFpFd9e", 1, 1),
                    ("Jerry", "Walker", "58283757", "organizer@mailto.com", 
                    "$2y$15$RvRqiaes.JooSPrev4Va5u6VqbUon8lY//Sk54tbLMTrQ9CgXNvKq", 2, 1),
                    ("Tom", "Little", "58283757", "member@mailto.com", 
                    "$2y$15$Qih.SABsv0sDUib/uOqf5e9XolzcojecY80JDQXt26kvlC0y812ZC", 3, 1)'
        );
    }

    // reverse mysql commands from method up
    public function down(Schema $schema): void
    {
        $this->addSql('TRUNCATE TABLE tbl_user');
        $this->addSql('ALTER TABLE tbl_user DROP UNIQUE INDEX mobile_no_UNIQUE');
        $this->addSql('ALTER TABLE tbl_user DROP UNIQUE INDEX email_UNIQUE');
        $this->addSql('ALTER TABLE tbl_user DROP FOREIGN KEY FK_user_role_id');
        $this->addSql('DROP TABLE tbl_user');
    }
}
