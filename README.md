# Check your AI vendor's claims

[![tests](https://github.com/arindamrc2024-bot/ai-dividend-calculator/actions/workflows/tests.yml/badge.svg)](https://github.com/arindamrc2024-bot/ai-dividend-calculator/actions/workflows/tests.yml)

An open kit for small organisations that buy AI-enabled services. It helps them check whether a service delivers what was claimed, without needing any data from the vendor: test a random sample of the output, work out the real saving after their own staff's extra rework, and put specific questions to the vendor.

**Live demo:** https://arindamrc2024-bot.github.io/ai-dividend-calculator/

## Status

Concept-stage demo. Every default value is synthetic and describes no real organisation. It has not yet been tested with users, and the method has not yet been independently reviewed. See [CHANGELOG.md](CHANGELOG.md) for what has changed.

## How to use it

1. **Test a sample.** Follow [kit/protocol.md](kit/protocol.md) and record the results in [kit/sampling-sheet.csv](kit/sampling-sheet.csv). The page tells you how many items to check, including how many you need if you allow 1, 2 or 3 errors, and what your count of errors supports.
2. **Work out your real saving.** Enter your invoice, the vendor's claim, and the hours your own staff spend checking the work now and before AI. Only the extra checking counts against the saving.
3. **Ask your vendor.** Copy the questions from the page, or use [kit/vendor-questions.md](kit/vendor-questions.md).

## What is in this repository

| Path | Contents |
|---|---|
| `index.html` | The whole calculator in one file. Open it in a browser. It loads nothing from other sites. |
| `kit/` | Test protocol, sampling sheet, method, vendor questions and case-note template |
| `field-notes/` | Notes from tests, with the rules for publishing them. One so far: a test on a public record, in progress. |
| `tests/` | Automated checks of the page and the method tables (see below) |

The calculator shows the same saving from three seats: the buyer (the default), the people doing the work, and behind the vendor's price. Under each table is a check line. In the vendor and worker tabs, the last row is worked out from costs before and after AI, so the check compares two routes to the same total. In the buyer tab, the last row is the balancing figure, so the check only confirms that the table adds up. Method, worked examples and limits are in [kit/method.md](kit/method.md).

## Tests

Every change runs two sets of checks in GitHub Actions:

- **method.md matches SciPy.** [`tests/check_method_tables.py`](tests/check_method_tables.py) recomputes every sample size and error bound in [kit/method.md](kit/method.md) with SciPy.
- **The page matches method.md.** [`tests/page.test.js`](tests/page.test.js) loads the page in a simulated browser and checks that it shows the figures in those tables, that the formulas in method.md give the figures on the page, and that each check under a table behaves as described, including that a check flags rows that do not add up.

The code was drafted with AI assistance. These tests are how its results are checked against a separate calculation. To run them yourself: `npm install`, then `npm test`; and `pip install scipy`, then `python tests/check_method_tables.py`.

## Translating

All the text that the page's script writes is kept in one block in `index.html`, the `<script type="application/json" id="strings">` block, so no code needs editing. To translate the page, copy `index.html`, translate the visible text in the HTML and the values in that block (keep the keys and the `{slots}`), and set `locale` for number formatting. The tests check that every key the script uses is present.

## Credits and licence

Model and method design: Arindam Roy Chowdhury. Code, page text and kit documents drafted with AI assistance (Claude).

Released under the MIT licence. See [LICENSE](LICENSE).
