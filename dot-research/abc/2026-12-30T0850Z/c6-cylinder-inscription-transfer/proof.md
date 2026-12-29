# Simplicial cylindrical polytopes admit exact combinatorial inscription, even with almost all planar projections convex

This is a general geometric transfer theorem, independent of the specific branching/reciprocal path architectures. In dimension four it identifies a useful sufficient construction model for the C6 polynomial-rate problem. It does not provide a new polynomial-rate hypergraph in that model.

## 1. Cylinder-to-sphere combinatorial transfer

Let d>k>=2 be fixed. Suppose Q is a full-dimensional simplicial d-polytope with vertices
\[
P_i=(u_i,z_i)\in\mathbb R^k\times\mathbb R^{d-k},\qquad \|u_i\|=1.
\]
The projection onto the first k coordinates thus lies on a unit sphere (distinctness of this projection is not required for the first assertion). For all sufficiently small positive real t, define
\[
\boxed{
U_i(t)=\left(
\frac{1-t^2\|z_i\|^2}{1+t^2\|z_i\|^2}u_i,\
\frac{2t}{1+t^2\|z_i\|^2}z_i
\right).
}
\]
These are unit vectors in R^d, since \((1-r)^2+4r=(1+r)^2\) with r=t²||z_i||². In particular each distinct U_i is an actual vertex of its convex hull by strict convexity of the unit ball.

Apply the invertible transverse scaling 1/(2t) to the last d−k coordinates. The resulting vectors converge as t decreases to zero to the original P_i:
\[
\left(\frac{1-t^2\|z_i\|^2}{1+t^2\|z_i\|^2}u_i,\
\frac{z_i}{1+t^2\|z_i\|^2}\right)\longrightarrow (u_i,z_i).
\]
Because the finite initial vertex set is distinct and spans dimension d, the resulting finite set remains distinct and full-dimensional for all sufficiently small t. For any original simplicial facet of d vertices, its contact rows are affinely independent and strictly separate all other vertices to one side. The corresponding d-point hyperplane and every strict separation sign persist under sufficiently small perturbation, e.g. by the d-row cofactor test and the nonzero (d+1)-row determinant signs. There are finitely many facets and comparisons. Consequently all old facets occur as strict simplicial facets with exactly their old label sets in the convex hull of the rescaled U_i, and hence also in that of the true U_i.

It is important that the argument establishes **the complete original facet inventory**, not just a selected subhypergraph. Every original ridge of (d−1) labels is the intersection of its two original adjacent simplex facets. Both facets are preserved, so their intersection in the new hull is still the convex hull of those (d−1) affinely independent labels: intersections of faces have precisely their common vertices. Thus every ridge of each preserved facet already has both its actual adjacent facets among the preserved inventory. The actual facet adjacency graph of a full-dimensional convex polytope is connected; hence no other facet exists. The complete labeled facet list is unchanged, and therefore the entire face lattice and independence/transversal numbers are unchanged.

This closure argument uses simpliciality of the original polytope. Coplanarity of a nonsimplex facet is not generally preserved, and the same combinatorial-type assertion is not made there.

If all P_i are rational, U_i(t) are rational for rational t. For fixed d,k and N vertices having O(log N) coordinate bits, one may take \(t=N^{-C}\) for a sufficiently large constant C (depending on the input bit bound and d,k). To see this directly, write every (d+1)-row determinant and facet-affine-independence test after the inverse transverse scaling as a rational expression with positive denominators \(1+t²\|z_i\|²\). After clearing each of at most d+1 row denominators, the numerator is a polynomial of bounded degree; its coefficients are rational of polynomial height, and clearing their common denominator gives integers of polynomial magnitude. Every comparison required by an original strict facet has nonzero constant term. Thus a sufficiently small inverse-polynomial t preserves every required sign simultaneously. Full dimension and distinct sites similarly persist. The true U_i retain O(log N) rational bits. No approximation to any original facet hyperplane is needed in this proof.

## 2. Distinct spherical projections give simultaneous convexity under all well-conditioned projections

Now assume additionally that the u_i are pairwise distinct. In the coordinate k-plane \(E=\mathbb R^k\times\{0\}\), every u_i has the strict outward support normal u_i itself, with support margin
\[
m=\min_{i\ne j} (1-u_i\cdot u_j)>0.
\]
The actual E components of the inscribed U_i differ from u_i by at most \(2t²\max_i\|z_i\|²\); the complementary components have norm at most \(2t\max_i\|z_i\|\).

Given any cutoff eta in (0,1), take t additionally small enough that all E-component support margins remain at least m/2 and every complementary component has norm at most \(\eta m/16\). For every k-dimensional plane L with \(\sigma_{\min}(\pi_L|_E)\ge\eta\), the invertible map \(A_L=\pi_L|_E\) pulls its projected configuration back to E. Every pulled-back point differs from its E component by a vector of norm at most \(m/16\), since \(\|A_L^{-1}\|\le1/\eta\). Its strict support gap at normal u_i is consequently at least \(m/2-2m/16>0\) against every other point. Thus **all N vertices remain strictly exposed under every such actual orthogonal projection**, simultaneously for one chosen inscribed realization.

For rational O(log N)-bit distinct u_i, every positive gap is inverse-polynomial (fixed-size dot product of rational entries); choosing \(\eta=N^{-D}\) for any fixed D>0 still permits t inverse-polynomial and retains O_D(log N) rational bits. In particular when d=4,k=2, the exceptional set of Haar planar projections has probability at most \(2N^{-D}\) by the elementary random-frame determinant bound in c6-strict-convex-projection/addendum-thin.md, section 6. The same face lattice can thus have arbitrarily high probability of preserving every vertex under random planar projection.

For completeness that bound follows by taking orthonormal v_1,v_2 spanning a Haar L. If the smallest singular value of its 2-by-2 restriction is <eta, its determinant has magnitude <eta (largest singular value <=1). Let r be the norm of the first two coordinates of v_1. Then r² is uniform on [0,1] by the two independent exponential squared-Gaussian block sums. Conditional on v_1, the determinant divided by r is the dot product of uniform \(v_2\in S²\subset v_1^\perp\) with the unit vector \((-v_{1,2},v_{1,1},0,0)/r\), hence uniform on [-1,1]. The probability of determinant magnitude below eta equals \(2\eta-\eta²\le2\eta\). Thus this strengthening is geometric and deterministic in the chosen site bank.

## 3. Parabolic-cylinder model as a sufficient condition in C6

An arbitrary full-dimensional simplicial four-polytope with all vertices of the form
\[
(x_i,x_i^2,A_i,B_i),\qquad x_i\text{ pairwise distinct},
\]
is covered by the theorem. Indeed the invertible homogeneous linear map on the five coordinates
\[
(1,x,x²,A,B)\mapsto (1+x²,\ 2x,\ x²-1,\ A,\ B)
\]
has positive first coordinate on every vertex. Dividing each row by that positive coordinate is a projective transformation preserving every affine supporting inequality and its strict signs/zero labels: given any old affine functional, apply the inverse linear map to its coefficient vector and then positive division. The inverse operation on the transformed finite vertices likewise has positive denominators. Therefore the full labeled face lattice is unchanged. The resulting vertices have form
\[
u_i=(2x_i/(1+x_i²),(x_i²-1)/(1+x_i²)),\qquad
z_i=(A_i/(1+x_i²),B_i/(1+x_i²)).
\]
They satisfy ||u_i||=1 and the u_i are distinct (inverse stereographic parameter x_i is unique). The preceding transfer yields a rational inscribed 4-polytope with exactly the same facets and independence number and all sufficiently well-conditioned planar projections preserving convex position of every vertex. All coordinate/precision assertions follow immediately for logarithmic-bit rational input. The dimension-four case uses k=2.

Consequently any future polynomial independence saving built in this parabolic-cylinder model, with no extra spherical constraints, automatically gives the sought inscribed C6 saving without a facet loss. This is only a sufficient construction route, not an assertion that all inscribed four-polytopes admit such a parabolic projection or that the required polynomial saving is already known.

## 4. Relation to the known logarithmic-rate source construction

The source 13-facets.tex proof first builds its tree tangent supports with coordinates X,Z and limiting height X². For fixed small positive local split lambda, the ideal four-dimensional lifts (X,X²,Z_1,Z_2), omitting the source's final physical squared norm correction, already retain every prescribed tetrahedron: the same value/tangent system at lambda=0 and the interpolated strict residuals establish this, now with no squared-norm term to control. All supporting inequalities of these tetrahedra have quadratic coefficient one in X and are strict at every other intended vertex.

To extend to arbitrary n in this ideal model, use enough copies of the finite tree bank, translate their x-coordinates by jL while leaving the two transverse coordinates unchanged, and recompute the squared x coordinate. Each prescribed supporting functional in a copy is the quadratic old residual evaluated in its own translated abscissa. At a site in another copy, its leading term is (X+(l−j)L)² with coefficient one and other terms linear in this large horizontal value or bounded independently of L. One polynomially large L suffices since the original rational contact coefficients have polynomial magnitude by Cramer's rule. Therefore all prescribed facets retain strict separation from other copies. Delete surplus points in the final copy. Independence has the same upper bound from the original copy count.

For full simpliciality, perturb the independent parameters (X,Z_1,Z_2) on a sufficiently fine polynomial-denominator grid before recomputing X². Strict designated facet signs and distinct abscissas persist. For each 5-subset, its affine determinant as a polynomial in those independent coordinates is not identically zero (e.g. distinct X with Z_1=X³,Z_2=X⁴ give a Vandermonde). On a finite independent grid with more than a constant times N^5 choices per coordinate, the union bound from the multivariate polynomial zero count (proved by induction on the number of variables) shows some grid perturbation avoids all these finitely many bounded-degree determinant zeros. The perturbation is of inverse-polynomial magnitude, coordinates retain O(log N) bits, and the recomputed parabola keeps all vertices extreme. Hence this ideal bank is a simplicial parabolic-cylinder 4-polytope with the original designated facets and independence upper bound.

Applying section 3 gives another direct proof of the inscribed "almost every planar projection" result for the existing logarithmic independence rate, with complete face-lattice preservation of the ideal simplicial bank. This proof does not replace the separate actual 3D Delaunay-site strengthening and exact controls in c6-strict-convex-projection.

## 5. Exact finite controls

The standalone replay constructs small rational parabolic-cylinder banks, independently computes their entire facet inventory by every four-point cofactor support test, projectively transforms to the rational round cylinder, applies the unit-vector formula at a finite rational t, computes the complete actual inscribed inventory again, and checks exact equality. It additionally verifies ridge incidences and exact sphere norms, quantitative transverse thickness against each strict circle support margin, and strict supports after pullback from actual rational orthogonal projection frames satisfying the prescribed singular-value cutoff. This is an independent test of the full combinatorial-type transfer and the quantitative projection assertion, not a numerical assertion from the source model.
