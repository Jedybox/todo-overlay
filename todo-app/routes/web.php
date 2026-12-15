<?php

use Illuminate\Support\Facades\Route;

// Single-page React app: every non-API URL renders the same shell.
Route::view('/{any?}', 'app')->where('any', '^(?!api).*$');
