import type { Metadata } from "next";
import { TrainersPage } from "@/components/site";
export const metadata: Metadata = { title: "Coaches" };
export default function Coaches() { return <div id="main-content"><TrainersPage /></div>; }
