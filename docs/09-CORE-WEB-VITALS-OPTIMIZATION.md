# 09 — Core Web Vitals Optimization Guide
## For the Bareilly Property Search Platform (2026)

**Targets (measured at the 75th percentile of real users):**

| Metric | Good | Needs Improvement | Poor | What it measures |
| :--- | :--- | :--- | :--- | :--- |
| **LCP** | ≤ 2.5 s | 2.5 – 4 s | > 4 s | When the main content becomes visible |
| **INP** | ≤ 200 ms | 200 – 500 ms | > 500 ms | How quickly the page responds to taps/clicks |
| **CLS** | ≤ 0.1 | 0.1 – 0.25 | > 0.25 | Unexpected layout movement |

Google uses **field data** (Chrome User Experience Report / CrUX) from real visitors. Lab tools (Lighthouse, PageSpeed Insights lab) help diagnose, but only field data decides whether you “pass”.

Mobile is almost always the harder target — prioritize it.

---

## Why Core Web Vitals Matter for a Bareilly Property Site

- Ranking signal (modest but real, especially when competitors are close)
- Direct impact on bounce rate and lead conversion
- Real estate pages are image-heavy + interactive → high risk of failure
- Most Indian users are on mid-range Android phones + variable mobile networks

**Common failure points on property sites:**
1. Large unoptimized hero / listing photos → bad LCP
2. Lazy-loading the main image → worse LCP
3. Google Maps / 3D tour / chat widgets loading immediately → bad INP + LCP
4. Images without width/height → bad CLS
5. Heavy filter/search JavaScript on listing pages → bad INP

---

## 1. Largest Contentful Paint (LCP) – Loading

On listing pages the LCP element is almost always the **main property photo**.
On locality / home pages it is usually the hero image or a large featured property card.

### Highest-Impact Fixes (Do These First)

**A. Never lazy-load the LCP image**
```html
<!-- Correct -->
<img
  src="property-hero.webp"
  width="1200"
  height="800"
  fetchpriority="high"
  alt="3 BHK flat in Civil Lines Bareilly"
>

<!-- Wrong -->
<img src="..." loading="lazy">   <!-- never on above-the-fold hero -->
```

**B. Preload the LCP image**
```html
<link rel="preload" as="image" href="/images/hero-civil-lines.webp" fetchpriority="high">
```

**C. Serve modern formats + correct sizes**
- Primary: AVIF or WebP
- Fallback: JPEG
- Use `srcset` + `sizes` so mobile gets a much smaller file
- Target: hero image < 150–200 KB on mobile

**D. Fast server response (TTFB)**
- Aim for TTFB < 600–800 ms
- Use edge caching / CDN (Cloudflare, Fastly, or Indian edge locations)
- Full-page cache for anonymous users (listings, locality pages)
- Good hosting with low latency to North India

**E. Critical CSS**
- Inline critical CSS for above-the-fold content
- Defer non-critical CSS

**F. Avoid render-blocking resources**
- Defer all non-essential JavaScript
- Avoid large third-party scripts in the `<head>`

### LCP Checklist for Property Pages
- [ ] Hero / main listing image is in the initial HTML (not injected by JS)
- [ ] `fetchpriority="high"` on LCP image
- [ ] No `loading="lazy"` on LCP image
- [ ] Image is properly sized and in WebP/AVIF
- [ ] Preload link present
- [ ] TTFB is consistently low
- [ ] No large fonts or CSS blocking the first paint

---

## 2. Interaction to Next Paint (INP) – Responsiveness

INP measures the delay from a user interaction (tap on filter, open gallery, click “Contact”, type in search) until the next visual update.

### Common Causes on Property Sites
- Heavy JavaScript on filter / search pages
- Google Maps loading the full API on every listing
- Chat widgets / WhatsApp plugins / analytics loading early
- Large DOM size on listing grids
- Long tasks during image gallery interactions

### Key Fixes

**A. Break up long JavaScript tasks**
```js
// Yield to the main thread so the browser can respond to input
await scheduler.yield();          // modern
// or
await new Promise(r => setTimeout(r, 0));
```

**B. Defer or load-on-interaction third-party scripts**
- Analytics, tag managers, chat widgets → load after first interaction or after page is idle
- Prefer facade pattern for maps and 360 tours:
  - Show a static map image / poster
  - Load the real interactive map only when the user clicks

**C. Optimize filters and search**
- Debounce expensive filter operations
- Avoid full page re-renders on every filter change
- Keep initial JS bundle small (code-split route-specific code)

**D. Reduce main-thread work**
- Minimize DOM size on listing pages (lazy-render cards if needed)
- Avoid forced synchronous layouts
- Move heavy computation to Web Workers when possible

### INP Checklist
- [ ] No heavy third-party scripts blocking the main thread on load
- [ ] Maps and virtual tours use a click-to-load facade
- [ ] Filters and search interactions respond in < 200 ms
- [ ] Long tasks are broken up with yielding
- [ ] Initial JavaScript payload is lean

---

## 3. Cumulative Layout Shift (CLS) – Visual Stability

CLS is usually the easiest of the three to fix completely.

### Main Causes on Property Sites
- Images without explicit dimensions
- Late-loading ads, banners, or cookie notices that push content down
- Web fonts that change size when they load
- Dynamically injected elements (related properties, “similar listings”)

### Fixes

**A. Always set width & height (or aspect-ratio)**
```html
<img src="..." width="800" height="600" alt="...">
<!-- or in CSS -->
```
```css
.property-card img {
  aspect-ratio: 4 / 3;
  width: 100%;
  height: auto;
}
```

**B. Reserve space for dynamic content**
- Give maps, galleries, and “related properties” sections a `min-height`
- Use skeleton loaders that match the final layout

**C. Fonts**
```css
font-display: swap; /* or optional */
/* Prefer size-adjusted fallback fonts to reduce shift */
```

**D. Avoid layout-shifting banners**
- Cookie / promo bars should be overlays or fixed at the bottom, not insert and push content

### CLS Checklist
- [ ] Every image and video has width + height (or CSS `aspect-ratio`)
- [ ] Map and embed containers have reserved height
- [ ] No content is injected above existing content after load
- [ ] Fonts use `font-display: swap` and size-matched fallbacks
- [ ] CLS score stays ≤ 0.1 even on slow connections

---

## Real-Estate Specific Patterns

### Listing Detail Page
1. Hero image → high priority, no lazy load, preloaded, optimized
2. Gallery images below the fold → `loading="lazy"`
3. Map → static image + “View interactive map” button (facade)
4. Contact form / WhatsApp button → lightweight and responsive
5. Related properties → reserved space + lazy load

### Search / Listing Grid Pages
- Card images sized correctly with `aspect-ratio`
- Avoid loading hundreds of images at once
- Filters should not cause full layout thrashing
- Infinite scroll or pagination implemented carefully (reserve space)

### Locality & Guide Pages
- Usually easier (fewer images)
- Still apply the same image and layout rules
- Keep them extremely fast — these are your SEO authority pages

---

## Measurement & Monitoring Workflow

1. **Field data first**
   - Google Search Console → Core Web Vitals report
   - PageSpeed Insights (shows both field + lab)
   - CrUX dashboard if you want deeper analysis

2. **Lab diagnosis**
   - Chrome DevTools → Performance + Lighthouse
   - Identify the exact LCP element and long tasks

3. **Ongoing**
   - Monitor after every major release
   - Set performance budgets in CI if possible
   - Watch mobile scores more closely than desktop

**Recommended order of fixing when multiple metrics fail:**
1. CLS (usually quick CSS/HTML fixes)
2. LCP (biggest user & SEO impact)
3. INP (often requires JS architecture changes)

---

## Performance Budget Recommendations (Starting Point)

| Resource | Budget (Mobile) |
| :--- | :--- |
| LCP image | < 150–200 KB |
| Total initial JS | < 150–200 KB gzipped |
| TTFB | < 600–800 ms |
| Total page weight (first load) | Aim < 1.5–2 MB |
| DOM nodes | Keep reasonable (< 1500 if possible) |

---

## Implementation Priority for the Bareilly Platform

**Phase 1 (Foundation – must have before / at launch)**
- Image pipeline (resize, WebP/AVIF, `srcset`, correct dimensions)
- LCP image handling rules (no lazy, `fetchpriority`, preload)
- CLS protection on all templates
- Basic CDN + caching
- Minimal third-party scripts

**Phase 2**
- Map facades
- Advanced INP work (yielding, code splitting, deferring widgets)
- Continuous monitoring + alerting

**Phase 3**
- Fine-tuning based on real CrUX data
- Further JS reduction and interaction optimization

---

## Quick Reference – Do / Don’t

| Do | Don’t |
| :--- | :--- |
| Preload + high priority the hero image | Lazy-load the LCP image |
| Set width/height on every image | Leave images without dimensions |
| Use WebP/AVIF + responsive sizes | Serve full-size camera originals |
| Load maps on user click (facade) | Load full Google Maps API on every page |
| Defer non-critical JS | Load chat/analytics in the critical path |
| Measure with field data | Rely only on Lighthouse lab scores |
| Reserve space for dynamic sections | Let content jump after load |

---

**Remember**: Passing Core Web Vitals is not a one-time project. Treat it as a continuous quality standard — especially important for a local authority site that wants to rank and convert well in Bareilly.

Update this document as new CrUX data and best practices emerge.
