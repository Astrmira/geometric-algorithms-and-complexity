# A4: sharp shifted-quadratic origin-separation threshold, with true hyperbolic boundary stocks

The preceding shifted small-W theorem states: for finite nonzero points V⊂R^d, d≥2, and fixed c≥0, strict cover 2p·v>||v||²+c, a feasible fractional cover with W<d/(d−1) implies 0∉conv V. The strict inequality cannot be enlarged to W≤d/(d−1), even with feasible integer cover K=2, actual rational coordinates, and every site self-covering. We give a single explicit construction sharp in all dimensions and all shifts. At c=1 its inverse Poincaré coordinates give genuine hyperbolic stocks; c=0 gives ordinary inverted Euclidean stocks. It does not say origin-containing stocks of K exactly 3 attain the boundary.

## Construction

Let ℓ=(1,…,1)∈R^d and e_i the standard basis. Take any positive rational a sufficiently large that R²=a²(d−1)/d>c (an integer a is possible). Write
    u_i=a(e_i−ℓ/d),       p_i=−d u_i+Zℓ,
    Z=2da,                i=1,…,d.
These are 2d distinct nonzero actual sites. The u_i make a centered regular (d−1)-simplex in the hyperplane orthogonal to ℓ; their sum is zero, squared norms R², and u_i·u_j=−a²/d for i≠j. The p_i have common squared norm d² R²+d Z², strictly greater than c, and their common axis is nonzero, so the sets U,P are disjoint. All sites self-cover.

The entire same-stock table is explicit:
- u_i covers u_i and no other u_j, since the offdiagonal dots are negative.
- p_i does not cover u_i because p_i·u_i=−dR²<0.
- For j≠i, 2p_i·u_j=2a²>R²+c (because c<R²≤a²). Thus p_i covers exactly d−1 of the core targets u_j.
- Every p_i covers every p_j, including itself. For i≠j,
    2p_i·p_j−(||p_j||²+c)
        = d Z²−d a²(d+1)−c
        >0
  using Z=2da and c<R²<a².
- No u_i covers any p_j: all their mutual-products doubled are at most 2a², whereas ||p_j||²+c≥d Z²>2a².

Thus only the following rows occur: a core candidate covers its own core target; each outer candidate covers every outer target and all core targets except one. There are no hidden labels and every p_i itself is a target.

## Exact optimum and origin containment

Choose fractional weights 1/(d−1) on each p_i and zero on u_i. Every core target is covered by exactly d−1 of these weights, and all outer targets by their entire sum. This gives W≤d/(d−1).

The dual assign weight 1/(d−1) to each core target and zero to each outer target. Any p_i's total dual coverage is exactly one and any u_i's is 1/(d−1)≤1, so dual feasibility gives W≥d/(d−1). Thus W=d/(d−1) exactly.

Any two DISTINCT outer candidates cover the entire stock. No single candidate covers all because each p_i misses its own core u_i and each u_i misses all outer labels. Therefore K=2 exactly. Finally 0∈conv{u_i} because their average is zero (and all remain actual labels).

For c=1 every site has norm>1. Put the actual Poincaré coordinate of v equal to v/||v||², inside the open unit ball. The preceding hyperbolic inversion identity is exact, so this shifted table is realized by true H^d distances with K=2,W=d/(d−1), despite 0 belonging to the convex hull of the inverted stock. For c=0 inversion gives actual Euclidean coordinates and exactly the analogous conclusion. The entire family is rational when a,c are rational; arbitrary real c≥0 is covered by choosing a sufficiently large integer.

Hence the shifted separation bound's strict W threshold is exactly sharp, not merely a proof artifact. In fixed K=3 gap applications one must retain the separate high-W argument at equality, as done in the preceding hyperbolic-equivalence theorem.

## Independent exact replay

For dimensions 2 through 12 and shifts c=0,1,4,31,101/3, the native replay constructs the actual homogeneous rational V, checks every ordered shifted comparison against the explicit table, all distinctness/self-cover, primal/dual fractional constraints, exact simplex barycenter, and actual pair cover minima. At c=1 it also inverts to rational Poincaré coordinates, computes genuine unit hyperboloid coordinates, and independently compares every ordered hyperbolic strict test with the shifted table. At c=0 it likewise checks physical Euclidean inversion. This finite control supplements the general proof and confirms equality at the precise boundary without assuming K=3.


Exact replay stats: {"asserts":23342,"banks":55,"ordered":12980,"coreCoverage":3245,"primalRows":770,"dualRows":770,"pairChecks":1430,"hyperBanks":11,"hyperRows":2596,"euclidBanks":11,"euclidRows":2596}. The 55 banks include 11 actual hyperbolic and 11 actual ordinary Euclidean inversions, both with 2,596 exact ordered comparisons; all 12,980 shifted-cover comparisons and 770 primal/770 dual constraints pass. Data parts 1–3 contain banks in native sequential order with shared stats.
