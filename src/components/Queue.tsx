"use client";
import Link from "next/link";
import { bills, paidBills } from "@/lib/data";
import { atRisk, review, rupees } from "@/lib/review";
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
  const open = rows.filter((x) => !x.done);
  const risk = open.reduce((n, x) => n + atRisk(x.r), 0);
  const first = open[0];
  return (
    <section>
      <div className="queuehead">
        <div>
          <h1>{open.length ? `${open.length} ${open.length === 1 ? "bill" : "bills"} to decide` : "Every bill is decided"}</h1>
          <p>{risk > 0 ? `${rupees(risk)} looks overcharged or already paid.` : open.length ? "No overcharges found in what’s left." : "Your decisions and reasons are in the log."}</p>
        </div>
        {first ? <Link className="primary" href={`/bill/${first.b.id}`}>Review next bill</Link> : <Link className="primary" href="/log">See the decision log</Link>}
      </div>
      <progress max={rows.length} value={rows.length - open.length} aria-label="Bills decided" />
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
