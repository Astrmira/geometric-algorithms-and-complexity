# C4 eight-point generic proper collision classes: exclusion of classes 4, 5 and 6

**Theorem (scoped to the prior generic fixed-linear collision model).** Under the full A0667–A0694/A0706 hypotheses (pairwise distinct general-position master sites, both fixed metrics' generic master Delaunay triangulations, fixed-linear split offsets, all relevant first-order finite and far endpoint signs, sectors, transverse projections and switches strict), a complete K8 stock approaching a proper collision belongs to expanded eight-site orientation class 0,1,2 or 3 in the standard seven-class atlas. Classes 4,5,6 cannot occur in any generic proper collision of this model. This is a restriction on the boundary mechanisms, not a global contrast value or a statement ruling out arbitrary non-generic, successive-scale, cocircular or collinear master degenerations. Nor does it claim the 14 surviving charts are all physically realizable.

The preceding A0694 proof rules out all generic proper multiplicity profiles except 2+2+1+1+1+1 (two abstract charts) and 2+1+1+1+1+1+1 (twelve). A0706 uniquely specifies their remaining abstract state/sector/order records and reduces their projective angular charts further. Here we explicitly reconstruct the expanded eight-label orientation and check the actual required exclusive Delaunay-edge owners against every monotone interleaving of the inherited winner lists. The expanded orientation mapping then has the claimed exact class restriction. All 14 charts survive this refinement; no additional chart elimination is claimed. We also obtain a separate exact acute-slope necessary condition, useful for subsequent physical quantitative investigation, but it likewise leaves all 14 current charts.

## 1. Expansion and the exact exclusive-owner refinement

We independently regenerate the old six-master and seven-master atlas and necessary local state/sector tests (the A0694 enumeration). For the remaining double clusters, label offsets 0 and 1, and let v point from 0 to 1. For any external master q, the fixed strict sector sign is s_q=sgn det(q-p,v).

Label each expanded site by (master,copy). Any expanded triangle involving three distinct masters has the same orientation as its master triangle for sufficiently small epsilon. Any triangle containing the two copies of one master p and an external q, in the row order (p,0),(p,1),(q,a), has orientation sign −s_q. Indeed its leading determinant is epsilon det(v,q-p), with nonzero coefficient by strict transverse genericity. Reverse signs for odd permutations. There is no triangle with three copies of one master in the two surviving profiles. Thus each enumerated sector word determines the entire 56-sign expanded eight-label chirotope, not just the master layer graph. This step is independent of the terminal signed orders of the angular LP.

From those signs, enumerate every crossing between disjoint expanded edges: both endpoint orientations must be opposite on either crossing chord. Color the crossing graph bipartitely and enumerate any independent component exchanges. In an actual complete-pair stock a crossing edge has exclusive owner dictated by this coloring; an edge with no proper crossing belongs to both layers, by the original exact-pair crossing criterion. We therefore know the exact required expanded edge sets in the two metric layers. Check that both have the correct triangulation sizes (3*8-3-h for the expanded hull). Each internal double edge must be present in both layers.

For each pair of distinct masters, the earlier local state gives the winner lists in both layers. Reverse the second master's list, so the parameter direction is the common facet direction. Each strictly generic interleaving can only visit a monotone path in the two winner-list indices. Enumerate every such path in each layer. The old A0694 test required only that the union of the two path pair sets cover the entire cross product. We check the stronger requirement: for each layer the path pair set must exactly equal its required expanded edge set on this master pair, rather than simply cover the union. If the old facet is absent the path is empty. For singleton pairs the same check uses the single constant label. The exact collision-envelope equality supplies this necessary requirement for actual generic fixed-linear stocks, including all far rays and interior switches.

The replay deliberately enumerates every old compatible state tuple rather than stop at the first, and every compatible split sector before the expanded-color check. It finds exactly one old state tuple and compatible sector combination for each of the 14 surviving charts (in agreement with the prior unique records), exactly one expanded color assignment matching all required interleavings, and one wrong exchanged assignment per chart. It does not assume arbitrary surviving combinatorics suffices for geometry.

## 2. Mapping the expanded sign words

The replay transforms each of the seven standard eight-site orientation codes by all label permutations and orientation reflection, and matches the actual reconstructed expanded sign word. Each of the 14 is matched to one of the known distinct classes. The following table uses the original zero-based atlas representative index, not a numerical geometry ranking.

|masters|master atlas representative index|double master label(s)|expanded orientation code|expanded class|
|---:|---:|---|---:|---:|
|6|5|(0,1)|70375186497520|0|
|6|5|(4,5)|14110049899404543|1|
|7|1|6|67442943131123727|1|
|7|4|6|12421212923756575|1|
|7|5|5|71916882319376415|0|
|7|7|0|70439078562122750|0|
|7|9|6|12421212923756607|2|
|7|12|5|35958396347744383|3|
|7|13|6|72021310153162894|2|
|7|14|3|71494648380016830|1|
|7|15|0|68468788085037041|0|
|7|18|0|68539122469476337|1|
|7|19|3|71564982764456126|0|
|7|25|6|67447341244744076|3|

Thus the two six-master charts give classes 0,1 once each; the twelve seven-master charts give classes 0,1 four each and 2,3 twice each. In particular class 4 (of the previously certified finite strict local algebraic optimum), and classes 5,6, have **no generic proper collision chart** under these hypotheses. This alone is not enough to conclude their infima are attained by nondegenerate finite stocks: every other kind of degeneration remains possible until separately excluded. The mapping is modulo relabeling and simultaneous orientation reflection as in the source atlas, so there is no dependence on which labels are attached to the twins.

## 3. First-order wall constraints give acute principal-axis slope orders

For a double master p translated to the origin, choose its offset positions 0 and epsilon v (a common offset translation has no effect on the leading determinant). Let q,r be distinct noncollinear other master vectors. Perturbations of q,r within their own clusters do not affect the first derivative because the unperturbed first two determinant rows coincide. With the row convention (p0,p1,q,r),
\[
\frac{d}{d\epsilon} D_\rho\big|_0
=-\big[(v\times q)\, r^TQ_\rho r-(v\times r)\,q^TQ_\rho q\big].
\]
This is obtained by subtracting the row at p and differentiating the second row; the quadratic lift of epsilon v has zero first derivative. In particular a positive crossing wall in the expanded complete stock imposes opposite weak signs on these leading D_X,D_Y coefficients even when a leading coefficient vanishes. If v×q and v×r have opposite nonzero signs, both derivatives have the same nonzero sign (neither corresponding coordinate pair is simultaneously zero by noncollinearity), contradicting a positive crossing wall.

Otherwise let a=v×q, b=v×r have common sign s, and let d be the forced strict finite sign of D_X in the displayed row order. The leading signs require
  d(a r_X²-b q_X²)≤0 and d(a r_Y²-b q_Y²)≥0.
Divide out the common sign of a,b and multiply the inequalities with positive factors. If ds>0 then q_Y² r_X²≤r_Y² q_X²; if ds<0 the reverse holds. This is exactly a weak order comparison of the absolute slopes of the two master rays, including the limiting vertical ray convention, with no division by a possibly zero coordinate. In particular if both leading derivatives vanish the rays have equal acute angle to the X principal axis. These weak comparisons are necessary even in that exceptional first-order determinant case; we do not require strict slope order.

For each double master, reconstruct the projective cyclic order of all external master rays from the strict orientations (fold all rays into a common half-turn from an anchor; the sign of pair determinants gives their order). Distances to the principal X axis on this circle increase strictly on one of the two half-arcs from X towards Y and decrease strictly on the other; the two axes partition the circle. Enumerate all circular cut rotations and positions between rays of the other cut, allowing equality at the axes by a relaxed adjacent assignment. Each ordering adds the corresponding two chains of strict acute-distance comparisons to the directed weak constraints. A directed cycle containing a strict edge is impossible, and a common-distance strongly connected component cannot contain more than two distinct rays. Both tests hold because the distance to the X axis on the projective circle takes each value at at most two directions. The resulting finite over-relaxation is checked by the exact orientation and slope-order code. It leaves all 14 current charts and is a genuine necessary angular restriction, not a new contrast numerical bound. A joint consistency check for the two split masters is not inferred merely from their separate tests.

## 4. Actual controls and replay

The exact standard-library replay reconstructs the complete old necessary atlas, all unique compatible expanded sector/state/color assignments, their acute-order tests, and the orientation mappings. It also independently recomputes 8,640 literal rational central determinant derivatives (the determinant is quadratic in the split scalar), 4,320 opposite-side obstructions, 2,240 strict absolute-slope-order cases and 128 weak ties. All pass. The CHARTS_JSON output, also archived as charts.json, contains the exact master edge sets, local states, sectors, expanded edge sets, integer orientation words, class and explicit relabel/reflection witnesses. The source is self-contained and uses only Python's standard library. It is an exact combinatorial/first-order proof, not a nonlinear optimizer or a claim that the remaining charts have actual geometric witnesses.

The cutoff to generic fixed-linear collisions, and the already established finite A0694 master reductions, are essential. In particular no conclusion is claimed about nongeneric boundary paths or the global value of g_8^*.
