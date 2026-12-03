# EquiTrack

EquiTrack is a digital tracking system for institutional equipment and infrastructure, built for the
University of San Carlos – Talamban Campus, an educational institution located in Cebu, Philippines. Students and staff **report damaged
equipment**, maintenance staff **repair and close reports**, and a Super Admin **manages
users, reference data, the equipment directory and audit logs**.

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

| Website UI Screenshots |
| :---: |
| **Home Page** |
| <img width="1446" height="741" alt="Home Page" src="https://github.com/user-attachments/assets/e5a2bc30-d2bf-48e1-9f29-7d624e099f28" /> |
| **Log In** |
| <img width="1446" height="735" alt="Log In" src="https://github.com/user-attachments/assets/4d66d532-3cc7-4144-b044-a2ad63658cee" /> |
| **Sign Up** |
| <img width="1439" height="734" alt="Sign Up" src="https://github.com/user-attachments/assets/edfd633b-9dd0-461d-8192-1e87a7cb3fca" /> |
| **Dashboard** |
| <img width="1450" height="737" alt="Dashboard" src="https://github.com/user-attachments/assets/1eb45a25-dc42-4a31-b77e-26fcddcd0f42" /> |
| **My Reports** |
| <img width="1457" height="741" alt="My Reports" src="https://github.com/user-attachments/assets/cbfb97de-1c27-4aa5-a355-913ea9c82dff" /> |
| **File A Report** |
| <img width="1438" height="733" alt="File a Report 1" src="https://github.com/user-attachments/assets/c53e3acf-97be-447f-8c25-1e9c2e8a70b4" /><br><br>
<img width="1433" height="732" alt="File a Report 2" src="https://github.com/user-attachments/assets/caa8b481-87e4-446f-ba4b-4bbdb73988ac" /> |
| **View Own Report** |
| <img width="1267" height="740" alt="View Own Report 1" src="https://github.com/user-attachments/assets/dc33637f-0b1c-451b-8a71-9992e531c0d5" /><br><br>
<img width="1230" height="739" alt="View Own Report 2" src="https://github.com/user-attachments/assets/fa06a586-d1e4-4f0f-8bb1-6094f217995b" /> |
| **Edit Own Report** |
| <img width="857" height="736" alt="Edit Own Report" src="https://github.com/user-attachments/assets/a1b51732-b435-4910-b421-e765298c8c32" /> |
| **Report Directory** |
| <img width="1436" height="735" alt="Report Directory" src="https://github.com/user-attachments/assets/1d01eb90-1b32-49e8-a12c-7172125a365a" /> |
| **FAQ Page** |
| <img width="1443" height="738" alt="FAQ" src="https://github.com/user-attachments/assets/97889d60-c0ff-49f3-8e74-f76d2c6a04bf" /> |
| **Profile Dropdown Menu** |
| <img width="255" height="348" alt="Profile Dropdown" src="https://github.com/user-attachments/assets/a495dada-4db0-4738-91f2-9da498994c31" /> |
| **Profile Info** |
| <img width="1140" height="731" alt="Profile Info" src="https://github.com/user-attachments/assets/9ae9cd5c-552e-4313-80ce-b90eb8ca4169" /> |
| **Password & Security** |
| <img width="1203" height="734" alt="Password & Security" src="https://github.com/user-attachments/assets/765686ac-2ff2-44be-9c94-8edda5c6d4ce" /> |
| **Change Password** |
| <img width="1454" height="728" alt="Change Password" src="https://github.com/user-attachments/assets/2e8f8b43-942a-4498-b04d-29c554857de8" /> |

## Folder Structure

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

## Accounts

| Role | E-mail | Password |
|------|--------|----------|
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
| Khugo Sebastian E. Auditor | UI/UX Designer and CI/CD Manager | <https://github.com/khus13> |
| Enoch T. Matugas | API Integration & Testing | <https://github.com/Herondonor> |
| Andrea Keisha L. To Chip | Project Manager & Database Architect | <https://github.com/ShadowZarina> |
