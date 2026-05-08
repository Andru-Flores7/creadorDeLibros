import type { Metadata } from "next";
import { Inter, Outfit, Playfair_Display, Lora } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const lora = Lora({ subsets: ["latin"], variable: "--font-lora" });

export const metadata: Metadata = {
  title: "Lumina Author | Professional AI Ebook Editor",
  description: "Create, format, and export professional ebooks automatically with AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${outfit.variable} ${playfair.variable} ${lora.variable} font-inter`}>
        {children}
      </body>
    </html>
  );
}
