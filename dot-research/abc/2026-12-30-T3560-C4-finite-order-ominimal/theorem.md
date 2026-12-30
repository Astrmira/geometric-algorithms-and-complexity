# Finite-order curvature critical points suffice for linear congruent-body nets (all analytic positive-curvature shapes with a separate finite crossing bound)

This strengthens ../c4_smooth_congruent_nondegenerate_curvature_linear/theorem.md without changing or replacing that packet.

## 1. Scope
Let K be a fixed compact planar convex body with regular embedded C^4 boundary and strictly positive curvature. Its curvature k(phi) as a function of outward normal angle is C^2. Replace the prior nondegenerate-critical-point assumption by the following weaker finite-order condition: at every zero phi_0 of k', there exist an integer m>=1 and a real c!=0 such that
  k'(phi_0+u)=c u^m+o(|u|^m)   as u→0
with a two-sided remainder. This is a prescribed local expansion, not an appeal to C^4 alone for higher derivatives. For odd m the point is a (possibly flat) local extremum of curvature; for even m it is a stationary inflection of the monotone curvature graph. Every such critical point is isolated by the expansion and k' is continuous on a compact circle, so there are finitely many. Color the normal circle by the closed intervals between successive true extrema (odd orders), retaining any even-order stationary points in their strictly monotone intervals. On each such interval k is strictly monotone. A constant-curvature body is a circle and handled separately.

Assume in addition a **uniform fixed finite M0** bounding the number of distinct boundary intersections of any two geometrically distinct rigid placements, exactly as in the previous packet. Then the same sharp linear union complexity, primal strong and dual strong nets for the congruent family hold with constants depending on K. In particular a real-analytic positive-curvature regular boundary (not a circle) satisfies the finite-order curvature requirement: its normal map has analytic inverse by positive curvature, k' is analytic nonzero as a function, and its critical points are finite-order isolated zeros on the compact normal circle. The separate uniform finite intersection hypothesis is still required; we do not infer it merely from pairwise absence of infinitely many intersections. A fixed algebraic oval qualifies by the Bezout/singular-point argument in the previous packet.

## 2. Reuse compactness and the exact graph ODE
It suffices to prove the same local color exclusion as before: three distinct intersections in a short arc, first two in one monotonic curvature color of A, last two in the same color of B, are impossible. Assume a violating sequence. The compactness, tangent and curvature equality argument of the prior theorem remains valid because k is strictly monotone on each chosen color even across interior even-order stationary points. The limit poses coincide; their small relative rotation Delta tends to zero and is nonzero because distinct translates have at most two crossings. In a fixed common upper-graph chart with g=f_A-f_B, p=f_A', the exact differential identity from the prior packet is
  g''=A(x) g' + Delta B(x),
  B(x)=-(1+p²)^(3/2) integral_0^1 k'(phi_A(x)-t Delta) dt,
where A(x) is uniformly bounded. The three root abscissas are x1<x2<x3 in an interval I of length h→0. Rolle and the integrating factor give sup|g'|=O(|Delta| h sup|B|), and a Rolle zero of g'' forces the limiting shared normal phi_0 to satisfy k'(phi_0)=0. Fix its order m and nonzero leading coefficient c.

Put W=|Delta|+max_{x∈I}|phi_A(x)-phi_0|. It tends to zero and is strictly positive (Delta!=0); h=O(W) because the normal derivative is bounded away from zero. The finite-order expansion gives B=O(W^m), hence g'=O(|Delta| h W^m) uniformly. Dividing the ODE by Delta and using the uniform expansion over all t∈[0,1] gives
  g''/Delta = C0 integral_0^1 (phi_A(x)-phi_0-t Delta)^m dt + o(W^m),
where C0 is a fixed nonzero constant, namely the negative limiting graph curvature prefactor times c. The contribution of A g'/Delta is O(h W^m)=o(W^m). Also the two actual physical normal angles satisfy phi_B(x)-phi_A(x)=O(|Delta| h W^m)=o(W), by the bounded derivative of the slope-to-normal map.

## 3. Exact expectation identity from the second divided difference
For three distinct x1<x2<x3 and a C² function G, the Hermite–Genocchi formula in this case is

  2 [x1,x2,x3]G = E_lambda G''(lambda_1 x1+lambda_2 x2+lambda_3 x3),

where lambda is uniform on the probability simplex {lambda_i>=0, sum lambda_i=1}. Equivalently integrate G'' with ordinary two-dimensional coordinate measure over {lambda_2>=0,lambda_3>=0,lambda_2+lambda_3<=1}; the integral equals the divided difference (the simplex coordinate area is 1/2). Proof by elementary integration: integrate first over lambda_3, using derivative factor x3-x1, then over lambda_2. The result is
  { (G(x3)-G(x2))/(x3-x2) - (G(x2)-G(x1))/(x2-x1) }/(x3-x1),
the second divided difference. No assumption on root gap ratios is needed.

Here g vanishes at all x_i, so the expectation of g''/Delta is exactly zero. Put a_i=phi_A(x_i)-phi_0. The fixed smooth graph normal angle satisfies
  phi_A(sum lambda_i x_i)-phi_0 = sum lambda_i a_i+O(h²)
uniformly in the simplex, by Taylor (first-order affine terms cancel). All relevant arguments are O(W), so replacement inside an mth power changes it by O(W^(m-1) h²)=o(W^m), including m=1. With an independent uniform T on [0,1], the differential identity therefore yields

  E_{lambda,T} [(sum_i lambda_i a_i - T Delta)^m] = o(W^m).    (★)

Since phi_A is monotone on I, W=|Delta|+max_i |a_i| exactly. Divide by W^m and pass to a convergent subsequence of normalized coefficients A_i=a_i/W and D=Delta/W. Continuity of the polynomial expectation gives
  E[(sum_i lambda_i A_i - T D)^m]=0,
  |D|+max_i |A_i|=1.                                      (†)
Thus not all normalized coefficients vanish, regardless of the rate at which Delta tends to zero compared to the cluster size.

## 4. Exclusion in every finite-order case
**Even m:** The integrand in (†) is nonnegative, so its expectation can vanish only if the linear function of lambda,T vanishes identically on the full simplex times interval (the probability has full support and the function is continuous). Vary T to force D=0, then vary lambda to force all A_i=0. This contradicts the normalization. Thus a triple cannot converge to an even-order stationary inflection on this same-pose limit branch, even before applying a side condition.

**Odd m:** The critical point is a curvature extremum; the chosen closed monotone color interval approaches it from one fixed side in both compatible relative frames. The normal orders along the shared graph x-coordinate are compatible and monotone, so the first-two/last-two color condition ensures at least one body has all three roots on that side, as in the previous proof. Exchange the labels if necessary so A is this all-three body, repeating the same ODE with its signed relative rotation Delta. Let e=+1 or -1 point into the chosen color side. Multiply the expression (★) by e^m and replace a_i,Delta with e a_i,e Delta; the zero expectation is unchanged. Thus in (†) we may assume all A_i>=0. The other relative normal angles at the three points are phi_B(x_i)-Delta; since phi_B-phi_A=o(W), the at-least-two same-side conditions become A_i-D>=0 for at least two normalized labels after passing to a subsequence. The order of these two indices is irrelevant to the symmetric simplex expectation.

If D<=0 (including the potentially problematic D=0), then sum lambda_i A_i-T D>=0 for all lambda,T, and is strictly positive on some open region since |D|+max |A_i|=1. Its odd power therefore has strictly positive expectation, contradiction. Hence D>0. Relabel the simplex coordinates so A_2,A_3>=D, A_1>=0. Divide by D^m and use odd monotonicity pointwise:

  (sum lambda_i A_i/D-T)^m >= (1-lambda_1-T)^m.

The marginal U=1-lambda_1 has density 2u on [0,1] (uniform 2-simplex). Compute exactly for odd m:
  E[(U-T)^m]
    = integral_0^1 2u integral_0^1 (u-t)^m dt du
    = 2/(m+1) integral_0^1 u[u^(m+1)-(1-u)^(m+1)] du
    = 2/((m+2)(m+3)) >0.
This contradicts (†) again. Therefore the uniform local same-color triple exclusion holds for every fixed finite critical order, including arbitrary asymmetric root spacings and degenerate extrema; the root-cluster scale is eliminated by the normalization.

The earlier union group, colored order-two projection, finite-color run-state reduction, and separate primal chart/marking/sweep/guard/reweighting construction now apply identically with colors the intervals of strict curvature monotonicity. Their finite number and positive minimum separation between genuine critical endpoints still allow short graph strip windows with single interval J_E for each chosen color. The uniform finite boundary crossing count M0 is unchanged, so dual VC/shallow-cell and full-word bounds remain valid. All three conclusions of the previous packet follow.

## 5. Actual degenerate support example and independent arithmetic controls
Let h(phi)=1+(1/16) cos(2phi) -(1/1680) cos(6phi). The curvature radius is
  rho=h+h''=1-(3/16)cos(2phi)+(1/48)cos(6phi)>0
and its derivative is exactly
  rho'=(1/2) sin³(2phi).
Thus k=1/rho has genuinely **cubic-order** stationary zeros of k' at all four principal normals (k'' vanishes), not the nondegenerate case. A second available analytic example has support h=1-(1/40)cos(2phi)-(1/1400)cos(6phi), for which rho=1+(1/10)cos³(2phi)>0 and rho'=-(3/5)cos²(2phi) sin(2phi); the axes are simple extrema and diagonals stationary inflections of order two. Both are genuine nonellipse support bodies (the nonzero sixth harmonic gives nonzero twelfth harmonic in support squared), and rational boundary parametrizations give a uniform finite distinct crossing count by the fixed algebraic-closure/singularity argument of the previous packet.

The geometry replay independently constructs actual rigid congruent copies of the first cubic-degenerate body at reflected equal-curvature normals near the axes and tiny rational contact perturbations. It certifies genuine sign-changing triple brackets using rational inscribed-ball/chord membership and supporting-plane exterior witnesses, then exact polynomial color signs in each bracket. The arithmetic replay independently computes the simplex expectation, using E(lambda_1^a lambda_2^b lambda_3^c)=2 a! b! c!/(a+b+c+2)! and E(T^j)=1/(j+1), and checks the positive odd-order bound and even-order strict positivity in exact rational controls. The analytic uniform proof does not rely on numerical root approximations or finite moment sampling.
