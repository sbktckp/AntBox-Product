# Usability and iteration

Two people tried the prototype. Each got stuck in a different place, and I changed both screens.

## Who tested it

| Tester | Who they are | Where they got stuck |
|---|---|---|
| T1 | 2nd-year computer science student | Following the calculations |
| T2 | Business owner | The bill where the digits weren't visible |

## What I asked them to do

1. Start the tool and decide what to do with the first bill.
2. Open INV-107, say what's wrong with it and how you know.
3. Record that the higher price was approved.
4. Open INV-112 and decide what to do.
5. Find what you decided on INV-107 and why.

## Changelog

| What broke | Who | Likely cause | What I changed |
|---|---|---|---|
| The calculation was hard to follow | T1 | The screen showed 80 × ₹50 and 80 × ₹60, then jumped to +₹800. The reader had to do the steps between | Each line now shows its own total, and the disputed line spells out the sum: "₹10 extra on each of 80 = ₹800 too much" |
| It wasn't clear what to do when digits were missing | T2 | The screen asked for a rate the reader couldn't see either | It now lists what the copilot can and can't read, labels the smudge, and adds a button to ask the supplier for a clearer copy |

### Fix 1: the calculation

| Before | After |
|---|---|
| ![Before: the comparison shows quantities and rates, with no line totals](assets/usability-before-calculation.png) | ![After: each line has a total and the 800 rupee sum is written out](assets/usability-after-calculation.png) |

### Fix 2: the smudged bill

| Before | After |
|---|---|
| ![Before: the screen asks for the missing rate](assets/usability-before-smudged.png) | ![After: the screen lists what it can and can't read, and offers to ask the supplier](assets/usability-after-smudged.png) |

## Limits of this test

- Two people can reveal problems, but can't show how common they are.
- I noted where each person got stuck, but not their times or exact words. Next time I'd record both.
- The causes above are my reading of what happened.
- I haven't retested the new screens with either person yet.
