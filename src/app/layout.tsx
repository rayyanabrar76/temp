import type { Metadata } from "next";
import { DM_Mono, Bebas_Neue, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Header from "@/components/ui/Header";
import SmoothScroll from "@/components/SmoothScroll";

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bebas",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["italic", "normal"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
 title: "Your Brand | Your Tagline Here",
description: "A short description of what your brand or company does. Keep it under 160 characters for SEO.",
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
    <html lang="en">
      <head>
        {/* ✅ Required for touch-action: manipulation to work on Android Chrome */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body
        className={`
          ${dmMono.variable} 
          ${bebasNeue.variable} 
          ${cormorant.variable} 
          antialiased 
          bg-white 
          selection:bg-black 
          selection:text-white
        `}
      >
        {/* Fixed background 3D scene — pointer-events: none set in globals.css */}
        <div id="canvas-container" />

        <SmoothScroll>
          {/* Navigation */}
          <Header />

          {/* Page content */}
          <main>
            {children}
          </main>
        </SmoothScroll>
      </body>
    </html>
  );
}