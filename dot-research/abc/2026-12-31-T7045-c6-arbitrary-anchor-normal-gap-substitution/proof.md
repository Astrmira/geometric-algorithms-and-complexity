# C6: arbitrary convex anchor normals and universal normal-polygon gap substitution

## 1. The physical scalar tangent architecture

A finite macro stock is a collection of triples (X_i,Y_i,V_i), with distinct real X_i and transverse vectors Y_i,V_i in R². Define
\[
 C_{ij}=\frac{Y_j-Y_i-(X_j-X_i)V_i}{(X_j-X_i)^2}.
\]
Call it admissible if for every distinct i,j the vectors C_ij,C_ji are linearly independent, and their unique common normalization w_ij satisfies
\[
 w_{ij}\cdot C_{ij}=w_{ij}\cdot C_{ji}=1,\qquad
 w_{ij}\cdot C_{il}<1,\quad w_{ij}\cdot C_{jl}<1
 \quad(l\ne i,j).
\tag{1}
\]
The scalar empty power
\[
 F_{ij}(X,Y)=X^2-w_{ij}\cdot Y-\ell_{ij}X-c_{ij}
\]
has both pair values zero, tangent derivative zero along (1,V_i),(1,V_j), and strict positive values at every other macro. This follows by setting \(\ell_{ij}=2X_i-w_{ij}\cdot V_i\), \(c_{ij}=X_i^2-w_{ij}\cdot Y_i-\ell_{ij}X_i\), and computing the value from either endpoint as \((X_l-X_i)^2(1-w_{ij}\cdot C_{il})\). The two value and two tangent equations determining this power are nonsingular because subtracting the two identities reduces them to the independent equations in (1).

Although this scalar power is an auxiliary limit, for each fixed admissible finite macro stock replacing X² by X²+η||Y||² for small η>0 preserves nonsingularity and all outsider strict signs by continuous dependence of the finite linear systems. It is then an actual Euclidean sphere power after transverse scaling by sqrt(η), with positive radius because two distinct ordinary points lie on its zero sphere.

The fine local pair transfer is likewise physical: for arbitrary fixed finite local axial labels b and transverse coefficients B_ib, form actual ordinary points
\[
 P_{ib}=(X_i+\lambda b,\ \lambda^2(Y_i+\lambda b V_i+\lambda^2B_{ib})).
\tag{2}
\]
Any strict lower pair of b²−w_ij·B_ib on i's bank, combined with any strict lower pair at j, gives a true strict empty tetrahedron for sufficiently small common λ>0. Subtract the two value equations at each endpoint macro and divide by λ times the distinct axial-coordinate difference. The four sphere equations then converge to the nonsingular macro pair system. At third macros the limiting powers are strict. At repeated endpoint macros subtract interpolation in b through the two actual contact labels and divide by λ²; the residual converges to the strict local pair residual, and the transverse norm contribution after division is O(λ²) for fixed data. Thus all genuine outsider powers are positive. Affine independence follows from the same nonsingular contact system, and the radius is positive. Stereographic projection produces true inscribed tetrahedral facets, after a sufficiently small generic perturbation if any unrequested degeneracies remain.

This packet expands the class of admissible macros; it does not claim a polynomial independence saving.

## 2. Arbitrary convex normal samples at one macro

Let W={w_1,...,w_m} be an arbitrary finite set of nonzero points in R² each of which is a strict exposed vertex of conv({0}∪W). For every j choose two linearly independent transverse vectors C_j,E_j such that
\[
 w_j\cdot C_j=w_j\cdot E_j=1,\qquad
 w_l\cdot C_j<1,\quad w_l\cdot E_j<1\quad(l\ne j).
\tag{3}
\]
These choices exist: each strict exposing functional has positive value at w_j since 0 is a different point, so normalize that value to one. The other inequalities are open on the affine line w_j·u=1; two different vectors on this line are linearly independent. Rational samples admit rational choices.

Take an anchor with X_0=0,Y_0=V_0=0. Label the other macros in any desired insertion order and put
\[
 X_j=R^j,\quad Y_j=X_j^2 C_j,\quad V_j=X_j D_j,
 \qquad D_j=C_j+E_j.
\tag{4}
\]
Then C_0j=C_j and C_j0=E_j exactly. Consequently w_0j=w_j for every R>1. The actual anchor pair power at l differs from the anchor value by X_l²(1−w_j·C_l), strictly positive for all l≠0,j.

For i<j both nonzero, put r=X_i/X_j. The exact directed coordinates are
\[
 C_{ij}=\frac{C_j-rD_i+r^2 E_i}{(1-r)^2},\qquad
 C_{ji}=\frac{E_j-rD_j+r^2 C_i}{(1-r)^2}.
\tag{5}
\]
As R→∞, these tend respectively to C_j,E_j; thus the system stays independent and w_ij→w_j. Its exact power is
\[
 F_{ij}(l)=X_l^2(1-w_{ij}\cdot C_l)
       -X_iX_l(2-w_{ij}\cdot D_i)
       +X_i^2(1-w_{ij}\cdot E_i)
\tag{6}
\]
for positive l, while at anchor l=0 only the last term occurs. If l<i, divide by X_i²: the limit is 1−w_j·E_i>0. If l>i,l≠j, divide by X_l²: the limit is 1−w_j·C_l>0. The anchor case is the same positive limit after X_i² division. These strict limits prove (1) simultaneously for a sufficiently large finite R. Using (6) from the other endpoint is equivalent; the value at l is the same actual power. All statements apply to arbitrary fixed finite W, not a uniform R independent of W or its support margins.

Thus one anchor has **any prescribed convex normal sample set**, independently of the arbitrary macro insertion order, inside one complete genuine scalar tangent stock; the true metric version and local tetrahedral facets follow from §1. In particular W may surround 0; the earlier strict-recession hypothesis is not necessary for the existence of dense macro bitangencies. Other pairs' normals converge to the later partner sample, which should not be confused with prescribing all rows' samples independently.

## 3. Arbitrary gap insertion without an exterior recession cone

Start with any fixed admissible stock with m≥4 (so there are at least three external normal constraints per vertex). For each macro i, let P_i=conv{C_ij:j≠i}. Each is a genuine exposed vertex by (1), and with at least three points the hull is two-dimensional (a collinear set with ≥3 vertices cannot have every point strictly exposed). Its dual support region is K_i={w:w·C_ij≤1 for all j≠i}, and w_ij is in the relative interior of its j-th side. K_i may be bounded or unbounded and 0 may be inside P_i; no recession assumption is made.

For each i to be replaced, choose any consecutive pair C_ia,C_ib of the cyclic vertices of P_i for which the edge has a supporting linear functional with strictly positive maximum. Equivalently its edge is visible as a finite vertex of K_i. Every edge satisfies this positive maximum condition when 0 is strictly inside P_i; more generally an edge whose supporting line separates P_i strictly from 0 on the opposite side has positive maximum too, but a negative or zero maximum edge is not asserted. There is always an admissible positive edge: choose a maximum-norm vertex C. Its own vector C is in its normal cone by Cauchy–Schwarz, so it is a nonnegative linear combination of its two adjacent outward edge normals. Since C·C>0, at least one of those normals has positive value at C. The theorem permits any positive gap, not negative-support gaps.

Choose a supporting normal n with n·C_ia=n·C_ib=S>0 and all other external C strictly lower. Take C0 just outside the chosen edge, for instance midpoint plus a small positive multiple of n, avoiding finitely many collinearity lines with pairs of old points. At the edge midpoint every w_ij has strict value <1: even w_ia is strict on C_ib and conversely, and all other w are strict on both. Thus a sufficiently small displacement preserves
\[
 w_{ij}\cdot C_0<1\quad(j\ne i),\quad n\cdot C_0>S.
\]
The extended polygon conv(P_i∪{C0}) retains all old vertices by their original strict exposing w's, and C0 is a new exposed vertex inserted exactly between C_ia,C_ib. The latter follows also from stability of nonincident edge orientations at a relative interior point of the old edge, and the strict displacement across it. Set w0=n/(n·C0). Then w0·C0=1 and w0 lies strictly in int K_i. This is a finite pocket of internal macro support parameters, not an unbounded recession ray.

Now take any finite admissible local stock (x_r,y_r,v_r) whose pair normals all lie in an open halfplane through 0; the standard paired-lex stock satisfies this (or use §2 with W in a narrow open halfplane and R large). Its normalized directed coefficients and pair normals are denoted C^loc_rs,w^loc_rs. Choose an invertible linear M_0 that maps every one of its finitely many pair normals into an arbitrarily narrow cone about the ray through w0. To see this explicitly, choose a linear functional L positive on all these normals, a second independent linear functional Q, and a vector u independent of w0. Use M_0 v = L(v)w0+δ Q(v)u for sufficiently small nonzero δ. Thus C0·M_0 w^loc_rs>0. Put M=T M_0, A=M^{-T}. Define the transformed local data
\[
 \widetilde y_r=x_r^2 C_0+A y_r,\qquad
 \widetilde v_r=2x_r C_0+A v_r.
\]
Then the exact local quantities are
\[
 \widetilde C_{rs}=C_0+A C^\mathrm{loc}_{rs},\qquad
 \widetilde w_{rs}=
 \frac{M w^\mathrm{loc}_{rs}}{1+C_0\cdot M w^\mathrm{loc}_{rs}} .
\tag{7}
\]
Indeed
\[
 1-\widetilde w_{rs}\cdot\widetilde C_{rt}
 =\frac{1-w^\mathrm{loc}_{rs}\cdot C^\mathrm{loc}_{rt}}{1+C_0\cdot M w^\mathrm{loc}_{rs}},
\]
and the denominator is positive. The two directed C's are distinct because A is invertible and their old values distinct; since both dot with the same w-tilde is one, they cannot be linearly dependent unless equal. So the local bank stays admissible. First choose the cone narrow enough that its normalization to C0·w=1 is close to w0; then as T increases, all \(\widetilde w\) approach those normalized vectors and all \(\widetilde C\to C0\). Consequently for one finite T, all local internal supports are in int K_i, and
\[
          w_{ij}\cdot\widetilde C_{rs}<1
        \quad\text{for every external j and local r≠s}.      \tag{8}
\]
These are two strict finite margin conditions; they do not require the direction of any local w to be a recession direction of K_i.

## 4. Simultaneous real macro substitution and order

Replace the selected parents by their transformed local banks, using one sufficiently small common ε>0:
\[
 X_{ir}=X_i+\epsilon x_r,\quad
 Y_{ir}=Y_i+\epsilon x_r V_i+\epsilon^2\widetilde y_r,\quad
 V_{ir}=V_i+\epsilon\widetilde v_r.                         \tag{9}
\]
Unreplaced parents simply remain the old macro (equivalently one-child bank x=y=v=0). Distinct axial coordinates persist at small ε. Pairs within a parent have directed C and w exactly (7); all external directed C values tend to the old C_ij, so local w in int K_i is strictly safe at every outsider. Pairs in different parents have both directed C's converging to their independent old values, hence their w tends to the old w_ij. Outsiders in a third parent retain strict margins from (1). Outsiders in the same parent as either endpoint have directed C equal to a transformed local directed C, and (8) gives strict value at the limiting w_ij. Hence the new complete macro stock is admissible.

The local internal C points all lie as close to C0 as prescribed. The external directed C points of each partner parent j converge to C_ij. In the link C-polygon of source (i,r), each such cluster of external points is contiguous and the local own cluster is contiguous, inserted at the chosen gap between a,b. Indeed the extended convex base polygon {C_ij}∪{C0} has all vertices strictly exposed with no collinear triples; for all new clusters one can choose disjoint small neighborhoods separated from the other clusters by the corresponding strict exposing affine halfplanes. All actual new link points are vertices by admissibility. Their intersections with these separating open halfplanes are contiguous blocks in the convex cyclic order, and representative triples preserve the extended polygon order. This proves the order statement including arbitrary independent choices of positive insertion gaps at different parents. For unselected parents' link orders, replaced external parent points form one contiguous block by the same strict exposure, and all other external representatives preserve the old order. No formula for an absolute cyclic cut or the precise order of the individual children within an external block is needed here.

In particular one may start with a parent having 0 strictly interior to P_i (possible already at the anchor of §2 by choosing W around a circle and C_j correspondingly around 0). It has every gap eligible, even though K_i has no nonzero strict recession vector. Once arbitrary gap insertion is available, a different row's ancestral-subtree block can be split by inserting the source's own local block between two consecutive points of that external block. This is a real possibility verified by the literal small replay. Thus the previous model where every ancestral subtree must remain contiguous in every link order is not forced by the actual tangent conditions. To guarantee the split one chooses the external gap to have positive supporting maximum and at least two external child points, and retains other external groups elsewhere around the cycle. This packet does not claim all gaps are eligible after arbitrary substitutions, or that every permutation system of local links is independently realizable. Nor does a split of a fixed finite number of intervals by itself provide a polynomial independent-set saving.

## 5. Exact physical controls

The companion Python replay uses rational W samples on arbitrary convex arcs or rational circle, exposing C_j,E_j selected by exact checks, and the rational macro stock (4). It checks every exact scalar pair power, actual metric pair power after a common positive transverse scale, all anchor parameters and all outsider signs. The gap substitution is executed by exact rational transforms (7), checking all selected local w inside their original K_i and all external w strictly below the local C values, then recomputing all actual new macro normal polygons and their block orders. A second stage selects an actual positive gap inside an external ancestor block and independently checks the split of that ancestor label set. Finally a finite macro stock is refined by (2), and actual tetrahedral supporting powers are recomputed from homogeneous integer cofactor determinants; the full actual facet catalogue is verified by ridge pivots and the two-plus-two inventory is compared to the exact local pair predictions.

The analytic statements use arbitrary finite real inputs with the stated strict support conditions. Exact rational data are used for reproducibility, not an additional mathematical hypothesis. No unrestricted C6 closure or new alpha exponent is claimed.