<?php

use Illuminate\Support\Facades\Route;

// Tu ruta del Login (asegúrate de que termine con ->name('login'))
Route::get('/', function () {
    return view('login.Inicio'); // O la carpeta exacta donde tengas tu inicio
})->name('login');

// Tu ruta del Rànquing (asegúrate de que termine con ->name('ranking'))
Route::get('/ranking', function () {
    return view('ranking');
})->name('ranking');

// Tu ruta del Juego (por si acaso la necesitas)
Route::get('/joc', function () {
    return view('penjat');
})->name('joc');