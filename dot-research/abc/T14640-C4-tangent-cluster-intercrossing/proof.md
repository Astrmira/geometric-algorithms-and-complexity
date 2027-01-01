# Tangent cluster blow-ups have convex inter-cluster crossing order

## 1. Geometric theorem independent of the metric

Let C=(p_1,...,p_r) be cyclically ordered strictly convex-position planar centers, with r>=3. For each center choose a directed supporting tangent v_i in the counterclockwise boundary orientation: the line p_i+R v_i meets no other center, and det(v_i,p_j-p_i)>0 for every j!=i. For a circle choose its usual counterclockwise tangent.

Replace each center p_i by a nonempty finite cluster of nearby distinct actual sites. Suppose, along a convergent sequence of such cluster stocks, that every normalized secant of two sites in the same cluster tends uniformly to the tangent line R v_i. In particular after choosing the direction by increasing projection onto v_i, the unit secant tends uniformly to the directed v_i. Cluster cardinalities may be variable or arbitrarily large; uniformity of this secant-direction assumption is essential.

Order the sites inside each cluster by increasing tangent projection, and concatenate the clusters in their cyclic center order. This produces a cyclic block order of all N cluster sites, where each cluster is a contiguous block.

**Theorem.** For all sufficiently small cluster perturbations satisfying this uniform tangent condition, the proper crossing relation between any two actual inter-cluster segments (each segment connects different clusters, with four distinct endpoints) is exactly their alternating-endpoint crossing relation in the cyclic block order. This holds even if many actual sites are strictly interior to the complete stock hull, and regardless of crossings involving internal cluster segments.

Proof: A triple of distinct actual sites from three different centers has the same orientation as its limiting center triple, for sufficiently small perturbation. There are only finitely many center triples and every such determinant is nonzero. For a triple with two sites x,y from one cluster i and one site z from cluster j!=i, choose the tangent order x before y. Then the normalized secant (y-x)/||y-x|| tends uniformly to v_i, and z-x tends to p_j-p_i. Consequently

    det((y-x)/||y-x||, z-x) > 0

for sufficiently small perturbations, uniformly over all such triples, because det(v_i,p_j-p_i)>0 for the finite center pairs. This is exactly the positive orientation expected when listing the two same-cluster points in order followed by any other center in their cyclic order. Cyclically rotating triples preserves orientation and other permutations reverse it as usual.

The four endpoints of two inter-cluster edges can never include three sites from one cluster (each edge has at most one site there). Thus every orientation determinant needed for their proper-crossing criterion belongs to one of the two cases just proved. They agree with the signs for four points in convex position with the specified cyclic block order. Hence the actual segments cross exactly when their endpoints alternate in that order. This argument is uniform at every intra-cluster scale because the secant direction was normalized before taking its determinant; it does not require a lower bound on the distance between two tiny same-cluster points.

## 2. Exact crossing matching and common-metric lower bounds

Let the cluster sizes be k_1,...,k_r, N=sum k_i, and M=max k_i. On the cyclic block order there exists a set of pairwise crossing inter-cluster segments of cardinality

    L = min(floor(N/2), N-M).                         (1)

To construct it, keep 2L sites whose cluster counts are all at most L. If M>floor(N/2), retain L sites from the largest cluster and all outside it (there are N-M=L outside in the genuinely dominant case; for the odd borderline M=ceil(N/2), remove one). Otherwise use all points for even N and remove one for odd N. The remaining cyclic order has 2L sites. Pair the first L with the last L in corresponding order, i.e. diametric matching in the selected order. Each pair connects different clusters because each block has length at most L, and any two of these chords alternate. Section 1 implies the actual segments do cross pairwise.

The bound is also the maximum size of a pairwise crossing inter-cluster matching: endpoint disjointness gives floor(N/2), and each edge must have at least one endpoint outside the largest cluster, giving N-M. The actual equality of the crossing relation is why the ordinary diametric construction is valid despite possibly nonconvex stock.

A single common SPD metric cannot serve two crossing ordinary strict empty-ellipse pairs. Indeed evaluate each pair support at the two opposite endpoints of the other segment and average with the positive crossing-point coefficients; affine terms cancel, yielding opposite strict orders of the common quadratic averages. Thus any metric palette covering all inter-cluster pairs needs at least the number (1). In particular **balanced tangent cluster blow-ups** (no cluster containing more than half the sites) require floor(N/2) distinct common metrics; for even N this is exactly N/2.

There is an additional weighted center-diagonal lower, useful for assigning load to individual cluster pairs. For each center pair i,j, the size max crossing matching between their two clusters is min(k_i,k_j), by choosing endpoints in the two corresponding block orders. So at least min(k_i,k_j) different metric layers must contain some edge of that center-pair type. In every layer the set of represented center-pair diagonals is noncrossing on the r convex centers: two center diagonals alternating at four different centers would force the actual selected edges to cross by Section 1. A noncrossing graph on r convex vertices contains at most r-3 diagonals. Therefore for r>=4, summing over the nonadjacent center pairs gives another rigorous lower

    number of metrics >= ceil(
      sum_{nonadjacent i<j} min(k_i,k_j)/(r-3)
    ).

These are lower bounds on the actual shared-metric covering problem; we do not assert that every crossing-free layer can be realized by a common SPD.

## 3. Application to near-common-metric degenerations

In the preceding two-ray splitting theorem (manifest SHA-256 586106f06f773db995a5bb3fa77859c5a08c04873bde6761f6fc1caa6dac4ee6), whenever the distinct nondegenerate limiting center stock has a cyclic Delaunay cell of at least four vertices, every cluster at one of those vertices has all its pairwise secant directions uniformly tangent to that cell's empty circle, at every scale. This follows from the unique weak support of a nonadjacent diagonal and the exact gradient inequalities; the quantitative slope is O(stock-neighborhood + metric-neighborhood). Thus the hypotheses of Section 1 apply to all clusters on that circle in any hypothetical strict complete cover by a near-common SPD bank.

For a complete weak center stock with at least seven centers (and the usual nonexceptional six-center patterns), the earlier classification gives either all centers on one empty circle or all but one on one circle plus an exterior visible apex. The apex cannot itself split if that circle has at least five centers, by the two-ray Voronoi criterion. The exceptional cyclic six-center annulus cannot split anywhere, by the two independent normals at every center.

Therefore in the usual circle or circle-plus-apex pattern, let N denote the number of actual sites in its circle clusters (all sites, or all but the one unsplittable apex), and M their largest cluster size. Even if these sites are not themselves convexly positioned, the number of metrics is at least min(floor(N/2),N-M). If no circle cluster is dominant the asymptotic near-half lower survives this entire multi-scale blow-up regime. Only a dominant cluster, center stock with its own degeneracies, or the remaining small-center patterns can evade this particular lower. This is a genuine new partial restriction on degenerating stocks, beyond the earlier nondegenerate limiting convex-subset theorem; it is not the full global near-conformal bound.

## 4. Exact geometric controls

The supplied rational banks use six distinct circle centers, some with an exterior apex, and replace each by several sites with tangential displacement of order eps and arbitrary second-order radial bumps. The latter deliberately produce many nonconvex intra-cluster shapes, so the full stock is not assumed to be a convex polygon (some arc-apex stocks have only three hull vertices).

The checker independently verifies affine GP, every expected orientation sign of a triple drawn from at least two circle clusters, and every actual disjoint inter-cluster edge pair's proper-crossing predicate against its alternating cyclic block order. It builds an explicit matching of size (1) and checks all its literal crossings. The banks include balanced and dominant group sizes at two small rational scales. These are exact geometric controls of the crossing theorem; they are not positive certificates of complete pair coverage by any metric bank.

No priority claim is made for convex-order crossings themselves; the uniform tangent blow-up transfer and its application to the near-common metric limit are the conclusions here. Run `python3 check.py`.
