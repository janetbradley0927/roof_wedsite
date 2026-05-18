import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Peak Shield Roofing | Fast, Reliable Roof Repair & Replacement",
  description:
    "Peak Shield Roofing is your local roofing expert — offering fast, reliable roof repair, replacement, and storm damage services. Fully licensed & insured. Free inspections. Serving your community for over 10 years.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
