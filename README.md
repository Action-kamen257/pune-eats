# Pune Eats - Pune Dining Guide & Restaurant Discovery Platform

<div align="center">

[![Live Application](https://img.shields.io/badge/Live%20Application-pune--eats.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://pune-eats.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org)
[![Supabase](https://img.shields.io/badge/Supabase-Auth%20%26%20Postgres-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)

### **Discover 4,698 Restaurants Across Pune by Neighborhood, Rating, Cuisine & Budget**
*A full-stack restaurant discovery web application powered by Next.js, Supabase Auth, PostgreSQL, and Vercel.*

**Developed by:** [Tushar Mali](https://github.com/Action-kamen257)  
**Status:** **Production-Ready & Live on Vercel** | Supabase PostgreSQL (`ap-south-1`) | Light & Dark Mode

<br/>

[Launch Live Web App](https://pune-eats.vercel.app) • [Log In](https://pune-eats.vercel.app/login) • [Sign Up](https://pune-eats.vercel.app/register)

<br/>

<a href="https://pune-eats.vercel.app" target="_blank">
  <img width="880" alt="Pune Eats Live Application Walkthrough" src="images/pune_eats_walkthrough.gif" style="border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,0.25);" />
</a>

<p align="center">
  <i><b>Interactive Walkthrough</b>: Navigating Pune Eats across Light Mode, Live Search & Rating Filters, Restaurant Details Modal, Dark Mode, Login, and Sign Up.</i><br/>
  <a href="https://pune-eats.vercel.app" target="_blank"><b>Launch Live Interactive App</b></a>
</p>

</div>

---

## 1. About The Project

### Overview & Core Purpose
**Pune Eats** is a fast, clean dining directory covering **4,698 local restaurants across Pune** (Hinjawadi, Viman Nagar, Kalyani Nagar, Baner, Koregaon Park, Kothrud, and more). Users can search by restaurant name, filter by minimum rating and budget for two, sort by rating/cost/popularity, inspect full restaurant details with Zomato links, and create accounts backed by Supabase Auth.

### Live Production Deployment
- **Primary Live URL:** [https://pune-eats.vercel.app](https://pune-eats.vercel.app)
- **Database & Auth:** Supabase PostgreSQL (`ap-south-1` Mumbai region) with Row Level Security (RLS)
- **Hosting:** Vercel Edge / Next.js 16 App Router

---

## 2. User Interface & Screenshots

The interface is designed with a Terracotta + Cool Slate editorial directory palette, native light/dark mode support, `@phosphor-icons/react`, skeleton loaders, and accessible keyboard navigation:

| Screen | Description |
|:---:|:---|
| <img src="images/home_light.png" width="400" /> | **Home Directory (Light Mode)**<br/>Compact editorial header, live search, filter rail (sort, minimum rating, budget slider), and paginated restaurant cards. |
| <img src="images/home_dark.png" width="400" /> | **Home Directory (Dark Mode)**<br/>Automatic `prefers-color-scheme: dark` theme with calibrated charcoal surfaces and high-contrast typography. |
| <img src="images/search_filtered.png" width="400" /> | **Live Search & Filtering**<br/>Debounced PostgreSQL `ILIKE` search combined with rating thresholds (`4.0+`) and real-time result counts. |
| <img src="images/modal_details.png" width="400" /> | **Restaurant Details Modal**<br/>Displays rating, vote count, average cost for two, cuisines, contact number, and direct Zomato link with `Escape`-to-close support. |
| <img src="images/login_screen.png" width="400" /> | **Login Screen**<br/>Supabase Auth email/password sign-in with inline validation and session persistence. |
| <img src="images/register_screen.png" width="400" /> | **Sign Up Screen**<br/>Account registration linked to `auth.users` and automatic `public.profiles` trigger creation. |

---

## 3. Architecture & Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Frontend** | Next.js 16 (App Router), React 19 | UI, routing, static & client-side rendering |
| **Styling & Icons** | CSS Modules, CSS Custom Properties, `@phosphor-icons/react`, Geist / Geist Mono | Dual-mode design tokens and crisp iconography |
| **Database** | Supabase PostgreSQL 17 | Indexed `restaurants` (4,698 rows) and `profiles` tables |
| **Authentication** | Supabase Auth (`@supabase/supabase-js`) | Secure signup, login, JWT sessions, and profile sync trigger |
| **Deployment** | Vercel | Production hosting with environment variables |
| **Legacy Reference** | Express 5 + Mongoose (`pune-backend/`) | Original local MongoDB API and cleaned dataset (`pune_cleaned.json`) |

---

## 4. Database Schema & Dataset

The dataset (`pune-backend/src/data/pune_cleaned.json`) contains **4,698 cleaned Pune restaurant records** seeded into Supabase PostgreSQL:

- **`public.restaurants`**: `id`, `name`, `locality`, `rating`, `votes`, `cuisines`, `cost_for_two`, `phone`, `web_link`, `created_at`
  - Indexed on `rating`, `cost_for_two`, and `votes`
  - Public read-only RLS policy (`SELECT` for `anon` and `authenticated`)
- **`public.profiles`**: `id` (FK → `auth.users.id`), `name`, `email`, `created_at`
  - Automatically populated via `on_auth_user_created` database trigger
  - Scoped RLS policies so users can only view/update their own profile

---

## 5. Project Structure

```text
pune-eats/
├── images/                         # Screenshots & animated walkthrough GIF
│   ├── pune_eats_walkthrough.gif
│   ├── home_light.png
│   ├── home_dark.png
│   ├── search_filtered.png
│   ├── modal_details.png
│   ├── login_screen.png
│   └── register_screen.png
├── pune-frontend/                  # Production Next.js 16 + Supabase app (deployed to Vercel)
│   ├── app/
│   │   ├── layout.js
│   │   ├── globals.css
│   │   ├── page.js                 # Main directory, filters & pagination
│   │   ├── page.module.css
│   │   ├── auth.module.css
│   │   ├── login/page.js           # Supabase Auth login
│   │   └── register/page.js        # Supabase Auth signup
│   ├── components/
│   │   ├── RestaurantCard.js
│   │   ├── RestaurantModal.js
│   │   └── components.module.css
│   ├── lib/
│   │   └── supabase.js             # Supabase client initialization
│   └── package.json
├── pune-backend/                   # Original local Express + MongoDB backend & seed dataset
│   └── src/
│       ├── data/pune_cleaned.json  # 4,698 Pune restaurants dataset
│       ├── controllers/
│       ├── models/
│       ├── routes/
│       ├── seed.js
│       └── server.js
├── .env.example
├── .gitignore
├── LICENSE
└── README.md
```

---

## 6. Local Setup & Installation

### 1. Clone the repository
```bash
git clone https://github.com/Action-kamen257/pune-eats.git
cd pune-eats/pune-frontend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Create `pune-frontend/.env.local` based on `.env.example`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-publishable-key
```

### 4. Run locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
