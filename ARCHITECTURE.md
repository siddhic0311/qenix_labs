# ARCHITECTURE.md

## 1. System Overview

Task Manager is a full-stack Task Management application. The Next.js frontend communicates with the NestJS REST API over HTTP using JWT Bearer tokens. The NestJS backend connects to MongoDB Atlas via Mongoose to persist users and tasks.

---

## 2. Folder Structure

```
task-manager/
├── backend/
│   └── src/
│       ├── main.ts           # Entry point, dotenv/config, CORS, validation pipe
│       ├── app.module.ts     # Root module
│       ├── auth/             # JWT auth: register, login, strategy, guard
│       ├── tasks/            # Task CRUD: schema, DTOs, service, controller
│       └── users/            # User schema and service
├── frontend/
│   └── src/
│       ├── app/              # Next.js App Router pages
│       │   ├── login/
│       │   ├── register/
│       │   └── dashboard/
│       ├── components/       # TaskCard, TaskModal
│       ├── context/          # AuthContext (React Context + localStorage)
│       └── lib/              # Axios instance with interceptors
```

---

## 3. Database Schema

### User
```js
{
  name: String,        // Display name
  email: String,       // Unique, lowercased
  password: String,    // bcrypt hashed (stripped from JSON output)
  createdAt: Date,
  updatedAt: Date,
}
```

### Task
```js
{
  title: String,       // Required, max 200 chars
  description: String, // Optional, max 1000 chars
  status: String,      // 'todo' | 'in_progress' | 'done'
  priority: String,    // 'low' | 'medium' | 'high'
  dueDate: Date,       // Optional
  user: ObjectId,      // Ref to User — scopes tasks per user
  createdAt: Date,
  updatedAt: Date,
}
```

---

## 4. API Endpoints

Base path: `/api`

| Method | Path | Auth | Body / Query | Response |
|---|---|---|---|---|
| POST | `/auth/register` | No | `{ name, email, password }` | `{ token, user }` |
| POST | `/auth/login` | No | `{ email, password }` | `{ token, user }` |
| GET | `/auth/me` | Yes | — | `{ user }` |
| GET | `/tasks` | Yes | `?status=&priority=&sortBy=&order=` | `Task[]` |
| POST | `/tasks` | Yes | `{ title, description?, status?, priority?, dueDate? }` | `Task` |
| GET | `/tasks/:id` | Yes | — | `Task` |
| PATCH | `/tasks/:id` | Yes | Any task fields | `Task` |
| DELETE | `/tasks/:id` | Yes | — | `{ message }` |

---

## 5. Auth Flow

1. **Register/Login** → backend hashes password (bcrypt, 10 rounds), returns a signed JWT
2. **JWT payload**: `{ sub: userId, email }`, expires in 7 days
3. **Protected routes**: `JwtAuthGuard` validates the Bearer token on every request, attaches `req.user`
4. **Frontend**: Token stored in `localStorage`, attached via Axios request interceptor. A 401 response clears storage and redirects to `/login`

---

## 6. AI Tools Used

| Tool | Used for | Reviewed / changed |
|---|---|---|
| Gemini | NestJS boilerplate, schemas, DTOs, auth flow | Verified all logic, removed unused imports, added dotenv/config |
| Claude | Tailwind UI components and page layouts | Rewrote design direction, color palette, typography choices |
| Claude | Documentation structure |

---

## 7. Decisions & Trade-offs

- **dotenv loaded in `main.ts`** — simpler than `@nestjs/config`, no extra module needed
- **localStorage for JWT** — straightforward for an internship project; httpOnly cookies would be safer in production
- **Tailwind CSS** — utility-first, fast to iterate, no custom CSS files needed
- **React Context for auth** — no Redux needed; auth state is simple and local
- **Tasks re-fetched on filter change** — server-side filtering is used (not client-side) to exercise the backend query logic

**What I'd improve with more time:**
- Pagination for large task lists
- httpOnly cookie auth instead of localStorage
- Unit tests for TasksService
- Optimistic UI updates to avoid re-fetching after mutations
- Drag-and-drop Kanban board view