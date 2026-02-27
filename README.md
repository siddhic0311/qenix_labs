# Task Manager

A full-stack Task Management app built with Next.js 14, NestJS, and MongoDB Atlas.

## Tech Stack

- **Frontend**: Next.js 14 (App Router), Tailwind CSS
- **Backend**: NestJS, Mongoose, dotenv
- **Database**: MongoDB Atlas
- **Auth**: JWT via Passport

---

## Getting Started

### Prerequisites
- Node.js >= 18
- A MongoDB Atlas account and connection string

---

### 1. Backend

```bash
cd backend
cp .env.example .env
# Fill in your MONGODB_URI and JWT_SECRET in .env
npm install
npm run start:dev
```

Runs at: `http://localhost:4000`

---

### 2. Frontend

```bash
cd frontend
cp .env.local.example .env.local
npm install
npm run dev
```

Runs at: `http://localhost:3000`

---

## Environment Variables

### `backend/.env`
```
PORT=4000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/taskmanager
JWT_SECRET=your_secret_here
FRONTEND_URL=http://localhost:3000
```

### `frontend/.env.local`
```
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```
