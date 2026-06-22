# Taylor Ann Photography — Client

The public-facing website for Taylor Ann Photography, built with React, Vite, TailwindCSS v4, and Framer Motion.

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- Backend API running at `http://localhost:5000`

### Install Dependencies
```bash
npm install
```

### Configure Environment
Create a `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

### Run Development Server
```bash
npm run dev
```

The website starts on **http://localhost:5173**

---

## ✨ Features
- **Cinematic Hero**: Multi-layer background with parallax and animated typography.
- **Beautiful Portfolio**: Masonry layout image grid with subtle hover reveals.
- **Testimonial Slider**: Elegant client review display.
- **Services Showcase**: Clean layout with feature icons.
- **Responsive Navigation**: Glassmorphism navbar that adapts on scroll, plus a smooth mobile drawer.
- **Dark & Light Sections**: Sophisticated contrast between dark charcoal layers and warm beige/cream sections.

---

## 🎨 Styling (Tailwind v4)
This project uses **TailwindCSS v4**, which operates slightly differently than v3. 
The styling configuration, including custom colors, is primarily defined inside `src/index.css` using the new `@theme inline` block and standard CSS variables.

```css
@theme inline {
  --font-sans: 'Inter', system-ui, sans-serif;
  --font-serif: 'Playfair Display', Georgia, serif;
  --color-gold: #C9A96E;
  /* ... */
}
```

---

## 📁 Project Structure

```
client/
├── public/
│   └── images/          # Static assets (hero, fallback images)
├── src/
│   ├── components/      # UI components (home, layout, ui)
│   ├── pages/           # Route views
│   ├── services/        # API communication (Axios)
│   ├── App.jsx          # Router configuration
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles & Tailwind config
├── index.html
├── package.json
└── vite.config.js
```
