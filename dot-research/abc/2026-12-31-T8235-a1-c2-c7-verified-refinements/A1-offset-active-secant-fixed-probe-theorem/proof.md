# A1: exact offset-aware nonadaptive active-secant dimension and facet-local τ lower certificates

## Model and main statements

Previous exact anchor probes fix known score offsets c_i. The remaining relevant score of each finite eligible item is an affine function

    f_i(w)=c_i+b_i·w,  w∈B_η={w in R:||w||≤η}.

Here R is the true residual score-difference space, η>0 the residual norm cap, and the extremes of each compatible residual fiber on its sphere are physical unit queries (the preceding secant model). Exact allowed linear measurements determine a projection onto their span S⊆R. Equal affine functions are merged for score-regret purposes; the goal τ=0 is **any true maximum**, not a specified external ID tie-break.

Call label i **active** if f_i is the unique maximum at some point of the open residual ball. Let A be the set of these active labels, and let

    L=span{b_i−b_j : i,j∈A}.

1. A fixed set of nonadaptive residual-direction probes guarantees exact top-1 for **every** compatible query iff its span S contains L. Thus the truly necessary fixed-query measurement subspace is the active-secant span L, not the full raw score-difference span R, and arbitrary known offsets are allowed.
2. In a fixed coordinate-axis probe catalogue with positive tariffs, this means the exact optimal nonadaptive tariff is the sum of prices of precisely those axes with a nonzero coordinate in some active pair difference; omitting any such axis is impossible. If allowed residual probe directions themselves lie in L and span L, a cheapest basis of L suffices and is optimal. For arbitrary allowed mixed directions not required to lie in L, the exact problem is instead a cheapest set whose span contains L; no general vector-matroid-greedy claim is made for that target-subspace containment problem.
3. For τ>0 there is a local **decision-facet thickness** necessary residual-error bound, and a global active-secant sufficient bound, detailed below. They quantify which directions must be measured in the presence of nonconstant offsets. This is not a general exact characterization at positive τ or an adaptive policy-cost lower bound.

The result is an exact information geometry model for reliable real scores. It does not identify arbitrary floating-point tie orders, physical page I/O, or measured ANN runtime.

## 1. Ball versus physical sphere

A fixed projection read y onto S leaves a ball fiber in y+W, W=R∩S-perpendicular. If W is nonzero, that fiber is the convex hull of its spherical boundary; all those extreme compatible residuals are physical queries by the model assumption. For any candidate, its robust τ-good region {w: f_j(w)−f_i(w)≤τ for all j} is a closed convex polyhedron. Thus a fixed output robust on all physical sphere points of a fiber is robust on its entire ball fiber. Conversely ball robustness implies sphere robustness. This permits interior witnesses even when only sphere residuals are physically scored. If W=0 all scores are determined and there is no ambiguity. If η=0 the problem is already known, so we excluded that trivial case.

## 2. Inactive labels can safely be ignored

After merging equal affine functions, ties between distinct functions occur only on finitely many affine hyperplanes (or nowhere for unequal constant offsets with identical slopes). In every open arrangement cell, the winner is unique. Generic interior points are dense in the open ball, and their winners are by definition active. By continuity of the finite max envelope, the maximum over all labels equals the maximum over A everywhere in the closed ball, including boundary points and ties. Thus removing inactive labels does not change possible optimal score (though a prescribed tied ID would be a different requirement).

If S contains L, all active pair score differences depend only on the measured projection and known offsets. Choose any maximizer among active labels from those differences. This is a true maximum for every point in that fiber. That proves sufficiency.

## 3. Necessity by real active-cell adjacency

Take the affine arrangement induced by score equalities and intersect with the open ball. Consider two adjacent open arrangement cells whose unique maximum labels are i and j, with a common codimension-one facet in the interior. Choose a relative interior point of that facet away from every distinct equality hyperplane other than the supporting one. Even when multiple equalities have that same supporting hyperplane, there is a small ball about the point on each side in which the respective unique label remains i or j. Their equality hyperplane has nonzero normal b_i−b_j, as distinct nonconstant affine functions actually exchange winners.

If b_i−b_j has a nonzero projection onto W, choose a direction in W with nonzero dot against that normal. Two sufficiently small opposite displacements of the facet point give different unique maxima i and j while having the **same measured projection** onto S. Both lie in the genuine residual ball. A fixed output cannot be exact on both, contradicting the fiber property of section 1. Therefore every such active-cell transition normal lies in S.

Now let any two active items be unique winners at interior generic points. The open ball is convex and connected. Join the points by a generic polygonal path inside it that avoids intersections of distinct noncoincident equality hyperplanes of codimension at least two and crosses the remaining hyperplanes transversely. Such a choice is obtained by arbitrarily small perturbations of intermediate points; the forbidden sets are a finite family of lower-dimensional affine sets. In residual dimension one simply cross the ordered distinct equality points. Along this path a sequence of unique maximum labels is visited, and every actual switch occurs across a common codimension-one facet as above. The differences of consecutive labels lie in S. Summing shows the difference of the two original active labels lies in S. Since both were arbitrary, L⊆S. This proves necessity without needing equal known offsets, any margin assumption, smoothness, or generic input geometry of the affine functions themselves.

The theorem concerns fixed probes. Adaptive measurements can exploit the current read to identify a single competitive branch and need not span L globally; the previously proved nonconstant-anchor branch family illustrates exactly that distinction.

## 4. Determine active labels from the geometry

For rational b_i,c_i,η², activity has a direct exact geometric test. Let

    P_i={w:(b_i−b_j)·w ≥ c_j−c_i for all distinct affine labels j}.

Label i is active iff (a) the corresponding strict linear inequality system is feasible somewhere in R, and (b) min_{w∈P_i} ||w||²<η². Necessity is immediate. Conversely take a norm-minimizer inside the open ball and a point satisfying all inequalities strictly. A sufficiently small positive convex mixture with the latter stays inside the ball and makes all inequalities strict. This proves the characterization even if the norm-minimizer itself lies on a tie face.

Strict feasibility can be checked by rational linear feasibility with a positive common slack (e.g. maximize t≤1 subject to all inequalities with +t on their right). For minimum norm the convex QP has an exact rational candidate enumeration in fixed residual dimension d: the optimal w is a nonnegative linear combination of tight row normals, by first-order convex projection optimality and the finite-polyhedron normal cone. Select at most d linearly independent normals in that conic combination. With those normals as rows A_I and their right-hand side vector c_I, solve

    A_I A_I^T λ=c_I,  w=A_I^T λ,

checking λ≥0 and all original inequalities. Include the zero candidate (empty set) when feasible. Conic Carathéodory ensures an independent subset at some optimum; conversely any candidate passing feasibility and stationarity is the norm-minimizer. All norm and slack comparisons can be rational; in fixed d this is a polynomial-size candidate enumeration. No high-dimensional exact-QP runtime claim is needed for the structural theorem.

With coordinate-axis measurements the tariff formula follows directly from L: a coordinate absent from every active difference is irrelevant, whereas any missing nonzero coordinate makes span containment fail. For example a real unit stock with known q0=3/5 on anchor e0 has candidates (3/5)e0±(4/5)e1 and (−3/5)e0±(4/5)e2. True residual queries have radius η=4/5. The negative-anchor pair has score at most −9/25+16/25=7/25 while one positive-anchor candidate always has score at least 9/25. Thus the raw residual span is two, but only the two positive-anchor labels are active, so L=span(e1) and a single exact coordinate probe suffices globally.

Conversely in the previously proved nonconstant-anchor m-branch example, the center is uniquely best at residual zero, and branch j± is uniquely best at the actual extreme residual query η(a v_j±r e_j); continuity gives an interior point with that same unique winner. Every branch and the center is active, their active differences span the full m+2 residual coordinates, and hence the exact minimum fixed-coordinate tariff is **m+2**, sharpening the earlier missing-hidden-axis lower bound m. The adaptive ≤3 exact policy is unchanged.

## 5. Positive tolerance: a true facet-thickness lower certificate

Consider an actual interior decision-facet witness w0 where two distinct labels i,j tie for the maximum and all other merged labels are strictly below by at least μ>0. (If there are no others, omit their margin constraint.) Put n=b_i−b_j, δ=η−||w0||>0, and let

    D=max over k≠i,j of max(||b_i−b_k||,||b_j−b_k||).

Choose ε=min(δ/2, μ/(2D)) with the latter term omitted if there are no other competitors. Any smaller positive certified lower ε is also valid. This is an actual local geometric margin, not a statistical average.

If a proposed fixed measurement span S leaves a nonzero P_W n, choose unit u=P_W n/||P_W n||. The two residual points w0±εu remain inside the ball and give exactly the same measurement. At plus the unique winner is i, at minus it is j; their mutual score gap is ε||P_W n||. Every other label is below the respective winner by at least μ−εD≥μ/2. Thus if τ<μ/2, a necessary condition for uniform robust τ-certification with span S is

    ||P_W n|| ≤ τ/ε.

Otherwise the two true interior points admit disjoint τ-good output sets, impossible for one fiber. Section 1 promotes this to the physical-sphere query model; it does not assume that an arbitrary interior residual can be directly presented as a unit query. Exact ties involving more than two affines may lack such a positive μ and are not claimed to give this quantitative facet witness; the τ=0 exact adjacency proof remains valid there.

Hence candidate measurement axes or subspaces can be rejected by verified thick decision facets, with geometry-derived tolerances varying across facets. This is more informative than counting raw rank when known offsets dominate some labels.

A simple global sufficient criterion uses only active differences:

    η max_{i,j∈A} ||P_W(b_i−b_j)|| ≤ τ.

Choose the active item maximizing known score c_i+P_S w·b_i at the given read. Any possible true winner is an active label or is tied with one, and its unknown score difference is bounded by the displayed projected diameter. This proves robust τ for every fiber. There is a potentially large gap between the local necessary facet bounds and this sufficient diameter bound; neither is represented as an exact theorem for positive τ.

## 6. Role in ANN decision design

The active-secant rank can avoid measuring raw coordinates that never affect a true decision in the specified anchored query region. Exposed-facet thickness provides explicit lower certificates when proposed compressed measurements omit a relevant direction. It complements rather than replaces the earlier offset-aware adaptive rank-two exact policy, the unbounded adaptive-vs-fixed offset-aware branch construction, and the fixed-workload graph/precision augmentation theorem. In particular graph augmentation changes allowed search paths, while active-envelope certification concerns the score maximum among its currently eligible labels. A training-derived or observed score region is not automatically the whole residual ball, nor does this theorem alone predict actual Recall@k or latency.

The verifier uses small rational unit stocks with a fixed true nonzero anchor and exact affine score cells clipped in a rational square, checks activity via actual interior/norm certificates, verifies the dominated-raw-dimension example, and independently constructs clean decision-facet same-fiber ambiguity witnesses and actual projected-active winner checks. These supplement, not replace, the analytic dimension-general necessity proof.

Native controls: 401 actual rational-unit stock banks with nonzero anchor, 2,600 labels (1,401 active, 1,199 inactive), 2,604 exact clipped-cell tests including explicit raw-rank2/active-rank1 example; 1,583 clean physical decision facets, 3,152 true spherical same-read opposite-winner pairs, all 795 required coordinate axes independently witnessed, 9,864 projected-active actual unit-query winner checks; total 29,919 exact assertions. The theorem dimension-general proof is independent of these planar controls.
