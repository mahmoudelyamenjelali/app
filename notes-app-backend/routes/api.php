<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\NoteController;

// Routes publiques
Route::post('/register', [AuthController::class, 'register'])->name('register');
Route::post('/login',    [AuthController::class, 'login'])->name('login');

// Routes protégées
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout',         [AuthController::class, 'logout'])->name('logout');
    Route::get('/notes',           [NoteController::class, 'index'])->name('notes.index');
    Route::post('/notes',          [NoteController::class, 'store'])->name('notes.store');
    Route::put('/notes/{id}',      [NoteController::class, 'update'])->name('notes.update');
    Route::delete('/notes/{id}',   [NoteController::class, 'destroy'])->name('notes.destroy');
});
