# C6 — exact facet-star validity by common coordinate betweenness; real simultaneous one-point flip criterion

## 1. Scope and principal theorems

Let P be an actual affine-GP even-dimensional neighborly polytope of dimension d=2m≥2 on N≥d+3 labels. Let L be any actual simplex facet of d vertices, U its ell+1 outside labels where ell=N-d-1≥2. A minimum-distance chirotope-star flip means reversing exactly the orientations of all (d+1)-bases containing L, as in the sharp cocycle distance packet.

Normalize on the positive side of L by homogeneous coordinates: its d rows become (e_i,0), i∈L, and every outside row has last coordinate >0, so positively rescale each outside row to (t_w,1), t_w∈R^d. For each coordinate i the t_wi values are all distinct by GP. They give d total orders of the outside labels.

THEOREM A (exact oriented-matroid validity): the facet-star sign reversal defines a uniform oriented matroid iff all these coordinate orders are identical up to reversal (equivalently, on every triple of outside labels, the median label is the SAME in every coordinate). When valid it is again an even neighborly oriented matroid. In an even neighborly input, exactly m of the coordinate orders agree with any fixed one and exactly m are its reverse. This theorem is about validity of the sign data; real geometric realizability of every such sign flip is not assumed.

Theorem B (exact local REAL realization criterion): fix one moved label a∈L and keep all other actual points fixed. There exists a straight simultaneous-degeneration path that reverses precisely the whole L-star while preserving every other determinant sign, and passes through a point s∈aff(L minus a), iff the finite strict linear system below in s is feasible. This produces an actual GP neighborly P' on the other side, not merely a valid oriented matroid.

In dimension four the system has only two affine variables, and exact Fourier–Motzkin elimination decides it and yields a rational witness when feasible. The actual controlled corpus comprises 240 different checked combinatorially valid facet stars (in two partly overlapping experimental groups) and every one admits a true one-label move, but NOT every choice of moving label works. An explicit rational counterexample to the stronger “every label can move” claim follows. We do not assert universal feasibility of at least one label per valid facet, or connectivity of the entire actual star-move graph.

## 2. Actual facet-chart pairwise balance and a general combinatorial constraint

The homogeneous coordinate change is invertible and all row scalings are positive because L is an actual supporting facet with all remaining labels strictly on one side. Its d homogeneous rows are independent and can be completed by one outside row to a basis. The last coordinate is strictly positive on every outside label.

For distinct outside labels x,y, the affine dependency on L union {x,y} in this chart has coefficients +1,-1 at x,y and coefficients proportional to the coordinatewise differences t_y-t_x at L (nonzero by GP). Neighborliness forces both Radon sign sides to have size m+1; since the outside x,y signs are opposite, precisely m of the d coordinate differences are positive and m are negative. This proves the actual pairwise balanced total-order property for any facet, including facets whose star flip is NOT valid.

In d=4, orient by one coordinate's increasing order i<j on labels. Each pair agrees in exactly ONE of the remaining three coordinate orders. Color it by that agreeing order. For i<j<k, if both consecutive pairs have a common agreeing color c, transitivity of that coordinate forces the long pair to agree in c. If their colors differ, any third coordinate is reversed on both consecutive pairs, hence reversed on the long pair too. Therefore

  color(i,k) ∈ {color(i,j), color(j,k)}.

This is a specific ordered Gallai-type coloring (no rainbow triangle, each color relation and complement are transitive in the required acyclic order). It is a genuine geometric constraint of every four-dimensional neighborly facet. The flip-valid subclass below is exactly the monochromatic case; general such order-color graphs need not be monochromatic and no full hierarchical geometry criterion is inferred just from these edge colors.

## 3. Proof of the exact common-betweenness criterion

Use the rank-ell global Gale transform G. Dual complementary minors transform the primal L-star reversal to reversing exactly the rank-ell basis signs wholly contained in U (the ell+1 outside labels). U is a positive circuit because L is a true facet. All rank-ell signs are nonzero.

Use the standard uniform oriented-matroid three-term Grassmann–Plücker axiom (Björner–Las Vergnas–Sturmfels–White–Ziegler, Oriented Matroids, 2nd ed., Theorem 3.6.2). For an alternating sign assignment on every uniform-rank basis, this axiom with every fixed (ell-2)-tuple and every four other labels suffices. Equivalently check all its rank-two contractions by independent (ell-2)-sets. This removes any need to infer high-dimensional sign consistency from a finite example census.

For any contraction set S of ell-2 labels NOT entirely in U, no basis in its rank-two sign pattern is changed by the proposed reversal, so it remains valid. If S⊂U, three U labels remain, say x,y,z, and the only changed basis signs are the three pair determinants amongst x,y,z in that rank-two contraction. All other pair signs are unchanged. For a real uniform rank-two configuration such a triple reversal defines a valid new rank-two orientation iff the three projective line directions are consecutive as a block relative to all the untouched others, or equivalently all untouched directions lie in one of the three complementary projective gaps. Here at least two others exist (the d labels of L).

For a proof of the rank-two assertion, take one untouched row as reference, orient each other row into the same open projective semicircle via its determinant sign with that reference, which is unchanged by the proposed flip, and sort the resulting directions in that interval. All pair determinant signs then record strict linear order, with fixed sign multipliers from the reference. Flipping just the three pair signs reverses exactly the internal order of those three labels. If an untouched label lies between any two of them, preserving both comparisons to that label while reversing their mutual comparison violates transitivity. Conversely a consecutive block can be reversed within its interval without crossing any other label, giving an actual rank-two realization. This proves the iff and also accounts for the projective cut: the reference itself is untouched, so the block does not straddle it. Since every uniform rank-two oriented matroid is realizable, validity of the 3-term contractions is equivalent to this test.

Now identify this contraction geometry in terms of the original facet chart. Contracting the Gale labels S⊂U is dual to deleting those same outside labels from the primal affine configuration. After deletion the only outside rows are x,y,z, along with the unchanged L. This is a rank-two Gale system: in the normalized homogeneous coordinates the outside affine dependency coefficients sum to zero (last coordinate), so take x,y coefficients lambda_1,lambda_2 and z coefficient -lambda_1-lambda_2. To make all first d homogeneous components zero, the coefficient at each i∈L must be

  (t_zi-t_xi) lambda_1 + (t_zi-t_yi) lambda_2.

Hence its rank-two Gale rows are x=(1,0), y=(0,1), z=(-1,-1), and i∈L the row (t_zi-t_xi, t_zi-t_yi). Any row's projective direction lies strictly in one of the three gaps between x,y,z; its gap is determined EXACTLY by which of x,y,z has the middle value in the i-th coordinate:

* z is median iff the two differences have opposite signs, putting the direction in the gap between y and x through the sign-reversed x side;
* x is median iff the differences have the same sign and the absolute slope |(t_z-t_y)/(t_z-t_x)| is greater than 1, the gap between diagonal z and y;
* y is median iff the same sign and absolute slope less than 1, the gap between x and diagonal z.

No equalities occur by GP. These three disjoint projective sectors exhaust the possibilities. Therefore the untouched rows L all lie in one gap iff the median label of the outside triple is the same in every coordinate. The necessary-and-sufficient rank-two test for the proposed U reversal on this contraction is exactly that common median.

Every triple of U arises by such an S contraction. Hence the full uniform Grassmann–Plücker sign axiom holds after the star flip iff all coordinate triples have identical betweenness. A strict total order on at least three labels is determined up to reversal by its ternary betweenness relation: the two endpoints are precisely the labels never occurring as a median; orient the order with the same chosen first endpoint, and its median with any two other labels determines their comparison. Thus all coordinate orders must agree or reverse the chosen reference order, and this condition is sufficient. Pairwise balance from Section 2 forces exactly half in each direction.

Finally, if this starflip gives a uniform oriented matroid, it remains perfectly Radon balanced: an affected (d+2)-support consists of L and two outside labels, whose Radon coefficients have opposite signs since both outside labels are strictly on the same side of aff(L). Flipping their two coefficient signs leaves the balanced sign counts unchanged. All other circuits are unchanged. The standard circuit characterization of neighborliness (with no positive circuit, hence acyclicity here) gives a uniform neighborly oriented matroid. This is not itself a real-metric realization theorem. In particular it does not silently conclude every valid oriented matroid flip can be taken in the current affine coordinate stock.

## 4. Exact real one-label simultaneous flip criterion

Fix actual a∈L. For every actual (d+1)-basis B which contains a but does NOT contain all of L, write D_B(p) for its correctly ordered homogeneous affine determinant with vertex a replaced by p. This is an affine-linear function of p; write sigma_B for its nonzero sign at p_a. Solve the finite strict system

  s ∈ aff(L minus {a}),      sigma_B D_B(s) > 0 for all such B.

Use the affine coefficients s=sum_{i∈L minus a} c_i p_i, sum c_i=1, as variables; each displayed inequality is linear in c. If the system is feasible, let

  p_a(lambda)=s+lambda(p_a-s),     lambda from 1 through 0 to a sufficiently small negative value.

Every basis determinant not containing a stays unchanged. For all containing a but not full L, signs at lambda=0 and 1 agree strictly by feasibility, thus agree throughout the interval [0,1] and for sufficiently small negative lambda (finitely many inequalities). For every basis containing full L, determinant equals lambda times its old nonzero determinant, because p_a(0) is in aff(L minus a). Thus at lambda=0 precisely the entire L-star vanishes, and for negative lambda precisely that star reverses. For all nonzero sufficiently small negative lambda the full stock is GP. Since all other labels stay fixed, L is still a real supporting facet geometrically; its hyperplane remains aff(L), with basis orientation reversed. Its actual Radon dependencies retain perfect balance as above (affected supports are exactly L plus two outsiders, and the flipped coefficients are opposite). The separation/circuit criterion in the actual affine GP stock therefore makes the final P' genuinely neighborly and all labels genuine extreme vertices.

Conversely any one-label continuous path realizing this simultaneous star degeneration at a point s on aff(L minus a), with all nonstar determinant signs remaining strict throughout, provides exactly a feasible s of the displayed system. Thus the criterion is exact for this carefully scoped REAL one-label simultaneous move. A failure is not proof that the target chirotope is nonrealizable, nor even that a more complicated move with several intermediate nonneighborly degeneracies, or moving several labels, cannot realize it.

For d=4, write the affine coefficients at the three labels L minus a as x,y,1-x-y. Every test is the strict rational linear inequality A x+B y+C>0. Exact Fourier–Motzkin elimination works as follows. Keep the inequalities with A=0 as strict one-dimensional constraints on y. Each A>0 lower bound for x and A'<0 upper bound imply the strict necessary and sufficient compatibility

  (A B' - A' B) y + (A C' - A' C) > 0.

All such pairs plus the A=0 constraints yield a finite strict interval system in y. Intersect its rational lower and upper bounds, rejecting zero-coefficient contradictions; if nonempty choose any rational interior point (midpoint or one unit from a sole finite endpoint). Then the corresponding strict lower/upper x bounds similarly yield a rational x. All original inequalities are checked with rational arithmetic. A sufficiently small rational negative lambda is chosen by exact determinant side replay to verify the transformed stock has precisely the full target sign word. This gives a constructive genuine minimum-distance neighborly move in every feasible case.

## 5. Exact one-label infeasibility counterexample to an overstrong realization claim

The following actual integer 4-stock (nine labels, all GP and neighborly, generated by the verified real Gale double extension) has a valid facet L={0,1,2,3} according to the analytic order criterion and independent full GP sign axioms after its star flip:

137606865066 -4724352 9186240 -75488491403154215141376
137606865066 -4199424 8136384 -75506960665226061545472
68803432533 -2624640 5126250 -37734866497612673974272
33554466 -512 976 -18393545303111237632
8202 0 0 0
0 8202 0 0
0 0 8202 0
0 0 0 8202
0 0 0 0

Moving a=3 through s=x p_0+y p_1+(1-x-y)p_2 while preserving all nonstar signs is strictly infeasible. Three exact determinant inequalities already imply contradiction, respectively for bases {3,5,6,7,8}, {1,3,4,7,8}, {2,3,5,6,8}, after their known orientation signs and dividing by positive common factors:

  x+y+1 > 0,
  x+5y-5 > 0,
  -33281 x-66049 y > 0.

Their positive linear combination with weights (25089,8192,1) has left side the negative constant -15871. This is a standalone exact infeasibility certificate. In the same stock and same facet, moving a=0,1,or 2 is feasible, and all three resulting actual star flips are independently verified. Thus the strong assertion that every label of every valid facet can be moved by this simultaneous single-point method is FALSE. The weaker assertion that every valid facet has at least ONE movable label has not been disproved in the controlled stocks, but is not proved.

## 6. Exact controls

check.js constructs seven actual GP neighborly dimension-four banks (four cyclic, two earlier noncyclic examples, and the displayed nine-vertex integer negative choice). It enumerates all actual supporting facets, computes exact projective chart coordinates by Cramer coefficients and positive chart normalization, checks pairwise 2+2 comparisons, and compares the full common-median/order criterion against an independent enumeration of every 3-term GP axiom on the proposed entire flipped primal chirotope. On each valid facet it independently solves all four exact strict one-point LP systems by Fourier–Motzkin elimination, then explicitly lifts the negative parameter and verifies EVERY actual basis sign agrees with the specified L-star reversal. It also directly recomputes the three negative certificate coefficients and their positive cancelling combination.

163 actual facets, 1,467 pairwise balance checks and 1,494 median triples: order criterion agrees exactly with full GP axioms, giving 52 valid facets. They all have at least one genuine one-label geometric star move; 207 of 208 individual label choices are feasible, with the one above rigorously excluded. 11,516 explicit linear inequalities and 207 actual complete target chirotope replays. This checks BOTH combinatorial and real feasibility, which are distinct statements.

Additional search-check.js uses Padrol's real balanced double Gale extensions with exact integer lex powers to construct thirty further genuine GP neighborly 4-polytopes on 9..11 labels, includes exact positive Gale row weights and physical affine kernel coordinates, and independently checks all old facet/GP signs and complete post-flip target signs. Among these there are 194 valid facets, every one has at least one simultaneous one-label real move, but only 728 of 776 individual label choices are feasible. There are 99,844 explicit linear constraints. The corresponding search-control.json records exact witnesses on all successful choices; the failed label certificate above came from this separate search. These corpus counts deliberately include no statistical extrapolation or unrestricted assertion of real feasibility. The two groups share the one displayed negative-stock geometry.


The JSON checks print full witnesses in their ordinary readable format. control.json is the same object saved compactly; search-control.json is the global count record, and its three bankFiles contain the full 30 raw bank records in order, including every exact witness. Concatenate those arrays as the banks field and compare parsed JSON values to the search-check.js output (whitespace is irrelevant).
