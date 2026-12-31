# How to test a sample of AI output

This takes about an afternoon. You need a list of the items the AI-enabled service produced in one period, one person who can judge each item, and the [sampling sheet](sampling-sheet.csv).

## Before you start

1. **Pick one kind of output and one period.** For example, the supplier invoices the service categorised in November. If you mix kinds of output or months, the result is hard to read.
2. **Write down what "correct" means.** Agree the standard before you look at any item: what a right answer is, what counts as one error, and who decides. Write it at the top of your copy of the sampling sheet. If the standard changes after you have seen the results, the test proves nothing.
3. **Choose the highest error rate you can accept, and how many errors you will allow.** The [live page](https://arindamrc2024-bot.github.io/ai-dividend-calculator/) tells you how many items to check. If you allow no errors: at 5% you need 59 items, at 10% you need 29, and at 2% you need 149. If you expect a few errors, check more: at 5%, 93 items allow 1 error, 124 allow 2 and 153 allow 3. Decide this before you draw the sample.

## Draw the sample

4. **Number every item in the period**, from 1 upwards. A spreadsheet row number is enough.
5. **Pick the items at random.** In a spreadsheet, put `=RAND()` next to each item, sort by that column and take as many rows from the top as you need. Do not take the first items, the latest items or the ones that look odd. The result only holds for a random sample.
6. **Record which items you drew** before you check any of them.

## Check each item

7. **Judge each item right or wrong** against the standard from step 2, and note the type of error in a few words.
8. **Record the minutes spent fixing** each wrong item. Over a few weeks this gives you the "hours a week spent checking or fixing the output now" figure that step 2 of the page asks for. Also estimate the hours a week your staff spent checking the same work before AI. Only the extra checking counts against the saving.
9. **Count the errors.** Enter the items checked and the errors found on the page.

## Read the result

- If the bound the page shows is at or below the rate you set, the sample supports the claim for that period.
- If it is above, the sample does not support the claim. That does not prove the service is poor. It means you cannot rely on it without more checking or a better answer from the vendor.
- Keep the sampling sheet. It is your evidence when you put your questions to the vendor.

## Limits

- The result covers one kind of output in one period. Test again after the vendor changes its model or its process.
- It only counts errors your checker can see. Errors that nobody can detect are not counted.
- If errors cluster in one type of item (one client, one supplier, one language), test that type on its own.
- The method assumes the batch is large compared with the sample, which is the usual case. For small batches it is cautious: it asks for slightly more items than strictly needed.

How the sample sizes and bounds are worked out: [method.md](method.md).
