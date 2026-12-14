# H55 K4-free: three-packing leaves a tight twelve-set

Take sixteen distinct sites in Euclidean three-space, open balls
with threshold three, minimum strong net 12, and suppose the graph H
missing from the exact pairs is K4-free with 55 edges. If H packs at
most three vertex-disjoint diamonds, it packs exactly three by
[the middle joins](../c5-h55-e56/README.md). Choose such A,B,C
maximizing the number r of edges in the remaining four sites R,
breaking ties at r=4 by preferring the paw over a cycle.

**The 12 sites A+B+C have either 32 or 33 edges.** Write L for the
sum of the three join sizes. Each is at most 7 by the [H55 core](../c5-h55-core/README.md);
L≤18 by the [12-site cap](../c5-h55-linking-cap/README.md). Each
R-to-anchor attachment uses at most eight edges as each site has
at most two neighbors in a diamond. The total is 40−r−L.
As in [H56](../c5-h56-packing-three-complete/README.md), at r≤2
all attachments have at most seven edges since an eight-contact
attachment always improves r by replacing one anchor (exchange.cpp,
independent of the total). Hence L≥17 there. At r=3 we need L≥13.
At r=4, R plus an anchor cannot pack two diamonds (else we have four),
so spans at most sixteen by the H55 core; each attachment has at most
seven edges, giving L≥15. No r>4 is possible under maximum three.

For L=13,…,16 try all three-edge and four-edge shapes, respectively
7,11,19 and 30,39 in lexicographic six-bit pair order. Use the H56
attachment-first search and hereditary tests (its base.cpp and packed.h)
with total deficit from 24 equal to L+r−16. Require no single-anchor
replacement improves the residual under the above ordering. Normalize
each attachment by its anchor automorphisms and order the three;
normalize their sorted list under shared residual permutations,
renormalizing each anchor. This acts before the joins are chosen.

Try all ordered join sizes in 0,…,7 summing to L. Keep R plus any
two anchors at most 33 edges; precompute all compatible labeled joins
on each such triple of blocks. Insert the joins in order AB,AC,BC,
using local guards over the full set. After AC all four-sets within
R+A have their final touch; require ≥22. At completion demand all
touches ≥22 and forbid all four-diamond repackings as in H56. Nothing
survives. Counts in LOW.txt have the H56 convention: local attachment
and cached-list counts, then roster, local pass, nonempty triple of
lists, AB, AC, BC, final. L=17,18 and four-packing are not excluded
here. Run sh replay.sh with C++17.
