# Student Management System (Full Stack)

A full-stack app to register, view, search, edit and delete students.
Built for the Codomax Digital Solutions internship (Week 4).

**Stack:** React.js (Vite) + Node.js + Express.js + MySQL

## Features
- Register students with validation (client side and server side)
- View all students, live search by name, roll number, email or department
- Edit and delete students
- Duplicate roll numbers and emails are rejected
- Responsive design
- One server runs both the API and the built React app, which makes deployment simple

## Project structure
```
client/   React app (components, API calls, styles)
server/   Express API, MySQL connection, validation
package.json   root scripts used for deployment
```

## Run locally
1. Install Node.js (LTS) and MySQL Server.
2. Create an empty database in MySQL: `CREATE DATABASE student_db;` (the table is created automatically on first start).
3. Copy `server/.env.example` to `server/.env` and set `DB_PASSWORD`.
4. Install packages:
```bash
npm install --prefix server
npm install --prefix client
```
5. Start the backend in one terminal and the frontend in another:
```bash
npm run dev:server
npm run dev:client
```
6. Open the link Vite prints (usually http://localhost:5173). Requests to `/api` are forwarded to the server on port 3000.

## Run as one app (production mode)
```bash
npm run build
npm start
```
Open http://localhost:3000.

## API
| Method | URL | Purpose |
|--------|-----|---------|
| GET | `/api/health` | Check database connection |
| POST | `/api/students` | Register a student |
| GET | `/api/students?search=text` | List or search students |
| GET | `/api/students/:id` | Get one student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

## Deploy (Render web service + cloud MySQL)
1. Push this project to GitHub. Do not upload `server/.env`.
2. Create a MySQL database online that gives you a host, port, user, password and database name. Free MySQL plans change often, so check what is available.
3. On render.com, create a **Web Service** from your GitHub repo with:
   - Build command: `npm run build`
   - Start command: `npm start`
4. Add environment variables: `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, and `DB_SSL=true` if the database requires SSL.
5. Deploy. Open `https://your-app.onrender.com/api/health` to confirm the database is connected, then open the main URL.
