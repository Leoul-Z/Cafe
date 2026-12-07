# Grace Cafe

## What It Is
Digital cafe menu, location guide, and lightweight menu-management site for **Grace Cafe** in Addis Ababa, Ethiopia.

## Platform
`web` (React 19 + TypeScript + Vite + Tailwind CSS + Motion)

## Users
- **Cafe & QR-table visitors (mobile & desktop):** Scan a QR code at a table or browse from home to check today's drinks, cakes, prices (in ETB), and opening hours (in Ethiopian Local Time, LT).
- **Cafe staff / owner (`/admin`):** Manage menu items, categories, and cafe hours/location stored in `SiteDataContext` (`localStorage`-backed).

## Routes & Capabilities
- `/` ([HomePage.tsx](src/pages/HomePage.tsx)): Full-bleed hero, marquee highlights, searchable & filterable menu, interactive tasting card stack (`CafeShowcase`), and footer.
- `/menu` ([MenuPage.tsx](src/pages/MenuPage.tsx)): Dedicated searchable menu with category filters and `?q=` URL sync.
- `/visit` ([VisitUsPage.tsx](src/pages/VisitUsPage.tsx)): Live open/closed status (Ethiopian LT), weekly hours, stylized neighborhood map, and contact actions.
- `/admin` ([AdminPage.tsx](src/pages/AdminPage.tsx)): Passcode-gated menu & cafe info editor (`grace2026`).

## Constraints
- Preserve all routes (`/`, `/menu`, `/visit`, `/admin`), `SiteDataContext` data flow, and existing public component APIs.
- All prices are in **ETB**; hours use **Ethiopian Local Time (LT)**.
- Respect `prefers-reduced-motion` (`<MotionConfig reducedMotion="user">`).
