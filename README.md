# Reva Brow Shapes — Next.js Website

A professional, full-featured brow studio website with online appointment booking and admin dashboard. Built with Next.js 14, Tailwind CSS, and Supabase.

## Features

- **Landing page** — Hero, services menu, reviews, about, gallery, FAQ, location map
- **Online booking** — 4-step appointment flow (service → date/time → details → confirm)
- **Email confirmations** — Automatic emails via Resend (free tier)
- **Admin dashboard** — View, filter, and update appointment statuses
- **Mobile responsive** — Works perfectly on all devices
- **SEO optimized** — Metadata, Open Graph, structured content

## Tech Stack

| Layer | Tool | Free Tier |
|---|---|---|
| Framework | Next.js 14 (LTS) | ✅ Open source |
| Styling | Tailwind CSS 3 | ✅ Open source |
| Database | Supabase (PostgreSQL) | ✅ 500MB |
| Auth/Email | Resend | ✅ 3,000/month |
| Hosting | Vercel | ✅ Hobby tier |

---

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Set up Supabase
1. Go to [supabase.com](https://supabase.com) → New project
2. Go to **SQL Editor** → paste contents of `supabase-setup.sql` → Run
3. Go to **Project Settings → API** → copy your URL and keys

### 3. Configure environment variables
```bash
cp .env.local.example .env.local
```
Edit `.env.local` with your values:
```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx...
SUPABASE_SERVICE_ROLE_KEY=eyJxxx...
RESEND_API_KEY=re_xxx...          # optional but recommended
BUSINESS_EMAIL=you@email.com
ADMIN_PASSWORD=your-secure-password
```

### 4. Run locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### 5. Deploy to Vercel (free)
```bash
npm i -g vercel
vercel
```
Then add your environment variables in the Vercel dashboard.

---

## Pages

| Route | Description |
|---|---|
| `/` | Homepage with all sections |
| `/book` | Online appointment booking |
| `/dashboard` | Admin overview (protect this!) |
| `/dashboard/appointments` | Manage all bookings |

## Customization

### Change business info
Edit these files:
- `lib/types.ts` — Services and prices
- `app/layout.tsx` — SEO metadata
- `components/Footer.tsx` — Address, phone, hours
- `components/Navbar.tsx` — Logo and nav links
- `app/page.tsx` — Hero text and content

### Add your own photos
Replace Unsplash URLs in:
- `components/GallerySection.tsx`
- `components/AboutSection.tsx`
- `app/page.tsx` (hero background)

Place your images in `/public/pictures/` and reference as `/pictures/filename.jpg`.

### Protect the dashboard
Add Vercel's password protection or implement Supabase Auth for the `/dashboard` route.

---

## Dashboard Access

Visit `/dashboard` to manage appointments. To add authentication, implement middleware at `middleware.ts`:

```ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    const auth = request.cookies.get('admin-auth')?.value
    if (auth !== process.env.ADMIN_PASSWORD) {
      return NextResponse.redirect(new URL('/admin-login', request.url))
    }
  }
  return NextResponse.next()
}
```

---

## Free Hosting on Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → Import project
3. Add all environment variables from `.env.local`
4. Deploy! Your site will be live at `yoursite.vercel.app`

To use a custom domain (e.g. `revabrowshapes.com`), add it in Vercel → Project → Domains (free).
