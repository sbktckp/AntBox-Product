"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { update, useStore } from "@/lib/store";

export function Start() {
  const router = useRouter();
  const saved = useStore();
  const [limit, setLimit] = useState("5000");
  const valid = Number(limit) > 0;

  function start(e: React.FormEvent) {
    e.preventDefault();
    if (!valid) return;
    update((s) => ({ startedAt: s.startedAt ?? Date.now(), limit: Number(limit) }));
    router.push("/bill/INV-101");
  }

  return (
    <section className="start">
      <div>
      <h1>See why a bill is safe to approve, or isn’t</h1>
      <p className="lead">
        The copilot checks each supplier bill against its order, receipt and past payments, and shows you
        the lines it used. You make every decision.
      </p>
      <form onSubmit={start} className="card">
        <h2>Set one rule, then check a bill</h2>
        <label htmlFor="limit">Ask me twice before I approve anything above</label>
        <div className="money"><span>₹</span>
          <input id="limit" type="number" inputMode="numeric" min="1" required value={limit} onChange={(e) => setLimit(e.target.value)} />
        </div>
        <p className="hint">Five sample bills are loaded, so there’s nothing to connect or upload.</p>
        <button className="primary" disabled={!valid}>Check my first bill</button>
      </form>
      {saved?.startedAt && <button className="link" onClick={() => router.push("/queue")}>Go back to my bills</button>}
      </div>
      <figure className="sample">
        <div className="paper">
          <header><strong>Order 41</strong><span>8 Dec</span></header>
          <p>80 chairs at <mark>₹50</mark> each</p>
        </div>
        <div className="paper over">
          <header><strong>INV-107</strong><span>20 Dec</span></header>
          <p>Chair × 100 at <mark>₹60</mark></p>
          <p className="gap">₹800 above the agreed amount</p>
        </div>
        <figcaption>The two lines that disagree, side by side. This is one of the sample bills.</figcaption>
      </figure>
    </section>
  );
}
