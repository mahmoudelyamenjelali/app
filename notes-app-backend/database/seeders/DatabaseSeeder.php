<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use App\Models\Note;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Utilisateur de test
        $user = User::create([
            'name'     => 'Test User',
            'email'    => 'test@example.com',
            'password' => Hash::make('password'),
        ]);

        // Notes d'exemple
        $notes = [
            ['title' => 'Réviser Laravel',       'content' => 'Revoir les middlewares, Eloquent et les routes API.',         'priority' => 'Haute'],
            ['title' => 'Préparer la soutenance', 'content' => 'Préparer des slides et des captures d\'écran de l\'appli.',   'priority' => 'Haute'],
            ['title' => 'Lire la doc Sanctum',    'content' => 'Comprendre le fonctionnement des tokens et du CSRF.',         'priority' => 'Moyenne'],
            ['title' => 'Faire du sport',          'content' => null,                                                          'priority' => 'Basse'],
            ['title' => 'Configurer Vite + React', 'content' => 'Installer les dépendances et configurer le proxy Vite.',     'priority' => 'Moyenne'],
        ];

        foreach ($notes as $note) {
            Note::create(array_merge($note, ['user_id' => $user->id]));
        }
    }
}
