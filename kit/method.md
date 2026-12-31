# Method

**Review status: not yet independently reviewed.** A review by an independent statistician is planned. Until then, the figures below have been checked only by the author, against SciPy, and by the automated tests in this repository (see [Tests](#tests)).

## The sample test

The page uses an exact one-sided binomial bound (Clopper-Pearson) at 95% confidence. It is the same logic auditors use when they test a control by attribute sampling.

**How many items to check when you expect no errors.** If the true error rate were *r*, the chance that a random sample of *n* items contains no errors at all is (1 − *r*)<sup>*n*</sup>. The page picks the smallest *n* for which that chance is below 5%:

*n* = ln 0.05 ÷ ln(1 − *r*), rounded up

| Highest error rate you can accept | Items to check, if you find no errors |
|---|---|
| 1% | 299 |
| 2% | 149 |
| 3% | 99 |
| 5% | 59 |
| 10% | 29 |
| 20% | 14 |

**How many items to check if you expect a few errors.** A larger sample lets you find some errors and still support the rate you set. The page picks the smallest *n* for which finding *k* or fewer errors would have at most a 5% chance if the true rate were *r*.

| Highest error rate you can accept | No errors | 1 error | 2 errors | 3 errors |
|---|---|---|---|---|
| 2% | 149 | 236 | 313 | 386 |
| 5% | 59 | 93 | 124 | 153 |
| 10% | 29 | 46 | 61 | 76 |

Decide how many errors you will allow before you draw the sample. Choosing after you have seen the results breaks the test.

**What a count of errors supports.** For *k* errors in *n* items, the upper bound is the error rate at which finding *k* or fewer errors would have only a 5% chance. The page finds it by bisection and rounds it up to one decimal place, so it never understates the bound.

| Items checked | Errors found | Error rate the sample supports (95% upper bound) |
|---|---|---|
| 59 | 0 | 5.0% |
| 59 | 1 | 7.8% |
| 59 | 2 | 10.3% |
| 100 | 0 | 3.0% |
| 100 | 2 | 6.2% |
| 120 | 3 | 6.4% |

One error in 59 items is an observed rate of 1.7%, but the sample only supports a rate of up to 7.8%. So one error in 59 does not support a vendor's claim of 5% or better. The bound is what counts, not the observed rate.

The figures in these tables were recomputed separately with SciPy's binomial and beta distributions. The automated tests repeat that check, and check the page against these tables, on every change.

## The saving split (buyer's seat)

- Labour cost removed (estimate) = price before AI × labour share of the vendor's price × share of the work AI does
- Extra rework = (hours a week spent checking or fixing now − hours a week spent checking the same work before AI) × 52 × cost of one hour
- Real saving = price cut − extra rework
- Only the checking added since AI counts against the saving. If checking fell, the extra rework is negative and adds to the saving.
- The split shows how much of the estimated labour cost removed reached you, how much your extra rework used up, and how much stayed with the vendor and its suppliers.

## Labour share: price or cost

The two tabs ask for labour share on different bases, because each seat sees different figures.

- **I buy the service** asks for labour as a share of the vendor's **price**: the invoice is what a buyer can see.
- **Behind the vendor's price** asks for labour as a share of the vendor's **cost**, alongside its operating margin.

They are linked: share of price = share of cost × (1 − operating margin). At the default 70% of cost and a 12% margin, labour is about 62% of the price. The vendor tab shows the converted figure under the slider.

## The check under each table

- **Behind the vendor's price** and **I do the work:** the last row (the provider's added profit, or what the employer and its customers keep) is worked out from costs before and after AI, not as a remainder. The check compares the sum of the rows with the labour cost removed. It is a cross-check between two routes to the same figure.
- **I buy the service:** a buyer cannot see the vendor's costs, so the last row is the balancing figure, what is left after the rows above. The check only confirms that the table adds up. It does not test the estimate.

## Assumptions and limits

- The labour share of the vendor's price is something a buyer cannot see. Treat it as an assumption, test a low and a high value, and ask the vendor for it.
- One steady year: no transition cost, redundancy cost or growth in volume.
- Errors that nobody catches are not priced.
- The questions the page produces are prompts for a conversation. They are not legal advice.

## Tests

The tests in [`tests/`](../tests/) run on every change through GitHub Actions:

- `check_method_tables.py` recomputes every table in this file with SciPy.
- `page.test.js` loads the page and checks that it shows the figures in these tables, that the formulas above give the figures on the page, and that each check under a table behaves as described.
