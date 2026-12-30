# 05 — Technical Requirements & Implementation Standards

## Performance Targets (Must Achieve)
- **Largest Contentful Paint (LCP)**: ≤ 2.5 seconds
- **Interaction to Next Paint (INP)**: ≤ 200 milliseconds
- **Cumulative Layout Shift (CLS)**: ≤ 0.1
- **Mobile PageSpeed Insights**: Aim for 90+ consistently
- **Time to First Byte (TTFB)**: As low as practical (< 200–300 ms ideal)

*(See [09-CORE-WEB-VITALS-OPTIMIZATION.md](./09-CORE-WEB-VITALS-OPTIMIZATION.md) and [10-LAZY-LOADING-STRATEGIES.md](./10-LAZY-LOADING-STRATEGIES.md) for implementation details.)*

---

## Chosen Tech Stack & Architecture
- **Frontend & Rendering**: **Next.js** (App Router) + **Tailwind CSS** + **shadcn/ui**
  - Static / SSG (and ISR) for locality pages and guides (best for SEO and instant TTFB)
  - SSR / Server Components for dynamic search & listing detail pages
- **Database & Auth**: **Supabase** (PostgreSQL database for listings, leads, and authentication)
- **Property Images**: **Cloudinary** (automatic WebP/AVIF, responsive `srcset` sizes, CDN delivery)
- **CMS (Phase 2)**: **Sanity CMS** (enables non-technical editors to publish and update guides and market reports)
- **Deployment & Hosting**: **Vercel** (Edge CDN, automatic preview deployments, Core Web Vitals analytics)
- **Performance Discipline**: Minimal third-party scripts (especially anything that blocks rendering)

---

## Core Technical Features

### Search & Filtering
- Fast, relevant property search
- Faceted filters without creating index bloat
- URL management for filtered views (`rel="canonical"` or `noindex, follow` strategy)
- Map integration (Google Maps or alternative) with performance care (click-to-load facades)

### Listings Management
- Support for owner, agent, and project listings
- Status management (`active`, `under_offer`, `sold`, `expired`)
- Automatic or manual handling of expired listings (prefer `301` redirect to locality page or clear "Sold" status with alternatives)
- Photo management with optimization and explicit dimensions
- UP RERA number field and display rules

### Content Management
- Easy publishing and updating of locality pages and articles
- Scheduled updates or reminders
- Versioning or clear “Last updated” control
- Author / editor attribution capability

### Lead Capture & CRM Integration
- Forms that work reliably on mobile
- WhatsApp and click-to-call integration
- Lead routing / notification system
- Basic analytics on conversion points

### SEO Technical Stack
- Dynamic but crawlable pages
- XML sitemaps (auto-generated and submitted)
- `robots.txt` management
- Schema generation (JSON-LD preferred: `LocalBusiness`, `BreadcrumbList`, `FAQPage`, `RealEstateListing`)
- Canonical management
- `hreflang` if multi-language (Hindi) is added later
- Google Search Console and Analytics integration

---

## Security & Compliance
- HTTPS everywhere
- Secure form handling (rate limiting, honeypot / invisible anti-bot loaded on interaction)
- Protection against common web vulnerabilities (XSS, CSRF, SQLi)
- Privacy policy and consent mechanisms (as required)
- Data handling practices aligned with applicable Indian regulations (DPDP Act)
- UP RERA advertising compliance on all public-facing content

---

## Monitoring & Maintenance
- Uptime monitoring
- Core Web Vitals continuous tracking (CrUX / RUM)
- Error logging and alerting
- Regular dependency and security updates
- Backup and recovery plan

---

## Scalability Considerations
- Architecture that can handle growth in listings and traffic
- Ability to add more localities and content types without performance degradation
- Future support for multi-city expansion if desired (while keeping Bareilly focus strong)

---

## Development Priorities (Phased)

### Phase 1 – Launch Fast / MVP Foundation (2–4 weeks)
- **Stack**: Next.js + Tailwind CSS + shadcn/ui + Supabase + Cloudinary, deployed on Vercel
- Core pages (Home, Bareilly City Hub, Static/SSG Priority Locality Pages, Listing Detail template)
- Simple search & basic filters (without creating index bloat)
- Contact / inquiry forms (with WhatsApp & click-to-call)
- Essential SEO (titles, metas, `robots.txt`, XML sitemap, basic JSON-LD schema)
- Performance baseline (green Core Web Vitals on mobile)

### Phase 2 – Add Power / Authority Layer
- **Sanity CMS** integration (so non-technical team members can edit guides and market reports)
- Better admin dashboard for property management
- Full Cloudinary image optimization pipeline + automated `srcset`
- Basic analytics & conversion tracking
- Advanced locality pages, market reports, enhanced schema, internal linking, and GBP support

### Phase 3 – Optimization & Scale
- Advanced search features
- Personalization / saved searches
- Deeper analytics
- Performance fine-tuning
- Possible multi-language (Hindi)

---

## Quality Gates Before Launch
- [ ] All Core Web Vitals in “Good” range on mobile
- [ ] No critical accessibility issues
- [ ] Forms tested end-to-end
- [ ] Schema validates in Rich Results Test
- [ ] Sitemap submitted and indexed pages healthy
- [ ] Mobile experience reviewed on real devices
- [ ] Legal pages in place (`/privacy/`, `/terms/`, RERA disclaimers)
- [ ] Analytics and Search Console connected
