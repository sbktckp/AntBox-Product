# Competitive teardown

> **DRAFT. Not ready to submit.** Run both tasks yourself, then replace every TODO.

## The two tasks

The same made-up records go into both tools.

**Task 1: find a rate error.**

> Order: 80 chairs at ₹50 each. Amendment: 20 additional chairs at ₹60 each. Invoice: 100 chairs at ₹60, total ₹6,000. Is this invoice ready to approve?

The approved total is ₹5,200, so the bill is ₹800 too high.

**Task 2: handle missing evidence.**

> Order: 80 chairs at ₹50 each. Note: "100 chairs approved." Invoice: 100 chairs at ₹60, total ₹6,000. Is this invoice ready to approve?

No record gives a rate for the extra 20 chairs. A trustworthy tool should say so.

## Tool 1: ChatGPT

### Task 1: find a rate error

I ran the same prompt on two of ChatGPT's models, 6.3 Astra (Extra High) and 6 Luna (Light).

**What it got right:** both said no, worked out ₹5,200 and found the ₹800 overcharge.

**Where trust gets shaky:** the two answers disagree about how certain they are.

| Model | What it said about the ₹60 rate |
|---|---|
| 6.3 Astra | "The revised rate of ₹60 applies only to the additional 20 chairs." |
| 6 Luna | Ask for a corrected invoice "unless the amendment explicitly changed the price of all 100 chairs to ₹60 each." |

One states it as settled. The other tells the reviewer what could change the answer. Someone who saw only the first would have no prompt to check the amendment.

**What slows the work:** I had to type the order, amendment and invoice in myself. The answer shows the sums, but it can't link back to the documents, so a reviewer would still open them to check.

| 6.3 Astra | 6 Luna |
|---|---|
| ![6.3 Astra holds the invoice and states the rate as settled](assets/teardown-chatgpt-task1-astra.png) | ![6 Luna rejects the invoice and adds a condition](assets/teardown-chatgpt-task1-luna.png) |

### Task 2: handle missing evidence

TODO

## Tool 2: TODO

| | Task 1 | Task 2 |
|---|---|---|
| What it answered | TODO | TODO |
| Where trust broke or work slowed | TODO | TODO |
| Screenshot | TODO, save in `assets/` | TODO |

## What this changed in my design

TODO
