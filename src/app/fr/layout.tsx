import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";

export const metadata: Metadata = {
  title: "IDesign - Studio de Design Dentaire 3D",
  description: "Studio professionnel de design dentaire 3D et de développement de concepts par Implantaly",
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
