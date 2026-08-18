# [Photographer Name] — Sports Photography

A modern, image-first website for a sports photographer to showcase his portfolio, connect with customers, and sell his work — prints, digital packages, and video — directly online.

## Vision

Visitors should be able to:

- Browse a striking, fast-loading portfolio of sports photography (by sport, team, event, or date)
- Learn about the photographer and how to work with him
- Contact him directly through the site
- Schedule an appointment / consultation
- Book him for an event or shoot
- Buy his work — single photos, photo packs (e.g. 5-photo bundle), and videos — with real checkout

The site should feel modern and eye-grabbing — big imagery, bold typography, smooth transitions — not a generic template. Photography sells the photographer; the design should get out of the way and let the work stand out.

## Tech Stack

- [Next.js](https://nextjs.org) (App Router) + React + TypeScript
- Tailwind / CSS — TBD
- Database + auth — TBD (see MVP list)
- Payments — TBD (see MVP list)

> Note: this repo runs a non-standard version of Next.js. Read `node_modules/next/dist/docs/` before writing framework code — see `AGENTS.md`.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## MVP Roadmap

Goal: get a real, usable version 1 live — photographer can show work, get discovered, get contacted, and get paid. Polish and advanced features come after.

### 1. Foundation
- [ ] Decide on hosting/deploy target (Vercel recommended for Next.js)
- [ ] Set up image storage/CDN for full-res photo delivery (e.g. Cloudinary, S3 + CloudFront, or Vercel Blob)
- [ ] Choose a database for content (galleries, products, bookings, orders) — e.g. Postgres via Supabase/Neon/Planetscale
- [ ] Set up environment config (`.env.local`, secrets management)
- [ ] Basic site layout: header/nav, footer, mobile responsive shell

### 2. Portfolio / Gallery
- [ ] Homepage hero with rotating/featured shots
- [ ] Gallery pages organized by category (sport, team/school, event, or shoot date)
- [ ] Individual photo/lightbox view (fullscreen, swipe/arrow navigation)
- [ ] Image optimization (responsive sizes, lazy loading, `next/image`)
- [ ] Simple admin/upload flow for the photographer to add new photos (even a basic CMS is fine for MVP — e.g. Sanity, or a simple internal upload page)

### 3. About / Contact
- [ ] About page (bio, experience, sample credentials/press if any)
- [ ] Contact form (name, email, message → email notification or stored in DB)
- [ ] Social links (Instagram is likely key for a sports photographer)

### 4. Store — Sell the Work
- [ ] Product model: single photo, photo pack (e.g. 5-photo bundle), video
- [ ] Product/pricing display per gallery or per photo
- [ ] Shopping cart
- [ ] Checkout + payments (Stripe recommended)
- [ ] Digital delivery after purchase (download link / gallery access, watermark removal on paid images)
- [ ] Order confirmation email

### 5. Scheduling & Booking
- [ ] "Book a session" flow — service/package selection (e.g. team shoot, tournament coverage, individual session)
- [ ] Calendar/availability for consultations or shoots (e.g. Calendly embed for MVP, or custom booking table later)
- [ ] Booking confirmation (email to customer + photographer)
- [ ] Deposit/payment on booking (optional for MVP, can be "contact to confirm" first)

### 6. Launch Readiness
- [ ] Watermarking for preview images (protect unpurchased full-res photos)
- [ ] Basic SEO (meta tags, Open Graph images for social sharing, sitemap)
- [ ] Analytics (e.g. Vercel Analytics or Plausible)
- [ ] Mobile QA pass — most sports parents/fans will browse on phone
- [ ] Legal basics: privacy policy, terms of sale, refund policy
- [ ] Domain + SSL

---

## Post-MVP / Future Ideas

- [ ] Client galleries — private, password-protected galleries per team/event
- [ ] Face/jersey-number search to help parents find their kid in a big event gallery
- [ ] Print fulfillment integration (e.g. Printful/WHCC) instead of digital-only
- [ ] Subscription or season-pass packages for teams/schools
- [ ] Testimonials/reviews section
- [ ] Blog or "recent shoots" feed for SEO and repeat visits
- [ ] Multi-photographer/team support if the business grows
