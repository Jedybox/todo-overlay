#!/usr/bin/env bash
# Creates a fresh Laravel app in ./todo-app and applies this to-do app on top of it.
# Requires: PHP 8.2+, Composer, Node 18+. Run from the folder containing this script.
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
composer create-project laravel/laravel todo-app
cd todo-app

php artisan install:api --no-interaction

# Copy this project's files over the fresh skeleton
for d in app database routes resources tests; do cp -r "$HERE/$d/." "./$d/"; done
cp "$HERE/vite.config.js" ./vite.config.js
cp "$HERE/README.md" ./README.md

# React + Vite plugin
npm install react react-dom
npm install -D @vitejs/plugin-react

# Point .env at MySQL (create the database `todo_app` first)
sed -i -E 's/^DB_CONNECTION=.*/DB_CONNECTION=mysql/; s/^# *(DB_(HOST|PORT|DATABASE|USERNAME|PASSWORD))=/\1=/; s/^DB_DATABASE=.*/DB_DATABASE=todo_app/' .env

echo
echo "Done. Next:"
echo "  1. Create a MySQL database named todo_app and check DB_USERNAME / DB_PASSWORD in todo-app/.env"
echo "  2. cd todo-app && php artisan migrate"
echo "  3. npm run dev   (terminal 1)   and   php artisan serve   (terminal 2)"
