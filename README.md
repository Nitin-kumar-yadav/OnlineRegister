# HAL Online Register — Dynamic Register & Data Management System

A full-stack web application for creating custom digital registers, defining dynamic column schemas (`String`, `Number`, `Date`, `Boolean`), logging entries with auto-incrementing **Letter Numbers**, and exporting records to Excel. Includes a redesigned **Light / Dark Mode** UI, JWT cookie authentication, a 2-user registration cap, Admin user management, and **Favorite Question** password recovery.

---

## Features

- **Dynamic Registers & Live Preview:** Create custom registers with configurable column headers (`String`, `Number`, `Date`, `Boolean`) and preview the resulting table structure before saving.
- **Auto-Incrementing Letter Numbers:** Choose any starting **Letter No.** (e.g., `526`) during creation; each new entry atomically claims and increments the register's `nextLetterNumber` (`#526`, `#527`, `#528`, …). You can also update the starting/next letter number inline inside any register.
- **Smart Entry Capture & Pagination:** Automatically records the client IP address and creation timestamp for every entry, supports date filtering, pagination (20 entries per page), and text truncation with full-value tooltips.
- **Excel Export:** Export all entries (or date-filtered entries) to `.xlsx` spreadsheets with a single click, including `Letter No.`, all dynamic columns, IP address, and timestamp.
- **Authentication & Account Limit:** JWT-based login/signup stored in `httpOnly` (`sameSite: "lax"`) cookies. Public signup forces `role: "user"` and caps non-admin accounts at **2 users**.
- **Favorite Question Password Recovery:** During signup, users pick a preset or custom **Favorite Question** and provide a hashed, case-insensitive answer used in:
  - **Forgot Password** (`/forgot-password`): Two-step account lookup + answer verification + password reset.
  - **Change Password** (`/change-password`): Authenticated password update verified via **Current Password** or **Favorite Question**, with an option to update the recovery question & answer.
- **Access Control:**
  - Any **logged-in user** can delete registers (cascade-deleting all associated entries) with two-step confirmation.
  - Only **Admin** (`role: "admin"`) can view all registered users and delete unknown accounts via `/admin/users` (self-deletion is blocked).
- **Light Mode & Dark Mode UI:** AeroGrid precision design system built with TailwindCSS v4 and CSS custom properties (`data-theme="dark"` / `data-theme="light"`), persisted in `localStorage`, plus global font-size controls (`A−` / `px` / `A+`).

---

## Tech Stack

### Frontend
- **Framework:** React 19 + Vite 8
- **Styling:** TailwindCSS v4 (`@tailwindcss/vite`) + semantic CSS design tokens
- **State Management:** Zustand v5
- **Routing:** React Router v7
- **HTTP Client:** Axios (with `withCredentials: true`)
- **Utilities:** `xlsx`, `file-saver`, `react-hot-toast`, `react-icons`

### Backend
- **Runtime:** Node.js (ES Modules)
- **Framework:** Express v5
- **Database:** MongoDB with Mongoose v9
- **Authentication & Security:** `bcryptjs`, `jsonwebtoken`, `cookie-parser`, `cors`
- **Dev Tooling:** `nodemon`, `dotenv`

---

## Folder Structure

```text
OnlineRegister/
├── package.json                          # Root build & production start scripts
├── README.md                             # Project documentation
│
├── backend/                              # Node.js + Express + MongoDB API
│   ├── .env                              # Backend environment variables
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   ├── test_route.js                     # Simple route smoke-test script
│   └── src/
│       ├── server.js                     # Express entry point, CORS, routes, static prod serving
│       ├── connection/
│       │   └── db.js                     # Mongoose MongoDB connection helper
│       ├── model/
│       │   ├── register.model.js         # Register schema (fields, start/nextLetterNumber)
│       │   ├── data.model.js             # Entry schema (registerId, letterNumber, data, systemIP)
│       │   └── user.model.js             # User schema (username, password, role, favoriteQuestion/Answer)
│       ├── controller/
│       │   ├── register.controller.js    # Register CRUD, atomic letter numbering, entries, IP capture
│       │   └── user.controller.js        # Auth, 2-user cap, forgot/change password, admin user management
│       ├── routes/
│       │   ├── register.route.js         # /api/register routes
│       │   └── user.route.js             # /api/user routes
│       ├── middleware/
│       │   └── auth.middleware.js        # protectRoute (JWT cookie check) & adminOnly role guard
│       └── lib/
│           └── utils.js                  # JWT signing & cookie options (httpOnly, sameSite: lax)
│
└── frontend/                             # React + Vite SPA
    ├── .env                              # Dev backend URL (VITE_BACKEND_URL)
    ├── .env.production                   # Production env (empty for same-origin serving)
    ├── .gitignore
    ├── eslint.config.js
    ├── index.html                        # HTML shell + pre-paint theme script
    ├── package.json
    ├── package-lock.json
    ├── vite.config.js
    ├── public/
    │   ├── favicon.svg
    │   └── icons.svg
    └── src/
        ├── main.jsx                      # React root (BrowserRouter, ThemeProvider, FontSizeProvider)
        ├── App.jsx                       # Route definitions, session check, Toaster
        ├── App.css
        ├── index.css                     # TailwindCSS v4 theme tokens (Dark & Light), utility styles
        ├── assets/                       # Images (hero, aircraft) and local fonts (Inter, ManufacturingConsent)
        ├── constants/
        │   └── securityQuestions.js      # Preset favorite security questions + custom option
        ├── context/
        │   ├── ThemeContext.jsx          # Dark / Light mode state & localStorage persistence
        │   └── FontSizeContext.jsx       # Global font-size adjustment (12px–22px)
        ├── store/
        │   ├── useAuthStore.js           # Auth, session, forgot/change password, admin user actions
        │   └── useRegisterStore.js       # Registers, fields, letter number updates, entries, export
        ├── screen/                       # Full-page views & navigation
        │   ├── Navbar.jsx                # Floating themed navbar, theme toggle, font controls, mobile menu
        │   ├── Home.jsx                  # Landing page (Hero, Fleet, Imperatives, Footer)
        │   ├── Dashboard.jsx             # Register directory with live search & auth status badge
        │   ├── Login.jsx                 # Account / Admin login page (with Forgot Password link)
        │   ├── Signup.jsx                # User signup with favorite security question & answer
        │   ├── ForgotPassword.jsx        # 2-step password reset via favorite question
        │   ├── ChangePassword.jsx        # Change password via current password or favorite question
        │   └── AdminUsers.jsx            # Admin-only user directory with X / 2 limit badge & delete
        └── components/                   # Reusable & feature components
            ├── Hero.jsx                  # Editorial landing hero with aerospace showcase card
            ├── Fleet.jsx                 # Operational platforms showcase (Tejas, Prachand, Dhruv)
            ├── Imperatives.jsx           # Strategic metrics section
            ├── Footer.jsx                # Multi-column footer
            ├── Card.jsx                  # Register card (Letter No. stats, open, logged-in delete)
            ├── CreateRegister.jsx        # Wrapper page for DataFieldSet
            ├── DataFieldSet.jsx          # Dynamic register builder + Start Letter No. + Live Table Preview
            ├── ViewRegister.jsx          # Entry table, Add Entry drawer, Set Letter No., filter, export, pagination
            ├── Entries.jsx               # Entries overview/redirect card
            ├── Register.jsx              # Register overview/redirect card
            ├── Dashboard.jsx             # Legacy dashboard card component
            ├── Loader.jsx                # Themed dual-ring spinner
            └── PageLoader.jsx            # Full-screen loader
```

---

## Working Mechanism

### Architecture Overview

```mermaid
flowchart LR
    UI["React + Vite Frontend<br/>(Zustand + Axios)"] -->|"REST API + httpOnly JWT Cookie"| API["Express v5 Backend<br/>(/api/register, /api/user)"]
    API --> AUTH["auth.middleware.js<br/>(protectRoute / adminOnly)"]
    AUTH --> CTRL["Controllers<br/>(register & user)"]
    CTRL --> DB["MongoDB<br/>(Register, Data, User)"]
    UI -.->|"Client-side .xlsx generation"| XLSX["Excel Export (xlsx)"]
```

### 1. Dynamic Register & Atomic Letter Numbering
1. A user opens `/createregister` (`DataFieldSet.jsx`), enters a **Register Name**, chooses a **Start Letter No.** (integer `>= 0`, default `1`), and defines custom columns (`String`, `Number`, `Date`, `Boolean`).
2. `POST /api/register/create` stores `startLetterNumber` and initializes `nextLetterNumber` to the same value in MongoDB.
3. `POST /api/register/:registerId/fields` saves the column definitions (fields can only be set once per register).
4. Whenever an entry is submitted via `POST /api/register/:registerId/entries`:
   - Field keys are validated against the register's configured columns.
   - The backend captures the client IP address from proxy headers or `req.ip` (falling back to `api.ipify.org` for local/private IPs in development).
   - `Register.findByIdAndUpdate(..., { $inc: { nextLetterNumber: 1 } }, { new: false })` atomically claims the current `letterNumber` and increments `nextLetterNumber` for the next entry, preventing duplicate numbers even under concurrent submissions or after deleting entries.
   - The entry is saved in the `Data` collection with `{ registerId, letterNumber, data, systemIP }`.
5. Legacy registers/entries stored with `startSerialNumber`, `nextSerialNumber`, or `serialNumber` remain readable through automatic fallback checks in both backend and frontend.
6. Inside `/viewregister/:id` (`ViewRegister.jsx`), users can also adjust the upcoming letter number anytime via **Set Letter No.** (`PATCH /api/register/:registerId/letter-number`). If the register has zero entries, both `startLetterNumber` and `nextLetterNumber` are updated.

### 2. Authentication, User Limit & Admin Management
1. On app load (`App.jsx`), `useAuthStore.checkAuth()` calls `GET /api/user/session`, which inspects the JWT cookie and returns `{ user }` (always HTTP `200` with `user: null` when logged out, avoiding `401` console errors).
2. Signup (`POST /api/user/register` or `/signup`) validates all fields, forces `role: "user"`, checks `User.countDocuments({ role: { $ne: "admin" } })`, and blocks new registrations with `403` once **2** non-admin user accounts exist.
3. Passwords and normalized security answers (`answer.trim().toLowerCase()`) are hashed with `bcryptjs` (`10` salt rounds). Sensitive fields (`password`, `favoriteAnswer`) are stripped via `.select("-password -favoriteAnswer")` in all responses.
4. On login/signup, `generateToken()` signs a 15-day JWT and sets it in an `httpOnly`, `sameSite: "lax"` cookie.
5. **Register Deletion** (`DELETE /api/register/:registerId`) requires `protectRoute` (any logged-in user) and cascades to delete all matching `Data` documents.
6. **User Management** (`GET /api/user/all`, `DELETE /api/user/:userId`) requires both `protectRoute` and `adminOnly` (`role === "admin"`). Admins cannot delete their own active account (`400`).

> **Note on Admin Account:** Because `seedAdmin.js` is not included and public signup always assigns `role: "user"`, on a fresh/empty MongoDB database you should create your admin document or update an existing user's `role` field to `"admin"` directly in MongoDB.

### 3. Password Reset & Change Password Flow
- **Forgot Password (`/forgot-password`):**
  1. User enters their username → `POST /api/user/forgot-password/question` returns the saved `favoriteQuestion` (never the hashed answer).
  2. User submits their answer and a new password → `POST /api/user/forgot-password/reset` verifies the normalized answer against the bcrypt hash and updates the password.
- **Change Password (`/change-password`):**
  - Available to signed-in users via `PUT /api/user/change-password`.
  - Users can verify their identity using **either** their **Current Password** or their **Favorite Question** answer, and optionally update their `favoriteQuestion` and `favoriteAnswer` in the same request.

### 4. Theme & Accessibility System
- `frontend/index.html` applies the saved `data-theme` (`dark` by default, or `light`) before React mounts to prevent theme flash.
- `ThemeContext.jsx` keeps `data-theme` and `document.documentElement.style.colorScheme` synced with `localStorage`.
- `FontSizeContext.jsx` scales the root `<html>` font size between `12px` and `22px` and persists the preference.

---

## API Reference

### Register Routes (`/api/register`)

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/create` | Public | Create register (`registerName`, optional `startLetterNumber`) |
| `GET` | `/` | Public | List all registers |
| `DELETE` | `/:registerId` | Logged-in (`protectRoute`) | Delete register and all its entries |
| `POST` | `/:registerId/fields` | Public | Set column schema (once per register) |
| `GET` | `/:registerId/fields` | Public | Get register name, fields, and letter number counters |
| `PATCH` | `/:registerId/letter-number` | Public | Update starting/next letter number (`/serial` alias supported) |
| `POST` | `/:registerId/entries` | Public | Add entry with atomic auto-incremented `letterNumber` & IP |
| `GET` | `/:registerId/entries` | Public | Get paginated entries (`?page=1&limit=20&date=YYYY-MM-DD`) |
| `GET` | `/:registerId/entries/all` | Public | Get all entries (optional `?date=YYYY-MM-DD`) for Excel export |
| `PUT` | `/entries/:id` | Public | Update an entry's `data` fields |
| `DELETE` | `/entries/:id` | Public | Delete a single entry |

### User & Auth Routes (`/api/user`)

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/register` (alias: `/signup`) | Public | Register a new user (max 2 non-admin accounts, requires favorite Q&A) |
| `POST` | `/login` | Public | Log in and receive `httpOnly` JWT cookie |
| `POST` | `/logout` | Public | Clear authentication cookie |
| `GET` | `/session` | Public | Return `{ user }` or `{ user: null }` (never returns `401`) |
| `GET` | `/checkAuth` (alias: `/me`) | Logged-in (`protectRoute`) | Return authenticated user profile |
| `POST` | `/forgot-password/question` | Public | Fetch a user's `favoriteQuestion` by username |
| `POST` | `/forgot-password/reset` | Public | Verify `favoriteAnswer` and reset password |
| `PUT` | `/change-password` | Logged-in (`protectRoute`) | Change password (and optionally security Q&A) |
| `GET` | `/all` (alias: `/`) | Admin (`protectRoute` + `adminOnly`) | List all users (without `password` or `favoriteAnswer`) |
| `DELETE` | `/:userId` | Admin (`protectRoute` + `adminOnly`) | Delete a user account (self-delete prevented) |

---

## Frontend Routes

| Route | Component | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `/` | `Home` | Public | Landing page (`Hero`, `Fleet`, `Imperatives`, `Footer`) |
| `/dashboard` | `Dashboard` | Public (delete requires login) | Searchable register directory |
| `/createregister` | `CreateRegister` | Public | Create register with custom fields & starting Letter No. |
| `/viewregister/:id` | `ViewRegister` | Public | Dynamic entry table, filter, add/delete, Excel export |
| `/login` | `Login` | Public | Login screen (also shows switch-account & Change Password when signed in) |
| `/signup` | `Signup` | Public | Registration with favorite question (2-user limit) |
| `/forgot-password` | `ForgotPassword` | Public | 2-step password reset using favorite question |
| `/change-password` | `ChangePassword` | Logged-in | Change password and optionally update favorite question |
| `/admin/users` | `AdminUsers` | Admin only | View all users, track `X / 2` user limit, delete unknown users |

---

## Getting Started

### Prerequisites
- Node.js `v18+`
- MongoDB (local instance or MongoDB Atlas connection string)

### Environment Variables

Create `backend/.env`:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CORS_ORIGIN=http://localhost:5173
NODE_ENV=development
```

Create `frontend/.env` (development):
```env
VITE_BACKEND_URL=http://localhost:5000
```

`frontend/.env.production` keeps `VITE_BACKEND_URL=` empty so production builds served by Express use same-origin `/api/...` requests.

### Run Locally (Development)

1. **Start the Backend:**
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   *Runs with `nodemon` at `http://localhost:5000`.*

2. **Start the Frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   *Runs with Vite at `http://localhost:5173`.*

### Production Build & Start (from project root)

```bash
npm run build   # Installs backend & frontend deps and builds frontend/dist
npm start       # Starts backend (serves frontend/dist when NODE_ENV=production)
```
