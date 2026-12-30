import assert from "node:assert/strict";
import { test } from "node:test";
import { bills, paidBills } from "../src/lib/data.ts";
import { atRisk, checks, compare, review, trackRecord } from "../src/lib/review.ts";
import type { Correction, LogEntry } from "../src/lib/types.ts";

const bill = (id: string) => bills.find((b) => b.id === id)!;
const status = (id: string, fix?: Correction) => review(bill(id), paidBills, fix).status;

test("a matching bill is ready", () => assert.equal(status("INV-101"), "ready"));

test("a changed rate is flagged with the exact difference", () => {
  const r = review(bill("INV-107"), paidBills);
  assert.equal(r.status, "mismatch");
  assert.equal(r.expectedTotal, 5200);
  assert.equal(r.billedTotal, 6000);
  assert.match(r.headline, /₹800 above/);
  assert.equal(status("INV-107", { approvalReason: "ok" }), "ready");
});

test("conflicting approvals wait for a choice", () => {
  assert.equal(status("INV-110"), "conflict");
  assert.equal(status("INV-110", { rateSource: "Approval 52-A" }), "mismatch");
  assert.equal(status("INV-110", { rateSource: "Approval 52-B" }), "ready");
});

test("an unreadable rate is never guessed", () => {
  assert.equal(review(bill("INV-112"), paidBills).billedTotal, null);
  assert.equal(status("INV-112", { billedRate: 450 }), "ready");
  assert.equal(status("INV-112", { billedRate: 480 }), "mismatch");
});

test("a paid bill with a new reference is caught", () => {
  assert.equal(status("INV-115"), "duplicate");
  assert.equal(status("INV-115", { distinctReason: "second trip" }), "ready");
});

test("a short delivery is held", () =>
  assert.equal(review({ ...bill("INV-101"), received: 2 }, paidBills).status, "short"));

test("track record counts a bill once and forgets reopened decisions", () => {
  const e = (at: number, billId: string, kind: LogEntry["kind"]): LogEntry => ({ at, billId, kind, action: "", suggestion: "" });
  assert.deepEqual(trackRecord([e(1, "A", "changed"), e(2, "A", "kept"), e(3, "B", "kept"), e(4, "C", "asked"), e(5, "C", "kept")]), { kept: 1, changed: 1, asked: 1 });
  assert.deepEqual(trackRecord([e(1, "A", "changed"), e(2, "A", "reopened"), e(3, "A", "kept")]), { kept: 1, changed: 0, asked: 0 });
});

test("the overcharge is pinned to the first 80 chairs", () => {
  const rows = compare(review(bill("INV-107"), paidBills));
  assert.deepEqual(rows.map((r) => r.diff), [800, 0]);
});

test("row differences always add up to the bill's difference", () => {
  for (const b of bills) {
    const r = review(b, paidBills, { billedRate: 480, rateSource: "Approval 52-A" });
    assert.equal(compare(r).reduce((n, x) => n + x.diff!, 0), r.billedTotal! - r.expectedTotal!);
  }
});

test("units missing from the order get their own row", () => {
  const b = { ...bill("INV-107"), expected: bill("INV-107").expected.slice(0, 1) };
  assert.deepEqual(compare(review(b, paidBills)).map((r) => r.diff), [800, 1200]);
});

test("checks never claim a pass on something unread", () => {
  const b = bill("INV-112");
  assert.deepEqual(checks(b, review(b, paidBills)).map((c) => c.result), ["unknown", "pass", "unknown"]);
});

test("money at risk covers overcharges and duplicates", () => {
  assert.equal(atRisk(review(bill("INV-107"), paidBills)), 800);
  assert.equal(atRisk(review(bill("INV-115"), paidBills)), 3500);
  assert.equal(atRisk(review(bill("INV-101"), paidBills)), 0);
});
