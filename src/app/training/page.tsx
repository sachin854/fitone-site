import type { Metadata } from "next";
import { ContentPage } from "@/components/site";
import { programs } from "@/data/content";
import Link from "next/link";
export const metadata: Metadata = { title: "Training" };
export default function Training() { return <div id="main-content"><ContentPage eyebrow="02 / SIGNATURE DISCIPLINES" title="FIND YOUR DISCIPLINE." intro="Training programmes are presented as a starting point. Confirm class format and schedule with FitZone Fitness before visiting."><div className="program-list">{programs.map((program, index) => <Link href={`/programs/${program.slug}/`} key={program.slug}><span className="mono">0{index + 1}</span><strong>{program.title}</strong><span>{program.duration} · {program.level}</span><span>{program.description}</span></Link>)}</div></ContentPage></div>; }
