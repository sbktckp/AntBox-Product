import type { Outcome } from "@/lib/types";

export const OUTCOME: Record<Outcome, string> = {
  approved: "Approved, awaiting payment sign-off",
  returned: "Revised bill requested",
  rejected: "Rejected as duplicate",
  copy: "Clearer copy requested",
  held: "On hold",
};
