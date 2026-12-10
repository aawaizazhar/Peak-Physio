# Peak Physio — Toronto Physiotherapy Clinic

An evidence-based physiotherapy clinic website and patient appointment request platform designed for **Peak Physio** in Toronto, Ontario. Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**, the application pairs calm, high-legibility healthcare presentation—using a warm mineral (`#FAF9F6`) and deep forest (`#1F4A3B`) palette—with six specialized rehabilitation program pages, transparent assessment pricing (`$127` / 60 minutes), structured local SEO, and a validated booking and general inquiry workflow.

**Live Preview:** [Peak Physio on AI Studio](https://ais-pre-urbzlcmwlodrrrh4wf2qie-283408739154.asia-southeast1.run.app)

---

## Portfolio Context

> [!NOTE]
> **Independent Portfolio Project:** Peak Physio was independently designed and built as a demonstration healthcare web application. It is not affiliated with a real clinic or commissioned client. The Toronto street address (`123 Health St, Suite 5, Toronto, ON M4V 2X7`), phone number (`(555) 123-4567`), email (`hello@peakphysio.com`), patient testimonials, and generated booking reference IDs are illustrative sample data. Clinician profiles and clinic operating hours are intentionally flagged as pending confirmation inside the interface rather than fabricated.

---

## Table of Contents

- [Visual Preview](#visual-preview)
- [Implemented Features](#implemented-features)
- [Technology Stack](#technology-stack)
- [Design Philosophy and Implementation](#design-philosophy-and-implementation)
- [Project Structure](#project-structure)
- [Installation and Local Development](#installation-and-local-development)
- [Accessibility, Performance, and SEO](#accessibility-performance-and-seo)
- [Project Status and Current Limitations](#project-status-and-current-limitations)
- [Future Improvements](#future-improvements)
- [Additional Information](#additional-information)

---

## Visual Preview

| Desktop Hero (1440×900) | Full Homepage Architecture |
| :---: | :---: |
| ![Peak Physio desktop hero showing navigation, Toronto clinic positioning, assessment CTA, and daylight studio photography](./docs/screenshots/hero-desktop.png) | ![Full scrollable Peak Physio homepage featuring six physiotherapy programs, first-visit overview, appointment form, testimonials, pricing, FAQ, clinic exterior, and closing booking band](./docs/screenshots/homepage-full.png) |
| Above-the-fold clinic positioning, transparent `$127` assessment CTA, and primary navigation | Complete conversion flow from clinical pillars and six service routes through FAQ, location details, and closing request form |

> *Note: Additional captures for `/services`, individual program pages, `/contact`, and mobile viewports can be added to `./docs/screenshots/` as future documentation expansions.*

---

## Implemented Features

### Core Experience & Navigation
- **Persistent Root Shell**: Shared sticky header and four-column clinic footer rendered once in the root layout so navigation state persists seamlessly across routes.
- **Responsive Navigation**: Desktop navigation bar with active-route indicators, a hover/click/keyboard-accessible Services dropdown listing all six treatment programs (`01`–`06`), and a collapsible mobile navigation drawer with submenu toggles.
- **Complete Route Architecture**: Dedicated pages for the homepage (`/`), services directory (`/services`), six statically built service program pages (`/services/[slug]`), clinic philosophy (`/about`), contact and scheduling (`/contact`), three clinic policy routes (`/privacy-policy`, `/terms`, `/cancellation-policy`), plus custom App Router `404` and error recovery views.

### Physiotherapy Clinic Features
- **Six Specialized Clinical Pathways**:
  1. *Sports Injury Rehabilitation*
  2. *Post-Surgery Rehabilitation*
  3. *Manual Therapy*
  4. *Chronic Pain Management*
  5. *Injury Prevention & Performance Training*
  6. *Return-to-Activity Programs*
- **Structured Program Breakdown**: Each individual service route includes breadcrumb navigation, who-this-helps indicators, clinical focus areas, biomechanical drivers, Peak Physio's three-stage treatment process, an illustrative patient story, service-specific FAQs, and cross-links to related programs.
- **Transparent Assessment Pricing**: Clear breakdown of the `$127` 60-minute initial assessment—detailing what happens during the first visit, direct insurance billing availability, and no-referral-required booking—paired directly alongside common patient questions.
- **Honest Clinic Disclosures**: Explicit clinic notices on `/about` and `/contact` noting that practitioner bios/registration numbers and published operating hours are pending confirmation, rather than inventing placeholder clinician credentials or ratings.

### Interactive Components
- **Accessible FAQ Accordions**: Expand/collapse panels on both the homepage and individual service pages with `aria-expanded` state and smooth indicator rotation.
- **Interactive Toronto Clinic Card**: Contact details panel featuring one-click clipboard copy buttons (with automatic timer cleanup and visual confirmation) for clinic address, phone, and email, plus a tab toggle switching between Toronto storefront photography and arrival/accessibility notes.
- **Scroll-Aware Header & Keyboard Controls**: Sticky header subtly adjusts background opacity and border contrast on scroll; dropdowns and mobile drawers close on `Escape`, outside click, or route navigation.

### Forms & Booking Workflows
- **Dual-Variant Patient Request Form**: Available in a compact variant on the homepage and a full scheduling variant (including optional preferred date with past-date prevention and preferred time window) on `/contact` and closing booking sections.
- **Appointment & General Inquiry Modes**: On `/contact`, patients can switch tabs between **Book Assessment** and **General Question**, dynamically adapting topic options and message requirements.
- **Validation & Server Confirmation**: Client-side checks validate name, email format, phone digit count, required message text for general questions, and privacy policy consent—moving focus and scrolling cleanly to inline error alerts or the confirmation summary. Submissions post to `/api/appointments`, which validates the payload server-side and returns an HTTP `201` JSON response with a generated `PK-XXXXXX` reference code and request summary.

---

## Technology Stack

| Category | Implementation | Version / Notes |
| :--- | :--- | :--- |
| Framework | Next.js (App Router + Turbopack) | `16.2.10` |
| UI Library | React / React DOM | `19.2.7` |
| Language | TypeScript (`strict: true`) | `^5` |
| Styling | Tailwind CSS via `@tailwindcss/postcss` | `4.1.11` |
| Typography | `next/font/google` (`Fraunces` & `Plus Jakarta Sans`) | Variable font loading (`swap`) |
| Icons | `lucide-react` | `^0.553.0` |
| Image Optimization | Next.js `<Image>` + `sharp` | `^0.34.2` (`image/avif`, `image/webp`) |
| API & Validation | Next.js Route Handler (`app/api/appointments/route.ts`) | Native TypeScript request validation |
| Linting & Code Quality | ESLint + `eslint-config-next` | `^9` / `^16.2.10` |

> *Dependency transparency note: `motion` (`^12.23.24`) and `@google/genai` (`^2.4.0`) remain listed in `package.json` from the initial workspace setup; the active site does not render AI features or heavy client animation wrappers and relies on lightweight CSS transitions instead.*

---

## Design Philosophy and Implementation

### Visual Direction
- **Warm Mineral & Deep Forest Palette**: Defined in Tailwind v4 `@theme` tokens (`--color-canvas: #FAF9F6`, `--color-stone: #F3F1EC`, `--color-surface: #FFFFFF`, `--color-forest: #1F4A3B`, `--color-forest-dark: #16382C`, `--color-ink: #181D1B`, and `--color-hairline: #E2DFD7`) to create a calm, clinical atmosphere with legible dark-on-light contrast and clear dark-green action hierarchy.
- **Editorial-Inspired Healthcare Typography**: Display headings use `Fraunces` with balanced wrapping (`text-wrap: balance`), paired with `Plus Jakarta Sans` for body prose, form inputs, and `tabular-nums` alignment on service numbers and pricing.
- **Cohesive Daylight Photography**: Eight clinic photographs in `public/images/` depict realistic physiotherapy consultations, hands-on mobilization, post-op knee flexion, shoulder screening, and a Toronto brick clinic storefront.

### User Experience
- **Reduced Booking Friction**: Places transparent pricing (`$127 / 60 min`), direct billing assurances, and the first-visit three-step breakdown right next to the FAQ and quick appointment form so hesitant patients have answers before reaching out.
- **Direct Service Routing**: Every treatment pathway is accessible in one click from the homepage services index, header dropdown, mobile drawer, or footer.

### Technical Design Decisions
- **Server Components by Default + Small Client Islands**: Pages, layouts, footer, clinic contact cards, closing CTA bands, and the policy layout helper execute purely on the server. Interactive logic is isolated into focused `'use client'` leaves (scroll-aware header shell, navigation dropdown/drawer, FAQ accordion, copy button, clinic visual tab switcher, and appointment form).
- **Decoupled Navigation Metadata**: `app/data/navigation.ts` provides a compact list of service titles and slugs so client components like the header menus and booking dropdown never import the full ~25 KB `servicesData` clinical copy dictionary.
- **Strict Static Service Generation**: `/services/[slug]` exports `dynamicParams = false` alongside `generateStaticParams()`, ensuring all six valid service routes compile to static HTML (`SSG`) at build time and invalid slugs resolve immediately via static `404`.
- **Server-Injected Visual Slots**: `ClinicContactDetails` renders the priority clinic exterior `<Image>` with its base64 blur placeholder on the server and passes it into `ClinicVisualPanel` via a `photoSlot` prop, keeping `imageBlurData` out of client bundles.

---

## Project Structure

```text
.
├── app/
│   ├── about/
│   │   └── page.tsx                    # Clinic philosophy, Toronto clinic intro, practitioner notice
│   ├── api/
│   │   └── appointments/
│   │       └── route.ts                # POST validation endpoint for appointment & general inquiries
│   ├── cancellation-policy/
│   │   └── page.tsx                    # Appointment rescheduling & 24-hour notice policy
│   ├── components/
│   │   ├── contact/
│   │   │   ├── ClinicVisualPanel.tsx   # Client tab island switching clinic photo vs arrival info
│   │   │   └── CopyTextButton.tsx      # Client clipboard button with timer cleanup
│   │   ├── header/
│   │   │   ├── ActiveNavLink.tsx       # Client pathname-aware nav link
│   │   │   ├── HeaderShell.tsx         # Client scroll-aware sticky header container
│   │   │   ├── MobileNavDrawer.tsx     # Client responsive mobile menu & submenu drawer
│   │   │   └── ServicesDropdown.tsx    # Client accessible dropdown for all 6 service pages
│   │   ├── AppointmentForm.tsx         # Client validated form (compact/full + inquiry toggle)
│   │   ├── ClinicContactDetails.tsx    # Server clinic card composing photoSlot & copy islands
│   │   ├── ClosingBookingSection.tsx   # Server full-width closing booking CTA band
│   │   ├── FaqAccordion.tsx            # Client accessible accordion component
│   │   ├── PolicyPageShell.tsx         # Shared server layout shell for legal/policy pages
│   │   ├── ServiceIcon.tsx             # Server icon mapper backed by lucide-react
│   │   ├── SiteFooter.tsx              # Server 4-column clinic footer
│   │   └── SiteHeader.tsx              # Server primary navigation shell
│   ├── contact/
│   │   └── page.tsx                    # Booking form, inquiry mode toggle, clinic info & hours flag
│   ├── data/
│   │   ├── clinic.ts                   # Clinic details, pricing, testimonials, FAQs, site URL helper
│   │   ├── imageBlur.ts                # Precomputed 16px WebP base64 blurDataURL map
│   │   ├── navigation.ts               # Lightweight navigation items for client islands & sitemap
│   │   └── services.ts                 # Complete structured copy for all 6 physiotherapy services
│   ├── lib/
│   │   └── seo.ts                      # Schema.org JSON-LD builders (Physiotherapy, WebSite, Service, FAQ, Breadcrumb)
│   ├── privacy-policy/
│   │   └── page.tsx                    # PHIPA-aligned clinic privacy policy
│   ├── services/
│   │   ├── [slug]/
│   │   │   └── page.tsx                # Static SSG service detail pages (dynamicParams = false)
│   │   └── page.tsx                    # Alternating editorial services index
│   ├── terms/
│   │   └── page.tsx                    # Website & scheduling terms of service
│   ├── apple-icon.tsx                  # Static/Edge PNG Apple touch icon (180x180)
│   ├── error.tsx                       # App Router client error recovery boundary
│   ├── globals.css                     # Tailwind CSS v4 theme tokens, @layer base, .cv-auto, reduced motion
│   ├── icon.tsx                        # PNG favicon generator (32x32)
│   ├── layout.tsx                      # Root HTML, viewport, fonts, metadata, JSON-LD, shared Header/Footer
│   ├── not-found.tsx                   # Custom 404 page
│   ├── page.tsx                        # Homepage
│   ├── robots.ts                       # Static robots.txt generator (disallows /api/)
│   └── sitemap.ts                      # Static sitemap.xml generator across all 13 public routes
├── docs/
│   └── screenshots/                    # Captured desktop hero & full-page screenshots for README preview
├── public/
│   └── images/                         # 8 optimized JPEG clinic photographs
├── .env.example                        # Sample environment variables (optional site URL config)
├── .vercelignore                       # Excludes docs screenshots and workspace artifacts on Vercel deploy
├── eslint.config.mjs                   # ESLint 9 flat config extending eslint-config-next
├── metadata.json                       # App metadata manifest
├── next.config.mjs                     # AVIF/WebP image config, caching/security headers, Turbopack
├── package.json                        # Project dependencies, Node >=20 engine, and npm scripts
├── postcss.config.mjs                  # PostCSS config with @tailwindcss/postcss and autoprefixer
├── tsconfig.json                       # Strict TypeScript compiler & @/* path alias config
└── vercel.json                         # Vercel Next.js preset & Canada East (yul1) serverless region
```

---

## Installation and Local Development

### Prerequisites
- **Node.js** `20.x` or newer (verified locally on Node `20+`)
- **npm** (included with Node.js)

### 1. Clone the Repository
```bash
git clone https://github.com/<your-username>/peak-physio.git
cd peak-physio
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
No environment variables are required to run Peak Physio locally or on Vercel's `.vercel.app` domain—`getSiteUrl()` automatically resolves Vercel's `VERCEL_PROJECT_PRODUCTION_URL` (production) and `VERCEL_URL` (preview) environment variables, falling back to `http://localhost:3000` locally.

Leave `APP_URL` and `NEXT_PUBLIC_SITE_URL` unset when deploying to Vercel's default `.vercel.app` subdomain so canonical URLs, Open Graph metadata, `robots.txt`, and `sitemap.xml` point directly to your `.vercel.app` address.

```bash
cp .env.example .env.local
```

| Variable | Purpose | Required |
| :--- | :--- | :--- |
| `APP_URL` | Optional URL override; leave unset on Vercel `.vercel.app` deployments | Optional |
| `NEXT_PUBLIC_SITE_URL` | Fallback public base URL override if `APP_URL` is unset | Optional |
| `GEMINI_API_KEY` | Placeholder from template setup; unused by the active application | No |

### 4. Start the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Production Build & Quality Checks
```bash
# Lint codebase with ESLint
npm run lint

# Build production bundle (Next.js App Router + Turbopack + TypeScript verification)
npm run build

# Start local production server on port 3000
npm run start

# Clean Next.js build cache if needed
npm run clean
```

### 6. Deploying to Vercel (Default `.vercel.app` Domain)
Peak Physio is preconfigured for zero-config deployment on Vercel's `.vercel.app` domain without attaching a custom domain or configuring environment variables:
- `vercel.json` targets the `nextjs` framework preset and places serverless API execution in `yul1` (Montréal, Canada), while all static/SSG pages serve globally from the Vercel Edge Network.
- `.vercelignore` excludes documentation screenshots (`docs/`) and local artifacts from deployment uploads.
- `getSiteUrl()` automatically uses Vercel's `VERCEL_PROJECT_PRODUCTION_URL` (production `.vercel.app`) and `VERCEL_URL` (preview `.vercel.app`) system environment variables for canonical URLs, Open Graph tags, `sitemap.xml`, and `robots.txt`.
- `/api/appointments` emits `Cache-Control: no-store` on all responses so Vercel Edge never caches patient submissions.

Deploy directly via GitHub import in Vercel or the Vercel CLI:
```bash
npx vercel --prod
```

---

## Accessibility, Performance, and SEO

### Accessibility
- **Landmarks & Skip Navigation**: Includes a visible-on-focus `Skip to main content` link targeting `<main id="main-content">`, semantic `<header>`, `<nav aria-label="...">`, `<address>`, and `<footer>` elements.
- **Keyboard & Screen-Reader Controls**: Navigation dropdowns, mobile drawers, and FAQ accordions expose `aria-expanded` / `aria-controls` / `aria-labelledby`, support `Escape` dismissal, and return clean focus outlines (`focus-visible:ring-2`).
- **Accessible Form Feedback**: Form inputs link explicitly via `<label htmlFor>`, surface `role="alert"` validation errors that receive focus on submit failure, and announce successful requests inside an `aria-live="polite"` status container.
- **Motion Sensitivity**: Respects `@media (prefers-reduced-motion: reduce)` in `app/globals.css` by collapsing smooth scrolling and transition/animation durations.

### Performance
- **Next.js Image Delivery**: Configured in `next.config.mjs` to serve `image/avif` and `image/webp` variants with calibrated responsive `sizes`, `priority` + `fetchPriority="high"` on above-the-fold hero images, and precomputed 16px WebP `blurDataURL` placeholders on every `<Image>`.
- **Font & CSS Efficiency**: Google Fonts (`Fraunces` and `Plus Jakarta Sans`) load as self-hosted variable fonts with `display: 'swap'`, while below-the-fold sections apply `.cv-auto` (`content-visibility: auto; contain-intrinsic-size: 1px 640px`) where supported.
- **Static Prerendering & Caching**: All 13 public routes, `robots.txt`, and `sitemap.xml` compile statically at build time (`○` Static / `●` SSG). Static assets under `/images/*` emit `Cache-Control: public, max-age=31536000, immutable` headers.

### SEO
- **Complete Route Metadata**: Root layout and route-level `metadata` / `generateMetadata()` provide structured `<title>` templates, meta descriptions, `en_CA` Open Graph cards, Twitter summaries, and canonical URLs.
- **Schema.org Structured Data**: Injects JSON-LD graphs for `Physiotherapy`, `WebSite`, `BreadcrumbList`, `Service`, and `FAQPage` across matching routes.
- **Crawl Directives**: Static `app/robots.ts` allows public crawling while disallowing `/api/`, and `app/sitemap.ts` enumerates all homepage, service, about, contact, and policy URLs.

---

## Project Status and Current Limitations

Peak Physio is a complete frontend clinic website paired with a stateless request validation API, intended as a portfolio showcase and ready-to-extend foundation:

- **What Works End-to-End**: All 13 public pages, static service detail routing (`/services/[slug]`), strict `404` handling for unknown service slugs, interactive menus/accordions/clipboard helpers, and form validation against `POST /api/appointments` (returning `201` on valid appointment or general inquiries and `400` on invalid input).
- **Stateless Booking API (No Database Persistence)**: `POST /api/appointments` validates requests and generates a synchronous confirmation reference (`PK-XXXXXX`) without writing to a database, sending confirmation emails, or notifying reception staff.
- **No Auth, Payments, or Live Calendar Integration**: There is no patient login portal, payment processing, or real-time clinician availability feed.
- **Pending Clinic Details**: Practitioner profiles (`/about`) and clinic operating hours (`/contact`) display transparent placeholder notices (`missingInfoFlags` in `app/data/clinic.ts`) awaiting confirmed business information.

---

## Future Improvements

1. **Database Persistence & Intake Storage**: Persist submitted appointment requests and general inquiries to PostgreSQL (via Drizzle or Prisma) or Firestore instead of stateless responses.
2. **Email / Reception Notifications**: Connect a transactional email provider (such as Resend or Postmark) inside `/api/appointments` to send patient confirmation receipts and reception alerts.
3. **Clinician Profiles & Operating Hours**: Populate verified physiotherapist names, College of Physiotherapists of Ontario registration details, headshots, and confirmed weekly clinic hours.
4. **Live Scheduling Integration**: Embed or connect an external practice management calendar (e.g., Jane App or Cliniko) for real-time time-slot selection.
5. **Automated Test Suite**: Add Playwright end-to-end tests covering navigation flows, `/api/appointments` validation edge cases, and form confirmation states.

---

## Additional Information

- **Security Headers**: `next.config.mjs` disables `X-Powered-By` (`poweredByHeader: false`) and applies `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy: camera=(), microphone=(), geolocation=()` globally.
- **Browser & Device Support**: Tested and styled for modern evergreen browsers (Chrome, Firefox, Safari, Edge) across desktop (`1440px`), tablet, and mobile viewports.
- **Licensing**: No `LICENSE` file is currently included in the repository. All rights remain reserved unless an explicit open-source license is added.
