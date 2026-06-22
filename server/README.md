# Taylor Ann Photography — Server

Backend API for the Taylor Ann Photography platform, built with **Node.js**, **Express**, **MongoDB (Mongoose)**, and **Cloudinary** for image storage.

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (or local MongoDB)
- Cloudinary account

### Install Dependencies
```bash
npm install
```

### Configure Environment
Copy `.env.example` to `.env` (or edit `.env` directly) and fill in your values:

```bash
cp .env.example .env
```

### Run Development Server
```bash
npm run dev
```

Server starts on **http://localhost:5000**

---

## 🔐 Admin Credentials

> **These are the default admin login credentials for the admin panel.**
> Change them immediately after first login via the Settings page.

| Field    | Value                              |
|----------|------------------------------------|
| Email    | `taylorann.photo.admin@gmail.com`  |
| Password | `TaylorAnn@2024!`                  |

### Create Admin Account (First Time Setup)

Run the seed script to create the admin user in the database:

```bash
node src/scripts/seed.js
```

Or use the setup API endpoint (only works if no admin exists):

```bash
curl -X POST http://localhost:5000/api/auth/setup \
  -H "Content-Type: application/json" \
  -d '{"name":"Taylor Ann","email":"taylorann.photo.admin@gmail.com","password":"TaylorAnn@2024!"}'
```

---

## 📡 API Endpoints

### Auth
| Method | Endpoint               | Access  | Description                  |
|--------|------------------------|---------|------------------------------|
| POST   | `/api/auth/login`      | Public  | Login admin                  |
| GET    | `/api/auth/me`         | Private | Get current user             |
| POST   | `/api/auth/setup`      | Public* | Create first admin (once)    |
| PUT    | `/api/auth/credentials`| Private | Update email/password        |

### Bookings
| Method | Endpoint                     | Access  | Description           |
|--------|------------------------------|---------|-----------------------|
| POST   | `/api/bookings`              | Public  | Submit booking request |
| GET    | `/api/bookings`              | Private | List all bookings     |
| PATCH  | `/api/bookings/:id/status`   | Private | Update booking status |
| DELETE | `/api/bookings/:id`          | Private | Delete booking        |

### Gallery
| Method | Endpoint          | Access  | Description       |
|--------|-------------------|---------|-------------------|
| GET    | `/api/gallery`    | Public  | List images       |
| POST   | `/api/gallery`    | Private | Upload image      |
| PATCH  | `/api/gallery/:id`| Private | Update image      |
| DELETE | `/api/gallery/:id`| Private | Delete image      |

### Blogs
| Method | Endpoint          | Access  | Description         |
|--------|-------------------|---------|---------------------|
| GET    | `/api/blogs`      | Public  | List published posts |
| GET    | `/api/blogs/all`  | Private | List all posts      |
| POST   | `/api/blogs`      | Private | Create post         |
| PUT    | `/api/blogs/:id`  | Private | Update post         |
| DELETE | `/api/blogs/:id`  | Private | Delete post         |

---

## 🛠️ Scripts

| Command          | Description                       |
|------------------|-----------------------------------|
| `npm run dev`    | Start with nodemon (auto-reload)  |
| `npm start`      | Start production server           |
| `node src/scripts/seed.js` | Seed initial admin user |

---

## 📁 Structure

```
server/
├── src/
│   ├── config/         # DB and Cloudinary config
│   ├── controllers/    # Route handlers
│   ├── middleware/     # Auth, error handler, validation
│   ├── models/         # Mongoose schemas
│   ├── routes/         # Express routers
│   ├── scripts/        # Utility scripts (seed)
│   ├── services/       # Email service
│   └── index.js        # Entry point
├── .env                # Environment variables
└── package.json
```

---

## 🔒 Security

- JWT authentication (7-day expiry)
- bcrypt password hashing (12 rounds)
- Rate limiting on login and booking routes
- Helmet.js security headers
- CORS restricted to client/admin origins
