# 01 — Site Structure & Information Architecture (IA)

## Primary Goals of IA
- Make every important Bareilly locality discoverable and rankable
- Support both **transactional intent** (listings, search) and **research intent** (locality guides, circle rates, BDA schemes)
- Enable strong internal linking and topical authority
- Scale cleanly from 10 priority localities to 30+ localities without crawl bloat
- Optimize for mobile navigation and high-intent conversion

---

## Recommended URL Structure

```text
/                                     → Homepage
/bareilly/                            → City Hub (main property search + market overview)
/bareilly/[locality]/                 → Locality Landing Page (e.g., /bareilly/civil-lines/)
/bareilly/[locality]/[property-type]/ → Filtered locality pages (only if search demand justifies)
/property/[unique-id]-[slug]/         → Individual listing detail page
/properties/                         → Unified verified property directory
/buy/                                 → Buy intent hub
/rent/                                → Rent intent hub
/plots/                               → Plots & land hub
/bda-schemes/                         → BDA & government schemes directory/tracker
/circle-rates-bareilly/               → Bareilly circle rates & registry cost guide
/news/                                → Bareilly real estate news (BDA, UP RERA, infra)
/blog/                                → Property blog (buying tips, legal, market trends)
/blog/[slug]/                         → Individual blog article
/market-reports/                      → Quarterly market data & reports
/guides/                              → Educational buying/selling guides hub
/guides/[slug]/                       → Individual guide/article
/agents/                              → Verified local agents directory (optional Phase 3+)
/about/                               → About, methodology, and trust page
/contact/                             → Contact & office details
/privacy/                             → Privacy Policy
/terms/                               → Terms of Use & RERA Disclaimer
```

### URL Rules
- Use clean, readable, hyphenated, lowercase URLs (`civil-lines`, not `Civil_Lines` or `?loc=12`).
- Avoid nesting deeper than 3 levels.
- Never put years/dates in evergreen URLs (use `/circle-rates-bareilly/`, not `/circle-rates-bareilly-2026/`).
- Canonicalize filtered/sorted search URLs (`?sort=price_asc&bhk=2`) back to the clean base URL or use `noindex, follow` on low-value filter combinations.

---

## Core Page Types

### 1. Homepage (`/`)
- Clear value proposition + prominent mobile-first search bar (Buy / Rent / Plots + Locality selector)
- Quick links to top 8–10 Bareilly localities
- Live Bareilly market snapshot (median price/sq ft, recent circle rate / BDA highlight)
- Featured & verified listings
- Trust signals (UP RERA awareness, local verification, data freshness)
- Dual CTAs: **Find a Property** (Buyers) & **List Your Property** (Owners/Agents)

### 2. Bareilly City Hub (`/bareilly/`)
- Full search & filter experience (Locality, Budget, BHK, Property Type, RERA Verified)
- City-wide market overview (2 BHK / 3 BHK / Plot price bands, growth corridors)
- Grid of priority localities with short descriptions, price-per-sq-ft indicators, and links
- BDA schemes highlight (Greater Bareilly, Ramganga Nagar)
- Latest market reports & guides
- FAQ section with `FAQPage` schema

### 3. Locality Landing Pages (`/bareilly/[locality]/`) — Highest SEO Priority
One unique, comprehensive page per priority locality.

**Must Include**:
- Unique `<title>` and `<h1>` with Locality + Bareilly
- Current price ranges (flats, independent houses, plots)
- Connectivity & infrastructure (highways, Bareilly Airport, railway station, major roads)
- Nearby schools, hospitals, markets, and lifestyle notes
- Honest Pros & Cons
- Active/sample listings or embedded filtered search
- Nearby projects & BDA/private developments
- Internal links to 3–5 adjacent/comparable localities and relevant guides
- Locality-specific FAQ (`FAQPage` schema)
- "Last Updated" date + data sources

**Phase 1 Priority Localities (Launch Set)**:
1. Civil Lines
2. Rajendra Nagar
3. Pilibhit Bypass Road
4. Dohra Road
5. Mahanagar Colony
6. Suresh Sharma Nagar
7. Izatnagar
8. Kargaina
9. Bisalpur Road
10. Green Park Colony / Karamchari Nagar

**Phase 2–3 Expansion Localities**:
Model Town, Prem Nagar, DD Puram, Subhash Nagar, CB Ganj, Kurmanchal Nagar, Greater Bareilly / Ramganga Nagar (BDA), Airport Belt, Cantt area.

### 4. Listing Detail Pages (`/property/[unique-id]-[slug]/`)
- Photo-first layout (eager-loaded hero image with `fetchpriority="high"`)
- Full specs: Price, Area (sq ft / sq yd / sq m), Configuration, Facing, Ownership (Freehold/Leasehold), UP RERA ID (if applicable)
- Click-to-load location map facade + nearby amenities
- Comparable locality price context (links back to `/bareilly/[locality]/`)
- Clear inquiry / schedule-visit form + WhatsApp/Call CTA
- `RealEstateListing` / `Offer` schema markup
- Clean handling of sold/expired listings: show "Sold / No Longer Available" banner with similar active properties, or `301` redirect to the parent locality page if permanently removed.

### 5. Guides & Market Reports (`/guides/`, `/market-reports/`, `/bda-schemes/`)
- Quarterly Bareilly market snapshots
- Locality vs. locality comparisons (e.g., *Civil Lines vs. Rajendra Nagar vs. Pilibhit Bypass*)
- BDA lottery/scheme trackers and step-by-step application guides
- Circle rate & stamp duty / registry calculators and explainers

### 6. Trust & Utility Pages
- `/about/`: Team, local Bareilly expertise, data methodology
- `/contact/`: Physical/local presence, support hours, NAP consistency
- `/privacy/` & `/terms/`: DPDP Act / data privacy compliance and RERA disclaimers

---

## Navigation & Internal Linking Principles
- **Primary Nav**: `Buy` | `Rent` | `Plots` | `Localities` | `BDA & Circle Rates` | `Guides`
- **Mobile**: Sticky bottom or top search trigger + clean hamburger menu
- **Breadcrumbs**: Visible + `BreadcrumbList` schema on all inner pages (`Home > Bareilly > Civil Lines`)
- **Contextual Internal Linking**:
  - City Hub links to all priority localities.
  - Every locality page links to 3–5 related/nearby localities and 2–3 relevant guides.
  - Every listing page links back to its locality page.
  - Every guide links to relevant locality pages and search hubs.
