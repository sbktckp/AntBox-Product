"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Nav() {
  const path = usePathname();
  return (
    <header className="top">
      <Link href="/" className="brand">
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
          <path d="M5 1h14v21l-3.5-2.2L12 22l-3.500-2.2L5 22z" fill="#fff" />
          <path d="M8 5h8v2H8z" fill="#8fa39e" />
          <path d="M2 10h20v4.500H2z" fill="#ffd84d" />
        </svg>
        Invoice Review</Link>
      <nav>
        {[["/queue", "Bills"], ["/log", "Decision log"]].map(([href, label]) => (
          <Link key={href} href={href} aria-current={path.startsWith(href) ? "page" : undefined}>{label}</Link>
        ))}
      </nav>
    </header>
  );
}
