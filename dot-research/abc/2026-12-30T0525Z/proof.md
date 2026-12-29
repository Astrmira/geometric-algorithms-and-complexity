# C6: exact expected double-double count in random binary tangent substitution

This is a precise partial-substitution law complementary to c6-complete-substitution-obstruction. It identifies the 2+2 facets created at old edges by binary tangent splitting and proves their expected count is **exactly the number of original vertices** for independent isotropic tangent directions. No bound on the total refined facets, nor a general deterministic bound on 2+2 facets, is claimed.

## 1. Setting and statement

Fix a full-dimensional polytope \(Q=\operatorname{conv}\{u_1,\ldots,u_m\}\subset\mathbb R^4\) with distinct unit-sphere vertices and \(0\in\operatorname{int}Q\). At each vertex u independently choose an isotropic Gaussian vector \(v_u\) in its three-dimensional tangent space \(T_u=\{w:u\cdot w=0\}\). Replace u by two inscribed points
\[
u^\pm(\epsilon)=\frac{u\pm\epsilon v_u}{\sqrt{1+\epsilon^2\|v_u\|^2}}\qquad(\epsilon>0).
\]
One could equivalently use the rational stereographic tangent split, or any split with a difference positively proportional to \(v_u\), centers tending to u, and sufficient continuity.

For each unordered pair of distinct old vertices u,w, call the four labels \(u^+,u^-,w^+,w^-\) a double-double set. For almost every direction choice and all sufficiently small epsilon (a threshold depending on that choice and fixed Q), the true strict double-double facets of the refined hull have stabilized. They can only come from old edges uw. Their limiting random count Z satisfies
\[
\boxed{\mathbb E Z=m}.
\]
More strongly, at every original vertex the expected incident double-double edge count is exactly two. The statement applies to arbitrary old edge counts, arbitrary positive angular separation, and even nonsimplicial old Q. The randomness is only the independent tangent directions; Q is fixed before taking epsilon small. It follows in particular that the stabilized random split has O(m) such facets in expectation and with constant-probability linear bounds, by Markov. There exists a direction choice with stabilized count at most m.

## 2. Determine the double-double facets for small perturbations

For an old edge uw write
\[
L=(u-w)^\perp\subset\mathbb R^4.
\]
Its outward normal cone \(C_{uw}\subset L\) consists of normals n such that n·u=n·w>=n·a for all old vertices a. It is a pointed three-dimensional cone with nonempty relative interior in L, and relative interior means the two endpoints are the only maximizing old vertices. Let \(\ell_{uw}=L\cap v_u^\perp\cap v_w^\perp\). Almost surely this is one-dimensional (proved also by the coordinate distribution below). The limiting criterion is
\[
\ell_{uw}\cap\operatorname{relint}C_{uw}\ne\varnothing.
\]

Indeed the four split points have difference vectors within their own two clusters proportional to \(v_u,v_w\), and the difference of their midpoints tends to \(u-w\). The corresponding three vectors are linearly independent almost surely for fixed u,w; hence remain independent for all sufficiently small epsilon. The two possible unit normals of their affine hyperplane converge, up to sign, to the line \(\ell_{uw}\). If its direction lies in the relative interior of C_uw, orient the nearby normal to converge to that direction: all four points tie by construction and all other old vertices have strictly smaller projections. Continuity preserves these inequalities at both split variants of every other macro vertex, giving a genuine strict tetrahedral facet when epsilon is small.

Conversely, if a sequence of epsilon tending to zero admits this double-double facet, a limiting outward unit normal on \(\ell_{uw}\) must support Q at both u,w. If they are an edge, this means belonging to C_uw. If they are not an edge, the smallest face containing both has dimension at least two if it exists, so its normal cone has dimension at most two in L; it may also be empty. The probability that an absolutely continuously distributed projective line in L lies in any such lower-dimensional cone is zero. (If u,w are antipodal, no positive old support can tie them together, since 0 is interior.) Similarly the boundary of an edge's full-dimensional cone has relative spherical area zero, so the random limiting line misses it almost surely. There are only finitely many old pairs, hence these alternatives hold simultaneously almost surely and all the actual facet decisions stabilize for sufficiently small epsilon. At most one of the two orientations can support since 0 is interior of the old hull and remains interior of the close refined hull.

For a nonantipodal pair of distinct unit vectors, the distribution computation in section 3 makes the density and almost-sure assertions explicit. For antipodal pairs the support impossibility already suffices. No assertion of uniform stabilization in epsilon over direction choices is needed.

## 3. Distribution on an old edge's normal space

Fix an edge uv (not antipodal, since 0 is interior). Write
\[
u=s z+r w,\quad v=s z-r w,\quad
r=\|u-v\|/2\in(0,1),\quad s=\sqrt{1-r^2}>0,
\]
where z,w are orthonormal. Let \(E=\{z,w\}^\perp\), two-dimensional, and choose an orthonormal basis of E. The three-dimensional normal space L has basis (z,E). The tangent space of u has orthonormal basis \((e_u,E)\) with \(e_u=r z-s w\), and tangent space of v has basis \((e_v,E)\) with \(e_v=r z+s w\).

In these tangent bases \(v_u,v_v\) have independent standard three-dimensional Gaussian coordinate vectors X,Y. Their orthogonal projections to L have coordinates AX, AY with
\[
A=\operatorname{diag}(r,1,1).
\]
For n in L, its two splitting orthogonality conditions are
\[
n\cdot AX=n\cdot AY=0.
\]
Since A is symmetric and invertible, the line \(\ell_{uv}\) is exactly \(A^{-1}\operatorname{span}(X\times Y)\). The line \(U=\operatorname{span}(X\times Y)\) is uniformly distributed over the unoriented lines in three-space, by rotational invariance and nondegeneracy of independent isotropic Gaussians. In particular the projective law of \(\ell\) is absolutely continuous and is full-dimensional. We may view U as a uniform antipodal unit direction on S². Projectively, \(\ell\) has direction \(A^{-1}U\).

## 4. Gnomonic image converts edge probability into ordinary solid angle

Consider the normal cone \(C_u\) at the vertex u. For n nonzero in this cone, \(n\cdot u>0\), since \(Q\) contains a positive-radius ball centered at zero. Slice and translate the cone by the map
\[
y=\frac{n}{n\cdot u}-u\in T_u.
\]
Its image is the bounded convex gnomonic normal cell
\[
D_u=\{y\in T_u:(u+y)\cdot(u-a)\ge0\text{ for every old vertex }a\}.
\]
It contains zero in its strict interior because \(u\cdot(u-a)=1-u\cdot a>0\) for a!=u. It is bounded: for unit n in the vertex cone the support \(n\cdot u\) is bounded below by the fixed inradius at zero. The facets of D_u correspond precisely to edges uv incident to u, since a vertex's normal cone has codimension-one faces equal to the normal cones of its incident edges. Equivalently intersect their defining equalities with the transverse plane \(n\cdot u=1\).

For the edge uv consider a unit normal \(n=t z+\eta\in C_{uv}\cap S^3\subset L\), where \(\eta\in E\). Then \(n\cdot u=s t>0\), so t>0, and straightforward substitution gives
\[
y=\frac{r}{s}e_u+\frac{\eta}{s t}
  =\frac{r t\,e_u+\eta}{s t}.
\]
Thus under the identification (z,E) with (e_u,E), the **radial direction of y from the origin** is exactly the direction of \(A n\). Let \(\Omega_{uv}^{(u)}\) be the ordinary solid angle (surface area on the unit S² in T_u) subtended by the uv facet of D_u at zero, using its relative interior (boundary has area zero). By the projective distribution in section 3, the event \(\ell\cap\operatorname{relint}C_{uv}\ne\varnothing\) is exactly that uniform unoriented line U meets this radial-direction patch in S². The patch lies in the open hemisphere where the e_u coordinate is positive, because each y on the supporting face has e_u coordinate r/s. Hence it is disjoint from its antipodal patch, and its line probability is
\[
\boxed{\Pr(uv\text{ double-double})=2\Omega_{uv}^{(u)}/(4\pi)
       =\Omega_{uv}^{(u)}/(2\pi).}
\]
The factor two is essential because a random line, not an oriented direction, is sampled. Reflection through w→−w fixes n in L and exchanges u and v, preserving the corresponding radial direction geometry, so the same probability is obtained from the v endpoint's solid angle.

Since D_u is a bounded convex three-polytope with zero strictly interior, its facet interiors projected radially onto S² partition the unit sphere up to boundary sets of area zero: every ray from zero meets its boundary once. Their solid angles therefore sum to 4π. Summing the last probability over all incident old edges gives exactly two. Finally summing over all old vertices counts each edge twice, giving \(\mathbb E Z=m\).

## 5. Scope and contrast with deterministic dense splitting

There is an explicit contrasting deterministic quadratic-count example. Take the inscribed trigonometric moment curve
\[
u(t)=(\tfrac35\cos t,\tfrac35\sin t,\tfrac45\cos2t,\tfrac45\sin2t).
\]
For any two distinct macro parameters a,b mod 2π, the nonnegative trigonometric polynomial
\[
(1-\cos(t-a))(1-\cos(t-b))
\]
has degree at most two, vanishes precisely at a,b (each with multiplicity two), and is a constant plus an affine-linear functional of u(t). Negate its nonconstant part to obtain a strict supporting plane at those two macro vertices, tangent to the curve at each. Thus every pair is an old edge, and the supporting normal is perpendicular to both \(u'(a),u'(b)\). It is the unique such normal line satisfying the contact difference equation: a real degree-at-most-two trig polynomial with zeros and zero derivatives at both distinct points belongs to a one-dimensional space, because multiplication by \(e^{2it}\) gives an ordinary polynomial of degree at most four with those two distinct nonzero roots each of multiplicity at least two. The map from its real coefficients (constant plus four coordinate weights) to the hyperplane equation is injective; hence the contact-difference vector and the two tangent vectors have rank three. Choose every deterministic binary split direction \(v_{u(t)}=u'(t)\). By the small-perturbation support argument of section 2, every old pair yields a strict actual double-double facet for sufficiently small epsilon, giving exactly \(\binom m2\) such facets.

A finite macro bank with zero strictly inside and arbitrarily many vertices is obtained by taking unions of different quarter-turn orbits of parameters t (each orbit sums to zero under both harmonics). Two rational circle points at t=0 and an angle a with \(\sin(2a)\ne0\), together with their quarter-turn orbits, already span R⁴: differences of opposite orbit vertices span the first coordinate plane, and opposite sums from the two orbits span the second coordinate plane. The positive equal-weight sum of all points is zero, and full linear span then gives strict interior. Using rational circle coordinates (so also rational double-angle coordinates) and adding further distinct quarter-turn orbits yields arbitrarily many rational macro vertices and tangent directions. This proves the deterministic dense contrast within the same inscribed setup, not just for abstract normal cones. The random law therefore must not be confused with a maximum edge-count bound. Correlated purposeful directions can form quadratically many double-double facets, and the other refined facet types (one-plus-one-plus-one-plus-one or two-plus-one-plus-one) are outside the first-order count.

The random law gives no full facet-transversal upper or lower bound on the refined hull. In particular an independent set for only the double-double facet subsystem may include other prohibited facets. The calculation is intended to discriminate between random and designed partial substitution.

## 6. Replay

The independent replay includes exact rational pair normal/radial-direction controls with a rational bisector basis, literal rational support comparisons for split points converging to their macro vertices using stereographic tangent split, exact Voronoi radial-face membership checks, and a Monte Carlo check of the expected count on small fixed macro-polytopes. The expectation theorem is the solid-angle partition argument, not the finite random numerical estimate.

