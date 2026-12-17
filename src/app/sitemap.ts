import type { MetadataRoute } from "next";
import { site, navigation } from "@/config/site";
import { programs } from "@/data/content";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.domain) return [];
  const base = `https://${site.domain}`;
  const routes = ["/", ...navigation.map((item) => item.href), "/programs/", ...programs.map((item) => `/programs/${item.slug}/`), "/privacy-policy/", "/terms-and-conditions/"];
  return routes.map((route) => ({ url: `${base}${route}`, changeFrequency: "monthly", priority: route === "/" ? 1 : 0.6 }));
}
