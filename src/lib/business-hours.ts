import { site } from "@/config/site";

export function getOpeningStatus(now = new Date()): "open" | "closed" | "unknown" {
  if (site.hours.length === 0) return "unknown";
  const local = new Intl.DateTimeFormat("en-GB", { timeZone: site.timezone, weekday: "long", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(now);
  const parts = Object.fromEntries(local.map((part) => [part.type, part.value]));
  const day = parts.weekday ?? "";
  if (site.holidays.some((holiday) => holiday.toLowerCase() === day.toLowerCase())) return "closed";
  const minutes = Number(parts.hour) * 60 + Number(parts.minute);
  const today = site.hours.filter((hours) => hours.days.toLowerCase().includes(day.toLowerCase()));
  return today.some(({ opens, closes }) => {
    const [oh, om] = opens.split(":").map(Number); const [ch, cm] = closes.split(":").map(Number);
    const start = oh * 60 + om; const end = ch * 60 + cm;
    return end < start ? minutes >= start || minutes < end : minutes >= start && minutes < end;
  }) ? "open" : "closed";
}
