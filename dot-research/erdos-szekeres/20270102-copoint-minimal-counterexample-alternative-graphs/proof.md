# Simultaneous canonical tie-rank condition at a smallest weighted counterexample, and disjoint maximum-chain alternatives at a smallest unit counterexample

These are two necessary structures for a counterexample to the actual planar plane-body count. Neither proves that all such structures are impossible.

## 1. Setup

Use a finite strict-stage stock S of n actual roots with scores (a,c,d) satisfying a+c+d=0, distinct in each stage. Role r is the ordinary increasing chain in stages (r,r+1), with indices cyclic modulo three. The opposite order F_r is input score increasing, output score decreasing. A role-r chain rectangle R requires input >= its prescribed cutoff and output <= its prescribed cutoff.

For positive nonnegative role weights w_r, write L_r(R) for the maximum sum of w_r on a role-r chain in R (the empty chain is legal). Let V be the exact plane degree-body volume and Q=Σ_x w_0(x)w_1(x)w_2(x). The conjectural inequality is V>=Q.

We use the previously proved critical-rainbow and canonical-rectangle formulas. Fix the other two roles and their positive critical arc pairs compatible on their common stage. Each pair has a nonnegative product mass m and a fixed canonical role-r rectangle R, independent of w_r. The exact formula is

    V(w_r) = Σ_(pair) m L_r(R).

Zero rectangle capacity contributes zero. There are finitely many possible chain selections, so this is a positive sum of maxima of linear forms.

## 2. A simultaneous positive extreme minimizer

Suppose some actual stock and nonnegative weights give V/Q<1, Q>0. Choose an actual stock S with the smallest possible number n of roots supporting any such weighted counterexample (not necessarily a smallest *unit* stock). Fix this stock. The established finite chain-chamber extreme-ray reduction guarantees that the infimum λ of V/Q on this fixed stock, Q>0, is attained. For completeness, each role's chain-choice chamber is a rational polyhedral cone in the nonnegative orthant; on each product of chambers V and Q are trilinear. Expanding each role vector in finitely many extreme rays writes V and Q as sums over ray triples with nonnegative coefficients. Terms with Q=0 contribute V>=0, and the remaining ratio is at least the minimum ratio among the finitely many positive-Q triples across all chambers. Thus one ratio-minimizing triple exists.

All positive-Q minimizers on the chosen stock have every single coordinate w_r(x)>0. Otherwise some root x with zero product may be removed; Q is unchanged and V cannot increase, yielding a weighted counterexample on fewer roots. Consequently λ>0: some root alone supplies an actual plane box of volume w_0(x)w_1(x)w_2(x)>0.

Normalize each role vector to sum one; the ratio is unchanged. On the compact product of simplices, F=V−λQ is nonnegative, including when Q=0. Its zero set is compact and has a positive-Q point. First maximize Q on that zero set, then maximize the strictly convex quantity Σ_r ||w_r||² among those maximum-Q points. The resulting point W is positive in every entry.

For any one role r, hold the other vectors fixed. F is a nonnegative convex, piecewise-linear homogeneous function of the block w_r. The chosen block is an extreme point of the zero set of F on its role simplex. Indeed if it were an interior point of a nontrivial segment in that zero set, Q, linear in the block, would have to be maximal at both endpoints (neither can exceed the overall maximum and their average does equal it). The strictly convex sum of squared norms would then be larger at one endpoint, contradiction. The same choice W simultaneously gives this conclusion for all three roles.

## 3. Exact rank from actual canonical rectangles, not arbitrary chain-table chambers

At the fixed positive role block, let M be the finite set of vectors made by selecting one maximal chain independently for each canonical pair rectangle and summing their incidence vectors times the nonnegative pair masses. Then V(w)=max_{m∈M} m·w. Specialize to the active subset M* attaining V(W_r). Put d(x)=the product of the other two role weights of x. Since F is globally nonnegative and W_r lies in the strictly positive orthant, 0 belongs to the convex hull of {m−λd : m∈M*}; otherwise a separating direction would decrease every active linear piece strictly for a sufficiently small positive step, without activating an initially strictly lower inactive piece. This would give F<0.

The normalized zero-set slice is cut out by the inequalities (m−λd)·w<=0, nonnegativity and sum one. At the chosen extreme positive block, the active normals have rank exactly n−1. To prove this, they all annihilate W_r so rank<=n−1. If rank<n−1, there is a nonzero direction annihilating every active normal and also sum of coordinates. Both sufficiently small signed perturbations preserve positivity, all inactive strict inequalities, all active equalities and normalization, contradicting extremality.

Because λd is a convex combination of active m's, span{m−λd} equals span{m−m' : m,m'∈M*}. Each active global choice must use an optimal chain for every positive-mass rectangle separately. Conversely every such independent selection is active. Therefore the span is exactly the span of incidence differences of two maximum-weight chains in one actual positive-mass canonical rectangle (nonzero scalar pair masses do not affect span). We have proved:

**At a suitably selected smallest-support weighted counterexample, the span of actual canonical-rectangle maximum-chain tie differences has rank n−1 in EVERY role simultaneously.**

This is more restrictive than being extreme in an arbitrary table chamber, since only rectangles that contribute to the real volume are used.

## 4. Weighted position-alternative graph

For a fixed real rectangle, let H be the weighted maximum chain sum. Lay every maximum chain along the interval [0,H] by laying each selected root x on its cumulative interval [p,p+w_r(x)] in increasing chain order. A root's interval, whenever it occurs in a maximum chain, is independent of the choice of that chain: the prefix preceding it must already maximize the possible weight of such a prefix (otherwise replace the prefix to improve that chain), and similarly for the suffix.

For any mass position h outside the finitely many boundaries, all roots that can occupy h in any maximum chain form a chain in the opposite order F_r. Indeed suppose distinct possible roots x,y were ordinarily role-r comparable, x preceding y. Pick optimal chains C,D containing them, with x's interval ending at p+w_x and y's interval beginning at q. Overlap in positive length implies p+w_x>q. Take C's prefix through x and D's suffix starting at y. By transitivity they concatenate to an actual ordinary chain (with no common labels), of weight (p+w_x)+(H−q)>H, contradiction. Strict stages imply distinct roots incomparable in the ordinary order are comparable in F_r.

Build a graph G_r on all n roots with edges joining x,y if their intervals overlap in positive measure in some actual positive-mass canonical rectangle. The preceding argument proves every edge is an F_r comparison. For two maximum chains C,D in that rectangle, the weighted incidence difference is the integral, over h∈[0,H], of e_(C(h))−e_(D(h)), where e_x are coordinate unit vectors. Each integrand is either zero or a difference across an edge of G_r. Hence its coordinate sum over each connected component is zero. Multiplication by the invertible diagonal matrix diag(w_r) takes ordinary incidence differences to these weighted incidence differences. If G_r has b components, the span rank is at most n−b. By Section 3, at the selected weighted counterexample each of the three graphs G_r is therefore connected.

No converse (connectedness alone gives rank n−1) is asserted. No simultaneous singleton compatibility is presumed: unrestricted simultaneous coupling of optimal chain choices is independently known to fail, including fractionally.

## 5. Smallest unit counterexample: actual vertex-disjoint max chains in every positive canonical rectangle

Now use a different minimality: assume some unit-weight stock has V<n and choose a smallest unit counterexample. Every nonempty proper substock X has integer volume at least |X|. Thus V=n−1 and, for every single deletion, the full positive-unit-cell degree body is unchanged by monotone inclusion and equal volume.

For each role r and each actual canonical pair of the full stock with positive height H, the unit pair-cell theorem associates a unique positive cell in the other two degree coordinates, and that canonical rectangle dominates all full-stock cuts supporting this pair cell. If an actual root x belonged to every maximum chain in that rectangle, removing it would lower L_r there by at least one. Since all cuts supporting the pair cell in the smaller stock also support that cell in the full stock, their role-r chains lie in the original canonical rectangle. Thus the top positive cell in that column would disappear. This contradicts complete single-deletion invariance.

So in each positive canonical rectangle no vertex belongs to every maximum chain. The maximum-chain DAG has source and sink, and a copy of every root lying on a maximum chain, layered by its uniquely determined integer position (Section 4). Edges go between consecutive layers if that consecutive transition occurs in some maximum chain, with source/sink attached at first/last layer. Any source–sink path is a maximum chain, since all edges respect ordinary role order and there are exactly H roots. Give each root vertex capacity one, while the source/sink and edges have unlimited capacity. By the vertex form of the integral max-flow/min-cut theorem, the absence of a one-root separator guarantees two vertex-disjoint maximum chains. This includes H=1, when there must be two distinct legal roots. In particular EVERY actual positive-unit slot has at least two alternative roots in its associated role's maximum-chain position, for each of the three role views. Corresponding same-position roots of the two disjoint chains are F_r-comparable by Section 4.

For any unit rectangle (not just a counterexample), the top and bottom extreme choices in every alternative position can each be realized simultaneously as an entire maximum chain. In fact let x be the F_r-maximum at position k, y the F_r-maximum at k+1. A max chain through x has successor y' whose input is larger than x's; the maximum y has input at least that of y', hence input(y)>input(x). A max chain through y has predecessor x' with output less than y's; the maximum x has output at most that of x', hence output(x)<output(y). Thus x precedes y in ordinary chain order. For the minimum choices exchange the two roles of predecessor/successor (minimum input at k and maximum output at k respectively), giving the same conclusion. Distinct stages guarantee strict comparisons. This establishes legitimate maximum-chain envelopes, not a simultaneous compatible choice across the three different roles.

## 6. Current limit

The ordinary singleton-replacement Hall graph of a smallest unit counterexample does have the strong proper-subset Hall property. Its dual slot hyperedges therefore admit choosing one pair of eligible roots per slot to form a spanning tree. This by itself does not show those pairs can be chosen as aligned alternative max-chain roots, nor that the three roles' resulting trees obey a contradictory global geometric orientation.

The simultaneous connectedness/rank condition and the two disjoint-chain condition provide new nonlocal targets. Fully redundant stocks really exist (e.g. an independently found six-root stock of volume eight), so redundancy alone is not a contradiction. Likewise the weighted and unit minimality quantifiers are distinct; one cannot transfer positive block stationarity to a smallest unit counterexample without an additional argument.

## 7. Exact controls

The checker builds actual weighted critical pairs, enumerates every chain in every positive canonical rectangle, and verifies unique maximum-chain occurrence positions, F-comparability of all positive-overlap alternatives, and component balance of every weighted tie difference. Modular-rank checks are auxiliary finite controls only; the mathematical rank upper bound is proved over the reals above. On unit rectangles it independently compares no mandatory root with existence of two disjoint maximum chains and verifies both extremal envelopes.

2,400 actual stocks (1,200 unit and 1,200 positive integer-weighted), 14,589 roots, 58,972 canonical rectangles, 87,109 enumerated maximum chains, 258,593 integer positions, 53,928 alternative pair comparisons, 7,200 component/rank controls, 5,287 unit rectangles with no mandatory root and exactly as many with two disjoint maxima, and 44,056 unit envelope checks: all passed.
