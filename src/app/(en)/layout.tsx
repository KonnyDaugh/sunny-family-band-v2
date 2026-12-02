import type { Viewport } from "next";
import type { ReactNode } from "react";
import DocumentLayout from "@/components/layout/DocumentLayout";
import { getLocalizedMetadata } from "@/i18n/metadata";

export const metadata = getLocalizedMetadata("en");

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <DocumentLayout locale="en">{children}</DocumentLayout>;
}
