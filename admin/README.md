# Taylor Ann Photography — Admin Panel

React + Vite admin dashboard for managing the Taylor Ann Photography platform.

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- Server running at `http://localhost:5000`

### Install Dependencies
```bash
npm install
```

### Configure Environment
Create a `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
VITE_CLIENT_URL=http://localhost:5173
```

### Run Development Server
```bash
npm run dev
```

Admin panel starts on **http://localhost:5174**

---

## 🔐 Admin Login Credentials

> **Use these credentials to log in to the admin panel.**
> You can change them from the Settings page after logging in.

| Field    | Value                              |
|----------|------------------------------------|
| Email    | `taylorann.photo.admin@gmail.com`  |
| Password | `TaylorAnn@2024!`                  |

> **First-time setup:** Make sure to run the seed script on the server first:
> ```bash
> cd ../server && node src/scripts/seed.js
> ```

---

## 📋 Admin Features

| Page          | Description                                      |
|---------------|--------------------------------------------------|
| Dashboard     | Overview stats, recent bookings                  |
| Bookings      | View and manage client booking requests          |
| Gallery       | Upload, feature, and delete portfolio images     |
| Blog Posts    | Create, edit, publish/unpublish blog posts       |
| Testimonials  | Add and manage client testimonials               |
| Contacts      | View contact form messages                       |
| Settings      | **Change your email and password**               |

---

## 🔒 Changing Credentials

1. Log in to the admin panel
2. Navigate to **Settings** (gear icon in sidebar or header)
3. Update your name, email, and/or password
4. Enter your current password to confirm changes
5. Click **Save Changes**

---

## 📁 Structure

```
admin/
├── src/
│   ├── components/    # Reusable UI components
│   ├── context/       # Auth context
│   ├── layouts/       # AdminLayout with sidebar
│   ├── pages/         # All page components
│   ├── services/      # Axios API service
│   ├── App.jsx        # Routes
│   └── main.jsx       # Entry point
├── .env               # Environment variables
└── package.json
```
