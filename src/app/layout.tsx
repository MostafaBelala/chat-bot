import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Kufi_Arabic } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { GeneralContextProvider } from "@/store/general";

// Initialize Geist Sans font
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Initialize Geist Mono font
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Initialize Noto Kufi Arabic font for the main UI
const notoKufi = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  variable: "--font-noto-kufi",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Motors Sooq - Premium Car Marketplace",
  description: "AI-powered platform for buying and selling cars in the region.",
  keywords: ["Motors Sooq", "Cars", "Marketplace", "Next.js", "AI Chatbot"],
  authors: [{ name: "Motors Sooq Team" }],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Set language to Arabic and direction to Right-to-Left (RTL)
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} ${notoKufi.variable} antialiased bg-background text-foreground`}
      >
        <GeneralContextProvider>{children}</GeneralContextProvider>
        <Toaster />
      </body>
    </html>
  );
}
