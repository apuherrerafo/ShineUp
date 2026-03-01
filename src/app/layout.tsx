import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ShineUP | Premier Cleaning Services in Columbus, OH",
  description: "Professional Airbnb turnover, residential, and commercial cleaning services. Book your trusted cleaning partner in Columbus today.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <head>
        {/* Preload hero video so it starts loading immediately */}
        <link rel="preload" href="/videos/shineup-ar-hero.mp4" as="video" type="video/mp4" />
      </head>
      <body className={inter.className}>
        <div className="flex min-h-screen flex-col bg-background text-foreground">
          <Navbar />
          <main className="min-h-screen flex-grow pt-16">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
