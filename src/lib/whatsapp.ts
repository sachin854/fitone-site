import { site } from "@/config/site";

export type Enquiry = {
  type: string;
  name?: string;
  goal?: string;
  plan?: string;
  duration?: string;
  trainer?: string;
  time?: string;
  date?: string;
  price?: string;
  message?: string;
};

export function formatWhatsAppNumber(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15 ? digits : null;
}

export function createEnquiryMessage(enquiry: Enquiry): string {
  const name = enquiry.name?.trim() || "Visitor";
  const lines = [`Hello ${site.name} Team!`, "", `I am interested in ${enquiry.type.toLowerCase()}.`, `Name: ${name}`];
  const optional = [
    ["Fitness goal", enquiry.goal], ["Membership", enquiry.plan], ["Duration", enquiry.duration],
    ["Price", enquiry.price], ["Trainer", enquiry.trainer], ["Preferred time", enquiry.time], ["Preferred date", enquiry.date],
  ] as const;
  optional.forEach(([label, value]) => { if (value?.trim()) lines.push(`${label}: ${value.trim()}`); });
  if (enquiry.message?.trim()) lines.push(`Message: ${enquiry.message.trim()}`);
  lines.push("", "Please share further details. Thank you.");
  return lines.join("\n");
}

export function whatsappUrl(enquiry: Enquiry): string | null {
  const number = formatWhatsAppNumber(site.whatsapp);
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(createEnquiryMessage(enquiry))}`;
}
