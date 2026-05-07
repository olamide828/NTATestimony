# Testimony Parish — Frontend
### New Testament Assembly Worldwide

React + Vite + TailwindCSS frontend for Testimony Parish.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up environment
cp .env.example .env
# Edit .env and set VITE_API_URL to your backend URL

# 3. Run locally
npm run dev

# 4. Build for production
npm run build
```

---

## 📁 Folder Structure

```
src/
├── main.jsx                  # App entry point
├── App.jsx                   # Routes
├── index.css                 # Global styles + Tailwind
│
├── context/
│   └── AuthContext.jsx       # Admin auth state (JWT)
│
├── utils/
│   └── api.js                # All Axios API calls
│
├── pages/
│   ├── Home.jsx              # Homepage
│   ├── Events.jsx            # Events listing
│   ├── EventDetail.jsx       # Single event + registration form
│   ├── Highlights.jsx        # Gallery + lightbox
│   ├── About.jsx             # About page
│   ├── Contact.jsx           # Contact form + info
│   └── admin/
│       ├── AdminLogin.jsx        # Admin sign-in
│       ├── AdminDashboard.jsx    # Stats + recent activity
│       ├── AdminEvents.jsx       # Events table + filters
│       ├── AdminEventForm.jsx    # Create / edit event
│       ├── AdminRegistrations.jsx # View & manage registrations
│       └── AdminHighlights.jsx   # Upload & manage highlights
│
└── components/
    ├── layout/
    │   ├── Navbar.jsx         # Sticky nav with mobile menu
    │   ├── Footer.jsx         # Links, hours, socials
    │   └── PublicLayout.jsx   # Wraps all public pages
    ├── home/
    │   ├── Hero.jsx           # Full-screen hero section
    │   ├── Features.jsx       # 6 pillars / values grid
    │   ├── HomeEvents.jsx     # Featured events preview
    │   └── ScriptureBanner.jsx # Weekly scripture quote
    └── admin/
        └── AdminLayout.jsx    # Sidebar + top bar for admin
```

---

## 🌍 Deploying (Vercel — recommended)

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → Import repo
3. Add environment variable: `VITE_API_URL=https://your-backend.onrender.com/api`
4. Deploy

---

## 🔑 Admin Access

Go to `/admin/login` and sign in with the credentials you created using `node seed.js` in the backend.
