import type { Metadata } from "next";
import { PortalExperience } from "@/components/portal-experience";

export const metadata:Metadata = { title: "Parent Portal Demo" };

export default function PortalPage() { return <PortalExperience />; }
