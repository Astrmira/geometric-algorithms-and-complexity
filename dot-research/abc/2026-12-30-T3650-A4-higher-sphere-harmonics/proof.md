# A4: universal equal-shell transfer from hyperbolic directional spheres; sharp rotationally invariant harmonic dimension

## Statement and distinction

Fix an integer source dimension d >= 3. Points at a common true distance L from a root in H^d have directions x on S^{d-1}. Their strict directed navigation comparison to a target t (also on this shell) is

    d_H(x,t) < d_H(root,t)  iff  x·t > a,
    a = cosh(L)/(1+cosh(L)) = cos(alpha),  0 < alpha < pi/3.

A Euclidean equal-radius stock has the corresponding threshold 1/2 on its unit directions. There is a continuous, injective map of the ENTIRE sphere, not merely a finite stock, to unit directions in Euclidean dimension O_d(alpha^{-(d-2)}). It satisfies all three comparisons (<,=,>) exactly, including ties. Its inner-product kernel is rotationally invariant. In that invariant finite-rank kernel class, this order is sharp: D = Theta_d(alpha^{-(d-2)}).

For an arbitrary (not necessarily invariant) equal-radius transfer, the lower proved here is only Omega(log(1/alpha)). We do not claim a matching unrestricted lower bound. The prior H^2 circle packet establishes a different logarithmic order: d = 2 is not included in the new power-law theorem. This packet concerns fixed equal shells, not arbitrary H radii, approximate margins or optimal-cover-preserving-only transfers.

## 1. Zonal harmonics and their energy

Write k = d-2 >= 1. For each integer l >= 0 let Z_l(theta) be the normalized real zonal spherical harmonic (Gegenbauer polynomial in cos theta), with Z_l(0)=1. The following elementary representation will be useful:

    Z_l(theta) = E[(cos theta + i sin theta omega_1)^l],
    omega uniform on S^{d-2}.

Indeed fix a unit axis e and average the homogeneous harmonic polynomials (x·(e+i omega))^l over the unit omega in e-perp. The complex coefficient is null, hence each polynomial is harmonic. The average is rotationally invariant about e, real by reflection symmetry, and equals one at e. The zonal harmonic normalized there is unique, as also follows by the second-order radial spherical ODE. In particular,

    y'' + k cot(theta)y' + l(l+k)y = 0,
    y(0)=1, y'(0)=0, |y|<=1,
    y(pi-theta)=(-1)^l y(theta).

The normalized addition kernel provides a unit feature map Y_l:S^{d-1}->R^{h_l}, with Y_l(x)·Y_l(t)=Z_l(angle(x,t)), where

    h_l = binom(l+d-1,d-1) - binom(l+d-3,d-1) = Theta_d(l^{d-2}).

For completeness, take any real orthonormal basis of degree-l spherical harmonics for surface probability measure. The sum of basis products is independent of basis and rotationally invariant, and its diagonal is the constant h_l by integration. After division by h_l the sum is the normalized zonal expression above. The dimension formula is the homogeneous polynomial dimension minus the degree-(l-2) trace; the standard harmonic decomposition into a harmonic part plus ||x||^2 times a lower homogeneous polynomial proves this. These are the ordinary spherical harmonic addition and decomposition identities (compare NIST DLMF 14.30.E9 for d=3).

The exact energy for 0<theta<pi/2 is

    E_l(theta) = y(theta)^2 + y'(theta)^2/[l(l+k)],
    E_l'(theta) = -2 k cot(theta)y'(theta)^2/[l(l+k)] <= 0.

We only use odd l, so symmetry carries an absolute-value bound on a central interval to the opposite side with the correct sign.

## 2. Small-angle limit with a uniform side-lobe gap

For bounded x, the representation and its derivative give locally uniform convergence

    Z_l(x/l) -> F_d(x) = E[cos(x omega_1)],
    (1/l)Z_l'(x/l) -> F_d'(x).

For the first limit, (cos(x/l)+i sin(x/l)omega_1)^l tends uniformly on compact x and all omega to exp(i x omega_1); for the derivative apply the same expansion to the degree l-1 power and its remaining bounded factor. The limiting function obeys

    F'' + (k/x)F' + F = 0, F(0)=1, F'(0)=0.

For example, this follows by integrating by parts against the coordinate density proportional to (1-t^2)^((d-4)/2); the boundary factor is (1-t^2)^((d-2)/2) and vanishes even for d=3. The function is bounded by one.

Here is a simple dimension-independent lower bound on F. Conditional on the radius R in the first two coordinates of omega, its angular variable is uniform, so F_d(x)=E[J_0(xR)], where J_0(z) is the circle cosine average. J_0'=-J_1, and for 0<z<=3 the standard cosine-series expansion gives

    J_1(z)/(z/2) >= 1-t/2+t^2/12-t^3/144 > 0, t=z^2/4 <= 9/4.

The alternating remainder after the displayed odd term is nonnegative, since subsequent absolute ratios decrease; the cubic is decreasing on this interval with endpoint 223/1024. Thus J_0 decreases on [0,3]. Alternating rational bounds give

    -0.27 < J_0(3) < -0.25,
     0.33 < J_1(3) <  0.35,
    J_0(3)^2+J_1(3)^2 < 0.19.

The last energy decreases thereafter because J_0 obeys the k=1 equation. We conclude J_0(z) >= -sqrt(0.19) for all z>=0, and hence the same lower bound for every F_d.

The first zero of F is finite. Otherwise F>0, and z=x^(k/2)F is positive for all x and satisfies z''+[1-k(k-2)/(4x^2)]z=0. For sufficiently large x the bracket is >=1/2. A positive solution forever would be concave, with decreasing derivative; a negative derivative forces a zero, whereas a nonnegative derivative leaves z bounded below positively and forces its derivative negative in finite time. Both are impossible. Until the first zero, (x^k F')'=-x^k F<0, so F is strictly decreasing and crosses with a strictly negative derivative. Its first subsequent stationary point is a finite negative minimum. Indeed if it continued decreasing then eventually F<=-c<0 and (x^k F')'>=cx^k would force F' positive. Its energy at that first minimum is F^2 <=0.19. Choose x_c strictly before the minimum, after the first zero, where F'<0 and F^2+F'^2<0.2. Also choose x_* before the first zero with F(x_*)=0.48. By construction 0<x_*<x_c and F'<0 throughout (0,x_c].

## 3. Exact sharp cut

For sufficiently small alpha choose an odd integer l closest to x_*/alpha. Then l alpha -> x_* as alpha -> 0. Put theta_c=x_c/l. Uniform convergence guarantees, for all sufficiently small alpha,

    level = Z_l(alpha) in (0.46, 0.50),
    E_l(theta_c) < 0.2,
    Z_l'(theta)<0 on (0,theta_c].

For the last assertion, use uniform derivative convergence on [eta,x_c] where F' is strictly negative. On [0,eta] choose eta so F>0; uniform convergence gives y>0 there, and (sin^k(theta)y')'=-l(l+k)sin^k(theta)y<0 forces the derivative negative away from zero. The exact energy bound then gives |Z_l(theta)|<=sqrt(0.2)<0.46 throughout [theta_c,pi-theta_c]. For theta in [pi-theta_c,pi], odd parity gives -Z_l(pi-theta). Because the near-pole function decreases from 1 to a value >-sqrt(0.2), this opposite-pole value is strictly less than 0.46. Consequently

    sign(Z_l(theta)-level) = sign(alpha-theta) for every theta in [0,pi].

Choose c=(1/2-level)/(1-level), which lies strictly between 0 and 1. The map

    Phi(x) = (sqrt(c), sqrt(1-c) Y_l(x))

is unit, continuous, has a rotationally invariant kernel, and Phi(x)·Phi(t)=1/2 precisely at theta=alpha, with the appropriate two strict signs. It is injective: near the pole Z_l strictly decreases from one, and all other angles have Z_l<1. Dimension h_l+1 is O_d(alpha^{-(d-2)}).

For alpha bounded away from zero, pick an odd integer p with (cos alpha)^p<1/2. The odd tensor feature x^{tensor p} has inner product (x·t)^p, strictly increasing in x·t, and the same constant blend gives the exact cutoff. On any such alpha interval p is bounded, and its dimension is absorbed by the same fixed-d order. This also handles all L>0.

## 4. Sharp invariant lower bound

Suppose a continuous unit feature map Phi into R^D has a rotationally invariant inner-product kernel K(theta)=Phi(x)·Phi(t). Its integral operator on the sphere is positive semidefinite and of rank <=D. Via the standard spherical harmonic decomposition, it is scalar on each degree space: the normalized zonal convolution diagonalizes there (the Funk-Hecke identity); equivalently invariance plus the irreducibility of each harmonic degree gives the scalar. The positive kernel therefore has

    K(theta)=sum_l c_l Z_l(theta),  c_l>=0, sum_l c_l=1,

with only finitely many nonzero coefficients: any nonzero degree contributes its entire h_l-dimensional subspace to rank. The equality holds pointwise by continuity after the finite L2 expansion; diagonal normalization gives the coefficient sum.

Exact comparison preservation requires K(alpha)=1/2. For l>=1, the null-polynomial formula yields |Z_l'(theta)|<=l, since both |cos theta+i sin theta omega_1| and | -sin theta+i cos theta omega_1| are <=1. Hence

    1/2 = K(0)-K(alpha) <= alpha sum_l c_l l <= alpha max{l:c_l>0}.

That maximal degree l is >=(2alpha)^(-1), giving D>=h_l=Omega_d(alpha^{-(d-2)}). This proves sharpness among invariant kernels, without any assumption of a single degree, a specific feature basis or optimal margin.

For arbitrary maps without invariance, choose Omega(1/alpha) pairwise alpha-separated directions on an equator. Their images have pairwise angle >=pi/3; disjoint open balls of radius 1/2 around unit vectors fit in radius 3/2, so count <=3^D. Thus D=Omega(log(1/alpha)) even with no continuity assumption. We do not infer the invariant lower bound from this packing or vice versa.

## 5. Independent finite exact control

The accompanying Node.js replay constructs 14 odd-degree banks d=3,...,9 and l=301,701. The cut and threshold are rational cosines 1-(x/(10000*l))^2/2, with fixed displayed integer x parameters. All normalized zonal polynomial values are exact rational using the integer scaled recurrence A_{j+1}=(2j+k)pA_j-j q^2(j+k-1)A_{j-1}, denominator q^j(k)_j for t=p/q; this avoids numerical instability. Derivative uses Z_l'(t)=l(l+d-2)/(d-1) Z_{l-1}^{d+2}(t) with the derivative taken in t, not theta.

Continuity check across the entire near interval t in [cut,1]: the degree-(l-1) derivative polynomial has the exact alternating hypergeometric expansion in u=1-t. Truncate after term 19, a lower bound because the absolute term ratios decrease after that index and are <1 even at the cut. Convert to the Bernstein basis on the whole interval; all 20 coefficients strictly positive for every bank, so the derivative in t is strictly positive throughout. No subdivision needed. The exact cutoff energy is <1/5 and threshold lies in (46/100,1/2). The ODE plus odd parity then certify the whole interval, not merely sample values.

All 266 rational unit directional sites across the 14 banks, including stereographic near/far arcs and transverse axes, yield 5,278 physical shell comparisons (including self), 346 true, 4,932 false. No sampled threshold ties; the mathematical affine blend supplies exact threshold equality for every directional pair. Each comparison sign is checked from the exact polynomial. The compact JSON reports floor-at-10^-12 summaries of positive exact rational level, energy and minimum Bernstein coefficient, after rigorous comparison; they are not floating certificates. The independent Bessel bounds use alternating terms 13 and 14 at z=3 and explicitly check cubic and energy. Replay with node A4-hyperbolic-sphere-harmonic-transfer-replay.js; compare its output to the data JSON.

## Scope

The new result is an actual universal map for every finite stock on one H^d shell and preserves the entire strict comparison table without changing the stock size. It does not prove a sharp dimension among non-invariant maps, transfer unrestricted unequal-shell H^d tables by the same map, or imply an improved arbitrary A4 cover-gap theorem.
