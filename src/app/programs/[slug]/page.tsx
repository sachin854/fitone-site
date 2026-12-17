import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProgramPage } from "@/components/site";
import { programs } from "@/data/content";

export const dynamicParams = false;
export function generateStaticParams() { return programs.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const program = programs.find((item) => item.slug === slug);
  return { title: program?.title ?? "Training Program", description: program?.description };
}
export default async function ProgramDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; if (!programs.some((item) => item.slug === slug)) notFound();
  return <div id="main-content"><ProgramPage slug={slug} /></div>;
}
