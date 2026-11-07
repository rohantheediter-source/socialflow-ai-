import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SocialPilot AI — All-in-One AI Social Media Manager & Growth Analyzer",
  description: "Manage multi-platform social media accounts, diagnose why your accounts are not growing, generate high-converting content, automate scheduling, and accelerate audience growth with AI.",
  keywords: ["Social Media Management", "AI Content Studio", "Social Media Growth Analyzer", "Instagram Scheduler", "LinkedIn Growth", "AI Social Pilot"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} dark`}>
      <body className="min-h-screen bg-[#090D16] text-slate-100 antialiased selection:bg-[#00F59B]/20 selection:text-[#00F59B]">
        {children}
      </body>
    </html>
  );
}
