import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import clsx from "clsx";
import { SmoothScroll } from "@/components/SmoothScroll";
import Scene from "@/components/canvas/Scene";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Intellisync | The Solo Studio",
  description: "Crafting intentional digital experiences, one venture at a time.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <body
        className={clsx(
          inter.variable,
          outfit.variable,
          "antialiased bg-background text-foreground font-sans selection:bg-primary/20 selection:text-primary overflow-x-hidden"
        )}
      >
        <SmoothScroll>
          <Scene />
          <main className="relative z-10 w-full min-h-screen">
            {children}
          </main>
        </SmoothScroll>
      </body>
    </html>
  );
}
