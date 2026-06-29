<?php

namespace App\Http\Controllers\Api;

use App\Models\HeroSlide;

class HeroSlideController extends CrudController
{
    protected string $modelClass = HeroSlide::class;

    /**
     * Règles de validation pour les Hero Slides.
     *
     * Tous les champs sont optionnels (nullable) pour permettre
     * l'enregistrement d'un slide même sans titre ni sous-titre.
     */
    protected array $rules = [
        'title'       => 'nullable|string|max:255',
        'subtitle'    => 'nullable|string|max:255',
        'description' => 'nullable|string',
        'image'       => 'nullable|string',
        'buttonText'  => 'nullable|string|max:500',
        'buttonLink'  => 'nullable|string|max:500',
        'isActive'    => 'sometimes|boolean',
    ];
}