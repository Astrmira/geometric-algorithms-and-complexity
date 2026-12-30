# The published hard Delaunay tetrahedra can have a strictly convex planar projection

## Result

For all sufficiently large n there are n integer sites in general position in \(\mathbb R^3\), with \(O(\log n)\) bits per coordinate, which project under the fixed first-two-coordinate projection to **distinct vertices of a strictly exposed lower convex chain**, and for which the independence number of the true Delaunay tetrahedra obeys
\[
 \alpha\ \le\ (1+o(1))n\sqrt{\frac{\ln\ln n}{2\ln n}}.
\]
In particular every original three-dimensional site is extreme in its convex hull, not merely its paraboloid or spherical lift. This is an added restriction on the existing hard construction in [13-facets.tex](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/paper/geometric-transversals/chapters/13-facets.tex) (the theorem labeled thm:tetra). We use its already proved designated Delaunay tetrahedra, numerical scale estimates and independence count as the source theorem, not claim an independent proof of that prior asymptotic. The new ingredient is one uniform strict planar supporting line per site, including after size interpolation, with its own exact bit margin. No polynomial improvement in the unrestricted C6 exponent is claimed.

## 1. Strict projection supports for every base-tree site

Use the notation of 13-facets.tex. The source tree produces leaves indexed by i, with rational scalar x_i, vectors \(Y_i=(Y_{i,1},Y_{i,2})\) and \(V_i=(V_{i,1},V_{i,2})\). For any distinct leaves i,j define
\[
 C_{ij}=\frac{Y_j-Y_i-(x_j-x_i)V_i}{(x_j-x_i)^2}.
\]
The source expansion at their first divergence level T, with digits u,v in [1,2], gives
\[
 TC_{ij,1}=\frac{2(2u+v)}3+O(M^{-150})>0
\]
for all sufficiently large source M. Therefore every leaf center \((x_i,Y_{i,1})\) is strictly exposed from below by its tangent line of slope \(V_{i,1}\); every other center is strictly above that line.

The actual source points are
\[
 X_{ib}=x_i+\lambda b,\quad
 Z_{ib}=Y_i+\lambda bV_i+\lambda^2B_b,\quad
 P_{ib}=(X_{ib},\lambda^2 Z_{ib,1},\lambda^2 Z_{ib,2}),
\]
where b=1,...,k and
\[
 Q_b=M^{12(k-b)},\qquad B_b=(16k^2/Q_b,1/Q_b^2).
\]
The sequence \(B_{b,1}\) is strictly discretely convex in b, since successive ratios are \(M^{12}>1\). For each b choose a rational slope \(s_b\) strictly between its previous and following secant slope, with an arbitrary strict choice beyond the single secant at the two extreme indices (e.g. subtract/add one to the first/last secant). Consequently
\[
 B_{b',1}-B_{b,1}-s_b(b'-b)>0\quad(b'\ne b).
\]
This is the ordinary lower convex chain support inequality for the strictly increasing secants.

In the projection \(\pi(P)=(X,\lambda^2 Z_1)\), assign to \(P_{ib}\) the supporting-line slope
\[
 m_{ib}=\lambda^2(V_{i,1}+\lambda s_b).
\]
If b'≠b is in the same leaf i, compare projected height to this line through \(P_{ib}\). The residual is exactly
\[
 \lambda^4[B_{b',1}-B_{b,1}-s_b(b'-b)]>0.
\]
If another site \(P_{jb'}\) has j≠i, divide the residual by \(\lambda^2\) and let \(\lambda\downarrow0\). Its limit is
\[
 Y_{j,1}-Y_{i,1}-V_{i,1}(x_j-x_i)
\]
namely \((x_j-x_i)^2 C_{ij,1}>0\). Hence all other sites are strictly above the projected support for one sufficiently small common positive rational lambda. All the normals \((m_{ib},-1)\) tend to the common downward direction as lambda tends to zero.

These projection supports coexist with the old designated circumspheres: both are finite sets of strict inequalities holding for sufficiently small lambda; the sphere inequalities are exactly those already proved for the source tree. No condition on the original circumspheres is replaced by a projection criterion.

## 2. Quantitative coordinate choice

The source establishes one common polynomial denominator and polynomial numerators for all x_i,Y_i,V_i,B_b in terms of the base stock size \(N_k\). The chosen s_b inherit that bound, since they are differences, halves, and shifts of these rational coordinates. Each residual in Section 1 is a polynomial of bounded degree in lambda with rational coefficients of polynomial height. Its first nonzero coefficient has the appropriate positive sign by the exact limit argument (same-leaf residual exact, different-leaf after division).

Use the source's polynomial-sign argument simultaneously for the old sphere inequalities and these new residuals. After clearing denominators each polynomial has bounded degree and integer coefficients with magnitude \(N_k^{O(1)}\); its leading nonzero coefficient has absolute value at least one. Fix a sufficiently large absolute integer C and take \(\lambda=n^{-C}\), where n≥N_k is the desired final sample size. Then all nonzero signs hold; all resulting strict residuals and determinant magnitudes are \(n^{-O(1)}\), and coordinate magnitudes and individual rational denominators \(n^{O(1)}\). Taking C still larger if necessary also ensures \(\max |m_{ib}|\le n^{-2}\). The source's Cramer's rule bounds on the designated circumsphere center coordinates and radii remain \(n^{O(1)}\) with this smaller lambda: each determinant involves a fixed number of coordinates, now with polynomial rational heights. Thus the base stock can be made arbitrarily directionally narrow at polynomial coordinate precision.

## 3. Arbitrary n without losing the convex-chain property

The source uses \(q=\lceil n/N_k\rceil\) separated copies for the interpolation in size. Merely translating along a straight axis need not preserve every site's projected extremality. Instead use a narrow arc of a large circle in the projection plane.

For j=1,...,q, put
\[
 s_j=j/(10q),\qquad
 U_j=\left(\frac{2s_j}{1+s_j^2},-\frac{1-s_j^2}{1+s_j^2}\right).
\]
These are rational unit vectors on a strictly downward-facing arc; their pairwise chord distances are at least c/q for one absolute c>0. For example the half-angle parametrization gives the exact identity
\(\|U_j-U_l\|=2|s_j-s_l|/\sqrt{(1+s_j^2)(1+s_l^2)}\), so one can take \(c=1/6\). Let \(R_j\) be the rational planar rotation mapping (0,-1) to U_j; extend it to a rotation of \(\mathbb R^3\) leaving the third coordinate fixed. Put the jth copy at
\[
 P_{ib}^{(j)}=D_0(U_j,0)+R_j P_{ib}
\]
for positive integer \(D_0\) chosen below. This is a rigid motion of the whole base stock, so its internal empty-sphere signs and designated tetrahedra remain exactly intact.

For a site in copy j its projected outward normal becomes \(n_j=R_j(m_{ib},-1)\) (using the planar rotation). Its y-component is strictly negative because rotations stay in this small arc and m_ib is tiny. Against another copy l, the macro contribution to the support difference is
\[
 n_j\cdot D_0(U_j-U_l)
 =D_0[1-U_j\cdot U_l+
 m_{ib}(R_je_x)\cdot(U_j-U_l)].
\]
The first term is \(\|U_j-U_l\|^2/2\); the second in absolute value is at most \(|m_{ib}|\|U_j-U_l\|\). For sufficiently large n, \(|m_{ib}|\le n^{-2}\le c/(4q)\), hence the total is at least \(D_0\|U_j-U_l\|^2/4\ge D_0 c^2/(4q^2)\). The two local site terms are bounded in absolute value by \(4D\), where D bounds all base site Euclidean norms (normal norms are at most two). Choose \(D_0>20D q^2/c^2\). Then every other-copy projected site is strictly below this support score with outward downward normal. Within its own copy the original strict lower-line support persists by rotation. All projected vertices of the union are therefore uniquely exposed from below.

Also choose \(D_0 c/q> 2D+2R+1\) where R is a bound on all base designated sphere radii. Any such sphere, being incident to one own-copy site, lies within distance D+2R of that macro center, whereas all other-copy sites are at distance at least \(D_0 c/q-D\). Thus every old designated sphere is strictly empty across copies as well. The required \(D_0\) is polynomial in n by Section 2 and q≤n. All individual rational numerators and denominators remain polynomial in n because the planar rotations use half-angle parameters with polynomial height.

Retain exactly n sites. Deletion preserves every original designated tetrahedron whose four contacts survive, and preserves every projected strict support for a surviving site. The source independence-number proof bounds an independent set in each retained partial copy by the original complete-copy bound: any independent subset of surviving vertices still avoids all designated facets of the full copy, since every designated facet contained in the subset survives. Choose k as the source does (\(kN_k\le n<(k+1)N_{k+1}\)); then \(qN_k/n\le1+1/k\), and the source bound gives the asserted asymptotic unchanged.

## 4. Common integer grid and general position

The rational coordinates of the rigidly transformed copies need not share one polynomial denominator (their varying rotation denominators could produce a large common multiple); this causes no difficulty. Every needed inequality involves a constant number of rational coordinates or a single explicit projected support normal. Each individual rational numerator/denominator has polynomial height, so each nonzero determinant or gap has absolute magnitude \(n^{-O(1)}\). The source sphere determinant comparisons and the new projected linear support differences all have polynomial bounds on derivatives on the coordinate box. Thus moving each retained site by at most \(n^{-C'}\) for a large absolute C' preserves all designated actual sphere signs simultaneously and leaves every explicit planar supporting normal strictly exposing its own projected point. In particular no two projected points coincide.

Use precisely the source's rational grid genericity argument within these neighborhoods: choose sites one by one on a common grid of polynomial denominator avoiding earlier points, lines through pairs, planes through triples, and spheres through quadruples. Each forbidden fixed-degree set occupies only \(O(\ell^2)\) points of an \(\ell^3\) local grid; at most \(O(n^4)\) such sets require \(\ell\) polynomial. A common dilation by this one grid denominator gives integer general-position sites with \(O(\log n)\) bits per coordinate. Euclidean spheres, strict supports, and planar convexity survive the common dilation. The original source then transfers these Delaunay facets to true facets of an inscribed four-polytope via stereographic lift if desired.

## 5. Independent literal finite control

The accompanying check.py reconstructs the actual source tree recurrence with k=3 (three micro labels), branch factors 2 and 3, and a comfortably large finite M=32. It uses exact rational data throughout including the sphere-contact coordinates, and independently verifies all macro tangent gaps, all selected four-contact spheres via integer lifted cofactors (last coefficient positive) and actual outsider power inequalities, and every explicit projected strict supporting normal versus every actual site. A separate control rotates three copies into the lower-circle arc, checks their actual global supports and strict empty circumspheres against every other copy, and then deletes seven sites and rechecks all surviving certificates. The source asymptotic and general position arguments are analytic and are not inferred from these small stocks.
