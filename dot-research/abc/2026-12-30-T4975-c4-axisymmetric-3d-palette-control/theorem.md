# C4 — Independent actual 3D fixed-axisymmetric semiaxis palette control

This packet is an explicit real finite example for the general compact physical-pose palette theorem. The prescribed full semiaxes are exactly (1,1,2) in R³, so the shape orientation is an unoriented axis n∈S² with physical unit-radius score matrix Q(n)=I−3nn^T/4. There are no scale degrees of freedom whatsoever.

One actual rational 12-point stock supports six strict required ordinary ellipsoid traces, each with exactly five split microgaps among six chosen root-center positions. All six true witnesses use the same prescribed spectrum. No physical shape/axis of that spectrum, even with two different translations, can realize any two of those six masks. This is verified by exact real contraction boxes for existence and an exact homogeneous polynomial identity for global exclusion of same-axis guard realizations. It is not merely a local fit or numerical orientation separation.

## 1. Actual rational stock and pose root equations

Take the sphere stereographic p(t) with planar stereographic coordinates t,t⁵:
p_S(t)=(2t,2t⁵,1−t²−t^10)/(1+t²+t^10).
The reference ellipsoid boundary is p_0(t)=(p_S,1,p_S,2,2p_S,3). The physical curve used is
q(t)=(1+(t−1/2)^5) p_0(t).
It is rational, and the reference score has exactly order-five zero at the base. The five independent infinitesimal pose functions (three translations, two axis rotations) have invertible five-jet at t0=1/2, verified exactly. The replay chooses six distinct rational nearby centers t_i and takes both q(t_i−δ),q(t_i+δ) as actual labels. All 495 affine GP quadruples of this 12-point physical stock are independently verified exact.

For the homogeneous axis variable n=(x,y,z), let R=n·n and
Q_num(n)=a R I+(b−a)nn^T,   a=1,b=1/4.
For any nonzero real n the physical Q=Q_num/R has exactly eigenvalues (1,1,1/4); its semiaxes at radius 1 are (1,1,2). For any four of the center points (affine GP), solve the linear score equations for homogeneous quadratic forms L_num(n)∈R³ and C_num(n)∈R so that
F_num(p,n)=p^T Q_num(n)p+L_num(n)·p+C_num(n)
vanishes on those four points identically in n. This is just inverting their affine evaluation matrix. Dividing by R gives the unique true quadratic-affine score of that Q through those four points, with variable center and radius. A fifth score equality is another homogeneous degree-two equation.

The additional equality that its required actual squared radius is exactly 1 is the homogeneous degree-six equation
H_rad(n)= a^(-1) R ||L_num||² + (b^(-1)−a^(-1))(L_num·n)² −4(C_num+R) R² =0.
Indeed Q^(-1)=a^(-1)I+(b^(-1)−a^(-1))nn^T/R, and completing the square gives required squared radius (L_num/R)^T Q^(-1)(L_num/R)/4−C_num/R. Multiplication by 4R³ gives the stated equality. It remains an actual ellipsoid because Q≻0 and the just-fixed radius squared is one.

For each of the six five-root subsets, use its first four points to define F_num, its fifth vanishing condition, and the actual radius equation. Substitute the ordinary rational stereo orientation n=(2u,2v,1−u²−v²) (normalization immaterial to homogeneous equations). Obtain two exact rational polynomials in (u,v). A high-precision approximate root is only proposed; actual existence is certified by exact rational interval contraction:

* choose rational center x0=(u0,v0) of a small box with sup half-width h, invert the exact rational Jacobian J0 of the two polynomials at x0;
* let T(x)=x−J0^(-1)F(x);
* directly verify ||T(x0)−x0||∞≤h/2 and use rational coefficient derivative bounds to prove ||T'(x)||∞≤1/2 throughout the box.

Thus T maps the box to itself and is contracting, giving a unique exact real root there. For every actual stock label, the homogeneous score numerator has a certified strict sign throughout that whole box, using its exact polynomial value at x0 and a derivative bound. All requested signs are therefore valid at the true algebraic root, whose physical Q has the exact prescribed spectrum and radius squared one by its defining equalities. The witness masks have exactly their own five split microgaps and are distinct.

## 2. Exact global six-center homogeneous obstruction

To rule out a common shape for two of the five-root center sets, use their common four center points. For a fixed positive Q, through four affine-independent 3D boundary points there is only one affine score completion. Thus if it fits both five-root sets at physical radius 1, a single score through all six center points exists. We use a stronger quantitative identity for any potential shape fitting two slightly perturbed guard root sets.

Fix the first four original centers and define their F_num above. Let H1,H2 be its evaluation at the fifth and sixth centers, and H3=H_rad from that same through-first-four completion. These three homogeneous polynomials have degrees 2,2,6 respectively and rational coefficients. At these particular actual rational centers, their degree-eight Macaulay matrix has 45 rows, one per degree-eight homogeneous monomial in x,y,z, and 62 columns (all degree-six monomial multiples of H1 and H2, and six degree-two multiples of H3). Exact elimination produces the following three rational polynomial identities:
x^8=U_11 H1+U_12 H2+U_13 H3,
y^8=U_21 H1+U_22 H2+U_23 H3,
z^8=U_31 H1+U_32 H2+U_33 H3.
The degrees of U coefficients are (6,6,2). The replay constructs the actual coefficient combinations by first selecting an invertible 45-column minor modulo a prime, then fraction-free integer Gaussian elimination with the three right hand sides, and verifies all three exact identities coefficient-by-coefficient. In particular there is no common nonzero complex or real solution. Let Z be the largest among the three identities' sums of absolute coefficient magnitudes of their U polynomials. On ||n||₂=1, every monomial has magnitude at most 1 and some coordinate has magnitude ≥1/√3; hence
1/81 ≤ Z max(|H1(n)|,|H2(n)|,|H3(n)|).
The exact rational Z is retained in computation, not a numerical conditioning assumption.

## 3. Explicit arbitrary-translation guard residual bounds

The root parameters remain in [0,1], where the actual q(t) obeys coordinate sup norm bound M=4 and derivative coordinate bound D=154 (stereographic powers 1,5, reference longest semiaxis 2, radial factor and derivative bounds 2 and 5). Any fixed-size ellipse fitting any gap root has center coordinates bounded by C0=M+2=6. Its maximum eigenvalue Λ=1, minimum λ=1/4. For any original root center included in an actually realized guard trace, the ellipse score evaluated at that center is bounded in magnitude by
C_F δ,    C_F=2d Λ D(M+C0),
using the exact difference-of-quadratic-scores identity between it and the intervening real gap root.

Consider two different five-split masks realized by equal physical shape Q but potentially different centers. (The same normalized shape at this prescribed spectrum is exactly the same Q.) The actual scores F_A,F_B have identical quadratic term, so their difference is affine. At their four shared ORIGINAL center points their magnitudes are each ≤C_F δ even when the two actual score roots in a shared gap are different. Hence the affine coefficient vector of their difference is bounded in sup norm by 2 L_s C_F δ, where L_s is the maximum exact inverse infinity norm of any four-center affine evaluation matrix in the six-center stock. Consequently F_A is small on ALL six original centers, with common bound
E δ,    E=C_F [1+2 L_s(d M+1)].
Indeed the exclusive center of the other trace uses F_B and the affine difference bound.

Let L_0 be the exact inverse infinity norm on the chosen first four original centers. Replacing the affine completion of F_A by the reference-through-first-four completion (same Q) changes its coefficient vector by at most L_0 E δ in sup norm. Thus for unit n, the original H1 and H2 satisfy
|H1|,|H2|≤C1 δ,   C1=E[1+(d M+1)L_0].
On the original physical witness F_A, the radius-one identity is exact: l_A^T Q^(-1)l_A−4(c_A+1)=0. Its linear coefficient vector norm is ≤2dΛC0; changing the affine coefficients by sup L_0Eδ with δ≤1 gives, by the quadratic form difference bound,
|H3|≤C2 δ,
C2= d L_0 E (4dΛC0+d L_0 E)/λ +4 L_0 E.
Here H3 for the through-first-four completion agrees with that displayed radius expression at unit n. The bound uses the full fixed physical spectrum, not a free radius.

The replay sets C=max(C1,C2) and chooses exact dyadic δ small enough that Z Cδ<1/162, also ensuring all gaps disjoint and inside the curve interval. This contradicts 1/81≤Z max |H_j| for any possible shared orientation. Hence all 15 pairs of distinct requested guard masks require different physical axis shapes. No search over centers or axes was used to claim emptiness: the identities and all residual bounds cover them.

## 4. Exact native replay

Run `python3 replay.py` (standard Fraction, SymPy exact polynomial/integer DomainMatrix; mpmath supplies only candidate roots). Native exit 0. The six physical center-root choices are printed. The actual rational interval guard exponent is 183; the Macaulay coefficient height bound has max bit length 15253. All three degree-eight pure-monomial identities are reconstructed and exact verified after modular pivot selection and fraction-free integer elimination. The contraction root boxes have exponents 193 or 201, and every physical stock score is certified nonzero on its entire relevant box. There are six actual fixed-spectrum true ellipsoids, 72 exact strict label signs, 15 rigorously excluded common-axis pairs, and 495 actual affine-GP quadruples. The initial five-jet is exact. The native solver numeric approximations do not enter any claimed sign, root-existence or exclusion without an independent exact rational certificate.

The asymptotic general theorem gives the d=3 axisymmetric exponent d+s=3+2=5; this small actual stock is an independent finite physical and quantitative control rather than an experimental estimate of that exponent.
