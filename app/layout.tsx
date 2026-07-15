import type { Metadata } from "next";
import { Sora, Space_Grotesk } from "next/font/google";
import { AnimatedBackground } from "@/components/animated-background";
import { CursorSpotlight } from "@/components/cursor-spotlight";
import { LenisProvider } from "@/components/lenis-provider";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abhishek Singh | Software Developer",
  description:
    "Premium developer portfolio for Abhishek Singh, a software developer building modern React, Next.js, TypeScript, and Node.js products.",
  keywords: ["Abhishek Singh", "Software Developer", "React", "Next.js", "TypeScript", "Node.js"],
  authors: [{ name: "Abhishek Singh" }],
  openGraph: {
    title: "Abhishek Singh | Software Developer",
    description: "Modern product-minded software developer portfolio.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${sora.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-slate-950"
        >
          Skip to content
        </a>
        <LenisProvider />
        <AnimatedBackground />
        <CursorSpotlight />
        {children}
      </body>
    </html>
  );
}
