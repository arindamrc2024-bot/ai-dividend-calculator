# Check your AI vendor's claims

An open kit for small organisations that buy AI-enabled services. It helps them check whether a service delivers what was claimed, without needing any data from the vendor: test a random sample of the output, work out the real saving after their own staff's rework, and put specific questions to the vendor.

**Live demo:** https://arindamrc2024-bot.github.io/ai-dividend-calculator/

## Status

Concept-stage demo. Every default value is synthetic and describes no real organisation. It has not yet been tested with users. See [CHANGELOG.md](CHANGELOG.md) for what has changed.

## How to use it

1. **Test a sample.** Follow [kit/protocol.md](kit/protocol.md) and record the results in [kit/sampling-sheet.csv](kit/sampling-sheet.csv). The page tells you how many items to check and what your count of errors supports.
2. **Work out your real saving.** Enter your invoice, the vendor's claim and the hours your own staff spend fixing the output.
3. **Ask your vendor.** Copy the questions from the page, or use [kit/vendor-questions.md](kit/vendor-questions.md).

## What is in this repository

| Path | Contents |
|---|---|
| `index.html` | The whole calculator in one file. Open it in a browser. It loads nothing from other sites. |
| `kit/` | Test protocol, sampling sheet, method, vendor questions and case-note template |
| `field-notes/` | Anonymised notes from real tests, and the rules for publishing them |

The calculator shows the same saving from three seats: the buyer (the default), the people doing the work, and behind the vendor's price. Every table ends in a casting check: the parts must sum to the labour cost removed. Method, worked examples and limits are in [kit/method.md](kit/method.md).

## Credits and licence

Model and method design: Arindam Roy Chowdhury. Code, page text and kit documents drafted with AI assistance (Claude).

Released under the MIT licence. See [LICENSE](LICENSE).
