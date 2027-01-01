# A4 positive feasibility is preserved by arbitrary sufficiently small strict angular binary vertex splits

## Exact theorem and scope

Take a strictly convex oriented stock P=(v₀,…,v_{m−1}), m≥5, in cyclic counterclockwise order. A line-null nonnegative A4 carving means that each directed open chord cap spanning ℓ cyclic boundary edges has measure
                  B_m(ℓ)=max(0,min(ℓ−2,m−4)).
Equivalently every vertex triangle has mass 2−e, where e is its number of original hull edges. The measure has total m−4 and is supported in the strict ear core K₂. These equivalent formulations are the earlier A4 dual-star and cap results.

**Theorem.** Assume P has a positive fractional A4 carving. Let S be any subset of coarse vertices to split. For i in S, replace v_i by two labeled vertices a_i(ε), b_i(ε) in that cyclic order, with
     a_i = v_i + ε A_i + O(ε²),
     b_i = v_i + ε B_i + O(ε²),
     B_i−A_i = c_i (v_{i+1}−v_i) − d_i (v_{i−1}−v_i),  c_i,d_i>0.      (1)
Each unsplit v_i may independently undergo an O(ε) perturbation, denoted a_i=b_i with a single fine label. All parameters and the finite stock are fixed as ε↓0. Then for every sufficiently small ε>0 the fine stock P_ε is strictly convex, and has a positive A4 carving obtained by retaining the old finite strict-cell representative measure, adding exactly one unit point p_i per split i, and no other mass. If the coarse carving is integral, so is the resulting one. All new masses are actual strict points, not chord boundary atoms.

For an arbitrary starting continuous line-null carving, first replace its mass in each old arrangement chamber by one representative point of that same open chamber. This finite replacement preserves every old chord/triangle load. The theorem retains those exact representatives and weights; it does not assert that an arbitrary unmodified continuous density preserves its masses under moving chord lines.

The earlier `A4-shaving-local-split-and-all-size-integer-gap` already proved sufficiently small single insertion retaining a fixed old anchor, plus reverse compactness. This theorem generalizes that result to simultaneous arbitrary-subset splits at a common parameter, both descendants moving, independent coarse singleton perturbations, and the new adjacent-double-split three-cap compatibility that a direct use of the old corner point would double-count. Sequential small insertions at separate adaptive scales are not the same conclusion. No uniform ε threshold over all stocks/degenerate limits is claimed. This includes literal small simultaneous corner truncations along both incident edges (A_i=v_{i−1}−v_i, B_i=v_{i+1}−v_i), local displacements outside the old hull, and two nearby samples along a smooth strict tangent at each split point, in particular circular splits. The first-order strict condition (1) excludes splitting in a limiting incident-edge direction with c_i=0 or d_i=0. Iterating yields genuinely nonregular positive stocks of arbitrary size, with open neighborhoods (strict finite witnesses). It does **not** settle arbitrary convex stock A4; a reverse merge need not be sufficiently small for the coarse stock's witness margins.

## 1. Geometry and retention of the coarse witnesses

For each i put U=v_{i−1}−v_i and V=v_{i+1}−v_i. In local affine coordinates U,V, every other coarse point is in their nonnegative cone and the two immediate neighbors are the only points on its two bounding rays. This is the elementary tangent wedge of a strictly convex polygon. The orientation det(U,V)<0 because the stock is counterclockwise.

Every ordered triple of fine vertices with distinct coarse parents has positive orientation for sufficiently small ε, by continuity of the old strict determinants. If a triple contains both a_i,b_i, cyclically rotate it to order (a_i,b_i,q_j) for some other coarse parent j. Write v_j−v_i=xU+yV with x,y≥0, x+y>0. By (1),
    det(b_i−a_i,q_j−a_i)
       = ε det(c_i V−d_i U,xU+yV)+O(ε²)
       = −ε(c_i x+d_i y)det(U,V)+O(ε²)>0
for all sufficiently small ε. There are finitely many triples. Hence P_ε is a genuine strictly convex stock with the specified cyclic order, no three collinear.

Let the retained finite old measure be W={(q,w_q)} with all q strictly inside P, off every old chord, and in strict K₂. All fine chords whose endpoints have distinct coarse parents approach their corresponding coarse chords, so every old q has the same strict side as before for all these fine chords. A chord within one split pair is a fine hull edge. Its side at any fixed old q is strictly interior by the same leading determinant argument just given: q−v_i is a nonzero vector in the interior of the old tangent wedge. Thus every old q is strictly interior to the fine polygon and off all fine chord lines. It lies in strict fine K₂: a fine ear centered at an unsplit coarse label approaches the old ear (and old q is strictly inside that ear's retained side); a fine ear centered at a split label approaches one old hull edge (and old q is also strictly on its retained side). So all retained weights are physically legal.

## 2. A new point switches every nonadjacent chord at exactly its split pair

Fix a split i. Use a_j,b_j as the first/last fine endpoints of every coarse parent, equal when unsplit. The two fine ear chords centered at a_i and b_i are respectively
             L⁻=[b_{i−1}, b_i],    L⁺=[a_i, a_{i+1}].
Here and below superscripts are only names, not algebraic orientations. Their endpoints alternate cyclically as b_{i−1},a_i,b_i,a_{i+1}; strict convexity implies the chords cross at a point E in the relative interior of both segments.

The lines tend to the two nonparallel old incident edge lines. Writing their intersection as
     E = a_i + t(a_{i+1}−a_i) = b_i + s(b_{i−1}−b_i),
the two direction vectors tend to V,U, each equal to its limit plus O(ε). Equation (1) and inversion of this fixed nonsingular two-by-two linear system give
          t=c_i ε+O(ε²),   s=d_i ε+O(ε²),
          E−a_i=c_i ε V+O(ε²),   E−b_i=d_i ε U+O(ε²).          (2)

For every fine endpoint q_j at a nonadjacent coarse parent j∉{i−1,i,i+1}, the decomposition v_j−v_i=xU+yV has x,y strictly positive. Consequently for every p=E+O(ε²),
    det(q_j−a_i,p−a_i)=ε c_i x det(U,V)+O(ε²)<0,
    det(q_j−b_i,p−b_i)=−ε d_i y det(U,V)+O(ε²)>0.             (3)
Thus p lies in the right/open forward cap of each directed chord a_i→q_j and outside the right cap of b_i→q_j, simultaneously for ALL nonadjacent endpoints. Reversing the chord direction gives the complementary switch at its ending parent. Both inequalities are strict and uniform over the finite stock, for sufficiently small ε. These are the precise endpoint increments required by the count law.

## 3. Neighboring three-edge caps and strict ear-core membership

We must select p near E so that it is in strict K₂, and when the corresponding neighbor is also split, enforce:
   • p_i lies **inside** the right three-step cap [a_i,b_{i+1}];
   • p_i lies **outside** the left three-step cap [a_{i−1},b_i].
These are the only adjacent-parent chord caps of positive required mass. The choices for distinct i must be simultaneously possible, not merely independent nonadjacent sign conditions.

If the previous parent i−1 is split, let L'⁻=[a_{i−1},b_i] be the enlarged left three-step cap boundary. It shares b_i with L⁻ but its other endpoint differs from b_{i−1} by O(ε). Its line direction therefore differs by O(ε) (the far endpoint remains a nonzero distance from b_i). Since E−b_i=O(ε), the signed line residual at E changes by O(ε²) from the old zero. The line L⁺ intersects both transversely with a fixed nonzero limiting angle. Hence the actual intersection R=L⁺∩L'⁻ satisfies
                         R−E=O(ε²).                         (4)
The alternating convex endpoint order also gives its exact position: E lies strictly INSIDE the enlarged left cap, since it is in the relative interior of the old chord [b_{i−1},b_i] and b_{i−1} is strictly on the cap side of [a_{i−1},b_i]. The far endpoint a_{i+1} of L⁺ is strictly outside that enlarged cap. Thus R is strictly between E and a_{i+1} on L⁺. If the previous parent is not split, define R=E and do not impose an enlarged left constraint.

Choose J slightly past R along L⁺ toward a_{i+1}, with 0<|J−R|=O(ε²), still in its relative interior. It is strictly on the retained side of L⁻ (since the chord L⁺ exits that ear at E), and if applicable strictly outside L'⁻. If the next parent is split, every relative interior point of [a_i,a_{i+1}] is strictly inside the enlarged forward cap [a_i,b_{i+1}], because a_{i+1} is between a_i and b_{i+1} on the hull arc. So J is inside that cap irrespective of the preceding split status or its distance along the segment.

Move J an arbitrarily small positive distance to the left/core side of L⁺, preserving these strict existing inequalities and p−E=O(ε²). Such a move is possible in an open neighborhood (it suffices, for example, to move toward any retained old strict representative). It stays strictly inside the fine hull: E is an interior chord crossing; the chosen J lies in the relative interior of a diagonal L⁺; a sufficiently small displacement remains interior. We can avoid all other finitely many fine chord lines within the open region described below.

Check every remaining fine two-step ear chord. If its endpoints do not have coarse parent i, its limit coarse chord has distinct endpoints; v_i is strictly on the retained side because a two-step fine cap cannot contain both labels a_i,b_i as its single intermediate label. Therefore p→v_i remains strictly on that side. If its endpoint parent is i, but the chord is neither L⁻ nor L⁺, the only possibilities are:
1. A chord starting at b_i to a fine endpoint with nonadjacent coarse parent (the next parent is unsplit and is the skipped vertex), or ending at a_i from a nonadjacent parent (previous unsplit). Their retained sides are exactly (3) and its reverse.
2. A chord starting at b_i to b_{i+1} (next split, skipping a_{i+1}), or ending at a_i from a_{i−1} (previous split, skipping b_{i−1}). In the former, q_{i+1}−b_i=V+O(ε), p−b_i=d_i εU+O(ε²), so
        det(q_{i+1}−b_i,p−b_i)=−d_i ε det(U,V)+O(ε²)>0.
In the latter the reversed chord starting at a_i toward previous has analogous leading sign det(U,c_i εV)<0 (right cap of reverse), so the original forward ear's retained side is again strict.
There is no ear chord with both endpoints from a split parent (only two fine labels in that cluster, consecutive). These exhaust the cyclic two-step ears. Hence all remaining ear inequalities are strict at p, for sufficiently small ε. We choose p_i from their open region off all fine chords by another sufficiently small perturbation. Conditions (3), all prescribed left/right enlarged cap signs, strict core, and (4) remain true. Since p_i→v_i and the old q have fixed distinct interiors, the new points are mutually distinct and distinct from all old points for sufficiently small ε.

All arguments are per split i using the common ε and its actual two neighbor split statuses; they give simultaneous valid choices by taking the finite minimum of the strict thresholds. No interaction between choices of p_i is assumed or needed.

## 4. Exact count on every directed cap

Let the fine stock have n=m+|S| labels. Its proposed measure is W plus one unit at each p_i, hence total m−4+|S|=n−4.

First take a fine directed chord with endpoint parents i,j nonadjacent in either coarse cyclic direction. Write d for the number of forward coarse edges from i to j, so 2≤d≤m−2. The old mass in its forward cap is d−2 by retention of old signs. Every split parent strictly between i and j along that forward coarse arc contributes one added mass, and every split parent in the complementary strict arc contributes zero, since p_k→v_k is strictly on that coarse side. For starting split parent i, the endpoint contribution is one if the chord starts at a_i (the subsequent b_i is an interior arc label), and zero if it starts at b_i, by (3). For ending split parent j, the endpoint contribution is one if the chord ends at b_j (the prior a_j is an interior arc label), and zero if it ends at a_j, by reversing (3). Unsplit endpoints contribute no extra mass.

The total added mass is exactly the number of extra fine arc interior labels caused by splitting. If ℓ is the actual fine forward arc edge count, that number is ℓ−d. Thus final cap mass d−2+(ℓ−d)=ℓ−2. Since both coarse arcs have ≥2 edges, both fine arcs do as well; therefore 2≤ℓ≤n−2, precisely the unclipped count regime.

For a forward adjacent coarse pair i,i+1, its fine chord spans ℓ∈{1,2,3}. All old mass is outside this forward cap because the line approaches an old hull edge. For ℓ=1 or 2, all new points are outside by strict hull/core. For ℓ=3, both endpoints must be split and the chord is exactly [a_i,b_{i+1}]. Section 3 assigns p_i inside and p_{i+1} outside. Every other new p_k tends to a coarse vertex strictly outside this cap. Thus its mass is exactly one=ℓ−2. A fine chord inside a single split parent is a hull edge and has zero forward cap. All reversed adjacent-parent or same-parent arcs follow by subtracting from total n−4, since the full measure is line-null. This proves B_n(ℓ) for EVERY directed chord cap.

By the exact cap/triangle equivalence, the resulting measure is an A4 carving as claimed. This proof works for arbitrary simultaneous subsets, including all vertices, one vertex, blocks of consecutive/nonconsecutive splits, both-neighbor and neither-neighbor cases. The only assumption beyond coarse A4 is the strict first-order angular condition.

## 5. Consequences and what remains open

Starting from any positive pentagon (the central strict pentagram core admits one unit), we can iterate the theorem to obtain positive, potentially arbitrarily clustered or nonsymmetric shapes with any finite number of vertices. The retained points' strict signed chord certificates make each resulting stock part of an open positive family, including generic simple-crossing rational stocks. Circular versions follow by moving split vertices at slightly different angles on their old circumcircle (its tangent direction lies strictly between the old incident edge directions). This genuinely extends the regular/rotational Abel family, including severe small-scale departures from equal angular spacing.

The theorem is one-way and local. Even though some arbitrary adjacent pairs can be merged by extending their exterior incident lines to a virtual coarse vertex, the resulting truncation need not be small relative to other geometry or any coarse carving witness. Neither arbitrary inverse merge nor coverage of all convex order types is proved here. The prior regular unbounded-winding obstruction is compatible: our construction may inherit old high-winding points, and split-adapted nonregular stocks have different local geometry. It does not imply an A4 solution with uniformly bounded atom winding for regular stocks.

## 6. Independent exact replay

verify.py uses exact rational coordinates, deterministic finite representative measures and direct oriented cap/triangle membership. It constructs split stocks in three distinct ways: literal corner truncation, affine first-order displacements satisfying (1) with independent coarse perturbations, and exact rational rotations on the unit circle. It tests all nonempty split subsets of two nonsymmetric rational pentagons, followed by repeated nonuniform refinement and all-parent refinement. At each successful small scale it verifies strict convexity, retention of all older strict signatures, both nonadjacent switching conditions, neighboring three-cap decisions where applicable, distinct actual measure points, total mass, every physical chord cap and every physical vertex triangle directly. No floating geometry, LP, or star-chain identity is used in these controls. Small dyadic ε is reduced until the exact tests hold; this replay supports but is not the proof of the sufficiently-small theorem.
