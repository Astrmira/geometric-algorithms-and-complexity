# Coordinate positive-flat universality in vertex dimension; actual R6 torsion witness

Status: proved, exact native control passes, independent root audit pending. Improves the previous facet-count dimension construction. Ordinary Euclidean ball traces only, not a three-dimensional H(16,3) result.

## Theorem

Let B be any nonempty finite simplicial complex on k>=2 vertices, embedded as a proper subcomplex of the simplex on these k vertices (add a spare vertex if needed). Let F_1,...,F_l be its maximal nonempty faces. There is a rational ordinary ball construction in R^k whose nerve, both on the entire round unit sphere at the sharp center-dependent reach threshold and on only 2k rational unit points, is homotopy equivalent to Σ^k |B|. It uses k positive-coordinate balls and l negative-support balls, plus at most one extra ball. Moreover a rational squared-radius increase as small as desired yields the same entire finite strict incidence matrix, and arbitrarily small rational general-position perturbations of the stock remain possible.

This improves the previous dimension l+1 when the number of vertices is smaller than the number of maximal faces. In particular the six-vertex triangulation of RP^2 yields actual ordinary 16-ball, 12-point torsion in R^6, with H~_7=Z/2, rather than needing R^11.

## Rational coordinate normals and exact positive spanning criterion

Let V=[k]. For each original vertex a take the positive normal e_a. For each maximal face F_j take the negative normal
  v_j=−Σ_{a∈V\F_j} e_a.
All v_j are nonzero because F_j is proper. Denote its support by S_j=V\F_j. If the union of the S_j is not all V, append one extra negative normal −Σ_{a∈V}e_a (equivalently add an empty face F_*); its support is all V. The extra empty complement does not change the complex B (which already contains the empty face). Repetitions, if any, are harmless. The full vector configuration positively spans R^k: every coordinate a occurs in at least one negative support, and −e_a is the relevant negative normal plus the other positive coordinate vectors in its support; hence both signs of every axis are in the nonnegative cone.

A nonzero positive dependence in this vector list necessarily uses a nonempty subset H of negative normals with strictly positive coefficients mu_j. In each coordinate a, the coefficient attached to e_a must be
  lambda_a=Σ_{j∈H:a∈S_j} mu_j .
It is positive exactly in the union S=∪_{j∈H} S_j. Thus the support of the dependence contains precisely those positive coordinate labels a∈S and the chosen negative labels H, and its linear span is exactly the coordinate subspace span{e_a:a∈S}. Conversely every nonempty H gives this support and positive dependence. In particular the proper nonzero positive-flat subspaces of the configuration are exactly the distinct coordinate subspaces for proper nonempty unions of the S_j. Adding the optional all-supported negative can produce only the full span when it appears in a dependence; it introduces no proper positive flat.

A subset J of all normal labels positively spans R^k iff it contains all k positive-coordinate labels AND the selected negative supports cover V. For necessity, choose a positive dependence on all selected labels (possible for a positively spanning list) and use the preceding support calculation; its span can be full only if S=V. Conversely such a support cover together with all positive labels gives a full-rank positive dependence (e.g. mu_j=1 for the chosen negatives), hence positive spanning.

Let C be the noncover subcomplex on the negative labels:
 C={H:∪_{j∈H} S_j ≠ V},
including empty face. A negative label with support V is not a vertex of C; it may still be a vertex in the simplices on all negative labels below. The complex C is covered by the simplices on negative labels j with a∈F_j, one for each coordinate a appearing in B. Indeed a noncovering subfamily has an omitted coordinate. Their nonempty intersections are simplices and the nerve of this simplicial-subcomplex cover consists of coordinate subsets contained in at least one F_j, precisely B. Coordinates not belonging to any actual face are empty cover members and contribute no vertex to the nerve. The optional empty F_* contributes no vertex to any of these simplices and makes no difference to C. Thus C≃B by the finite closed simplicial nerve theorem.

Now let Δ_pos be the full (k−1)-simplex of positive labels and Δ_neg the full simplex of all negative labels, including the possible optional label. The non-positive-spanning complex of the entire normal list is exactly
  D=(∂Δ_pos * Δ_neg) ∪ (Δ_pos * C).
The two subcomplexes are contractible (each contains a simplex join factor), their intersection is ∂Δ_pos*C=S^{k−2}*C, and their inclusions are cofibrations. Hence their union is homotopy equivalent to the suspension of the intersection, giving D≃Σ^k C≃Σ^k B. (When C has only empty-face convention this would give S^{k−1}, but here B is nonempty and so C has actual vertices.)

This direct proof parallels and improves the earlier general dependence-suspension construction. It needs no general-position assumptions and shows the same conclusions even if some normals are repeated.

## Independent positive-flat crosscut description

The positive-flat poset of this configuration is the poset of proper nonempty unions of S_j, ordered by inclusion (with the optional S=V excluded). Cover its order complex by the subcomplex of chains of unions containing a fixed generator S_j. Every nonempty chain has a least member which is a union of generators, so is covered. The intersection of any list of these subcomplexes is either empty (if the union of those generators is V) or a cone with least member their union. Thus the nerve of this cover is precisely C. This proves directly that the proper positive-flat order complex is homotopy equivalent to B through the two crosscut nerves, and hence the rank-deficient dependence face complex from the prior suspension theorem is too (via the separate general positive-flat closure theorem). The optional full generator yields no nonempty cover member. Spare coordinates are allowed, and as discussed above do not distort the B nerve.

## Actual physical ball traces

Choose rational b>0 with b||u||<1 for every normal (e.g. b=1/(k+1)). For each normal u set ordinary center c=−b u and squared radius R^2=1+b^2||u||^2. These are rational. On the unit sphere A=S^{k−1}, reach(A)=1 and dist(c,A)=1−b||u||, so the radius lies EXACTLY at the sharp center-dependent threshold. The section is the closed hemisphere <u,p><=0 since |p−c|^2−R^2=2b<u,p>. The union of all hemispheres covers A, by the full positive dependence. Their restricted nerve is D by the non-positive-spanning criterion. Hence its homotopy type is Σ^k B, on an actual round sphere.

More strongly take the 2k rational unit stock Q={+e_a,−e_a:a∈V}. The ball membership at +e_a is every normal except its own positive label a (all other positive dots zero and every negative dot nonpositive). The membership at −e_a is all positive labels and exactly the negative labels j with a∈F_j (the extra support V is excluded). The collection of these masks generates precisely D: any J missing a positive label is covered by the corresponding +e_a; if all positive labels are present and the negative supports are noncovering, choose an omitted a and use −e_a. Conversely these masks contain only non-positive-spanning subsets. This gives exact equality of the continuous restricted sphere nerve and the actual finite trace nerve, without approximate geometry.

Since these normals have integer coordinates and all positive dot values on Q equal 1, a common squared-radius increase mu with 0<mu<2b gives every finite included pair strictly negative power and every excluded pair strictly positive power, preserving the whole matrix. It may be rational and arbitrarily small. The general-position perturbation proof from the previous rational universality packet applies to these finitely many strict inequalities: choose arbitrarily small rational perturbations avoiding all nonzero affine and norm-lift determinant polynomials. This gives an ordinary strict finite physical result distinct from the exact critical sphere theorem.

## Actual R6 RP^2 bank and exact replay

Use the six-vertex triangulation with triangles
 123,126,135,145,146,234,245,256,346,356,
whose integral H_1=Z/2 and H_2=0 was verified by explicit edge-cycle relations in the previous universality packet. Every vertex is omitted by some face, so the ten complementary triple supports cover all six coordinates and no extra negative vector is necessary. Thus there are 16 actual normals: six +coordinate vectors and the ten negative sums of complementary triples, in R^6. Set b=1/4, centers c=−u/4 and squared radii 1+||u||^2/16; all center norms are less than one. The finite stock Q consists of the twelve points ±e_1,...,±e_6. Increase squared radius by mu=1/4 to make strict powers times 4 equal to 2<u,p>−1, with absolute margin at least 1.

The exact continuous restricted nerve and exact finite ordinary trace nerve are both homotopy equivalent to Σ^6 RP^2. Hence their reduced integral H_7=Z/2 and other reduced groups vanish. The underlying continuous round sphere is S^5, so its critical restricted nerve has genuine torsion mismatch.

The independent exact audit.js reconstructs all columns and all 1023 nonempty chosen-negative supports using positive dependence weights, checks their coordinate span ranks by BigInt integer elimination, and compares all 65536 normal-label subsets against the actual physical twelve-point masks and the exact positive spanning criterion. Its audit-result.json records all data:
- 872 full-rank positive dependency supports, rank histogram {3:10,4:15,5:126,6:872};
- 31 distinct proper positive-flat coordinate masks;
- 152 noncover negative subsets including empty;
- 872 positively spanning normal-label subsets, 64664 nonspanning including empty;
- all 192 actual finite point-ball powers preserve signs under the strict increase, margin times 4 equals 1;
- 138425 exact dependence/rank/incidence/subset checks.
The RP^2 geometry itself was separately checked in the R11 control. This R6 bank is smaller in both ambient dimension and physical stock size.

This gives a genuinely lower-dimensional rational physical stable universality witness. It does not assert that R6 is the minimal possible ambient dimension for torsion, nor any torsion claim in R3.
