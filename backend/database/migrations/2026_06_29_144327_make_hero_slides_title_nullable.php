<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Rendre la colonne 'title' nullable dans hero_slides.
     * Permet d'enregistrer un slide sans titre obligatoire.
     */
    public function up(): void
    {
        DB::statement("ALTER TABLE hero_slides MODIFY title VARCHAR(255) NULL DEFAULT ''");
    }

    public function down(): void
    {
        DB::statement("ALTER TABLE hero_slides MODIFY title VARCHAR(255) NOT NULL");
    }
};