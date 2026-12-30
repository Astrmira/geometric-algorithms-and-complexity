# The specified length-127, 25-label literal cubic ancestor of the length-133 target

The rational bank in data.json realizes exactly its length-127 strict
whole-real-axis upper-envelope word on 25 labels. Negating all scores
gives the lower-envelope convention. Coefficients are ascending; the
integer time numerators and coefficient numerators share D=10^10.
All integers are exact decimal strings.

This is the direct abstract deletion parent of target 0, the 26-label
length-133 word in the earlier exact abstract packet
`2026-12-29T1705Z/c7-abstract-exact-26-27/words.json`. Delete its label T,
suppress consecutive duplicates, and rename by first appearance to obtain
precisely the newly realized word. The 27-label length-139 target 4
reduces to this word by two such deletions, E then T. Both chains are
checked. Neither target itself is claimed closed here.

The earlier exact 24-label bank is a direct deletion parent of this
25-label word, deleting J, suppressing duplicates, and canonically renaming.
Starting from that real bank, choose times for the inserted label in the
old run windows and fit its cubic by a linear program with the other
scores fixed. The resulting seed is not feasible (negative estimated
margin). The joint Chebyshev-coordinate sequential LP/search procedure
from the 24-label packet then linearizes all winner comparisons in
coefficient and sample-time increments, with ordered-time constraints,
trust region and line search. It discovers a strictly positive bank in
roughly 221 accepted/attempted iteration indices; the stored final answer
is rounded and checked as exact rationals independently. The numerical
seed used for discovery is supplied in seed.json, and the earlier
search implementation can be used on it. Numerical convergence is not
used as a proof.

Exact verification: all 3048 sample comparisons have positive integer
numerators, minimum 12977603653355311191914376125 over D^4. Rational
root isolation finds 764 individually simple, pairwise separated real
roots of the pair differences, hence 765 full-axis cells including
both unbounded tails. Exact rational midpoint evaluations recover the
displayed word and its 126 unique real switches. Pair projection run
histogram is 68 length-two, 24 length-three, 208 length-four pairs.
The independently executed Python and JavaScript sign inventories agree.

Run `python check.py` with SymPy; `node check-int.js` gives a separate
integer-only sample checker. The roots and full word, not merely a
sampled subsequence, are checked by check.py.
