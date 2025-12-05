# Student CRUD (MERN)

Simple MERN CRUD application to manage student records.

## Overview
- Backend: Node.js, Express.js, MongoDB (Mongoose).
- Frontend: React (Vite), Axios, React Router.
- Features: Create, read, update, and delete student records with confirmation before deletion.

## Installation

1. Clone the repository and open it in your terminal.

### Backend setup
```bash
cd backend
npm install
```

### Frontend setup
```bash
cd frontend
npm install
```

## Run Instructions

### Start backend
```bash
cd backend
npm run dev   # or npm start
```
The server connects to `mongodb://localhost:27017/studentdb` and listens on port `5000`.

### Start frontend
```bash
cd frontend
npm run dev
```
The app runs on Vite's default port (`5173`).

## API Endpoints
- `POST /api/students` – Create a student.
- `GET /api/students` – Fetch all students.
- `GET /api/students/:id` – Fetch one student by ID.
- `PUT /api/students/:id` – Update a student.
- `DELETE /api/students/:id` – Delete a student.

## Submission Details
- GitHub Repository Link: _add link here_
- Screenshots: _add screenshots here_


