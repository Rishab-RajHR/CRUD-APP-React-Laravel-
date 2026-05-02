<?php

use App\Http\Controllers\PostController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;


Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::post('/create-new-post', [PostController::class, 'createnewpost']);
Route::get('/get-all-post', [PostController::class, 'getallpost']);
Route::post('/delete-post', [PostController::class, 'deletepost']);
Route::get('/post-by-id/{id}', [PostController::class, 'postbyid']);
Route::post('/edit-post', [PostController::class, 'editpost']);
