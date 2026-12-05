# Swift Journey — Travel Agency Frontend (`v2.0.0`)

**Swift Journey** is a modern, responsive **Travel Agency User Portal** built with **Angular 19.2 LTS** standalone architecture. It provides an end-to-end digital travel experience covering tour discovery, interactive coach seat booking, hotel search and stay reservations, all-inclusive holiday packages, guided online visa processing, an AI Travel Concierge, travel journalism, and a full authenticated traveler workspace (bookings, support tickets, refunds, and visa tracking).

> **100% Custom UI Architecture:** Built on a bespoke Light & Dark CSS design system (`--sj-*` tokens) with Material-style outlined form fields (`.sj-outlined-field`), WCAG-verified color contrast, Bootstrap 5.3 grid utilities, and zero legacy third-party template dependencies.

---

## Table of Contents

- [Architecture Highlights](#architecture-highlights)
- [Features Overview (Detailed Guide)](#features-overview-detailed-guide)
  - [1. Home & Unified Multi-Mode Search Console](#1-home--unified-multi-mode-search-console)
  - [2. Tours Discovery, Details & Coach Seat Booking](#2-tours-discovery-details--coach-seat-booking)
  - [3. Hotel Search, Property Details & Stay Booking](#3-hotel-search-property-details--stay-booking)
  - [4. Holiday Packages & Trending Escapes](#4-holiday-packages--trending-escapes)
  - [5. Guided Online Visa Processing Suite](#5-guided-online-visa-processing-suite)
  - [6. Authenticated Traveler Dashboard (Bookings, Tickets & Refunds)](#6-authenticated-traveler-dashboard-bookings-tickets--refunds)
  - [7. AI Travel Concierge](#7-ai-travel-concierge)
  - [8. Travel Journal (Blog)](#8-travel-journal-blog)
  - [9. Expert Guides, About & Contact Desk](#9-expert-guides-about--contact-desk)
  - [10. Authentication & Session Security](#10-authentication--session-security)
  - [11. Design System, Theming & Responsive Navigation](#11-design-system-theming--responsive-navigation)
- [Tech Stack & Versions](#tech-stack--versions)
- [Packages & Dependencies](#packages--dependencies)
- [Project Folder Architecture](#project-folder-architecture)
- [TypeScript Path Aliases](#typescript-path-aliases)
- [Core Services & Utilities](#core-services--utilities)
- [Application Routing & Access Control](#application-routing--access-control)
- [Design System & Form Field Conventions](#design-system--form-field-conventions)
- [Environment Configuration](#environment-configuration)
- [Getting Started & NPM Scripts](#getting-started--npm-scripts)
- [Build Configuration, Budgets & Deployment](#build-configuration-budgets--deployment)

---

## Architecture Highlights

- **Angular 19.2 Standalone Architecture:** Zero `NgModule` boilerplate; bootstrapped via `bootstrapApplication` and `appConfig`.
- **Route-Level Code Splitting:** Every feature page is lazy-loaded via `loadComponent()` in `src/app/app.routes.ts` for fast initial paint.
- **Modern Functional APIs:** Uses functional route guards (`CanActivateFn`), functional HTTP interceptors (`HttpInterceptorFn`), and Angular Signals (`signal()`) for reactive theme management.
- **Fast Modern Build Pipeline:** Powered by `@angular/build:application` (esbuild + Vite dev server) with strict TypeScript (`strict: true`, `strictTemplates: true`).
- **Consistent UI & Form Language:** Global Material-style outlined form fields (`.sj-outlined-field`), accessible Angular-native modal system (`.sj-modal-*`), shimmer skeletons, and unified empty/error states.
- **Full Light & Dark Mode Support:** Pre-paint `<script>` in `index.html` eliminates Flash of Unstyled Content (FOUC), synchronized with `ThemeService` and `localStorage`.

---

## Features Overview (Detailed Guide)

### 1. Home & Unified Multi-Mode Search Console

**Route:** `/` (`HomeComponent`)

- **Hero Media Showcase:** Full-width looping ambient hero video (`src/assets/videos/hero.mp4`) with editorial headlines and quick entry into core travel verticals.
- **Unified 3-Tab Search Dock:** Built with Material outlined fields across three modes:
  - **Trips Search:** Filter departures by origin, destination, and travel date, rendering structured results via `FlightSearchResultComponent`.
  - **Hotel Search:** Dedicated 4-field hotel finder (`Hotel Name`, `City`, `Country`, `Max Occupancy`) supporting both partial and full criteria matching, **Popular Cities** quick-filter chips, and a focused Hotel Search results view with `Edit Search` and `Show All Hotels` controls.
  - **Visa Quick Launch:** Jump directly into destination visa requirements and checklists.
- **Focused Search Mode:** Whenever a Trip or Hotel search is active, non-search marketing sections (including **Signature Escapes**, showcases, and editorial sections) are automatically hidden so travelers see clean, distraction-free search results immediately.
- **Curated Discovery Sections (Default Home View):**
  - **Signature Escapes Bento Grid:** Highlighted curated regions and featured routes.
  - **Live Catalog Sections:** Dynamic cards for featured Tours, Hotels, Holiday Packages, and Certified Tour Guides.
  - **Visa Services Spotlight & AI Concierge Banner:** Direct CTAs to visa processing and the AI assistant.
  - **Live Recent Activity (`RecentActivityComponent`) & Traveler Testimonials:** Real-time social proof and customer stories.

---

### 2. Tours Discovery, Details & Coach Seat Booking

**Routes:** `/tours` · `/tour/:id` · `/book-tour/:id`

- **Tours Discovery Page (`/tours` — `TourPageComponent`):**
  - Editorial discovery hero banner paired with a floating Material-style search dock.
  - One-click **Popular Destination chips**, multi-criteria sorting, and a **Grid / List view toggle**.
  - Service guarantees strip highlighting transparent pricing, curated schedules, and instant booking.
- **Tour Details (`/tour/:id` — `TourComponent`):**
  - Full-bleed destination hero image and a 4-metric quick-stat bar.
  - Detailed route overview, itinerary highlights, and related holiday packages.
  - Sticky booking summary sidebar linking straight to seat reservation.
- **Interactive Coach Seat Reservation (`/book-tour/:id` — `BookTourComponent`):**
  - Visual **2 + Aisle + 2 coach seat map** distinguishing available, selected, and already-booked seats in real time.
  - Dynamic multi-seat selection with instant fare calculation and seat summary tags.
  - Passenger information capture and payment method selection (**bKash**, **Nagad**, **Card**) to confirm seat booking.

---

### 3. Hotel Search, Property Details & Stay Booking

**Route:** `/hotel/:id` (`HotelDetailsComponent`)

- **Property Showcase:** High-impact property hero with location details, ratings, official website link helper, and quick-info strip.
- **Interactive Room Selection:** Selectable room category cards featuring active-state highlighting, occupancy limits, amenities, and seasonal/nightly pricing.
- **Sticky Stay Reservation Calculator:** Automatically computes stay duration, room subtotal, and total payable amount with Material outlined guest/date inputs for streamlined checkout.

---

### 4. Holiday Packages & Trending Escapes

**Routes:** `/package/details/:id` · `/trending`

- **Package Details (`/package/details/:id` — `PackageDetailsComponent`):**
  - Full holiday package overview with an **Inclusion Strip** (Bus / Meal / Hotel indicators).
  - Side-by-side **Included vs. Excluded** breakdown cards and a visual coach schedule timeline.
  - Sticky **Adult / Child traveler stepper** that automatically applies child discounts, calculates live totals, and submits package reservations.
- **Trending Packages (`/trending` — `TrendingPageComponent` & `TrendingPackagesComponent`):**
  - Dedicated showcase of the platform's most popular and community-favorite multi-day holiday packages.

---

### 5. Guided Online Visa Processing Suite

**Routes:** `/visa` · `/visa/country/:countryId` · `/visa/country/:countryId/type/:visaTypeId` · `/visa/my-applications` · `/visa/apply` · `/visa/application/:id`

- **Public Visa Catalog (`/visa` — `VisaCatalogComponent`):**
  - Destination country finder with searchable country tiles, visa category options (Tourist, Business, Medical, etc.), processing timelines, fees, and mandatory document checklists.
  - Supports deep links by country and visa type (`/visa/country/:countryId/type/:visaTypeId`) and launches the application workflow directly inside a modal or full page.
- **4-Step Visa Application Wizard (`/visa/apply` — `VisaApplicationFormComponent`):**
  - Structured multi-step Material outlined form that works both as a standalone route and embedded inside the Visa Catalog modal:
    1. **Visa Option Selection** (country, visa type, travel dates)
    2. **Traveler & Passport Information** (personal & passport validation fields)
    3. **Document Uploads** (required supporting file uploads with checklist tracking)
    4. **Review, Submit & Payment**
- **My Visa Applications Dashboard (`/visa/my-applications`, `/visa-applications` — `VisaDashboardComponent`):**
  - Auth-protected KPI overview bar, stage filter tabs, Material outlined search, and application cards displaying clear **PAID / UNPAID** payment badges and current review stage.
- **Visa Application Details (`/visa/application/:id`, `/visa/:id`, `/visa-applications/:id` — `VisaApplicationDetailsComponent`):**
  - Visual **4-stage milestone stepper** tracking application progress from submission to decision.
  - Structured summary panels for applicant profile, payment status sign, assigned officer remarks, uploaded documents viewer, and a chronological status audit timeline.

---

### 6. Authenticated Traveler Dashboard (Bookings, Tickets & Refunds)

All routes below are protected by `authGuard` and styled with clear status indicators, KPI strips, and accessible native modals.

- **My Bookings (`/my-bookings` — `MybookingsComponent`):**
  - Boarding-pass style reservation cards displaying trip/stay metadata, reference codes, fare totals, prominent **PAID / UNPAID** verification seals, and direct **Invoice** links.
  - Top KPI summary strip, status & payment filter pills, and Material outlined search.
  - Full reservation details modal featuring a **View Invoice** shortcut and a **2-step safe cancellation flow** to prevent accidental cancellations.
- **Booking Invoice & PDF Export (`/book-invoice/:id` — `BookingInvoiceComponent`):**
  - Official printable voucher layout with brand header, invoice reference (`INV-<id>`), booking reference (`BK-#<id>`), **PAID / UNPAID** verification seal, billed-to & payment method breakdown, itemized reservation table (including seat chips when paid or unpaid notice), and BDT totals summary.
  - Supports **Print Voucher** (`@media print` clean A4 layout) and lazy-loaded **A4 PDF Download** powered by `html2canvas` + `jspdf` (unlocked when payment status is `PAID`).
- **Support & Complaint Tickets (`/tickets` — `CustomerTicketListComponent`):**
  - Service-desk case-file cards featuring unmistakable status signs: **`CLOSED · RESOLVED`**, **`CLOSED · DECLINED`**, **`CLOSED`**, **`PROCESSING`**, **`PENDING`**, and **`DECLINED`**.
  - Inline **3-stage progress bar**, highlighted support officer remarks callout, clickable attachment preview chips, and a detailed progress modal.
- **Create Support Ticket (`/add/tickets` — `AddTicketsComponent`):**
  - One-click quick subject suggestion chips, Material outlined description fields, and a drag-and-drop **image / PDF attachment uploader** with file preview and validation.
- **My Refunds (`/refund` — `RefundComponent`):**
  - Refund tracking dashboard with KPI summary cards (**Requests**, **Original Fares**, **Total Refunded**).
  - Dedicated **`REFUNDED`** verification seals, visual **fare-recovery progress bars** comparing original vs. refunded amount, search filter, and a full refund breakdown modal.

---

### 7. AI Travel Concierge

**Routes:** `/aichotbot` · `/ai-chat` (redirects to `/aichotbot`) (`AichotbotComponent`)

- **Dedicated Full-Screen Workspace:** Automatically hides the global site header and footer (`isChatbotRoute` in `AppComponent`) to provide an uncluttered conversational workspace with its own top utility bar and inline theme switcher.
- **MCP AI Backend Integration (`ChatService`):** Connects to `environment.mcpServerUrl/chat` with Bearer token authentication and conversation history support.
- **Rich Conversational UX:** Starter prompt cards for instant travel planning, HTML-rendered structured assistant replies (`html.full`), one-click copy-to-clipboard, and an **abort / stop request** control to cancel in-flight queries.

---

### 8. Travel Journal (Blog)

**Routes:** `/blogs` · `/blog/:id`

- **Travel Journal Index (`/blogs` — `BlogListComponent`):** Paginated editorial listing of destination guides, travel tips, and agency updates.
- **Article Detail View (`/blog/:id` — `BlogDetailComponent`):** Editorial hero header, calculated read-time badge, deep-styled rich HTML renderer (`::ng-deep` typography and layout styling for backend `.blog-*` HTML classes), plus social share and copy-link actions.

---

### 9. Expert Guides, About & Contact Desk

**Routes:** `/our-guides` · `/about` · `/contact`

- **Our Expert Guides (`/our-guides` — `OurGuidesComponent`):** Directory of certified local tour guides showcasing specialties, star ratings, and contact details.
- **About Swift Journey (`/about` — `AboutComponent`):** Brand story, travel impact metrics, core service pillars, and travel specialists showcase.
- **Contact & Custom Quote Desk (`/contact` — `ContactComponent`):**
  - Interactive callback / custom quote form with topic selector chips, Material outlined fields, and instant confirmation reference ID generation.
  - Click-to-copy direct contact channels, Dhaka Travel Lounge address & hours, and an interactive FAQ accordion.

---

### 10. Authentication & Session Security

**Route:** `/login` (`LoginComponent`) · **Guard:** `authGuard` · **Interceptor:** `authInterceptor`

- **Split-Screen Sign-In:** Clean authentication view with Material outlined inputs, password visibility toggle, inline validation feedback, and friendly API error messaging.
- **Seamless `returnUrl` Redirect:** Accessing any protected route while signed out redirects to `/login?returnUrl=<requested-path>` and returns the user automatically after login.
- **Automatic Bearer Token Injection:** `authInterceptor` attaches `Authorization: Bearer <token>` to outgoing API requests targeting `environment.apiBaseUrl`.
- **Automatic 401 Session Cleanup:** Any `401 Unauthorized` or `unauthenticated` backend response clears stored auth keys (`access_token`, `accessToken`, `token`, `auth_token`, `user`, `isLoggedIn`), resets reactive state in `AppdataService`, and safely redirects to `/`.

---

### 11. Design System, Theming & Responsive Navigation

- **Light & Dark Theme (`ThemeService`):** Signal-based reactive theme switcher synced with `data-theme="light" | "dark"` on `<html>` and persisted in `localStorage`. An inline script in `src/index.html` applies the saved theme before first paint.
- **Adaptive Multi-Device Navigation (`HeaderComponent`):**
  - **Desktop (`>= 992px`):** Sticky translucent glass navigation bar with brand identity, main navigation links, AI Concierge pill CTA, theme toggle, and authenticated account dropdown menu.
  - **Tablet & Mobile (`< 992px`):** Compact top header bar, full slide-out navigation drawer, and a mobile bottom navigation bar with a floating center action button (FAB).
- **Large-Screen Scaling:** Custom responsive `.container` breakpoints scale smoothly from mobile (`390px`) through ultrawide displays (`1920px+`, max container `1600px`).

---

## Tech Stack & Versions

| Category | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Framework** | Angular (`@angular/core`, etc.) | `^19.2.25` (LTS) | Standalone SPA framework, router, HTTP client, animations, forms |
| **Build & CLI** | `@angular/build` & `@angular/cli` | `^19.2.27` | Modern esbuild + Vite application builder & dev server |
| **Language** | TypeScript | `~5.8.2` | Strictly typed ES2022 codebase (`strictTemplates: true`) |
| **Reactivity** | RxJS + Angular Signals | `~7.8.2` | Async HTTP streams, state subjects, reactive UI theme signal |
| **Change Detection** | Zone.js | `~0.15.0` | Angular event-coalesced zone change detection |
| **CSS & Grid** | Bootstrap | `^5.3.9` | Responsive layout grid & utility classes harmonized with `--sj-*` tokens |
| **Iconography** | Font Awesome Free | `^6.7.2` | Crisp vector UI icons across navigation, cards, badges & forms |
| **Typography** | Google Fonts | Webfont | `Plus Jakarta Sans` (display), `Inter` (body), `Fraunces` (editorial serif) |
| **Date Formatting** | `date-fns` | `^4.1.0` | Lightweight date parsing and formatting helpers |
| **Unit Testing** | Jasmine & Karma | `~5.6.0` / `~6.4.4` | Spec runner, Chrome launcher, and code coverage reports |
| **Runtime (Recommended)** | Node.js / npm | `>= 20.19` (`22 LTS`) | Supported runtime for Angular 19 toolchain |

---

## Packages & Dependencies

### Production `dependencies` (`package.json`)

| Package | Version | Role in Project |
| :--- | :--- | :--- |
| `@angular/animations` | `^19.2.25` | Async browser animations provider (`provideAnimationsAsync`) |
| `@angular/common` | `^19.2.25` | Core Angular directives, pipes, and HTTP client primitives |
| `@angular/compiler` | `^19.2.25` | Angular template compiler |
| `@angular/core` | `^19.2.25` | Standalone components, Signals, DI, lifecycle hooks |
| `@angular/forms` | `^19.2.25` | Template-driven (`FormsModule`) and Reactive (`ReactiveFormsModule`) forms |
| `@angular/platform-browser` | `^19.2.25` | Browser DOM rendering, `DomSanitizer`, title management |
| `@angular/platform-browser-dynamic` | `^19.2.25` | Angular browser platform utilities |
| `@angular/router` | `^19.2.25` | Lazy-loaded routing, functional guards, scroll restoration |
| `@fortawesome/fontawesome-free` | `^6.7.2` | Icon font stylesheet bundled via `angular.json` |
| `bootstrap` | `^5.3.9` | Core CSS grid/utility stylesheet bundled via `angular.json` |
| `date-fns` | `^4.1.0` | Date manipulation and formatting utilities (`date.util.ts`) |
| `html2canvas` | `^1.4.1` | Lazy-loaded DOM-to-canvas renderer for booking invoice PDF export |
| `jspdf` | `^4.0.0` | Lazy-loaded client-side A4 PDF generator for downloadable booking invoices |
| `rxjs` | `~7.8.2` | Observables, operators, and `BehaviorSubject` reactive state |
| `tslib` | `^2.8.1` | TypeScript runtime helper library |
| `zone.js` | `~0.15.0` | Angular execution context polyfill |

### Development `devDependencies` (`package.json`)

| Package | Version | Role in Project |
| :--- | :--- | :--- |
| `@angular/build` | `^19.2.27` | `@angular/build:application`, `dev-server`, `karma`, and `extract-i18n` builders |
| `@angular/cli` | `^19.2.27` | `ng` command-line tooling |
| `@angular/compiler-cli` | `^19.2.25` | Ahead-of-Time (AOT) TypeScript + Angular template compiler |
| `@types/jasmine` | `~5.1.0` | TypeScript definitions for Jasmine unit tests |
| `jasmine-core` | `~5.6.0` | BDD unit testing framework |
| `karma` | `~6.4.4` | Browser-based test runner |
| `karma-chrome-launcher` | `~3.2.0` | Launches Chrome / Headless Chrome for Karma |
| `karma-coverage` | `~2.2.1` | Generates test coverage reports |
| `karma-jasmine` | `~5.1.0` | Karma adapter for Jasmine |
| `karma-jasmine-html-reporter` | `~2.1.0` | Interactive browser test result reporter |
| `typescript` | `~5.8.2` | TypeScript compiler (`ES2022`, `moduleResolution: bundler`) |

---

## Project Folder Architecture

The codebase follows a clean **Core / Layout / Shared / Features** domain-driven standalone architecture:

```text
travel-agency-frontend-angular/
├── angular.json                        # Angular 19 builder, styles, budgets & env fileReplacements
├── package.json                        # Package manifest (v2.0.0), scripts & dependencies
├── tsconfig.json                       # Strict TS 5.8 compiler config & path aliases
├── tsconfig.app.json                   # Application TypeScript compilation scope
├── tsconfig.spec.json                  # Unit test TypeScript compilation scope
├── htaccess                            # Apache mod_rewrite SPA fallback rules
├── README.md                           # Project documentation
└── src/
    ├── index.html                      # Entry HTML, Google Fonts & pre-paint Dark Mode boot script
    ├── main.ts                         # Standalone bootstrapApplication entry point
    ├── styles.css                      # Swift Journey design tokens (--sj-*), .sj-outlined-field, modals & dark theme
    ├── favicon.ico
    ├── environments/
    │   ├── environment.ts              # Production API, Storage & MCP server URLs
    │   └── environment.development.ts  # Development environment configuration
    ├── assets/
    │   ├── images/                     # Brand banners, destination cards, team & testimonial imagery
    │   └── videos/
    │       └── hero.mp4                # Homepage ambient hero video
    └── app/
        ├── app.component.{ts,html,css,spec.ts}  # Root shell (Header, RouterOutlet, Footer, ScrollToTop)
        ├── app.config.ts               # Root providers (Router, HttpClient + authInterceptor, Animations)
        ├── app.routes.ts               # Lazy-loaded feature route definitions + authGuard
        │
        ├── core/                       # Singleton app-wide infrastructure (services, guards, interceptors, models)
        │   ├── config/
        │   │   ├── app-content.config.ts   # Centralized brand copy, testimonials, FAQs & feature content
        │   │   ├── constants.ts            # Application constants
        │   │   └── text-constants.ts       # Reusable UI labels & empty-state strings
        │   ├── guards/
        │   │   └── auth.guard.ts           # Functional CanActivateFn protecting authenticated routes
        │   ├── interceptors/
        │   │   └── auth.interceptor.ts     # Functional HttpInterceptorFn (Bearer token & 401 auto-logout)
        │   ├── models/
        │   │   └── visa.models.ts          # Strongly typed Visa domain interfaces
        │   ├── services/                   # 14 root-injected API & state services (see table below)
        │   └── utils/
        │       ├── date.util.ts            # Shared date formatting helpers (date-fns)
        │       └── default-image.util.ts   # Image URL builder & graceful fallback handler
        │
        ├── layout/                     # Persistent global chrome components
        │   ├── header/                 # Sticky desktop navbar, user menu, mobile drawer & bottom nav
        │   ├── footer/                 # Brand footer, quick links & Material dark newsletter form
        │   └── scroll-to-top/          # Floating smooth scroll-to-top button
        │
        ├── shared/                     # Reusable UI building blocks shared across features
        │   └── components/
        │       ├── recent-activity/    # Live booking activity ticker/feed
        │       ├── skeleton/           # Animated shimmer loading placeholders
        │       └── trending-packages/  # Reusable trending holiday package grid
        │
        └── features/                   # Self-contained, lazy-loaded business domains
            ├── about/                  # Brand story, stats, pillars & team showcase
            ├── ai-chatbot/             # Full-screen AI Travel Concierge chat workspace
            ├── auth/
            │   └── login/              # Split-screen authentication page
            ├── blog/
            │   ├── blog-list/          # Travel Journal paginated index
            │   └── blog-detail/        # Rich HTML editorial article viewer
            ├── bookings/
            │   ├── my-bookings/        # Boarding-pass bookings list, Paid/Unpaid signs & cancellation modal
            │   └── booking-invoice/    # Printable booking invoice voucher & lazy-loaded A4 PDF export
            ├── contact/                # Callback/quote form, direct channels & interactive FAQ
            ├── flights/
            │   └── flight-search-result/   # Trip/flight search result cards & policy details
            ├── guides/
            │   └── our-guides/         # Certified local tour guides directory
            ├── home/                   # Landing page, Hero video, Trips/Hotels/Visa search console
            ├── hotels/
            │   └── hotel-details/      # Property showcase, room selector & stay booking calculator
            ├── packages/
            │   └── package-details/    # All-inclusive package details & Adult/Child booking stepper
            ├── refund/                 # Refund dashboard, recovery progress bar & details modal
            ├── tickets/
            │   ├── add-tickets/        # Support ticket creation with drag-and-drop attachments
            │   └── customer-ticket-list/   # Case-file ticket cards, Closed/Status signs & progress modal
            ├── tours/
            │   ├── tour-page/          # Tour discovery, destination chips, sort & Grid/List toggle
            │   ├── tour-detail/        # Destination tour detail page & itinerary
            │   └── book-tour/          # Interactive 2+aisle+2 coach seat map & checkout
            ├── trending/               # Trending packages page
            └── visa/
                ├── visa-catalog/               # Public destination finder & visa checklist
                ├── visa-application-form/      # 4-step guided visa application wizard
                ├── visa-dashboard/             # Authenticated visa applications KPI & status tracker
                └── visa-application-details/   # 4-stage milestone stepper, docs & status audit log
```

---

## TypeScript Path Aliases

Configured in `tsconfig.json` to keep imports clean, refactor-safe, and free of deep relative paths (`../../../`):

| Alias | Resolves To | Typical Usage |
| :--- | :--- | :--- |
| `@core/*` | `src/app/core/*` | Services, guards, interceptors, config, models, utils |
| `@shared/*` | `src/app/shared/*` | Reusable UI components (`SkeletonComponent`, `TrendingPackagesComponent`, etc.) |
| `@layout/*` | `src/app/layout/*` | `HeaderComponent`, `FooterComponent`, `ScrollToTopComponent` |
| `@features/*` | `src/app/features/*` | Lazy-loaded feature page components |
| `@env/*` | `src/environments/*` | Environment config (`@env/environment`) |

---

## Core Services & Utilities

Located in `src/app/core/services/` and `src/app/core/utils/`:

| Service / Utility | Responsibility |
| :--- | :--- |
| `ThemeService` | Signal-based (`signal<AppTheme>`) Light/Dark mode controller synced with `data-theme` and `localStorage` |
| `AuthService` | User login, session storage management, and logout flows |
| `AppdataService` | Shared reactive auth/user state (`userInfo`, `loginStatus`) consumed across layout and interceptor |
| `TourService` | Fetches tours catalog, tour details, seat availability, and submits coach seat bookings |
| `HotelService` | Fetches hotel listings, handles hotel search filtering, property details, and room reservations |
| `PackageService` | Loads holiday packages, trending packages, package details, and submits package bookings |
| `BookingService` | Loads authenticated user bookings, booking invoices (`/invoice`), and triggers reservation cancellations |
| `VisaService` | Powers visa countries/types catalog, document checklists, 4-step submission, user applications, and audit history |
| `TicketService` | Lists customer support tickets, ticket progress details, and submits new tickets with `FormData` file attachments |
| `RefundService` | Retrieves customer refund records, refunded amounts, and detailed breakdown data |
| `ChatService` | Communicates with the AI MCP Server (`environment.mcpServerUrl/chat`) with Bearer authorization and chat history |
| `BlogService` | Retrieves Travel Journal blog posts and full HTML article payloads |
| `GuideService` | Loads certified local tour guides directory data |
| `InfluenceService` | Powers recent activity and community engagement feeds |
| `date.util.ts` | Centralized date formatting helpers built with `date-fns` |
| `default-image.util.ts` | Resolves backend storage image paths (`environment.imageBaseUrl`) with safe local fallback imagery |

---

## Application Routing & Access Control

Defined in `src/app/app.routes.ts` with `withInMemoryScrolling({ scrollPositionRestoration: 'top', anchorScrolling: 'enabled' })`:

| Route Path | Page Title | Feature Component | Access |
| :--- | :--- | :--- | :--- |
| `/` | Swift Journey — Explore Trips, Hotels, Packages & Visa | `HomeComponent` | Public |
| `/login` | Sign In — Swift Journey | `LoginComponent` | Public |
| `/tours` | Explore Tours — Swift Journey | `TourPageComponent` | Public |
| `/tour/:id` | Tour Details — Swift Journey | `TourComponent` | Public |
| `/book-tour/:id` | Book Tour — Swift Journey | `BookTourComponent` | Public |
| `/hotel/:id` | Hotel Details — Swift Journey | `HotelDetailsComponent` | Public |
| `/package/details/:id` | Package Details — Swift Journey | `PackageDetailsComponent` | Public |
| `/visa` | Visa Services — Swift Journey | `VisaCatalogComponent` | Public |
| `/visa/country/:countryId` | Visa Services — Swift Journey | `VisaCatalogComponent` | Public |
| `/visa/country/:countryId/type/:visaTypeId` | Visa Services — Swift Journey | `VisaCatalogComponent` | Public |
| `/our-guides` | Our Expert Guides — Swift Journey | `OurGuidesComponent` | Public |
| `/blogs` | Travel Journal — Swift Journey | `BlogListComponent` | Public |
| `/blog/:id` | Travel Story — Swift Journey | `BlogDetailComponent` | Public |
| `/trending` | Trending Packages — Swift Journey | `TrendingPageComponent` | Public |
| `/about` | About Us — Swift Journey | `AboutComponent` | Public |
| `/contact` | Contact Us — Swift Journey | `ContactComponent` | Public |
| `/aichotbot` | AI Travel Concierge — Swift Journey | `AichotbotComponent` | Public *(Chat API requires Bearer token)* |
| `/ai-chat` | *(Redirects to `/aichotbot`)* | Redirect | Public |
| `/my-bookings` | My Bookings — Swift Journey | `MybookingsComponent` | **Protected (`authGuard`)** |
| `/book-invoice/:id` | Booking Invoice — Swift Journey | `BookingInvoiceComponent` | **Protected (`authGuard`)** |
| `/refund` | My Refunds — Swift Journey | `RefundComponent` | **Protected (`authGuard`)** |
| `/tickets` | Support & Tickets — Swift Journey | `CustomerTicketListComponent` | **Protected (`authGuard`)** |
| `/add/tickets` | New Support Ticket — Swift Journey | `AddTicketsComponent` | **Protected (`authGuard`)** |
| `/visa/my-applications` · `/visa-applications` | My Visa Applications — Swift Journey | `VisaDashboardComponent` | **Protected (`authGuard`)** |
| `/visa/apply` | Apply for Visa — Swift Journey | `VisaApplicationFormComponent` | **Protected (`authGuard`)** |
| `/visa/application/:id` · `/visa/:id` · `/visa-applications/:id` | Visa Application Details — Swift Journey | `VisaApplicationDetailsComponent` | **Protected (`authGuard`)** |
| `**` | *(Fallback wildcard)* | Redirects to `/` | Public |

---

## Design System & Form Field Conventions

Global styling lives in `src/styles.css` and harmonizes Bootstrap 5.3 tokens (`--bs-*`) directly with Swift Journey semantic CSS variables (`--sj-*`):

- **Color Palette (WCAG AA/AAA Contrast Verified):**
  - **Light Mode (`:root`):** Teal primary (`#0f766e`), sky secondary (`#0369a1`), slate ink (`#0f172a`), cool canvas (`#f4f7fb`), pure white surfaces (`#ffffff`).
  - **Dark Mode (`[data-theme='dark']`):** Luminous teal (`#2dd4bf`), deep navy canvas (`#080e1a`), elevated cards (`#111a2d` / `#18253d`), crisp slate-white text (`#f8fafc`).
- **Material-Style Outlined Form Fields (`.sj-outlined-field`):**
  Used uniformly across search consoles, login, booking, visa wizard, ticket submission, contact, and footer newsletter forms:

  ```html
  <div class="sj-outlined-field has-icon">
    <label for="destination">Destination</label>
    <i class="fas fa-map-marker-alt sj-field-icon"></i>
    <input id="destination" type="text" placeholder="Where to?" />
  </div>
  ```

  Supported modifiers: `.has-icon`, `.has-trailing`, `.is-invalid`, `.sj-outlined-field-dark` (dark backgrounds such as footer), and `.sj-outlined-field-alt` (inputs placed on `--sj-surface-alt` panels).

- **Reusable Global UI Primitives (`src/styles.css`):**
  - Buttons: `.sj-btn`, `.sj-btn-primary`, `.sj-btn-secondary`, `.sj-btn-danger`
  - Surfaces & States: `.sj-card`, `.sj-card-interactive`, `.sj-empty-state`
  - Status Pills: `.sj-badge`, `.sj-badge-success`, `.sj-badge-warning`, `.sj-badge-danger`, `.sj-badge-info`, `.sj-badge-purple`, `.sj-badge-neutral`
  - Native Accessible Modals: `.sj-modal-backdrop`, `.sj-modal-panel`, `.sj-modal-header`, `.sj-modal-body`, `.sj-modal-footer`

- **Responsive Container Breakpoints:**

  | Viewport Width | `.container` Max Width | Horizontal Padding |
  | :--- | :--- | :--- |
  | `< 768px` (Mobile) | `100%` | `16px` |
  | `>= 768px` (Tablet) | `740px` | `20px` |
  | `>= 992px` (Small Desktop) | `960px` | `24px` |
  | `>= 1200px` (Laptop) | `1180px` | `24px` |
  | `>= 1400px` (Desktop) | `1340px` | `28px` |
  | `>= 1680px` (Large Desktop) | `1480px` | `32px` |
  | `>= 1920px` (Full HD / Ultrawide) | `1600px` | `36px` |

---

## Environment Configuration

Environment files live in `src/environments/` and are swapped automatically during development builds via `fileReplacements` in `angular.json`.

| Property | Purpose |
| :--- | :--- |
| `production` | Boolean flag (`true` in `environment.ts`, `false` in `environment.development.ts`) |
| `apiBaseUrl` | Base REST API endpoint for tours, hotels, packages, bookings, visa, tickets, refunds, blogs, guides, and auth |
| `imageBaseUrl` | Base URL for backend-hosted media and storage assets |
| `mcpServerUrl` | Endpoint powering the AI Travel Concierge (`POST /chat`) |

Example (`src/environments/environment.development.ts`):

```ts
export const environment = {
  production: false,
  apiBaseUrl: 'https://travelbooking.infinitycodehubltd.com/public/api',
  imageBaseUrl: 'https://travelbooking.infinitycodehubltd.com/public/storage/',
  mcpServerUrl: 'https://travel-mcp.infinitycodehubltd.com/public/api',
};
```

> To point local development at a local Laravel/API backend, update `apiBaseUrl` and `imageBaseUrl` inside `src/environments/environment.development.ts` (e.g., `http://127.0.0.1:8000/api` and `http://127.0.0.1:8000/storage/`).

---

## Getting Started & NPM Scripts

### Prerequisites

- **Node.js:** `v20.19+` or `v22 LTS` (recommended for Angular 19)
- **npm:** `v10+`

### Installation & Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (default: http://localhost:4200)
npm start
```

### Available Scripts

| Command | Underlying Command | Description |
| :--- | :--- | :--- |
| `npm start` | `ng serve` | Launches Vite-backed Angular dev server with live reload (`development` config) |
| `npm run build` | `ng build` | Creates an optimized production bundle in `dist/travel-agency-frontend/` |
| `npm run watch` | `ng build --watch --configuration development` | Continuously rebuilds in development mode with source maps |
| `npm test` | `ng test` | Runs Jasmine unit test suites via Karma |
| `npm run ng -- <cmd>` | `ng <cmd>` | Runs any Angular CLI command directly |

---

## Build Configuration, Budgets & Deployment

- **Output Directory:** `dist/travel-agency-frontend/` (browser bundle emitted under `dist/travel-agency-frontend/browser/` by `@angular/build:application`).
- **Production Optimizations (`angular.json`):**
  - Script & stylesheet minification + critical CSS inlining (`fonts: false`, `outputHashing: "all"`).
  - **Bundle Budgets:**
    - Initial bundle: `2 MB` warning / `4 MB` error
    - Per-component styles: `20 KB` warning / `32 KB` error
- **Apache SPA Deployment (`htaccess`):**
  Because the app uses Angular HTML5 path-based routing (`PathLocationStrategy`), deploy the included `htaccess` file as `.htaccess` inside your Apache web root so direct page reloads on nested routes (e.g., `/tour/12`, `/visa/my-applications`, `/blog/5`) fall back cleanly to `index.html`.
