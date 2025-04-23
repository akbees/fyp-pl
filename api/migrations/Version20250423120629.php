<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20250423120629 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'migration for table tbl_payment_detail';
    }

    public function up(Schema $schema): void
    {
        // create table tbl_payment_detail
        $this->addSql(
            'CREATE TABLE IF NOT EXISTS tbl_payment_detail (
                    id int NOT NULL AUTO_INCREMENT,
                    card_no varchar(20) NOT NULL,
                    amount varchar(20) NOT NULL,
                PRIMARY KEY (id)
            )'
        );
    }

    // reverse mysql commands from method up
    public function down(Schema $schema): void
    {
        $this->addSql('DROP TABLE tbl_payment_detail');
    }
}
