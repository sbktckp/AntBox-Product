# User research

**What I learned:** people will use AI to check work, but they set limits on what it can decide or access. The costliest mistake anyone described was a wrong date that led to a double payment. A CFO who uses AI for bills regularly still wants to see its logic, taxes and final calculations.

## Who I spoke to

| ID | Role | Task discussed | Call |
|---|---|---|---|
| P1 | Security operations professional | Filtering tenders, checking bills | 30 Dec 2026, 30 minutes |
| P2 | Business founder | Organising leads | 30 Dec 2026, 40 minutes |
| P3 | Founder who manages events | Reading event files, checking vendor bills | 30 Dec 2026, 90 minutes |
| P4 | CFO of a group of companies | Approving vendor bills | TODO, confirm how and when these answers were collected |

The conversations with P1, P2 and P3 were phone calls that also covered other topics, so the lengths are for the whole call, not only the interview. All four agreed to be quoted anonymously. I typed the quotes, so any spelling mistakes are mine.

I later sent P1, P2 and P3 a written summary of their answers, and all three confirmed it.

**How I know them:** P1 and P2 are family members, and P3 is a close friend. P4 is a professional contact who works in a business I run. I chose people I could reach quickly who do this kind of work themselves.

## Topics I covered

1. Which repetitive task did you last do yourself?
2. When was a record, bill or detail wrong, and what did it cost you?
3. What do you always double-check, and why?
4. Have you used AI for work, and what did you still check yourself?
5. What would you need to see before trusting an answer AI prepared, and what would you never let it do alone?
6. Can I quote you anonymously?

Each person also got one question about their own work.

## P1: security operations professional

| Topic | Exact words |
|---|---|
| Last repetitive task | "tender filtering" |
| A mistake and its cost | "a security logistics bill costed time" |
| Always double-checks | "gst no. and final calculations cause there can be an error in them" |
| AI at work | "no" |
| Trust and limits | "calculations and logic and never let it pay or ask someone payment without approval" |
| When records disagree, follows | "records" |

**Pain points:** a bill problem cost time, and GST numbers and totals need checking every time.

**Not known:** what was wrong with the logistics bill, or how much time it took.

## P2: business founder

| Topic | Exact words |
|---|---|
| Last repetitive task | "lead organisation and warehousing" |
| A mistake and its cost | "cal error and formal detail errors" |
| Always double-checks | "data accuracy" |
| AI at work | "yes sometimes" |
| Trust and limits | "how fast and reiable it is never let it take the final call" |
| Telling a real lead from a repeat | "by using anti redundancy practices in crm" |

**Pain points:** calculation and detail errors, and repeated records.

**Not known:** what the errors cost, or which details reveal a repeat.

## P3: founder who manages events

| Topic | Exact words |
|---|---|
| Last repetitive task | "read event files" |
| A mistake and its cost | "dates on it it costed souble payments" |
| Always double-checks | "authentication of invoice" |
| AI at work | "yes i just check the final result" |
| Trust and limits | "i would never give it full access of systems and db" |
| Checking a vendor bill | "with a reference bill and ecpected budget of an event" |

**Pain points:** a date error led to paying twice, and every invoice has to be checked for authenticity.

**Not known:** the amount, and how the second payment was discovered.

## P4: CFO of a group of companies

| Topic | Exact words |
|---|---|
| How a bill is approved | "the finance team checks it with the expense dashboard of the company and legal details" |
| The last wrong bill | "it was caught by ai used in our company of having a name discrepancy" |
| Checks made and skipped | "we check the taxes and we skip bills below 10k and leave it for final approval" |
| Paid twice | "never" |
| AI for bills | "yes we regularly use it" |
| Needs to see before approving | "logic taxes applicable in that transactions and final calculations" |
| Wants a second approval above | "10k" |

**Pain points:** names and taxes on bills need checking, and the team saves its detailed checks for bills of 10k or more.

**Not known:** why they kept using AI, or what the wrong bill cost.

**Why this matters:** P4 is the closest match to my target user, and the only person who described AI catching a real mistake on a bill.

## What I heard more than once

| Pattern | Who | What it means for the product |
|---|---|---|
| People limit what AI can decide or access | P1, P2, P3 | The copilot suggests. It never pays or makes the final decision |
| A person gives final approval | P2, P4 | Every bill ends with a person's decision |
| Calculations need checking | P1, P2, P4 | Show the sum behind every total |
| The logic must be visible | P1, P4 | Link each figure to its source |
| Bills are compared with another record | P3, P4 | Put the bill beside its reference |

## Assumptions invalidated

| What I believed before | What proved it wrong | What I changed |
|---|---|---|
| If AI is fast and reliable, people will let it decide | P2 wants it fast and reliable but would "never let it take the final call" | A person approves every bill |
| Someone who already uses AI at work will connect it to their systems | P3 uses AI but "would never give it full access of systems and db" | The copilot works from selected files, with no system connection |

## Limits of this research

- I know all four, and P4 works for a business I run, so they may have been kinder or less critical than strangers would be. The next round should be with finance managers I don't know.
- Four people is a small sample, and their answers were short.
- Only P4 works in finance full-time. P2 talked about leads, not invoices.
- P3 has paid a bill twice and P4 never has, so I can't say how common duplicate payments are.
- P1 doesn't use AI at work, so their answer about trust is about what they would want, not what they have done.
- Nobody described giving up on an AI tool, so the link to the Week 3 drop-off is still a hypothesis.
