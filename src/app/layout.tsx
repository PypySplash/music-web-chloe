import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
  title: "我的音樂教室",
  description: "提供專業鋼琴、小提琴、大提琴教學",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW">
      <body
        className="${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen"
      >
        <Navbar />
        <main className="flex-grow container mx-auto px-4 py-8">
           {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
