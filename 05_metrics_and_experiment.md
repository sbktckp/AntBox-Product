# Metrics and experiment

> **DRAFT.** The targets below are proposals. Check that you can defend each number.

The scenario gives one baseline: 68% of beta customers stop by Week 3, so 32% remain. The other baselines need measuring in Week 1.

## Metrics

| Metric | Definition | Baseline | Target | Window |
|---|---|---|---|---|
| **North Star** | Correctly resolved bills per active reviewer hour, checked by an independent review | Measure manual review in Week 1 | 25% higher | Weekly, by the end of Week 3 |
| **Activation** | New reviewers who make a correct decision on a sample bill within 2 minutes | Measure in Week 1 | TODO | First session |
| **Retention** | Activated reviewers with bills to review in Week 3 who use the copilot for at least one | 32% of customers remain (a close comparison, not the same measure) | TODO | Week 3 |
| **Guardrail: silent error rate** | Audited AI-assisted approvals with a missed error in payee, amount or duplicate status | Measure manual errors in Week 1 | No higher than manual | Weekly |
| **Guardrail: override rate** | Suggestions changed or rejected, out of all suggestions reviewed | Measure in shadow mode | TODO | Weekly |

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
