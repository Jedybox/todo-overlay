# To-Do List (Laravel + React + MySQL)

Single-user to-do app. No login. All CRUD goes through a JSON API (`/api/todos`), the React front-end consumes it, and tasks are stored in MySQL. Completed tasks stay in the list with a strikethrough.

## API

| Method    | Endpoint           | Purpose                              |
|-----------|--------------------|--------------------------------------|
| GET       | `/api/todos`       | List all tasks (open first)          |
| POST      | `/api/todos`       | Create `{ "title": "..." }`          |
| GET       | `/api/todos/{id}`  | Show one task                        |
| PUT/PATCH | `/api/todos/{id}`  | Update `title` and/or `is_done`      |
| DELETE    | `/api/todos/{id}`  | Delete a task                        |

## Quick start (from zero)

```bash
./setup.sh   # creates ./todo-app (fresh Laravel) and applies these files
```

Then create a MySQL database called `todo_app`, set `DB_USERNAME` / `DB_PASSWORD` in `todo-app/.env`, and run `php artisan migrate`, `npm run dev`, `php artisan serve`.

## Setup (after cloning the finished repo)

Requirements: PHP 8.2+, Composer, Node 18+, MySQL 8 (or MariaDB).

```bash
composer install
npm install
cp .env.example .env
php artisan key:generate
# create the database, then set DB_* in .env
php artisan migrate
npm run dev        # terminal 1
php artisan serve  # terminal 2  → http://127.0.0.1:8000
```

Run tests: `php artisan test`
