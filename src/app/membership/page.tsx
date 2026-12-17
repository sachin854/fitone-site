import type { Metadata } from "next";
import { ContentPage } from "@/components/site";
import { plans } from "@/data/content";
export const metadata: Metadata = { title: "Membership" };
export default function Membership() { return <div id="main-content"><ContentPage eyebrow="MEMBERSHIP PASSES" title="CHOOSE YOUR COMMITMENT." intro="Membership names and pricing shown here are design concepts. Confirm current plans, prices, tax and terms directly with FitZone Fitness."><div className="plan-grid">{plans.map((plan) => <article className={`plan-pass ${plan.tone}`} key={plan.id}><span className="mono">{plan.name}</span><strong className="pass-price">Price to be confirmed</strong><span>{plan.description}</span></article>)}</div></ContentPage></div>; }
