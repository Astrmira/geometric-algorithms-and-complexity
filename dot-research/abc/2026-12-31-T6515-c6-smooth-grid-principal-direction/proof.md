# Principal-direction obstruction to dense smooth two-parameter macro pair banks

A natural combinatorial target for the original four-dimensional inscribed C6 rate question is a K-by-K macro grid, with local labels [k] in each macro. Associate each unordered local pair \(p=\{a,b\}\) with one small nonzero integer direction \(d_p\) in the plane. If every pair of macros on every grid line parallel to \(d_p\) could support the actual \(2+2\) tetrahedron using local pair p at both macros, then for any independent set the macros at which both labels of p are chosen would contain at most one point on each such grid line. For a primitive integer direction \(d_p=(u,v)\) there are at most \(K(|u|+|v|)+1\) parallel-line classes meeting a K-by-K integer box, since the integer invariant \(v x-u y\) lies in an interval of that length. Counting all selected local pairs gives
\[
 \sum_{\text{macro }i}\binom{s_i}{2}
 \le\sum_p\bigl(K(|d_{p,1}|+|d_{p,2}|)+1\bigr).
\]
In particular polynomially bounded direction sizes and polynomially larger K would give independent set size \(O(K^2)\) on \(N=kK^2\) labels, a fixed polynomial saving for suitable degree choices. This is a genuine positive combinatorial target, not a physical construction.

Here we find a sharp intrinsic smooth obstruction to the most direct **fixed-surface** realization of that target. It explains why a nonsingular two-parameter macro surface with independent fixed direction classes cannot supply the needed strict pair graph. It does not exclude changing/deforming stocks at each K, increasingly fine-scale perturbations of an umbilic limit, a completely discrete non-grid arrangement, or nonstrict multi-macro support limits.

## 1. Analytic principal-direction theorem

Let \(F:U\to S^3\subset\mathbb R^4\) be a fixed \(C^3\) immersion on an open connected rectangle \(U\subset\mathbb R^2\). Sample it at a dense mesh of the ordinary square parameter grid, with positive mesh size h tending to zero. The labels are assumed distinct when needed for the strict two-macro interpretation. At a parameter center x with \(x\pm hd\in U\) on that grid, let the sampled macro pair at \(F(x-hd),F(x+hd)\) admit a nonzero actual affine supporting hyperplane of the whole sampled stock, with the supporting inequality oriented nonnegative. It need not be strict at other grid labels in this part.

Fix an interior point \(x_0\) and a nonzero fixed integer grid direction d. Suppose these symmetric outside pairs are supported along a sequence of mesh centers \(x_h\to x_0\). Choose for each a unit support normal \(n_h\) and constant \(c_h=n_h\cdot F(x_h+hd)=n_h\cdot F(x_h-hd)\), so
\[
                   n_h\cdot F(y)\ge c_h
\]
for every grid sample. Pass to a convergent subsequence \(n_h\to n\) with \(\|n\|=1\). By grid density, continuity and the support equality, \(n\cdot F(y)\ge n\cdot F(x_0)\) for every \(y\in U\). Thus \(n\) is perpendicular to the two tangent vectors at \(x_0\) and the Hessian of \(n\cdot F\) there is positive semidefinite.

On the other hand the sampled midpoint satisfies \(n_h\cdot F(x_h)\ge c_h\), so
\[
 n_h\cdot\bigl(F(x_h+hd)+F(x_h-hd)-2F(x_h)\bigr)\le0.
\]
Divide by \(h^2\) and take the limit. By \(C^2\) regularity of F this yields
\[
                  n\cdot D^2F_{x_0}[d,d]\le0.
\]
The positive-semidefinite Hessian must therefore have d in its kernel.

At a regular surface point in \(S^3\), choose a unit normal \(N\) within the tangent space of the ambient sphere, perpendicular to the two surface tangent vectors. The normal plane in \(\mathbb R^4\) is spanned by \(F,N\), orthonormally. Write \(n=\alpha F+\beta N\). The first fundamental form \(g\) is positive definite, and write \(B_{ab}=N\cdot F_{ab}\) for the second fundamental form in \(S^3\). Differentiating \(F\cdot F=1\) twice gives \(F\cdot F_{ab}=-g_{ab}\). Hence the Hessian pencil under discussion is
\[
                         H=-\alpha g+\beta B.
\]
In principal \(g\)-orthonormal coordinates \(B\) has eigenvalues \(\kappa_1,\kappa_2\). At a **nonumbilic** point they are distinct. A nonzero coefficient pair \((\alpha,\beta)\) cannot make the whole pencil form zero at such a point; beta=0 gives a nonzero multiple of g, and if beta is nonzero, zero would require equal principal curvatures. A singular positive-semidefinite H therefore has a one-dimensional kernel along one of the two principal directions. No other nonzero parameter direction can occur from the midpoint support limit.

This proves: **at any nonumbilic interior point of a fixed smooth spherical two-surface, all limiting supported symmetric grid-pair directions belong to its at most two principal directions**, even for the weaker support notion allowing other macro contacts.

## 2. Three directions force an umbilic surface, which cannot supply long strict row cliques

Suppose the same fixed surface immersion supplies strict two-macro support for every selected pair along each of at least three fixed pairwise nonparallel integer grid directions, for arbitrarily fine full parameter grids on its rectangle. In particular the symmetric outside pairs at every interior mesh center in each direction admit such supports (for sufficiently fine mesh the fixed d's fit). At any interior point approaching grid centers thus realize all three direction limits. By section 1 there is no nonumbilic point.

The entire connected regular surface is umbilic within \(S^3\). For completeness this gives a flat restriction by the elementary Weingarten calculation. A \(C^2\) unit normal N can be chosen continuously from the coordinate frame on the rectangle. Write \(B=\lambda g\), with \(\lambda\) continuously differentiable from \(C^3\) regularity. The normal derivatives satisfy
\[
                     N_i=-\lambda F_i .
\]
Indeed they are perpendicular to both F and N by differentiation and their inner products with the tangent derivatives are \(-B_{ij}\). Equality of their mixed partials gives
\[
                  \lambda_2 F_1=\lambda_1 F_2,
\]
hence both derivatives of \(\lambda\) vanish because F is an immersion. Thus \(\lambda\) is constant and \(N+\lambda F\) is a constant nonzero ambient vector A. It follows that \(A\cdot F=\lambda\), so the entire image lies in one affine three-flat.

This last implication does not prohibit weak common support: the entire three-flat itself can contact the whole stock. But for **strict two-macro support**, its restriction to the affine hull of at least three distinct row samples cannot be identically zero. Each requested pair must be an exposed edge of the convex hull of that row's points, since exactly its two distinct labels contact the support and all other row labels are strict. The row hull is a convex polytope of dimension at most three, so its edge graph is planar. A row with five distinct macro labels cannot have all ten strict exposed pairs. In a fine grid there are arbitrarily long rows in every fixed nonzero grid direction, and an immersion is locally injective (restrict a chart to a regular neighborhood), so such a five-label row always exists.

Therefore **no one fixed \(C^3\) two-parameter immersed surface on the unit 3-sphere realizes all strict pairs along even three fixed nonparallel planar grid directions at arbitrarily fine meshes**. This directly obstructs the above direction-clique strategy on a fixed smooth 2D surface. For the actual hierarchical tetrahedron target the strict macro support is an architectural condition, not a necessary condition for every possible finite construction.

## 3. A quantitative near-umbilicity requirement for uniformly controlled varying surfaces

The preceding limit has a finite counterpart which identifies the required singular corner of a varying smooth construction. Assume the \(C^3\) norms and inverse immersion bounds are uniformly controlled on a neighborhood of an interior grid center x, and the considered fixed nonzero integer directions have uniformly bounded lengths. Let \(n\) be a unit supporting normal for the two outside points \(x\pm hd\), with support score \(q(y)=n\cdot F(y)-c\ge0\) on the grid; let \(H\) be the Hessian of \(n\cdot F\) at x in parameter coordinates. Constants below depend on these uniform bounds and the direction length bound, not on h, the particular stock, or the chosen normal.

The symmetric endpoint Taylor expansion and midpoint nonnegativity give
\[
 0\le q(x)\le C h^2,\qquad H[d,d]\le Ch .
\]
The two coordinate-neighbor inequalities at \(x\pm h e_i\) then give \(|n\cdot F_i|\le Ch\); the tangent component of n is therefore \(O(h)\) by the lower immersion singular-value bound.

We can also bound the smallest eigenvalue of H, not just its value on d. Take a unit minimal eigenvector e in parameter Euclidean coordinates and an integer vector u obtained by rounding \(R e\), where \(R=\lfloor h^{-1/3}\rfloor\) for sufficiently small h. Then \(\|u\|\asymp R\), and the angle between \(u/\|u\|\) and e is \(O(1/R)\). Assume the center has enough interior parameter distance (at least \(h(R+1)\)) for the two grid samples \(x\pm hu\), automatic on fixed compact interior subrectangles for small h. The symmetric Taylor inequalities at these samples give
\[
 H[u/\|u\|,u/\|u\|]\ge-C(R^{-2}+hR).
\]
Because e is a minimum eigenvector and the Hessian norm is bounded, changing to the nearby unit direction changes its Rayleigh quotient by \(O(R^{-2})\), not merely by its angular first power. Hence
\[
                   H\succeq -C h^{2/3} I .
\]

Write \(n=\alpha F+\beta N+n_T\), with tangent component \(n_T=O(h)\), and \(H_0=-\alpha g+\beta B\). The difference \(H-H_0\) is \(O(h)\) and g is uniformly elliptic. In \(g\)-orthonormal principal coordinates this gives \(H_0\succeq-\eta I\) and \(H_0[\hat d,\hat d]\le\eta\) for \(\hat d=d/\sqrt{g[d,d]}\), with \(\eta=O(h^{2/3})\). The principal curvatures are uniformly bounded by some M. For sufficiently small h, \(|\beta|\) is bounded below by a positive constant depending only on M: otherwise \(|\alpha|\) is close to one because the tangent component is small, and the pencil is either uniformly positive or uniformly negative definite (take \(|\beta|\le1/(4(1+M))\)), contradicting these two inequalities.

The two eigenvalues of \(H_0\) differ by \(|\beta|\,|\kappa_1-\kappa_2|\). Express \(\hat d\) at unoriented angle theta from its smaller-eigenvalue principal axis. Then
\[
 H_0[\hat d,\hat d]=\lambda_{\min}(H_0)+|\beta|\,|\kappa_1-\kappa_2|\sin^2\theta
\]
and the preceding bounds imply
\[
           |\kappa_1-\kappa_2|\sin^2\theta\le C h^{2/3}.
\]
Thus if the curvature gap is uniformly nonzero, each supported direction approaches some principal direction at angle \(O(h^{1/3})\) (for that fixed gap). More generally if three supported unoriented directions at the same center are separated by a fixed positive \(g\)-angular margin, two principal axes cannot be close to all three. At least one lies at a uniformly positive angle from either axis, forcing
\[
                         |\kappa_1-\kappa_2|\le C' h^{2/3}.
\]
An equivalent formulation uses a fixed Euclidean angular separation and the uniformly elliptic induced metric. This quantitative statement applies to a sequence of varying surface parametrizations with uniform regularity, not just a single fixed curve grid. It does not exclude surfaces approaching umbilicity at this rate or much faster, nor does it establish strict support there.

## 4. Physical controls and scope

The exact checker enumerates support facets of finite rational \(S^3\) stocks on the nonumbilic product torus
\[
 F(u,v)=(3/5\,r(u),4/5\,r(v)),\qquad
 r(t)=((1-t^2)/(1+t^2),2t/(1+t^2)).
\]
It also tests its non-product parameterization through \(u+v,u-v\) on a square grid. At (0,0) the product torus has \(g=\mathrm{diag}(4a^2,4b^2)\) and, for \(N=(b r(u),-a r(v))\), \(B=\mathrm{diag}(-4ab,4ab)\), where \(a=3/5,b=4/5\), so its exact principal curvatures are \(-4/3,3/4\). Indeed \(r'(0)=(0,2)\), \(r''(0)=(-4,0)\). The mixed parameterization pulls these forms back by the nonsingular matrix with rows (1,1),(1,-1); the principal axes in parameter space rotate correspondingly. Symmetric outside pairs in principal directions admit weak common supports, while the tested nonprincipal diagonal/axis outside pairs have none. True exact facet vertex sets are enumerated by integer homogeneous affine cofactors and all outsider comparisons; a pair admits some support if and only if it is contained in at least one actual facet. Strict pair supports are distinguished by the intersection of all facet sets containing the pair, because an intersection of those faces is precisely the minimal face containing it.

A rational umbilic latitude \(S^2\) stock in \(S^3\) tests the different endpoint: all macro points lie in the same hyperplane and admit common weak support, but the projected convex three-polytope's true strict pair graph on a many-point circle row is not complete. For this latitude control only, the reported symmetric-pair statuses classify relative supporting faces in its three-dimensional affine hull, not the common ambient hyperplane whose support includes all 25 labels. This distinction does not affect strict-pair status. The nine 25-point stocks use h=1/4, 1/16, 1/64, give 240 distinct-facet occurrences and 2,046,900 exact outsider score evaluations. The five-label strict row edge counts are 5,4,4 respectively, versus ten required by the clique plan. This is not a counterexample if one were to allow all supports through the whole latitude, which is precisely the separate weak macro regime.

Neither the analytic obstruction nor these controls assume a density bound for arbitrary free finite stocks or yield a global four-dimensional independent-number bound. They locate a specific failure of fixed uniformly regular smooth geometry in the positive direction-colored grid plan. Any successful realization using that plan must exploit degenerating near-umbilic geometry, a more elaborate macroscopic support type, or intrinsically discrete / multiscale mechanisms beyond fixed smooth immersion.
