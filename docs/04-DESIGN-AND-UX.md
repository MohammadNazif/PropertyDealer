# 04 — Design System & UX Guidelines

## Design Philosophy
Clean, trustworthy, modern, and highly usable. The design must feel professional and local-expert rather than a generic national portal. Prioritize clarity, speed, and conversion while building confidence.

**Core Principles**:
- Mobile-first
- Speed is a design feature
- Trust through transparency and polish
- Reduce cognitive load for serious financial decisions
- Accessibility and readability for all users

---

## Visual Identity Recommendations

### Color Palette *(refine with final brand)*
- **Primary**: Deep trustworthy blue or teal (trust + real estate)
- **Secondary**: Warm accent (gold/amber or green for growth)
- **Neutrals**: Clean whites, soft grays, dark text
- **Success / CTA**: Clear, high-contrast action color
- Avoid overly bright or salesy colors that reduce trust

### Typography
- Clean, highly legible sans-serif for UI and body (with `tabular-nums` for INR pricing)
- Strong hierarchy (clear `H1`–`H3` sizes)
- Comfortable line length and line height on mobile
- Support for Devanagari/Hindi script if bilingual pages are added

### Imagery
- High-quality, real property photos preferred
- Consistent treatment (lighting, aspect ratios, explicit `width`/`height`)
- Local Bareilly lifestyle / street / landmark images for guides (authentic, not stock)
- Avoid generic luxury stock that doesn’t match Bareilly reality
- Always optimized (WebP/AVIF, responsive `srcset`, lazy load below the fold; never lazy-load LCP)

---

## Key UX Patterns

### Search Experience
- Prominent, sticky search on mobile
- Smart filters (price, BHK, locality, property type, possession status)
- Map + list toggle (with click-to-load map facade)
- Clear “No results” states with helpful suggestions
- Save search / alert functionality

### Listing Cards
- Large primary photo
- Price prominently displayed in INR
- Key facts (BHK, area, locality)
- Trust badges if verified / UP RERA registered
- Fast load, consistent height (zero CLS)

### Listing Detail Page
- Photo gallery with zoom / swipe
- Sticky inquiry CTA on mobile
- Clear price + key specs above the fold
- Click-to-load map and neighborhood context
- Similar properties and locality guide links
- Transparent contact options (form + call + WhatsApp)

### Locality & Guide Pages
- Scannable with strong headings and short sections
- Tables for prices
- Visual hierarchy that guides the eye
- Clear “Explore properties in this area” CTAs
- “Last updated” badge visible

### Forms & Conversion
- Minimal fields for primary inquiry
- Progressive profiling if needed
- Clear privacy note (DPDP consent)
- Instant confirmation + next steps
- WhatsApp deep links popular in India

---

## Trust Design Elements
- Visible “Last updated” dates
- Data source notes
- About / methodology links
- Professional photography standards
- Consistent branding
- Secure (HTTPS) and polished micro-interactions
- Reviews / testimonials if authentic and permitted

---

## Performance as Design
- Skeleton loaders instead of blank screens
- Optimistic UI where appropriate
- Avoid heavy carousels or auto-play video that hurt Core Web Vitals
- Prioritize above-the-fold content

---

## Accessibility
- Sufficient color contrast (`WCAG AA` ≥ 4.5:1)
- Keyboard navigable
- Proper `alt` text and ARIA where needed
- Readable font sizes (`16px+` base on mobile)
- Support for screen readers on critical flows

---

## Mobile-Specific Considerations
- Thumb-friendly tap targets (`≥ 44x44px`)
- Bottom navigation or sticky primary actions
- Fast form completion
- Click-to-call and WhatsApp integration
- Reduced data usage where possible

---

## Design System Deliverables Needed
- Color tokens
- Typography scale
- Spacing system
- Component library (buttons, cards, forms, badges, navigation)
- Responsive breakpoints
- Dark mode consideration (optional, lower priority)

---

## Conversion-Focused UX Checklist
- [ ] Primary CTA visible without scrolling on key pages
- [ ] Friction removed from inquiry process
- [ ] Trust signals near decision points
- [ ] Clear next steps after form submission
- [ ] Easy way to contact / get help
- [ ] Mobile experience tested on real devices

---

## Brand Feel
The overall experience should communicate:
> *“We know Bareilly deeply. We give you clear, honest information so you can decide with confidence.”*

Avoid looking like a high-pressure sales portal or a bare directory.
