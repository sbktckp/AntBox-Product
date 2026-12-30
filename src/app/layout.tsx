import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import { Nav } from "@/components/Nav";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  title: "Invoice Review Copilot",
  description: "A prototype that shows the evidence behind every invoice decision.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={figtree.className}>
      <body>
        <Nav />
        <main>{children}</main>
        <footer>Prototype with made-up bills and mocked AI output. Your progress stays in this browser.</footer>
      </body>
    </html>
  );
}
