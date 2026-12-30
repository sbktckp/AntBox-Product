# PRD and strategy

> **DRAFT.** Replace each TODO with evidence from the interviews, and check that you agree with every choice.

## Focus

**Segment:** finance or operations managers at small and mid-sized businesses who check supplier bills against orders and later changes.

**Job to be done:** When a supplier bill arrives, I want to see whether it matches what we agreed and received, so I can approve it or question it without rebuilding the total myself.

**Bet:** people stop using the copilot when checking its answer takes as long as doing the work. Showing the exact line behind each number should make checking quicker.

**User evidence:** TODO

## Sprint scope: 3 features in 4 weeks

| Feature | AI engineer | Full-stack engineer |
|---|---|---|
| **1. Source lines** (weeks 1 and 2) | Extract quantity, rate and source location. Leave unreadable fields empty | Show order and receipt lines beside the bill. Open with a sample bill |
| **2. Review queue** (week 3) | Check totals. Flag rate conflicts and possible duplicates | Let reviewers open evidence, correct a value or hold one bill |
| **3. Decision log** (week 4) | Replay test cases. Confirm corrections stay on one bill | Save the suggestion, change, reason, reviewer and time |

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
| **Low confidence:** the rate on a scan is unreadable | Ask for the one missing field and show the smudged line | "I can't read this rate. The scan is smudged where the rate and total should be. I won't guess an amount." | Enter the rate or hold the bill | Rate entered, or held with a reason |
| **Sources conflict:** two approvals give different rates | Show both approvals and suggest neither | "The rates disagree. Two approvals give different rates for the same order. Which one covers this bill?" | Hold the bill while others move ahead | Approval chosen |
| **User overrides the AI:** the reviewer says a higher amount was approved | Ask for a reason and keep the original suggestion | "Who approved the different amount?" | Reopen the bill, which clears the correction | Original suggestion, new decision and reason |
| **High-stakes action:** approving above the reviewer's limit | Second confirmation that repeats the amount and supplier | "Approve ₹6,000 to Anand Furniture Hire? This is above your ₹5,000 limit. The copilot can't pay it." | Go back. A person still releases payment | Final approval and time |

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

- Duplicate detection compares supplier, order, date and amount. It misses a repeat bill if any of those change.
- The prototype uses mocked document reading, so it says nothing about real extraction accuracy.
