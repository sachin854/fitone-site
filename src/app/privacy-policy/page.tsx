import type { Metadata } from "next";
import { ContentPage } from "@/components/site";
export const metadata: Metadata = { title: "Privacy Policy" };
export default function Privacy() { return <div id="main-content"><ContentPage eyebrow="POLICY" title="PRIVACY POLICY." intro="This draft must be reviewed and completed by FitZone Fitness before publication."><p>The website does not submit enquiry details to a server or save form details in browser storage. When a visitor chooses WhatsApp, the message and number are passed to WhatsApp so the visitor can review and send the enquiry. Replace this draft with FitZone Fitness’s approved privacy notice and contact details before launch.</p></ContentPage></div>; }
