# A1: constant-degree robust graph retrieval with few exact query reads

Fix a finite h-net P of a convex Euclidean region Ω in dimension d,
with h>0. One can store a directed graph on P with O_d(|P|) arcs,
uniform constant out-degree, and a query procedure that returns the
exact nearest site (including a deterministic tie rule) even when all
approximate scores have adversarial history-dependent errors of at most
δ in **distance**, for δ≤h. The graph need not contain all radius
neighbors of all data sites, unlike the [direct kNN guarantee](../robust-knn-trajectory/README.md).
For i.i.d. uniform points in a fixed-dimensional cube, the construction
has sublinear approximate query work simultaneously for all query/entry
pairs with high probability, and O_d(1+nδ^d) **expected exact readings**
for a fixed data-independent query. The expectation is over the points,
not over benign rounding errors.

## Sparse hub-and-list construction

Choose any maximal h-separated subset Q of P (strict or non-strict
separation using consistent equality convention), with an assigned
hub within h for every site. Each hub belongs to its own cluster.
Q is a 2h-net of Ω, and the number of hubs at distance ≤R=12h
from another is at most (1+2R/h)^d by disjoint h/2 open balls.
Store all hub↔hub arcs at this radius. Give every non-hub a pointer
to its hub, and a successor in its cluster's linked list if present;
each hub has one pointer to its list. These list and hub edge roles
are stored labels. The graph has constant maximum directed out-degree
and linear space, regardless of maximum cluster cardinality.

Start at the assigned hub of any entry point. While the actual
distance r exceeds R−2h, choose the lowest noisy score among the
hub neighbors. The standard waypoint at distance R−2h on the segment
toward the query lies in Ω. A hub within 2h of it is an R-neighbor
and decreases the distance by at least R−4h, so an arbitrary bounded
error lowest-score choice decreases it by at least R−4h−2δ.
Thus traversal takes at most
`ceil_+((r_start−(R−2h))/(R−4h−2δ))` moves.
To avoid exact reads on each current hub, use its certified noisy
distance interval against the threshold R−2h. Only if the interval
straddles the threshold is an exact hub read needed. If this read is
nonterminal, the remaining distance is at most threshold+2δ;
the next step settles below the threshold by the strict progress
gain >2δ. The algorithm then knows it is terminal without a second
exact hub read. It uses no global query-coordinate cell lookup.
If an external spatial hash is allowed, a fixed-dimensional grid
may yield a faster query; the point here is the sparse graph-only
traversal and exact-read count, not an optimal spatial index.

At the terminal hub x, scan the lists of x and all its R-hub
neighbors using approximate scores. All globally nearest sites
p are included: query-to-p ≤h, p-to-assigned hub ≤h, and x-to-query
≤R−2h. If U is the smallest approximate upper bound s(p)+δ
among these candidates, read exactly only candidates with
s(p)−δ≤U. This includes all exact minimizers and retains only
sites whose true distance is at most r_*+4δ for r_* the exact
NN distance. Compare those exact values using the chosen tie rule.
Every scanned site lies within 2R−h of the query (terminal to
its hub ≤R, transfer within its cluster ≤h), and thus the scan
is genuinely local even without a separate per-entry index.

## Uniform cube and fixed-query bounds

For n uniform points in [0,1]^d use the same packed-cell covering
event as the earlier kNN packet: set
`m=floor((n/(3 ln(n/zeta)))^(1/d))≥1`, h=sqrt(d)/m, and
require every m^d cell to be nonempty. With high probability this
holds. Also with high probability, every cell contains
O_d(log(n/zeta)) sites, by the binomial mgf and a union bound
(e.g. E[2^X]≤exp(n/m^d); for fixed d and m≥1, n/m^d=O_d(log(n/zeta))).
A ball of radius 2R−h intersects only O_d(1) cells.
Consequently total approximate distance work is
O_d(m+log(n/zeta)) for every query and entry on the event
(each move uses constant number of hub scores); the graph
itself has O_d(n) arcs. Exact candidate scoring is potentially
smaller than that local approximate scan.

For any fixed q independent of the sample, uniformly even on
the cube boundary, the expected number of sites within
r_*+4δ is O_d(1+nδ^d). Indeed the ball is contained in
the union of balls of radii 2r_* and 8δ.
The expected count for 8δ is O_d(nδ^d). For 2r_* use the
indicator for each sampled point x at distance t: all other
points must avoid the ball of radius t/2, which inside the cube
has volume at least c_d t^d for all 0≤t≤sqrt(d)
(by using an inward octant and a suitably truncated smaller ball).
Integrating `n exp(-c_d (n-1) t^d)` over x gives O_d(1)
by radial integration. Include the possible one exact hub read.
This bound counts exact candidate calls conditional on the
high-probability net/occupancy event too, up to its reciprocal
probability, since the worst-case interval proof is pointwise
for every data set and error history on that event.
For δ=O(n^-1/d), the number of actual exact distances stays
constant in expectation for fixed q. Arbitrary adaptive query
selection by an adversary who sees the sample may instead hit
an atypically crowded region; we do not assert the same
constant expectation there. Uniform bound on approximate work
and correctness is not restricted to independent queries.

The replay below evaluates exact rational distance/score controls
on sparse 1-D clustered layouts, including all sign extremes of
the noisy choice, filtered exact ties, and cluster lists. This
is a control on the deterministic mechanism, not a finite-sample
fit of the random-case expectation.
