# Car Wrap & Window Tint Studio Booking Website: "Color Shift" Starter

A finished booking website for a small wrap and tint studio that works on one car at a time, ready to make your own with Claude Code and publish on Hostinger.
It ships as **Overcoat Wraps**, a fictional wrap studio in Phoenix, Arizona (America/Phoenix, USD, en-US).

A studio website where the visitor puts film on the car. The first screen is one dark photograph and five films; choosing one pulls it across the car, and every other picture of the car, every button and the whole price list follow. The same page is honest about time: tint, headlights and an edge fix are booked as whole jobs with their real length, while a full wrap, which takes days, starts with a free consultation and a written quote.

- **First screen**: the car from edge to edge, a small headline, five films and Book in one row at the foot. A film is pulled over the car from left to right and stays on it down the page. Glass, tires, lamps and walls keep their own color.
- **Finishes**: one body panel in gloss, satin and matte, side by side, always in the film the visitor chose.
- **Window tint**: the desert through a side window, half of it behind film. A slider goes from 70 to 5 percent, each shade with one plain sentence, and the legal limit is said to be checked before any film goes on.
- **Prices**: the section floods with the film's color. Free consultations first, then the jobs that fit in one visit, all from the dashboard.
- **How a wrap goes**: five days under a car seen from the side. Press a day and the panels wrapped by then are filled. On phones the camera follows the work.
- **Care and questions**: how to look after film, and straight answers, including that nobody can say how long it lasts without seeing the car.
- **Book**: the finished car at the open door, and the next free consultation. The film the visitor chose is offered as the start of their note.
- **Online booking**: One booking is one car in the studio, for one visit. A day and time, contact details, an optional note and an emailed 6-digit code; requests wait for the owner to confirm them.
- **The owner dashboard** at `/admin/`: appointments, services and prices, hours and closures, email health, and the website's own text, pictures and brand colour.

**The look.** Black and graphite like the studio, with one light section and one color, which is always the film on the car. Michroma, wide and small, with Encode Sans for reading and very large thin prices. Dark studio photographs of one unbranded coupe, and one orange evening at the end.

Booking runs on [`@profitstudio/booking-engine`](https://www.npmjs.com/package/@profitstudio/booking-engine) **2.0.1** (pinned) with your own Supabase project and Resend for email.

## 1. Try it (no accounts needed)

```bash
npm install
npm run dev:demo   # the full Live Demo: book, then see it at /admin/
npm run dev        # preview mode: the website with sample times, nothing saved
```

In the Live Demo everything stays in your browser. Nothing is sent anywhere.

## 2. Make it yours with Claude Code

Open this folder in a Claude Code session and paste the prompt in [`CUSTOMIZE.md`](CUSTOMIZE.md), filled in with your business. Claude edits a short list of files (name, city, words, colours); the booking system, the dashboard and the layout stay as they are.

Services, prices, lengths, hours and contact details are **not** code: you set them in the dashboard once the booking backend is connected.

**Nothing is invented.** There are no reviews, awards, certified-installer badges, film brands, warranties, years or numbers of cars on this page, because the studio does not exist. Add only what you can prove: your film maker's certificate, your warranty and your insurance.

## 3. Connect real bookings

You need a free Supabase project and a Resend account for booking emails.

```bash
cp .env.example .env.local    # your Supabase Project URL + Publishable key (Windows Command Prompt: copy .env.example .env.local)
npx supabase@2 login          # once, in your own terminal
npx booking-engine connect --admin you@example.com
```

`connect` links the project, sets up the database and the booking-email function, and tells you exactly what is left for you to do (your dashboard login and the two email secrets). Full steps: the Profit Studio guide *Build a Premium Booking Website with Claude Code*, Step 3, or `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` §11.

Never put a Supabase **Secret** key or your Resend API key in `.env.local`, in a prompt or in Hostinger. The Resend key lives only in Supabase's Edge Function secrets.

**Currency.** Prices show in the business's own currency and locale (USD, en-US here). A new database starts at USD / en-US: set yours in the dashboard → Business before you open bookings.

## 4. Publish on Hostinger

Push this project to a private GitHub repository, then in Hostinger create a **Web App** from it (Websites → Create site → Web App → Import Git Repository):

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | `npm run build` (never `build:demo`) |
| Output directory | `dist` |
| Node.js | 22 or newer |
| Environment variables | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (public values only) |

`dist/` contains the website and `dist/admin/` the dashboard. Every push to `main` redeploys.

## The sample services

| Service | Length | Buffer after | Price |
|---|---|---|---|
| Wrap Consultation | 45 min | 15 min | free |
| Paint Protection Consultation | 45 min | 15 min | free |
| Window Tint, Two Front | 120 min | 0 min | from $140 |
| Window Tint, Full Car | 240 min | 0 min | from $320 |
| Headlight Film | 90 min | 0 min | from $110 |
| Wrap Check & Edge Fix | 60 min | 0 min | $60 |

Hours: Monday 08:00–17:00 · Tuesday 08:00–17:00 · Wednesday 08:00–17:00 · Thursday 08:00–17:00 · Friday 08:00–17:00 · Saturday 08:00–13:00. Times every 30 minutes, 24 hours' notice, up to 60 days ahead.

## What is in this folder

| | |
|---|---|
| `src/site.config.ts` | The business name, time zone and preview contact details |
| `src/content/site.ts` | Everything the owner can edit in the dashboard → Website, with its default text and pictures |
| `src/content/words.ts` | The booking window's words (what a booking is called, the steps, the button) and its shape |
| `src/styles/tokens.css` | The design's colours, type and spacing in one file; [`DESIGN.md`](DESIGN.md) explains the system |
| `src/components/` | The website's sections; `src/components/booking/` is the booking flow |
| `src/lib/preset.ts` | The sample services and hours used by preview mode and offered in a new dashboard |
| `admin/` + `src/admin-main.tsx` | The packaged dashboard, mounted at `/admin/` |
| `src/demo/` | The Live Demo's in-browser engine and sample data, used only by `dev:demo` / `build:demo` |
| `supabase/` | The engine's database migrations and email function (managed by `npx booking-engine`; do not edit) |
| `CLAUDE.md`, `BOOKING_ENGINE.md` | Rules Claude Code follows in this project |
| `PHOTOS.md`, `photos.provenance.json`, `provenance/` | Where every picture comes from and what you may do with it |

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5424
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
```

## Licence

The code is MIT-licensed: see [`LICENSE`](LICENSE) (Copyright (c) 2026 Youssef Es-salhi). The pictures and typefaces keep their own terms, listed in [`ASSETS.md`](ASSETS.md) and [`PHOTOS.md`](PHOTOS.md).
