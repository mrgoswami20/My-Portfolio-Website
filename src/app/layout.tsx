import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rohit Kumar Goswami | Data Analyst & AI Specialist",
  description: "Professional portfolio of Rohit Kumar Goswami, a Data Analyst & AI Specialist. M.Tech in AI & Data Science from IIT Patna (9.0 GPA), specialized in Generative AI, LLMs, Agentic AI, and Data Analytics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
