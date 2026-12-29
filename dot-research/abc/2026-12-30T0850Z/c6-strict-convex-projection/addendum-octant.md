# Strengthening: a fixed octant of actual convex orthogonal projections in the inscribed family

This improves the geometric support conclusion of proof.md, not its independence rate. The same high-transversal construction may have strict lower-convex position simultaneously under three coordinate-plane projections of its inscribed four-dimensional vertices, sharing one coordinate axis. Consequently every plane obtained by pairing that axis with any unit transverse direction in the closed positive octant has an orthogonal projection retaining all vertices in strict lower-convex order. The octant is fixed, of nonvanishing angular width independent of n. An analogous fixed quadrant of directions works for the original 3D integer Delaunay sites.

## 1. Two simultaneous source projection supports

The source chapter's macro tangent estimate has both positive components:
\[
(TC_{ij,1},T^2C_{ij,2})
=(2(2u+v)/3,(3u^2+2uv+v^2)/6)+O(M^{-150}).
\]
Thus both y and z components of Y have strict tangent gaps at every other leaf, by the argument of proof.md. The two leaf offset sequences \(B_{b,1}=16k^2/Q_b\) and \(B_{b,2}=1/Q_b^2\) are both strictly increasing and strictly convex geometric progressions in b. Choose the two endpoint first slopes strictly positive and less than their first differences, the last slopes greater than their last differences, and interior slopes between adjacent differences. The old macro derivatives V have both positive coordinates by the source explicit positive derivatives of F_T. Thus both supporting slopes after refinement can be selected strictly positive:
\[
0<p_{i,y},p_{i,z}<\delta,\qquad \delta=1/(1000n).
\]
Both planar support inequalities are strict simultaneously for all distinct sites, as in sections 2–3 of proof.md. The same polynomial choice of sufficiently small lambda enforces both. Equivalently, for all distinct sites i,j,
\[
\Delta y-p_{i,y}\Delta x>0,\qquad \Delta z-p_{i,z}\Delta x>0.
\]
This is stronger than just one projection. Any nonnegative nonzero combination already yields another planar lower supporting line at each site.

## 2. Arbitrary n: exact isometries preserve both supports

Let \(A=3/5,B=4/5\), and \(w=(0,A,B)\) a unit transverse vector. Put the rational copy centers on a shallow circular arc in the x,w plane:
\[
C_h=(\sin\theta_h,A(1-\cos\theta_h),B(1-\cos\theta_h)),\qquad
\theta_h=2\arctan(h/(10n)).
\]
Rotate the original 3D site arrangement in the x,w plane by \(\theta_h\) (fix the perpendicular axis), uniformly shrink by a sufficiently small sigma, and translate to C_h. These are exact similarities preserving the Delaunay spheres, with the same separation proof as in proof.md. We now prove that the within-copy rotation retains both projected lower supports; this is not automatic for arbitrary rotations.

Write c=cos(theta_h), s=sin(theta_h), and let a site have the two slopes v_y,v_z before rotation. Denote \(\omega=A v_y+B v_z\), so 0<omega<=1.4 delta, and \(D=c-s\omega>0.97\) since theta_h<0.2. Rotation sends (x,y,z) to
\[
x'=cx-s(Ay+Bz),\quad
y'=y+A[sx+(c-1)(Ay+Bz)],\quad
z'=z+B[sx+(c-1)(Ay+Bz)].
\]
For the new y projection choose slope
\[
p_y'=\frac{As+v_y+A(c-1)\omega}{D}.
\]
One directly computes
\[
p_y'-A\tan\theta_h=\frac{v_y+A(1/c-1)\omega}{D}\in (0,2\delta).
\]
For z the identical formula with B,v_z holds. In particular define \(L_y=A(c-1)+p_y's\ge A(1/c-1)\ge0\), and analogously \(L_z\ge0\). For any difference vector from this site, the exact rotated y support residual is
\[
\Delta y'-p_y'\Delta x'
=(1+A L_y)(\Delta y-v_y\Delta x)+B L_y(\Delta z-v_z\Delta x)>0.
\]
The equality follows by substituting the displayed rotation and slope. For z the coefficients of the two old residuals are \(A L_z,1+B L_z\), again nonnegative with one strictly positive. Thus both support properties survive the rotation and a common positive shrinking factor.

For sites in distinct copies, the ideal center y residual at the tangent slope \(A\tan\theta_h\) is exactly
\[
(C_l-C_h)_y-A\tan\theta_h(C_l-C_h)_x
=\frac{A}{c}(1-\cos(\theta_l-\theta_h)).
\]
The corresponding identity with B holds for z. As in proof.md, for \(d=\tan((\theta_l-\theta_h)/2)\) one has \(|d|\ge1/(11n)\), \(|d|\le1/10\). Also
\[
\frac{|\sin\theta_l-\sin\theta_h|}{1-\cos(\theta_l-\theta_h)}
\le\frac1{|\sin((\theta_l-\theta_h)/2)|}\le12n.
\]
Replacing the tangent slope by the actual site slope changes its center residual by at most \(24n\delta (1-\cos(\theta_l-\theta_h))\). Since min(A,B)=0.6 and 24n delta=0.024, both center residuals remain greater than one half of \(1-\cos(\theta_l-\theta_h)>1/(100n²)\). For small common sigma of polynomial reciprocal size, the shrunken site displacements change each residual by less than \(1/(400n²)\), as in proof.md. Thus the entire copied and possibly partially retained arrangement has both strict lower projection properties.

Use the same common rational grid perturbation preserving all strict support and Delaunay determinant signs, then clear the common denominator. This keeps the two-support property for integer sites in general position. The argument uses rational coordinate-specific bit bounds before rounding, not a potentially large common denominator for all circle rotations.

## 3. One more support after the spherical lift

Translate the final integer site set in y and z so that both coordinates are strictly positive at every site. Translation preserves both the Delaunay tetrahedra and their projection residuals; the translation can be of polynomial magnitude. Keep the two selected support slopes \(p_{i,y},p_{i,z}\) after copying/rounding/dilation, now not necessarily small but with polynomial rational bit bounds.

Let \(R_i=\|P_i\|^2\). Its plot against x also has a strict lower support at each site: choose
\[
p_{i,R}=2x_i+2y_i p_{i,y}+2z_i p_{i,z}.
\]
The exact difference identity is
\[
R_j-R_i-p_{i,R}(x_j-x_i)
=\|P_j-P_i\|^2+2y_i(\Delta y-p_{i,y}\Delta x)+2z_i(\Delta z-p_{i,z}\Delta x)>0.
\]
This holds for every j!=i because the coordinates y_i,z_i and the two support residuals are positive. All three support families have strict polynomial margins (after clearing fixed-size rational denominators), with polynomially bounded slopes and coordinates.

Apply the small common scaling a and inverse stereographic map as in proof.md. Write its four orthogonal coordinates as U_1,U_2,U_3,U_4. After separate positive rescalings of planar axes and translating the fourth by one, the three actual coordinate projection pairs are exactly
\[
\left(\frac{x}{1+a^2R},\frac{y}{1+a^2R}\right),\quad
\left(\frac{x}{1+a^2R},\frac{z}{1+a^2R}\right),\quad
\left(\frac{x}{1+a^2R},\frac{R}{1+a^2R}\right).
\]
For example the last uses U_1/(2a) and \((U_4+1)/(2a^2)\). Positive scalings and translations of coordinate axes do not alter strict lower-convex exposure. All displayed pairs converge to their original strict support pairs with a uniformly polynomially bounded O(a²) error in each coordinate. Choose the one rational scale a=n^{-C} sufficiently small to preserve every support sign simultaneously. The resulting rational inscribed 4D sites are all actual hull vertices in simplicial general position, and all specified Delaunay tetrahedra are strict facets via the source stereographic row identity.

For each resulting U_i let \(\ell_{i,2},\ell_{i,3},\ell_{i,4}\) be actual strict lower support slopes in the three unrescaled coordinate projections sharing U_1. For any transverse unit vector \(v=(0,v_2,v_3,v_4)\) with all \(v_j\ge0\), the orthogonal projection onto span(e_1,v) has coordinates \((U_1,\sum_{j=2}^4 v_j U_j)\). At vertex i choose slope \(\sum_{j=2}^4v_j\ell_{i,j}\). Each distinct site's residual is the corresponding nonnegative sum of three strictly positive residuals, and at least one coefficient is positive. Therefore every such projected vertex is strictly lower exposed. All projected abscissas are distinct by the strict support property. This proves the simultaneous fixed-octant statement, including its boundary directions.

## 4. Exact arithmetic controls

The accompanying replay-octant.py builds the original finite tree recurrence, with smaller compression exponents only for tractable small explicit controls; it verifies every literal support condition at those actual rational coordinates rather than relying on a scale limit. It checks both macro tangent components, both full source projected supports, all designated Delaunay tetrahedra by exact integer power determinant/cofactor signs, the rational rotation identities, both projected and squared-norm support comparisons for complete and partial-copy banks, unit sphere norms after actual rational stereographic mapping, all three final coordinate projection comparisons, and every actual inscribed designated facet using the exact affine-functional transfer. Positive linear combination then supplies all directions in the octant analytically.

No fixed support curve independent of n, uniform margin independent of n, improvement of the original logarithmic independence rate, or result for *all* transverse directions is claimed.
