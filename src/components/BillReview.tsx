"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { bills, paidBills } from "@/lib/data";
import { review, rupees } from "@/lib/review";
import { record, update, useStore } from "@/lib/store";
import type { Bill, Correction, Line, LogKind, Outcome } from "@/lib/types";
import { OUTCOME } from "./labels";

type Ask = { title: string; hint: string; button: string; run: (reason: string) => void };

export function BillReview({ bill }: { bill: Bill }) {
  const s = useStore();
  const [cited, setCited] = useState<string | null>(null);
  const [ask, setAsk] = useState<Ask | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [rate, setRate] = useState("");
  const ready = s !== null;

  useEffect(() => {
    if (ready) update((x) => (x.startedAt && !x.firstResultAt ? { firstResultAt: Date.now() } : {}));
  }, [ready]);

  if (!s) return <p className="loading">Checking the bill…</p>;

  const fix = s.corrections[bill.id] ?? {};
  const r = review(bill, paidBills, fix);
  const outcome = s.outcomes[bill.id];
  const next = bills.find((b) => b.id !== bill.id && !s.outcomes[b.id]);
  const seconds = s.startedAt && s.firstResultAt ? Math.max(1, Math.round((s.firstResultAt - s.startedAt) / 1000)) : null;

  const decide = (o: Outcome, action: string, kind: LogKind, reason?: string) => {
    record({ billId: bill.id, action, suggestion: r.suggestion, kind, reason }, (x) => ({ outcomes: { ...x.outcomes, [bill.id]: o } }));
    setAsk(null);
    setConfirming(false);
  };
  const correct = (c: Correction, action: string, kind: LogKind, reason?: string) => {
    record({ billId: bill.id, action, suggestion: r.suggestion, kind, reason }, (x) => ({ corrections: { ...x.corrections, [bill.id]: { ...x.corrections[bill.id], ...c } } }));
    setAsk(null);
  };
  const reopen = () =>
    record({ billId: bill.id, action: "Reopened the bill", suggestion: r.suggestion, kind: "reopened" }, (x) => {
      const outcomes = { ...x.outcomes };
      const corrections = { ...x.corrections };
      delete outcomes[bill.id];
      delete corrections[bill.id];
      return { outcomes, corrections };
    });
  const approve = () => decide("approved", `Approved ${rupees(r.billedTotal ?? 0)}`, Object.keys(fix).length ? "note" : "kept");
  const cite = (id: string) => {
    setCited(id);
    document.getElementById(`src-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  };
  const hold = (kind: LogKind) =>
    setAsk({ title: "Why are you holding this bill?", hint: "For example: waiting for the event lead to confirm", button: "Keep on hold", run: (x) => decide("held", "Kept on hold", kind, x) });

  return (
    <section>
      <Link href="/queue" className="back">All bills</Link>
      <div className="billhead">
        <div><h1>{bill.supplier}</h1><p>{bill.id}, {bill.subject}</p></div>
        <strong className="total">{r.billedTotal === null ? "Total unreadable" : rupees(r.billedTotal)}</strong>
      </div>
      {bill.id === "INV-101" && seconds !== null && !outcome && s.log.length === 0 && (
        <p className="first">Your first result took {seconds} {seconds === 1 ? "second" : "seconds"}.</p>
      )}

      <div className="split">
        <div>
          <div className={`verdict ${outcome ? "done" : r.status}`} role="status">
            <h2>{outcome ? OUTCOME[outcome] : r.headline}</h2>
            <p>{outcome === "approved" ? "Review complete. Payment still needs approval from the person who releases money." : outcome ? "This is saved in the decision log. Other bills can move ahead." : r.why}</p>
          </div>

          {!outcome && r.status === "unreadable" && (
            <form className="card" onSubmit={(e) => { e.preventDefault(); correct({ billedRate: Number(rate) }, `Entered a rate of ${rupees(Number(rate))}`, "asked"); }}>
              <label htmlFor="rate">What rate does the bill charge for each banner?</label>
              <div className="money"><span>₹</span><input id="rate" type="number" inputMode="decimal" min="1" step="any" required value={rate} onChange={(e) => setRate(e.target.value)} /></div>
              <p className="hint">Check with the supplier if you can’t read it either. The order says ₹450, but the bill may differ.</p>
              <button className="primary">Check with this rate</button>
              <button type="button" className="plain" onClick={() => hold("note")}>Keep on hold</button>
            </form>
          )}

          {!outcome && r.status === "conflict" && (
            <div className="card">
              <h3>Choose the approval that applies</h3>
              {bill.rateOptions?.map((o) => (
                <div className="option" key={o.source}>
                  <div><button className="cite" onClick={() => cite(o.source)}>{o.source}</button><p>{o.label}</p></div>
                  <button className="plain" onClick={() => correct({ rateSource: o.source }, `Chose ${o.source} at ${rupees(o.rate)}`, "asked")}>Use {rupees(o.rate)}</button>
                </div>
              ))}
              <button className="link" onClick={() => hold("note")}>I’m not sure. Keep on hold</button>
            </div>
          )}

          {r.expectedTotal !== null && (
            <div className="card">
              <Lines title="What was agreed" lines={r.expected} total={r.expectedTotal} cited={cited} cite={cite} />
              <Lines title="What was billed" lines={r.billed} total={r.billedTotal} cited={cited} cite={cite} />
              <p className="received">{bill.received} received <button className="cite" onClick={() => cite(bill.receiptSource)}>{bill.receiptSource}</button></p>
              {r.match && <p className="received">Paid on {r.match.paidOn} <button className="cite" onClick={() => cite(r.match!.id)}>{r.match.id}</button></p>}
            </div>
          )}

          {!outcome && !ask && !confirming && r.status !== "unreadable" && r.status !== "conflict" && (
            <div className="actions">
              {r.status === "ready" && <>
                <button className="primary" onClick={() => ((r.billedTotal ?? 0) > s.limit ? setConfirming(true) : approve())}>Approve {rupees(r.billedTotal ?? 0)}</button>
                <button className="plain" onClick={() => hold("changed")}>I disagree, hold it</button>
              </>}
              {r.status === "mismatch" && <>
                <button className="primary" onClick={() => decide("returned", "Requested a revised bill", "kept")}>Request a revised bill</button>
                <button className="plain" onClick={() => setAsk({ title: "Who approved the different amount?", hint: "For example: Priya confirmed ₹60 for all chairs by email on 18 Dec", button: "Attach approval", run: (x) => correct({ approvalReason: x }, "Attached an approval for the difference", "changed", x) })}>It was approved</button>
                <button className="plain" onClick={() => hold("note")}>Keep on hold</button>
              </>}
              {r.status === "short" && <button className="primary" onClick={() => hold("kept")}>Keep on hold</button>}
              {r.status === "duplicate" && <>
                <button className="primary" onClick={() => decide("rejected", "Rejected as a duplicate", "kept")}>Reject as duplicate</button>
                <button className="plain" onClick={() => setAsk({ title: "What makes this a separate job?", hint: "For example: a second van made a separate trip that day", button: "Mark as separate", run: (x) => correct({ distinctReason: x }, "Marked as a separate job", "changed", x) })}>It’s a separate job</button>
              </>}
            </div>
          )}

          {ask && !outcome && <ReasonForm key={ask.title} ask={ask} cancel={() => setAsk(null)} />}

          {confirming && !outcome && (
            <div className="card confirm">
              <h3>Approve {rupees(r.billedTotal ?? 0)} to {bill.supplier}?</h3>
              <p>This is above your {rupees(s.limit)} limit. Approving sends it to the person who releases payment. The copilot can’t pay it.</p>
              <button className="primary" autoFocus onClick={approve}>Yes, approve {rupees(r.billedTotal ?? 0)}</button>
              <button className="plain" onClick={() => setConfirming(false)}>Go back</button>
            </div>
          )}

          {outcome && (
            <div className="actions">
              {next ? <Link className="primary" href={`/bill/${next.id}`}>Review next bill</Link> : <Link className="primary" href="/log">See the decision log</Link>}
              {next && <Link className="plain" href="/log">See the decision log</Link>}
              <button className="plain" onClick={reopen}>Reopen this bill</button>
            </div>
          )}
        </div>

        <aside aria-label="Source documents">
          <h2>Source documents</h2>
          {bill.docs.map((d) => (
            <article className="doc" key={d.id}>
              <header><strong>{d.title}</strong><span>{d.date}</span></header>
              {d.rows.map((row) => (
                <p key={row.id} id={`src-${row.id}`} className={`${cited === row.id ? "hit" : ""} ${row.smudged ? "smudged" : ""}`}>{row.text}</p>
              ))}
            </article>
          ))}
        </aside>
      </div>
    </section>
  );
}

function Lines({ title, lines, total, cited, cite }: { title: string; lines: Line[]; total: number | null; cited: string | null; cite: (id: string) => void }) {
  return (
    <table>
      <caption>{title}</caption>
      <tbody>
        {lines.map((l) => (
          <tr key={l.item}>
            <td>{l.item}
              {l.source === "Entered by you" ? <span className="entered">{l.source}</span> : <button className="cite" aria-pressed={cited === l.source} onClick={() => cite(l.source)}>{l.source}</button>}
            </td>
            <td>{l.rate === null ? `${l.qty} × ?` : `${l.qty} × ${rupees(l.rate)}`}</td>
            <td>{l.rate === null ? "?" : rupees(l.qty * l.rate)}</td>
          </tr>
        ))}
        <tr className="sum"><td>Total</td><td /><td>{total === null ? "?" : rupees(total)}</td></tr>
      </tbody>
    </table>
  );
}

function ReasonForm({ ask, cancel }: { ask: Ask; cancel: () => void }) {
  const [text, setText] = useState("");
  const input = useRef<HTMLTextAreaElement>(null);
  useEffect(() => input.current?.focus(), []);
  return (
    <form className="card" onSubmit={(e) => { e.preventDefault(); if (text.trim()) ask.run(text.trim()); }}>
      <label htmlFor="reason">{ask.title}</label>
      <textarea id="reason" ref={input} rows={3} required value={text} onChange={(e) => setText(e.target.value)} />
      <p className="hint">{ask.hint}. This is saved with the original suggestion.</p>
      <button className="primary" disabled={!text.trim()}>{ask.button}</button>
      <button type="button" className="plain" onClick={cancel}>Cancel</button>
    </form>
  );
}
