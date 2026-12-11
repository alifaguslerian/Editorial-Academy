<div align="center">

# The Editorial Academy

**Executive education & luxury editorial learning platform — rebuilt with Astro, Pure JavaScript, and Tailwind CSS v4.**

![Astro](https://img.shields.io/badge/Astro-5.x-BC52EE?style=for-the-badge&logo=astro&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Static Build](https://img.shields.io/badge/Output-11_Static_Routes-131b2e?style=for-the-badge)

[Explore Docs](./docs/prd.md) · [Architecture Guide](./docs/architecture.md) · [Getting Started](#-getting-started)

</div>

---

![The Editorial Academy — Home](./docs/screenshots/home.png)

## Visual Preview

| Course Catalog (`/curricula`) | Curated Archive (`/library`) |
| :---: | :---: |
| ![Curricula Catalog](./docs/screenshots/curricula.png) | ![Resource Library](./docs/screenshots/library.png) |

| Discipline Tracks & Live Credential Preview (`/certifications`) |
| :---: |
| ![Certifications](./docs/screenshots/certifications.png) |

---

## Key Features

- **11 Unified Editorial Routes:** One shared `BaseLayout.astro`, one compiled Tailwind v4 `@theme` design system (`#fcf8fa` alabaster, `#131b2e` midnight navy, `#735c00` muted gold, `Manrope` + `Source Sans 3`), and zero duplicated navbars or footers.
- **Persistent Cart & Bookmarks (`localStorage`):** Live navbar count badges, slide-over **Enrollment Cart Drawer** with subtotal & demo checkout, and **Bookmarks Drawer** syncing across pages via custom events.
- **Interactive Course Detail Modal:** Click any masterclass on `/`, `/curricula`, `/instructors`, or `/certifications` to inspect its full module syllabus, duration, instructor, and enroll/bookmark actions.
- **Multi-Dimensional Catalog Filtering:** Debounced search, discipline categories, experience level, minimum rating, tuition range, sorting, and pagination across **24 executive masterclasses** and **16 curated library resources**.
- **Interactive Digital Credential Preview:** Type your name and pick a discipline track on `/certifications` to preview your personalized certificate in real time and copy its Credential ID.
- **Instructor ↔ Course Cross-Linking:** Browse **24 active faculty practitioners** on `/instructors` and open the masterclasses they teach directly.
- **XSS-Safe Help Center Search:** Live dropdown filtering across topics and FAQs with smooth scroll, auto-expanded accordions, and strict `textContent` DOM rendering.
- **Scroll-Spy Legal Pages:** `/terms` and `/privacy` share the exact institutional design system with sticky `IntersectionObserver` Table of Contents navigation.

---

## Architecture Overview

```mermaid
flowchart LR
    Data["src/data/*.js<br/>Courses, Library, Faculty, Legal"] --> Pages["src/pages/*.astro<br/>11 Static Routes"]
    Layout["BaseLayout.astro<br/>Navbar, Footer, GlobalOverlays"] --> Pages
    CSS["global.css<br/>Tailwind v4 @theme"] --> Layout
    Store["store.js<br/>localStorage + CustomEvent"] <--> Scripts["src/scripts/*.js<br/>Filters, Modals, Preview"]
    Scripts --> Pages
```

### Project Structure

```plaintext
Editorial-Academy/
├── docs/
│   ├── screenshots/            # Desktop UI previews
│   ├── prd.md                  # Product Requirements Document
│   └── architecture.md         # Technical architecture & conventions
├── public/
│   └── favicon.svg
├── src/
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── components/
│   │   ├── layout/             # Navbar, MobileMenu, Footer
│   │   └── overlays/           # CartDrawer, BookmarksDrawer, Modals, Toast
│   ├── data/                   # 9 decoupled JS data modules
│   ├── scripts/                # 10 modular ES client scripts
│   ├── styles/
│   │   └── global.css          # Tailwind v4 entry & design tokens
│   └── pages/                  # 11 Astro routes
├── astro.config.mjs
├── vercel.json                 # Permanent redirects from legacy *.html URLs
└── package.json
```

---

## Sitemap

| Route | Highlights |
| :--- | :--- |
| `/` | Editorial hero, live Winter Elite Pass countdown, trending bento grid, testimonials |
| `/curricula` | 24 courses, category/level/rating/price filters, sort, pagination, syllabus modal |
| `/library` | Featured monograph, 15 filterable publications, reader modal, 6 Instructor Masterworks |
| `/instructors` | 24 faculty profiles, search, discipline pills, clickable course cross-links |
| `/certifications` | 5 expandable discipline tracks, bundle enrollment, live interactive certificate preview |
| `/about` | Institutional story, global metrics, four editorial principles |
| `/careers` | Culture & perks, open roles, London / Copenhagen / New York studios |
| `/press` | Featured coverage, category-filtered newsroom archive, story reader modal |
| `/help-center` | XSS-safe live search, expandable categories, FAQ accordion, structured guides |
| `/terms` | Terms of Service with sticky scroll-spy Table of Contents |
| `/privacy` | Privacy Policy & local storage transparency with scroll-spy TOC |

---

## Getting Started

### Prerequisites
- **Node.js** `18+` and **npm**

### Local Development

```bash
git clone https://github.com/alifaguslerian/Editorial-Academy.git
cd Editorial-Academy
npm install
npm run dev
```

Visit `http://localhost:4321` in your browser.

### Production Build & Preview

```bash
npm run build
npm run preview
```

---

## Documentation

- [**Product Requirements Document (PRD)**](./docs/prd.md) — Scope, sitemap, interactive flows, and design principles.
- [**Architecture Guide**](./docs/architecture.md) — Folder conventions, client state store, DOM security, and legacy redirect strategy.
