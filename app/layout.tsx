import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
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
  title: "AgriConnect | Premium SaaS Marketplace for Agriculture",
  description: "Connecting farmers and buyers with AI insights, real-time analytics, and secure trade pipelines.",
};

import { HeroCanvas } from "@/components/three/HeroCanvas";

import { Toaster } from "sonner";

import { PostHogProvider } from "@/components/providers/PostHogProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html
        lang="en"
        className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col relative overflow-x-hidden">
          <PostHogProvider>
            <div className="fixed inset-0 z-0 pointer-events-none opacity-100">
               <HeroCanvas />
            </div>
            <div className="relative z-10 flex flex-col flex-grow">
               {children}
            </div>
            <Toaster richColors position="top-right" />
          </PostHogProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
