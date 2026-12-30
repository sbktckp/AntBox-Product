<div align="center">

<a href="https://antbox-product.vercel.app"><img src="assets/banner.png" alt="Invoice Review Copilot: an order for 80 chairs at ₹50 beside a bill charging ₹60, marked ₹800 above the agreed amount" width="820"></a>

# Invoice Review Copilot

**Teams stop trusting an AI tool when checking its answer takes as long as doing the work.**<br>
This prototype shows the exact line behind every suggestion, so a reviewer can decide in one look.

### [Open the live demo](https://antbox-product.vercel.app)

[Research](01_user_research.md) &nbsp;·&nbsp; [Teardown](02_competitive_teardown.md) &nbsp;·&nbsp; [PRD](03_prd_and_strategy.md) &nbsp;·&nbsp; [Usability](04_usability_and_iteration.md) &nbsp;·&nbsp; [Metrics](05_metrics_and_experiment.md)

</div>

---

## The problem

In the assignment scenario, **68% of beta customers stop using an AI copilot by Week 3**. Exit feedback gives three causes, and each one shaped the design.

| Why teams leave | What this prototype does |
|---|---|
| One confident mistake ends trust | Asks when a rate is unreadable or approvals conflict, instead of guessing |
| Nobody knows when to check | Marks the disputed line and lists what was checked, what failed and what couldn't be checked |
| Value comes too slowly | Shows a first result without uploading or connecting anything |

**Built for:** finance and operations managers at small and mid-sized businesses who review vendor invoices.

## The idea in one bill

An order covers 80 chairs at ₹50. A later change adds 20 at ₹60. The supplier bills all 100 at ₹60.

The quantity matches, so a quick check would pass it. The copilot finds the **₹800** hiding in the first 80 chairs and puts the proof beside it.

<img src="assets/demo-rate-difference.png" alt="Bill INV-107 marked ₹800 above the agreed amount, with the order line and invoice line highlighted">

## Take the two-minute tour

| Open | What happens | What it shows |
|---|---|---|
| [**Start**](https://antbox-product.vercel.app) | Set one approval limit and check a bill | Onboarding to a first result |
| [**INV-101**](https://antbox-product.vercel.app/bill/INV-101) | Every line matches | High confidence, with sources inline |
| [**INV-107**](https://antbox-product.vercel.app/bill/INV-107) | ₹800 above the agreed amount | Following or overriding a suggestion |
| [**INV-110**](https://antbox-product.vercel.app/bill/INV-110) | Two approvals disagree | Conflicting sources |
| [**INV-112**](https://antbox-product.vercel.app/bill/INV-112) | The scan is smudged | Low confidence, without a guess |
| [**INV-115**](https://antbox-product.vercel.app/bill/INV-115) | A paid bill returns with a new number | Catching a possible duplicate |
| [**Decision log**](https://antbox-product.vercel.app/log) | Your choices and reasons appear | An audit trail, with a count of suggestions kept |

<table>
<tr>
<td width="50%"><img src="assets/demo-conflicting-approvals.png" alt="Two approvals with different rates, offered as a choice"><br><b>Sources conflict.</b> The copilot shows both and suggests neither.</td>
<td width="50%"><img src="assets/demo-unreadable-scan.png" alt="A smudged bill, with a field asking for the rate"><br><b>The scan is unreadable.</b> It asks for the one missing number.</td>
</tr>
<tr>
<td width="50%"><img src="assets/demo-high-confidence.png" alt="A matching bill, ready for approval"><br><b>Everything matches.</b> Each figure links to its source.</td>
<td width="50%"><img src="assets/demo-decision-log.png" alt="The decision log with followed, changed and asked decisions"><br><b>Every decision is kept.</b> So are the original suggestion and your reason.</td>
</tr>
</table>

## How a bill is checked

```mermaid
flowchart LR
    A[Supplier bill] --> B{Rates clear?}
    B -- No --> C[Ask the reviewer]
    C --> D
    B -- Yes --> D{Paid before?}
    D -- Maybe --> E[Show both bills]
    D -- No --> F{Matches order<br>and receipt?}
    F -- No --> G[Mark the exact line]
    F -- Yes --> H[Suggest approval]
    E --> I([A person decides])
    G --> I
    H --> I
    I --> J[(Decision log)]
```

**A person approves every bill.** The copilot can't release a payment, and a correction applies only to the bill it was made on.

## The documents

| File | What's inside | Status |
|---|---|---|
| [01 User research](01_user_research.md) | Who I spoke to, their words and what changed my mind | Complete |
| [02 Competitive teardown](02_competitive_teardown.md) | Two real tools on the same two tasks | Complete |
| [03 PRD and strategy](03_prd_and_strategy.md) | Three features, four cuts and the AI failure matrix | Complete |
| [04 Usability and iteration](04_usability_and_iteration.md) | Tests with two people, and what I fixed (stretch) | Complete |
| [05 Metrics and experiment](05_metrics_and_experiment.md) | Five metrics, a ship-or-kill rule and a staged rollout | Complete |

## What's real and what isn't

- **Real:** the comparison, duplicate and delivery checks run in your browser. See [`src/lib/review.ts`](src/lib/review.ts).
- **Mocked:** reading the documents. The prototype says nothing about real extraction accuracy.
- **Made up:** every supplier, bill and amount.
- **Private:** your decisions stay in your browser.

## Run it yourself

You'll need Node.js 22.18 or later.

```bash
git clone https://github.com/sbktckp/AntBox-Product.git
cd AntBox-Product
npm install
npm run dev
```

Open <http://localhost:3000>. Run `npm test` to check the review rules.

<details>
<summary><b>Where things live</b></summary>

```text
src/lib/review.ts       the rules that check a bill
src/lib/data.ts         the made-up bills and documents
src/lib/store.ts        progress saved in the browser
src/components/         the screens
tests/review.test.ts    tests for the rules
assets/                 screenshots
```

Built with Next.js and TypeScript, and published as a static site.

</details>

---

<div align="center">
<sub>Take-home assignment for the AntBox Product Intern role, KIIT 2028 batch.</sub>
</div>
