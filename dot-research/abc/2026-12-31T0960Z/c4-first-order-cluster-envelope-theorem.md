# C4: exact first-order cluster-envelope geometry and collision capacity

This generalizes the strict two-copy Voronoi split mechanism to arbitrary finite clusters. Its counting restrictions concern **strict first-order Voronoi-facet witnesses**, not all possible geometric collision limits.

## First-order lifting theorem
Let distinct masters \(p_1,\ldots,p_m\) be fixed, and replace each \(p_i\) by \(p_i+\varepsilon u_{i,a}\) for a finite bank of distinct offsets \(u_{i,a}\), \(a=1,\ldots,k_i\). Fix one positive definite metric \(Q\). For an old strict Voronoi facet \(F_Q(p_i,p_j)\), parameterize its bisector by \(c(t)\) over its open feasible interval of strict inequalities. A selected copy \(a\) at master \(p_i\) is the unique first-order closest copy precisely when it uniquely maximizes
\[
(c(t)-p_i)^TQ u_{i,a}.
\]
Similarly a selected copy \(b\) at \(p_j\) uniquely maximizes its own affine function at the same \(t\). Call \((a,b)\) a strict first-order facet pair if some interior \(t\) attains both unique maxima. No such pair is defined on an empty strict old facet.

Every strict first-order facet pair gives a true strictly isolated pair for all sufficiently small positive \(\varepsilon\). Indeed move its old center by \(O(\varepsilon)\) to equate the two selected copies. The gradients of this bisector equation are bounded away from zero because masters are distinct. For any other copy at the same master, the distance difference is
\[
2\varepsilon(c-p_i)^TQ(u_{i,a}-u_{i,a'})+O(\varepsilon^2)>0,
\]
and likewise at \(p_j\). All other masters and their copies retain the old strict margins by continuity. Thus choose a radius strictly separating the two equal inside distances from all outside distances. Pairs within one cluster may independently be realized by strict pair witnesses in its offset stock in the same metric, scaled by \(\varepsilon\); all other clusters are then excluded for sufficiently small scale. Combining these finite witnesses gives a constructive sufficient criterion for a full multi-cluster pair union. No necessity is asserted for actual configurations whose witness centers approach facet boundaries, diverge, or depend on higher-order offsets.

## Pair capacity and sharpness
On a fixed old facet, the maximizing offset functions for each cluster are \(k_i\) affine functions of \(t\). Their upper envelope has at most \(k_i\) intervals with a fixed maximizing line class, because each line's maximizing set is an interval; identical lines can be treated as a single tie class that contributes no strict unique winner. Overlaying two such interval partitions gives at most \(k_i+k_j-1\) open winner-pair intervals. Hence the number of distinct strict first-order pairs accessible from the old facet is at most \(k_i+k_j-1\), including unbounded facets.

This per-facet bound is sharp. In Euclidean coordinates take masters \((0,0),(10,0)\), whose old facet is \((5,t)\). Choose offsets \(u_a=(-a^2/5,a)\) for \(a=0,\ldots,k-1\) and \(v_b=(b^2/5+b/10,b)\) for \(b=0,\ldots,l-1\). The two upper envelopes have line intercepts \(-a^2\) and \(-b^2-b/2\), and distinct ordered transition parameters \(2a+1\) and \(2b+3/2\). All \(k+l-1\) overlay intervals give different strict pairs. The companion exact control checks all \(2\le k,l\le8\), with 49 such banks and 441 predicted strict pairs directly realized by true rational point stocks at \(\varepsilon=10^{-8}\).

For two metrics, complete cross coverage by this strict first-order mechanism requires
\[
k_i k_j\le m_{ij}(k_i+k_j-1),
\]
where \(m_{ij}\in\{0,1,2\}\) counts metrics having the strict old master facet. Consequently any two non-singleton masters must be common old neighbors; the bound rules out first-order strict-facet coverage for two-cluster size patterns \(4+4\) and \(3+5\) at eight points, even with both old facets present. It does not rule out any arbitrary eight-site realizations with those limiting collision patterns via other witness regimes.

## Global normal-fan charge
Let \(h_i\) be the number of vertices of the convex hull of the distinct offset bank at master \(p_i\). For \(k_i=1\) set the transition budget to zero. For a segment hull, count two normal-fan transition rays; for a genuine polygon exactly \(h_i\) rays. Interior or non-vertex boundary offsets can never be unique maximizers of a nonzero linear functional. As \(c\) moves along the old Voronoi cell boundary, a unique maximizing offset at \(p_i\) can change only when \(Q(c-p_i)\) crosses a normal-fan ray. Each such ray corresponds under \(Q^{-1}\) to one ray leaving the interior point \(p_i\). It meets the convex cell boundary at at most one point. In particular the sum over the strict relative interiors of all old facets of (number of distinct strict unique maximizing offsets minus one, truncated below at zero) is at most \(h_i\). A transition at a shared vertex of facets is not double counted; if the boundary is unbounded, the ray may have no crossing at all. Identical support-line classes only reduce strict winner counts.

For an old facet between two clusters, the number of actual distinct strict unique pair winners is at most one plus the number of transitions of the two offset upper envelopes along that facet. Charge these transitions to their respective masters, counting even non-strict tie-class transitions as needed. Across all old facets at master \(i\), each is still associated with at least one distinct normal-fan ray intersecting a facet relative interior. A ray of angle supporting a whole offset edge can change the maximal support class at most once on that facet. Thus for full cross coverage under two metrics the following global necessary charge bound holds:
\[
\sum_{i<j}(k_i k_j-m_{ij})\le2\sum_{i:k_i\ge2}h_i .
\]
For one \(k\)-copy master and \(m-1\) singleton masters, if \(c\) of its old neighbors are common, this specializes to \((m-1)(k-1)-c\le2h_i\le2k\). For eight total points, a three-copy cluster with five singleton masters therefore needs at least four common old neighbors; a four-copy cluster with four singleton masters needs all four common. The \(k=2\) case recovers the earlier strict split charge.

The independent physical control uses 240 rational master/offset/metric banks and 1,036 old facets, always verifying total local charge at most the exact convex-hull vertex count of the offset stock; the largest observed ratio is exactly one. It checks the normal-fan transition consequence and the sharp per-facet overlay constructions, without making an inference about arbitrary higher-order collision mechanisms.
