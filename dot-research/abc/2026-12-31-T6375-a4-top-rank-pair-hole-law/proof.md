# A4: exact top-rank pair-hole adjacency formula and sharp k−3 factor

## Theorem
In the generic arbitrary-lift rank-domain model of the preceding Euler packet, take k=N−1. Let H be the total number of individual holes (equivalently here, the number of upper-exposed labels whose horizontal projection is in the strict interior of the projected convex hull). Let E_inc be the number of edges in the projected upper triangulation incident to at least one such interior upper-exposed label. Then
    sum_{i<j} H_ij=(N−1)H−E_inc≤(N−4)H=(k−3)H.     (1)
The last coefficient is sharp whenever H>0 is allowed, including the explicit one-hole family from the preceding packet. Thus the asymptotically sharp-order hole bound k−2 from that packet improves by one at the top-rank endpoint, with a concrete exact adjacency formula.

This is a restricted topology endpoint statement; no universal numerical A4 pair-depth constant is changed. A distinct real example below also shows that a convex-projection 2+2 height flip can **increase** total pair holes even while total individual holes and the pair Euler sum stay fixed.

## Proof
Recall D_i^k={g: at most k scores f_l(g)≤f_i(g)}, where scores f_i(g)=z_i−g·p_i and all ties counted. When k=N−1, the complement of D_i is precisely its closed maximizing region
    M_i={g:f_i(g)≥f_l(g) for every l}.
Each such region is an intersection of closed halfplanes, hence convex. In the stated generic arrangement it is either empty or full-dimensional; a nonempty maximizing point corresponds to a supporting exposed upper face (with at most three projected-noncollinear labels), and each such label can be uniquely maximal after a sufficiently small slope perturbation, independently selecting signs among tied comparisons. Nonempty M_i thus correspond exactly to upper-exposed labels. They are bounded precisely when p_i lies in the strict interior of the projected convex hull:
- if p_i is projected interior, the inequalities' recession cone is {0}, since any nonzero direction has an outsider projection on the opposite side from p_i;
- if p_i is a projected hull vertex, a linear separating horizontal direction makes it the unique maximizer for sufficiently far slopes, and yields a nonzero recession direction. By no three projected labels collinear, every noninterior projected label is a hull vertex.

Thus each bounded nonempty M_i contributes one individual hole, and each other label contributes zero. Write H for their number.

The complement of a pair region is M_i union M_j, a union of at most two closed convex sets. Count its bounded connected components. If both are bounded nonempty, they contribute two if disjoint, one if intersecting. If one is bounded and the other unbounded nonempty, they contribute one if disjoint and zero if intersecting. If one is empty its partner contributes just its own bounded/nonempty indicator. Two unbounded regions contribute zero bounded components whether they meet or not. Thus the pair-hole count is the sum of the two individual-hole indicators minus one exactly when the two regions intersect and at least one is bounded.

The nonempty M_i are the ordinary dual upper power regions. For two upper-exposed labels, M_i∩M_j nonempty iff their lifted segment is an edge of the upper convex hull / projected upper triangulation: a supporting common plane exposes their pair or a triple, and in the generic case every pair in such a supporting triple is an edge. Conversely every upper edge has a supporting downward graph plane in this upward-envelope dual convention (equivalently maximize the affine scores; vertical support edge on projected boundary also belongs to an upward graph supporting triangle), so its maximizing regions meet. Hence sum of the subtractions is exactly E_inc. Summing individual indicators over unordered pairs contributes (N−1)H. This proves the exact identity.

Let h be the number of horizontal convex-hull vertices, all upper-exposed. The projected upper triangulation has h+H vertices and boundary h, so its total edges are 3(h+H)−h−3 = 2h+3H−3. The edges with both endpoints among the h horizontal hull vertices form a noncrossing straight-line graph on a convex polygon, including its boundary, with at most 2h−3 edges. Consequently
    E_inc≥(2h+3H−3)−(2h−3)=3H,
proving (1). Equality holds iff that induced graph on projected hull vertices is a maximal triangulation of their polygon. The earlier real satellite family has h=3, H=1, E_inc=3 and N−4 pair holes, attaining this bound exactly for every N≥4 of that family. This uses real geometry, not a rank-mask relaxation.

## Exact 2+2 flip obstruction
Use six actual points, zero-based:
    (-30,0,0), (0,12,1), (30,0,0),
    (-3,-7,0), (3,27,-40), (-7,-32,-39).
Change only label 1's height from +1 to -1. No projected collinear triples and no lifted coplanarity at either end. The only changing four-label determinant is (0,1,2,3), from -420 to +420, with the four projections forming a convex quadrilateral (labels 0,2 form one diagonal and 1,3 the other; their projected segments cross strictly). Thus along this affine height interpolation there is only one actual 2+2 flip and no 1+3 event.

The projected hull labels are [0,2,4,5], and bounded upper maximizing regions belong exactly to interior labels [1,3] at both endpoints. The flip replaces upper edge (1,3) by hull-hull edge (0,2), preserving all other upper edges. Therefore E_inc decreases from 7 to 6 while H stays 2. The actual total pair holes increase from 3 to 4 by (1). The independent affine-rank-region graph reconstruction confirms that the total pair component count simultaneously increases 15 to 16, whereas pair Euler sum stays 12 and F5 stays 15. Thus preserving rank-level triple counts / Euler sums at a 2+2 flip does not imply preserving or decreasing pair holes. This counterexample concerns a generic height path, not the specific direction of every path from an all-lower-exposed start; it rules out a simplistic eventwise monotonicity argument.

## Exact replay
The replay independently constructs the actual upper triangulation by strict supporting-triple tests, projected hull labels by signed halfplane comparisons, and bounded upper regions through the exposure/hull characterization. It checks (1) against the independent actual order-k trace adjacency and Euler graph reconstruction from the rank topology packet. Seventeen real stocks (ten earlier hidden/generic banks, five near-sharp satellite stocks, both flip endpoints), 42324 upper supporting-plane score checks, 144 actual upper adjacencies. Each of the five near-sharp stocks attains E_inc=3H and pair holes (N−4)H exactly, while the two flip endpoints have the precise named edge replacement and pair-hole change. The standalone result records all edges and exact determinant sign changes. These are exact finite controls and a sharp endpoint identity, not a claim of a stronger factor k−3 for every intermediate k.
