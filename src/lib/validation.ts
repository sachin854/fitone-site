import { site } from "@/config/site";

export function missingProductionConfig(): string[] {
  const missing: string[] = [];
  if (!site.domain) missing.push("Website domain");
  if (!site.phone) missing.push("Phone number");
  if (!site.whatsapp) missing.push("WhatsApp number");
  if (!site.email) missing.push("Email address");
  if (!site.address) missing.push("Full address");
  if (!site.mapsUrl) missing.push("Google Maps URL");
  if (site.hours.length === 0) missing.push("Verified weekly opening hours");
  return missing;
}
