# A new literal 24-label/121-run cubic ancestor by single-run relocation

The exact rational bank in data.json has 24 cubic labels, all degree at
most three, and realizes its displayed length-121 word as the literal
strict winner sequence on the entire real axis (upper-envelope convention;
negate all scores for lower envelopes). Denominator D=10^10; coefficient
rows are ascending and times are rational integer numerators over D.
All integers in the certificate are strings to avoid JSON rounding.

This particular word is a deletion descendant of the first 26-label
length-133 abstract target and the 27-label length-139 abstract target
from the earlier `2026-12-29T1705Z/c7-abstract-exact-26-27/words.json`.
The two explicit deletion sequences are given in data.json. This proves
an actual geometric ancestor, not that the reverse insertions or either
remaining longer target are realizable.

## Construction/search route

Instead of inserting the difficult label Q last and collapsing the
seven-run local subword (the preceding scale-obstruction packet explains
why this degenerates), start from an existing true higher-label bank.
A suitable 24-label projection of the existing length-138 bank has a
literal length-121 word sharing a length-120 subsequence with this target.
Under the explicit label map the words have identical compressed pairwise
projections. The change is a single run relocation around the local
seven-letter block. A complete search over large label projections exposed
this much stronger initial geometry.

The seed file contains the numerical initial score bank and aligned sample
times used solely to discover the exact witness. The algorithm in search.py
uses Chebyshev coefficient coordinates on a normalized time interval and
joint first-order linearization of every strict winner constraint, including
the sample-time increments and ordered-time constraints. In each trust
region, a sparse linear program maximizes the smallest scaled score gap;
line search and trust-radius changes control actual (not only linearized)
improvement. The initial run had many violated constraints and the exact
witness was found after fewer than 100 iterations. The final scores and
times were rounded to the stated rational denominator and then checked
with exact integers. No numerical optimizer or approximate margin is
needed to verify data.json.

## Exact verification

The independent checker isolates every real root of every pairwise cubic
difference using rational intervals of width at most 10^-32. All 706
real roots are individually simple and pairwise disjoint. Evaluate all
24 polynomials at one exact rational point in each of the 707 cells,
including the two unbounded tails. Compress the cell winners: the result
is exactly the displayed 121-letter word. Each of the 120 winner switches
occurs at precisely the unique corresponding pair root. All 2783 strict
sample comparisons independently pass with integer arithmetic, minimum
numerator 192378435848646102081203956368375 over D^4.

The compressed pair run histogram is 61 pairs of length two, 19 of
length three, and 196 of length four. The exact independent replay also
checks all five abstract deletion operations in the two target chains.

Run `python check.py` with SymPy to verify the proof. The independent
integer-only JS check (node check-int.js) gives a second exact sign
inventory; it does not perform the root isolation.
