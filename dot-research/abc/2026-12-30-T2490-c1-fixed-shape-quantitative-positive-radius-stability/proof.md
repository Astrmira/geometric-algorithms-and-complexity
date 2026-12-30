# C1 addendum: quantitative two-lift stability, including a fixed positive radius tolerance

This strengthens the previous compactness theorem `c1_fixed_radius_generic_local_shape_linearization`. For any one generic finite tangent shape, there is a positive allowable radius interval around R, depending on the shape conditioning and curvature, for which the same two-lift exact containment holds throughout all sufficiently small common tangent scales. We also give a non-generic bounded-boundary-multiplicity substitute.

## 1. Quantitative halfspace sign-repair lemma

Let l_1,...,l_N in R^4 be the rows [1,x_i,y_i,Q(x_i,y_i)] of one of the fixed lifts, N>=4, and ||l_i||<=K. Suppose the smallest singular value of every four-row matrix is at least b>0. A uniform positive b exists in the generic setup; use the minimum over both lifts if both are needed. Necessarily b<=K.

Suppose w in R^4, ||w||>=1, and the actual scalar scores a_i obey

  |a_i-l_i·w| <= E,    0<E<b²/(16K).

The inside convention may be a_i<0 or a_i<=0. Define I={i: |l_i·w|<=4 K E/b}. Then |I|<=3. Otherwise four such rows would satisfy ||Lw||<=8KE/b<b, contradicting the smallest singular value b and ||w||>=1.

For i in I set the desired strict signed value to a_i if nonzero, and to -E or +E for zero scores according to the actual inside convention. Its difference from l_i·w has magnitude <=2E. Extend the rows of I arbitrarily to four distinct stock rows, and solve for a vector v making these prescribed differences on I and zero differences on the added rows. Then

  ||v|| <= 2 sqrt(3) E/b < 4 E/b.

For i outside I the correction |l_i·v|<=K||v|| is less than its old strict margin, and that old sign already agrees with a_i (since 4K/b>=4). For i inside I the desired strict sign is enforced. Thus w+v is a single exact halfspace witness for the actual trace. This proof covers exact zero margins and does not rely on a generic perturbation of the actual stock.

If needed a rational conservative lower bound for b can be computed from the four-row determinants: if their absolute values are all at least Delta>0 then b>=Delta/(2K)^3, because the operator norm of a four-row matrix is at most 2K and the determinant is the product of its singular values.

## 2. Applying it uniformly to balls

Keep the notation of the previous theorem:

  P_epsilon(i)=(epsilon x_i,epsilon y_i,f(epsilon x_i,epsilon y_i)),
  H_i=kappa_1 x_i²+kappa_2 y_i²,
  Q_sigma(P_i)=x_i²+y_i²-sigma R H_i.

Let omega(epsilon)=max_i |f(epsilon x_i,epsilon y_i)-epsilon² H_i/2|/epsilon², which tends to zero by the C² Taylor condition. For sufficiently small epsilon, choose constants B_f,B_c (depending on fixed shape, surface and R) with |f(epsilon P_i)|<=B_f epsilon² and ||c||<=B_c for every mixed-trace ball of radius r with |r-R|<=eta<=R/2. The center bound follows because a mixed trace has a hit, and every stock point is O(epsilon).

For any such physical ball put c=(u,v,T), t=||c||²-r², choose sigma=sign T with either choice at T=0, and normalize by

  s=max(|t|, epsilon max(|u|,|v|), epsilon²).

The reference coefficient vector

  w=(t/s,-2epsilon u/s,-2epsilon v/s,epsilon²/s)

has norm at least one. Its signed reference score on the fixed lift L_sigma is l_i^sigma·w. The actual score is a_i=(||P_epsilon(i)-c||²-r²)/s. The discrepancy comes only from normal position, its square, and replacement of T by sigma R. For all i,

  |a_i-l_i^sigma·w|
    <= (epsilon²/s) |T-sigma R| |H_i|
       + 2 |T| omega(epsilon) epsilon²/s + B_f² epsilon^4/s.

Since |T-sigma R|=||T|-R| and |||c||-|T||<=||(u,v)||, and r>=R/2,

  |T-sigma R| <= |r-R| + |t|/(||c||+r) + ||(u,v)||.

Multiplying by epsilon²/s yields at most eta+2epsilon²/R+2epsilon, even if the center has a large tangential component. Thus with H_max=max_i |H_i| every mixed trace obeys the uniform normalized error bound

  E(epsilon,eta)=H_max(eta+2epsilon²/R+2epsilon)
                    +2B_c omega(epsilon)+B_f² epsilon².

When the lift determinants have the stated b>0, choose any fixed eta in (0,R/2] with H_max eta < b²/(32K), where the condition is automatic if H_max=0. Take epsilon sufficiently small that E(epsilon,eta)<b²/(16K). If E happens to be zero, use any strictly positive slightly larger bound below that threshold. Apply the sign-repair lemma on the selected fixed lift. It gives exact containment of **every actual ball trace whose radius is in the entire fixed interval [R-eta,R+eta]**, with unrestricted centers, once epsilon is sufficiently small. Empty/full traces are immediate. The strong net upper O(N/k) follows again by the two fixed three-dimensional halfspace nets.

This quantitative argument needs no subsequence, and proves a positive radius interval can be fixed for each fixed well-conditioned tangent shape. It does not give such an interval uniformly over changing N or arbitrarily ill-conditioned shapes. This fits the earlier nonumbilic leading-profile lower: there one may pick arbitrarily narrow focal-radius tolerance first, and then choose a tangent shape with sufficiently bad conditioning (and large anisotropy) to realize the desired finite ellipse table. The earlier finite-scale near-umbilic counterexample falls outside the quantitative small-error regime.

## 3. Bounded boundary multiplicity in a non-generic shape

Drop row independence but suppose in each of the two fixed lifts every nonzero affine function has at most b0 zero stock labels, with the two Q_sigma nonzero as in the preceding theorem. For any shrinking radius window a(epsilon)->0, there exists epsilon_0>0 such that every actual ball trace A for epsilon<epsilon_0 contains a strict halfspace trace on at least one fixed lift, of size at least |A|-b0.

Indeed, if not, choose an offending trace along epsilons tending to zero and pass to a fixed trace subsequence. The normalized coefficient argument above, with eta=a(epsilon), gives E->0 and uniformly bounded w with norm>=1, and one sign sigma on a subsequence. Its limiting coefficient is nonzero. All nonzero limiting signs agree with the actual repeated trace. Its strictly negative side is a genuine open halfspace trace contained in A; any remaining hits among zeros number at most b0. Contradiction. A strict representative of that negative side on the finite lifted stock exists by shifting its intercept infinitesimally to exclude all zeros.

Consequently, if k>b0, a union of the two fixed halfspace nets at absolute threshold k-b0 hits all actual k-heavy queries. In particular for k>=2b0 (and k>0 in the b0=0 case) this costs O(N/k); for all k one may use the trivial cap N, giving O((1+b0)N/k) if b0 is bounded. This applies to arbitrary finite tangent shapes with bounded common-plane multiplicity on the two lifts, not merely general position. It also gives an all-polynomial-window linear bound at fixed N and sufficiently small epsilon whenever b0=o(k) throughout that window. It does not address highly degenerate shapes where the limiting hyperplane carries most of the labels.

## 4. Independent exact replay

The companion replay controls rational determinant lower bounds, the normalized true-ball residual and the *explicit repaired halfspace coefficients* in actual fixed positive radius intervals, including strict/closed boundary hits. The near-umbilic model deliberately requires severe conditioning; the fixed radius tolerance is chosen conservatively from a determinant-based lower bound on b. The result is a quantitative sufficient regime, not a claim of optimal radius tolerance or of necessity of the particular b² dependence.
