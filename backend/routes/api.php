<?php

use App\Http\Controllers\Api\LessonController;
use App\Http\Controllers\Api\LessonItemController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::get('/home-lessons', [LessonController::class, 'index']);

//Route::get('/lessons', [LessonController::class, 'show']);
Route::get('/lesson/{id}', [LessonController::class, 'show']);

Route::get('/lesson-items', [LessonItemController::class, 'index']);
