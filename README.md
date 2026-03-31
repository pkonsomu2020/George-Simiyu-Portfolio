# George Simiyu – INSPIRED TALKS

Official website for **George Simiyu** — professional speaker, corporate trainer, HR expert (CHRP-K), international bestselling author, and founder of **INSPIRED-TALKS.inc**, based in Nairobi, Kenya.

---

## About the Project

This is a full-stack portfolio and services website that showcases George's work across corporate training, school mentorship, keynote speaking, life coaching, and personal development. It includes a contact form wired to a MySQL backend for managing booking inquiries.

---

## Tech Stack

**Frontend**
- React 18 + TypeScript
- Vite 5
- Tailwind CSS 3 + shadcn/ui (Radix UI)
- React Router v6
- TanStack React Query v5
- Lucide React icons
- Sonner toast notifications

**Backend**
- Node.js + Express 4
- MySQL2
- CORS, dotenv

---

## Project Structure

```
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── Header.tsx      # Fixed nav with Services dropdown, mobile menu, theme toggle
│   │   ├── HeroSection.tsx # Auto-rotating image carousel + stats
│   │   ├── AboutSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── GallerySection.tsx
│   │   ├── BooksSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── Footer.tsx
│   │   ├── ThemeToggle.tsx # Light / Dark / System toggle
│   │   └── ui/             # shadcn/ui primitives (30+ components)
│   ├── pages/
│   │   ├── Index.tsx       # Home page
│   │   ├── AboutMe.tsx
│   │   ├── Services.tsx
│   │   ├── ServicesCorporate.tsx
│   │   ├── ServicesSchoolMentorship.tsx
│   │   ├── Gallery.tsx
│   │   ├── Books.tsx
│   │   ├── Contact.tsx     # Form → backend API
│   │   └── NotFound.tsx
│   ├── contexts/
│   │   └── ThemeContext.tsx # Theme state with localStorage persistence
│   ├── hooks/
│   │   └── use-toast.ts
│   ├── assets/             # Bundled image assets
│   ├── App.tsx             # Router + providers
│   ├── index.css           # Tailwind + CSS custom properties (light/dark)
│   └── main.tsx
├── backend/
│   ├── server.js           # Express server
│   ├── backend.sql         # DB schema
│   ├── .env                # MySQL credentials + PORT
│   └── package.json
├── public/
│   ├── CORPORATE SERVICES/ # 55 corporate event photos
│   ├── SCHOOL MENTORSHIP/  # 61 school mentorship photos
│   ├── INSPIRED E-BOOKS/   # 5 e-book covers
│   └── Hero images, logo, favicon
├── index.html
├── package.json
├── tailwind.config.ts
└── vite.config.ts
```

---

## Pages & Routes

| Route | Description |
|---|---|
| `/` | Home — hero carousel, about, services, gallery preview, books preview, contact CTA |
| `/about` | Full biography, credentials, achievements |
| `/services` | All services overview |
| `/services-corporate-services` | Corporate training detail + auto-scrolling gallery |
| `/services-school-mentorship-programmes` | School mentorship detail + auto-scrolling gallery |
| `/gallery` | Full filterable gallery with lightbox |
| `/books` | 5 published e-books showcase |
| `/contact` | Contact form (POSTs to backend API) |
| `*` | 404 Not Found |

---

## Services Offered

- **Corporate Services** — Leadership development, team building, strategic planning, HR consulting, executive coaching
- **School Mentorship** — Student council training, academic excellence, career guidance, motivational speaking
- **Personal Development** — One-on-one life coaching, goal setting, communication skills, personal branding
- **Keynote Speaking** — Conferences, seminars, and corporate events
- **Business Strategy** — Strategic planning and organisational development
- **Performance Coaching** — Individual and team performance enhancement

---

## Books

| Title | Price |
|---|---|
| Dream, Dare, Do | $13.17 |
| Believe, Begin Become | $13.17 |
| Golden Strategies for Academic Excellence | $13.17 |
| From Resolution To Execution | $13.17 |
| Job Seeking Skills Handbook | $13.17 |

---

## Getting Started

### Frontend (local dev)

```bash
# Install dependencies
npm install

# Start dev server (runs on http://localhost:8080)
npm run dev

# Production build
npm run build
```

### Backend (local dev only)

```bash
cd backend

# Install dependencies
npm install

# Copy and fill in your credentials
cp .env.example .env

# Start server
npm start

# Development with auto-reload
npm run dev
```

### Database Setup

```sql
CREATE DATABASE georgesimiyu;

USE georgesimiyu;

CREATE TABLE contact_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  organization VARCHAR(255),
  service VARCHAR(255),
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## Deploying to Vercel

The project is configured for Vercel out of the box.

### How it works on Vercel

- The React frontend is built by Vite and served as a static site.
- The contact form API lives in `/api/contact.js` as a Vercel Serverless Function — no separate backend server needed.
- `vercel.json` handles SPA routing (all paths → `index.html`) and routes `/api/*` to the serverless functions.

### Steps

1. Push the repo to GitHub.
2. Import the project on [vercel.com](https://vercel.com).
3. Set the following **Environment Variables** in the Vercel dashboard (Project → Settings → Environment Variables):

| Variable | Description |
|---|---|
| `MYSQL_HOST` | Your MySQL host (e.g. from PlanetScale, Railway, Aiven, etc.) |
| `MYSQL_USER` | MySQL username |
| `MYSQL_PASSWORD` | MySQL password |
| `MYSQL_DATABASE` | Database name (`georgesimiyu`) |
| `MYSQL_PORT` | MySQL port (default `3306`) |
| `MYSQL_SSL` | Set to `true` if your host requires SSL (recommended for cloud DBs) |

> `VITE_API_URL` does **not** need to be set on Vercel — the app calls `/api/contact` directly.

4. Deploy. Vercel will run `npm run build` automatically.

### Recommended MySQL cloud providers

- [PlanetScale](https://planetscale.com) — serverless MySQL, generous free tier
- [Railway](https://railway.app) — simple MySQL hosting
- [Aiven](https://aiven.io) — managed MySQL with SSL

> **Note:** The `backend/` folder is for local development only. On Vercel, the serverless function in `api/contact.js` replaces it entirely.

---

## Backend API

**POST** `/api/contact`

Request body:
```json
{
  "fullName": "Jane Doe",
  "email": "jane@example.com",
  "phone": "+254 700 000 000",
  "organization": "Acme Corp",
  "service": "Corporate Training",
  "message": "We'd like to book George for a leadership workshop."
}
```

Required fields: `fullName`, `email`, `message`.

Response:
```json
{ "message": "Message sent successfully!" }
```

---

## Design System

- Primary: Navy `#171b2e`
- Accent / CTA: Orange `#ea5d00`
- Full dark mode via CSS custom properties (`--background`, `--foreground`, etc.)
- Theme persisted in `localStorage` with system preference detection

---

## Contact

- Email: info@georgesimiyu.com
- Phone: +254 721 375 372
- Location: Nairobi, Kenya
