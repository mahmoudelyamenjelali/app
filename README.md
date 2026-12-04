# Notes Perso: Full-Stack Personal Notes App

A full-stack web application where each user signs up, logs in and manages their own private notes, sorted and filtered by priority.
It is built as two separate apps: a **Laravel 12 REST API** secured with **Sanctum** tokens, and a **React 19** single-page front end.

![Notes dashboard](screenshots/notes.png)

| Login | Mobile |
|---|---|
| ![Login page](screenshots/login.png) | ![Mobile view](screenshots/mobile.png) |

## Features

- **Authentication:** register, log in and log out, with bearer tokens issued by Laravel Sanctum and passwords hashed with bcrypt
- **Private data:** every note query is scoped to the signed-in user. A user can't read, edit or delete someone else's note, because the API answers 404.
- **Notes CRUD:** create, edit and delete notes with a title (max 100 characters), optional content and a priority (Basse / Moyenne / Haute)
- **Filtering:** filter by priority, with a live note counter. Newest notes come first.
- **Protected routes:** the React router blocks `/notes` for signed-out users. An Axios interceptor adds the token to each request and sends the user back to the login page on a 401.
- **UX:** server-side and client-side validation, toast notifications and a responsive layout

## Tech stack

| Layer | Tools |
|---|---|
| Back end | PHP 8.2, Laravel 12, Laravel Sanctum, Eloquent ORM, SQLite |
| Front end | React 19, Vite 8, React Router 7, Axios, Context API, custom CSS |
| Tooling | Composer, npm, ESLint |

## Architecture

```
notes-app-backend/    Laravel REST API (http://localhost:8000/api)
  routes/api.php      public: POST /register, /login
                      protected (auth:sanctum): POST /logout, GET|POST /notes, PUT|DELETE /notes/{id}
  app/Http/Controllers/AuthController.php, NoteController.php
  app/Models/User.php, Note.php
notes-app-frontend/   React SPA (http://localhost:5173)
  src/api/axios.js            API client and auth interceptors
  src/context/AuthContext.jsx global auth state
  src/pages/                  Login, Register, Notes
  src/components/             NoteForm, NoteList, NoteItem, PrivateRoute, Toast
```

## Getting started

**Requirements:** PHP 8.2+, Composer, Node.js 20+

```bash
# 1. API
cd notes-app-backend
composer install
cp .env.example .env
php artisan key:generate
touch database/database.sqlite        # Windows: type nul > database\database.sqlite
php artisan migrate
php artisan serve                     # http://localhost:8000

# 2. Front end (in a second terminal)
cd notes-app-frontend
npm install
npm run dev                           # http://localhost:5173
```

Open http://localhost:5173, create an account and start adding notes.
CORS is set up for `http://localhost:5173` in `notes-app-backend/config/cors.php`.

## API reference

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/register` | No | Create an account and return a token |
| POST | `/api/login` | No | Return a token |
| POST | `/api/logout` | Yes | Revoke the current token |
| GET | `/api/notes` | Yes | List the user's notes (newest first) |
| POST | `/api/notes` | Yes | Create a note `{title, content?, priority}` |
| PUT | `/api/notes/{id}` | Yes | Update one of the user's notes |
| DELETE | `/api/notes/{id}` | Yes | Delete one of the user's notes |

## Context

Built for the Web Programming course (2025/2026).

## Author

**Mahmoud Elyamen Jelali** · [GitHub](https://github.com/mahmoudelyamenjelali) · [LinkedIn](https://www.linkedin.com/in/mahmoud-el-yamen-jelali-abb836331)
