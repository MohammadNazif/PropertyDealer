# 11 — Intersection Observer API
## Complete Practical Guide for the Bareilly Property Platform

The **Intersection Observer API** lets you asynchronously detect when an element enters or leaves the viewport (or another element). It is far more performant than scroll event listeners and is the foundation for modern lazy loading, infinite scroll, animations, and visibility tracking.

**Browser Support**: Excellent (all modern browsers since ~2019). No polyfill needed for current projects.

---

## 1. Why Use Intersection Observer?

| Old Approach (scroll listener) | Intersection Observer |
| :--- | :--- |
| Fires dozens of times per second | Fires only when visibility changes |
| Can cause jank and high CPU | Runs off the main thread efficiently |
| Manual calculation of positions | Browser handles geometry |
| Hard to manage many elements | Designed for observing many targets |

**Best use cases on a property site**:
- Lazy loading images & galleries
- Click-to-load map / 360° facades
- Infinite scroll or “Load more” triggers
- Animating locality cards or sections when they appear
- Tracking which properties are viewed (analytics)
- Sticky headers / scroll-spy navigation
- Pausing videos when out of view

---

## 2. Basic Syntax

```js
const observer = new IntersectionObserver(callback, options);

// Start observing one or more elements
observer.observe(element);
observer.observe(anotherElement);

// Stop observing
observer.unobserve(element);

// Stop everything
observer.disconnect();
```

### Callback
```js
function callback(entries, observer) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Element is visible (according to options)
      console.log(entry.target);
      console.log(entry.intersectionRatio); // 0 to 1
    }
  });
}
```

### Options Object
```js
const options = {
  root: null,                // null = browser viewport (most common)
  rootMargin: "0px",         // expand/shrink the root box
  threshold: 0               // 0–1 or array of thresholds
};
```

---

## 3. Understanding the Key Options

### root
- `null` → use the browser viewport (default and most common)
- Can be set to a specific scrollable container (e.g., a sidebar)

### rootMargin (Most Important for Lazy Loading)
Expands or shrinks the root’s bounding box **before** calculating intersection.

```js
rootMargin: "200px 0px"          // 200px extra on top & bottom
rootMargin: "0px 0px 300px 0px"  // 300px extra only at the bottom
rootMargin: "-50px"              // shrink by 50px on all sides
```

**Rules**:
- Must use `px` or `%` units (even for zero: `"0px"`)
- Positive values → fire **earlier** (perfect for preloading)
- Negative values → fire later (useful for animations that should start only when well inside the viewport)

**Recommended for images**:
```js
rootMargin: "200px 0px 300px 0px"   // start loading 200–300px before visible
```

### threshold
How much of the target must be visible to trigger the callback.

| Value | Meaning |
| :--- | :--- |
| `0` (default) | Trigger as soon as 1 pixel is visible |
| `0.25` | Trigger when 25% is visible |
| `0.5` | 50% visible |
| `1.0` | 100% visible |
| `[0, 0.25, 0.5, 1]` | Multiple callbacks at different points |

**Important Trap**:
`threshold: 1` **never fires** if the element is taller than the viewport.
Use `0` or `0.1` for tall sections.

---

## 4. Practical Patterns for the Property Platform

### Pattern 1: Lazy Loading Images (Custom Control)

Use this when you need more control than native `loading="lazy"` (animations, placeholders, dynamic content, etc.).

```html
<img
  class="lazy-image"
  data-src="/images/listings/gallery-3.webp"
  data-srcset="..."
  width="800"
  height="600"
  alt="Kitchen of 3 BHK in Civil Lines"
  src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'%3E%3C/svg%3E"
>
```

```js
const imageObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const img = entry.target;
    img.src = img.dataset.src;
    if (img.dataset.srcset) {
      img.srcset = img.dataset.srcset;
    }

    img.onload = () => {
      img.classList.add("loaded");
    };

    observer.unobserve(img); // important: stop watching
  });
}, {
  rootMargin: "250px 0px",
  threshold: 0.01
});

document.querySelectorAll("img.lazy-image").forEach(img => {
  imageObserver.observe(img);
});
```

### Pattern 2: Map / 360° Facade (High Value)

```js
const mapObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Optional: pre-warm or show “Tap to load map” more prominently
      // Or auto-load if you prefer
      entry.target.classList.add("in-view");
      // observer.unobserve(entry.target); // if one-time
    }
  });
}, { rootMargin: "100px" });
```

Combine with a click handler for the actual iframe load (as shown in [10-LAZY-LOADING-STRATEGIES.md](./10-LAZY-LOADING-STRATEGIES.md)).

### Pattern 3: Infinite Scroll / Load More Properties

```js
const sentinel = document.querySelector("#load-more-sentinel");

const loadMoreObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    loadNextPageOfProperties(); // your function
  }
}, {
  rootMargin: "400px"  // start loading early
});

loadMoreObserver.observe(sentinel);
```

### Pattern 4: Animate Sections When They Appear

```js
const animateObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animate-in");
      // Optional: unobserve if animation should run only once
      // animateObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15,
  rootMargin: "0px 0px -50px 0px" // trigger a bit after entering
});

document.querySelectorAll(".locality-card, .guide-section").forEach(el => {
  animateObserver.observe(el);
});
```

### Pattern 5: Visibility Tracking (Analytics)

Track which property cards or locality sections are actually seen.

```js
const viewObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
      const id = entry.target.dataset.propertyId;
      // send to analytics
      trackPropertyView(id);
      viewObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
```

---

## 5. Best Practices & Common Pitfalls

### Do’s
- Always call `unobserve()` after a one-time action (lazy load, track once)
- Use generous positive `rootMargin` for preloading (200–400px)
- Keep the callback fast — heavy work should be deferred
- Observe many elements with **one** observer (more efficient)
- Reserve space (width/height or aspect-ratio) to prevent CLS

### Don’ts
- Don’t use `threshold: 1` on tall elements
- Don’t forget units in `rootMargin` (`"200px"` not `"200"`)
- Don’t put heavy synchronous work inside the callback
- Don’t observe elements that are `display: none` (they never intersect)
- Don’t create a new observer for every single image (reuse one)

### Performance Tips
- One shared observer per concern (images, sections, analytics) is ideal
- Disconnect observers when the component unmounts (SPA frameworks)
- For very long lists, consider virtualization in addition to Intersection Observer

---

## 6. Native Lazy Loading vs Intersection Observer

| Feature | `loading="lazy"` | Intersection Observer |
| :--- | :--- | :--- |
| Simplicity | Excellent | More code |
| Control over timing | Limited | Full (`rootMargin`) |
| Works on background images | No | Yes |
| Custom animations / states | Limited | Full control |
| Dynamic content | Good | Excellent |
| Browser optimization | Very good | Good |

**Recommendation for the Bareilly site**:
- Use **native `loading="lazy"`** for standard below-the-fold `<img>` tags.
- Use **Intersection Observer** when you need:
  - Custom timing or animations
  - Lazy loading of non-image content
  - Facades, infinite scroll, or analytics
  - More precise control

---

## 7. Ready-to-Use Utility Function

```js
/**
 * Simple reusable lazy loader
 * @param {string} selector - CSS selector for elements
 * @param {function} onIntersect - callback when element enters
 * @param {object} options - IntersectionObserver options
 */
function createLazyObserver(selector, onIntersect, options = {}) {
  const defaultOptions = {
    root: null,
    rootMargin: "250px 0px",
    threshold: 0.01,
    ...options
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        onIntersect(entry.target, entry);
        obs.unobserve(entry.target);
      }
    });
  }, defaultOptions);

  document.querySelectorAll(selector).forEach(el => observer.observe(el));
  return observer;
}

// Usage example
createLazyObserver("img[data-src]", (img) => {
  img.src = img.dataset.src;
  if (img.dataset.srcset) img.srcset = img.dataset.srcset;
  img.classList.add("loaded");
});
```

---

## 8. Framework Notes

**React / Next.js**
- Use a custom hook (`useInView`) or libraries like `react-intersection-observer`
- Remember to clean up with `unobserve` / `disconnect` in `useEffect`

**Vue**
- `vue-intersection-observer` or custom directive

**Plain HTML + JS**
- The examples above work directly

---

## 9. Testing Checklist

- [ ] Test with slow network (Chrome DevTools → Network → Slow 3G)
- [ ] Verify images start loading before they enter the viewport
- [ ] Confirm `unobserve` is called (no repeated callbacks)
- [ ] Check tall sections still trigger (avoid `threshold: 1`)
- [ ] Test on real mobile devices
- [ ] Ensure no layout shift when content loads
- [ ] Verify LCP image is **not** observed / lazy-loaded

---

## Summary – Recommended Usage on Bareilly Platform

| Use Case | Tool | `rootMargin` Suggestion |
| :--- | :--- | :--- |
| Standard images | Native `loading="lazy"` | — |
| Custom image lazy load | Intersection Observer | `250px 0px` |
| Map / 360 facade | Intersection Observer + click | `100px` |
| Infinite scroll / Load more | Intersection Observer | `300–500px` |
| Section animations | Intersection Observer | `0px 0px -40px 0px` |
| View tracking (analytics) | Intersection Observer | `threshold: 0.5` |

Intersection Observer is one of the most valuable browser APIs for modern, performant websites. Used correctly, it significantly improves both user experience and Core Web Vitals.

---

**Related documents**:
- [10-LAZY-LOADING-STRATEGIES.md](./10-LAZY-LOADING-STRATEGIES.md)
- [09-CORE-WEB-VITALS-OPTIMIZATION.md](./09-CORE-WEB-VITALS-OPTIMIZATION.md)
