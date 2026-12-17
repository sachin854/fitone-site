import type { MetadataRoute } from "next";
import { withBasePath } from "@/lib/paths";
export const dynamic = "force-static";
export default function manifest(): MetadataRoute.Manifest { return { name: "FITZONE FITNESS", short_name: "FITZONE FITNESS", description: "The Human Performance Experience", start_url: withBasePath("/"), display: "standalone", background_color: "#060707", theme_color: "#060707", icons: [{ src: withBasePath("/icon.svg"), sizes: "any", type: "image/svg+xml" }] }; }
