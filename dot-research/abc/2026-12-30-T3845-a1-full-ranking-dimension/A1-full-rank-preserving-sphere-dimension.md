# A1/A5 preserving all per-source distance rankings forces spherical symmetry; monotone harmonic construction and stronger low-dimensional lower bounds

## Scope and results

Fix d>=2, source directional sphere S^{d-1}, 0<alpha<pi/3. Consider a continuous unit map Phi into R^D required to preserve the ENTIRE distance ranking at every fixed source direction x, i.e. for all y,z it preserves the sign of

    x·y-x·z

as the sign of Phi(x)·Phi(y)-Phi(x)·Phi(z), including equalities. Also require the one exact calibrated threshold

    sign(x·y-cos alpha) = sign(Phi(x)·Phi(y)-1/2).

A1 search decisions often need whole rankings, not merely the single-source strict threshold table. The previous non-invariant smooth patch construction gives logarithmic dimension for one threshold, but that bound does NOT preserve all ranks.

New results:
- Any such continuous full-rank-preserving unit map has a ROTATIONALLY INVARIANT, strictly monotonically increasing inner-product kernel K(t).
- A monotone harmonic construction exists with D=O_d(alpha^{-(d-1)}), preserving all ranks and the calibrated threshold exactly.
- In d=2 the sharp full-rank dimension is Theta(1/alpha), notably larger than the logarithmic dimension for one threshold. In d=3 we prove the stronger new lower D=Omega(alpha^(-3/2)) and upper O(alpha^-2); in general d>=4 the prior invariant lower Omega(alpha^{-(d-2)}) applies. Sharp full-ranking dimensions beyond d=2 are not claimed.

This concerns continuous unit direction maps and every source on the full sphere, not a finite stock or only its nearest winner. No claim is made that any monotone rank relation transfers arbitrary unequal-radius hyperbolic navigation.

## 1. Full per-source rank forces isotropy

For each fixed x, preservation of all same-angle ties says Phi(x)·Phi(y)=F_x(theta), where theta=angle(x,y). Strict ranks make F_x strictly decreasing in theta. Symmetry says F_x(theta)=F_y(theta) whenever angle(x,y)=theta.

For d>=3, fix 0<theta<pi. The graph on S^{d-1} joining exactly angular separation theta is connected in the finite-path sense. In fact two directions x,z separated by a sufficiently small positive angle phi can be joined via one intermediate y with equal angle theta to both: write x,z=m cos(phi/2) +/- n sin(phi/2) for orthonormal m,n. Choose y perpendicular to n with m·y=cos(theta)/cos(phi/2), possible because |cos(theta)|<cos(phi/2) for phi small enough, and an orthogonal complement to m,n has dimension at least one. Every two points are joined by a finite sequence of such short arc increments, hence by theta-edges. So F_x(theta) is independent of x.

For d=2 use the usual circle angular rotation. If theta/(2pi) is irrational, repeated rotation by theta has a dense orbit, and x->Phi(x)·Phi(rotation_theta x) is continuous and invariant along that orbit, so constant on the circle. For other theta in (0,pi) approximate by irrational values, using continuity; endpoints follow too. Thus in all d>=2 the kernel depends solely on t=x·y and is strictly increasing.

In fact under continuity on the entire sphere one could assume only strict per-source rankings: equal angles in (0,pi) give equality by perturbing one of the two directions slightly in angle on either side of the shared value and passing to the limit; endpoints have unique geometric directions. We stated ties explicitly.

## 2. Nonnegative harmonic coefficients and a quantitative coefficient bound under monotonicity

As in the preceding rotationally invariant harmonic packet, a continuous invariant unit inner-product kernel in finite R^D has a finite expansion K(cos theta)=sum_l c_l Z_l(theta), c_l>=0, sum c_l=1. Each nonzero degree contributes its full harmonic dimension

    h_l = binom(l+d-1,d-1)-binom(l+d-3,d-1) = Theta_d(l^{d-2}),

for l>=1 (the d=2 case h_l=2). This follows by applying the positive integral operator to the orthogonal spherical harmonic degree spaces (Funk-Hecke/addition identities); finite rank implies finite support. Pointwise equality follows from continuity. In particular K is a polynomial in t and differentiable in theta. The normalized zonal basis has Z_l(0)=1, and, writing k=d-2,

    y''+k cot(theta)y'+l(l+k)y=0.

The normalized null-polynomial representation from the preceding harmonic packet is
    Z_l(theta)=E[(cos theta+i sin theta omega_1)^l],
where omega is uniform on S^{d-2}. It gives |Z_l'|<=l for every theta. From calibration K(cos alpha)=1/2 we get

    1/2=K(1)-K(cos alpha)=sum_l c_l(1-Z_l(alpha)).

For l<=1/(4alpha), the term 1-Z_l(alpha)<=1/4; every term is <=2. Therefore the total coefficient mass on degrees l>1/(4alpha) is >=1/7. This alone gives the invariant rank lower from at least one large degree.

Full ranking further implies monotonicity, so total variation of theta->K(cos theta) is <=2. Let w(theta)=sin^k theta. The standard addition basis orthogonality gives c_l proportional (constant depending only on d) to h_l integral K Z_l w. Integrating the zonal ODE in divergence form by parts,

    c_l = C_d h_l/[l(l+k)] * integral K_theta'(theta) w(theta) Z_l'(theta) dtheta.

The endpoint terms vanish (for k>0 the weight vanishes; for k=0 the circle harmonic derivative vanishes). Since K_theta'<=0 and its absolute integral <=2, we bound this by C_d h_l/[l(l+k)] times sup |w Z_l'|.

For k>=1 use the null-polynomial derivative estimate more sharply. Its absolute value is bounded by

    l E exp(-(l-1) sin^2(theta)(1-omega_1^2)/2).

Writing 1-omega_1^2=sin^2(phi), the polar density on S^k is proportional to sin^(k-1)(phi), and symmetry reduces the integral to [0,pi/2]. On that interval sin(phi)>=2phi/pi and sin^(k-1)(phi)<=phi^(k-1). The elementary Gaussian integral bound then gives
    E exp(-u^2 sin^2(phi)) <= C_k (1+u)^(-k).
For l>=2 this yields
    sin^k(theta)|Z_l'(theta)| <= C_d l^(1-k/2).
For k=0 use Z_l(theta)=cos(l theta), so derivative <=l and the same exponent formula holds. Thus

    c_l <= C_d l^(k/2-1) = C_d l^((d-4)/2),  l>=2.

For d=2 each high coefficient is O(alpha), so their constant mass needs Omega(1/alpha) distinct high degrees; each gives rank 2. For d=3 each high coefficient is O(sqrt(alpha)), so there must be Omega(alpha^-1/2) distinct high degrees, each rank Omega(1/alpha); total rank Omega(alpha^-3/2). This is stronger than the previous invariant lower without ranking, which was only Omega(alpha^-1) in d=3. For d>=4 this coefficient estimate does not give a new count of high degrees and we retain the preceding rank lower.

## 3. A strictly monotone positive kernel with degree O(1/alpha)

We build a nonnegative polynomial derivative that is itself a positive definite zonal kernel in ambient dimension d+2, then integrate. Let M>=d+2 be the nearest even integer, M=2lambda+2 with integer lambda>=1. Let Z_n^M(t) be the normalized degree-n zonal in that ambient dimension. Put

    P_n(t)=(1+t) [Z_n^M(t)]^4.

This is pointwise nonnegative and positive except at finitely many points. It is a positive definite zonal kernel in dimension M (product of ordinary PSD kernels; 1+t is a Gram kernel), and remains PSD when restricted to dimension d+2. Hence its expansion in Z_j^{d+2} has nonnegative coefficients.

Define
    G_n(t) = integral_{-1}^t P_n(s) ds / integral_{-1}^1 P_n(s) ds.

Then G_n is strictly increasing (no interval can be a root set of the nonzero polynomial), G_n(-1)=0, G_n(1)=1. Its expansion in dimension d has all nonnegative positive-degree coefficients: use the derivative identity

    d Z_l^d(t)/dt = l(l+d-2)/(d-1) * Z_{l-1}^{d+2}(t).

This follows directly from the Gegenbauer derivative relation, including the circle Chebyshev case (d=2). Integrate the nonnegative-coefficient expansion of P_n termwise to obtain the stated sign for every nonconstant coefficient. The remaining constant coefficient is nonnegative too, because it equals the spherical mean of the pointwise nonnegative G_n. Thus G_n is a normalized positive definite kernel in dimension d.

It remains to rigorously localize derivative mass. For the even ambient M the elementary explicit Gegenbauer derivative formula is

    (d/dt)^{lambda-1} C_{n+lambda-1}^{1}(t)
       = 2^{lambda-1}(lambda-1)! C_n^lambda(t),
    C_m^1(cos theta)=sin((m+1)theta)/sin theta,
    C_n^lambda(1)=binom(n+2lambda-1,2lambda-1).

Applying d/dt=-(sin theta)^(-1)d/dtheta repeatedly to the trigonometric quotient shows that the derivative of order k'=lambda-1 is bounded by
    C_lambda sum_{j=0}^{k'} n^j (sin theta)^(-(2k'+1-j)).
This follows by induction: hitting the oscillating sine/cosine gives one factor O(n) and a further inverse-sine power; differentiating other factors costs at most two inverse-sine powers. If n sin theta>=1 the last term dominates within a constant factor. Divide by the normalization C_n^lambda(1)=Theta_lambda(n^{2lambda-1}) and the fixed derivative constant. If n sin theta<1 use |Z_n|<=1 from the null-polynomial average. We have the uniform simple estimate

    |Z_n^M(cos theta)| <= C_lambda min(1,(n sin theta)^(-lambda)).

For theta<=1/(2n), |Z_n-1|<=n theta<=1/2 by the derivative bound, giving P_n>=1/16 and integral_{-1}^1 P_n(t)dt >= c_lambda/n^2 (substitute sin theta dtheta). For theta in [A/n,pi/2], the upper estimate and sin theta comparable to theta give tail integral <=C_lambda n^-2 A^(2-4lambda). In the opposite hemisphere put phi=pi-theta; 1+cos theta=1-cos phi<=phi^2/2, so the tail there is bounded by C integral_0^{pi/2} phi^3 min(1,(n phi)^(-4lambda)) dphi. This is O(n^-4 log n) for lambda=1 and O(n^-4) otherwise, both negligible versus n^-2. Thus choose A a sufficiently large fixed dimension-dependent constant, then n sufficiently large, so the derivative mass at theta>=A/n is strictly less than half the whole mass. Taking n>=A/alpha with n=O_d(1/alpha) yields

    G_n(cos alpha)<1/2.

Let c=(1/2-G_n(cos alpha))/(1-G_n(cos alpha)), in (0,1). The kernel K(t)=c+(1-c)G_n(t) is normalized PSD, strictly increasing, and calibrated exactly K(cos alpha)=1/2. Its finite harmonic feature map is continuous and injective (K(t)<K(1)=1 for t<1). Rank is at most sum_{l<=4n+2} h_l=O_d(n^(d-1)). This proves the asserted upper for all d>=2 and matches the new lower in d=2. Notice that no nonmonotone single harmonic side-lobe similarity is used for ranking; integrating a positive derivative is essential.

## 4. Exact independent polynomial and ranking controls

The replay uses exact rational coefficient arrays with the normalized Gegenbauer recurrence. For each d=2,3,4,5 and n=13,23,37 it builds the normalized harmonic in the nearest even ambient M, the derivative polynomial (1+t)Z_n^4, and exact integrated G_n. It independently expands P_n in the d+2 zonal basis and G_n in the d zonal basis by triangular polynomial coefficient elimination, checking all coefficients nonnegative, sum one and exact normalization. It chooses a rational calibrated threshold from a true stereographic pair (a=(1-(m/n)^2)/(1+(m/n)^2), in these banks m=1) with G_n(a)<1/2 and then verifies the exact constant blend.

All 12 banks, 144 actual rational unit directions, 1,788 ordered threshold comparisons including self (264 true, 1,428 false, 96 exact ties) and 10,554 per-source pair-of-candidate RANK comparisons including 3,474 equal-angle ties pass exactly. Rank dimension from positive harmonic coefficients is recorded separately from sampled-site count. All monotonicity proofs on the full interval are analytic as above, not inferred from the finite rank controls. Run node A1-full-rank-preserving-sphere-dimension-replay.js and compare to its data JSON (the rational polynomial expansion at degree up to 150 may take a few minutes).

The earlier single-threshold log map and the preceding rotationally invariant threshold polynomial are not counterexamples to this theorem: they respectively need not be isotropic, and need not preserve all distances' relative rankings. The higher-dimensional exact full-ranking dimension remains open.
