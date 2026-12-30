# 10 — Lazy Loading Strategies
## For the Bareilly Property Platform

**Critical Rule First**
Never lazy-load the Largest Contentful Paint (LCP) element.
On listing pages this is almost always the main hero photo.
On home / locality pages it is usually the primary hero or featured property image.

Lazy loading everything “by default” is one of the most common reasons property sites fail Core Web Vitals.

---

## 1. Native Image Lazy Loading (Recommended Default)

Use the browser’s built-in `loading="lazy"` for all images that are **below the fold**.

### Basic Pattern
```html
<!-- Above the fold / LCP image → NO lazy loading -->
<img
  src="/images/listings/civil-lines-3bhk-hero.webp"
  srcset="..."
  width="1200"
  height="800"
  fetchpriority="high"
  alt="3 BHK Flat in Civil Lines, Bareilly"
>

<!-- Below the fold → lazy load -->
<img
  src="/images/listings/gallery-2.webp"
  width="800"
  height="600"
  loading="lazy"
  decoding="async"
  alt="Living room view"
>
```

### Best Practices
- Always pair `loading="lazy"` with explicit `width` and `height` (or CSS `aspect-ratio`) to prevent CLS.
- Add `decoding="async"` so image decoding doesn’t block the main thread.
- Use modern formats (WebP / AVIF) + responsive `srcset` + `sizes`.

### Responsive Example
```html
<img
  src="/images/property-800.webp"
  srcset="
    /images/property-400.webp 400w,
    /images/property-800.webp 800w,
    /images/property-1200.webp 1200w
  "
  sizes="(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 800px"
  width="800"
  height="600"
  loading="lazy"
  decoding="async"
  alt="Property exterior"
>
```

---

## 2. When NOT to Use Native Lazy Loading

| Situation | Recommendation |
| :--- | :--- |
| LCP / Hero image | Never use `loading="lazy"` |
| First 1–2 images in a gallery | Consider eager if they are near viewport |
| Images inside a modal that opens immediately | Eager or preload |
| Critical above-the-fold icons/logos | Eager |
| Very small images (< 10–15 KB) | Usually fine either way |

---

## 3. Advanced: Intersection Observer (Custom Control)

Use when you need more control (e.g., fade-in effects, loading placeholders, or loading only when closer to viewport).

```js
// Simple reusable lazy loader
document.addEventListener("DOMContentLoaded", () => {
  const lazyImages = document.querySelectorAll("img[data-src]");

  if ("IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          if (img.dataset.srcset) {
            img.srcset = img.dataset.srcset;
          }
          img.classList.remove("lazy");
          img.classList.add("loaded");
          observer.unobserve(img);
        }
      });
    }, {
      rootMargin: "200px 0px", // start loading 200px before it enters viewport
      threshold: 0.01
    });

    lazyImages.forEach(img => imageObserver.observe(img));
  } else {
    // Fallback for very old browsers
    lazyImages.forEach(img => {
      img.src = img.dataset.src;
    });
  }
});
```

### HTML for custom lazy loading
```html
<img
  data-src="/images/gallery-3.webp"
  data-srcset="..."
  width="800"
  height="600"
  class="lazy"
  alt="Kitchen view"
  src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'%3E%3C/svg%3E"
>
```

**Tip**: A tiny SVG or blurred LQIP (Low Quality Image Placeholder) improves perceived performance and reduces CLS.

---

## 4. Lazy Loading Maps & Embeds (High Impact)

Google Maps, 360° tours, and YouTube embeds are heavy. Loading them on page load hurts both LCP and INP.

### Recommended Pattern: Click-to-Load Facade

```html
<div class="map-facade" data-map-url="https://www.google.com/maps/embed?..." style="aspect-ratio: 16/9; background: #e5e7eb;">
  <img
    src="/images/static-map-civil-lines.webp"
    width="800"
    height="450"
    alt="Map of property location in Civil Lines Bareilly"
    loading="lazy"
  >
  <button class="load-map-btn">View Interactive Map</button>
</div>
```

```js
document.querySelectorAll(".map-facade").forEach(facade => {
  facade.querySelector(".load-map-btn").addEventListener("click", () => {
    const iframe = document.createElement("iframe");
    iframe.src = facade.dataset.mapUrl;
    iframe.width = "100%";
    iframe.height = "100%";
    iframe.style.border = "0";
    iframe.allowFullscreen = true;
    iframe.loading = "lazy";
    facade.innerHTML = "";
    facade.appendChild(iframe);
  });
});
```

**Benefits**:
- Almost zero cost on initial load
- Big win for LCP and INP
- Better user experience (user only loads what they want)

Same pattern works for:
- Matterport / 360 tours
- YouTube property videos
- Heavy widgets

---

## 5. Lazy Loading Content Sections & Components

### Below-the-fold sections
```html
<section class="related-properties" data-lazy-section>
  <!-- content loaded later -->
</section>
```

Use Intersection Observer to fetch or reveal the section only when it approaches the viewport.

### Infinite scroll / “Load more” listings
- Prefer “Load more” button over pure infinite scroll for better control and SEO.
- When using infinite scroll, load the next batch only when the user is near the bottom.
- Always reserve space or use skeleton loaders to avoid CLS.

---

## 6. CSS for Smooth Lazy Loading Experience

```css
img.lazy {
  opacity: 0;
  transition: opacity 0.3s ease-in;
}

img.lazy.loaded {
  opacity: 1;
}

/* Optional blur-up effect */
img.lazy {
  filter: blur(10px);
}

img.lazy.loaded {
  filter: blur(0);
}
```

---

## 7. Framework / Library Recommendations

| Stack | Recommended Approach |
| :--- | :--- |
| Plain HTML/JS | Native `loading="lazy"` + Intersection Observer |
| Next.js | `next/image` (built-in lazy + optimization) |
| Nuxt | `NuxtImg` or native + manual control |
| React | `loading="lazy"` or `react-lazy-load-image-component` |
| Vue | Native or `vue-lazyload` |
| WordPress | Native support + good optimization plugin |

**Note for Next.js / modern frameworks**:
`next/image` automatically handles lazy loading for non-priority images. Just mark the LCP image with `priority`.

```jsx
// LCP image
<Image src="..." priority alt="..." />

// Others
<Image src="..." alt="..." />  // automatically lazy
```

---

## 8. Complete Strategy by Page Type

### Listing Detail Page
- Hero image → `fetchpriority="high"`, no lazy, preloaded
- First gallery image (if visible) → consider eager
- Rest of gallery → `loading="lazy"`
- Map → Facade (click to load)
- Related properties → lazy section or lazy images
- Floor plan → lazy

### Search / Listing Grid
- First 4–6 property cards (above fold) → eager or high priority
- Remaining cards → `loading="lazy"`
- Filters should not re-trigger heavy image loads unnecessarily

### Locality / Guide Pages
- Hero → no lazy
- Content images → lazy
- Embedded maps → facade

### Homepage
- Main hero → no lazy + high priority
- Featured properties row → first few eager, rest lazy

---

## 9. Testing Lazy Loading

1. **Chrome DevTools**
   - Network tab → disable cache → throttle to Fast 3G
   - Check that below-fold images are requested only when scrolled near
2. **Lighthouse / PageSpeed Insights**
   - Confirm LCP element is not lazy-loaded
   - Check “Defer offscreen images” opportunity
3. **Real device testing**
   - Test on mid-range Android phones (most common in India)
4. **Field data**
   - Monitor Core Web Vitals in Search Console after changes

---

## 10. Implementation Checklist

- [ ] LCP / hero images never have `loading="lazy"`
- [ ] All below-fold images use `loading="lazy"` + dimensions
- [ ] `decoding="async"` added to lazy images
- [ ] Maps and heavy embeds use click-to-load facade
- [ ] Responsive images (`srcset` + `sizes`) implemented
- [ ] Skeleton / placeholder used where helpful
- [ ] No layout shift when images load (CLS protected)
- [ ] Tested on mobile with throttling
- [ ] Documented in the component library / design system

---

## Summary – Recommended Default Policy

| Content Type | Strategy |
| :--- | :--- |
| LCP / Hero image | Eager + high priority + preload |
| Above-the-fold images | Eager |
| Below-the-fold images | Native `loading="lazy"` |
| Gallery (rest) | Native lazy |
| Maps / 360 / Video embeds | Click-to-load facade |
| Related / secondary sections | Intersection Observer or lazy |
| Background images | CSS + media queries (careful) |

This strategy gives you the performance benefits of lazy loading without sacrificing the LCP score that is critical for rankings and user experience on a property website.

---

**Next step recommendation**:
Implement the native + facade approach first. It covers 90% of the value with minimal complexity. Add custom Intersection Observer only where you need extra control or animations.
