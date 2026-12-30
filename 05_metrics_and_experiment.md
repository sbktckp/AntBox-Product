# Metrics and experiment

The scenario gives one baseline: 68% of beta customers stop by Week 3, so 32% remain. The other baselines need measuring in Week 1. All targets are proposals, to be reset if the Week 1 baseline shows they are too easy or out of reach.

## Metrics

| Metric | Definition | Baseline | Target | Window |
|---|---|---|---|---|
| **North Star** | Correctly resolved bills per active reviewer hour, checked by an independent review | Measure manual review in Week 1 | 25% higher | Weekly, by the end of Week 3 |
| **Activation** | New reviewers who make a correct decision on a sample bill within 2 minutes | Measure in Week 1 | 70% | First session |
| **Retention** | Activated reviewers with bills to review in Week 3 who use the copilot for at least one | 32% of customers remain (a close comparison, not the same measure) | 50% | Week 3 |
| **Guardrail: silent error rate** | Audited AI-assisted approvals with a missed error in payee, amount or duplicate status | Measure manual errors in Week 1 | No higher than manual | Weekly |
| **Guardrail: override rate** | Suggestions changed or rejected, out of all suggestions reviewed | Measure disagreement in shadow mode | Below 20%. Review the causes if it goes above | Weekly |

**Why these targets**

- **Activation, 70%:** the sample bill needs no setup, so most people should finish. A lower figure points to a confusing first screen.
- **Retention, 50%:** this would be a clear improvement on 32% without assuming every cause of drop-off is fixed.
- **Override rate, 20%:** one wrong suggestion in five is roughly where I'd expect people to start rechecking everything. This is my judgement, not a published benchmark.

Retention counts only people who had bills to review, because a quiet week isn't lost trust.

A 25% rise in bills per hour is the same as cutting time per bill by 20%.

A very low override rate isn't automatically good. It can mean people approve without checking, so read it beside the silent error rate.

## Ship-or-kill rule: Shadow Mode to Assisted Review

In shadow mode, reviewers work as usual and can't see the AI's suggestions.

> **Ship** if an independent audit of at least 100 bills the AI marked "ready", over 7 days, finds **zero** errors in payee, amount or duplicate status.
>
> **Stop** if it finds one. Fix the cause and restart the 7 days.
>
> If fewer than 100 bills arrive, stay in shadow mode and keep sampling.

**What this proves:** zero errors in 100 suggests, with 95% confidence, a true error rate below about 3%. It doesn't show the AI is error-free, so a person still approves every bill in Assisted Review.

## Full staged rollout

**Hypothesis:** if reviewers see the exact source line behind each flag, they will spend 20% less active time per bill than with manual review, with no rise in missed errors. More of them will then still use the copilot in Week 3.

| Stage | What the AI does | What people do | Move forward when |
|---|---|---|---|
| **1. Shadow** (at least 7 days) | Checks bills. Suggestions stay hidden | Review as usual | Zero errors in at least 100 audited "ready" bills over 7 days |
| **2. Assisted Review** (at least 2 weeks) | Shows suggestions with source lines | Approve every bill | Median active time is down 20%, missed errors are no higher than manual, and at least 300 more audited "ready" bills have zero errors |
| **3. Selective Auto-Approve** (outside this sprint) | Clears exact matches below the customer's limit | Handle every exception, audit a random 10% of cleared bills each week, and release all payments | Expand one supplier group at a time |

**Never auto-approved:** bills with a changed rate, a missing document, an unreadable field, conflicting approvals or a possible duplicate.

**Roll back to Assisted Review** as soon as one audited auto-approved bill has a wrong payee, a wrong amount or is a duplicate.

### Sample-size logic

- **Shadow, 100 bills:** zero errors puts the true error rate below about 3%, with 95% confidence. That's enough only because a person still approves every bill in the next stage.
- **Auto-approve, 300 bills:** zero errors puts it below about 1%. The higher bar reflects the loss of a person checking each bill.
- **Retention:** detecting a rise from 32% to 50% needs about 116 reviewers in each group, at 5% significance and 80% power. A small beta won't have that many, so I'd treat retention as a direction, not proof.
- **Review time:** estimate the sample from the spread of Week 1 times. Randomly assign bills to manual or assisted review, balanced by number of lines and changes.

These calculations assume bills are independent. Many bills from one supplier can share the same mistake, so the audit should cover a mix of suppliers.
