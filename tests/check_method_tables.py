"""Recompute every table in kit/method.md with SciPy and fail if any figure differs.

Run: python tests/check_method_tables.py   (needs scipy)
"""
import math
import pathlib
import sys

from scipy.stats import beta, binom

ALPHA = 0.05
METHOD = pathlib.Path(__file__).resolve().parents[1] / "kit" / "method.md"


def tables(md):
    """Return each markdown table as (header cells, list of row cells)."""
    blocks, block = [], []
    for line in md.splitlines():
        if line.startswith("|"):
            block.append([c.strip() for c in line.strip().strip("|").split("|")])
        elif block:
            blocks.append(block)
            block = []
    if block:
        blocks.append(block)
    return [(b[0], b[2:]) for b in blocks]  # b[1] is the |---| separator


def find(all_tables, first_header):
    for header, rows in all_tables:
        if header[0] == first_header and rows:
            return header, rows
    sys.exit(f"Table starting '{first_header}' not found in {METHOD}")


def smallest_n(rate, k):
    """Fewest items for which finding k or fewer errors has at most a 5% chance at this rate."""
    n = k + 1
    while binom.cdf(k, n, rate) > ALPHA:
        n += 1
    return n


def pct(cell):
    return float(cell.rstrip("%")) / 100


def main():
    all_tables = tables(METHOD.read_text(encoding="utf-8"))
    failures, checked = [], 0

    # 1. Items to check when no errors are allowed: closed form, and the smallest n that works.
    _, rows = find(all_tables, "Highest error rate you can accept")
    for row in rows:
        if len(row) != 2:
            continue
        rate, shown = pct(row[0]), int(row[1])
        closed = math.ceil(math.log(ALPHA) / math.log(1 - rate))
        exact = smallest_n(rate, 0)
        checked += 1
        if not shown == closed == exact:
            failures.append(f"no-error size at {row[0]}: table {shown}, formula {closed}, SciPy {exact}")

    # 2. Items to check when 0 to 3 errors are allowed.
    header, rows = next((h, r) for h, r in all_tables if h[0] == "Highest error rate you can accept" and len(h) == 5)
    for row in rows:
        rate = pct(row[0])
        for k, cell in enumerate(row[1:]):
            exact = smallest_n(rate, k)
            checked += 1
            if int(cell) != exact:
                failures.append(f"size allowing {k} errors at {row[0]}: table {cell}, SciPy {exact}")

    # 3. Upper bound for k errors in n items, rounded up to one decimal place as the page shows it.
    _, rows = find(all_tables, "Items checked")
    for row in rows:
        n, k, shown = int(row[0]), int(row[1]), row[2]
        bound = beta.ppf(1 - ALPHA, k + 1, n - k)
        expected = f"{math.ceil(round(bound * 1000, 9)) / 10:.1f}%"
        checked += 1
        if shown != expected:
            failures.append(f"bound for {k} errors in {n}: table {shown}, SciPy {expected}")

    if failures:
        print("method.md does not match SciPy:")
        for f in failures:
            print("  -", f)
        sys.exit(1)
    print(f"method.md tables match SciPy ({checked} figures checked).")


if __name__ == "__main__":
    main()
