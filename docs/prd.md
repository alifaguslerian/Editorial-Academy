# Product Requirements Document (PRD) — The Editorial Academy

## 1. Overview

**The Editorial Academy** is a digital learning platform showcase designed for creative directors, editorial designers, strategists, and digital curators. The platform combines a restrained luxury editorial aesthetic with interactive course discovery, curated reading resources, faculty exploration, and credential previews.

### Objectives
- Deliver a cohesive, responsive, and fast multi-page web experience across all 11 routes.
- Eliminate dead UI elements by providing meaningful client-side interactivity (course details, cart, bookmarks, interactive credential preview, search, and modals).
- Maintain a clean, modular codebase with clear separation between layout, UI components, structured data, and client-side behavior.

---

## 2. Target Audience

- **Creative & Editorial Professionals:** Designers, art directors, writers, and strategists exploring executive-level curricula.
- **Prospective Learners & Evaluators:** Visitors browsing faculty credentials, certification tracks, and reading materials before enrolling.

---

## 3. Sitemap & Route Specifications

| Route | Purpose | Key Features |
|---|---|---|
| `/` | Landing page | Hero section, Winter Elite Pass live countdown, trending disciplines grid, testimonials, brand partners, CTA |
| `/curricula` | Course catalog | 24 courses, debounced search, category/level/rating/price filters, sorting, pagination, course detail modal |
| `/library` | Resource library | Featured monograph hero, 15 filterable publications (Article, E-Book, Research Paper, PDF Guide, Reading List), reader modal, 6 Instructor Masterworks |
| `/instructors` | Faculty directory | Searchable roster, discipline filter pills, instructor profile modal with direct links to taught courses |
| `/certifications` | Certification tracks | 5 expandable discipline tracks, interactive digital credential preview (live name & track customization), certified alumni showcase |
| `/about` | Brand story | Mission narrative, editorial principles, global impact metrics, testimonials |
| `/careers` | Careers | Team culture, department showcase, perks & benefits, office locations, open roles |
| `/press` | Newsroom | Featured press coverage, category-filtered archive, story reader modal, media kit & press contact |
| `/help-center` | Support hub | Live search dropdown with auto-scroll & highlight, expandable topic categories, FAQ accordion, structured article modal |
| `/terms` | Terms of Service | Legal terms with sticky Table of Contents and scroll-spy active highlighting |
| `/privacy` | Privacy Policy | Privacy & data handling policy with sticky Table of Contents and scroll-spy active highlighting |

---

## 4. Core Interactive Features

### 4.1 Course Discovery & Detail View
- Clicking any course card (on `/`, `/curricula`, or `/instructors`) opens a **Course Detail Modal** showing course overview, difficulty level, duration, rating, instructor profile, module syllabus, and **Add to Cart** / **Bookmark** actions.
- `/curricula` supports combined filtering by search query (debounced), discipline category, difficulty level, minimum rating, and tuition range, plus sorting and pagination.

### 4.2 Persistent Cart & Bookmarks
- **Cart Drawer:** Accessible from the navbar with a live item badge. Displays added courses, item removal, subtotal calculation, and a demo checkout confirmation flow.
- **Bookmarks Drawer:** Saves favorite courses and library resources for quick access across pages.
- State persists in `localStorage` across page navigations and browser refreshes.

### 4.3 Interactive Credential Preview
- On `/certifications`, visitors can enter their name and choose a discipline track to preview their personalized digital certificate in real time, including a one-click Credential ID copy action.

### 4.4 Instructor ↔ Course Cross-Linking
- Each instructor record is linked to the courses they teach. Selecting an instructor displays their biography alongside clickable course cards that open the corresponding Course Detail Modal.

### 4.5 Global Modals & Navigation
- **Mobile Navigation:** Responsive drawer menu accessible via hamburger toggle on small viewports.
- **Watch Intro Modal:** Video/overview preview triggered from the hero CTA.
- **Sign In / Join Elite Modal:** Lightweight demo onboarding flow that persists a preview learner profile in `localStorage`.
- **Reader Modal:** Displays structured previews for Library resources and Press articles.
- **Safe Help Center Search:** Real-time dropdown filtering across categories and FAQs with smooth scrolling, automatic accordion expansion, and XSS-safe DOM rendering.

---

## 5. Design System Principles

All 11 pages share a single unified editorial design language:
- **Palette:** Warm alabaster background (`#fcf8fa`), deep ink (`#1b1b1d`), obsidian primary (`#000000`), midnight navy surface (`#131b2e`), and muted gold accents (`#735c00` / `#cba72f`).
- **Typography:** `Manrope` for display headlines and navigation; `Source Sans 3` for body copy and UI labels; `Material Symbols Outlined` for iconography.
- **Motion:** Subtle, accessible transitions (opacity-only page entrance; smooth hover reveals without breaking fixed positioning).

---

## 6. Out of Scope (Current Version)

- Server-side user authentication, database persistence, and live payment processing.
- Video streaming backend and learner progress tracking dashboard.
