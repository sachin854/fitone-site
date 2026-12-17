import type { Metadata } from "next";
import { ContentPage } from "@/components/site";
import { site } from "@/config/site";
export const metadata: Metadata = { title: "Contact FitZone Fitness" };
export default function Contact() { return <div id="main-content"><ContentPage eyebrow="VISIT THE GYM" title="YOUR TRAINING GROUND AWAITS." intro="Use confirmed FitZone Fitness contact details to plan a visit."><dl className="contact-dl"><div><dt>Address</dt><dd>{site.address || "Awaiting confirmation"}</dd></div><div><dt>Phone</dt><dd>{site.phone || "Awaiting confirmation"}</dd></div><div><dt>Email</dt><dd>{site.email || "Awaiting confirmation"}</dd></div><div><dt>Opening hours</dt><dd>{site.hours.length ? site.hours.map((item) => `${item.days} ${item.opens}–${item.closes}`).join(" · ") : "Awaiting confirmation"}</dd></div></dl></ContentPage></div>; }
