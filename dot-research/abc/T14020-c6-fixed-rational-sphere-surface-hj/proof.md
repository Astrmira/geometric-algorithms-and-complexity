# Fixed rational two-dimensional sphere surfaces realize all Hales–Jewett facets in dimension at least five

## Theorem (actual inscribed stock, no off-surface perturbation)

For every fixed d≥5 define the polynomial embedding
Psi_d(x,y)=(y,x,xy,x²,x³,...,x^{d−3}) in R^{d−1}.
The powers range from 2 through d−3, inclusive, so there are exactly d−1 components. The first two coordinates make the parametrization injective and of differential rank two. Let S_d be its inverse-stereographic image in the unit sphere S^{d−1}:
S_d={ (2 Psi_d(x,y), ||Psi_d(x,y)||²−1)/(1+||Psi_d(x,y)||²): (x,y)∈R² }.
This is one fixed rationally parametrized semialgebraic two-dimensional smooth surface (not a surface depending on the Hales–Jewett dimension n or stock size).

For every n≥2 there is a full-dimensional simplicial d-polytope Q with a bijection of its d^n vertices with the words of [d]^n, all vertices rational and lying on S_d, such that every combinatorial line of HJ(d,n) is exactly a d-vertex facet of Q. In particular the weak facet chromatic numbers of rational inscribed polytopes on this fixed surface are unbounded and the transversal ratios tend to 1. Moreover the marked facets come from genuine strict empty circumspheres of the physical (d−1)-dimensional stock Psi_d(x,y). No auxiliary vertices, unrestricted ambient perturbation, or varying defining surface are used.

As usual a combinatorial line has d words obtained by fixing some coordinate positions and letting every remaining nonempty set of wildcard positions take simultaneously the common value 1,...,d. The restriction n≥2 ensures the total vertex count is at least d+1, which is necessary for a full-dimensional d-polytope with this bijection. A single d-label line (n=1) can be embedded as a simplex facet using an extra site on the same surface, but it cannot alone be the full d-polytope's vertex set.

## Context and distinction

Dobbins and Lee, Polytopes with large transversal ratio, arXiv:2603.16298v1 (17 March 2026), https://arxiv.org/html/2603.16298v1 , Theorem 2.2 and Section 2.2, construct real d-polytopes for d≥5 with all HJ(d,n) line facets, using the five-dimensional affine Veronese map, a square-root perturbation to a parabola, extra coordinates for d>5, and a final generic ambient perturbation. Their Theorem 2.1 recalls the density Hales–Jewett theorem. Here we reuse and explicitly attribute the planar line embedding and square-root perturbation. The new physical bridge is to convert the entire support family to lower **Euclidean norm-square** supports on one fixed low-dimensional polynomial surface, with all genericity obtained intrinsically on it. This gives the stronger rational inscribed and fixed-surface realization in every d≥5. It does not resolve d=4, nor prove the C6 polynomial-rate improvement even in d≥5.

## 1. Strict plane line model (Dobbins–Lee)

Choose planar rational vectors V_i with positive x-components, i=1,...,n, so that the points
p_sigma=sum_i sigma_i V_i, sigma∈[d]^n
are distinct, have distinct positive x-coordinates u_sigma, and no combinatorial line's affine carrier contains another label. Such a choice exists by finite genericity. For clarity, a line can be written in the abstract parameter space as b+t s, where s is the nonempty wildcard indicator and b is zero in the wildcard positions and the fixed labels elsewhere. For an outside word sigma, c=sigma−b is not proportional to s. Otherwise outside fixed positions agree and all wildcard entries equal a common digit, which is precisely membership in the line. The determinant det(sum_i c_i V_i,sum_i s_i V_i) is therefore a nonzero polynomial in the V_i: some coefficient of det(V_i,V_j) is c_i s_j−c_j s_i≠0, and setting the other vectors to zero exhibits a nonzero evaluation. Each equality of two x-coordinates is likewise a nonzero linear polynomial. Their finite set of zero loci cannot cover the open domain of positive x-components; choose rational parameters there. The x-coordinate of every input label is then positive, and the carrier for each line has finite slope.

Write the original carrier of L as v_0=a_L u+b_L. For a small common real epsilon>0 apply the Dobbins–Lee planar perturbation
(u,v_0) → (u,v=v_0+sqrt(epsilon u)).
On every label of L this gives the exact equation
f_L(u,v)=(v−a_L u−b_L)^2−epsilon u=0.
For every other label, f_L is strictly positive when epsilon is sufficiently small, since at epsilon=0 it is the square of a nonzero line residual. A single positive epsilon suffices for all the finitely many comparisons. We choose it and retain this perturbed planar stock for the next step.

## 2. Intrinsic feature rank on each perturbed line

Define the normalized projected feature coordinates
A(u,v)=(v,u,uv,u²,u³,...,u^{d−3}) ∈ R^{d−1}.
On the labels of L, v=a_L u+b_L+sqrt(epsilon) sqrt(u). Thus the homogeneous coordinate functions
(1,v,u,uv,u²,u³,...,u^{d−3})
span exactly the functions
1, sqrt(u), u, u^{3/2}, u², u³,...,u^{d−3}.
Indeed v−a_L u−b_L recovers the nonzero multiple of sqrt(u), and uv−a_L u²−b_Lu recovers the same multiple of u^{3/2}; the other powers are present unchanged. There are d functions, with distinct real exponents, and all u>0. They form a Chebyshev system: set u=e^t, divide any nonzero combination of finitely many exponentials by the exponential of its smallest active exponent, differentiate, and induct using Rolle's theorem as in the elementary exponential Vandermonde proof. The resulting derivative has one fewer active exponential and at most that number minus one distinct real zeros, so the original combination has at most the number of active exponentials minus one distinct zeros. Consequently the determinant evaluation at the d distinct u-values of this line is nonzero. In particular the d points A(u,v) for the labels of L are affinely independent.

This choice of additional ordinary powers of u is explicit and uses no independent coordinate variables attached to individual labels, even for d>5.

## 3. Norm-square replaces the missing Veronese coordinate on a fixed surface

For a common small positive lambda take the physical stock
P_lambda(u,v)=Psi_d(lambda u,v)
=(v,lambda u,lambda uv,lambda²u²,lambda³u³,...,lambda^{d−3}u^{d−3}).
These are points on the fixed surface Psi_d, regardless of lambda. The invertible diagonal linear map dividing the respective positive powers of lambda sends them to the projected feature A(u,v). The true squared-norm height of this physical stock, expressed in the original parameters, is
h_lambda=v²+lambda²u²+lambda²u²v²+sum_{k=2}^{d−3}lambda^{2k}u^{2k}.
It tends to v² uniformly on the finite stock as lambda→0.

Fix a line L. By Section 2, there is a unique affine plane graph ell_{L,lambda} over A through the d corresponding heights h_lambda. Its affine coefficients depend continuously on lambda down to lambda=0 because the normalized interpolation matrix is independent of lambda and invertible. At lambda=0 the graph is exactly
ell_{L,0}=v²−f_L(u,v)
=2 a_L uv+2 b_L v−a_L² u²+(epsilon−2a_L b_L)u−b_L²,
which is an affine function of A. This identifies the missing coordinate precisely: y² is supplied by the leading actual norm-square height, with coefficient +1 suitable for a lower facet. Therefore for every outside label,
h_lambda−ell_{L,lambda} → f_L>0.
Taking one sufficiently small positive rational lambda makes these residuals positive for every line and outsider simultaneously. In the physical coordinate system the normalized affine plane is still an affine plane since diagonal scaling is invertible. The strict support equation has form ||P||²−ell_phys(P)=0. Completing the square gives a Euclidean sphere through those d distinct affinely independent sites, with positive radius (radius zero would admit only a single contact). Every other site is strictly outside this sphere. Hence every HJ line is a genuine strict lower Delaunay simplex facet for the true norm-square lift, not just a face in an independent artificial lift.

This step is not a limit-only realization: for each finite n choose one actual sufficiently small positive rational lambda, and thereafter keep the same fixed polynomial surface.

## 4. Rational intrinsic perturbation and full simpliciality

The preceding chosen parameters may have irrational v entries due to square roots. We now perturb actual input pairs (x,y) on the parameter plane of the fixed Psi_d surface, without moving any point off it.

All required projected contact determinants and strict sphere residual signs are open conditions on the finite set of input pairs. They hold at the above stock. Distinctness is also an open condition, so there is a nonempty open neighborhood in the product of all label parameter planes where they all persist.

To obtain full affine general position of the true lifted stock in R^d, observe that the d+1 polynomials
1, y, x, xy, x²,...,x^{d−3}, ||Psi_d(x,y)||²
are linearly independent. The first d are distinct monomials; the last contains x²y² with nonzero coefficient, a monomial absent from their span. Thus for any d+1 selected label slots, the determinant of their evaluations as a polynomial in the 2(d+1) free parameters is not identically zero. To see this directly, the evaluation vectors of linearly independent functions span R^{d+1}; otherwise a nonzero linear functional annihilating all evaluation vectors would give a functional dependence. Hence one can find d+1 evaluations forming an invertible matrix. The finite product of these nonzero determinant polynomials over all (d+1)-subsets is nonzero and cannot vanish throughout a nonempty open set. Its nonvanishing locus is open dense. Rational parameter tuples are dense in it, so choose all x,y rational within the open neighborhood of required supports and outside every determinant zero set.

Now the lifted stock is full-dimensional (there are d^n≥d+1 labels), in general affine position, with all designated d-label lower facets strictly exposed. Its inverse stereographic image lies on S_d by definition and is rational. In homogeneous coordinates, (1,P,||P||²) is transformed invertibly linearly to (1+||P||², 2P, ||P||²−1), then normalized by the positive first entry. This preserves strict supporting hyperplane side conditions and affine independence of the facet label sets. Every image point is a vertex because all distinct unit-sphere points are strictly exposed individually by their own normal. The d+1-minor general position condition transfers, so every actual facet is simplicial. All designated combinations remain simplex facets. This proves the theorem.

## 5. Consequences and exact intrinsic-dimension threshold for d≥5

The facet-independent subsets of Q contain no HJ(d,n) line. The density Hales–Jewett theorem (Furstenberg–Katznelson; Theorem 2.1 of the cited Dobbins–Lee paper) implies that the maximum such relative size tends to zero for fixed d and n→∞. Thus alpha(Q)/d^n→0, equivalently the transversal ratio tends to one, and the weak facet chromatic grows without bound.

Combine this with the preceding o-minimal curve decomposition theorem: on a fixed definable family of fibers of dimension ≤1, all full-dimensional simplicial d-polytopes d≥3 have a bounded weak facet coloring and alpha≥cN. Define the minimal tame intrinsic supporting dimension to be the least k such that there is a fixed o-minimal definable family of subsets of S^{d−1} with all fiber dimensions at most k, on whose fibers actual inscribed simplicial polytopes have sequences alpha/N→0. Our fixed rational surface is itself such a family with no parameters. Therefore the minimum is exactly two for every d≥5. The lower bound uses the same fixed-family quantifier and excludes varying curves of bounded definable format. In d=4 the current monograph supplies the ambient sphere S³ as an upper bound of three; our theorem gives the lower bound two; the remaining 2-versus-3 threshold is open. The same minimal-dimension statement is true for not-necessarily-inscribed stocks in d≥5, since the upper already holds inscribed.

The proof does not convert the density Hales–Jewett rate to a polynomial rate. The HJ line hypergraph itself has structural limitations for polynomial independence; this is a clean different result about the minimal geometric complexity of stock support.

## 6. Exact native controls

The standalone check.js constructs plane HJ embeddings with explicit rational/integer V_i, approximates the square-root perturbation with exact integer square roots on a fine rational grid plus a tiny deterministic rational jitter, and evaluates the actual physical stock on the fixed Psi_d surface with rational lambda. It performs exact fraction-free determinant tests for projected contact independence, true empty spheres, and the projective sphere determinant sign. All sphere homogeneous identities are also checked.

Banks:
* d=5,n=2: N=25, 11 HJ lines, 11 actual contact determinants, 220 strict outside comparisons plus independent sphere-transform sign checks, all 25 unit-sphere identities, and all 177,100 lifted six-point determinants nonzero. This is a full explicit simplicial physical rational witness.
* d=6,n=2: N=36, 13 lines, 390 strict outside and projective comparisons, 36 sphere identities.
* d=5,n=3: N=125, 91 lines, 10,920 strict outside and projective comparisons, 125 sphere identities.

For the latter two finite control banks we verify all marked facets strictly, not the enormous full general-position census; the general simultaneous rational perturbation argument above supplies complete simplicial stock existence. All fixed-surface formulas and exact input scales are in check.js and control.json. Run node check.js for replay. The finite control data is not an asymptotic experiment substituting for the theorem.

## 7. Scope boundary d=4

For d=4 the available coordinates of Psi would be just (y,x,xy). The limiting lift y² lacks x², which is indispensable for generic squared-line supports with varying slopes. This specific proof cannot pass that coordinate threshold. The original C6 four-dimensional high-transversal result uses an unrelated hierarchical actual 3D construction, and no conclusion about the fixed two-dimensional surface case follows. The minimal tame dimension distinction is a natural unresolved structural question in d=4.
