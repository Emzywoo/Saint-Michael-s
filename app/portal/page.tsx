import type { Metadata } from "next";
import { PortalExperience } from "@/components/portal-experience";

export const metadata:Metadata = { title: "School Portal" };

export default function PortalPage() { return <PortalExperience />; }
