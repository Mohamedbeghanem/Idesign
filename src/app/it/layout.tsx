import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";

export const metadata: Metadata = {
  title: "IDesign - Studio di Design Dentale 3D",
  description: "Studio professionale di design dentale 3D e sviluppo di concetti di Implantaly",
};

export default function LocaleLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navigation />
      {children}
    </>
  );
}
