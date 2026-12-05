# Swift Journey — Travel Agency User Panel

Swift Journey is a modern **Travel Agency User Panel** built with **Angular 19** standalone architecture, providing a fast, responsive experience for browsing and booking tours, hotels, holiday packages, visa applications, support tickets, refunds, and an AI travel concierge.

## Tech Stack

- **Framework:** Angular 19.2 LTS (`@angular/build:application` esbuild builder)
- **Language:** TypeScript 5.8
- **Architecture:** Standalone Components, Lazy-Loaded Feature Routes, Functional Guards & Interceptors, Signal-Based Theme Service
- **Styling:** Unified CSS Design System (`--sj-*` tokens) with Light & Dark Mode + Bootstrap 5 Grid Utilities
- **Utilities:** `date-fns`, lazy-loaded `jspdf` & `html2canvas` for PDF invoices

## Project Structure

```text
src/
  styles.css                  # Global design tokens, buttons, cards, badges, native modal styles
  styles/visa-form.css        # Scoped visa application wizard styles
  environments/               # Production & development API configs
  app/
    app.config.ts             # Standalone bootstrap providers (Router, HttpClient, Interceptors)
    app.routes.ts             # Lazy-loaded feature routes + functional authGuard
    core/
      config/                 # Brand, static copy, constants, empty states
      guards/                 # Functional CanActivateFn (authGuard)
      interceptors/           # Functional HttpInterceptorFn (authInterceptor)
      models/                 # Domain interfaces
      services/               # API & state services (Theme, Auth, Tour, Hotel, Visa, etc.)
      utils/                  # Shared date and image utilities
    layout/
      header/                 # Responsive desktop sticky header, mobile drawer & bottom nav
      footer/                 # Brand footer with newsletter subscription
      scroll-to-top/          # Smooth scroll-to-top button
    shared/
      components/             # Skeleton loader, Trending Packages, Recent Activity
    features/
      home/                   # Hero, Trip/Hotel/Visa search console, Tours, Stays, Packages, Guides
      tours/                  # Tour listing, tour detail, interactive seat booking
      packages/               # Package details & booking calculator
      hotels/                 # Hotel details & seasonal room booking
      flights/                # Flight/trip search result cards
      visa/                   # Visa catalog, dashboard, step-by-step application form & details
      bookings/               # My bookings (native modal) & PDF invoice generator
      refund/                 # Refund tracking & details modal
      tickets/                # Support & complaint ticket list & drag-and-drop creation form
      blog/                   # Travel journal list & article detail
      guides/                 # Expert guides directory
      trending/               # Community favorite packages
      ai-chatbot/             # AI Travel Concierge chat interface
      auth/login/             # Sign-in page
      about/                  # About Swift Journey
      contact/                # Contact & support channels
```

## Development

```bash
npm install
npm start       # Dev server at http://localhost:4200
npm run build   # Production build to dist/travel-agency-frontend
```
