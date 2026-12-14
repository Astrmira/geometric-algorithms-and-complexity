# Residual geometry for nearly every marker, not one chosen witness

Use the common 3D label realization and notation of
[variance packing](../c1-allshift-variance-packing/README.md)
and the same parameters G,H_j,R_j and ε of the
[nested-pack inverse](../c1-allshift-inverse/README.md).
Assume as there that ≥αD dyadic thresholds have strong net
cost ≥cWD/k for fixed α,c>0, as D→∞. At all but o(D)
of those thresholds there is a subfamily still costing
≥cWD/(2k) with the following stronger property.

For every residual path and every grid gap H_j there are
at least floor(R_j/2) vertex-disjoint bad triple spans of
moderate nonflat hits. For a span with endpoint representatives
x,y and middle a-cell U, let M(U) be the full weighted set of
labels in the (a+G)-parent of U but not in U. Its weight is
positive by nonflatness. For **all but less than 1/D of
the weight of M(U)**, an individual marker m∈M(U) admits no
ball taking x,y,m with at most H_j competitors at each endpoint
level. Thus for every such marker there are at least
ceil((H_j+1)/4) disjoint variance-dominating sparsely supported
competitor witnesses on that same pair of endpoint rosters.
They include the marker on their reference side, and use
≤5 total sites each. The competitors may depend on m;
no claim is made of disjointness of their supports across
different markers of the same triple. The distinct triple
spans give distinct endpoint levels as before.

The same residual paths also fail ordinary menu payment on
one fixed marker for each bad triple span, by including that
marker's certificate in the enlarged acceptance rule. The
near-full-mass claim here concerns arbitrary artificial balls.

## 1. Simultaneously certify any positive marker mass

Use the same small-threshold cutoff k≤W/(D2^d) and trivial
net as in coarse runs, leaving only O(D) relevant dyadic
thresholds. Choose any fixed representatives of all cells.
Take K=ceil(100D²) independent samples with replacement
from every M(U), proportional to label weight; these lists
may be sampled independently and shared across all k, j.
For each pair of ordered endpoint levels, middle level,
shift, cutoff k, grid j and triple of cells, the set of
markers that permit a pay-by-arbitrary-ball certificate
is **fixed before sampling**. It depends only on the
three cell locations and the two fixed k-filtered rosters
at the endpoint levels, not on which target test selected
the three hit cells. In particular a different realizing
ball for the same trace does not affect it. If this set
has relative mass at least 1/D, its chance of being missed
by all K draws is ≤exp(−K/D).

Each level/shift has at most 2^d distinct cells, regardless
of label duplication or extreme weights. Thus the total
number of these events is at most D^{O(1)}2^{3d}, counting
the O(D) thresholds and grid values (including unused
levels and triples only increases the count). A union
bound gives probability <1 of any failure for sufficiently
large D. Fix all the sampled lists at such a successful
outcome. Repeated markers are fine and no distributional
assumption on original sites is used.

## 2. Reuse paid-run recursion and the interval packing inverse

Now a triple pays if it pays artificially for **any** sampled
marker in its list, or by the ordinary menu payment on a
fixed marker. In the fixed-pivot endpoint graph, subdivide
artificial edges by chosen marker index to obtain a common
signed marker in each class, paying the extra factor K in
the graph count. A target form excludes any of these marker
labels while the artificial ball takes it, irrespective of
other marker signs. Blockers and thinning are unchanged.
The total graph factor is O((K+H_j)2^(2H_j+O(1))), since
B=H_j. Thus the exponent in the stretch count acquires
only O((j' + 1) log₂K) at a halving depth j'; use j' for
the stretch scale and j for the outer grid gap. On this
grid with L_j=floor(D/R_j), L_j/H_j=Θ(2^Δ), the depth is
O(Δ) and h_min≥sqrt(L_j H_j)−1. Since
log₂K=O(log D), this new overhead is o(h_min) uniformly.
The original sampling and repairs therefore still cost
O(WD²/(ε²Δ)) per grid point. Integrate and sum exactly as
in the linked inverse to retain the same ≥half-cost
subfamily at all but o(D) hard thresholds.

For each residual path no partition into ≤R_j paid runs
exists, so the gap interval theorem gives at least
floor(R_j/2) disjoint bad triple spans. At a bad triple
no sampled marker pays; the fixed success event in §1
forces the entire payable marker mass below 1/D.
Every remaining marker gives the exact variance transversal
obstruction in the linked proof. No sample is substituted
for the actual universe of competitors or for the final
hitting set.

This is a conditional obstruction for the prescribed
three-dimensional shift-widening picture. In particular
it does not bound arbitrary balls on a free point set,
provide an asymptotic shape classification of M(U), or
prove that the required variance circuits cannot be dense.
