# C6: Five Hales–Jewett grid lines obstruct a four-dimensional linear Veronese projection, even after generic first-order perturbation

## Scope and relationship to published problem

Dobbins and Lee, *Polytopes with large transversal ratio*, arXiv:2603.16298v1, Section 2.2, Steps 1–3 (https://arxiv.org/html/2603.16298v1), use the planar quadratic Veronese map
[
\nu(x,y)=(x^2,xy,y^2,x,y)
]
and then perturb y by a multiple of the square root of x to make combinatorial-line contacts into facets in dimension five. Their Conjecture 1.4 concerns the unrestricted dimension-four transversal ratio. The following result rules out a particular direct linear dimension-reduction mechanism, including stock-dependent projections. It does NOT settle their conjecture, rule out nonlinear embeddings, or disprove arbitrary four-dimensional realizations of HJ(4,2). Exposing the four selected points is weaker than making them an affinely independent tetrahedral facet; impossibility for exposure therefore suffices.

Let G={−3,−1,1,3}², and mark five four-point sets: the inner rows y=j, inner columns x=j for j=±1, and the diagonal y=x. All five are combinatorial lines of HJ(4,2) under the increasing affine relabeling of digits. Any nondegenerate affine image of G is equivalent because affine changes of plane coordinates act invertibly and affinely on the five-dimensional Veronese image. Extra stock points outside this 16-point grid cannot help exact exposure.

**Theorem A (unperturbed).** There is no affine map from R⁵ to R⁴ (including rank-deficient maps) such that each of these five four-point sets is an exact exposed face of the image of ν(G), meaning an affine score vanishes on its marked labels and is strictly positive on every other label. In particular, any additive planar HJ drawing with two linearly independent coordinate vectors contains such a grid and its unperturbed quadratic Veronese lift cannot preserve all lines under any affine projection to dimension four.

**Theorem B (first-order robustness).** For each p in G fix actual points X_p(t) in R⁵ satisfying
X_p(t)=ν(p)+t h_p+o(t) as t→0⁺,
where h_p is arbitrary. Write h^{x²}, h^{y²} for the corresponding coordinate components. Define four real linear functionals of this perturbation jet:
- the row third differences R_j=Σ_i λ_i h^{y²}_{(x_i,j)}, j=±1;
- the column third differences C_j=Σ_i λ_i h^{x²}_{(j,x_i)}, j=±1;
where x_i=−3,−1,1,3 and λ=(−1,3,−3,1).

If arbitrarily small positive t admit affine maps R⁵→R⁴ preserving all five exact exposed sets, at least two distinct members of {R_−1,R_1,C_−1,C_1} must be zero. Consequently if at most one is zero, then for all sufficiently small positive t no such map exists, even if the map varies arbitrarily with t. These four functionals have independent coefficients (disjoint support within each coordinate, and different coordinates for rows versus columns), so escaping first-order jets belong to a union of six codimension-two linear subspaces. This is a necessary condition, not sufficiency even on those subspaces.

**Corollary C (the square-root shear).** For any fixed nondegenerate additive planar drawing of HJ(4,n), n≥2, with every original x-component strictly positive and at least two linearly independent coordinate vectors, the actual square-root shear in Dobbins–Lee, followed by ν and by an arbitrary stock- and perturbation-dependent affine map to R⁴, fails to preserve all marked HJ lines for every sufficiently small positive shear parameter. This is a finite local obstruction, not an asymptotic fixed-feature claim.

## 1. Annihilator, exact line factorization, and sign cones

Affine scores of any affine image of R⁵ in R⁴ pull back to a linear space of affine functions of dimension at most five containing constants. There is a nonzero functional annihilating that space and constants. Written as a functional on quadratics via ν, it has the form
Φ(Ax²+Bxy+Cy²+Dx+Ey+F)=α A+β B+γ C+δ D+ε E .
The five coefficients α,β,γ,δ,ε are real and not all zero. Note that the cross coefficient here is the actual coefficient of xy, without a hidden factor of 2.

Any nonzero quadratic vanishing at four distinct collinear points must be L L′, with L the affine linear line equation and L′ an affine linear polynomial. Indeed its restriction to the line is a univariate polynomial of degree at most two with four zeroes, and polynomial division by the linear line equation has a zero remainder. This includes the possibility that L′ is constant, but such a constant cannot give the required two-sided signs on the five interior grid lines. We will use both strict positive and weak nonnegative off-line signs; the latter are necessary for limits.

For a row L=y−j, j=±1, require L L′≥0 at all off-row grid labels. At each common x, the values of L′ on the immediately neighboring rows y=j±2 must have the corresponding weak opposite signs. Their difference is four times its y coefficient, so that coefficient is nonnegative. If it is zero, both values must be zero for every x, hence L′ is identically zero, impossible. Thus normalize the coefficient to 1 by positive scaling. Then
L′=u x+y−j+v,  |v|+3|u|≤2 .
The same inequality is strict when all off-row signs are strict. Conversely these bounds give the required signs at every off-row point, but only necessity is used. The annihilator equation is
γ−2εj+(β−δj)u+εv=0.                         (1)
It follows that
|γ−2εj|≤2 max(|β−δj|/3,|ε|).               (2)
For strict signs the bound is strict unless both sides are zero.

For a column x=j exchange x and y, and correspondingly α↔γ and δ↔ε. Thus
|α−2δj|≤2 max(|β−εj|/3,|δ|).               (3)
Again strict unless both sides zero when all off-column signs are strict.

For the diagonal let L=y−x. Consider opposite-side grid points obtained by exchanging x,y. Nonnegativity forces the coefficient of y−x in L′ to be nonnegative. If it vanishes, L′ is an affine function only of x+y, which must vanish at each of at least two distinct common sums of off-diagonal opposite pairs. It is then identically zero. Normalize to coefficient 1. Write
L′=y−x+u(x+y)+v.
Grid points with y−x=±2 and x+y=±4 give
|v|+4|u|≤2 ,
strictly for strict off-diagonal signs. The annihilator equation is
α−2β+γ+(γ−α)u+(ε−δ)v=0,
hence
|α−2β+γ|≤max(|γ−α|/2,2|ε−δ|).              (4)
with the same strictness convention. These are necessary under weak and strict exposure, including degeneracies of the projected stock.

## 2. Forced weak lines and a two-defect lemma

For weak exposures call row j **forced** if γ=0, ε≠0, and |β−δj|<3|ε|. In (1) the required absolute value is then 2|ε|. The linear objective over |v|+3|u|≤2 can attain that value only at u=0 and v=2j, because the v coefficient per budget strictly exceeds the u coefficient per budget. Thus the row's only possible normalized factor is L′=y+j, and its entire quadratic is y²−1. In particular it cannot have strict off-line signs, since the other inner row also vanishes. Similarly, if column j is forced (α=0, δ≠0, |β−εj|<3|δ|), its quadratic is a positive multiple of x²−1.

**Lemma.** Every nonzero annihilator Φ allowing weak nonnegative off-line supports for all five sets has at least two distinct forced inner rows or columns.

Proof. Suppose at most one of the four inner rows and columns is forced. If γ≠0 choose j maximizing |γ−2εj|, so its value is |γ|+2|ε|>2|ε|. Then (2) forces the first maximum branch. If γ=0, ε≠0, at least one row is unforced, and its first maximum branch is at least the second. If γ=ε=0 the following estimate is automatic. In all cases
|γ|+2|ε|≤(2/3)(|β|+|δ|).
Similarly, since at least one column is unforced when necessary,
|α|+2|δ|≤(2/3)(|β|+|ε|).
Let b=|β|, A=|α|+|γ| and s=|δ|+|ε|. Sum:
A+(4/3)s≤(4/3)b.                           (5)
If b=0 then all five coefficients vanish, impossible. Thus b>0 and 0≤s≤b.

Equation (4) implies
2b−A ≤ |α−2β+γ|
       ≤ max(A/2,2s) .
Using (5),
2b−A ≥ (2/3)b+(4/3)s,
A/2 ≤ (2/3)b−(2/3)s .
If 0<s<b, both A/2 and 2s are strictly less than this lower bound: respectively by at least 2s and (2/3)(b−s). Contradiction.

If s=0, equality requires A=4b/3. The individual row and column bounds force |α|=|γ|=2b/3. Equality in |α−2β+γ|≥2b−A also forces α and γ to have the same sign as β, so α=γ. But then the actual right side of (4) is zero, incompatible with |α−2β+γ|=2b/3>0.

If s=b, (5) forces α=γ=0. The two individual bounds become 3|ε|≤b+|δ| and 3|δ|≤b+|ε|, giving |δ|=|ε|=b/2. Equation (4) then forces |ε−δ|=b, so their signs are opposite. Choose j=±1 such that δj has the sign of β: |β−δj|=b/2<3|ε|. This is a forced row. Choose k=±1 such that εk has the sign of β: it is a forced column. This contradicts at most one forced line. QED.

Strict exposure permits no forced lines, completing Theorem A. Importantly the lemma is NOT a classification of the full weak feasible cone. In particular weak certificates with extra zeros do exist. One explicit weak family is (α,β,γ,δ,ε)=(0,2,0,1,−1) or its reflected version with δ,ε reversed. The row and column polynomials y²−1 and x²−1, and the diagonal polynomial (y−x)(y−x−2), are weakly nonnegative and annihilated for the first choice. The checker also finds other weak coefficient shapes. None is a strict exposure certificate.

## 3. Perturbations and the independent third-difference obstruction

Assume, contrary to Theorem B's necessary condition, that some sequence t_n→0⁺ has all five exact exposed sets under affine projections. For each n choose an annihilator of norm one on the five nonconstant coefficient coordinates. For each of the five supports pull back an affine function of R⁵, normalize its full six coefficients (including constant) to Euclidean norm one, and retain the orientation positive on outsiders. These six-vectors and the annihilators lie on compact unit spheres. Passing to one common subsequence they converge, with nonzero limits by normalization.

The limits vanish on the original four contacts and have weak nonnegative outsider signs, since X_p(t)→ν(p). The limit polynomials are genuinely nonzero and still annihilated by the common nonzero limit functional. Apply the lemma to get at least two forced lines. For each forced row y=j, its limiting affine score is a positive scalar multiple of the y² coordinate minus 1. For a forced column it is x² minus 1.

Consider a forced row. For its sequence of normalized affine scores q_n on R⁵, the combination of evaluations Σ_i λ_i q_n(ν(x_i,j)) is identically zero for each n, since the restriction to that row is a polynomial of degree at most two in x_i. On the perturbed row every q_n(X_(x_i,j)(t_n)) is zero, by the exact contacts. Subtract and divide by t_n. Because q_n are affine with convergent bounded coefficients and X_p(t_n)=ν(p)+t_n h_p+o(t_n), the limit gives
0=Σ_i λ_i (linear part of q*)·h_(x_i,j) = c R_j
with c>0. Hence R_j=0. The same calculation gives C_j=0 at every forced column. Thus at least two of the four independent third-difference functionals vanish. This proves Theorem B, including its quantifier over all arbitrarily varying projections. No limit strictness is assumed and no uniform margin is needed.

## 4. Square-root shear

In an additive planar HJ drawing choose two independent coordinate vectors v_1 and v_2 and fix the other digits. After the invertible affine coordinate change taking their 4×4 grid to G, the original x-coordinate is c+a x+b y, where a,b>0 and the expression is positive throughout G. The original upward shear, for t equal to the positive square root of the Dobbins–Lee parameter, becomes
p(t)=p+t sqrt(c+a x+b y) w,
where w is a nonzero vector with a w_x+b w_y=0. Therefore w_x and w_y are nonzero. Apply ν; the first-order y² coordinate on the row y=j is
h^{y²}_{(x,j)}=2j w_y sqrt(c+a x+b j).
On an inner column x=j the first-order x² coordinate is
h^{x²}_{(j,y)}=2j w_x sqrt(c+a j+b y).
Each third finite difference is nonzero. Indeed sqrt(z) has strictly positive third derivative 3/(8 z^{5/2}) on (0,∞); composing with an affine function of positive slope preserves strictly positive third derivative. Equally spaced third finite differences equal the integral of that derivative over a threefold positive step interval, hence are strictly positive before multiplication by the nonzero prefactor. Positivity on the entire relevant interval follows from positivity at the grid endpoints and affine dependence. This contradicts the necessary zero conditions of Theorem B and completes Corollary C. A planar drawing with only one independent coordinate direction is not covered by this corollary; it also is not the generic noncollinear line drawing in the cited theorem.

## 5. Controls and scientific boundary

The standalone Node.js checker enumerates all 17⁵ integer coefficient five-tuples in [−8,8], testing necessary weak/strict sign bounds exactly with integer arithmetic. It confirms at least two forced lines in every nonzero weak-surviving tuple; the strict and the forced-derivative-relaxed necessary systems admit only the zero tuple. It also evaluates explicit weak quadratic examples at all 16 sites and controls the analogous third differences of a cubic perturbation using exact integers. Those bounded controls supplement the analytic proof, which applies to arbitrary real coefficients, arbitrary o(t) errors, and projections varying without continuity.

This result rules out one tempting four-dimensional escape: project the five-dimensional Veronese construction, before or after a sufficiently small generic shear, while keeping all line contacts. It is not a general prohibition of the convex realization of HJ, four-dimensional high transversal ratio, or alternative constructions on different embeddings. A genuinely nonlinear 4D embedding, a singular specially tuned perturbation jet, or nonlocal geometric architecture is logically untouched; even vanishing derivative functionals are not claimed sufficient. The external Dobbins–Lee Conjecture 1.4 and our stronger polynomial α suppression both remain open.
