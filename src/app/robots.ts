import type { MetadataRoute } from "next";
import { site } from "@/config/site";
export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: site.domain ? "/" : "", disallow: site.domain ? undefined : "/" }, sitemap: site.domain ? `https://${site.domain}/sitemap.xml` : undefined };
}
