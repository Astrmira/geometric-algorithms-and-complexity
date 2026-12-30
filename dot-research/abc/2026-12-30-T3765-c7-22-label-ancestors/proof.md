# Two exact 22-label literal ancestors for the 26/27 extremal targets

In the upper-envelope convention (negate all scores for lower envelopes), the two
explicit rational banks in data.json have 22 distinct cubic score functions each.
Their literal whole-real-axis winner words are the corresponding stored 109-letter
words, not merely sampled subsequences. Each ascending coefficient row represents
the polynomial (c0+c1 t+c2 t^2+c3 t^3)/D, with D=10^12; stored sample times
are integer numerators divided by D.

The five longer abstract target words are the four length-133, 26-label words and
the length-139, 27-label word in the earlier dot-research archive
`2026-12-29T1705Z/c7-abstract-exact-26-27/words.json`, corresponding to the
abstract bounds in main v5.5 docs/advances/finite.md. The existing length-132
and length-138 literal witnesses are not asserted to realize these longer targets.

The two new bank words are exact abstract deletion descendants of these targets:
delete the specified current label, suppress consecutive duplicates, and rename
labels in order of first occurrence at each step. The data file records six
explicit chains: bank 0 reaches the first and second 26-label targets and the
27-label target; bank 1 reaches the third and fourth 26-label targets and also
the 27-label target. These chains do not imply that the reverse insertions are
geometrically realizable.

## Verification
Independent exact replay `check.py` performs all strict sample comparisons
with integers, then isolates all real roots of every pairwise cubic difference
using exact rational intervals of width at most 10^-32. All 591 real roots of
each bank are individually simple, disjoint, and separated by exact rational
test cells. Evaluate every score exactly at one rational point in each of the
592 cells, including the two unbounded end cells. The compressed cell winner
list equals the stated 109-letter word in each bank. Every winner switch is at
a simple, unique pair root of precisely the two switching labels. Thus there
are no hidden extra runs. This verifies physical whole-axis realizability and
does not rely on a claim about abstract maximality.

Both banks: 2289 strict sample comparisons; pair-projection run histogram
51 with 2 runs, 16 with 3 runs, 164 with 4 runs; 108 actual envelope switches.
Replay also checks all six deletion chains (26 deletions in total).

The banks were obtained by fixing old-bank root windows, searching new-cubic
sample insertions, and jointly solving a linear coefficient LP with pairwise
leading-scale normalization. Numerical search is not evidence of infeasibility:
four 23-label children of these two banks have been tested but no exact witness
has yet been found. The 26/27 one-run gaps remain open.

Run: python check.py (Python 3 plus SymPy).
