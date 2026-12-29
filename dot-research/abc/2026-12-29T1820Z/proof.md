# Sharp single-deletion unlocker bounds for a missing ordinary ball triple

**Theorem.** Let P be any finite stock of distinct points in Euclidean d-space, d≥2, and T⊂P a three-label set which is not an exact ball trace. Let p be the number of its three constituent pairs that are true exact traces on P. Let
\[
 U(T)=\{x∈P\setminus T:\ T\text{ is an exact ball trace on }P\setminus\{x\}\}.
\]
Then the exact largest possible size of U(T), by p=0,1,2,3, is
\[
 \boxed{d-1,\quad d,\quad d,\quad d-1.}
\]
In particular for the C5 ordinary three-dimensional problem the four sharp numbers are 2,3,3,2. The upper proof needs neither affine nor sphere general position; the bounds can be attained by strict general-position real (indeed rational) stocks. The main missing-pair capacity is a related prior result; this theorem is about absent triples becoming true upon a single deletion. It does not settle H(16,3).

## 1. A general support lemma

For a nonempty proper T⊂P, strict exact ball-trace feasibility is equivalent to the existence of c∈R^d satisfying
\[
 \|o\|^2-\|t\|^2-2c\cdot(o-t)>0
 \qquad(t∈T,\ o∈P\setminus T).
\]
Choose a squared radius strictly between the farthest selected and nearest excluded squared distances. Conversely every exact trace can be given strict inside and outside margins by finiteness.

If this system is infeasible, there are nonnegative weights α_t,β_o, each side summing to one, with
\[
 \sum_t α_t t=\sum_o β_o o,
 \qquad \sum_t α_t\|t\|^2\ge\sum_o β_o\|o\|^2.
 \tag{1}
\]
Conversely (1) obstructs exactness by averaging the strict comparisons. Here is a direct strict-alternative proof. Take the compact convex hull K of vectors (o−t, ||o||²−||t||²) in R^{d+1}. If K misses the closed downward ray {(0,s): s≤0}, strict separation of the compact hull and that ray gives a linear form (a,b) strictly positive on K and nonpositive on the ray, so b≥0. If b=0, add a sufficiently small positive last coefficient, preserving strict positivity on the finitely many generating points. Scale to b=1 and set c=−a/2; this produces the feasible strict inequalities. If K meets the ray, its convex combination coefficients give (1) by summing the weights by their respective endpoints.

Among all nonnegative mass-one α,β with equal physical means, maximize the left minus right second moment from (1). This is a compact nonempty polytope; choose an extreme-point maximizer. There are d+2 equality rows (two mass constraints and d coordinate equalities). The combined positive support therefore has size at most d+2: a larger support admits a nonzero null direction, preserving positivity for a sufficiently small perturbation both signs and contradicting extremality. Write S⊂T and B⊂P\T for the two supports. Strict convexity of squared norm implies |S|≥2: if S were one point, a mean of distinct outside points with that value has strictly larger second moment, or a single outside point equal to it, forbidden by distinctness. Moreover, whenever S is a true exact trace of P, its witness ball contradicts (1), so the support S is itself a missing trace of the full stock.

Every single-deletion unlocker of the original T belongs to *every* obstructing outside support B, since deletion of an outside label not in B leaves an unchanged obstruction. Consequently every missing T, of arbitrary size, satisfies |U(T)|≤d. More generally, if all nonempty subsets of T of sizes below k are exact traces (k≥2), then every support S has |S|≥k and |U(T)|≤d+2−k. This directly proves the p=3 bound d−1 and both p=1,2 bounds d.

This argument is dimension-local: if the entire selected restricted stock lies in an affine e-plane, apply the same theorem in dimension e. Intersecting an ambient ball with that plane gives an ordinary ball there (or empty), and every ball there is realized by a centered ambient ball.

## 2. The improvement for zero true pairs

Suppose all three pairs of T are missing and |U(T)|=d, the only size still requiring exclusion. Denote U=U(T). For any two labels a,b∈T, let r be the third. The pair {a,b} is still missing in P\{r}: an exact pair witness there, when restoring r, would be either an exact pair of P or an exact triple T, both impossible.

Apply the extreme support lemma in P\{r} to this missing pair. Its selected support must be exactly {a,b}, with both positive. Every x∈U must belong to the outside support: T is exact on P\{x}, so deleting r makes {a,b} exact on P\{r,x}; a certificate not containing x would persist. The outside support has size at most d, hence equals U with all coefficients positive. The d outside sites U are affinely independent, because any affine dependence among their coefficients would yield a nonzero null direction of the extreme equality point, preserving all positive weights. In particular H=aff(U) is an affine hyperplane of dimension d−1.

The common physical mean in the certificate is in the relative interior of segment ab and in H. This holds for all three pairs of T using the same H. If T⊂H, restrict to T∪U lying in dimension d−1. The certificate still obstructs T itself in this restricted stock, and all d labels of U still unlock it upon their deletion because exact traces persist under restriction. This contradicts the general dimension-(d−1) bound on single-deletion unlockers.

Otherwise, if T is noncollinear, H intersects its affine plane in a line (or empty), and a line cannot hit the relative interiors of all three edges of a triangle. If T is collinear, its line is not contained in H and meets H in at most one point, which cannot belong to the two disjoint relative interiors of its adjacent-segment pairs. Both possibilities contradict the three certificates. Thus |U(T)|≤d−1 when p=0, with no general-position assumption.

## 3. Dimension-uniform sharp constructions

The proofs below give strict margins in all needed trace and nontrace assertions; generic sufficiently small perturbations preserve those assertions. In the nontrace certificates the affine circuit has full rank on d+2 labels with all required coefficients positive and a strict second-moment gap, so this stability holds under perturbation of the certificate itself. Therefore one may if desired take rational coordinates in strict affine and sphere general position. Explicit audited integer stocks for d=3 are supplied.

### p=1 and p=2: reach d

Use p0=+L e_d, q0=−L e_d with L>1, and U the d vertices of a centered regular (d−1)-simplex of small radius ε in the orthogonal equatorial hyperplane. Their uniform mean is zero, with squared norm ε²<L², so the pair p0q0 and any larger T containing it but no U cannot be exact. For the p=2 triple add r=0. The pairs p0r and q0r are exact: their diametral balls exclude the other pole and every U label by a strict positive margin (slightly increase radius for strict selected margins). Thus exactly two pairs are true.

For p=1 take r=(L+δ)e_d for a sufficiently small δ>0 instead. Pair p0r is cut by a small ball isolating these two close neighbors, while p0q0 and q0r are missing. For q0r the same uniform U mean zero lies in the interior of that pair segment, and the weighted pole squared norm L(L+δ)>ε² supplies the obstruction. Hence precisely one pair is true.

For each simplex vertex u_i, choose a ball centered a sufficiently large positive multiple of u_i. Distances to the poles and r grow by the common center-squared term plus bounded constants. The other simplex vertices have fixed strictly negative dot product with u_i, so they become strictly farther than every T site; u_i itself is closer. Thus an appropriate radius cuts exactly T∪{u_i} in the full stock, and T after deleting u_i. There are d such labels, attaining the bound. The described rank and gap conditions hold (including after a small off-axis perturbation of r).

### p=3: reach d−1

Put three equilateral triangle vertices T in a fixed 2-plane, centered at zero with norm one. In the orthogonal (d−2)-space put U as the d−1 vertices of a centered regular simplex of radius ε<1; if d=2 use the single label U={0}. Uniform barycenters of T,U agree, and the exterior second moment is smaller, making T missing. Every T pair is exact: put the center sufficiently far in the plane along the outward direction of its edge midpoint. The two pair endpoints share the highest projection, strictly above the third vertex and all U (whose planar projection is zero). Some radius therefore cuts precisely that pair. For d≥3 a sufficiently large positive multiple of u_i in the orthogonal complement gives all T sites strictly closer than every other U vertex, with u_i itself inside. For d=2 the unit disk with a slight margin includes T and U; deletion of U leaves T. Hence all d−1 labels unlock T and all three T pairs are exact.

### p=0: reach d−1

Start with the previous construction, and add three planar outside blockers w_e, one per edge e of T, along the outward radial direction of its midpoint and at radius 6/5. Every edge midpoint has norm 1/2, so it is the convex combination (5/12) w_e +(7/12) times the uniform mean of U. The outside squared moment is
\[
 \frac5{12}\frac{36}{25}+\frac7{12}\varepsilon^2
 =\frac35+\frac7{12}\varepsilon^2<1
\]
for small ε (and ε=0 in d=2), whereas the equally weighted pair norm is one. This obstructs each of the three pairs. T remains missing by its old certificate. All old unlocker witness balls centered in the orthogonal complement (center zero in d=2) can still exclude the three blockers, since their planar squared radii 36/25 are strictly greater than those of the T vertices. Thus all d−1 U labels remain unlockers and no pair is true, obtaining the final sharp bound.

## 4. GP circuit form and independent exact audit

For strict GP in 3D, every extreme obstruction has exactly five support labels: the common-mean relation is an affine dependence of their physical coordinates, and no four distinct labels are coplanar. On any five labels, the unique signed physical affine circuit is obtained from the alternating oriented four-point determinants. Sum its coefficients times squared site norms. This sum is nonzero by sphere GP. The side with the *larger* weighted squared norm (sign chosen using that sum) is the obstructed selected side S and the other side is the outside blocker B. The coefficient masses on both sides are equal. Thus a set T is missing exactly when some such directed five-circuit has S⊂T and B disjoint from T. In that case its single-deletion unlocker mask is the intersection of all such B masks. This circuit statement is the GP form of the support lemma; it does not assume any new realizability condition.

Also, if T is missing, deleting x outside T makes it exact iff T∪{x} was an exact four-trace in the original stock. A witness in the deleted stock must include x when restored (otherwise T was already true), and the converse is immediate. Therefore one complete catalogue of exact triples and quads suffices to derive all single deletions, without recalculating their geometry. For an original safe-five S, all of its ten triples are missing. Deletion of x outside S preserves the safe-five precisely if x is not in the union of those ten unlocker sets. A true sixteen-label witness with no safe-five would necessarily have all sixteen fifteen-label deletions extremal (no safe-five), so this is a useful diagnostic, not a sufficient condition for H16=12.

The independent exam uses exact integer coordinates, no numerical approximation:
* A determinant-based sphere catalogue enumerates each affinely independent four-site circumcenter contact and all its possible strict contact-subset choices, collecting exact 2-,3-,4-trace masks. Its power evaluation is a direct 4×4 lifted difference determinant (rather than the earlier Cramer center implementation). For every individual label deletion it recomputes the smaller stock's exact triples.
* Independently enumerate every five-label affine circuit; check the cofactor relation exactly, choose its forbidden direction by the signed squared-norm sum, classify all 2-,3-,4-traces by the blocker condition, and compute missing-triple unlocker masks as intersections. Require exact agreement with both the full sphere catalogue and all the direct deletion catalogues, as well as the four-trace unlocker equivalence.
* The four small GP sharp controls have p=3,1,2,0 and respectively 2,3,3,2 unlockers. Explicit coords are in the input. The twelve existing h6 residual actual stocks are also checked, plus one known fifteen-label extremal reference. All twelve sixteen-label stocks have positive safe-five counts on every one of their sixteen deletions: even the strongest prior 109-safe-five h6 stock has at least 41 safe fives on each deletion. The fifteen-label reference has no safe-five in itself or any restriction, sanity-checking the diagnostic. These are negative controls, not new extremal examples at sixteen labels.

Totals: 17 actual stocks, 55,488 five-circuits, 32,204 full trace comparisons, 93,240 direct deletion triple comparisons per replay, 64,333 exact four-trace unlocker comparisons, and 3,311,370 direct circumsphere power signs in the deletion replay. All matched. The audit asserts the new 3D p-dependent bound on every missing triple. A list of actual blocker masks and exact unlocker masks is retained for the four small sharp controls.

Replay: node deletion-audit.js input.json; node circuit-audit.js input.json. Each produces its own result JSON. Coordinates are exact strings or safe-sized integers converted to BigInt.
