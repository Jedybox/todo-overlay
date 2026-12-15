# To-Do List — Laravel + React + MySQL

A basic single-user to-do app. There is no login. Every create, read, update and delete goes through a JSON API (`/api/todos`), the React front-end consumes that API, and all tasks are stored in MySQL. Completed tasks stay in the list and are shown with a strikethrough, similar to Google Keep.

## Features

- Add, edit (Edit button or double-click the title), complete and delete tasks
- Completed tasks remain visible with a strikethrough and are listed below open tasks
- REST API with server-side validation
- Feature tests for the API
- Light and dark theme (follows the system setting)

## Tech stack

- PHP 8.2+ / Laravel
- React 18 + Vite (`laravel-vite-plugin`)
- MySQL 8

## API

All endpoints accept and return JSON. Send the header `Accept: application/json`.

| Method    | Endpoint          | Purpose                           | Success |
|-----------|-------------------|-----------------------------------|---------|
| GET       | `/api/todos`      | List all tasks (open ones first)  | 200     |
| POST      | `/api/todos`      | Create a task: `{"title": "..."}` | 201     |
| GET       | `/api/todos/{id}` | Show one task                     | 200     |
| PUT/PATCH | `/api/todos/{id}` | Update `title` and/or `is_done`   | 200     |
| DELETE    | `/api/todos/{id}` | Delete a task                     | 204     |

Validation: `title` is required (string, max 255); `is_done` must be a boolean. Invalid input returns `422` with error details.

Example:

```bash
curl -X POST http://127.0.0.1:8000/api/todos \
  -H "Content-Type: application/json" -H "Accept: application/json" \
  -d '{"title":"Buy milk"}'

curl -X PATCH http://127.0.0.1:8000/api/todos/1 \
  -H "Content-Type: application/json" -H "Accept: application/json" \
  -d '{"is_done":true}'
```

## Requirements

- PHP 8.2 or newer with the extensions `pdo_mysql`, `mbstring`, `xml`, `curl`, `tokenizer`, `fileinfo` and `openssl`
- Composer 2
- Node.js 18 or newer and npm
- MySQL 8 (8.0 or 8.4)

## Setup

### 1. Install dependencies

```bash
composer install
npm install
```

### 2. Create the database and a user

Log in to MySQL as an administrator (for example `mysql -u root -p`) and run:

```sql
CREATE DATABASE todo_app CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'todo'@'localhost' IDENTIFIED BY 'todo_pass';
CREATE USER 'todo'@'127.0.0.1' IDENTIFIED BY 'todo_pass';
GRANT ALL PRIVILEGES ON todo_app.* TO 'todo'@'localhost';
GRANT ALL PRIVILEGES ON todo_app.* TO 'todo'@'127.0.0.1';
FLUSH PRIVILEGES;
```

Use your own password in real setups. You can also use an existing MySQL user instead.

### 3. Configure the environment

```bash
cp .env.example .env
php artisan key:generate
```

Edit `.env` so the database section matches:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=todo_app
DB_USERNAME=todo
DB_PASSWORD=todo_pass
```

### 4. Run the migrations

```bash
php artisan migrate
```

This creates the `todos` table (`id`, `title`, `is_done`, `created_at`, `updated_at`).

### 5. Start the app

Run these in two terminals:

```bash
npm run dev          # Vite dev server (React, hot reload)
php artisan serve    # Laravel at http://127.0.0.1:8000
```

Open http://127.0.0.1:8000.

For a production-style build, run `npm run build` once and then only `php artisan serve`.

## Running the tests

```bash
php artisan test
```

The tests use Laravel's default test database settings (in-memory SQLite), so the `php-sqlite` / `pdo_sqlite` PHP extension must be enabled. They do not touch your MySQL data.

## Linux notes (Arch / CachyOS)

- Arch's official repositories ship **MariaDB**, not Oracle MySQL, and the package name `mysql` resolves to MariaDB. For real MySQL use the AUR package `mysql84` (it compiles from source and conflicts with `mariadb`, so remove MariaDB first). Alternatively run MySQL in Docker:
  ```bash
  docker run -d --name todo-mysql -e MYSQL_ROOT_PASSWORD=root \
    -e MYSQL_DATABASE=todo_app -e MYSQL_USER=todo -e MYSQL_PASSWORD=todo_pass \
    -p 127.0.0.1:3306:3306 mysql:8
  ```
- Several PHP extensions are disabled by default in `/etc/php/php.ini`. Uncomment `extension=pdo_mysql`, `extension=mysqli`, `extension=iconv`, `extension=curl` and `extension=pdo_sqlite`.
- The app also runs unchanged on MariaDB, since it only uses standard SQL through Laravel's `mysql` driver.

## Troubleshooting

| Problem | Fix |
|---|---|
| `could not find driver` | Enable `pdo_mysql` in `php.ini` and check with `php -m \| grep pdo_mysql`. |
| `Access denied for user 'todo'@'localhost'` | The MySQL user does not exist or the password differs from `.env`. Recreate it (step 2), then run `php artisan config:clear`. |
| `Connection refused` | MySQL is not running. Start the service and check `DB_HOST` / `DB_PORT`. |
| Blank page or `Vite manifest not found` | Run `npm run dev` (or `npm run build`) before opening the page. |
| `Unable to locate file in Vite manifest` after an update | Run `npm run build`, or restart `npm run dev`. |

## Project layout

```
app/Models/Todo.php                         Eloquent model
app/Http/Controllers/Api/TodoController.php CRUD API controller
database/migrations/*_create_todos_table.php
routes/api.php                              API routes
routes/web.php                              Serves the React single page
resources/views/app.blade.php               HTML shell for React
resources/js/                               React app (App.jsx, TodoItem.jsx, api.js)
resources/css/app.css                       Styles
tests/Feature/TodoApiTest.php               API tests
```

Laravel's `php artisan install:api` scaffolding also adds Sanctum; it is not used because the app has no authentication.
