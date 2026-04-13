# Active Context: N'Koukouma — Boutique en ligne de savons naturels

## Current State

**Project Status**: ✅ Fully implemented — N'Koukouma e-commerce application

Full-stack Cameroonian soap e-commerce with customer storefront, WhatsApp ordering, and admin dashboard.

## Recently Completed

- [x] Base Next.js 16 setup with App Router, TypeScript, Tailwind CSS 4
- [x] Database: Drizzle ORM + SQLite via `@kilocode/app-builder-db`
  - Tables: `users`, `products`, `orders`, `settings`
- [x] JWT authentication (jose + bcryptjs) with cookie-based sessions
- [x] Auto-seeding: 3 products + admin user + default settings on first boot
- [x] Public pages: Home, Products, Cart, Order Confirmation
- [x] Auth pages: Login (`/connexion`), Register (`/inscription`)
- [x] Customer pages: My Orders (`/mes-commandes`)
- [x] Admin dashboard at `/admin` with:
  - Overview stats (orders, revenue, users)
  - Orders management with status update modal
  - Products CRUD (create, edit, toggle active)
  - Users list with search
  - Settings (WhatsApp number, shop name, delivery fee, address)
- [x] WhatsApp integration: pre-filled message sent to vendor on order
- [x] Cart context (localStorage-based, persisted)
- [x] Auth context (session from API)
- [x] Remote image support from assets.kiloapps.io

## Architecture

```
src/
  app/
    page.tsx                    # Homepage
    layout.tsx                  # Root layout with Navbar + Footer
    produits/page.tsx           # Products listing
    panier/page.tsx             # Cart + order form
    commande-confirmee/page.tsx # Post-order confirmation
    connexion/page.tsx          # Login
    inscription/page.tsx        # Register
    mes-commandes/page.tsx      # Customer order history
    admin/
      layout.tsx                # Admin sidebar layout
      page.tsx                  # Dashboard stats
      commandes/page.tsx        # Orders management
      produits/page.tsx         # Products CRUD
      utilisateurs/page.tsx     # Users list
      parametres/page.tsx       # Settings
    api/
      auth/login|logout|me|register/
      products/[id]/
      orders/[id]/
      admin/users|settings/
  db/
    schema.ts                   # Drizzle schema
    index.ts                    # DB client
    migrate.ts                  # Migration runner
  lib/
    auth.ts                     # JWT helpers
    constants.ts                # Product data, colors, labels
    seed.ts                     # Database seeder
  components/
    Navbar.tsx
    Footer.tsx
    ProductCard.tsx
  context/
    AuthContext.tsx
    CartContext.tsx
```

## Default Credentials

- Admin: `admin@nkoukouma.cm` / `admin123`

## Session History

| Date | Changes |
|------|---------|
| 2026-04-13 | Full N'Koukouma e-commerce application built from scratch |
