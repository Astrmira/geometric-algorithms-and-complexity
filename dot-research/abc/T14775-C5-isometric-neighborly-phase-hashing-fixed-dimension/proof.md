# Isometric strict-neighborliness by phase hashing: polynomial dimension independent of the ambient spherical radius

## Theorem
Let q:M→R^D be a smooth Riemannian isometric embedding, for a smooth manifold M, and r≥1. If M is compact, then for every prescribed ε>0 there is a smooth strictly r-neighborly isometric embedding of M on an ambient sphere of radius less than ε in dimension
   2r(rD+1)+2D.
The same result holds for noncompact M when q has constant norm, with target dimension
   2r(rD+1)+3D.
This dimension is independent of ε. Thus for the standard sphere, torus and Euclidean space in intrinsic dimension k, use the preceding constant-norm base embeddings with D≤3k to obtain explicit isometric strict neighborliness in O(r²k) dimensions, independent of how small an ambient sphere is requested.

In each case the previous actual cap-to-ball identity gives, for every prescribed R>0, a bounded isometric strict-neighborly embedding in this fixed number of dimensions realizing every at-most-r subset of every finite stock as the exact strict trace of a true ordinary ball of radius exactly R (use ε<R). This is an improvement over the earlier tensor degree construction, whose ambient dimension increased with inverse radius. It proves no dimension-optimality claim and does not imply anything about free H(16,3).

Terminology and original existence problem: Kalai–Wigderson 2008 Problem 4, DOI 10.1007/s00454-008-9065-y, PDF p5; the explicit constant-norm constructions for R^k, T^k and S^k and the precise Riemannian/ambient-chord interpretation are in T14760. The metric below is the induced first fundamental form, not ambient straight-line distance. The same proof of positive support as a trigonometric polynomial is unrelated to a claim of universal linear-in-r dimension; the bound is quadratic in r. Priority is not claimed.

## 1. Exact finite universal phase rows

For m=rD+1, choose row vectors a_i∈R^D, i=1,…,m, satisfying:
   for every v∈R^D\{0}, at most D indices have a_i·v∈2πZ.       (1)
Such a family is explicitly possible without probabilistic genericity. Fix the transcendental t=e^{−1}>0, and set
   (a_i)_j = t^{2^{(i−1)D+j−1}},   j=1,…,D.
For a chosen D-row submatrix, every determinant monomial corresponds to a different set of D entries, one per row and column. The exponent of t is the sum of the distinct powers of two attached to those entries. Binary uniqueness makes all these exponents different; their coefficients are ±1. The determinant is a nonzero integer polynomial at the transcendental t, hence is nonzero.

For a chosen (D+1)-row set I and any nonzero integer vector n∈Z^{D+1}, expand det([A_I|n]) along its last column. Monomials from minors omitting distinct rows involve different sets of entries, so their exponent supports are disjoint by the same binary argument. Within each minor all exponents are distinct. At least one n_i is nonzero, so the determinant polynomial is again nonzero and does not vanish at t. If A_I v=2πn for nonzero v, then n≠0 by full column rank, and n is in the real column span of A_I, contradicting that determinant. This proves (1); it holds for every v simultaneously and needs no approximate numerical checks.

Multiplying all rows by any nonzero L preserves (1), since it applies to Lv.

## 2. Fourier feature support of every selected r-set

For each phase θ_i(z)=L a_i·z and each harmonic j=1,…,r, include the real coordinate pair
   (cos(jθ_i(z)), sin(jθ_i(z))).
Every one of these pairs will be given a nonzero scale in the metric construction below.

For a selected list of s≤r distinct manifold points x_1,…,x_s consider
   P_i(x)=∏_{l=1}^s [1−cos(L a_i·(q(x)−q(x_l)))].
Each factor is nonnegative, and each P_i is a trigonometric polynomial of degree at most s in the single phase θ_i(q(x)), with constant term and first s cosine/sine harmonics. This follows immediately by expressing the cosines as linear combinations of e^{±iθ} and multiplying; all frequencies lie between −s and s. It therefore is an affine function of the i-th feature block with its nonzero scales reversed into coefficients.

At every selected point each P_i=0. At any outsider x, each nonzero vector q(x)−q(x_l) can cause cosine equal to 1 for at most D indices by (1). The union of such bad indices over s selected labels has size at most sD≤rD<m. For at least one remaining phase row all factors are strictly positive, so
   P(x)=∑_{i=1}^m P_i(x)>0
at that outsider. Thus the Fourier feature map has exact supporting affine forms for every selected s≤r labels on the whole manifold. This proof never assumes different selected phases or nonperiodic behavior row-by-row; multiple rows enforce global strictness.

The collection of first harmonic phase pairs also separates any two distinct manifold points: if they all coincide, every index satisfies (1) for their nonzero q difference, impossible since m>D. It follows that the Fourier map is globally injective.

## 3. Exact induced metric and arbitrary small constant image norm

Define the positive-definite D×D matrix
   G=(∑_{j=1}^r j²)∑_{i=1}^m a_i a_i^T.
It is positive definite since any D rows are linearly independent. Choose a coefficient β≥0 as follows. For compact M choose β=0. For noncompact M with constant-norm q, choose β>0 sufficiently small and include the extra base block β q; this guarantees a topological embedding through the continuous inverse of q even if phase recurrence could otherwise obstruct topology on a noncompact image. Require β²<1/2. Choose c>0 so small that
   B=(1−β²) I_D − c²G
is positive definite, and write its orthonormal eigendecomposition B=∑_{l=1}^D λ_l e_l e_l^T, λ_l>0.

Define F_L(q(x)) by the following orthogonal coordinate blocks:
- β q(x) if β>0;
- for all i≤m,j≤r, amplitude c/L times the phase pair (cos(j L a_i·q(x)), sin(j L a_i·q(x)));
- for l≤D, amplitude sqrt(λ_l)/L times the correction pair (cos(L e_l·q(x)), sin(L e_l·q(x))).

Every scaled harmonic pair contributes the derivative metric c²j² (a_i·dq)², since the sine/cosine derivatives' squared coefficients sum to one. Its contribution is independent of L. Every correction pair contributes λ_l (e_l·dq)². Together with β²||dq||² the sum is
   dq^T (β²I+c²G+B) dq = ||dq||² = g_M.
This holds for all tangent pairs (by polarization as well as squared lengths). Thus F_L is an isometric immersion. It is injective by the first harmonic blocks. Compactness of M makes it an embedding in the compact case. In the noncompact case the βq coordinate makes the inverse continuous on the image, and the isometric immersion assures a smooth embedding.

Every phase and correction pair has constant squared norm its amplitude squared. Consequently with β=0 (compact case)
   ||F_L||² = [mr c²+tr B]/L².
With β>0 and constant ||q||=ρ,
   ||F_L||² = β²ρ²+[mr c²+tr B]/L².
In the latter case first choose β so β²ρ²<ε²/2; in both cases then choose L arbitrarily large to make the remaining term sufficiently small. This makes the ambient spherical radius <ε without changing the number of features. The positive scales preserve the supporting affine forms of §2, which ignore the correction and optional base blocks. The claimed dimensions follow.

For R^k with properness required instead of a bounded image, one may again add a scaled linear coordinate block as in the previous tensor theorem. The intended bounded constant-norm result does not impose properness for the noncompact source.

## 4. Actual fixed-radius balls

For a constructed image of ambient spherical radius ρ'<R about zero, normalize any strict supporting form to b−u·y, ||u||=1. Select
   α=b+sqrt(b²+R²−ρ'²)>0.
On this ambient sphere,
   ||y−αu||²−R²=2α(b−u·y).
Hence the genuine ordinary closed ball of radius exactly R with center αu touches exactly the selected manifold points and excludes all the others strictly. On any finite stock, decrease α slightly while retaining R and α>0: the cap threshold (ρ'²+α²−R²)/(2α) strictly increases in α (derivative >0 when R>ρ'), so all selected labels move strictly inside and all other finite labels remain outside by their positive margins. Thus every selected s≤r set of any finite stock is an actual exact strict radius-R ordinary ball trace. The whole continuous manifold statement uses closed contacts; an open ball cannot contain isolated selected points on a continuous manifold without some neighborhood.

The polynomial ambient dimension is independent of the prescribed R even when R→0; coefficients/frequencies vary and may be very large. No frequency cap, condition number, or practical numerical regularity is asserted.
