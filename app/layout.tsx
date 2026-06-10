import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display"
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  title: "AK UGC | Doris Akimana",
  description:
    "Premium UGC creator portfolio for Doris Akimana, specializing in beauty, skincare, haircare, bath & body, and lifestyle content.",
  metadataBase: new URL("https://akugc.example"),
  openGraph: {
    title: "AK UGC | Doris Akimana",
    description:
      "Luxury UGC creator portfolio for beauty and lifestyle brands.",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "AK UGC | Doris Akimana",
    description:
      "Luxury UGC creator portfolio for beauty and lifestyle brands."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="bg-white text-ink dark:bg-stone-950 dark:text-stone-100">{children}</body>
    </html>
  );
}
