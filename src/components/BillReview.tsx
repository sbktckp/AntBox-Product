"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { bills, paidBills } from "@/lib/data";
import { checks, compare, review, rupees } from "@/lib/review";
import { record, update, useStore } from "@/lib/store";
import type { Bill, Comparison, Correction, Line, LogKind, Outcome } from "@/lib/types";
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

  const position = bills.findIndex((b) => b.id === bill.id);
  const rows = compare(r);
  const text = (id: string) => bill.docs.flatMap((d) => d.rows).find((x) => x.id === id)?.text;
  // Mark the lines behind the problem before the reviewer has to look for them.
  const focus = new Set<string>(
    r.status === "mismatch" ? rows.filter((x) => x.diff).flatMap((x) => [x.agreed?.source ?? "", x.billed?.source ?? ""])
      : r.status === "conflict" ? bill.rateOptions?.map((o) => o.source)
      : r.status === "duplicate" ? [r.match!.id, r.billed[0].source]
      : r.status === "unreadable" ? bill.billed.map((l) => l.source)
      : r.status === "short" ? [bill.receiptSource] : [],
  );

  return (
    <section>
      <div className="crumbs">
        <Link href="/queue" className="back">All bills</Link>
        <ol className="steps" aria-label={`Bill ${position + 1} of ${bills.length}`}>
          {bills.map((b) => (
            <li key={b.id}>
              <Link href={`/bill/${b.id}`} title={`${b.id}, ${b.supplier}`} aria-label={`${b.id}, ${s.outcomes[b.id] ? "decided" : "not decided"}`} aria-current={b.id === bill.id ? "step" : undefined} className={s.outcomes[b.id] ? "past" : ""} />
            </li>
          ))}
        </ol>
      </div>
      <div className="billhead">
        <div><h1>{bill.supplier}</h1><p>{bill.id}, {bill.subject}</p></div>
        <strong className="total">{r.billedTotal === null ? "Total unreadable" : rupees(r.billedTotal)}</strong>
      </div>

      <div className="split">
        <div>
          <div className={`verdict ${outcome ? "done" : r.status}`}>
            <div role="status">
              <h2>{outcome ? OUTCOME[outcome] : r.headline}</h2>
              <p>{outcome === "approved" ? "Review complete. Payment still needs approval from the person who releases money." : outcome ? "This is saved in the decision log. Other bills can move ahead." : r.why}</p>
              {bill.id === "INV-101" && seconds !== null && !outcome && s.log.length === 0 && (
                <p className="first">Your first result took {seconds} {seconds === 1 ? "second" : "seconds"}.</p>
              )}
            </div>

            {!outcome && !ask && r.status === "unreadable" && (
              <form className="answer" onSubmit={(e) => { e.preventDefault(); correct({ billedRate: Number(rate) }, `Entered a rate of ${rupees(Number(rate))}`, "asked"); }}>
                <ul className="readable">
                  <li><b>I can read</b> {r.billed[0].qty} banners</li>
                  <li><b>I can’t read</b> the price of each banner, or the total</li>
                </ul>
                <label htmlFor="rate">If you have a clear copy, what price does it show for each banner?</label>
                <div className="money"><span>₹</span><input id="rate" type="number" inputMode="decimal" min="1" step="any" required value={rate} onChange={(e) => setRate(e.target.value)} /></div>
                <p className="hint">The order says ₹450, but the bill may charge something else.</p>
                <div className="actions">
                  <button className="primary">Check with this rate</button>
                  <button type="button" className="plain" onClick={() => decide("copy", "Asked the supplier for a clearer copy", "asked")}>I don’t have one. Ask the supplier</button>
                  <button type="button" className="plain" onClick={() => hold("note")}>Keep on hold</button>
                </div>
              </form>
            )}

            {!outcome && !ask && r.status === "conflict" && (
              <div className="answer">
                <div className="options">
                  {bill.rateOptions?.map((o) => (
                    <button className="option" key={o.source} onClick={() => correct({ rateSource: o.source }, `Chose ${o.source} at ${rupees(o.rate)}`, "asked")}>
                      <strong>Use {rupees(o.rate)}</strong><span>{o.source}</span><q>{text(o.source)}</q>
                    </button>
                  ))}
                </div>
                <button className="link" onClick={() => hold("note")}>I’m not sure. Keep on hold</button>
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
              <div className="answer">
                <h3>Approve {rupees(r.billedTotal ?? 0)} to {bill.supplier}?</h3>
                <p>This is above your {rupees(s.limit)} limit. Approving sends it to the person who releases payment. The copilot can’t pay it.</p>
                <div className="actions">
                  <button className="primary" autoFocus onClick={approve}>Yes, approve {rupees(r.billedTotal ?? 0)}</button>
                  <button className="plain" onClick={() => setConfirming(false)}>Go back</button>
                </div>
              </div>
            )}

            {outcome && (
              <div className="actions">
                {next ? <Link className="primary" href={`/bill/${next.id}`}>Review next bill</Link> : <Link className="primary" href="/log">See the decision log</Link>}
                <button className="plain" onClick={reopen}>Reopen this bill</button>
              </div>
            )}
          </div>

          {r.status !== "conflict" && (
            <div className="compare">
              <h2>Agreed against billed</h2>
              {rows.map((row) => <CompareRow key={row.item} row={row} text={text} cite={cite} />)}
              <div className="row sum">
                <strong>Total</strong>
                <div><b>{r.expectedTotal === null ? "?" : rupees(r.expectedTotal)}</b></div>
                <div><b>{r.billedTotal === null ? "?" : rupees(r.billedTotal)}</b></div>
                <Diff value={r.billedTotal === null || r.expectedTotal === null ? null : r.billedTotal - r.expectedTotal} />
              </div>
            </div>
          )}

          <h2 className="checkhead">What the copilot checked</h2>
          <ul className="checks">
            {checks(bill, r, fix).map((c) => (
              <li key={c.name} className={c.result}>
                <span className="mark">{{ pass: "OK", fail: "Problem", unknown: "Not checked" }[c.result]}</span>
                <strong>{c.name}</strong>
                <span>{c.detail}{c.source && <> <button className="cite" onClick={() => cite(c.source!)}>{c.source}</button></>}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside aria-label="Source documents">
          <h2>Source documents</h2>
          {bill.docs.map((d) => (
            <article className="doc" key={d.id}>
              <header><strong>{d.title}</strong><span>{d.date}</span></header>
              {d.rows.map((row) => (
                <p key={row.id} id={`src-${row.id}`} className={`${cited === row.id ? "hit" : ""} ${focus.has(row.id) ? "focus" : ""} ${row.smudged ? "smudged" : ""}`}>{row.text}{row.smudged && <small>Part of this scan is smudged</small>}</p>
              ))}
            </article>
          ))}
        </aside>
      </div>
    </section>
  );
}

function Diff({ value }: { value: number | null }) {
  if (value === null) return <span className="diff">Unknown</span>;
  if (value === 0) return <span className="diff same">Matches</span>;
  return <span className="diff off">{value > 0 ? "+" : "−"}{rupees(Math.abs(value))}</span>;
}

function CompareRow({ row, text, cite }: { row: Comparison; text: (id: string) => string | undefined; cite: (id: string) => void }) {
  const side = (label: string, l: Line | null) => (
    <div>
      <small>{label}</small>
      {l === null ? <span>Nothing</span> : <>
        <span>{l.qty} × {l.rate === null ? "?" : rupees(l.rate)}</span>
        <b>{l.rate === null ? "Can’t read" : `= ${rupees(l.qty * l.rate)}`}</b>
        {text(l.source)
          ? <button className="cite" title={text(l.source)} onClick={() => cite(l.source)}>{l.source}</button>
          : <small>{l.source}</small>}
      </>}
    </div>
  );
  const { agreed: a, billed: b } = row;
  const gap = a && b && a.qty === b.qty && a.rate !== null && b.rate !== null ? b.rate - a.rate : 0;
  const sum = gap && a
    ? `${rupees(Math.abs(gap))} ${gap > 0 ? "extra" : "less"} on each of ${a.qty} = ${rupees(Math.abs(gap) * a.qty)} ${gap > 0 ? "too much" : "too little"}`
    : null;
  return (
    <div className={`row ${row.diff ? "bad" : ""}`}>
      <strong>{row.item}</strong>
      {side("Agreed", row.agreed)}
      {side("Billed", row.billed)}
      <Diff value={row.diff} />
      {sum && <p className="sumline">{sum}</p>}
    </div>
  );
}

function ReasonForm({ ask, cancel }: { ask: Ask; cancel: () => void }) {
  const [text, setText] = useState("");
  const input = useRef<HTMLTextAreaElement>(null);
  useEffect(() => input.current?.focus(), []);
  return (
    <form className="answer" onSubmit={(e) => { e.preventDefault(); if (text.trim()) ask.run(text.trim()); }}>
      <label htmlFor="reason">{ask.title}</label>
      <textarea id="reason" ref={input} rows={3} required value={text} onChange={(e) => setText(e.target.value)} />
      <p className="hint">{ask.hint}. This is saved with the original suggestion.</p>
      <div className="actions">
        <button className="primary" disabled={!text.trim()}>{ask.button}</button>
        <button type="button" className="plain" onClick={cancel}>Cancel</button>
      </div>
    </form>
  );
}
