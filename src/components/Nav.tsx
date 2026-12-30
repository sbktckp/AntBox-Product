"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Nav() {
  const path = usePathname();
  return (
    <header className="top">
      <Link href="/" className="brand">Invoice Review</Link>
      <nav>
        {[["/queue", "Bills"], ["/log", "Decision log"]].map(([href, label]) => (
          <Link key={href} href={href} aria-current={path.startsWith(href) ? "page" : undefined}>{label}</Link>
        ))}
      </nav>
    </header>
  );
}
