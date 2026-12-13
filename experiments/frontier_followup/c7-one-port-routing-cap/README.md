# The one-opposite-port construction reaches its exact cap: 141

The [135-point construction](../c7-141-mixed-off-line/README.md) gives
108 layer-2 triples and 33 additional layer-1/3 triples. The 33 is optimal
in its routing family, not a limit on the geometric problem. Here the
layer-2 vertices are assigned to adjacent half-integer midpoints on one
of the two skew lines; a layer-1/3 vertex uses at most one free port on
the opposite line and the prescribed endpoint on its own line.

Fix a middle digit b. Encode side choices in a 3×3 bit mask, rows a and
columns c. A row cannot be all right (the middle endpoint in the
three-position block cannot be excluded by an adjacent middle); a column
cannot be all left, for the same reason. These are sufficient for
admissible routing: put one unrouted digit in each block center. There
are exactly 174 admissible masks. In a right row, zero routed middles
means all three ports are free, one means only the excluded digit is
free, and two means none is free. Left columns are identical with the
sides reversed.

For a fixed pair (a,c), let t count the b' positions where a free right
port has digit other than c. The eligible layer-1 labels (a,b,c) count
is 0 if t=0, 2 if t=1, and 3 if t≥2, since b' must differ from b.
The left case for layer 3 replaces c by a in the free-port rule. These
counts depend on the routing mask, not the ordering of tied available
ports. The two side scores are therefore each twice the popcount of
the union of three nine-bit eligibility masks plus the popcount of
their pairwise-intersection union. This lets us enumerate the exact
score across all C(176,3)=893,200 unordered choices with repetition.
The maximum is 33, reached by masks 78,149,369 and 14,327 other
unordered choices. The earlier replay independently checks that
all 33 extra eligible labels can coexist geometrically for this choice.

This closes optimization of **one opposite port per outer label**.
It does not exclude multiple target pairs per outer vertex outside
this family, additional layer-2 traces, or general realizations.

Replay: `c++ -std=c++20 -O2 search.cpp -o /tmp/c7-routes && /tmp/c7-routes`.
