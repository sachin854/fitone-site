export const site: {
  name: string; tagline: string; description: string; domain: string; timezone: string; currency: string;
  phone: string; whatsapp: string; email: string; address: string; city: string; mapsUrl: string;
  latitude: number | null; longitude: number | null;
  social: { instagram: string; facebook: string; youtube: string };
  hours: Array<{ days: string; opens: string; closes: string }>;
  holidays: string[];
  specialHolidays: Array<{ date: string; label: string; closed: boolean }>;
  assetStatus: "concept" | "verified";
} = {
  name: "FITZONE FITNESS",
  tagline: "One body. One mind. One mission.",
  description: "A human performance experience. Strength is earned. Confidence is built.",
  domain: "",
  timezone: "Asia/Kolkata",
  currency: "INR",
  phone: "",
  whatsapp: "",
  email: "",
  address: "",
  city: "",
  mapsUrl: "",
  latitude: null as number | null,
  longitude: null as number | null,
  social: { instagram: "", facebook: "", youtube: "" },
  hours: [] as Array<{ days: string; opens: string; closes: string }>,
  holidays: [] as string[],
  specialHolidays: [] as Array<{ date: string; label: string; closed: boolean }>,
  assetStatus: "concept" as "concept" | "verified",
  // Replace all empty values with owner-verified details before launch.
};

export const navigation = [
  { label: "Experience", href: "/experience/" },
  { label: "Training", href: "/training/" },
  { label: "Coaches", href: "/coaches/" },
  { label: "Membership", href: "/membership/" },
  { label: "Results", href: "/results/" },
  { label: "Contact", href: "/contact/" },
];
