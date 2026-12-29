import type { ReactNode } from "react";
import { Footer, Header } from "@/components/shell";

export default function SchoolLayout({children}: {children:ReactNode}) {
  return <><Header /><main id="main" tabIndex={-1}>{children}</main><Footer /></>;
}
