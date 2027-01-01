# Exact blocker hypergraph for downward-halfspace pair depth

This addresses the general hidden-point obstruction in A4's original weighted downward-halfspace depth parameter δ↓. It is a geometric characterization, not a claimed solution of the extremal constant.

Let P consist of distinct points (x_i,y_i,z_i) in R³ with positive weights w_i totaling one. Assume their horizontal projections are distinct and no three projected points are collinear, and no four lifted points are coplanar (generic finite perturbations preserve any prescribed strict finite traces). For a pair p,q, define its downward depth d↓(p,q) as the smallest weight of a closed downward halfspace z≤a x+b y+c containing both. On a finite stock its selected trace can always be made strict by slightly increasing c, preserving all selected/excluded labels. Thus strict versus closed witness form does not change this minimum.

## 1. Two exact geometric obstruction types

Write e=[p,q] for the actual lifted segment, and ē for its planar projection. Define a finite hypergraph H_e on the remaining labels P\{p,q}, with the following obstruction edges:

- **Pair edges (size2).** A pair u,v is included when its projected segment crosses the interior of ē, and at that projected intersection the lifted segment [u,v] has strictly smaller height than the lifted e.
- **Triangle edges (size3).** A triple u,v,w is included when the projection of p or q lies in the interior of their projected triangle, and the affine interpolated height of the lifted triangle at that projected endpoint is strictly smaller than the endpoint's lifted height.

The general-position hypotheses ensure such crossings are in relative interiors, and equality of the compared heights cannot occur: crossing lifted segments meeting, or a lifted endpoint on another lifted triangle plane, would give four coplanar stock points. A triangle may block either endpoint or both. Let τ_w(H_e) be the minimum weight of a vertex subset meeting every obstruction hyperedge.

**Theorem.** The exact downward pair depth is

    d↓(p,q) = w_p+w_q+τ_w(H_e).

This holds for arbitrary finite positive weights and hidden points. In particular the obstruction structure is mixed rank-two/rank-three, and the additional rank-three edges locate precisely what goes wrong when an endpoint is hidden above lower supporting triangles.

## 2. Proof through upward convex hull separation

For any subset S⊆P\{p,q} that must be excluded, define the closed convex upward polyhedron

    U(S)=conv(S)+{(0,0,t):t≥0}

(with U empty if S empty). There exists a downward halfspace containing both p,q and strictly excluding every label of S iff

    e ∩ U(S)=∅.                                  (1)

For the forward direction, e lies in the halfspace by convexity, while all convex combinations of S and their upward rays are strictly above its plane, so disjointness follows. Conversely a compact segment disjoint from a nonempty closed convex polyhedron has a strict separating affine functional: orient it so its maximum on e is strictly below its infimum on U. The coefficient of z must be nonnegative since U includes all positive vertical rays. If it is positive, normalize to a plane graph z≤a x+b y+c lying between the two functional values. If the coefficient is zero, the separation is purely horizontal; add a sufficiently small positive z coefficient to the functional, preserving the finite strict margins between e's two endpoints and S's vertices. Its positive coefficient again maintains all upward rays on the excluded side. A middle level then gives the desired downward cap. If S empty the existence is immediate. This proves (1) without requiring a supporting plane through the two endpoints.

We next show that (1) fails iff S contains one of the two obstruction types. An actual intersection point of e and U means a point of the horizontal segment ē is in the projection convex hull of S, at which some convex combination of S has height at most the height of e. Fix that horizontal projection and minimize height over such convex combinations (linear objective over a compact simplex slice). There is an optimal basic feasible combination with at most three positive coefficients: the equality constraints consist of total coefficient one and the two horizontal coordinates. Equivalently if a feasible optimum has more than three positive coefficients, their projected affine dependence permits moving within the coefficient simplex in one of two directions without increasing objective, until a coefficient reaches zero, while preserving projection; repeat.

A one-label support would put another projected site on the line through p,q, excluded by genericity. A two-label support gives an actual crossing of projected segments, interior to both by the no-three-collinear hypothesis. Its height must be strictly lower by no-four-coplanarity, giving a pair obstruction.

For a three-label support, the projected triangle is nondegenerate. The intersection of ē with this triangle is a closed nonempty interval of positive length unless e passes through some projected triangle vertex or its own endpoint lies on an edge line, excluded by genericity. Along the interval both the height of e and the affine interpolated height of the lifted triangle are linear; if their difference is nonnegative anywhere, it is nonnegative at some interval endpoint. Such an endpoint is either a projection of p or q in the triangle interior, giving a triangle obstruction, or a relative-interior intersection of ē with a triangle edge, giving a pair obstruction. Equality of heights at these possibilities is excluded as noted. Conversely either obstruction directly exhibits a convex combination of S whose upward ray intersects e. Thus (1) is equivalent to S containing no full obstruction hyperedge.

Now let a cap containing p,q choose additional included set D, excluding S=P\({p,q}∪D). By (1), D meets every obstruction. Therefore every cap has weight at least w_p+w_q+τ_w. Conversely any minimum-weight hitting set D leaves a subset S with no obstruction, so (1) constructs a cap containing p,q and excluding S. It may exclude some labels of D as well; its weight is at most w_p+w_q+w(D), giving the reverse inequality. This proves the exact depth formula.

## 3. Lower crossing graph is bipartite dominance geometry

The pair obstruction graph has one part on each side of the projected line of e. Under an invertible affine change of horizontal coordinates send p̄ to (0,0), q̄ to (1,0). Subtract an affine height function so lifted p and q both have z=0, preserving downward halfspace form and all above/below relations. For each remaining label v define

    ξ_v = x_v/y_v,    η_v = 1/y_v,    ζ_v = z_v/y_v.

Every y_v is nonzero by projected genericity. For u with y_u>0 and v with y_v<0, the projected intersection of segment uv with the horizontal line y=0 has coordinates

    x*=(ξ_u−ξ_v)/(η_u−η_v),
    z*=(ζ_u−ζ_v)/(η_u−η_v)

in projection and lifted height. The denominator is positive. Thus uv is an obstruction crossing BELOW e precisely when

    ξ_u>ξ_v,    ξ_u−η_u<ξ_v−η_v,    ζ_u<ζ_v.

This is a three-coordinate bipartite dominance graph (reversing signs of coordinates as convenient). The crossing restriction is important: merely comparing ζ would detect crossings of the infinite projected line rather than the actual segment, which would overstate necessary blockers for caps whose bounding planes need not pass through p,q.

If both endpoints are strictly lower-visible (each individually uniquely minimizes some affine score f_i(a,b)=z_i−a x_i−b y_i on the full stock), no lower triangle can contain either endpoint projection below it: its exposing affine plane separates that point from the upward hull of all other points. It suffices even that each is lower-visible after deleting the other endpoint. In these cases H_e consists solely of the bipartite crossing graph, and therefore

    d↓(p,q) = w_p+w_q+minimum weighted bipartite vertex cover
            = w_p+w_q+maximum edge-flow matching mass,

by the standard bipartite min-cut duality. Give each upper-side vertex capacity w, each lower-side vertex capacity w, and each obstruction edge capacity larger than the total stock weight; a minimum cut chooses the weighted cover, equivalently a nonnegative edge flow with incident sum ≤w_i maximizing total. For unweighted count depth this reduces to 2 plus the maximum number of pairwise vertex-disjoint lower crossing segments (König's theorem). The exact characterization is for the segment-containing downward cap, not merely the minimum number of points strictly under a plane through both endpoints.

## 4. Immediate geometric consequences and next target

For unweighted P, the graph of pairs that admit a strict downward halfspace trace containing exactly those two points is a planar straight-line graph on the projected sites: if two such projected edges crossed, one lifted segment would be lower at the crossing, and the lower pair would be an obstruction edge for the higher pair, making the latter impossible to isolate. Thus the general two-trace edge bound 3n−6 follows immediately in this downward setting, even with hidden endpoints (n≥3). This is stronger structural information than the ordinary three-dimensional halfspace 2-trace count, where projected crossings need not be ordered by the common downward direction.

More generally, if pair depth≤r in the unweighted stock, some chosen containing cap witnesses a set of at most r−2 other blocker labels, hitting all lower crossings of that edge and both types of endpoint triangles. Hence each projected crossing of two shallow edges is charged to an endpoint blocker of the geometrically upper edge. The crossing blocker graph's bipartite matching bound and the endpoint-triangle additions can now be studied separately, with exact equality guaranteed by (1).

This suggests a natural open extremal direction: perhaps the entire shallow pair graph (pairs contained in a downward trace of size≤r) obeys 3(r−1)(n−r), at least before this expression reaches the complete-graph bound. It matches the familiar planar order-(r−2) Delaunay bound when all weights are ordinary distances and endpoints lower-visible, and the known unweighted two-/three-cap counts. It is NOT proved here for arbitrary lifts with hidden points. A direct exact triple-cell scan over a moderate random bank found no violation, but finite random checks neither establish the bound nor solve δ↓. The exact mixed obstruction mechanism above provides a new way to investigate it, rather than equating through-plane and segment depth.

For general degenerate projections/lifted incidences, the strict separation identity (1) remains valid with weak geometric obstruction heights and additional boundary cases; the simple two/three list and dominance formulas here are claimed under the stated generic hypotheses. Every finite weight-support trace comparison may be tested under nearby generic perturbation preserving its strict trace witnesses. The result concerns A4's ordinary geometric parameter only; no complexity-class reduction or unrelated frozen problem claimed.
