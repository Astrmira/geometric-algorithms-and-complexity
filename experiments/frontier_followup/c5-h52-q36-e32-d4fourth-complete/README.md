# H52, Q36, E32: no 28-edge eleven-set has four degree-four sites

The [first](../c5-h52-q36-e32-d4top/README.md),
[second](../c5-h52-q36-e32-d4second/README.md) and
[third](../c5-h52-q36-e32-d4third-complete/README.md) degree-key
strata are excluded. The only remaining four-low multiset is
(6,6,6,6,6,5,5,4,4,4,4). If some 28-edge eleven-set has four
degree-four vertices, a maximal degree-key one has that multiset.
Any lower-key stratum with fewer than four lows is irrelevant to
that implication. This packet excludes the remaining multiset.

The ordered core generator produces exactly 613 cores of the
target type at D4 indices 1126–1738 inclusive. The screened
incidence extension and ordered degree-key pruning are exactly
those in the third-stratum packet. The 11-core prefilter rejects
47 by the induced linking/closure equations and another 13
for having no eligible four-contact twelve-extension. It retains
553 cores, with 9,900 eligible four-contact masks in total.
These are necessary tests, not realization counts.

The complete extension census covers all 613 cores in 16 disjoint
inclusive shards. It visits 4,071,406 depth-three and 258,780
depth-four induced prefixes and produces four labeled full
graphs, anchored at 1180, 1645 (two labels) and 1651. The ordinary
full-basis linker and exact isomorphism reduction leave two
classes. The joint binary-cell/link replay excludes both: class
0 has no admissible separating cell, and class 1 fails a required
single exact triple in the five-set indexed by mask 1233. See
RECEIPT.txt and CLASSES.txt for the exact class order.

Together with the earlier exclusions of five and six low sites,
every 28-edge eleven-set here has at most **three** degree-four
vertices. In particular, in a 32-edge twelve-set with l≥1
degree-four vertices, each of these l vertices has at most
4−l neighbors of degree five: deleting it leaves the other l−1
degree-four vertices (they are independent) and those newly-low
neighbors in a 28-edge eleven-set. This is a sharpened necessary
condition, not an exclusion of all Q36/E32 realizations or of H52.

Run RECEIPT=1 sh replay.sh for the reproducible terminal check.
Run PREFILTER=1 sh replay.sh to regenerate all cores and the
prefilter; run sh replay.sh for the full census and terminal
check (JOBS=4 by default). The latter uses the preceding packet's
published screened extension code without modification. The
intensive run took about 20 minutes with four concurrent shards
alongside other tasks; runtime is not part of the result.
