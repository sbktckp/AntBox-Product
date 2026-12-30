"use client";
import Link from "next/link";
import { trackRecord } from "@/lib/review";
import { reset, useStore } from "@/lib/store";

const KIND = { kept: "Followed suggestion", changed: "Changed suggestion", asked: "You decided", note: "Your call", reopened: "Reopened" };

export function DecisionLog() {
  const s = useStore();
  if (!s) return <p className="loading">Loading the log…</p>;
  const t = trackRecord(s.log);
  const suggested = t.kept + t.changed;
  return (
    <section>
      <h1>Decision log</h1>
      <div className="card record">
        <h2>{suggested ? `You kept ${t.kept} of ${suggested} suggestions` : "No suggestions judged yet"}</h2>
        {suggested + t.asked > 0 && <>
          <div className="bar" aria-hidden="true">
            {(["kept", "changed", "asked"] as const).map((k) => t[k] > 0 && <span key={k} className={k} style={{ flexGrow: t[k] }} />)}
          </div>
          <ul className="legend">
            <li className="kept">{t.kept} followed</li><li className="changed">{t.changed} changed</li><li className="asked">{t.asked} asked you</li>
          </ul>
        </>}
        <p>
          {t.asked > 0 && `On ${t.asked} ${t.asked === 1 ? "bill" : "bills"}, the copilot asked you instead of guessing. `}
          Corrections apply only to the bill you made them on. They never loosen a check.
        </p>
      </div>
      {s.log.length === 0 ? (
        <p>Nothing here yet. <Link href="/queue">Review a bill</Link> and your decision will appear.</p>
      ) : (
        <ol className="log">
          {[...s.log].reverse().map((e, i) => (
            <li key={`${e.at}-${i}`}>
              <div><Link href={`/bill/${e.billId}`}>{e.billId}</Link><strong>{e.action}</strong><span className={`tag ${e.kind}`}>{KIND[e.kind]}</span></div>
              <p>Copilot’s suggestion: {e.suggestion}</p>
              {e.reason && <p>Your reason: {e.reason}</p>}
              <time>You, {new Date(e.at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</time>
            </li>
          ))}
        </ol>
      )}
      <button className="link" onClick={() => { if (confirm("Clear every decision and start the demo again?")) reset(); }}>Reset the demo</button>
    </section>
  );
}
