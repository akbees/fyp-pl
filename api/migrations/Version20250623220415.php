<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20250623220415 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'migration for opt';
    }

    public function up(Schema $schema): void
    {
        // create table for storing OTP
        $this->addSql(
            "CREATE TABLE IF NOT EXISTS tbl_otp (
                    id INT NOT NULL AUTO_INCREMENT,
                    user_id INT NOT NULL,
                    otp VARCHAR(70) NOT NULL,
                    created_at DATETIME NULL DEFAULT CURRENT_TIMESTAMP,
                    modified_at DATETIME NULL DEFAULT CURRENT_TIMESTAMP 
                    ON UPDATE CURRENT_TIMESTAMP,
                PRIMARY KEY (`id`) 
            )"
        );

        // make user_id foreign key on tbl_otp referencing table tbl_user
        $this->addSql(
            'ALTER TABLE tbl_otp
            ADD CONSTRAINT FK_otp_user_id
            FOREIGN KEY (user_id)
            REFERENCES tbl_user (id)
            ON UPDATE NO ACTION 
            ON DELETE CASCADE'
        );
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('TRUNCATE TABLE tbl_otp');
        $this->addSql('ALTER TABLE tbl_otp DROP FOREIGN KEY FK_otp_user_id');
        $this->addSql('DROP TABLE tbl_otp');
    }
}
