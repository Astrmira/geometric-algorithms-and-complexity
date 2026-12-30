# C4: sharp approximate enclosing Helly order for a full fixed ellipse-rotation palette

This is an approximate counterpart to the exact enclosing orientation-palette classification in T0545 and T0740. It concerns enlargement of a body already allowed by the palette, not simultaneous shape selection or epsilon-nets.

For a palette S of full-dimensional centrally symmetric compact convex bodies in R^d, centered at the origin, let H_epsilon(S) be the least h such that whenever every at-most-h subset of a finite stock P fits a translate of some allowed body, P fits a translate of an allowed body after uniform enlargement by 1+epsilon. Use consistently closed containment, or consistently strict interior containment. The body's descriptor/orientation is not changed by enlargement. Then for 0<epsilon<1,

H_epsilon(S)=O_d(epsilon^{-(d-1)/2}).

In the plane, for all rotations of one fixed noncircular ellipse, this order is sharp: H_epsilon(S)=Theta_S(epsilon^{-1/2}) as epsilon tends to zero. The circle is an exact Helly-three control. A finite palette of k bodies also has the exact upper bound (d+1)k by applying ordinary Helly to each body's admissible translates.

## Upper: one directional-width subset simultaneously controls every palette shape

Use the standard epsilon-kernel theorem of Agarwal, Har-Peled and Varadarajan (2004); see P. K. Agarwal and S. Har-Peled, *Computing Instance-Optimal Kernels in Two Dimensions*, 2023, pp.1–2, https://sarielhp.org/p/21/opt_kernel/opt_kernel.pdf for the known size O(delta^{-(d-1)/2}) and weak directional-width formulation. Choose T subset P with w_T(v)>=(1-delta) w_P(v) for all v, where w_X(v)=h_X(v)+h_X(-v) and h_X is the support function. The standard theorem is the external ingredient; no claim of novelty for that theorem is made. A degenerate stock can be handled in its affine hull.

Since T is a subset, both support deficits are nonnegative, and h_P(v)-h_T(v)<=w_P(v)-w_T(v)<=delta w_P(v). If T fits in c+E with E allowed and centrally symmetric, w_T(v)<=2h_E(v). Hence

h_P(v)-c.v <= h_E(v)+delta w_P(v)
             <= (1+2delta/(1-delta)) h_E(v).

Set delta=epsilon/(2+epsilon). Separation gives P subset c+(1+epsilon)E. This uses the same center and allowed descriptor as T, simultaneously for every possible fit. For strict containment choose delta strictly smaller (the finite stock then has a strict support margin; E is full-dimensional). This transfers the standard width kernel to an enclosing feasibility witness, independent of aspect and orientation palette.

## Lower: regular antipodal physical stock, global over centers and rotations

For fixed 0<a<b, use allowed ellipse quadratic form Q_theta=aI+(b-a)u_theta u_theta^T. On m equally spaced projective axes with step Delta=pi/m put the 2m actual points +/-rho u_i. Let g(t)=a+(b-a)cos² t and take rho²=2/(g(Delta/2)+g(Delta)). Every subset with at most m-1 labels misses both labels on some axis. Set theta to that missing axis and center to zero. Every retained point has quadratic value at most rho² g(Delta)<1, so fits strictly.

For any theta the nearest stock axis is at projective distance at most Delta/2. For any translate center c, averaging the two opposite stock points' quadratic values gives rho² u_i^T Q_theta u_i + c^T Q_theta c >= rho² g(Delta/2). Thus the entire stock cannot fit even in the enlarged ellipse if (1+epsilon)² < rho²g(Delta/2). Expansion yields

rho sqrt(g(Delta/2))-1 = [3(b-a)/(16b)] Delta² + O(Delta⁴).

Choosing integer m proportional to epsilon^{-1/2} with sufficiently small shape-dependent constant makes that strict inequality true for all sufficiently small epsilon. Therefore H_epsilon(S)>=m, as required. This is full-rotation, fixed noncircular shape, not every arbitrary infinite orientation palette. No lower estimate is claimed in other dimensions.

## Independent rational physical control

The standalone replay constructs rational unit axes by rational stereographic parameters. The trigonometric initial approximation is only used to choose candidates, never to decide a sign. Exact positive determinants certify consecutive half-circle orientation, with the endpoint -u_0. At every direction, the nearest-axis cosine squared is at least the minimum over adjacent gap half-angle cos², computed exactly as (1+u_i.u_{i+1})/2. The worst retained dot² at each omitted axis is computed over every distinct axis pair. A rational rho near the midpoint formula is then verified independently with strict rational inequalities, both full-stock enlarged failure and all individual retained sites after each pair deletion. 21 banks for m=3,4,5,9,16,32,64, ratios a/b=1/4,99/100,1/1024; 399 adjacency bisector checks, 32,244 individual antipodal retained-point signs. Thus the lower control covers all orientations and arbitrary centers by the preceding argument and is not a discretized angle scan. The finite control is not a substitute for the analytic asymptotic proof.
