import type { MetadataRoute } from "next";

// Google indexing (Jan 1, 2027): point crawlers at the real domain.
// smoke-and-ember.com is canonical; the old Vercel address is not.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/login", "/reset-password", "/saved", "/api/"],
    },
    sitemap: "https://smoke-and-ember.com/sitemap.xml",
    host: "https://smoke-and-ember.com",
  };
}
