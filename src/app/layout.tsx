import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "latin-ext"], display: "swap" });

export const metadata: Metadata = {
  title: "Hope Foundation - Transforming Lives Together",
  description: "Empowering orphan girls and widows in Pakistan through education and skills development. Supporting 50,000+ lives with 98% impact rate.",
  keywords: ["NGO", "charity", "Pakistan", "education", "orphan", "widow", "donation", "crowdfunding"],
  authors: [{ name: "Hope Foundation" }],
  creator: "Hope Foundation",
  openGraph: {
    title: "Hope Foundation - Transforming Lives Together",
    description: "Empowering orphan girls and widows in Pakistan",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#10b981" },
    { media: "(prefers-color-scheme: dark)", color: "#047857" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
