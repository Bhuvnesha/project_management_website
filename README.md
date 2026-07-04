# Project Management System

A full-stack project management application built with **Laravel 12**, **React**, **Inertia.js**, **Bootstrap 4**, and **MySQL**.

## Features

- **Role-based access** — Admin (full CRUD) and Team Member (view + update own records)
- **Project management** — create, view, edit, delete projects with status tracking
- **Inline project assignment** — admins can assign/reassign projects to team members from the list page
- **Task management** — create, view, edit, delete tasks assigned to projects
- **Inline status updates** — change task status directly from list/view pages
- **Dashboard** — summary cards (total projects/tasks, completed, in-progress) + recent activity
- **User authentication** — register, login, logout with session management
- **Profile settings** — update name/email and change password
- **Ownership** — team members only see and update their own projects/tasks

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Laravel 12, PHP 8.2+ |
| Database | MySQL |
| Frontend | React 19, Inertia.js 3, Bootstrap 4 |
| Build | Vite 7 |

## Requirements

- PHP 8.2+
- Composer 2
- Node.js 20+
- MySQL 8.0+

## Installation

```bash
# 1. Clone the repository
git clone <repo-url> project-management
cd project-management

# 2. Install PHP dependencies
composer install

# 3. Environment setup
cp .env.example .env
# Edit .env and set your database credentials:
# DB_CONNECTION=mysql
# DB_HOST=127.0.0.1
# DB_PORT=3306
# DB_DATABASE=project_management
# DB_USERNAME=root
# DB_PASSWORD=

# 4. Generate app key
php artisan key:generate

# 5. Create the database
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS project_management;"

# 6. Run migrations
php artisan migrate

# 7. Seed default users
php artisan db:seed

# 8. Install frontend dependencies
npm install

# 9. Build frontend assets
npm run build
```

## Running the App

```bash
# Terminal 1 — Laravel dev server
php artisan serve

# Terminal 2 — Vite dev server (for hot-reload during development)
npm run dev
```

Visit `http://localhost:8000` in your browser.

## Default Users

| Email | Password | Role |
|---|---|---|
| admin@example.com | password | Admin |
| member@example.com | password | Team Member |

## Role Permissions

| Action | Admin | Team Member |
|---|---|---|
| View projects/tasks | All records | Own records only |
| Create projects/tasks | Yes | No |
| Assign project ownership | Yes | No |
| Edit/Update | All records | Own records only |
| Delete | Yes | No |
| Update task status | All records | Own records only |
| Settings (profile) | Yes | Yes |

## Project Structure

```
app/
├── Http/
│   ├── Controllers/
│   │   ├── AuthController.php      # Login, register, logout
│   │   ├── DashboardController.php # Dashboard stats
│   │   ├── ProjectController.php   # Project CRUD + assign
│   │   ├── SettingsController.php  # Profile & password settings
│   │   └── TaskController.php      # Task CRUD + status
│   └── Middleware/
│       └── HandleInertiaRequests.php
├── Models/
│   ├── Project.php
│   ├── Task.php
│   └── User.php
└── Policies/
    ├── ProjectPolicy.php
    └── TaskPolicy.php

resources/js/
├── Layouts/
│   ├── AuthenticatedLayout.jsx     # Sidebar + top bar
│   └── Layout.jsx                  # Public navbar
└── Pages/
    ├── Auth/
    │   ├── Login.jsx
    │   └── Register.jsx
    ├── Projects/
    │   ├── Index.jsx
    │   ├── Create.jsx
    │   ├── Edit.jsx
    │   └── Show.jsx
    ├── Tasks/
    │   ├── Index.jsx
    │   ├── Create.jsx
    │   ├── Edit.jsx
    │   └── Show.jsx
    ├── Dashboard.jsx
    ├── Landing.jsx
    └── Settings.jsx

routes/web.php                     # All application routes
database/seeders/DatabaseSeeder.php # Default users
```

## Routes

| Method | URI | Description |
|---|---|---|
| GET | `/` | Landing page |
| GET | `/login` | Login form |
| POST | `/login` | Authenticate |
| GET | `/register` | Registration form |
| POST | `/register` | Register |
| POST | `/logout` | Logout |
| GET | `/dashboard` | Dashboard |
| GET | `/settings` | Settings page |
| PATCH | `/settings/profile` | Update name/email |
| PATCH | `/settings/password` | Update password |
| GET | `/projects` | List projects |
| PATCH | `/projects/{id}/assign` | Assign project to team member |
| POST | `/projects` | Create project |
| GET | `/projects/create` | Create project form |
| GET | `/projects/{id}` | View project |
| GET | `/projects/{id}/edit` | Edit project form |
| PUT | `/projects/{id}` | Update project |
| DELETE | `/projects/{id}` | Delete project |
| GET | `/tasks` | List tasks |
| POST | `/tasks` | Create task |
| GET | `/tasks/create` | Create task form |
| GET | `/tasks/{id}` | View task |
| GET | `/tasks/{id}/edit` | Edit task form |
| PUT | `/tasks/{id}` | Update task |
| DELETE | `/tasks/{id}` | Delete task |
| PATCH | `/tasks/{id}/status` | Update task status |
