"use client";
import Link from "next/link";
import { bills, paidBills } from "@/lib/data";
import { review, rupees } from "@/lib/review";
import { useStore } from "@/lib/store";
import { OUTCOME } from "./labels";

export function Queue() {
  const s = useStore();
  if (!s) return <p className="loading">Loading your bills…</p>;
  const rows = bills.map((b) => ({ b, r: review(b, paidBills, s.corrections[b.id]), done: s.outcomes[b.id] }));
  const groups = [
    { title: "Needs your input", rows: rows.filter((x) => !x.done && x.r.status !== "ready") },
    { title: "Ready for approval", rows: rows.filter((x) => !x.done && x.r.status === "ready") },
    { title: "Decided", rows: rows.filter((x) => x.done) },
  ];
  return (
    <section>
      <h1>Bills</h1>
      {groups.filter((g) => g.rows.length).map((g) => (
        <div key={g.title} className="group">
          <h2>{g.title} <span className="count">{g.rows.length}</span></h2>
          <ul className="bills">
            {g.rows.map(({ b, r, done }) => (
              <li key={b.id}>
                <Link href={`/bill/${b.id}`}>
                  <span className="who"><strong>{b.supplier}</strong><small>{b.id}, {b.subject}</small></span>
                  <span className={`flag ${done ? "done" : r.status}`}>{done ? OUTCOME[done] : r.headline}</span>
                  <span className="amt">{r.billedTotal === null ? "Unreadable" : rupees(r.billedTotal)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
