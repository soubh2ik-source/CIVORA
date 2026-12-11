<div align="center">
  <img src="./public/favicon.svg" alt="CIVORA Logo" width="60" height="60" />
  <h1>CIVORA</h1>
  <p><strong>Report. Connect. Resolve.</strong></p>
  <p>
    A civic issue reporting and municipal coordination platform connecting citizens directly with city management teams.
  </p>

  <br />

  <p><strong>Frontend</strong></p>
  <p>
    <img src="./docs/stack/react.svg" alt="React 19" height="36" />&nbsp;
    <img src="./docs/stack/typescript.svg" alt="TypeScript 5.8" height="36" />&nbsp;
    <img src="./docs/stack/vite.svg" alt="Vite 6.3" height="36" />&nbsp;
    <img src="./docs/stack/tailwindcss.svg" alt="Tailwind CSS 4" height="36" />&nbsp;
    <img src="./docs/stack/react-router.svg" alt="React Router 7" height="36" />&nbsp;
    <img src="./docs/stack/lucide.svg" alt="Lucide Icons" height="36" />
  </p>

  <p><strong>Backend &amp; API</strong></p>
  <p>
    <img src="./docs/stack/supabase.svg" alt="Supabase JS v2" height="36" />&nbsp;
    <img src="./docs/stack/postgrest.svg" alt="PostgREST API" height="36" />&nbsp;
    <img src="./docs/stack/localstorage.svg" alt="localStorage Fallback" height="36" />
  </p>

  <p><strong>Database</strong></p>
  <p>
    <img src="./docs/stack/postgresql.svg" alt="PostgreSQL" height="36" />&nbsp;
    <img src="./docs/stack/rls.svg" alt="Row Level Security" height="36" />
  </p>
</div>

---

## Overview

CIVORA enables residents to report neighborhood infrastructure issues—such as non-functional streetlights, delayed electricity restoration, water pressure drops, road hazards, sanitation backlogs, and public safety risks—while allowing municipal departments to triage tickets, post official updates, and publish transparent resolution timelines.

### Application Routes

| Route | Page | Purpose |
| :--- | :--- | :--- |
| `/` | Home (`HomePage`) | Editable hero landing page, city metrics strip, workflow overview, and recent live issues |
| `/report` | Report Issue (`ReportPage`) | Guided citizen issue submission form with category, ward/area, urgency, and street details |
| `/track` | Track Issues (`TrackPage`) | Public issue & review feed with search, status filter, risk/urgency bar, category bar, and community upvotes |
| `/dashboard` | Management Console (`DashboardPage`) | Municipal triage queue to assign crews, update status/ETA, and post official replies |
| `/contact` | Contact (`ContactPage`) | Citizen–management helpdesk form routed by municipal department and persisted to Supabase |
| `/about` | About (`AboutPage`) | Platform mission, reporting workflow, and transparency model |
| `/get-started` | Get Started (`GetStartedPage`) | Quick onboarding paths for citizens and city operations teams |

---

## Tech Stack Breakdown

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend** | React `19.1`, TypeScript `5.8`, Vite `6.3`, React Router DOM `7.6`, Tailwind CSS `4.1` (`@tailwindcss/vite`), Lucide React `0.511`, custom CSS tokens (`src/styles/tokens.css`), `useSectionWake` scroll reveals |
| **Backend & API** | Supabase PostgREST HTTPS API via `@supabase/supabase-js` `2.120`, modular repository layer (`src/supabase/`), PostgreSQL Row Level Security (RLS), automatic `localStorage` fallback |
| **Database** | Supabase PostgreSQL (`public.civic_reports`, `public.management_updates`, `public.contact_messages`) defined in [`supabase/schema.sql`](./supabase/schema.sql) |

---

## System Architecture & Structure Flow

### 1. System Architecture & Data Flow

<p align="center">
  <img src="./docs/architecture-diagram.svg" alt="CIVORA System Architecture and Data Flow Diagram" width="920" />
</p>

### 2. Ticket Lifecycle Flow

<p align="center">
  <img src="./docs/lifecycle-flow.svg" alt="CIVORA Citizen-to-Management Ticket Lifecycle Flow" width="920" />
</p>

### 3. Database Schema (ER Diagram)

<p align="center">
  <img src="./docs/database-er-diagram.svg" alt="CIVORA PostgreSQL Entity Relationship Diagram" width="920" />
</p>

---

## Project Structure

```text
CivicTracker/
├── docs/
│   ├── stack/                   # Individual pictorial tech stack badges (React 19, Vite, Supabase, PostgreSQL, etc.)
│   ├── architecture-diagram.svg # End-to-end system architecture & data flow diagram
│   ├── lifecycle-flow.svg       # Citizen-to-management ticket lifecycle diagram
│   └── database-er-diagram.svg  # PostgreSQL tables & foreign-key ER diagram
├── public/
│   ├── favicon.svg              # CIVORA geometric "C" brand icon
│   └── images/                  # Hero architectural cityscape visual assets
├── supabase/
│   ├── schema.sql               # PostgreSQL tables & RLS policies
│   └── README.md                # Database setup and schema guide
├── src/
│   ├── components/
│   │   ├── hero/                # HeroSection, HeroVisualLayer, StatsStrip
│   │   ├── CivoraLogo.tsx       # Inline SVG logo + wordmark component
│   │   ├── Navbar.tsx           # Primary navigation bar
│   │   ├── Footer.tsx           # Site footer
│   │   ├── StatusBadge.tsx      # Status & urgency indicators
│   │   ├── CategoryIcon.tsx     # Civic category icons
│   │   └── DemoModal.tsx        # Interactive demo walkthrough modal
│   ├── config/
│   │   └── siteConfig.ts        # Editable brand copy, nav links, and hero settings
│   ├── context/
│   │   └── CivicContext.tsx     # Global report state synced with Supabase
│   ├── data/
│   │   └── civicReports.ts      # Domain types, city areas, categories, and seed records
│   ├── hooks/
│   │   └── useSectionWake.ts    # Scroll reveal IntersectionObserver hook
│   ├── pages/                   # Route components (Home, Report, Track, Dashboard, Contact, About, GetStarted)
│   ├── styles/
│   │   └── tokens.css           # Design tokens (colors, typography, radii)
│   ├── supabase/                # Dedicated application database layer
│   │   ├── client.ts            # Supabase client initialization
│   │   ├── types.ts             # DB row interfaces & UI mappers
│   │   ├── reportsDb.ts         # CRUD queries for civic_reports & management_updates
│   │   ├── contactDb.ts         # Insert helper for contact_messages
│   │   └── index.ts             # Barrel export
│   ├── App.tsx                  # Router and top-level layout
│   ├── index.css                # Global styles and wake-animation utilities
│   ├── main.tsx                 # React entry point
│   └── vite-env.d.ts            # Vite environment type declarations
├── .env.local                   # Local Supabase credentials (git-ignored)
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Getting Started (Clone & Run Live Server)

### Prerequisites
- **Node.js** `18+` and **npm**
- **Git**
- *(Optional)* A **Supabase** project for cloud database persistence (without `.env.local`, the app automatically falls back to browser `localStorage`)

### 1. Clone the Repository

Open a new terminal and run:

```bash
git clone https://github.com/soubh2ik-source/CIVORA.git
cd CIVORA
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Supabase Database (Recommended)

1. In your Supabase project **SQL Editor**, run the script in [`supabase/schema.sql`](./supabase/schema.sql) to create `civic_reports`, `management_updates`, `contact_messages`, and their RLS policies.
2. Create a `.env.local` file in the project root (ignored by Git):

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-publishable-or-anon-key
```

### 4. Start the Live Development Server

From your terminal inside the project directory:

```bash
npm run dev
```

Vite will start the live server and print the local URL (`http://localhost:5173/`). To serve on a specific port such as `4173`:

```bash
npm run dev -- --port 4173
```

### 5. Production Build & Preview

```bash
npm run build
npm run preview
```

---

## License

Licensed under the [MIT License](./LICENSE).
