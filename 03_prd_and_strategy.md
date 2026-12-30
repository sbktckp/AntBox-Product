# PRD and strategy

## Focus

**Segment:** finance or operations managers at small and mid-sized businesses who check supplier bills against orders and later changes.

**Job to be done:** When a supplier bill arrives, I want to see whether it matches what we agreed and received, so I can approve it or question it without rebuilding the total myself.

**Bet:** people stop using the copilot when checking its answer takes as long as doing the work. Showing the exact line behind each number should make checking quicker.

**Status of this bet:** it is a hypothesis built from the three exit causes in the brief. The [experiment](05_metrics_and_experiment.md) tests it.

**What the [interviews](01_user_research.md) add**

| Evidence | What it supports |
|---|---|
| P1, P2 and P3 limit what AI can decide or access, and P4's bills go to final approval | A person approves every bill, and the copilot can't pay |
| P1 wants to see "calculations and logic". P4, a CFO, wants the logic, taxes and final calculations | Source lines and the sum behind each total |
| P3 paid twice after a date error. P4 never has | Checking each bill against earlier payments, though I can't say how common the problem is |
| P4 wants a second approval above 10k | A limit that each reviewer sets for themselves |

Nobody described giving up on an AI tool, so the link to the Week 3 drop-off is still untested.

## Sprint scope: 3 features in 4 weeks

| Feature | AI engineer | Full-stack engineer |
|---|---|---|
| **1. Source lines** (weeks 1 and 2) | Extract quantity, rate and source location. Leave unreadable fields empty | Show order and receipt lines beside the bill. Open with a sample bill |
| **2. Review queue** (week 3) | Check totals. Flag rate conflicts and possible duplicates | Let reviewers open evidence, correct a value or hold one bill |
| **3. Decision log** (week 4) | Replay test cases. Confirm corrections stay on one bill | Save the suggestion, change, reason, reviewer and time |

**How each feature answers an exit cause**

| Exit cause in the brief | Feature | How it helps |
|---|---|---|
| One confident mistake ends trust | Review queue | The copilot asks when a rate is unreadable or approvals conflict, instead of guessing |
| Nobody knows when to check | Source lines | The disputed line sits beside the order that contradicts it, so the reviewer checks one line |
| Value comes too slowly | Source lines, with a sample bill | The first result needs no upload or connection |

The decision log supports all three by keeping the evidence behind each choice.

**The trade-off I'm accepting:** a person approves every bill, so this sprint saves less time than full automation would. I'm choosing fewer costly mistakes over maximum speed.

## Anti-roadmap: 4 features I cut

| Feature | Why it's attractive | Why I cut it |
|---|---|---|
| Automatic payment | Saves the last step | **Risk.** A wrong payment is hard to reverse, and one bad mistake can end trust |
| Automatic merging of duplicates | Clears the queue | **Risk.** Two similar bills can be separate jobs. The copilot flags them and a person decides |
| Inbox integration | No uploading | **Effort.** Access and setup would delay the first useful result, which is one of the three causes of drop-off |
| Rules learned from corrections | Feels personal | **Evidence.** One correction may be a one-off, and applying it elsewhere could hide errors |

## AI failure matrix

| Situation | UX pattern | Exact microcopy | Fallback | Signal captured |
|---|---|---|---|---|
| **Low confidence:** the rate on a scan is unreadable | Ask for the one missing field and show the smudged line | "I can't read this rate. The scan is smudged, so the price and total are missing. I won't guess them." | Enter the rate, ask the supplier for a clearer copy, or hold the bill | Rate entered, copy requested, or held with a reason |
| **Sources conflict:** two approvals give different rates | Show both approvals and suggest neither | "The rates disagree. Two approvals give different rates for the same order. Which one covers this bill?" | Hold the bill while others move ahead | Approval chosen |
| **User overrides the AI:** the reviewer says a higher amount was approved | Ask for a reason and keep the original suggestion | "Who approved the different amount?" | Reopen the bill, which clears the correction | Original suggestion, new decision and reason |
| **High-stakes action:** approving above the reviewer's limit | Second confirmation that repeats the amount and supplier | "Approve ₹6,000 to Anand Furniture Hire? This is above your ₹5,000 limit. The copilot can't pay it." | Go back. A person still releases payment | Final approval and time |

### Two more cases

These are designed but not in the prototype.

| Situation | UX pattern | Exact microcopy | Fallback | Signal captured |
|---|---|---|---|---|
| **Slow response:** the check takes longer than 8 seconds | Show the bill straight away and finish the check in the background | "This is taking longer than usual. You can start another bill, and I'll mark this one when it's checked." | Review by hand, or retry | Wait time, and whether the reviewer left, retried or went manual |
| **Missing data:** no delivery receipt is attached | Name the missing document and hold only this bill | "I can't find a delivery receipt for this order. Add it, or ask someone to confirm what arrived." | Attach the receipt, assign a follow-up or hold | Document type missing, supplier and time to resolve |

## Worked example (made up)

An order covers 80 chairs at ₹50. An amendment adds 20 at ₹60. The supplier bills all 100 at ₹60.

| Record | Calculation | Amount |
|---|---|---|
| Order | 80 × ₹50 | ₹4,000 |
| Amendment | 20 × ₹60 | ₹1,200 |
| **Agreed** | | **₹5,200** |
| **Billed** | 100 × ₹60 | **₹6,000** |

Matching the quantity alone would pass this bill. Checking the rate shows it is ₹800 too high.

## Known limits

- It doesn't check supplier names or taxes. P4 named both, so they're the first checks I'd add next.
- Duplicate detection compares supplier, order, date and amount. It misses a repeat bill if any of those change.
- The prototype uses mocked document reading, so it says nothing about real extraction accuracy.
