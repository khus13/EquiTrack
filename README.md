# EquiTrack v2

Digital tracking system for institutional equipment and infrastructure, built for the
University of San Carlos – Talamban Campus (Cebu). Students and staff **report damaged
equipment**, maintenance staff **repair and close reports**, and a Super Admin **manages
users, reference data, the equipment directory and audit logs**.

This version extends the original EquiTrack project (same branding, campus buildings and demo
data) with roles, a normalized database, CSRF protection, audit logs, a Tailwind design system
and the PHP backend reorganised into `config / models / controllers / middleware / api`.

## Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| **Frontend** | React 18.3 | Builds the frontend user interface. |
|          | React Router 6.26 | Handles navigation between application pages |
|          | Vite 5.4 | Provides the frontend development server and build tools. |
|          | Tailwind CSS 3.4 | Handles application styling. |
|          | Google Fonts (Hanken Grotesk, Jost) | Typography|
| **Backend** | PHP 8.1+ | Handles backend operations and API requests. | 
|          | PDO | PHP database access interface for executing SQL queries securely |
|          | PHP sessions | Session-based authentication |
| **Database** | MySQL 5.7+ | Stores application data |
| **Server** | Apache | Routes API to PHP and website content to React application |
|          | PHP built-in server (router.php) | Development API server |
| **Tools** | Node.js 18+ and npm | Runs Vite and manages frontend dependencies. |
|          | XAMPP | Provides the local Apache and MySQL environment. |
|          | Python 3 | Runs automated API tests. |
|          | Git and GitHub | Version control |

## Features

### 1. User Accounts and Authentication
- User registration, login, logout, and profile management.
- Session-based authentication and role-based access control (User, Admin, Super Admin).
- Password management and protected routes.

### 2. Equipment and Facility Directory
- Browse, search, filter, and view equipment and facility records.
- Paginated listings with category and location filters.
- Submit reports directly from equipment listings.

### 3. Report Management
- Submit reports with photographic evidence and campus locations.
- View, search, filter, and track submitted reports.
- Access report details, activity timelines, and resolution remarks.
- Delete pending reports.

### 4. Administrative Management
- Admin dashboard with report statistics.
- Review reports, update statuses, and record resolution remarks.
- Super Admin management of user accounts, equipment records, and reference data.
- Manage campuses, buildings, rooms, categories, equipment types, and damage types.
- View audit logs and system statistics.

### 5. Security
- Password hashing and secure PHP sessions.
- CSRF protection, server-side validation, and login attempt throttling.
- Role and permission enforcement.
- Secure file uploads and restricted photo access.
- CORS configuration, security headers, and audit logging.

### 6. Interface and Additional Features
- Responsive interface for desktop and mobile devices.
- Public landing page and FAQs.
- Toast notifications and error handling.
- Dynamic campus, building, and room selection.

## User Interface

| **Home Page** |
|:---:|
| <img width="1917" height="908" alt="Home Page" src="https://github.com/user-attachments/assets/117a604f-cda0-468c-8cf8-c6d201d084c5" /> |
| **Log In** |
| <img width="1917" height="911" alt="Log In" src="https://github.com/user-attachments/assets/c0c82638-4607-4fe9-991a-394e65dae09e" /> |
| **Sign In** |
| <img width="1917" height="910" alt="Screenshot 2026-12-01 214241" src="https://github.com/user-attachments/assets/eec16b04-90bd-4717-a114-b4c27a8e3d55" /> |
| **Dashboard** |
| <img width="1917" height="912" alt="Screenshot 2026-11-19 002729" src="https://github.com/user-attachments/assets/1838a0f2-5405-42d2-ad8f-746840ea53e1" /> |
| **My Reports** |
| <img width="1917" height="907" alt="Screenshot 2026-11-19 002719" src="https://github.com/user-attachments/assets/36a9635e-3bc4-4f71-b581-346a1ca73ca6" /> | \
| **File A Report** |
| <img width="1917" height="911" alt="Screenshot 2026-11-19 002355" src="https://github.com/user-attachments/assets/8e00b597-f84c-49e7-8d73-55e8a3e56d2c" /> <img width="1917" height="911" alt="Screenshot 2026-11-19 002403" src="https://github.com/user-attachments/assets/a315038c-b3da-4c17-9459-f466c1698c41" /> |
| **View Own Report** |
| <img width="1917" height="910" alt="Screenshot 2026-11-19 002423" src="https://github.com/user-attachments/assets/23a648b6-3a54-4249-8253-a94aec81e0ea" /> <img width="1917" height="910" alt="Screenshot 2026-11-19 002431" src="https://github.com/user-attachments/assets/374eb4a5-9dab-4a05-b50c-bd4298016b83" /> |
| **Edit Own Report** |
| <img width="1004" height="864" alt="Screenshot 2026-11-19 002442" src="https://github.com/user-attachments/assets/4a5baef3-67ff-4ae9-a986-0e981ed9b9e1" /> <img width="980" height="835" alt="Screenshot 2026-11-19 002500" src="https://github.com/user-attachments/assets/bbbe8f10-6f97-49f8-a146-68a5ed3c4c96" /> | 
| **Report Directory** |
| <img width="1917" height="910" alt="Screenshot 2026-11-19 002519" src="https://github.com/user-attachments/assets/1dfa9ace-29d0-4814-9e67-10b2935efe7e" /> |
| **FAQ Page** |
| <img width="1917" height="912" alt="Screenshot 2026-11-19 002703" src="https://github.com/user-attachments/assets/d2600a62-6dbf-417f-abe4-6dffe3e32bf7" /> |
| **Profile Dropdown Menu** |
| <img width="331" height="490" alt="Screenshot 2026-11-19 002710" src="https://github.com/user-attachments/assets/03486e25-1ca4-44c2-b06e-272f05aebe00" /> |
| **Profile Info** |
| <img width="1917" height="912" alt="Screenshot 2026-11-19 002737" src="https://github.com/user-attachments/assets/5f52c612-5851-482e-8242-de4ba5535e1c" /> |
| **Password & Security** |
| <img width="1917" height="911" alt="Screenshot 2026-11-19 002750" src="https://github.com/user-attachments/assets/3267f838-a87e-431e-8a6a-41ca503b91c7" /> |
| **Change Password** |
| <img width="756" height="607" alt="Screenshot 2026-11-19 002757" src="https://github.com/user-attachments/assets/4bbfa892-ad8b-4074-b80d-4cea01e0cc6f" /> |

## Folder structure

```
equitrack/                                     # Repository root
├── README.md                                  # Project overview, setup guide and API reference
├── .htaccess                                       # Apache routing: /api -> PHP, everything else -> React
├── database/
│   └── schema.sql                                      # Tables, keys, indexes + seed data
├── backend/
│   ├── .env                                        # Local environment settings (DB credentials, debug flag)
│   ├── .env.example                                  # Template for .env
│   ├── router.php                                       # Router for PHP's built-in dev server
│   ├── api/
│   │   ├── index.php                                   # Front controller: every /api request enters here
│   │   ├── Router.php                                 # Matches URLs to controller methods
│   │   └── routes.php                                 # The list of all endpoints
│   ├── config/
│   │   ├── config.php                                 # .env loader and settings helpers
│   │   └── Database.php                            # PDO connection and query helpers
│   ├── controllers/                                     # Request handlers
│   │   ├── AuthController.php                   # Register, login, logout, session check
│   │   ├── ProfileController.php                # Profile, password, deactivate/delete account
│   │   ├── UserController.php                   # User management (Super Admin)
│   │   ├── ReportController.php               # Submit, list, view, status update, delete reports
│   │   ├── EquipmentController.php        # Equipment directory and records
│   │   ├── ReferenceController.php         # Campuses, buildings, rooms, categories, types
│   │   ├── StatsController.php                 #  Dashboard and overview statistics
│   │   ├── AuditController.php                 # Audit log listing
│   │   └── FileController.php                    # Serves report photos to authorized users
│   ├── models/                                          # All SQL lives here
│   │   ├── User.php, Report.php, Equipment.php
│   │   └── Reference.php, Stats.php, AuditLog.php
│   ├── middleware/                                               # Checks that run before controllers
│   │   ├── AuthMiddleware.php                           # Requires a signed-in user
│   │   ├── RoleMiddleware.php                           # Requires admin or super admin
│   │   ├── CsrfMiddleware.php                            # Validates the CSRF token on writes
│   │   └── CorsMiddleware.php                           # Allows only listed origins
│   ├── helpers/                                                      # Shared utilities
│   │   ├── Request.php,                           # Response.php Input reading and JSON responses
│   │   ├── Validator.php                                         # Server-side input validation
│   │   ├── Uploader.php                                        # Secure photo upload handling
│   │   └── Paginator.php                                       # Pagination
│   ├── scripts/ Command-line utilities
│   │   ├── create_user.php                               # Create accounts, e.g. the first Super Admin
│  │  └── backfill_report_equipment.php                     # Data-repair script for reports
│   └── uploads/
│       └── reports/            # Uploaded report photos, stored under random hashed file names
├── frontend/
│   ├── 
│   ├── public/                                                  # Static files (favicon.png, logo.png)
│   ├── dist/                                                       # Production build output
│   │   ├── assets/                                             # Compiled, hashed JS and CSS bundles
│   │   └── index.html, favicon.png, logo.png
│   ├── node_modules/                                    # Installed npm packages
│   └── src/
│       ├── index.html                                               # App entry page
│       ├── package.json, package-lock.json        # Dependencies and scripts
│       ├── vite.config.js                                          # Vite config (Dev proxy /API -> backend)
│       ├── tailwind.config.js                                  #  Design tokens
│       └── postcss.config.js                                  # PostCSS setup for Tailwind
└── tests/                                      # Automated API tests (Python, SQLite test database)
          ├── api_test.py                            # End-to-end API tests
          └──  build_sqlite.py                     # Converts schema.sql into a SQLite test database

```

## Test accounts (seed data)

| Role | E-mail | Password |
|------|--------|----------|
| Super Admin | `superadmin@usc.edu.ph` | `password123` |
| Admin | `admin@usc.edu.ph` | `password123` |
| User | `juan@usc.edu.ph` | `password123` |

> **Delete or change these before going live.** Create real accounts with
> `php backend/scripts/create_user.php super_admin you@usc.edu.ph "StrongPass123" First Last`.

## 1. Setup and Installation

### Setup on XAMPP / WAMP (Development)

**Prerequisites:** Node.js (v18 or higher) · XAMPP or WAMP with PHP 8.1+ (`pdo_mysql`, `fileinfo`, `mbstring` enabled) · PHP's `upload_max_filesize` and `post_max_size` set to at least 2 MB (XAMPP defaults already meet this requirement).

1. **Create the database.** Start Apache + MySQL, open phpMyAdmin → *Import* → choose `database/schema.sql` → *Go*. This creates the `equitrack` database, all tables, and the seed data. (Command line alternative: `mysql -u root -p < database/schema.sql`).

   *Warning: `schema.sql` begins by dropping every EquiTrack table. Re-importing erases all existing data.*

2. **Configure the backend (only if needed).** The backend works without a `.env` file when using the XAMPP defaults (user `root`, empty password, database `equitrack`, host `127.0.0.1`). If your credentials differ, create `backend/.env`:

   ```env
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_NAME=equitrack
   DB_USER=root
   DB_PASS=
   ```

3. **Point the Vite proxy to the PHP server.** In `frontend/vite.config.js`, the `/api` proxy target must point to the PHP development server:

   ```js
   proxy: {
     '/api': { target: 'http://127.0.0.1:8000', changeOrigin: false },
   },
   ```

   (The proxy makes the browser see one origin, so the session cookie and CSRF token work without CORS setup.)

4. **Start the PHP API** (keep this terminal open). With XAMPP's PHP on your PATH:

   ```bash
   cd backend
   php -S 127.0.0.1:8000 router.php
   ```

   Check <http://127.0.0.1:8000/api/auth/me> → `{"success":true,...,"data":{"user":null,"csrf_token":"..."}}`.

   *(Windows: use `C:\xampp\php\php.exe -S 127.0.0.1:8000 router.php`.)*

5. **Start the frontend** in a second terminal:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

6. **Open** <http://localhost:5173> and sign in with a test account (all use the password `password123`):

   | **Role** | **Email** |
   |---|---|
   | Super Admin | superadmin@usc.edu.ph |
   | Admin | admin@usc.edu.ph |
   | User | juan@usc.edu.ph |

---

## 2. Run without `npm run dev` (Apache serves everything)

### Option A: Serve from the web root (recommended)

Use an Apache virtual host, or an `htdocs` folder dedicated to this project, so the site lives at <http://localhost/>.

```bash
cd frontend && npm run build  # creates frontend/dist
```

1. Copy the contents of `frontend/dist` next to `.htaccess` in the project root.
2. Point Apache's document root (or a virtual host) at the project root, the folder containing `.htaccess`, `backend/`, and `database/`.
3. Make sure `mod_rewrite` is enabled and the directory has `AllowOverride All`.
4. Open <http://localhost/>.

### Option B: Sub-folder (`htdocs/equitrack`)

The frontend currently assumes it is served from `/`, so these changes are required before building:

1. **`frontend/vite.config.js`:** Add `base: '/equitrack/'`.
2. **`frontend/.env`:** Add `VITE_API_BASE=/equitrack/api`, otherwise API calls go to <http://localhost/api>.
3. **`frontend/src/main.jsx`:** Change to `<BrowserRouter basename={import.meta.env.BASE_URL}>`, otherwise every route shows the 404 page.
4. **Logo images:** In `Logo.jsx`, `Login.jsx`, and `Register.jsx`, replace `src="/logo.png"` with `src={`${import.meta.env.BASE_URL}logo.png`}`.
5. **`.htaccess`:** Add `RewriteBase /equitrack/` as the first line after `RewriteEngine On`.

Then run `npm run build`, copy the contents of `frontend/dist` next to `.htaccess`, place the whole project in `htdocs/equitrack`, and open <http://localhost/equitrack/>.
## Moving data from the original EquiTrack database

See the header of `database/migrate_from_legacy.sql` (rename old tables → import `schema.sql` → run the
migration → copy old photos into `backend/uploads/reports/`).

## `.env` reference (`backend/.env`)

| Key | Meaning | Default |
|-----|---------|---------|
| `APP_ENV` / `APP_DEBUG` | `production` + `false` hides error details | `development` / `true` |
| `DB_HOST` `DB_PORT` `DB_NAME` `DB_USER` `DB_PASS` | MySQL connection | `127.0.0.1` `3306` `equitrack` `root` *(empty)* |
| `CORS_ALLOWED_ORIGINS` | Extra front-end origins (comma-separated) | `http://localhost:5173,...` |
| `ALLOWED_EMAIL_DOMAINS` | Restrict self-registration, e.g. `usc.edu.ph` (empty = any) | *(empty)* |
| `MAX_UPLOAD_MB` | Photo size limit (PHP's `upload_max_filesize` must be ≥ this) | `2` |

Frontend (optional) `frontend/.env`: `VITE_API_BASE` – only if the API is on another address.

## API overview

All replies: `{ "success": true|false, "message": "...", "data": ... }`. Lists return
`data: { items: [...], pagination: { page, per_page, total, total_pages } }`.
Validation errors are `422` with `data.errors = { field: "message" }`. Codes used:
`200 201 401 403 404 405 409 419 422 429 500`.

Every write request must send the header `X-CSRF-Token` (get it from `GET /api/auth/me`).

| Area | Endpoint | Who |
|------|----------|-----|
| Auth | `GET /auth/me` · `POST /auth/register` · `POST /auth/login` · `POST /auth/logout` | public |
| Account | `PATCH /profile` · `PATCH /profile/password` · `POST /profile/deactivate` · `DELETE /profile` | signed in |
| Reports | `GET /reports` (users: own only) · `POST /reports` (multipart) · `GET /reports/{id}` · `DELETE /reports/{id}` | signed in |
|  | `PATCH /reports/{id}/status` · `GET /report-images/{id}` | admin / owner |
| Directory | `GET /equipment` · `GET /equipment/{id}` | signed in |
|  | `POST/PUT/DELETE /equipment[/{id}]` | super admin |
| Reference | `GET /meta` | signed in |
|  | `GET/POST/PUT/DELETE /reference/{campuses|buildings|rooms|categories|equipment_types|damage_types}` | admin read · super admin write |
| Users | `GET/POST /users` · `GET/PUT/DELETE /users/{id}` · `PATCH /users/{id}/status` | super admin |
| Stats | `GET /stats/public` · `/stats/me` · `/stats/dashboard` (admin) · `/stats/overview` (super admin) | varies |
| Audit | `GET /audit-logs` | super admin |

## Security measures

Passwords hashed with `password_hash` (bcrypt) · PDO prepared statements everywhere · server-side validation
and `strip_tags` sanitising · session cookie `HttpOnly`, `SameSite=Lax`, `Secure` on HTTPS, new session id at
login · CSRF token on every write · role checks on the server for every route (the React guards are only UX) ·
users can only read their own reports and photos · uploads: size + real MIME type + image check, random file
names, stored outside public access and served through an authorised endpoint · CORS allow-list ·
login throttling (10 failures / 15 min / IP) · audit log of important actions · last Super Admin cannot be
removed · security headers (`nosniff`, `X-Frame-Options`).

## Testing

**Automated (backend):** `python3 tests/api_test.py` starts PHP's built-in server against a temporary SQLite copy of
`schema.sql` and runs 120+ checks (auth, roles, CSRF, validation, upload rules, search/filter/sort/pagination,
status workflow, audit log, CORS). Requires Python 3 + `pip install requests` and PHP with `pdo_sqlite`.
Run it before submitting changes.

**Manual checklist**

- [ ] Register with a bad e-mail / short password → inline errors; valid data → logged in as *User*
- [ ] Login with wrong password → error; correct → lands on the role's home page
- [ ] Visit `/admin` as User → *Unauthorized*; visit `/dashboard` logged out → redirected to login
- [ ] Submit report: empty form shows errors; GIF or >2 MB image rejected; valid report + photo → appears in *My reports*
- [ ] Campus → Building → Room dropdowns filter each other
- [ ] *My reports*: search, status filter, pagination, delete a **Pending** report
- [ ] Directory: filter by category / campus / building / type, keyword search, pagination, “Report a problem” pre-fills the form
- [ ] Admin dashboard counts match the table; “To repair” shows Urgent first
- [ ] Manage reports: search, filter, sort by priority/status/date, pagination
- [ ] Report detail: *Start work* → *Mark as solved* with remarks; timeline updates; user sees the remarks
- [ ] Super Admin: create / edit / deactivate / delete a user; the only Super Admin cannot be deleted
- [ ] Reference data: add campus → building → room; deleting a campus in use shows an error
- [ ] Directory management: add, edit, delete equipment
- [ ] Audit logs show login, report and user actions; filters work
- [ ] Statistics page loads; Account → change password, deactivate, delete
- [ ] Phone width (≈390 px): no sideways scrolling, menu opens, tables scroll inside their box
- [ ] Keyboard only: Tab reaches everything, focus ring visible, modals close with Esc

## Troubleshooting

| Problem | Fix |
|---------|-----|
| “Cannot reach the server” | PHP server (step 3) is not running, or wrong port |
| `Something went wrong` / DB error | Check `backend/.env` credentials; MySQL running; `schema.sql` imported |
| Photo upload fails | `upload_max_filesize`/`post_max_size` ≥ 2M in `php.ini`; `uploads/reports` writable |
| “Security token missing” (419) | Refresh the page (session expired) |
| Blank page after build on Apache | Enable `mod_rewrite` + `AllowOverride All` so `.htaccess` works |

## Credits

Original EquiTrack created for CIS 2102 (Web Development II), University of San Carlos by;

| Member Name | Role | Github |
|-------------|------|--------|
| Nathan Braxton Candelario H. Ares | Documentation & UX/UI Designer | <https://github.com/orangegivesmeknowledge-lab> |
| Khugo Sebastian E. Auditor | UI/UX Designer and CI/CD Developer | <https://github.com/khus13> |
| Enoch T. Matugas | API Integration & Testing | <https://github.com/Herondonor> |
| Andrea Keisha L. To Chip | Project Manager & Database Architect | <https://github.com/ShadowZarina> |
