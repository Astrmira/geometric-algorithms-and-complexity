# Precision-free angular slab structure for row-dependent lacunary chains

The earlier global cone-budget theorem constrains physical hit positions to be near a circle/plane in every small cell. For a highly lacunary row this can be almost vacuous: many inner hits and one far endpoint fit a thin region regardless of directions. Here we normalize the directions of *all* far hits relative to an inner stock cell. The resulting structure genuinely constrains the radial chain, with a global near-linear exceptional-row bound. No common actual anchor, physical radius bound, coordinate precision, or angular general position is assumed.

## 1. Statement

Let P consist of N distinct physical points in R³. Let actual ordinary open-ball rows satisfy pairwise label overlap at most s0, an integer ≥0. Use the 27 fixed adjacent dyadic grids defined in the preceding global stock theorem. Fix 0<gamma<c and F≥C/gamma for sufficiently large absolute C. For a cell Q of side L with center o and a row B, call the following labels its far stock in this cell context:

    A_B(Q) = {p∈P∩B : ||p−o||≥F L}.

The focus is on cells containing **more than s0** actual hits of that same row (inner hits). After removing at most

    O(N gamma^(−2))

original rows, every remaining row satisfies the following on every such cell Q: after deleting at most 4s0 of its far hit labels, their **actual unit directions** (p−o)/||p−o|| all lie in a common affine slab of width O(gamma) in R³, i.e. near a fixed latitude plane on S². The plane may depend on the row and cell. If the far stock has at most 4s0 labels, the assertion is vacuous by deleting them. There is no radial span or precision factor in the exceptional-row count.

In particular, for any extracted chain of distinct actual hits about an actual anchor p with successive radii having sufficiently large lacunary ratio (at least C'F), take an initial cluster containing p and more than s0 nearby chain hits altogether. Except for the initial constant number of chain points and at most 4s0 more, its outer unit directions about **p itself** lie within O(gamma) of one common affine plane in direction space. The chain need not be the same one for different rows, or be chosen in advance. This turns the row-dependent anchor obstacle into a genuinely angular near-circle alternative; the remaining nearly latitudinal/horizon-correlated directions are not claimed solved.

## 2. True affine separators become angular separators about a common inner cell

Fix one stock cell Q, and consider the rows having >s0 hits in it. For two different rows A,B in that group, each has an actual exclusive inner hit in Q, since at most s0 of its inner labels belong to the other row.

Use their unnormalized actual sphere powers with the shared coefficient one on ||x||². Their difference is an affine function of x; it is strictly negative on A's exclusive hits, strictly positive on B's exclusive hits. Its linear part must be nonzero since both signs occur. Normalize it as n·(x−o)+a with ||n||=1. Its actual zero plane passes between the two exclusive inner hits inside the convex cube Q. Therefore

    |a|≤(sqrt(3)/2)L.

For a far exclusive hit p, divide by ||p−o||≥F L. Its unit direction satisfies, according to the row,

    n·d < ε   (A),     n·d > −ε   (B),   ε=sqrt(3)/(2F).

The same weak inequalities ≤ε and ≥−ε hold throughout the convex hulls of the respective far exclusive directions. These are genuine affine-separating differences of the two original balls. We have not replaced any ball by a halfspace, nor assumed the affine normal has a direction close to a row's own normal. The common *inner-cell exclusivity* is what bounds the intercept, removing the row-specific anchor issue for this angular comparison.

## 3. Robust angular-fat rows pack on the unit sphere

For a row B in Q write K_D for the convex hull of its actual far unit directions after deleting any set D of at most s0 far labels. Repeated or coincident unit directions are allowed; deletions are of the original labels. Call it robust angular-fat if there is a center v_B with

    closed ball B(v_B,gamma) contained in K_D for every such D.

This is one common ball robust under all allowed deletions, stronger than requiring each K_D separately have the same inradius without a common center.

Suppose two rows A,B are robust angular-fat. Delete their overlapping far labels, which number at most s0, and apply Section 2. Since the robust balls remain inside the relevant exclusive direction convex hulls,

    n·v_A ≤ ε−gamma,    n·v_B ≥ gamma−ε.

All direction hulls lie in the Euclidean unit ball, so ||v_A||,||v_B||≤1. For F large enough ε≤gamma/2. If there is more than one angular-fat row, none of their centers can be zero by the strict separated signs. Normalizing these centers to unit vectors, the same inequalities become no weaker in absolute value. In particular

    ||v_A/||v_A|| − v_B/||v_B|||| ≥ gamma.

Thus the normalized robust centers of all angular-fat rows in this one cell form a gamma-separated set in S². Elementary disjoint spherical cap packing bounds their number by O(gamma^(−2)), including the possible single-row case. There is no dependence on the magnitudes or directions of the sphere centers, radial ratios, or the other rows' directions. A volumetric packing in the three-dimensional ball would give a weaker exponent; the normalization and opposite signs yield the spherical exponent two.

## 4. Failure of angular fatness gives a common slab after bounded deletion

If the far stock has ≤4s0 labels there is nothing to prove. Otherwise all its hulls K_D are nonempty compact convex sets. For each D consider its closed erosion

    E_D={v : closed ball B(v,gamma)⊂K_D}.

These are convex compact sets (some may be empty). Nonfatness is precisely emptiness of their common intersection. The ordinary Helly theorem in R³ gives at most four of these sets with empty intersection, including the possibility of an already empty one. Let D_* be the union of their deletion sets, of size at most 4s0. The convex hull K of the directions remaining after D_* cannot contain a gamma-ball; otherwise its center would belong to those four eroded sets. Thus K has inradius <gamma.

For completeness, the thickness conclusion needs no advanced convex-body theorem. If K is lower-dimensional it lies in a plane and has width zero. Otherwise choose a maximum-volume tetrahedron S with vertices in K. Relative to its barycentric coordinates every x∈K has each coefficient of absolute value≤1: replacing the corresponding vertex by x would otherwise increase the absolute determinant and hence volume. The tetrahedron's inradius r_S is <gamma since S⊂K. If h_i are its four facet altitudes, then r_S=1/(Σ_i 1/h_i), so its minimum altitude is ≤4r_S<4gamma. Along the unit normal of the corresponding facet the barycentric coefficient of x ranges only from −1 to 1, so the entire K has width at most twice that altitude, <8gamma. Therefore all the surviving actual unit directions are contained in a common affine slab of this width. They lie on S² near a latitude plane; a near-tangent latitude can concentrate further into a small angular cap. We do not assume a great circle, or that this approximate slab gives an exact angular halfspace trace.

## 5. Global localization and actual row-dependent lacunary anchors

There are at most N−1 branching membership cells in any one fixed dyadic grid: a cell with two occupied child cells has a unique original-stock membership, and the compressed laminar tree or forest with N singleton leaves contains at most N−1 branch nodes. This is unaffected by arbitrarily large spread. Across the 27 adjacent grids, remove every row that is angular-fat in any branching cell with >s0 inner hits. Sections 2–3 give the stated O(N gamma^(−2)) exceptional bound. Every remaining row in every relevant branching cell satisfies Section 4.

If a relevant cell is not branching but contains at least two stock labels, descend along its unique occupied child to the first branching cell of exactly the same stock membership. Its side L'≤L/2 and center o' differs by O(L). Every original far point with ||p−o||≥F L then satisfies ||p−o'||≥(F−C)L≥F L' for sufficiently large F. The smaller-cell far slab applies to this subset; changing its unit direction back to o changes it by O(L/||p−o||)=O(1/F)=O(gamma), so the same deletion bound and slab order hold. If s0=0 and a relevant cell contains just one stock label, one may state the theorem only for branching cells, or use a larger nearest branching ancestor when that size is appropriate. In the intended rich-row application one can assume s0≥1 (an overlap-zero family already has at most N/k rows); for s0≥1 every relevant inner cell automatically contains at least two stock labels. We use this convention for the all-cell version in Section 1. It avoids any artificial subdivision charge of singletons.

Now take an actual radial chain of a remaining row around an actual hit p: outer labels q_1,…,q_t ordered by their positive radii ρ_i=||q_i−p||, with successive ratio ≥Q0≥C'F. Choose an initial inner cluster p plus the first e=max(1,s0) other marks, provided the chain is long enough. It has >s0 actual inner hits and diameter ≤2ρ_e. The adjacent-grid covering lemma gives a cell of side L≤12ρ_e containing it; descend to a branching cell if needed. Every later q_i is far relative to that cell, since its distance from its center is at least Q0ρ_e−O(L)≥F L for the stated large Q0. The angular slab from the cell then contains the directions of all these chain labels except at most 4s0. Finally, for an actual far point, changing the anchor from o to p in the same cell gives

    || (q−o)/||q−o|| − (q−p)/||q−p|| || ≤ 2||o−p||/||q−o|| = O(1/F).

Thus the same approximate latitude holds for the original row-specific anchor. The cell and slab need not be prescribed before seeing the row or its chain; the global all-cell theorem handles the arbitrary choice. For fixed s0 and F=n^delta, choose gamma=C/F, so the exceptional row count is O(N n^(2delta)); any genuinely superlinear family has this angular-degeneration necessity after a suitably small delta, with no dependence on radial spread.

## 6. Scope and replay

The conclusion is about **directions independently of their magnitudes**, which is why a lacunary chain with one point per astronomically large scale is no longer automatically a counterexample to the structural test. Nevertheless nearly colatitudinal or near-horizon chains with freely correlated small height and radial variations remain possible. This is not the full unrestricted C2 low-pair-codegree incidence theorem. Pairwise row overlap is the hypothesis; as in the previous packets, bounded point-pair codegree and polylog-sized rows allow greedy thinning to row-overlap ≤1 at a polylog loss before using this structure.

The exact replay uses four actual six-sphere banks about a common small inner cube, with pairwise disjoint true hit stocks and far angular ratio scales up to exponential 120-bit sizes. Their robust unit-direction hulls are tested after each one-label deletion by exact rational supporting-facet distances; the six nonzero angular centers give exact normalized separation and true exclusive separator dot signs. There are 1,440 literal sphere signs, 3,072 robust angular-hull face checks, and 60 separator pair controls. Four independent real thin-latitude lacunary stocks have ranges of scales up to huge powers of two and a shifted actual anchor; they verify all 24 true far hits, exact direction latitudes, and the angular error bound under translation by exact squared-dot comparisons. The actual global theorem uses spherical packing, Helly, maximum-volume tetrahedra, and the compressed dyadic localization, not finite estimates of an unknown angular precision.