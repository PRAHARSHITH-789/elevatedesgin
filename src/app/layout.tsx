import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ElevateDesign | Modern Digital Agency",
  description: "We are a top-tier digital design agency crafting beautiful and functional digital experiences for modern brands. Specializing in UI/UX, Web Development, and Branding.",
  keywords: ["Design Agency", "UI/UX", "Web Development", "Branding", "Digital Marketing", "Next.js"],
  authors: [{ name: "ElevateDesign Team" }],
  openGraph: {
    title: "ElevateDesign | Modern Digital Agency",
    description: "Crafting beautiful and functional digital experiences for modern brands.",
    url: "https://elevatedesign.agency",
    siteName: "ElevateDesign",
    images: [
      {
        url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "ElevateDesign Agency",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="scroll-smooth"
    >
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}>
        <Navbar />
        <div className="flex-1">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
