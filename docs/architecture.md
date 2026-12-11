# Architecture Guide — The Editorial Academy

## 1. Tech Stack

| Layer | Technology | Rationale |
|---|---|---|
| Framework | **Astro 5** | Static-first multi-page architecture ideal for content-rich editorial sites with minimal client-side JavaScript. |
| Language | **JavaScript (ES Modules)** | Clean, dependency-light modern JavaScript across all `src/` modules (`0` TypeScript source files). |
| Styling | **Tailwind CSS v4** (`@tailwindcss/vite`) | Compiled CSS with centralized `@theme` design tokens, replacing runtime CDN styling. |
| Typography | **Manrope + Source Sans 3** | Editorial display sans paired with a readable humanist body face, plus `Material Symbols Outlined`. |
| Client State | **Vanilla JS Store** (`localStorage` + `CustomEvent`) | Lightweight reactive state for cart, bookmarks, and demo user session without a heavy UI runtime. |
| Deployment | **Vercel** (Static) | Zero-config static hosting with legacy `.html` permanent redirects via `vercel.json`. |

---

## 2. Project Structure

```plaintext
Editorial-Academy/
├── docs/
│   ├── screenshots/                    # Desktop previews used in README.md
│   ├── prd.md                          # Product requirements & feature scope
│   └── architecture.md                 # Technical architecture & conventions
├── public/
│   └── favicon.svg
├── src/
│   ├── layouts/
│   │   └── BaseLayout.astro            # Shared HTML shell, fonts, Navbar, MobileMenu, Footer, GlobalOverlays
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.astro            # Sticky glass navbar with active route highlight & live badges
│   │   │   ├── MobileMenu.astro        # Responsive mobile drawer wired to #hamburger-btn
│   │   │   └── Footer.astro            # Multi-column footer generated from src/data/navigation.js
│   │   └── overlays/
│   │       └── GlobalOverlays.astro    # CartDrawer, BookmarksDrawer, CourseDetailModal, ReaderModal, VideoModal, AuthModal, Toast
│   ├── data/                           # Structured JS data modules (decoupled from UI)
│   │   ├── navigation.js               # Header & footer route definitions
│   │   ├── courses.js                  # 24 executive masterclasses with syllabi, levels, ratings, tuition
│   │   ├── library.js                  # 16 curated resources (1 featured + 15 catalog) & 6 instructor masterworks
│   │   ├── instructors.js              # 24 faculty profiles linked to courses via courseIds
│   │   ├── certifications.js           # 5 discipline tracks & certified alumni holders
│   │   ├── helpCenter.js               # 6 support categories, 5 FAQs, 4 structured guides
│   │   ├── press.js                    # Featured & archived press coverage, metrics, publications
│   │   ├── careers.js                  # Open roles, perks, studio locations
│   │   └── legal.js                    # Structured sections for /terms and /privacy
│   ├── scripts/                        # Modular client-side behavior
│   │   ├── store.js                    # Persistent localStorage store & CustomEvent pub/sub
│   │   ├── global.js                   # Navbar scroll shadow, mobile menu, global drawers/modals & toast
│   │   ├── countdown.js                # 1-second setInterval countdown for Winter Elite Pass
│   │   ├── curricula.js                # Debounced search, category/level/rating/price filters, sort, pagination
│   │   ├── library.js                  # Search, format/discipline filters, sort, pagination, reader modal trigger
│   │   ├── instructors.js              # Faculty search, discipline pills, clickable course links
│   │   ├── certifications.js           # Track accordions, bundle cart action, live credential preview
│   │   ├── helpCenter.js               # XSS-safe live search dropdown, FAQ accordion, article modal
│   │   ├── press.js                    # Category filters & press story reader modal
│   │   └── toc.js                      # IntersectionObserver scroll-spy TOC for /terms and /privacy
│   ├── styles/
│   │   └── global.css                  # Tailwind v4 entry, @theme tokens, opacity-only animations, icon helpers
│   └── pages/                          # 11 file-based Astro routes
│       ├── index.astro
│       ├── curricula.astro
│       ├── library.astro
│       ├── instructors.astro
│       ├── certifications.astro
│       ├── about.astro
│       ├── careers.astro
│       ├── press.astro
│       ├── help-center.astro
│       ├── terms.astro
│       └── privacy.astro
├── astro.config.mjs                    # Astro + @tailwindcss/vite plugin
├── tsconfig.json                       # Astro base compiler config (allowJs: true, checkJs: false)
├── vercel.json                         # Permanent redirects from legacy *.html URLs
├── package.json
└── README.md
```

---

## 3. Architectural Patterns

### 3.1 Single Layout Source of Truth
Every route wraps its content in `src/layouts/BaseLayout.astro`. Shared chrome (`Navbar`, `MobileMenu`, `Footer`, and `GlobalOverlays`) is defined once, guaranteeing consistent navigation, live badge counts, and unified design tokens across all 11 pages.

### 3.2 Data Decoupling
All domain data lives in `src/data/*.js`:
- Astro pages import data directly at build time to render fast static HTML.
- Client scripts import only the datasets needed for interactive filtering, modals, and drawers (bundled cleanly by Vite).

### 3.3 Client-Side State & Event Bus (`src/scripts/store.js`)
Interactive state persists locally in `localStorage`:
- `ea_cart`: Array of enrolled course IDs.
- `ea_bookmarks`: Array of `{ type: 'course' | 'resource', id }` entries.
- `ea_demo_user`: Optional `{ name, email }` demo session object.

Every state change dispatches `window.dispatchEvent(new CustomEvent('ea:store-updated'))`, keeping navbar badges, bookmark icons, course cards, and open drawers synchronized across the page.

### 3.4 Security & DOM Hygiene
- User-entered values (Help Center search queries, Certificate Preview recipient names) are strictly inserted via `textContent` — never interpolated into `innerHTML`.
- Interactive markup avoids nested interactive elements (no `<a>` inside `<button>`) and supports `Escape` key dismissal for all drawers, modals, and the mobile menu.
- Page entrance animation (`pageFadeIn`) animates `opacity` only (no `transform` on `body`), preventing broken `position: fixed` navbar stacking contexts.

### 3.5 Routing & Legacy Compatibility
Clean extensionless routes (`/curricula`, `/help-center`, `/terms`, `/privacy`) are generated at build time. `vercel.json` maps legacy `.html` URLs (such as `/HelpCenter.html` → `/help-center` and `/termsofservice.html` → `/terms`) via permanent 308 redirects so existing links never 404.
