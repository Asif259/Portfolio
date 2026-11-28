import type { Metadata } from "next";
import { Bricolage_Grotesque, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Ashraful Asif | Full-Stack Developer & Software Engineer",
  description:
    "Full-Stack Developer, Frontend Engineer, and Coding Instructor specializing in Next.js, React, TypeScript, Node.js, and PostgreSQL.",
  keywords: [
    "Ashraful Asif",
    "Moh. Asraful Hasan Asif",
    "Full-Stack Developer",
    "Frontend Engineer",
    "Next.js",
    "TypeScript",
    "React",
    "Portfolio",
  ],
};

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${hanken.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link rel="shortcut icon" type="image/x-icon" href="/img/asif.jpg" />
        <link rel="preload" as="image" type="image/webp" imageSrcSet="/hero-800.webp 800w, /hero-1600.webp 1600w, /hero.webp 2752w" imageSizes="100vw" fetchPriority="high" />
        <link rel="preconnect" href="https://cdn.sanity.io" />
      </head>
      <body className="bg-black text-white antialiased selection:bg-[#E3A832] selection:text-black">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
