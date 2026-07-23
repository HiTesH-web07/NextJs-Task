import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "PeopleDeck - HR made boring (in a good way)",
  description: "PeopleDeck is a people operations platform for growing teams - employee records, attendance and a directory your HR team will actually use.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans bg-white text-slate-800`}>
        {children}
      </body>
    </html>
  );
}
