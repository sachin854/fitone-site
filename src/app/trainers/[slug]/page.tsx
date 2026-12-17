import type { Metadata } from "next";
import { TrainerPage } from "@/components/site";
export const dynamicParams = false;
const placeholderSlugs = ["coach-1", "coach-2", "coach-3", "coach-4"];
export function generateStaticParams() { return placeholderSlugs.map((slug) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; return { title: `Coach ${slug}` }; }
export default async function CoachProfile({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; return <div id="main-content"><TrainerPage slug={slug} /></div>; }
