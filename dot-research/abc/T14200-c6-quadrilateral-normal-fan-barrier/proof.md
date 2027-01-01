# A degenerate macro-quadrilateral clone-block obstruction via planar normal fans

## Theorem (large independent product box and generic linear transversal count)

Fix four distinct macro points p_1,...,p_4∈R⁴ whose affine span H has dimension two, and which form the vertices of a convex quadrilateral in H. Let arbitrary other fixed macro parents/points be allowed; the following assertion concerns only the strict tetrahedral facets with exactly one label from each of these four clusters. For each of the four parent labels, let its fixed local labels be positioned as
p_{i,b}(ε)=p_i+ε w_{i,b}+o(ε), ε→0+,
with the finite remainder uniform over the labels (e.g. any fixed C¹ chart perturbation). Let E be the two-dimensional orthogonal complement of the direction space of H, and let B_i be the normal-plane projected offset stock {π_E(w_{i,b})}. Assume these are distinct within each cluster, with no three collinear. Write k_i for cluster size and h_i for the number of boundary vertices of conv B_i.

1. For any two of these four parents with genuine planar hull polygons, there exist subsets S_i,S_j with respective sizes at least floor(k_i/2)−2 and floor(k_j/2)−2, such that the full Cartesian parent product with these two reduced parts and the other two parts unrestricted contains **no** strict tetra facet for all sufficiently small ε. Interior projected labels can all be retained. Thus a single rank-two macro quadrilateral cannot implement a four-partite clone gadget whose facets hit every product box with each part of any fixed density below one half, once the local banks are sufficiently large. This conclusion does not require genericity of the affine dependence residual discussed next.

2. In addition assume no two different local polygon fan boundary rays coincide across distinct parents. Let (r_1,...,r_4) be the nontrivial affine dependency among the four macro corners, sum r_i=0 and sum r_i p_i=0. Assume that for every simultaneous unique supporting-vertex configuration on an open common normal-fan sector, the vector sum of the four projected offsets with coefficients r_i is nonzero. A sufficient stronger condition is that this vector sum never vanishes for any one-label-per-cluster tuple. Then the total number of actual strict four-parent transversal tetra facets is at most 3 sum_i h_i for sufficiently small ε. Thus even allowing a nonsimplex lower-dimensional macro face does not automatically create a quadratic number of generic transversal clone combinations.

Both assertions concern this **single fixed quadrilateral parent pattern**, with ordinary first-order projected offsets and sufficiently small ε. They do not claim that simultaneous constraints from many different macro quadrilaterals admit compatible product boxes, nor rule out nongeneric offset degeneracies, moving macro geometries, alternative incidence gadgets, or the unrestricted C6 problem.

## 1. Normal limit and support labels

Because the four distinct macro points have the same limiting support value for any sequence of actual four-parent supporting tetrahedra, every subsequential limit n_0 of their unit outward support normals is perpendicular to the entire direction space of H. Thus n_0∈E and has norm one. For each parent i, subtract the support values at its selected local contact b from any other local label a:
n_ε·(p_{i,a}(ε)−p_{i,b}(ε))≤0.
Divide by ε and take the limit to get
n_0·(π_E w_{i,a}−π_E w_{i,b})≤0.
Hence each selected label must maximize the same normal direction n_0 on its own projected normal-plane convex polygon B_i. Interior projected points can never be such maximizers for a nonzero n_0; under the no-three-collinear assumption, each boundary label is a unique hull vertex and its normal-fan region on the unit circle in E is a single closed interval, with interior disjoint from all other vertex normal interval interiors of the same hull. At a polygon fan breakpoint, two neighboring labels tie, and these are exactly ties because no three projected points collinear.

The finite set of possible label tuples allows this limit restriction to be used uniformly: if a specified tuple forbidden by the limit condition appeared for arbitrarily small ε, its fixed-label sequence and convergent normal subsequence would contradict the condition. The presence of other macro parents cannot remove this necessary local support condition.

## 2. Large product box by disjoint normal arcs

Take any two parents with hull polygons, call them 1 and 2 for this argument. Choose one representative direction strictly inside each closed normal interval of each polygon. Pick two distinct cut directions on the common unit normal circle, neither at a representative nor at a fan breakpoint of either polygon, so that the two open arcs between them partition the first polygon's representative directions into two subsets each of size at least floor(h_1/2). This can always be done by taking the cuts between two suitable consecutive representative directions of the first polygon and avoiding the finitely many additionally prohibited directions. Now designate as arc A whichever of those two open arcs contains fewer representative directions of the second polygon (either if tied), and let B be the other open arc. The first polygon still has at least floor(h_1/2) representatives in A, and the second has at least floor(h_2/2) in B.

For parent 1 keep only hull labels whose entire closed normal interval lies inside the open arc A, and keep all interior projected labels as well. A hull interval with its representative in A fails to be contained in A only if it meets one of the two cut directions. Each cut lies in the interior of exactly one hull interval of this polygon, so at most two representatives counted for A are lost. Thus
|S_1|≥(k_1−h_1)+floor(h_1/2)−2≥floor(k_1/2)−2.
Do the analogous selection for polygon 2 inside B, obtaining the same lower bound for S_2. Because A and B disjoint open arcs, no kept hull label of parent1 and kept hull label of parent2 have any common supporting direction, including endpoints (the intervals crossing cuts have been removed). Interior labels are never support contacts. Consequently no 4-parent transversal tuple in the product using both selected groups can satisfy Section 1. The uniform small-ε contradiction proves assertion 1.

The two selected parents can be chosen arbitrarily; the other two are entirely unrestricted. For very small polygon sizes the stated numerical bound can be nonpositive and is merely vacuous, but the construction becomes a uniform near-half product box for unbounded local banks.

## 3. Affine dependency forces normal-root count

Choose any nonzero affine dependence r=(r_1,...,r_4) on the macro corners, unique up to overall scalar because the convex quadrilateral has affine rank three as homogeneous points. It has sum r_i=0 and sum r_i p_i=0. For any actual fully transversal supporting tetrahedron with selected labels b_i and common support value c_ε,
sum_i r_i n_ε·p_{i,b_i}(ε) = c_ε sum_i r_i =0.
The macro sum cancels identically. Divide by ε and take the limit:
sum_i r_i n_0·π_E w_{i,b_i}=0.
By Section 1 each label is a maximizer at the direction n_0, so with support function h_i(n)=max_{b} n·π_Ew_{i,b}, every possible limiting normal must satisfy
h(n_0)=sum_i r_i h_i(n_0)=0.

Take the common refinement of the four polygon normal fans on the unit circle. It has at most B=sum_i h_i boundary rays and at most B open sectors. Between successive common boundary rays every selected maximizing vertex is unique; write v=sum_i r_i π_E w_{i,b_i} for that configuration. On the entire sector, h(n)=n·v. By the nonzero-vector hypothesis, this linear form has at most two antipodal zeros on the full circle, and at most one in a given open sector (its arc length is at most π because each polygon vertex normal interval has length less than π). Each such interior zero direction determines exactly one possible tuple of contact labels. At a common fan breakpoint, by the distinct-ray hypothesis at most one of the four polygons has a tie, and at most two labels tie there. Thus even if that breakpoint is a root it admits at most two possible tuples. There are at most B interior roots and B boundary roots, so at most 3B tuples in total. Every sufficiently small actual strict transversal facet must have one of these tuples by the finite fixed-label sequence argument. A strict actual facet is uniquely specified by its four vertices, hence at most 3 sum_i h_i facets appear.

This count is not claimed when multiple fan boundaries coincide or the affine residual vector vanishes identically on a sector. In such degeneracies the leading equation may leave a continuum of directions and higher-order geometry is needed. Assertion 1 remains valid under its weaker hypotheses.

## 4. Exact controls

For each of four banks choose macro corners (0,0),(1,0),(1,1),(0,1) in the first two ambient coordinates, and local integer polygons B_i in the remaining two coordinates. The actual points are (x_i,y_i, ε u,ε v). In this exact parallel-fiber case the projected normal-fan limit conditions are realized directly without approximating horizontal coordinates. The checker validates all local no-three-collinear conditions, distinct normal rays across polygons, and every possible tuple's nonzero affine residual vector. It enumerates every four-parent tuple and checks its full strict supporting hyperplane predicate via exact integer homogeneous five-point determinants. It also independently computes compatible normal directions using the affine residual equation and the exact projected support maximizers. The two-parent product box is constructed by exact polar-order comparisons of polygon fan normals and interior representative directions; cuts are chosen away from all boundaries. It confirms the selected box excludes every actual strict four-parent facet.

Three banks have 9 labels per parent and respectively 22,21,22 common fan rays; each has two strict transversal facets and selected first-two-parent groups of size 6 each. A fourth bank has 7 labels per parent, 17 rays, eight strict transversal facets and selected first-two-parent groups of size 5 each. All candidate normal tuples in these finite cases are actual strict facets. The actual full hulls may have nonsimplicial unmarked faces (parallel-fiber geometry), but every counted four-parent facet is strict and genuinely tetrahedral; no claim of general-position full hull is needed for this subproblem.

Run node check.js and compare control.json. The checker uses exact BigInt determinant, dot product, cross product, ray normalization and polar ordering, not floating point side tests.

## Relation to the larger research

The preceding standard generic full-tangent/second-order cluster barriers on 2D surfaces obstruct repeated-parent pair-selector amplification. A natural attempted escape is to start from a lower-dimensional rank-two macro quadrilateral and replace its four macro vertices by clone clouds so that dense transversal products enforce consistency. The present argument gives a complementary obstruction for a single such block: its common normal circle is only one-dimensional, and that forces a large empty Cartesian box regardless of the apparent number of candidate contact combinations. This does not rule out more elaborate constructions using many varying macro quadrilaterals or higher-order local degeneracy, which remain open.
