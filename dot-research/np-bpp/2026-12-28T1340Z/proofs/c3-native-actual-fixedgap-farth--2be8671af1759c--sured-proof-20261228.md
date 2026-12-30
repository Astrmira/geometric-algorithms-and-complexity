# Actual native fixed-gap farthest-radius search by small Gaussian support width: one-sided near-witness acquisition using only linear optimization, measured polynomial/QP width scale

Frozen 2026-12-28. C3. Pure theorem. No raw run by C3; root may independently replay support objectives on fixed prior stocks, separately scoped. Uses classical Gaussian Lipschitz concentration and the previous actual energy-to-legal-defect rounding. This is a genuine nonlocal randomized witness-acquisition route on a measured small-width class, not a universal width bound or convex maximization algorithm.

## 1. Actual radius target and measured width

Let the actual native instance have N physical rows/materials, cubic, exact legal weight N/3 for YES. In the fixed-gap promise assume either a true Boolean exact-one target exists, or every actual legal binary word has native parity defect D>=delta N for a fixed positive rational promise lower bound delta. Let

    P = { h=x-(1/3)1 : Ax=1, 0<=x<=1 }.

More generally P may be ANY nonempty rational affine-box subpolytope obtained by a verified target-existence-preserving restriction (or a cell known to contain a target for the completeness statement). In the full box centered origin the radius at any point is bounded by R=sqrt(2N/9), because its variance satisfies E(x)=2N/9-||h||^2. The same bound applies to any subset P. In YES the original box has a point h* of norm exactly R; if we work in a restricted verified target-preserving box, it also contains such a point. We assume this YES containment in the proof.

The preceding actual disjoint-row pre-round plus pair-pipage theorem yields a legal native word with D<=C E(x) for any real feasible box x, with unconditional C=18/7 and C=5/2 on incidence girth>6. Let gamma be a fixed rational in (0,1/2] satisfying gamma <= 9 delta/(2C). Put

    R_low = R sqrt(1-gamma).

Then any actual feasible point with norm ||h||>R_low has E(x)<gamma R^2<=delta N/C, so deterministic actual rounding gives a verified legal word of native defect <delta N. Such output is a sound promise YES witness but need not be exact. On promised fixed-gap NO no such point can exist. We use this genuine physical verification, not a test based on the distribution of support values alone.

Let G be a standard N-dimensional Gaussian vector, and define the support statistic

    f(g)=max_{h in P} g dot h,
    w=E f(G).

Each f(g) and an optimizing h is an ordinary linear program over the actual rational box (with its verified extra restrictions if applicable). The Gaussian width w is nonnegative since f(g)>=g dot h0 for any fixed point in nonempty P and this linear lower bound has expectation zero; no symmetry or origin containment required. Also f is R-Lipschitz by the Euclidean bound on all h. The extra measured width premise for a positive quantity L is

    w <= (gamma/4) R sqrt(L),  L>=ln N.                    (1)

We require (1) only on YES for the one-sided randomized correctness theorem. On NO soundness will follow from actual verified near witnesses regardless of width.

## 2. Gaussian concentration and high-radius witness instead of tail-only decision

We use the classical Gaussian Lipschitz concentration inequality: for a measurable R0-Lipschitz function F of a standard Gaussian vector,

    Pr[F(G)>=E F(G)+t] <= exp(-t^2/(2 R0^2)), t>0.

This is the standard Tsirelson-Ibragimov-Sudakov / Borell inequality (or Gaussian log-Sobolev plus Herbst). One direct derivation from the classical Leonard Gross Gaussian logarithmic Sobolev inequality (Gross, *Logarithmic Sobolev Inequalities*, Amer. J. Math. 97, 1975, 1061-1083, DOI 10.2307/2373688) is: apply Ent(e^u)<= (1/2)E[e^u ||grad u||^2] to u=s F, giving s psi'(s)-psi(s)<=(s^2 R0^2)/2 for psi(s)=ln E exp(sF). Integrating yields psi(s)<=s E F+s^2 R0^2/2. Markov optimization proves the bound. Smooth approximation handles Lipschitz rather than differentiable F; linear growth ensures Gaussian exponential integrability. Applying the same inequality to -F gives the lower tail. We use this classical theorem, not claim a new concentration inequality.

On a YES box, choose one fixed true target's centered h*, ||h*||=R. Then f(G)>=G dot h*, and G dot h*/R is a standard scalar Gaussian. Crucially also consider the potentially nonconvex subset

    P_low={h in P:||h||<=R_low}.

If this set is empty, every LP optimum is already a near witness; otherwise it is compact, and its support function f_low(g)=max_{h in P_low}g dot h is R_low-Lipschitz (convexity of the indexed set is NOT needed for this support Lipschitz inequality). Pointwise f_low<=f, hence E f_low<=w. We do not have to compute P_low or f_low in the algorithm. They are only used to prove that high-support LP optimizers are themselves valuable, not merely that support-value tails can distinguish abstract radii.

Set epsilon=gamma/64 and compare thresholds T_+=(1+epsilon)R sqrt(L) and T_-=(1-epsilon)R sqrt(L). The positive tail of a standard Gaussian at z>=1 is at least c0 exp(-z^2/2)/z for an absolute c0>0, by integrating its density over [z,z+1/z]. Therefore on YES

    Pr[f(G)>=T_+] >= c1 L^(-1/2) exp(-alpha_Y L),
    alpha_Y=(1+gamma/64)^2/2 <= 1/2+gamma/32,              (2)

for L sufficiently large; constants can be reduced harmlessly for L>=1. Under (1), concentration of f_low gives

    Pr[f_low(G)>=T_-] <= exp(-alpha_L L),
    alpha_L=(1-17gamma/64)^2/[2(1-gamma)]
             >= 1/2+gamma/8.                             (3)

For the exponent, T_--E f_low >= [1-gamma/64-gamma/4]R sqrt(L)=(1-17gamma/64)R sqrt(L)>0. The displayed conservative lower bound on alpha_L follows by comparing the numerator to (1-gamma)(1+gamma/4); the difference is (7/32)gamma plus a positive quadratic term. The stated alpha_Y bound holds for our gamma<=1/2. These are exact explicit gaps.

Sample M=ceil exp(p L) independent directions for p=1/2+gamma/16. By (2) the probability NONE of them has f(G)>=T_+ is at most

    exp[-c1 L^(-1/2) exp((gamma/32)L)],

up to harmless absolute factors from rounding M. By (3) and a union bound, the probability ANY of the M directions has f_low(G)>=T_- is at most

    2 exp[-(gamma/16)L].

On the joint complementary event there is a chosen direction with full support at least T_+, while its low-radius subset cannot achieve even T_-. Therefore EVERY maximizing feasible h for that direction has norm greater than R_low. The same holds after sufficiently small rational perturbations of the sampled directions, as shown below.

This proves a much stronger conclusion than merely tail-value classification. Among the sampled actual LP maximizers, one is a true feasible affine box point of energy below gamma R^2<=delta N/C, and can be deterministically rounded to an original legal native D<delta N witness. No support-value threshold needs to be tested in the algorithm; T_+,T_- are proof devices only.

## 3. Algorithm, one-sided promise scope and measured width parameter

The randomized algorithm samples the stated number of approximate Gaussian directions (finite implementation below), solves each corresponding actual rational support LP, computes exact energy of the returned feasible point, and whenever the energy is below the near threshold applies the actual legal rounding and verifies every bit, weight bound and native parity defect. Return promise YES only upon finding a verified legal word of D<delta N. Such affirmative outputs are always sound on the fixed-gap promise, regardless of width, distributional failure or absence of true exact targets. The proof under (1) on YES gives success probability tending to one. On promised NO there can be no such witness, so the algorithm never makes a false affirmative decision. Thus on the conditional promise class requiring the width bound on YES only, this is a one-sided randomized decision algorithm (with false-negative probability o(1) on YES), or equivalently an affirmative-witness search. Outside that extra class, failure to find the witness is not a global NO certificate. If operating with a measured cap and it is not verified, one can return UNKNOWN instead.

Choose L=j ln 2 for an integer j>=ceil(log_2 N), and M=2^ceil(p j), so finite sampling count is between exp(pL) and twice this. If a rational deterministic upper bound W>=w has been computed, it is enough to choose j so that

    j >= ceil(log_2 N),   j/2 >= (4W/(gamma R))^2.

This suffices because ln2>=1/2. R^2=2N/9 rational, so the latter squared comparison is exact without needing an irrational square root for the integer j. The total sample/time scale is

    exp{ O( ln N + (W/R)^2 / gamma^2 ) } poly(native size),

including the finite sampling construction below. Thus for fixed positive gap, a measured W/R=O(sqrt(log N)) gives polynomial randomized time, and W/R=O(log N) gives quasipolynomial randomized time. The constants in the sample exponent and condition depend explicitly on the fixed gap, not on real nullity. This is a different measured route from deterministic width effective-rank cell contraction: it may succeed even when dimension grows, by a global Gaussian-width cap.

A supplied bound satisfying (1) can instead use j=O(log N) immediately. No universal small Gaussian width bound for native instances is proved.

## 4. Finite rational Gaussian approximation and exact support LPs

The algorithm can be implemented with finite random bits and exact rational LP, rather than an ideal real Gaussian oracle. Here is one elementary implementation adequate for the measured polynomial or quasipolynomial regime (indeed any stipulated finite j with corresponding exponential time budget).

Let L=j ln2 and B0=j+ceil(log_2 N)+10. Put a rational mesh Delta=2^(-10 B0). Truncate a scalar Gaussian to interval [-T,T] with integer T=N+j, then quantize to its nearest grid point (or clip to endpoints). The number of grid points is at most O(T/Delta)=exp(O(j+ln N)). Its exact discrete probabilities are the Gaussian interval masses, with tails clipped to endpoints. We can approximate these probabilities in total variation to at most 2^(-4 B0) using elementary rational computations of a finite table: use the unnormalized density d(s)=exp(-s^2/2) of bounded derivative (|d'|<=1), midpoint Riemann masses times Delta, which incur total absolute error O(T Delta). The truncated tails are at most a constant times exp(-T^2/2) and negligible for growing N (one may use the usual bound by the Gaussian density integral). Compute d at grid points with absolute rational error at most 2^(-20 B0), truncate negative approximations to zero, and normalize rational weights. Approximation of exp at this precision is elementary polynomial-bit arithmetic (for very large negative arguments below the cutoff output zero with certified error; for remaining polynomial-size arguments use power series with range reduction). The accumulated absolute integration/approximation error, followed by normalization by a total close to the nonzero Gaussian mass sqrt(2 pi), is less than the required tolerance for large N. Finally round normalized probabilities to a common sufficiently fine dyadic denominator (e.g. 2^(30 B0)), adjusting the total by allocating the small remainder to an entry; the total variation error remains below the stated tolerance by the grid-count bound. This gives an exactly sampleable rational distribution using a fixed number of fair random bits and cumulative probability comparison, with precomputation exp(O(j+ln N)) times polynomial bit work.

Sample independent coordinates from this distribution and independent directions. Couple each coordinate to a continuous standard Gaussian's quantization, using the total variation bound, with mismatch probability at most 2^(-4B0). Union over the N coordinates and M<=2 exp(pL) directions has mismatch probability o(1) (p<1). Union over continuous cutoff tails also gives o(1). On the complementary event every direction g' used by the algorithm differs from its ideal g on every coordinate by at most Delta, hence

    ||g'-g||_2 <= sqrt(N) Delta << (epsilon/2) sqrt(L).

All h in P have norm <=R, so |f(g')-f(g)| and |f_low(g')-f_low(g)| are at most R times this direction difference. Thus in the event analyzed in Section 2 the favorable rational sample retains f(g')>R sqrt(L) and f_low(g')<R sqrt(L), so its exact rational LP optimizer has norm greater than R_low. The algorithm need not approximate any irrational threshold: compute E(x) exactly rational and compare to the prescribed rational energy cutoff, then verify the physical rounded result. The rational direction objectives and actual box LPs have polynomial bit complexity in native size plus j; the sampling precomputation and count obey exp(O(j+ln N)). No unbounded-precision real-oracle assumption.

For finite small N or a specified success probability, repeat/adjust constants or use exhaustive solution on a finite initial size range; asymptotic success on the measured family is as stated.

## 5. Deterministic frame width certificate and optional statistical gate

For a rational tight frame {a_l,w_l>0} with sum_l w_l a_l a_l^T=P_K, let the exact measurement bounds over P be l_l<=a_l dot h<=u_l (ordinary actual LPs). Then

    g dot h = sum_l w_l (a_l dot g)(a_l dot h),

and maximizing each term over its interval gives a pointwise upper bound on f(g). Since a_l dot G is Gaussian with mean zero and standard deviation ||a_l||, the expected upper bound is

    w <= (1/sqrt(2 pi)) sum_l w_l ||a_l|| (u_l-l_l)
       <= (1/2) sum_l w_l ||a_l|| (u_l-l_l).               (4)

The last inequality is a conservative constant since sqrt(2 pi)>2. The expression uses verified actual LP bounds and known frame vectors, with outward rational approximations to norms to make a rigorous finite upper bound W. A supplied finite bank of frames can take the minimum of these W certificates. For P in a verified affine restriction h=h0+K' with fixed orthogonal offset h0, use a tight frame for K'; the additional term g dot h0 has mean zero, so the same bound on width holds after measuring the residual directions. The total radius for concentration still refers to the full h norm. This is a mechanical quantitative width cap using fixed measured frames, not a proof that a favorable frame always exists.

Optionally one can test whether the width itself is small by sample averaging, rather than requiring the deterministic frame upper bound. Take independent LP support samples on another set of approximate Gaussian directions. In ideal Gaussians, the average of m0 independent support values is R/sqrt(m0)-Lipschitz as a function of the combined vector (by Cauchy-Schwarz). Therefore its distance from w exceeds t with probability at most 2 exp(-m0 t^2/(2R^2)). For a stipulated L>=ln N, use enough samples (a constant depending on gamma suffices) so that t=(gamma/32)R sqrt(L) yields o(1) or N^-several failure probability. Specifically m0>=8192/gamma^2 makes this exponential bound at most 2 exp(-4L). The finite rational approximation contributes an additional error at most (gamma/32)R sqrt(L) on the simultaneous good coupling event. Estimate w by the exact average of rational LP values, and use a conservative gate: if estimate <=(gamma/8)R sqrt(L), then with high confidence true w<=(3gamma/16)R sqrt(L)<(gamma/4)R sqrt(L). If true w<=(gamma/16)R sqrt(L), this gate accepts with high probability. Thresholds can be approximated rationally with extra slack, or compare squared nonnegative values using rational bounds for sqrt(L). This statistical gate has a gap, may return UNKNOWN, and is not a deterministic proof of the width property. The one-sided physical near-witness verification in Section 3 remains sound even if the gate errs. Given a deterministic measured width certificate, no such estimation step is necessary.

## 6. Scope relative to general convex geometry

The support LP is easy for each direction, but maximizing Euclidean norm over arbitrary halfspace polytopes is not a generic linear optimization task. Classical results on norm-maximization over general H-polytopes (e.g. Gritzmann-Klee and later inapproximability/parameterized work) are not asserted to give any lower bound for this special native affine slice. This theorem isolates a precise small Gaussian-width condition under which polynomially many support directions provably return an actual near-radius feasible maximizer despite potentially high ambient dimension. It works through the low-radius subset concentration, not from an invalid inference that a large support value by itself forces a large norm relative to the norm of the sampled direction.

Existence of a generic width cap, or a generic good frame bank or target-preserving restriction yielding it, remains unresolved. The separate legal D=2 Hamming-far family does not contradict this near-objective method, because the theorem acquires points via nonlocal LP objectives rather than using that corrupt binary reference. The physical witness certifies YES only under the fixed-gap promise; no universal NP, quasipolynomial, or BPP containment is proved.
