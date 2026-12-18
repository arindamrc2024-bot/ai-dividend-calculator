# Who captures the AI dividend

Open calculator showing where the labour cost removed by AI goes, seen from three seats: the buyer of a service, the people doing the work, and the provider.

The buyer's view is written for small organisations that buy AI-enabled services and cannot see what the vendor saves. It works from their invoice, the vendor's own claim and a count of the hours their staff spend fixing the output.

**Live demo:** https://arindamrc2024-bot.github.io/ai-dividend-calculator/

## Status

Concept-stage demo. Every default value is synthetic and describes no real organisation. It has not been tested with users.

## What it does

- **I buy the service:** takes what a buyer can see (old price, price cut, hours of own rework, the vendor's claim) and shows the real saving and how much of the removed labour cost reached the buyer.
- **I do the work:** shows the work taken over, the review work created, and what returns to labour.
- **Provider's view:** the full split between AI vendors, human review, the buyer, workers and the provider.
- **Test a sample yourself:** how many randomly chosen items to check, and what an error count supports (one-sided exact binomial bound, 95% confidence).

Every table ends in a casting check: the parts must sum to the labour cost removed.

## Running it

The whole tool is one file, `index.html`. Open it in a browser. It loads nothing from other sites.

## Credits and licence

Model design: Arindam Roy Chowdhury. Code written with AI assistance (Claude).

Released under the MIT licence. See `LICENSE`.
