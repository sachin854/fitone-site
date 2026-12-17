import { readFileSync } from "node:fs";
import { resolve } from "node:path";
const path = resolve("src/config/site.ts");
const config = readFileSync(path, "utf8");
const required = ["domain", "phone", "whatsapp", "email", "address", "mapsUrl"];
const missing = required.filter((key) => new RegExp(`${key}:\\s*\"\"`).test(config));
if (!/hours:\s*\[[^\]]+\]/s.test(config)) missing.push("verified opening hours");
if (!/assetStatus:\s*\"verified\"/.test(config)) missing.push("verified logo, gym photography, trainer portraits and certificates");
if (missing.length) {
  console.error("FitOne pre-launch configuration is incomplete:");
  missing.forEach((item) => console.error(`- ${item}`));
  process.exitCode = 1;
} else {
  console.log("FitOne configuration includes required launch information.");
}
