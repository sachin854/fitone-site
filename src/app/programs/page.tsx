import type { Metadata } from "next";
import { ContentPage } from "@/components/site";
import { programs } from "@/data/content";
import Link from "next/link";

export const metadata: Metadata = { title: "Training Programs", description: "Explore FitZone Fitness training disciplines." };
export default function Programs() {
  return <div id="main-content"><ContentPage eyebrow="SIGNATURE DISCIPLINES" title="FIND YOUR DISCIPLINE." intro="Explore the training formats in the FitZone Fitness programme menu."><div className="program-list">{programs.map((program, index) => <Link href={`/programs/${program.slug}/`} key={program.slug}><span className="mono">0{index + 1}</span><strong>{program.title}</strong><span>{program.duration} · {program.level}</span><span>{program.description}</span></Link>)}</div></ContentPage></div>;
}
