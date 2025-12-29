# PERN Stack Tutorial 🚀

A full-stack web application built using the **PERN Stack** — PostgreSQL, Express.js, React, and Node.js.  
This project demonstrates how a modern full-stack application works end-to-end, from database to UI.

---

## Tech Stack
React (Vite), Node.js, Express.js, PostgreSQL, JavaScript

---

## Run Project (One-Time Setup)

```bash
# Clone repository
git clone https://github.com/prajwal-tech07/pern-tutorial.git
cd pern-tutorial

# Backend setup
cd backend
npm install

# Create .env file (edit values)
echo "PORT=5000
DB_USER=your_postgres_user
DB_PASSWORD=your_postgres_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=your_database_name" > .env

# Start backend
npm start

# Frontend setup
cd ../frontend
npm install
npm run dev
