
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.codecrest.in"),
  title: {
    default: "Codecrest Software Solutions | Custom Software Development",
    template: "%s | Codecrest",
  },
  description:
    "Codecrest Software Solutions builds custom software, ERP systems, school management platforms, e-commerce websites, and web and mobile applications.",
  keywords: [
    "Codecrest Software Solutions",
    "Software Development",
    "Web Development",
    "ERP Development",
    "Mobile App Development",
    "Custom Software",
  ],
  openGraph: {
    title: "Codecrest Software Solutions",
    description:
      "Building tomorrow's software, today. Explore our software development services.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}<Footer /></body>
    </html>
  );
}

