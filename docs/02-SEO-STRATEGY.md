# 02 — Comprehensive SEO Strategy (Bareilly Property Platform)

## Guiding Principles
- **Local & Hyperlocal First**: Own Bareilly neighborhood-level, BDA, and circle-rate queries where national portals are thin.
- **E-E-A-T Above All**: Demonstrate real local expertise, transparent data sourcing, and UP RERA awareness.
- **User Value = Ranking Power**: Answer the buyer's real question in the first 100 words; support with tables, maps, and checklists.
- **Technical Excellence Is Table Stakes**: Green Core Web Vitals, clean crawl budget, and valid structured data.
- **Zero Black-Hat or Thin Tactics**: No doorway pages, no keyword-stuffed city lists, no scraped duplicate descriptions.

---

## 1. Keyword Strategy

### Tier 1: Primary Head Terms (Support with City Hub & Authority)
- `property for sale in Bareilly`
- `flats in Bareilly`
- `houses for sale in Bareilly`
- `plots in Bareilly`
- `2 BHK / 3 BHK flats in Bareilly`
- `real estate Bareilly`

### Tier 2: High-Value Hyperlocal & Long-Tail (Primary Ranking Targets)
- `[locality] Bareilly property price` / `flats in [locality] Bareilly`
- `plots in Pilibhit Bypass Road Bareilly`
- `houses for sale in Rajendra Nagar Bareilly`
- `Civil Lines Bareilly real estate`
- `BDA plots Bareilly` / `Greater Bareilly BDA scheme` / `Ramganga Nagar Bareilly`
- `circle rate Bareilly` / `circle rate Pilibhit Bypass Bareilly`
- `property near Bareilly airport`
- `best localities to buy property in Bareilly`

### Tier 3: Informational & Authority Keywords (Top-of-Funnel + AEO)
- `how to buy property in Bareilly`
- `UP RERA Bareilly projects`
- `registry and stamp duty charges in Bareilly`
- `freehold vs leasehold property in Bareilly`
- `Bareilly property market report`

---

## 2. On-Page SEO Standards

- **Title Tags (50–60 chars)**: Include primary keyword + Bareilly + value hook.
  - *Example*: `Flats & Houses in Civil Lines, Bareilly – Prices & Guide`
- **Meta Descriptions (140–155 chars)**: Clear benefit, price range or local insight, and soft CTA.
- **Heading Hierarchy**: One `<h1>` per page matching search intent; `<h2>`s framed as natural questions or clear topic blocks (great for Featured Snippets & AI Overviews).
- **Content Depth**:
  - Locality pages: 600–1,200+ words of unique, structured local insight.
  - Guides: 1,000–2,000+ words with comparison tables, checklists, and clear takeaways.
- **Image SEO**: Descriptive filenames (`civil-lines-bareilly-residential-street.webp`), meaningful `alt` text, WebP/AVIF format, explicit `width` and `height`.

---

## 3. Technical SEO & Crawl Budget

Real estate sites fail most often on crawl bloat and slow mobile speed. Enforce these rules:
- **Faceted Navigation Control**:
  - Allow indexing only for clean, high-demand static routes (`/bareilly/civil-lines/`).
  - Block or `noindex, follow` multi-parameter filter/sort URLs (`?minPrice=...&sort=...&page=...`) via `robots.txt` / meta robots + canonical tags pointing to the clean parent URL.
- **XML Sitemaps**: Split sitemaps by type (`sitemap-localities.xml`, `sitemap-listings.xml`, `sitemap-guides.xml`), auto-updated, containing only `200 OK`, indexable canonical URLs.
- **SSR / SSG**: Render all primary listing, locality, and guide content server-side (Next.js SSR/ISR or static generation). Never trap listings inside `<iframe>`s.
- **Expired/Sold Listings**: Avoid soft 404s. Either keep the page with a clear "Sold" status + related active listings, or `301` redirect to the parent locality page (or `410 Gone` if permanently invalid).
- **HTTPS & Redirect Hygiene**: Force HTTPS, avoid redirect chains, fix all internal broken links.

---

## 4. Structured Data (Schema.org JSON-LD)

Validate all schema using Google's Rich Results Test:
- **Homepage / About**: `Organization` + `RealEstateAgent` / `LocalBusiness` (with Bareilly service area, NAP, logo).
- **Inner Pages**: `BreadcrumbList` on every page.
- **Listing Pages**: `RealEstateListing` / `Product` / `Offer` (price in INR, availability, address in Bareilly, UP).
- **Locality & Guide Pages**: `FAQPage` (for genuine Q&As), `Article` (with author bio and `dateModified`).

---

## 5. Local SEO & Google Business Profile (GBP)

- **Google Business Profile**:
  - Primary Category: `Real Estate Agency` or `Real Estate Consultant`
  - Service Areas: Bareilly, Civil Lines, Rajendra Nagar, Pilibhit Bypass, Izatnagar, etc.
  - Consistent **NAP** (Name, Address, Phone) across website footer, GBP, Justdial, Sulekha, and local directories.
  - Weekly GBP posts (market updates, BDA scheme alerts, new locality guides) + real local photos.
  - Systematic, genuine customer review collection and timely responses.
- **Local Backlinks**: Partner with Bareilly local news/blogs, local business directories, chamber/community sites, and publish original Bareilly data studies (e.g., *Bareilly Circle Rate & Price Index*) that journalists naturally cite.

---

## 6. Answer Engine Optimization (AEO)

To win Google AI Overviews and AI search citations:
- Put a **concise, direct answer in the first 50–100 words** of every guide and locality section.
- Use clean **HTML tables** for price ranges, circle rates, and locality comparisons.
- Cite official sources (UP RERA, Bareilly Development Authority, UP Stamp & Registration Dept) with dates.

---

## 7. Measurement & KPIs

Track in Google Search Console, GA4, and rank trackers:
- Organic impressions & clicks for Bareilly non-branded hyperlocal terms
- Top-3 / Top-10 rankings across the 10+ priority locality keywords
- Core Web Vitals pass rate (mobile 75th percentile in CrUX / Search Console)
- Organic conversion rate (inquiry form submissions, WhatsApp/call clicks, site-visit requests)
