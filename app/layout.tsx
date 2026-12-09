import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gulab Textile | Crafted in India. Made for the World.",
  description: "Premium made-to-order textiles for global wholesale buyers.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

