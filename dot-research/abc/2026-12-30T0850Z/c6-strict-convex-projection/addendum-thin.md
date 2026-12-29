# Strongest projection strengthening: almost every planar projection, with any fixed inverse-polynomial exceptional width

This supersedes the projection-family scope (not the detailed controls) of proof.md and addendum-octant.md. The original C6 logarithmic-rate high-transversal construction remains unchanged in asymptotic strength. Surprisingly, it can be realized in an arbitrarily thin rational neighborhood of a strictly convex planar point set even relative to every strict planar support margin. As a consequence almost every two-dimensional orthogonal projection can retain every vertex in convex position.

## 1. Statement

Fix any real D>0. For every sufficiently large n there are integer general-position three-dimensional sites, and rational vertices of an inscribed simplicial four-polytope, each coordinate having O_D(log n) bits, with the original prescribed Delaunay tetrahedral/facet independence bound
\[
\alpha\le(1+o(1))n\sqrt{\ln\ln n/(2\ln n)}.
\]
There is a fixed coordinate plane \(E=\operatorname{span}(e_1,e_2)\) such that, for **every** two-dimensional subspace L with
\[
\sigma_{\min}(\pi_L|_E)\ge n^{-D},
\]
the orthogonal projection to L retains all n sites/vertices as strictly exposed points in convex position. Here \(\pi_L\) is the actual Euclidean orthogonal projection and the singular value is calculated between Euclidean two-dimensional planes. No dependence of the chosen site set on L is allowed.

In dimension 3 the exceptional set of Haar-random planes has probability at most \(n^{-D}\); in dimension 4 it has probability at most \(2n^{-D}\). In particular for any fixed finite list of planes satisfying invertibility of their restrictions to E, all the listed projections retain every vertex for sufficiently large n. Given an arbitrary finite list of planes, one common generic rigid reorientation of the construction can make all their restrictions invertible. The quantitative bit claim stated above uses coordinate plane E; the latter qualitative reorientation statement does not claim rational coordinates for irrational prescribed orientations.

These are not independence-rate improvements or statements that a fixed low-degree planar support curve itself supports the C6 construction. They rule out explanations which use the existence of many convex planar projections as the sole simplifying structural condition.

## 2. Independent transverse compression does not destroy source Delaunay contacts

In Theorem thm:tetra of main's paper/geometric-transversals/chapters/13-facets.tex, keep every tree parameter, center, tangent, and local x/Y offsets unchanged. Replace only its physical three-dimensional sites by
\[
 P_{ib}=(X_{ib},\lambda^2 Z_{ib,1},\lambda^K Z_{ib,2}),\qquad K\ge5
\]
with K a fixed integer to be chosen. The four-contact sphere equation in the unscaled variables is now
\[
 X^2+\lambda^4 Z_1^2+\lambda^{2K} Z_2^2-[w_\lambda,Z]-\ell_\lambda X-c_\lambda=0.
\]
This is an ordinary Euclidean sphere power at the actual compressed points, with the second and third linear coefficients rescaled by \(\lambda^{-2},\lambda^{-K}\), respectively. The leading coefficient of the true squared norm is still one. At lambda=0 its value and divided tangent equations are exactly those of the source proof. The limiting four-by-four system remains invertible. After interpolating and dividing by lambda² on either endpoint leaf, the squared-norm corrections still vanish: bounded-degree polynomial interpolation residuals of the first term \(\lambda^4 Z_1^2\) are O(lambda²) after division, and those of the second are \(O(\lambda^{2K-2})\), for fixed finite tree data. The original strict positive comparisons at third leaves and at all other local labels are therefore preserved. The four contacts stay affinely independent by the same nonsingular scaled equation system. Their physical sphere radius is positive since they are distinct.

This argument works for each fixed K and all sufficiently small lambda; it is not a claim that arbitrary post hoc anisotropic scaling preserves a given Delaunay triangulation.

For precision, the four-row affine determinant and five-row squared-norm determinant at these new physical coordinates are polynomials in lambda with integer coefficients after clearing the same kind of polynomial denominator in the original tree data. Their degrees are O(K). Their nonzero coefficient magnitudes remain at most \(N_k^{C_0}\) for an absolute C_0 independent of K: the input x,Y,V,B entries and denominators are independent of K, and each determinant has a bounded number of products of a fixed number of summands; changing exponent K only changes which powers receive those bounded products. The number of nonzero summands before collecting like powers is also uniformly bounded. Divide by the lowest nonzero power and use the original strict limiting signs. A single choice \(\lambda=n^{-C}\) for a sufficiently large absolute integer C works for every fixed K>=5 (and in fact is stronger than needed), because the residual sum of higher powers is bounded by a fixed polynomial in n times lambda. The same choice enforces the projection support conditions below. Circumsphere centers/radii may now have n^{O(K)} magnitude, which is harmless for a fixed K.

## 3. Transverse thickness versus actual planar support margin

Use the strict xy supporting slope \(s^*_{ib}=\lambda^2(v_i+\lambda s_b)\) from proof.md. The xy coordinates have not changed. Choose lambda small as above so its magnitude is less than \(1/(44n)\). There is an absolute C_1, independent of K, so the minimum of every nonzero ordered xy support gap is at least
\[
g_0=\lambda^4 n^{-C_1}.
\]
For sites in the same leaf, this is the exact formula \(\lambda^4\) times a positive rational B-component residual of polynomial denominator. At distinct leaves the residual after dividing by lambda² is a polynomial of bounded degree, with positive rational constant term and entries of polynomial height, so taking C sufficiently large (independent of K) makes it at least half that constant term; this gives a stronger bound \(\lambda^2 n^{-C_1}\), and lambda<1. Increase C_1 to absorb fixed numerical factors. All source site third-coordinate magnitudes are at most \(\lambda^K n^{C_1}\).

For arbitrary n perform the true xy-plane rotation, shrinking and shallow-circle copying of proof.md, with common \(\sigma=n^{-C'}\) now small enough relative to the possibly n^{O(K)} sphere radii/centers. Delete unnecessary sites of the last bank. The within-copy rotated planar support normal initially \(R_h(-s^*_{ib},1,0)\) still has positive y-component bounded above and below by absolute constants, so normalizing it to the form (-s_i,1,0) changes positive support gaps by at most constant factors. Its slope is absolutely bounded (say |s_i|<1). All within-copy gaps are at least \(c\sigma g_0\), and all cross-copy gaps exceed \(1/(400n²)\) by section 4 of proof.md after choosing sigma small. Since \(g_0\le n^{-2}\) and sigma<=1, the minimum is at least \(g=c'\sigma\lambda^4 n^{-C_1}\) for a fixed sufficiently small absolute c'>0. The third coordinates are unchanged by the xy rotations and translations, so
\[
\max_i |z_i|\le\sigma\lambda^K n^{C_1},\qquad
\frac{\max_i|z_i|}{g}\le(c')^{-1}\lambda^{K-4}n^{2C_1}.
\]
Given the fixed D, choose fixed K large enough, say any \(C(K-4)>2C_1+D+5\), so that this ratio is below \(n^{-D}/1000\) for all sufficiently large n. The dependence of sigma on K cancels in the ratio; this is why one may choose transverse compression before choosing the inter-copy scale.

Now use common-grid general-position perturbations as in proof.md, preserving all Delaunay and xy support signs. Choose perturbations additionally much less than \(n^{-D}g/1000\); this is still an inverse-polynomial tolerance, with exponent allowed to depend on D. After perturbing, denote the true minimum ordered support gap by m>0. Since the support slope magnitudes remain bounded, choose the perturbation small enough to obtain
\[
\max_i |z_i|\le m n^{-D}/100,\quad |s_i|\le1.
\]
Clearing the polynomial common grid denominator by a positive uniform dilation preserves this ratio (both numerator and m multiply by that dilation), with no change in chosen support slopes. We have the required integer sites in general position and the same original designated Delaunay facets/count. No perturbation changes the prescribed tree labels or the combinatorial independence proof.

## 4. Inscribed actual site bank with both transverse directions negligible

For the final integer sites P_i apply a very small rational uniform scale a=n^{-C''} and inverse stereographic map U_i=Phi(a P_i) as in proof.md. The physical tetrahedral support and simplicial-general-position arguments are unchanged. It is convenient to inspect the uniformly scaled and translated coordinates
\[
W_i=\frac{U_i+e_4}{2a}=
\frac{(x_i,y_i,z_i,a\|P_i\|^2)}{1+a^2\|P_i\|^2}.
\]
A common translation and positive scaling do not affect strict convexity after any orthogonal projection. Put \(p_i'\in E\) equal to the first two coordinates of W_i, and \(e_i\in E^\perp\) its other two coordinates, so W_i=p_i'+e_i. The xy normalization changes every support comparison by O(a² times a polynomial magnitude in n). All margins of the final P_i have inverse-polynomial lower bounds. By taking C'' sufficiently large, each ordered support gap at p'_i is at least \(m/2\), with the same supporting normals \(\nu_i=(-s_i,1)\) of norm<=sqrt 2. The third component of W_i is at most \(|z_i|\) in magnitude, and the fourth is at most \(a\max_j\|P_j\|^2\). Choose the scale also so the latter is at most \(m n^{-D}/100\). Thus
\[
\|e_i\|\le m n^{-D}/50.
\]
All choices have O_D(log n) rational bits and can be made simultaneously by one sufficiently large fixed exponent. There is no need for the spherical tetrahedron normal to remain near a fixed direction.

The original 3D site bank satisfies the same form with p_i' its first two coordinates, e_i its z component, and gaps at least m rather than m/2. The following common argument applies to both banks.

## 5. All well-conditioned projections simultaneously

Let L satisfy the given condition, and set \(A_L=\pi_L|_E:E\to L\), so A_L is invertible and \(\|A_L^{-1}\|\le n^D\). Pull the projected physical points back to E using the one invertible linear transformation \(A_L^{-1}\). Their coordinates become
\[
q_i=A_L^{-1}\pi_L W_i=p_i'+A_L^{-1}\pi_L e_i.
\]
The tail contribution has norm at most \(n^D\|e_i\|\le m/50\), because an orthogonal projection has norm one. For any distinct i,j,
\[
\nu_i\cdot(q_j-q_i)
\ \ge\ m/2-2\sqrt2\,m/50>0.
\]
The inequality certifies strict support of every q_i by its chosen planar normal. Pulling back was invertible, so every actual projected point \(\pi_L W_i\) is strictly exposed and distinct. This holds for every L meeting the singular-value condition, all for the same sites. The proof provides a quantitative sufficient condition and does not classify the exceptional L.

## 6. Haar probability of the exceptional denominator

Write epsilon=n^{-D} in (0,1).

In dimension 3, the singular values of the restriction between two planes are one and the absolute cosine of their normal angle (choose their common line as one axis). A Haar random normal on S² has its dot product with a fixed unit vector uniformly distributed on [-1,1]. Thus the probability of a smallest singular value below epsilon is exactly epsilon.

In dimension 4, let v_1,v_2 be the first two vectors of a Haar orthonormal frame: v_1 uniform on S³, conditional v_2 uniform on the unit S² in \(v_1^\perp\). They span a Haar L. The two-by-two projection restriction matrix has rows the first two coordinates of v_1,v_2. Its maximum singular value is at most one, so minimum singular value below epsilon implies absolute determinant below epsilon. Let r=||(v_{1,1},v_{1,2})||. Then r² is uniform on [0,1] (represent v_1 as a normalized vector of four independent standard Gaussians; the sums of squares of the first/last two are independent exponentials, and their ratio to the sum is uniform). In particular r has density 2r. Almost surely r>0. The unit vector \(u=(-v_{1,2},v_{1,1},0,0)/r\) belongs to \(v_1^\perp\). The determinant equals \(r\langle u,v_2\rangle\), whose conditional normalized factor is uniform on [-1,1]. Therefore
\[
\Pr(|\det|<\epsilon)=\int_0^1 2r\min(1,\epsilon/r)\,dr
=2\epsilon-\epsilon^2\le2\epsilon.
\]
This gives the asserted upper bound on exceptional probability independently of the geometric construction. In particular it tends to zero at any prescribed fixed inverse-polynomial rate. The random frame is used only to state the measure of sufficient planes, not to assume any randomness in the site bank.

## 7. Independent control

The accompanying replay-thin.py constructs finite rational site banks with independently compressed third coordinate and copies along actual rational isometric xy circular placements. It checks all specified Euclidean Delaunay tetrahedra, exact strict supporting lines in the xy projection, quantitative rational transverse-thickness bounds relative to the true support margins, exact stereographic unit norms/actual supporting facets, and a finite family of actual rational orthogonal projections including rotations with near-threshold singular values. It verifies the singular-value condition by the exact two-by-two principal minor test of \(A^T A-\epsilon^2 I\), and independently checks all projected strict supports after the invertible restriction pullback. This finite check is not used in the asymptotic or Haar arguments.

The polytope hull in four dimensions remains full-dimensional despite the arbitrarily small thickness; the perturbation excludes coplanar and cospherical degeneracies before the true spherical lift. The lower-dimensional projected hulls are strictly convex polygonal chains, but there is no assertion that the original sites can actually be placed in a plane (which would destroy the required tetrahedra).

## 8. Why an exceptional set cannot be removed completely

For any finite noncoplanar point set, choose four affinely independent points p,a,b,c and put q=(a+b+c)/3. Since p is not in the affine plane of a,b,c, the nonzero vector q−p does not lie in their two-dimensional difference space W. Orthogonal projection to (q−p)^perp is therefore injective on W. Take L to be the two-dimensional image of W under that projection. The actual orthogonal projection to L sends p and q to the same point and sends a,b,c to three noncollinear points: projection from W to L is injective by construction (first project perpendicular to q−p, then L, which leaves that image unchanged). Thus the projected p lies strictly inside the projected triangle abc. This strict containment persists in an open neighborhood of L in the Grassmannian, by continuity in a local orthonormal frame. Every such finite noncoplanar set has an open set of bad projection planes, of positive Haar measure.

The preceding construction makes the measure of that set arbitrarily inverse-polynomially small; it cannot make it exactly zero. In particular a fixed full-dimensional bank cannot satisfy the projection statement for every invertible restriction to E with no positive minimum singular-value cutoff, because those restrictions have full Haar measure and hence intersect the open bad set.
