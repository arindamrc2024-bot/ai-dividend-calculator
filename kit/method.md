# Method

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

The figures in both tables were recomputed independently with SciPy's beta distribution and match what the page shows.

## The saving split (buyer's seat)

- Labour cost removed (estimate) = price before AI × labour share of the vendor's price × share of the work AI does
- Own rework = hours a week spent checking or fixing × 52 × cost of one hour
- Real saving = price cut − own rework
- The split shows how much of the estimated labour cost removed reached you, how much your own rework used up, and how much stayed with the vendor and its suppliers. Every table ends in a casting check: the parts must sum to the total.

## Assumptions and limits

- The labour share of the vendor's price is something a buyer cannot see. Treat it as an assumption, test a low and a high value, and ask the vendor for it.
- One steady year: no transition cost, redundancy cost or growth in volume.
- Errors that nobody catches are not priced.
- The questions the page produces are prompts for a conversation. They are not legal advice.
