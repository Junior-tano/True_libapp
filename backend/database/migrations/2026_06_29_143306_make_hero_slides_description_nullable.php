<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * CORRECTION : la colonne 'description' était NOT NULL en base.
     * Cette migration la rend nullable pour les bases déjà existantes
     * (pas besoin de tout rejouer, juste exécuter cette migration).
     */
    public function up(): void
    {
        DB::statement('ALTER TABLE hero_slides MODIFY description TEXT NULL');
    }

    public function down(): void
    {
        DB::statement("ALTER TABLE hero_slides MODIFY description TEXT NOT NULL DEFAULT ''");
    }
};