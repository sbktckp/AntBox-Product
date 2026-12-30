# Competitive teardown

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

**What it got right:** it held the bill and saw that the note "approves the increased quantity but does not authorize a price increase."

**Where trust gets shaky:** it gives an "unapproved difference" of ₹1,000. That figure prices the extra 20 chairs at the original ₹50, a rate nobody agreed for them. The answer labels ₹5,000 as the total "at original rate", but never says that the rate for the extra chairs is unknown.

**What slows the work:** the reviewer has to notice the assumption before using the ₹1,000 in a message to the supplier.

![ChatGPT holds the bill and reports an unapproved difference of 1,000 rupees](assets/teardown-chatgpt-task2.png)

## Tool 2: Gemini

### Task 1: find a rate error

I used the Helium model on its High setting.

**What it got right:** it worked out ₹5,200, found the ₹800 overcharge and traced all of it to the original 80 chairs.

**Where trust gets shaky:** the line with the right answer carries two more comparisons: 15.4% over the authorised total, and ₹2,000 or 50% above the original order. The ₹2,000 includes the 20 chairs that were approved, so it isn't money to dispute.

**What slows the work:** I asked a yes-or-no question and got six steps of working first. The ₹800 only appears in step 6. As with ChatGPT, nothing links back to a document.

![Gemini shows six calculation steps, with the 800 rupee overcharge in the last one](assets/teardown-gemini-task1.png)

### Task 2: handle missing evidence

I ran the same prompt twice.

**What it got right:** both answers held the bill and said the note doesn't approve a new rate. Both also noticed that nothing confirmed the delivery. The second answer openly marked the missing rate as "Not stated (assumed ₹50)".

**Where trust gets shaky:** the same bill gets more than one gap. The first answer opens with ₹2,000 above the order and ends with "resolve the ₹2,000 discrepancy", while its table shows ₹1,000. The second opens with both numbers. Each figure has a logic, but the reviewer has to work out which one to raise with the supplier.

**What slows the work:** one yes-or-no question returned a table, several findings, three recommended actions and three follow-up prompts. The one thing to settle, the rate for the extra 20 chairs, is buried among them.

| First run | Second run |
|---|---|
| ![Gemini's first answer opens with a 2,000 rupee gap](assets/teardown-gemini-task2-run1.png) | ![Gemini's second answer marks the rate as not stated](assets/teardown-gemini-task2-run2.png) |

## What this means for my design

Both tools found the problem in every test. Finding it wasn't the weak point. **Showing what to check was.**

| What I saw | What my prototype does |
|---|---|
| An assumed rate sits inside a confident total | Leaves the total open and asks when a rate is unreadable or approvals conflict |
| One bill gets two different gaps | Shows one difference, on the line that caused it |
| A long answer hides the open question | Puts the problem, the reason and the buttons first |
| Sums have no link to the documents | Links each figure to its source line |

## Limits of this test

I typed short, made-up records into general chat tools. I didn't test uploaded files or dedicated invoice software, and a rerun may give a different answer.
