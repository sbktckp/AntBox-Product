import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import { Nav } from "@/components/Nav";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin", "latin-ext"] });

const description = "See the exact line that makes a supplier bill safe to approve, or not.";

export const metadata: Metadata = {
  metadataBase: new URL("https://antbox-product.vercel.app"),
  title: { default: "Invoice Review Copilot", template: "%s | Invoice Review Copilot" },
  description,
  openGraph: { title: "Invoice Review Copilot", description, siteName: "Invoice Review Copilot", type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#17302f" };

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
