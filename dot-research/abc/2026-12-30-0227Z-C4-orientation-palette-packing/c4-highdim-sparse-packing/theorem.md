# Higher-dimensional sparse orientation palettes: matching sqrt-epsilon packing upper fails uniformly

## Precise negative statement

For every d>=3 and fixed rank-one eccentricity 0<a<b, there are finite nonempty actual orientation palettes S_epsilon, **allowed to vary with epsilon**, and finite point stocks such that

    H_epsilon(S_epsilon) >= Omega_{a,b,d,gamma}(epsilon^{-(d-2)/4})

while all actual axes of S_epsilon lie in a projective cap of radius gamma sqrt(epsilon), for any fixed gamma>0. Thus P_{S_epsilon}(C sqrt(epsilon)) stays O_{d,gamma,C}(1) for every fixed C>0, and choosing 2gamma<C makes it exactly one. This rules out a uniform shape-dependent bound H_epsilon(S)<=K P_S(C sqrt(epsilon)) simultaneously for every sparse S in dimension d>=3.

This is not a claim about a single fixed palette S as epsilon varies, nor about the full palette. It leaves intact the full-palette theta(epsilon^{-(d-1)/2}) result and the earlier general packing lower and upper. It supplies a distinct sparse-palette obstruction specific to dimension at least three.

## Construction and exact slack

Write Delta=b-a and fix a unit north direction e0. For small epsilon set theta=gamma sqrt(epsilon) and alpha=K epsilon^{1/4}, with K a sufficiently large fixed constant depending on gamma,a,b. Choose m pairwise angular-alpha-separated unit azimuth vectors w_i in e0^perp (the sphere S^{d-2}), with m=Omega_d(alpha^{-(d-2)}), as obtained by a regular spaced grid in a fixed bi-Lipschitz spherical chart. The actual allowed axes are

    u_i=cos(theta)e0+sin(theta)w_i,
    S_epsilon={span(u_i): i=1,...,m}.

These are all within theta of north and distinct, with pairwise distance at most 2theta. Define site ray directions

    v_i=(e0+w_i)/sqrt(2),

at polar angle pi/4, not the near-north actual axis. For its matching axis,

    u_i dot v_i = A=(cos(theta)+sin(theta))/sqrt(2).

For any j!=i, since w_i dot w_j <= cos(alpha),

    0 < u_j dot v_i <= A-delta,
    delta=sin(theta)(1-cos(alpha))/sqrt(2).

All these dots are positive for theta<pi/4. The own unscaled squared Q-norm is M=a+Delta A²<=b, and every other-axis one is at most M-g, where

    g=Delta(2A delta-delta²)>0.

For sufficiently small theta,alpha we have A>=1/sqrt(2), delta<=A, sin(theta)>=theta/2 and 1-cos(alpha)>=alpha²/4. Therefore

    g >= Delta A delta >= Delta theta alpha²/16
      = Delta gamma K² epsilon/16.

Choose Delta gamma K²/16>4b. For sufficiently small epsilon, M-g>0 and

    M/(M-g) >= 1+g/M > 1+4epsilon > (1+epsilon)^2.

Hence the strict positive real radius-squared interval

    (1+epsilon)^2/M < rho² < 1/(M-g)

is nonempty. Put the actual stock pairs +rho v_i and -rho v_i, for each i.

Every substock of at most m-1 sites misses an entire pair i. At the *actual allowed* axis u_i, all remaining sites have centered squared Q_{u_i} norm <=rho²(M-g)<1, so it fits strictly by translation z=0. For the full stock and any actual axis u_i, averaging the two own scheduled antipodal sites' squared distances to any translate z gives rho²M+z^TQ_{u_i}z>(1+epsilon)^2. Thus no actual allowed axis fits the full stock even after enlargement. This proves H_epsilon(S_epsilon)>=m. No guard directions or additional allowed shapes are used, because full-stock failure is required only on this finite actual palette.

The sites and axes can also be realized rationally in finite controls, by using rational unit azimuth points, rational latitude cos/sin from a Pythagorean parameter, and selecting rational scaling strictly in the radius interval (site directions may be taken unnormalized e0+w_i with the radius adjusted by sqrt(2)). Strict margins ensure the asymptotic construction persists under rational perturbations if desired.

## Exact finite physical controls

For d=3,4,5,6 choose the azimuth set of all signed coordinate directions in R^(d-1), and every signed two-coordinate vector with magnitudes 3/5,4/5 in both orders. Maximum dot of distinct azimuths is exactly 24/25. Set t=1/10000, cos(theta)=(1-t²)/(1+t²), sin(theta)=2t/(1+t²), a=1,b=2,epsilon=1/10^6. The actual axes are rational unit vectors, with angular diameter <=2theta<4t<sqrt(epsilon); hence their sqrt(epsilon)-packing number is exactly one. Use rational unnormalized v_i=e0+w_i. Then

    M=2+(cos(theta)+sin(theta))²,
    M_other=2+(cos(theta)+(24/25)sin(theta))²,
    lo=(1+epsilon)^2/M,
    hi=1/M_other.

The replay prints these exact rationals, verifies lo<hi, chooses a rational rho with lo<rho²<hi, and checks every other-site squared norm strictly below 1 at every actual omitted axis, and own pair covariance strictly above (1+epsilon)^2 at every actual axis. It gives m=12,30,56,90 actual axes respectively, and genuine rational stocks of 24,60,112,180 sites. Every at-most-(m-1) substock therefore fits, while H_epsilon(S)>=m despite packing number one. The asymptotic exponent comes from the separated azimuth proof above, not from extrapolation of these finite controls.

