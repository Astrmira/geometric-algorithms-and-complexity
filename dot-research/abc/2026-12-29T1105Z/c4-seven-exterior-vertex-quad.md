# Extreme-center four-vertex collision cluster exclusion with noncollinear exterior rays

This handles another collision stratum distinct from the prior interior-center and edge-center theorems. Consider a bounded-ratio seven-site strict two-metric full-pair sequence. Four physical labels collapse at c, their first-scale locations form a strictly convex quadrilateral, and the other three physical labels have centers distinct from c (possibly coinciding with each other). Assume c is outside the convex hull of the other limiting centers, so their displacement directions lie in a common open halfplane, and these directions span the plane. Then this entire degeneration stratum is impossible.

The condition that the exterior directions span the plane is important; it is a separate case from all remaining centers lying on one ray from c. No numerical global ratio improvement is asserted.

## 1. A visible convex polygon has exactly one back-facing edge, including actual signs on leading-parallel edges

The weak support-direction visibility proof from `c4-interior-cluster-triangle.md` applies without the interior-center assumption: for every external direction d and every leading cluster vertex u, there exists an outward unit support normal nu of its polygon at u with nu dot d>=0. This follows by normalizing the gradient of an empty ellipse through the corresponding inner and outer labels. Uniform ellipticity provides its lower bound; no upper bound is assumed.

For the cyclic edge outward normals of the strictly convex leading polygon, two consecutive normals with strictly negative product with d make their common vertex invisible in this weak sense. The normals with negative products form one contiguous cyclic block, so at most one edge is strictly back-facing. At least one must be strictly negative (the edge-length-weighted sum of the normals is zero, and the normals span the plane). Thus exactly one edge e_h is strictly back-facing, all the others have nonnegative products. Every leading cyclic edge oriented CCW therefore has negative mixed orientation against the actual exterior site r, except e_h has positive orientation, **unless the corresponding leading edge happens to be parallel to d**. We next prove that those leading ties also resolve strictly negative actual mixed orientations.

Suppose a leading polygon side connects two vertices along a line parallel to d. Choose as tail p the physical label at the endpoint from which d points toward the other endpoint q. An empty ellipse through p,r cannot have a bounded gradient along a subsequence: that would give a strictly positive support-normal dot product with d, whereas the support cone at the tail satisfies nu dot d<=0 (the other vertex lies in direction d). Thus the gradient diverges. Normalized ellipse equality at r gives nu dot d=0; support of the full-dimensional leading polygon at the tail uniquely selects the side's outward normal among the two perpendicular directions. Hence the normalized actual gradient n points inward across the side.

Write actual D=r−p and Qv=q−p=alpha D+beta w, where w is a unit perpendicular to D tending to the leading side's inward normal. Since q−p asymptotically points along D with positive coefficient, alpha>0, alpha→0, beta=o(alpha). If beta<=0, then

    ellipse_power(q) = −alpha D^T Q D + beta n dot w + Qv^T Q Qv <0

for small scale: n dot w is positive, the negative term is bounded below in magnitude by a positive constant times alpha, and the final term is O(alpha²). This contradicts emptiness. Thus beta>0, i.e. the nearer inner endpoint lies on the inward side of the chord to r. Checking either orientation of D against the CCW side gives strictly **negative** orient(side_tail_CCW,side_head_CCW,r). This resolves all the leading projection ties, without assuming how fast any perpendicular offsets vanish.

For a fixed external site, every cyclic side orientation is now negative except one known positive edge h->h+1, with indices modulo k. The rays from that actual external site to the small inner polygon all lie in an angular interval of length <pi, for sufficiently small scales. Their oriented signs are thus those of a linear angular order. The side pattern fixes the complete order: begin after h in cyclic order and end at h, with every forward inner pair in that order having negative orientation against the external site. This determines even diagonal mixed orientations without further assumptions on leading parallelisms.

## 2. Opposite edges cannot both serve as the unique back-facing edge

For a leading quadrilateral write alpha_i∈(0,pi) for the four successive gaps between unit outward edge normals, with sum 2pi. If h is the unique strict back-facing edge for some exterior direction, all other three normals lie in a closed semicircle (nonnegative products). Removing h must therefore create a gap >=pi, necessarily the merged gap alpha_(h−1)+alpha_h because all unmerged gaps are <pi.

If the opposite edge h+2 is also strictly back-facing for some other direction, its merged gap likewise >=pi. The sum of the two merged gaps is 2pi, so both equal pi. Then the two neighbors of h are opposite normals. For an exterior direction making h back-facing, both these opposite neighbors must have product zero; the direction must be perpendicular to their line. The direction making h+2 back-facing must be the *opposite* perpendicular, since h and h+2 lie in the opposite open angular halfplanes between those antipodal neighbors. This is incompatible with all exterior directions lying in a common open halfplane.

Thus the three external back-facing edge types cannot contain any opposite pair. They need not be distinct.

## 3. If an external line splits a full-dimensional cluster, all exterior rays must be collinear

This further necessary condition removes the remaining danger of mixed orientation words due to exterior pair collisions or coinciding angular directions.

Suppose some pair of external labels has different mixed orientation signs at two actual inner labels. Its line meets the inner convex hull and hence approaches c. Along a subsequence its direction tends to the radial direction d of both limiting external sites. Since the outside directions lie in a common open halfplane, these two labels lie along the same ray (not opposite). Order them far/near radially, with any coalescent case ordered by its actual nonzero unit radial separation. For an ellipse joining any inner label p to the far endpoint b, its gradient cannot remain bounded:

* for distinct limiting centers, the nearer site lies strictly inside the limiting segment from c to b; strict positive definiteness of the ellipse puts it strictly inside the ellipse if the gradient has a bounded subsequence;
* for coincident remote centers, a bounded gradient at p would also bound the gradient at b, whose radial component is strictly positive by quadratic equality at p,b. The small near-far separation asymptotically toward c would then place the near site strictly inside the empty ellipse, by the same exact first-order power argument as radial shielding.

Therefore every chosen far-pair ellipse gradient diverges. Its unit limiting outward normal nu has nu dot d=0 by endpoint equality, and must support the leading cluster hull at the given inner label. Hence all leading inner points must lie on the two extreme supporting lines perpendicular to nu=±d^perp. In particular there are inner labels on both of the distinct extreme lines since the leading hull is full-dimensional. Their respective unbounded ellipse normals must select opposite support directions, +d^perp and −d^perp.

Divide the empty-site inequalities for the external sites by the diverging gradient norms of these two inner labels. In each case one gets nu dot d_s<=0 for every exterior limiting vector d_s. The two opposite normals force

    d^perp dot d_s=0  for every s.

This proves that all exterior directions would be collinear, contradicting their assumed planar span. Thus **every one-inner / two-exterior orientation is constant across all inner labels** for sufficiently small scales, without any nonparallel or distinct-center assumption on the individual exterior pairs.

## 4. Exact finite exclusion

Label the four inner points 0,1,2,3 in leading CCW order, so all four purely inner triple signs are positive. The three exterior sites can be labeled 4,5,6 in increasing actual angular order around one inner point within the common open halfplane. Then by section 3 every one-inner / two-exterior orientation is positive with these exterior labels in increasing order. For each outside site let its hidden edge type h be in {0,1,2,3}. Its two-inner orientation signs are determined by the cyclic order cut after h, by section 1. Allow both possible signs of the exterior triple 456. This gives exactly 4³×2=128 words, with 56 satisfying the no-opposite-hidden-type restriction.

The standard-library integer replay `c4-seven-exterior-vertex-quad-replay.py` checks all 128 words' proper crossing graphs of all 21 pair-vertices. It produces 19 explicit odd three-cycles and 93 odd five-cycles. The only 16 formally bipartite words all contain opposite hidden types, forbidden by section 2. In particular every one of the 56 words satisfying the no-opposite restriction has a verified odd cycle. The full results and explicit cycle witnesses are in `c4-seven-exterior-vertex-quad-result.json`. An independent JavaScript scan obtained exactly the same sixteen exceptional type words before the no-opposite geometry ruled them out.

This excludes the entire asserted four-label, four-leading-vertex stratum, including parallel leading edges, remote pairs with arbitrarily small unequal separation rates, and exterior rays that share a limiting direction, provided the exterior rays as a whole span two dimensions. It also supplies the general fact in section 3 for any full-dimensional leading polygon at an extreme center. It does not exclude triangular or collinear leading cluster hulls at exterior vertices, nested collisions with multiple labels at one leading point, or the case of all exterior rays parallel.
