# A4: extremal lower-level profile under convex/concave lifting of arbitrary horizontal projections

## 1. Model and theorem

Fix n distinct generic points q_i in a horizontal plane (no three collinear), not necessarily in convex position. Lift them to actual three-dimensional sites p_i=(q_i,h_i), with generic heights (no four lifted sites coplanar). For r=0,...,n−3 let E_r(h) be the number of unordered triples whose affine height plane has exactly r OTHER lifted sites strictly below it. Write M_l(h)=Σ_(r≤l)E_r(h).

For the fixed planar projection stock, write H_j for the number of **oriented pair sides** with exactly j projected labels strictly on that side of the line through the pair (both sides of every unordered pair counted, so Σ H_j=n(n−1)). Write B_r=Σ_(j≤r)H_j, setting B_{−1}=0. For r small enough that the two sides cannot both be short, B_r is the number of projected pairs with a short side; for general r count both orientations.

Define a fully lower-visible generic lift as one in which every label is a strict lower-envelope vertex (can minimize at some slope). It is realizable by lifting h_i=||q_i||² and making sufficiently small generic perturbations. Define fully upper-visible symmetrically via heights −||q_i||². Then:

**Exact extreme level profiles** are independent of the chosen generic fully lower/upper-visible lift and satisfy

    E_r^+ = (r+1)(2n−r−2) − B_r,
    E_r^- = B_r − (r+1)(r+2).

For every other generic lift, at every lower cumulative level l,

    Σ_(r≤l) E_r^-  ≤  M_l(h)  ≤  Σ_(r≤l) E_r^+.

Both endpoints are attained for the fixed projections, simultaneously for all l. More specifically one may continuously move the heights toward a generic fully lower-visible lift along a generic straight-line deformation so every cumulative M_l is nondecreasing, and toward a fully upper-visible lift so every M_l is nonincreasing (changes occur at isolated coplanarity crossings). This is a cumulative profile statement, not monotonicity of each separate E_r, shallow-pair depth, or arbitrary cap-pair trace set.

In addition, write S_{n,k}^↓ for the number of strict downward cap label traces of size exactly k, 1≤k≤n−1. Then

    S_{n,k}^↓ = 1 + (E_(k−1) + E_(k−2) + H_(k−1))/2,              (1)

with out-of-range E=0. Hence the fully lower-visible and fully upper-visible exact counts are respectively

    S_{n,k}^+ = 1+(2k−1)n−k²−B_(k−2),
    S_{n,k}^- = 1+B_(k−1)−k².

For strictly convex horizontal projections this specializes to the height-independent count k(n−k)+1. For general projections the cumulative cap-count profile Σ_(k≤s) S_{n,k} is likewise maximized by a fully lower-visible lift and minimized by a fully upper-visible lift. Individual S_{n,k} need not be monotone for k≥3.

These exact directional identities extend the earlier convex-projection all-level packet to arbitrary horizontal projections. They do not assert that the extremizer for pair-depth or pair-count is the same as the extremizer for these triple/trace *counts*. In particular the earlier physical counterexample to monotonically improving maximum pair depth by lowering a hidden point is not contradicted.

## 2. Coplanarity flips: cumulative monotonicity

For any four projected labels, their unique nonzero affine dependence λ has all coefficients nonzero. If they are in convex position, signs split two and two; if one is inside the triangle of the other three, the inner label's sign is opposite to all three outer labels. Normalize it positive in this latter case. The sign of the height difference of omitted point i from the plane through the other three is

    sign((Σ λ_j h_j)/λ_i).

These height coplanarity equations form a finite collection of distinct hyperplanes (different four-label supports). A generic segment in height space crosses them transversely one at a time and avoids their pair intersections. At a crossing, the four triple planes of that four-set coincide. All other sites are strictly above/below that plane (else another coplanarity equation holds), so each of these four triples has the same fixed outside-lower count s in a small crossing neighborhood.

- Convex projection four-set: the two-plus/two-minus signs give two triples at level s and two at s+1 on either side, merely exchanging identities. Every E_r is unchanged.
- Interior projected point p in outer triangle: if p crosses from ABOVE the triangle height to BELOW it, the omitted p changes from above to below, while each of the three omitted outer labels changes from below to above. Before the flip there is one triple at s and three at s+1. After it there are three at s and one at s+1. Thus M_l increases by exactly two for l=s and is unchanged for all other l. The reverse flip decreases it.

A generic fully lower-visible lift is equivalent to all these interior-triangle height differences being strictly negative. Indeed if p is a strict lower minimizer, any convex interpolation of other projections at q_p must have height strictly above h_p. Conversely if p is hidden, its projection lies strictly inside some triangle of lower-visible labels with affine height strictly below h_p (use the lower convex-envelope triangulation and generic no-three projected collinearity); this violates a strict negative interior-triangle condition. Projection-extreme labels are automatically lower-visible. A strictly convex paraboloid lift satisfies all conditions strictly by strict Jensen; small generic perturbations retain them. Similarly all-positive interior-triangle conditions describe fully upper-visible lifts.

Take any generic starting h and choose a generic target h^+ in this open all-negative cone such that the straight segment meets no simultaneous crossings (finitely many forbidden proper affine subsets/cones for the endpoint). Every interior-triangle coplanarity equation is affine in heights, and at target its sign is negative. It either never crosses or crosses only from positive to negative. Thus the above events give monotone nondecreasing M_l along this segment. Toward the all-positive cone the signs cross the other way. Within either endpoint cone every interior-triangle sign remains strict fixed, so any generic polygonal path entirely within the convex cone has only convex-projection flips and E_r individually invariant. This proves cumulative extremality and endpoint profile invariance.

## 3. Derive the exact fully lower-visible profile by deletion counting

Let h be fully lower-visible. On any substock of m≥3 labels every label remains a strict lower vertex (its exposing slope still works), and the lower surface projects to a triangulation with m vertices and b(S) horizontal-hull boundary vertices. Its number of lower triangles is 2m−b(S)−2 by Euler.

Delete d=n−m labels. A triple of original level r becomes a lower triangle iff all r sites strictly below its plane were deleted (and of course its own three labels survive). There are exactly binom(n−3−r,d−r) such deletion sets. Therefore summing lower-triangle counts over all m-subsets gives

    Σ_(r≤d) E_r^+ binom(n−3−r,d−r)
       = (2n−2d−2) binom(n,d) − Σ_S b(S).               (2)

A projected pair is a hull side of a surviving m-subset iff one of its two open sides contains no surviving labels. Since m≥3 and projections generic, the two possibilities are disjoint. For an oriented side containing a labels there are binom(n−2−a,d−a) deletion sets exhibiting that hull edge. Thus

    Σ_S b(S) = Σ_(a≤d) H_a binom(n−2−a,d−a).

Use formal generating functions x in (2), valid through degree n−3:

    Σ_r E_r^+ x^r (1+x)^(n−3−r)
      = [(2n−2)−2x](1+x)^(n−1)
          − Σ_a H_a x^a (1+x)^(n−2−a)      mod x^(n−2).

The first right term follows by summing (2n−2d−2) binom(n,d) x^d and using the binomial derivative; all coefficients d≤n−3 are valid actual deletion counts. Divide by (1+x)^(n−3), put y=x/(1+x), so x=y/(1−y). Formal substitution preserves truncated coefficients through degree n−3 because the inverse has zero constant term and linear term one. This gives

    Σ_r E_r^+ y^r
       = (2n−2−2n y)/(1−y)^3 − (Σ_a H_a y^a)/(1−y)
              mod y^(n−2).

Extract coefficient r:

    E_r^+ = (2n−2) binom(r+2,2)−2n binom(r+1,2)−B_r
          = (r+1)(2n−r−2)−B_r.

For a fully upper-visible lift, negate all heights. The lower/upper strict side counts of any triple swap, so E_r^-=E_(n−3−r)^+. The projected side distribution is symmetric H_j=H_(n−2−j), hence B_(n−3−r)=n(n−1)−B_r. Substitute this in the positive formula to get E_r^-=B_r−(r+1)(r+2). All these derivations are exact for fixed projections and generic heights.

If the projections are fully convex, H_j=n for every j=0,...,n−2, hence E_r^+=E_r^-=(r+1)(n−r−2), recovering the previous convex-projection invariant.

## 4. Exact downward k-trace count by planar slope-diagram Euler

For a candidate k-set of labels S, the set of slope parameters (a,b) at which all its labels have strictly smaller scores f_i=z_i−a x_i−b y_i than those outside S is an intersection of finitely many open affine halfplanes. Thus when nonempty it is a convex open cell, and the generic-slope plane is partitioned into these cells. Strictifying a finite downward cap trace and perturbing slopes preserves all labels and makes it a strict such ordering, so the cells count exactly the k-traces. A nonstrict common tie inside either side of the cutoff does not affect a cell.

The planar diagram's boundary portions occur on lines of pair equal score, with exactly k−1 other sites below at the tie. A finite vertex occurs when a triple ties across the cutoff, with either k−1 or k−2 other sites below: the top k then chooses one or two of the three tied labels. The three projected labels are noncollinear, so their local three affine functions have three nonempty min (for choosing one) or max (for excluding one) sectors; there are exactly three incident diagram edges. No four tie by genericity. Simultaneous equalities of disjoint pairs at DIFFERENT score values do not produce a vertex of this diagram, since only one score level can straddle the cutoff. Therefore the total finite vertex count is V=E_(k−1)+E_(k−2).

At an infinite end of a given pair equality slope line, the below-count tends to the corresponding projected oriented side size (as in the tie-line proof). That end is a diagram ray exactly when the count is k−1. Thus there are R=H_(k−1) ends of unbounded diagram edges, counting both ends of a full line if appropriate. Distinct boundary ends have distinct intersections with a sufficiently large generic circle; there are no coincident distinct pair equality lines because coincident lines of disjoint pairs would make their 3D displacement vectors proportional, making four sites coplanar; shared-label coincident lines would require projected collinearity. The generic planar side order has at least two different k-smallest sets as the horizontal slope direction rotates (reverse generic direction), so R>0 for 1≤k≤n−1.

Intersect the diagram with a large disk containing all finite vertices and include its boundary circle, divided at the R ray intersections. This is a cellulation of the closed disk by intersections of convex cells with the disk. Each two-dimensional cell closure is topologically a disk; their connected boundary graph is consequently connected (a cell's connected boundary attaches to one graph component, so the connected disk cannot be built from separate graph components). Every finite vertex and every circle intersection has graph degree three (two circle arcs and one ray at the latter). Thus there are V+R vertices and 3(V+R)/2 edges. Euler for the disk gives

    S_{n,k}^↓ = 1 + 3(V+R)/2 − (V+R)
              = 1 + (V+R)/2,

proving (1). The same formula includes full-line boundaries, and k=1 or k=n−1 by using the invalid level count zero. The expression counts actual strict traces, not ordered rankings within a k-set.

Substitution of E^+ gives S^+ as displayed (using B_(k−1)=B_(k−2)+H_(k−1); extend the formula at the invalid boundary r=−1 or n−2 by zero). E^- gives S^- in the same way. For convex projections B_r=n(r+1) yields k(n−k)+1. Finally sum (1) over k=1,...,s. The height-dependent part is (M_(s−2)+M_(s−1))/2 (where M negative-index is zero); projected H terms are fixed. Thus the cumulative trace counts have exactly the monotone endpoint extremizers already proved for M. Individual cap-trace counts need not be monotone: an interior flip at outside-level s transfers two counts between adjacent E levels, and the two-level windows for other k may increase or decrease.

## 5. Weighted distributional consequence (generic measures)

For a probability law on actual lifted sites with an absolutely continuous horizontal projection law, assume i.i.d. samples are in the above generic projection/lift condition almost surely. Define X as the probability mass strictly below the affine plane through three independent lifted draws. Let C be the probability mass of the horizontal projection measure inside the circumdisk of their three projected draws (boundary may be ignored by absolute continuity). Let X^- = 1−C. These are respectively the random downward side masses of the original lifted law, its strictly convex paraboloid lift, and strictly concave negated paraboloid lift. Almost surely no projected three are collinear or four cocircular, so the extreme lifted samples are generic and every projected label is visible on the appropriate envelope.

For n i.i.d. sampled labels, evaluate a random triple's below-count among its n−3 other draws. Conditional on the triple its law is Binomial(n−3,X). Hence E[M_l(h)]/binom(n,3) is the probability this count is ≤l. The finite deterministic cumulative inequalities under the same projected sample give the corresponding probability ordering between −paraboloid, original lift, +paraboloid, for each n,l. Let l/(n−3)→u. By the conditional law of large numbers and bounded convergence at continuity points of the three scalar distribution functions, we obtain

    Pr(1−C ≤ u) ≤ Pr(X ≤ u) ≤ Pr(C ≤ u).

Extend to every u by right continuity (take continuity points decreasing to u). This is an exact stochastic comparison of RANDOM DOWNWARD TRIPLE SIDE MASSES for a fixed planar projection distribution. It is not a comparison of random pair depths or arbitrary chosen shallow cap traces, and is stated for the generic laws above; atomic finite supports can be used in earlier direct finite arguments after suitable strict-trace-preserving perturbation, not via an unqualified claim about tied mass laws.

## 6. Independent exact controls

The companion replay generates real integer-coordinate arbitrary projected stocks with hidden labels, varied heights, fully visible positive and negative paraboloid lifts, and convex projected controls. It checks every actual lower triple level, both extreme formulas from independently counted projected oriented sides, every cumulative inequality, and exact deletion-sampling identities. It also independently enumerates ALL strict top-k cap traces for small actual stocks using exact two-variable strict affine feasibility, comparing their counts to (1) and both endpoint formulae. Further controls directly inspect generic straight-line height interpolation crossings with rational parameter order, confirming cumulative monotonicity and genuine 1+3 flips. The finite controls are distinct from the analytic proof and the distributional limiting conclusion.

Replay output: 12 actual generic integer projection/lift banks at n=5,6,8,10, each with convex projection, triangular projection hull, and unrestricted projections. For every bank the replay constructs the original heights and true paraboloid/negative-paraboloid heights, verifies all genericity and exact profiles. The complete two interpolation paths per bank have 900 individually ordered exact rational coplanarity events (610 convex 2+2 and 290 true inner-point 1+3 flips); 923 exact rational midpoint-stock level profiles, 608,980 strict lower height tests, 6,525 cumulative monotonicity inequalities. It independently enumerates 3,735 deletion subsets for the projected-hull binomial identities. It also directly verifies 225 full top-k trace-count comparisons for the three lifts, by 12,312 exact strict slope-subset feasibility tests with 306,766 one-variable eliminations. 620,897 exact assertions in total. The n=5 triangular-projection stock explicitly has S_3(original)=8 versus S_3(fully-lower)=7 even though total cumulative trace counts are ordered; this is a control of the caveat against individual-level monotonicity. Run `node A4-directional-level-profile-convex-lift-extrema-replay.js` to regenerate the data. The distributional statement follows by conditional sampling and limits in §5, not numerical sampling.
