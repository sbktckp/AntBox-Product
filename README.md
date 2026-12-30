# Invoice Review Copilot

A take-home assignment for the AntBox Product Intern role: why teams stop trusting an AI tool by Week 3, and a prototype that addresses it.

**Persona:** finance and operations managers at small and mid-sized businesses who review vendor invoices.

**Live demo:** TODO, add the link after deploying

## Documents

1. [User research](01_user_research.md)
2. [Competitive teardown](02_competitive_teardown.md)
3. [PRD and strategy](03_prd_and_strategy.md)
5. [Metrics and experiment](05_metrics_and_experiment.md)

File 04 (usability testing) is a stretch item and isn't included.

## What to click in the demo

| Step | What it shows |
|---|---|
| Check my first bill | Onboarding to a first result. INV-101 matches its order, and each number links to its source line |
| INV-107 | A bill ₹800 above the agreed amount. Request a revised bill, or override with a reason |
| INV-110 | Two approvals with different rates. The copilot asks which one applies |
| INV-112 | A smudged scan. The copilot asks for the rate instead of guessing |
| INV-115 | A paid bill sent again with a new number |
| Decision log | Every suggestion, correction and reason, with a count of suggestions kept |

![A bill flagged as 800 rupees above the agreed amount](assets/demo-rate-difference.png)

All bills are made up, and reading the documents is mocked. The comparison rules in [`src/lib/review.ts`](src/lib/review.ts) do run. Progress is saved only in the browser.

## Run it

Needs Node.js 22.18 or later.

```bash
npm install
npm run dev
npm test
```

Built with Next.js and TypeScript as a static site.
