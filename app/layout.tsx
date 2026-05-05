import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Malermeisterin Junghans Leipzig – Maler & Tapezierarbeiten",
  description:
    "Ihr kompetenter Dienstleister in Leipzig für Malerarbeiten, Tapezieren, Wandgestaltung, Farbberatung und Fassadengestaltung. 25+ Jahre Erfahrung.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
