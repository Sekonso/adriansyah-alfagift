# Task Tracker

Tack managemenet web app. Built as an assignment for technical test in maganghub internship in PT. Global Loyalty Indonesia.

# Table of Contents

Tech Stack

- [Tech Stack](#tech-stack)
  - [Main requirements](#main-requirements)
  - [Backend](#backend)
  - [Frontend](#frontend)

Folder Structures

- [Structure (project)](#structure-project)
- [Structure (Backend)](#structure-backend)
- [Structure (Frontend)](#structure-frontend)

Backend

- [Backend (How to run)](#backend-how-to-run)
  - [1. Move the root directory on your terminal to backend directory](#1-move-the-root-directory-on-your-terminal-to-backend-directory)
  - [2. Create and activate the virtual environment](#2-create-and-activate-the-virtual-environment)
  - [3. Install dependencies](#3-install-dependencies)
  - [4. Setup PostgreSQL Database](#4-setup-postgresql-database)
  - [5. Configure environment variables](#5-configure-environment-variables)
  - [6. Run the server](#6-run-the-server)
  - [6.1 Run a seeder (optional)](#61-run-a-seeder-optional)
- [Backend (Environment Variables)](#backend-environment-variables)
- [Backend (API Endpoints)](#backend-api-endpoints)
  - [1. GET /tasks](#1-get-tasks)
  - [2. POST /tasks](#2-post-tasks)
  - [3. PUT /tasks/{id}](#3-put-tasksid)
  - [4. DELETE /tasks/{id}](#4-delete-tasksid)
  - [5. GET /tasks/stats](#5-get-tasksstats)
- [Backend (notes)](#backend-notes)

Frontend

- [Frontend (How to run)](#frontend-how-to-run)
  - [1. Move the root directory to the frontend directory](#1-move-the-root-directory-to-the-frontend-directory)
  - [2. Install all the required dependencies](#2-install-all-the-required-dependencies)
  - [3. Configure environment variables](#3-configure-environment-variables-1)
  - [5. Run the frontend app in the development server](#5-run-the-frontend-app-in-the-development-server)
- [Frontend (Environment Variables)](#frontend-environment-variables)
- [Frontend (notes)](#frontend-notes)

## Tech Stack

### Main requirements

- Python [3.14.6]
- Node.JS [26.1.0]
- PostgreSQL [18.4]

### Backend

- FastAPI (API Framework)
- PostgreSQL (Database)
- SQLAlchemy (ORM)
- Uvicorn (Server)

### Frontend

- React (Front-end library)
- Tailwind CSS (CSS Framework)
- Shadcn (Component libary)
- Vite (Module bundlers)

## Structure (project)

Here is the general structure of this project. The more detailed structure of the stack can be seen on backend/frontend structure section.

```
[adriansyah-alfagift]/
├── backend/
├── frontend/
└── README.md
```

## Structure (Backend)

The backend can be stuctured as below

```
backend/
│   ├── .venv/
│   ├── app/
│   │   ├── main.py
│   │   ├── core/
│   │   │   └── config.py
│   │   ├── db/
│   │   │   ├── database.py
│   │   │   └── seeder.py
│   │   ├── models/
│   │   │   └── task.py
│   │   ├── schemas/
│   │   │   └── tasks_schema.py
│   │   ├── services/
│   │   │   └── task_services.py
│   │   ├── routers/
│   │   │   └── task_router.py
│   │   └── error_handlers.py
│   ├── .env
│   ├── pyproject.py
```

## Structure (Frontend)

The frontend can be stuctured as below

```
frontend/
│   ├── node_modules/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── lib/
│   │   ├── types/
│   ├── App.tsx
│   ├── main.tsx
│   ├── .env
│   ├── index.html
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── package.json
│   ├── components.json
```

## Backend (How to run)

### 1. Move the root directory on your terminal to backend directory

```bash
cd backend
```

### 2. Create and activate the virtual environment

```bash
# 1. Create virtual environment
python -m venv .venv

# 2. Activate virtual environment
# git bash
source .venv/Scripts/activate
```

### 3. Install dependencies

All the API main dependencies are stored inside of `backend/pyproject.toml`

```bash
pip install -e .
```

### 4. Setup PostgreSQL Database

This API uses PostgreSQL as the database with SQLalchemy as the ORM. The API will later connect directly to the database, it is required to create a brand new database for this project first because the connection will directed to this specific database.

```bash
CREATE DATABASE task_tracker;
```

### 5. Configure environment variables

Create `.env` file and fill the required variables. The references can be seen on `.env.example`

```bash
cp .env.example .env
```

Take a look at [Environment Variables](#backend-environment-variables) for all the required env list.

### 6. Run the server

```bash
uvicorn app.main:app --reload
```

The server will default be running on `http://localhost:8000`. Database table will automatically created when app is initialized.

There is also built-in documentation provided by Swagger UI that can be accessed via `http://localhost:8000/docs`.

### 6.1 Run a seeder (optional)

This API provide a seeder to show a sample data of the tasks. Make sure to complete all the previous step before running the seeder.

Then run:

```bash
python app/db/seeder.py
```

## Backend (Environment Variables)

Create here is the list of `.env` required variables to fill for the backend to run:

| Variable       | Description                                            | Example                                                 |
| -------------- | ------------------------------------------------------ | ------------------------------------------------------- |
| `DATABASE_URL` | Connection string PostgreSQL                           | `postgresql://username:password@localhost:port/db_name` |
| `FRONTEND_URL` | The url of current running frontend project (For CORS) | `http://localhost:port`                                 |

See `.env.example` for the references.

## Backend (API Endpoints)

### 1. `GET /tasks`

Get all the available task.

**Response `200 OK`**

```json
[
  {
    "id": 1,
    "title": "Belajar FastAPI",
    "description": "Membaca dokumentasi resmi",
    "status": "In Progress",
    "created_at": "2025-07-15T10:00:00",
    "updated_at": "2025-07-15T10:00:00"
  }
]
```

### 2. `POST /tasks`

Create a new task.

**Request Body**

- `title` is required
- `description` is optional
- `status` is optional. When included, the value must match either of these: `Todo`/`In Progress`/`Done`

**Request Body (example)**

```json
{
  "title": "Judul task",
  "description": "Deskripsi opsional",
  "status": "Todo"
}
```

**Response `201 Created`**

```json
{
  "id": 2,
  "title": "Judul task",
  "description": "Deskripsi opsional",
  "status": "Todo",
  "created_at": "2025-07-15T11:00:00",
  "updated_at": "2025-07-15T11:00:00"
}
```

**Response `422 Unprocessable Content`**

```json
{
    "detail": [
        {
            "type": "missing",
            "loc": [
                "body"
            ],
            "msg": "Field required",
            "input": null
        }
    ]
}
```

### 3. `PUT /tasks/{id}`

Update a task by id.

**Request Params**

- `id` = id of existing tasks

**Request Body**

- `title` is optional
- `description` is optional
- `status` is optional. When included, the value must match either of these: `Todo`/`In Progress`/`Done`

**Request Body (example)**

```json
{
  "status": "Done"
}
```

**Response `200 OK`**

```json
{
  "title": "Judul task",
  "description": "Deskripsi opsional",
  "status": "Done"
}
```

**Response** `404 Not Found`

```json
{
  "detail": "Task not found"
}
```

### 4. `DELETE /tasks/{id}`

Delete a task by id.

**Response `200 OK`**

```json
{
  "message": "Task deleted successfully"
}
```

**Response** `404 Not Found`

```json
{
  "detail": "Task not found"
}
```

### 5. `GET /tasks/stats`

Get statistics of the tasks.

**Response `200 OK`**

```json
{
  "total": 10,
  "todo": 4,
  "in_progress": 3,
  "done": 3
}
```

## Backend (notes)

- App server restart is required after configuring `.env`
- Tables are automatically created when app start, but the database must be created during setup.

## Frontend (How to run)

### 1. Move the root directory to the frontend directory

```bash
cd frontend
```

### 2. Install all the required dependencies

```bash
npm install
```

### 3. Configure environment variables

Create `.env` file and fill the required variables. The references can be seen on `.env.example`

```bash
cp .env.example .env
```

Take a look at [Environment Variables](#frontend-environment-variables) for all the required env list.

### 5. Run the frontend app in the development server

After everything is setup. Run the app using scripts below

```bash
npm run dev
```

## Frontend (Environment Variables)

Create here is the list of `.env` required variables to fill for the frontend to run:

| Variable       | Description     | Example                 |
| -------------- | --------------- | ----------------------- |
| `VITE_API_URL` | Api url address | `http://localhost:port` |

See `.env.example` for the references.

## Frontend (notes)

- Frontend might can't request to API due to CORS issue. Appropriate `FRONTEND_URL` need to be filled the backend `.env` so it can register the frontend address to the CORS. Then restart the API to apply changes
