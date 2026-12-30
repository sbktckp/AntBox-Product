export type Line = { item: string; qty: number; rate: number | null; source: string };

export type Doc = {
  id: string;
  title: string;
  date: string;
  rows: { id: string; text: string; smudged?: boolean }[];
};

export type RateOption = { source: string; label: string; rate: number };

export type Bill = {
  id: string;
  supplier: string;
  subject: string;
  order: string;
  serviceDate: string;
  received: number;
  receiptSource: string;
  billed: Line[];
  expected: Line[];
  /** Two approvals that disagree about the rate of the first expected line. */
  rateOptions?: RateOption[];
  docs: Doc[];
};

export type PaidBill = {
  id: string;
  supplier: string;
  order: string;
  serviceDate: string;
  total: number;
  paidOn: string;
};

/** What the reviewer has told the copilot about one bill. */
export type Correction = {
  billedRate?: number;
  rateSource?: string;
  approvalReason?: string;
  distinctReason?: string;
};

export type Status = "ready" | "mismatch" | "short" | "unreadable" | "conflict" | "duplicate";

export type Review = {
  status: Status;
  headline: string;
  why: string;
  suggestion: string;
  billedTotal: number | null;
  expectedTotal: number | null;
  expected: Line[];
  billed: Line[];
  match?: PaidBill;
};

export type Outcome = "approved" | "returned" | "rejected" | "copy" | "held";

/** kept: followed the suggestion. changed: overrode it. asked: the copilot had no suggestion. */
export type LogKind = "kept" | "changed" | "asked" | "note" | "reopened";

export type LogEntry = {
  at: number;
  billId: string;
  action: string;
  suggestion: string;
  kind: LogKind;
  reason?: string;
};

export type Comparison = { item: string; agreed: Line | null; billed: Line | null; diff: number | null };

export type Check = { name: string; result: "pass" | "fail" | "unknown"; detail: string; source?: string };
