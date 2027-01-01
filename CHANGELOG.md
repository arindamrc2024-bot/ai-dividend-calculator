# Changelog

## Unreleased

- **First field note, plan only.** A test of an AI transcript of a small town's public meeting. The standard, sample size and seeded draw are published before checking, with a salted commitment to the sampled lines. The town is not named; results follow once checked and once the town has seen them.
- **Publishing rules** now cover tests on public records: the organisation is named only with its written agreement, sees the results first and may reply, and the plan is published before checking starts.
- **Case-note template** adds who ran the test and how the sample was drawn.

## v0.3, 31 December 2026

- **Checks under the tables.** In the vendor and worker tabs, the last row (the provider's added profit, or what the employer and its customers keep) is now worked out from costs before and after AI rather than as a remainder, so the check compares two routes. In the buyer tab the check is now called a presentation check and says that its last row is the balancing figure. Before, every check passed by construction.
- **Rework baseline.** New field for the hours spent checking the same work before AI. Only the checking added since AI counts against the real saving, and the vendor question uses the extra hours.
- **Labour share.** The buyer tab now says its labour share is a share of the vendor's price; the vendor tab says its figure is a share of cost and shows the share-of-price equivalent.
- **Sample sizes when errors are allowed.** The page and method.md now give the sample size for allowing 1, 2 or 3 errors (93, 124 and 153 at 5%).
- **Review status.** method.md now says the method has not yet been independently reviewed.
- **Without JavaScript,** the page now points to the protocol and the method tables.
- **Field notes** wording now says there are no notes from tests yet.
- **Automated tests** in GitHub Actions: SciPy recomputes the method tables, and the page is checked against them.
- **Translation readiness.** All text the script writes now sits in one strings block, outside the code.
- With the new "before AI" field at 0, every default result is the same as in v0.2.

## v0.2, 20 December 2026

- The page now opens with the sample test, followed by the real-saving calculator and the questions for the vendor.
- New title: "Check your AI vendor's claims". The saving split is now step 2.
- The provider tab is renamed "Behind the vendor's price" and framed for buyers.
- New `kit/` folder: test protocol, sampling sheet, method with checked examples, vendor questions and a case-note template.
- New `field-notes/` folder with the rules for publishing notes from real tests.
- Added a page description and link-preview tags, and removed tags left over from the Claude artifact the page was first built in.
- The credit line now covers page text and kit documents as well as code.
- No formula or default value has changed.

## v0.1, 18 December 2026

- First public version: "Who captures the AI dividend", a calculator with buyer, worker and provider views and a sample-size test.
