<?php

namespace App\Http\Controllers\Api;

use App\Models\HeroSlide;

class HeroSlideController extends CrudController
{
    protected string $modelClass = HeroSlide::class;

    /**
     * Règles de validation pour les Hero Slides.
     *
     * CORRECTION : 'description' passe de 'required' à 'nullable' pour
     * que le champ soit réellement optionnel, comme demandé dans le formulaire
     * admin et frontoffice.
     */
    protected array $rules = [
        'title'       => 'required|string|max:255',
        'subtitle'    => 'nullable|string|max:255',
        'description' => 'nullable|string',
        'image'       => 'nullable|string',
        'buttonText'  => 'nullable|string|max:500',
        'buttonLink'  => 'nullable|string|max:500',
        'isActive'    => 'sometimes|boolean',
    ];
}