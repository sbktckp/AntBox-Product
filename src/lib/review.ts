import type { Bill, Check, Comparison, Correction, Line, LogEntry, PaidBill, Review } from "./types.ts";

export const rupees = (n: number) => "₹" + n.toLocaleString("en-IN");

const total = (lines: Line[]): number | null =>
  lines.reduce<number | null>(
    (sum, l) => (sum === null || l.rate === null ? null : sum + l.qty * l.rate),
    0,
  );

const units = (lines: Line[]) => lines.reduce((n, l) => n + l.qty, 0);

/** Compares a bill with its order, receipt and payment history. No AI call: extraction is mocked. */
export function review(bill: Bill, paid: PaidBill[], fix: Correction = {}): Review {
  const billed = bill.billed.map((l) =>
    l.rate === null && fix.billedRate !== undefined
      ? { ...l, rate: fix.billedRate, source: "Entered by you" }
      : l,
  );
  const chosen = bill.rateOptions?.find((o) => o.source === fix.rateSource);
  const expected = bill.expected.map((l, i) =>
    i === 0 && chosen ? { ...l, rate: chosen.rate, source: chosen.source } : l,
  );
  const billedTotal = total(billed);
  const expectedTotal = total(expected);
  const base = { billed, expected, billedTotal, expectedTotal };

  if (billedTotal === null) {
    return {
      ...base,
      status: "unreadable",
      headline: "I can’t read this rate",
      why: "The scan is smudged where the rate and total should be. I won’t guess an amount.",
      suggestion: "None. Asked for the rate",
    };
  }
  if (expectedTotal === null) {
    return {
      ...base,
      status: "conflict",
      headline: "The rates disagree",
      why: "Two approvals give different rates for the same order. Which one covers this bill?",
      suggestion: "None. Asked which approval applies",
    };
  }
  const match = paid.find(
    (p) =>
      p.supplier === bill.supplier &&
      p.order === bill.order &&
      p.serviceDate === bill.serviceDate &&
      p.total === billedTotal,
  );
  if (match && !fix.distinctReason) {
    return {
      ...base,
      match,
      status: "duplicate",
      headline: "This may already be paid",
      why: `${match.id} has the same supplier, order, date and amount. Only the bill number is different.`,
      suggestion: "Reject as duplicate",
    };
  }
  if (units(billed) > bill.received) {
    return {
      ...base,
      status: "short",
      headline: `${units(billed) - bill.received} units haven’t arrived`,
      why: `The bill covers ${units(billed)} units. The receipt shows ${bill.received}.`,
      suggestion: "Keep on hold",
    };
  }
  const diff = billedTotal - expectedTotal;
  if (diff !== 0 && !fix.approvalReason) {
    return {
      ...base,
      status: "mismatch",
      headline: `${rupees(Math.abs(diff))} ${diff > 0 ? "above" : "below"} the agreed amount`,
      why: explain(billed, expected),
      suggestion: "Request a revised bill",
    };
  }
  return {
    ...base,
    status: "ready",
    headline: "Ready for your approval",
    why:
      diff === 0
        ? "The quantities, rates and total match the records below, and I found no earlier payment."
        : `You attached an approval for the ${rupees(Math.abs(diff))} difference.`,
    suggestion: "Approve",
  };
}

function explain(billed: Line[], expected: Line[]) {
  const [b] = billed;
  const e = expected.find((l) => l.rate !== b.rate);
  if (billed.length === 1 && e && b.rate !== null && e.rate !== null) {
    const gap = b.rate - e.rate;
    return `The bill charges ${rupees(b.rate)} each. ${e.source} agreed ${rupees(e.rate)} for ${e.qty} of them, so each of those is ${rupees(Math.abs(gap))} ${gap > 0 ? "over" : "under"}.`;
  }
  return "The billed lines don’t add up to the approved lines.";
}

/** Counts each bill once, ignoring anything recorded before it was last reopened. */
export function trackRecord(log: LogEntry[]) {
  const perBill = new Map<string, LogEntry["kind"]>();
  const rank = { note: 0, reopened: 0, kept: 1, asked: 2, changed: 3 };
  for (const e of [...log].sort((a, b) => a.at - b.at)) {
    if (e.kind === "reopened") perBill.delete(e.billId);
    else if (rank[e.kind] > rank[perBill.get(e.billId) ?? "note"]) perBill.set(e.billId, e.kind);
  }
  const count = (k: LogEntry["kind"]) => [...perBill.values()].filter((v) => v === k).length;
  return { kept: count("kept"), changed: count("changed"), asked: count("asked") };
}

/** Pairs each agreed line with the part of the bill that charges for it. */
export function compare(r: Review): Comparison[] {
  const row = (item: string, agreed: Line | null, billed: Line | null): Comparison => {
    const amount = (l: Line | null) => (l === null ? 0 : l.rate === null ? null : l.qty * l.rate);
    const a = amount(agreed);
    const b = amount(billed);
    return { item, agreed, billed, diff: a === null || b === null ? null : b - a };
  };
  if (r.billed.length !== 1) {
    const n = Math.max(r.billed.length, r.expected.length);
    return Array.from({ length: n }, (_, i) =>
      row((r.expected[i] ?? r.billed[i]).item, r.expected[i] ?? null, r.billed[i] ?? null),
    );
  }
  const [bill] = r.billed;
  let left = bill.qty;
  const rows = r.expected.map((e) => {
    const qty = Math.min(left, e.qty);
    left -= qty;
    return row(e.item, e, qty ? { ...bill, qty } : null);
  });
  return left ? [...rows, row("Not on the order", null, { ...bill, qty: left })] : rows;
}

/** The three checks behind every suggestion, including the ones that couldn't be finished. */
export function checks(bill: Bill, r: Review, fix: Correction = {}): Check[] {
  const billedUnits = units(r.billed);
  const known = r.billedTotal !== null && r.expectedTotal !== null;
  const diff = known ? r.billedTotal! - r.expectedTotal! : 0;
  return [
    {
      name: "Rate and total",
      result: !known ? "unknown" : diff === 0 || fix.approvalReason ? "pass" : "fail",
      detail: r.billedTotal === null ? "Can’t read the billed rate"
        : r.expectedTotal === null ? "Two approvals disagree"
        : diff === 0 ? "Match the agreed amount"
        : fix.approvalReason ? "Difference approved by you"
        : `${rupees(Math.abs(diff))} ${diff > 0 ? "too high" : "too low"}`,
    },
    {
      name: "Delivery",
      result: billedUnits > bill.received ? "fail" : "pass",
      detail: `${bill.received} of ${billedUnits} received`,
      source: bill.receiptSource,
    },
    {
      name: "Earlier payment",
      result: r.billedTotal === null ? "unknown" : r.match ? "fail" : "pass",
      detail: r.billedTotal === null ? "Needs the total first"
        : r.match ? `Same details paid on ${r.match.paidOn}`
        : fix.distinctReason ? "Marked as a separate job by you" : "None found",
      source: r.match?.id,
    },
  ];
}

/** Money the reviewer would lose by approving the bill as it stands. */
export const atRisk = (r: Review) =>
  r.status === "duplicate" ? r.billedTotal ?? 0
    : r.status === "mismatch" ? Math.max(0, (r.billedTotal ?? 0) - (r.expectedTotal ?? 0)) : 0;
