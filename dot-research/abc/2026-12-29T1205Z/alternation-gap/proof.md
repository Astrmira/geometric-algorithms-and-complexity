# C5 — Sharp geometric gap for alternating-triangle conflicts, and no universal complete-order reduction

## 1. Universal gap

For an ordered stock p_1,…,p_n of distinct points, n≥6, call an ordered six-set bad if its alternating triangles (positions 1,3,5 versus 2,4,6) have disjoint convex hulls. This is exactly the absence of the alternating conflict used in the quartic-safe-five abstraction, since finite disjoint compact convex hulls admit a strict affine separator.

**Theorem.** The number of bad six-sets is either zero or at least n−5. The latter bound is sharp for every n≥6 already in real R^3 with no four coplanar. In particular no ordered physical sixteen-point stock has just 1,...,10 missing alternating conflicts. The abstract single-clause deletion witness from the quartic-critical packet cannot itself be a complete physical alternating-intersection inventory.

Proof. If any bad six-set exists, choose a strict affine separator of its two triangles. Move its constant by a sufficiently small generic amount so no other site lies on the plane, preserving the six strict signs. Read the +/− signs in the given physical order. There must be r≥6 maximal consecutive same-sign runs; let their lengths be ℓ_1,…,ℓ_r. Every selection of one label from each of six consecutive runs gives a bad six-set, strictly separated by this same plane. The first six runs give ∏_{i=1}^6 ℓ_i ≥ sum_{i=1}^6 ℓ_i−5 distinct selections (use (1+a)(1+b)≥1+a+b repeatedly for nonnegative integers). For every later run j≥7, the six-run window ending at j gives at least ℓ_j new selections by fixing one label in each earlier five runs and varying the label in run j. These selections did not occur in any earlier window, because they use a label of the new run. Adding gives at least sum_i ℓ_i−5=n−5. This lower bound holds for actual affine separation in every dimension; it is not a count of arbitrary independent binary clause failures.

## 2. Sharp explicit generic spatial construction for all n

Take the ordered positive integer parameters t=1,…,n and sites
```
p_t=(t,t²,t⁴)  if t≠2,
p_2=(2+5/28,4,16).
```
There is exactly one sign flip in the spatial four-point oriented volumes relative to the unperturbed quartic: the quadruple Q={2,3,4,5}. All other increasing-order four-volumes are strictly positive and the Q volume is negative.

Here is an analytic proof valid for every n. Before moving p_2, the determinant on sorted four rows (1,t,t²,t⁴) is their positive Vandermonde determinant times the sum of the four parameters. This follows by reducing t⁴ modulo the monic polynomial with those four roots; its degree-three coefficient is their sum. Only a quadruple containing t=2 changes under the x-displacement η>0. The cofactor of its x entry is the determinant on the other three rows (1,t²,t⁴), which is their positive Vandermonde in t², with sign given by the parity of row plus column. When t=1 is present, t=2 is the second row and the cofactor is positive, so no flip. Otherwise the quadruple is {2,a,b,c}, 3≤a<b<c integer, with t=2 the first row and negative cofactor. Cancellation of the Vandermonde factors gives the unique positive flip displacement
```
R(a,b,c) =
 (a+b+c+2)(a−2)(b−2)(c−2) / ((a+b)(a+c)(b+c)).
```
This is strictly increasing in each argument for a,b,c>2: fixing b,c, its variable factor is
```
(a−2)(a+b+c+2)/((a+b)(a+c))
   = 1−(b+2)(c+2)/((a+b)(a+c)),
```
strictly increasing in a, and symmetry gives the other cases. Thus the unique minimum root over the ordered integer triples is R(3,4,5)=1/6; every other root is at least R(3,4,6)=4/21. The chosen displacement η=5/28 lies strictly between these. This proves the claimed sole sign flip, with no zero four-volume.

In generic R^3, two alternating triples of a six-set intersect iff some five of their labels give an affine circuit with signs compatible with the alternating partition. Indeed any intersection yields a bounded nonempty polytope of two barycentric triples (five equality constraints: two sums and three coordinates); take a basic feasible solution on at most five positive labels. No four are affinely dependent, so precisely five occur. Conversely such a circuit gives a convex intersection. On any increasing five-set the unique dependence has signed-minor weights (-1)^j times the determinant with its j-th label omitted.

Before the sole Q sign flip all five-circuit coefficients alternate in increasing order. Therefore each six-set has exactly two compatible five-circuits, namely omit the first or omit the last label; omitting an interior label loses alternation. A single four-volume flip changes exactly the weight at the additional fifth label of each five-set that includes Q, with all other weights unchanged.

Classify a six-set after the flip:
* If it does not contain all of Q, all its relevant four-volumes are unchanged, so the triangles still intersect.
* If it contains Q and both additional parameters are ≥6, omitting its first label, t=2, leaves a compatible circuit not involving Q. Thus these triangles also intersect.
* The remaining six-sets have the form {1,2,3,4,5,k} for k≥6. Both formerly compatible endpoint-deletion circuits contain Q and lose compatibility because their one remaining exterior coefficient flips. Every other deletion removes a member of Q, and is still incompatible. Hence the triangles' convex hulls are disjoint.

Exactly n−5 bad six-sets occur, as claimed. There is also one explicit common separating plane for all of them:
```
g(x,y,z)=4537−3136 x+596 y−6 z.
```
Its first five values on the moved stock are 1991,−7,7,−7,7. At t=6 it is −599, and thereafter g(p_t)=4537−3136t+596t²−6t⁴ is strictly decreasing: derivative −3136+1192t−24t³ is negative at 6 and its derivative 1192−72t² is negative for all t≥6. The entire strict sign sequence is therefore +−+−+−−… . All listed bad alternating pairs are strictly separated by this one plane. The circuit argument proves no other bad pair occurs.

## 3. A true sixteen-site method obstruction in every possible order

A stronger limitation of the *complete* alternating-order reduction is that some physical sixteen-site stocks have no ordering at all for which every alternating conflict is present. This is true even on the unit sphere (and does not contradict the separate spherical safe-five theorem).

We give an explicit rational spherical stock in sphere16.json: for each listed integer pair (U,V), put D=100000 and
```
p=(2UD, 2VD, D²−U²−V²)/(D²+U²+V²).
```
Every point is a unit vector exactly, and all 120 pairwise dot products are strictly less than 2/3; integer checks are provided. The largest dot product is attained by zero-based labels 8 and 15, with exact numerator 294626154178915433728 and denominator 443685134418915433728, about 0.66404333.

For rigor, cos(4π/15)>2/3 follows from π<22/7, hence 4π/15<88/105<1, and the alternating Taylor lower bound
```
cos(88/105) ≥ 1−(88/105)²/2+(88/105)^4/24−(88/105)^6/720
            = 645375686795216/964868861250000 > 2/3.
```
The last comparison has positive integer cross-multiplication difference 6389337885648. Thus all pairwise angular distances in the rational stock exceed 4π/15.

Choose any ordering of the sixteen unit vectors and a uniformly random plane through the origin (uniform unit normal). For two fixed directions at angle θ, probability the plane gives opposite signs is θ/π, since the projected normal direction in their span is uniform and the differing-sign sectors have total angular measure 2θ. The fifteen consecutive pairs in *any* ordering each have angle >4π/15. By linearity of expectation the number of consecutive sign changes has expectation >4, without any independence assumption. There exists a normal with at least five changes. Almost surely no dot product with a site vanishes, so the chosen strict sign sequence has at least six runs and gives an alternating strict separator; Section 1 even guarantees at least eleven missing conflicts. Therefore no order of this stock satisfies the full quartic-style alternating conflict condition. The result is a method obstruction only; the 835-conflict sparse certificate is deliberately not ruled out by it.

More generally the same expectation proof rules out a complete good order on any spherical stock for which every Hamiltonian path's total angular length exceeds 4π. A minimum-spanning-tree angular length above 4π is a checkable sufficient condition. This is independent of ball-trace inventories.

## 4. Independent exact controls

audit.js reconstructs the moved stock at n=6,8,12,16,20,24, with all coordinates multiplied by 28. It uses independent integer four-column determinants to check every orientation, every six-set's six possible five-circuit sign tests, and the explicit plane signs. Totals: 17,871 four-volume determinants, 182,317 six-sets, 364,522 compatible circuit incidences, and exactly 56 bad six-sets over the six sizes, equal to sum(n−5). For the spherical stock it checks all 16 norms, 120 strict rational pair-dot inequalities and the exact Taylor margin.

The sharp n=16 stock is additionally audited by full actual Euclidean four-contact sphere enumeration, with explicit strict affine perturbations and positive radius squared. This independent geometry-audit.js computes and checks every exact pair/triple, every alternating intersection's affine equations or strict separating hyperplane, and every safe five. The stock has 7,997 alternating six-sets intersecting, 11 strictly separated; 31,988 affine-coordinate equations and 66 strict separator evaluations, 118 exact pairs, 197 exact triples, 707 safe five-sets, 29,120 raw sphere power comparisons and 5,712 strict signs. The exact geometry-input.json and geometry-results.json preserve the actual rational coordinates and inventories.

**Scope:** sharp general geometric gap and a counterexample to a universal *complete-order* sufficient condition, not unrestricted H(16,3). The user monograph's primary question remains H(16,3) in {11,12}; the two explicit stocks are not twelve-hit witnesses.
