# LinkHub

A full-stack **MERN** link-in-bio platform inspired by Linktree. Create a unique `/:username` page, manage your profile and links from a protected dashboard, control visibility and ordering, and share one clean link everywhere.

---

## Features

- **Authentication**: Register, login, logout, and persistent session checks using `bcrypt` password hashing and **JWT in `HttpOnly` cookies** (no tokens stored in `localStorage`).
- **Protected Dashboard**: Responsive sidebar (desktop) and tab navigation (mobile) with live link counts and dynamic public URL copy/open actions.
- **Profile Management**: Update `username`, `displayName`, `bio`, and `avatarUrl` with live preview, changed-field diffing, and reserved-slug protection.
- **Link Management (CRUD)**: Add, edit, delete (inline confirmation), enable/disable toggle, and reorder links using accessible move-up/move-down controls backed by atomic MongoDB updates.
- **Public Profile Pages**: Fast, mobile-first `/:username` page displaying only public profile fields and active links in order — with graceful loading, empty, error-retry, and 404 states.
- **Security & Validation**:
  - Strict ownership authorization (`user: req.user._id`) on all link mutations.
  - Safe URL protocol validation (`http://` and `https://` only).
  - Centralized Express error handling & `express-validator` field-level validation.
  - Reserved route slugs blocked from registration (`login`, `register`, `dashboard`, `settings`, `api`, etc.).
  - `helmet` security headers and allowlisted CORS with `credentials: true`.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 18, Vite 6, Tailwind CSS 3, React Router DOM 7, Axios, Lucide React |
| **Backend** | Node.js, Express.js (MVC), Mongoose, `express-validator`, `helmet`, `cors`, `cookie-parser`, `morgan` |
| **Database** | MongoDB (local or MongoDB Atlas) |
| **Auth** | `jsonwebtoken` (JWT in `HttpOnly` cookies), `bcrypt` |

---

## Architecture

```text
Browser (React + Vite + Tailwind)
   │  REST JSON + HttpOnly JWT Cookie (withCredentials: true)
   ▼
Express API (MVC)
   ├── Routes       (auth, users, links, public)
   ├── Middleware   (protect, validate, notFound, errorHandler)
   ├── Controllers  (business logic & ownership enforcement)
   └── Models       (User, Link via Mongoose)
   │
   ▼
MongoDB / MongoDB Atlas
```

### Folder Structure

```text
LinkHub/
├── backend/
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── app.js
│       ├── server.js
│       ├── config/db.js
│       ├── constants/reservedUsernames.js
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── utils/
│       └── validators/
└── frontend/
    ├── .env.example
    ├── vercel.json
    ├── package.json
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── context/AuthContext.jsx
        ├── services/
        ├── components/
        │   ├── common/
        │   ├── layout/
        │   └── links/
        └── pages/
```

---

## Screenshots

> Add screenshots of your deployed app here (e.g., `docs/screenshots/landing.png`, `dashboard.png`, `links.png`, `public-profile.png`).

---

## Local Setup

### Prerequisites
- Node.js 18+
- MongoDB running locally (`mongodb://127.0.0.1:27017`) **or** a MongoDB Atlas cluster

### 1. Clone the repository
```bash
git clone https://github.com/vanshchaudharyx/LinkHub.git
cd LinkHub
```

### 2. Configure & run the backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Update `backend/.env`:
```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/linkhub
CLIENT_URL=http://localhost:5173
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
COOKIE_SAME_SITE=lax
```

### 3. Configure & run the frontend
```bash
cd ../frontend
cp .env.example .env
npm install
npm run dev
```

`frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

Open `http://localhost:5173` in your browser.

---

## API Reference

All responses follow `{ success: boolean, message?: string, data?: object, errors?: [{ field, message }] }`.

### Health
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | API health check |

### Authentication
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Register a new user and set `HttpOnly` JWT cookie |
| `POST` | `/api/auth/login` | Public | Authenticate user and set `HttpOnly` JWT cookie |
| `POST` | `/api/auth/logout` | Private | Clear auth cookie |
| `GET` | `/api/auth/me` | Private | Return currently authenticated user |

### Profile
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `PATCH` | `/api/users/profile` | Private | Update `username`, `displayName`, `bio`, or `avatarUrl` |

### Links
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/links` | Private | List all links owned by authenticated user (sorted by `order`) |
| `POST` | `/api/links` | Private | Create a new link |
| `PATCH` | `/api/links/reorder` | Private (owner) | Persist link ordering via `{ orderedIds: string[] }` |
| `PATCH` | `/api/links/:id/toggle` | Private (owner) | Toggle link `isActive` status |
| `PATCH` | `/api/links/:id` | Private (owner) | Update link fields |
| `DELETE` | `/api/links/:id` | Private (owner) | Delete a link |

### Public Profile
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/public/:username` | Public | Fetch public profile info and active links only (no email/password) |

---

## Deployment Guide

### 1. Database — MongoDB Atlas
1. Create a free M0 cluster in [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Add a database user and copy your connection string (`mongodb+srv://...`).
3. Configure Network Access to allow your backend host's outbound IPs (or `0.0.0.0/0` for dynamic PaaS hosts).

### 2. Backend — Render / Railway
- **Root Directory**: `backend`
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Environment Variables**:
  ```env
  NODE_ENV=production
  PORT=5000
  MONGO_URI=mongodb+srv://<user>:<password>@<cluster>/linkhub?retryWrites=true&w=majority
  CLIENT_URL=https://your-frontend.vercel.app
  JWT_SECRET=<strong-random-64-char-secret>
  JWT_EXPIRES_IN=7d
  COOKIE_SAME_SITE=none
  ```
  > `app.set('trust proxy', 1)` and `COOKIE_SAME_SITE=none` (with `secure: true`) are pre-configured so cross-origin `HttpOnly` cookies work cleanly between Vercel and Render/Railway over HTTPS.

### 3. Frontend — Vercel
- **Root Directory**: `frontend`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Environment Variable**:
  ```env
  VITE_API_URL=https://your-backend.onrender.com/api
  ```
- [`frontend/vercel.json`](frontend/vercel.json) is already included to rewrite SPA routes (`/dashboard`, `/dashboard/links`, `/:username`, etc.) to `/index.html`.

### 4. Post-Deployment Verification Checklist
- [ ] `GET https://<backend>/api/health` returns `200 OK`
- [ ] Register a new user → cookie is set with `HttpOnly; Secure; SameSite=None`
- [ ] Refresh `/dashboard` → session persists via `GET /api/auth/me`
- [ ] Update profile username/bio/avatar → changes persist across refresh
- [ ] Create, edit, toggle, reorder, and delete links
- [ ] Open `https://<frontend>/<username>` in an incognito window → only active links shown, no email/password exposed
- [ ] Logout clears the cookie and redirects to `/login`
