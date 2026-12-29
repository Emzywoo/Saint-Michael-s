import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/manrope";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./globals.css";

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL || "st-michaels-okpanam.vercel.app";
const description = "An independent website proposal for St. Michael the Archangel Nursery and Primary School in Okpanam, Delta State. Explore learning, admissions and a sample parent portal.";

export const metadata: Metadata = {
  metadataBase: new URL("https://" + siteUrl),
  title: { default: "St. Michael’s School, Okpanam | Website Proposal", template: "%s · St. Michael’s School" },
  description,
  robots: { index: false, follow: false },
  openGraph: { title: "St. Michael’s School, Okpanam", description, type: "website", locale: "en_NG" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({children}: {children:ReactNode}) {
  return <html lang="en-NG"><body>{children}</body></html>;
}
