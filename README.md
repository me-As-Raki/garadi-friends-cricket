# 🏏 Garadi Friends Cricket App

A premium full-stack cricket team web app with 3D jersey showcase, player cards, admin dashboard, and Supabase backend.

---

## 🚀 Deploy in 3 Minutes (Vercel)

### Prerequisites
- [Node.js 18+](https://nodejs.org)
- [Vercel account](https://vercel.com) (free)
- Vercel CLI: `npm i -g vercel`

### Steps

```bash
# 1. Install dependencies
npm install

# 2. Deploy to Vercel (login when prompted)
vercel deploy --prod
```

That's it! The app will be live at your Vercel URL.

---

## ✅ What's Already Set Up

| Feature | Status |
|---|---|
| Supabase DB | ✅ Live at `zmdkfurshvkjyhxzdqod.supabase.co` |
| Players table + RLS | ✅ Ready |
| 11 Players seeded | ✅ Raki, Rahul, Adi, Vishal, Siddu, Teju, Subhas, Deepu, Pille, Munna, Vigga |
| Admin user | ✅ `rakeshpoojary850@gmail.com` / `Rakesh@2004` |
| Env vars (baked into next.config.js) | ✅ Ready |

---

## 📁 Project Structure

```
garadi-friends/
├── app/
│   ├── page.tsx              ← Homepage with 3D jersey hero
│   ├── players/
│   │   ├── page.tsx          ← Squad grid with filters
│   │   └── [id]/page.tsx     ← Player detail profile
│   ├── admin/
│   │   ├── login/page.tsx    ← Admin login
│   │   └── dashboard/page.tsx ← Full CRUD dashboard
│   ├── layout.tsx
│   ├── globals.css
│   └── not-found.tsx
├── components/
│   ├── JerseyViewer.tsx      ← 3D Three.js jersey (drag to rotate)
│   ├── PlayerCard.tsx        ← Animated player cards
│   └── Navbar.tsx
├── lib/
│   ├── supabase.ts
│   └── types.ts
└── public/
    └── jersey.png            ← Garadi Friends jersey
```

---

## 🔐 Admin Login
- URL: `/admin/login`
- Email: `rakeshpoojary850@gmail.com`
- Password: `Rakesh@2004`

---

## 🛠 Tech Stack
- **Next.js 14** (App Router)
- **Three.js + @react-three/fiber** (3D jersey)
- **Supabase** (Postgres + Auth + RLS)
- **Tailwind CSS** + custom CSS
- **Bebas Neue + Rajdhani** fonts

---

## 🌐 Supabase Project
- URL: https://zmdkfurshvkjyhxzdqod.supabase.co
- Project: garadi-friends-cricket
- Region: ap-south-1 (Mumbai)
