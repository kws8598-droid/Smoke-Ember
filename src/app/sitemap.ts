import type { MetadataRoute } from "next";
import { recipes, wisdom } from "@/lib/data";

// Google indexing (Jan 1, 2027): every public page under the real
// domain, so Google stops treating the Vercel address as the site.
const SITE = "https://smoke-and-ember.com";

const STATIC_ROUTES = [
  "", "/recipes", "/desserts", "/ask", "/bourbon", "/breads",
  "/appetizers", "/drinks", "/fish", "/wild-game", "/wisdom",
  "/calculator", "/temp-chart", "/guide", "/tips", "/videos",
  "/christmas", "/friends-and-family", "/competitions",
  "/flavor-profiles", "/about", "/contact", "/privacy", "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${SITE}${route}`,
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
  const recipePages: MetadataRoute.Sitemap = recipes.map((r) => ({
    url: `${SITE}${r.protein === "desserts" ? "/desserts/" : "/recipes/"}${r.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  const wisdomPages: MetadataRoute.Sitemap = wisdom.map((w) => ({
    url: `${SITE}/wisdom/${w.slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  return [...staticPages, ...recipePages, ...wisdomPages];
}
