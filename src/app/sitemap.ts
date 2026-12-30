import type { MetadataRoute } from "next";
import { PRIORITY_LOCALITIES, STARTER_LISTINGS } from "@/data/bareilly";
import { BAREILLY_BLOG_POSTS, BAREILLY_NEWS_ITEMS } from "@/data/editorial";
import { SITE_CONFIG } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url;

  const staticRoutes = [
    "/",
    "/bareilly/",
    "/properties/",
    "/post-property/",
    "/buy/",
    "/rent/",
    "/plots/",
    "/bda-schemes/",
    "/services/property-verification-bareilly/",
    "/circle-rates-bareilly/",
    "/news/",
    "/blog/",
    "/guides/",
    "/about/",
    "/contact/",
    "/privacy/",
    "/terms/",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date("2026-12-30"),
    changeFrequency: "weekly" as const,
    priority: path === "/" || path === "/bareilly/" ? 1.0 : 0.8,
  }));

  const localityRoutes = PRIORITY_LOCALITIES.map((loc) => ({
    url: `${base}/bareilly/${loc.slug}/`,
    lastModified: new Date("2026-12-30"),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const blogRoutes = BAREILLY_BLOG_POSTS.map((post) => ({
    url: `${base}/blog/${post.slug}/`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const newsRoutes = BAREILLY_NEWS_ITEMS.map((item) => ({
    url: `${base}/news/${item.slug}/`,
    lastModified: new Date(item.publishedAt),
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));

  const listingRoutes = STARTER_LISTINGS.filter(
    (l) => l.status === "active"
  ).map((listing) => ({
    url: `${base}/property/${listing.slug}/`,
    lastModified: new Date(listing.verifiedAt),
    changeFrequency: "daily" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...localityRoutes, ...blogRoutes, ...newsRoutes, ...listingRoutes];
}
