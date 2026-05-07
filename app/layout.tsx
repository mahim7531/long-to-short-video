import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import { AuthSync } from "@/components/auth-sync";



const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ClipAI — AI-Powered Long to Short Video Generator",
  description:
    "Transform your long-form videos into viral short clips in seconds using ClipAI. AI-powered scene detection, auto-captioning, and one-click export for TikTok, Reels & Shorts.",
  keywords: ["AI video", "short video", "TikTok clips", "video editor", "auto-captions"],
  openGraph: {
    title: "ClipAI — AI-Powered Long to Short Video Generator",
    description:
      "Transform your long-form videos into viral short clips in seconds. AI-powered scene detection, auto-captioning, and one-click export.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider appearance={{ baseTheme: dark }}>
      <html
        lang="en"
        className={cn(
          "dark h-full antialiased",
          geistSans.variable,
          geistMono.variable,
          inter.variable,
          "font-sans"
        )}
      >
        <body className="min-h-full flex flex-col bg-background text-foreground">
          <AuthSync />
          {children}
        </body>

      </html>
    </ClerkProvider>
  );
}

