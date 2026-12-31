# Quantitative rigidity, Gaussian localization, and additive discrete structure of the circular palette density functional

For a probability density f∈L³(T), T=R/Z with normalized Haar measure, define

    C(f)=∫_T [(f³*f³)(s)]^(1/5) ds.

The previous physical leading-constant theorem gives the actual iid circular SPD palette asymptotic c_* C(f) n^(6/5). This package concerns exact structural properties of its density functional, hence sharp or quantitative statements about that physical leading constant. It does not redo the stochastic limit.

## 1. Global quantitative stability of the uniform minimum

For **every** such density, without any upper bound or regularity restriction,

    C(f)−1 ≥ (1/240) [1−(∫_T sqrt(f))²]
            ≥ (1/240) TV(f,1)^2,

where TV(f,1)=1/2 ∫|f−1|. The numerical factor is explicit, not claimed optimal. In particular there cannot be a sequence with C(f)→1 and nonvanishing TV distance (even sequences with unbounded L³ norm or rapidly oscillating frequencies).

Proof. Write U=sqrt(f), a nonnegative unit L² vector, and

    H(s)=∫ U(x)U(s−x)dx,      P(s)=(f*f)(s).

By Cauchy–Schwarz H≤1. For a fixed s where the cube convolution is finite, Hölder interpolation with the functions powers 1/2 and 3 gives

    P(s) ≤ H(s)^(4/5) [(f³*f³)(s)]^(1/5).

If H=0 then P=0. At H>0, use the convex tangent inequality H^(−4/5)−1 ≥ (4/5)(1−H). Integrating, with ∫P=1, gives

    C(f)−1 ≥ (4/5) E_(s∼P) [1−H(s)].

This inequality is also valid if the cube convolution is infinite on a null set, which is immaterial since f³∈L¹.

Let R_s U(x)=U(s−x). Then ||U−R_sU||₂²=2(1−H(s)). For independent s,t with density P, composing their two reflections gives a translation by t−s. By the triangle inequality squared,

    E ||U−R_s R_t U||₂² ≤ 8 E[1−H(s)].

Let μ(k)=|Û(k)|² for k∈Z, where Fourier coefficients use e^(−2πikx). It is a symmetric probability law on Z: U is real and Parseval gives mass one. Averaging the same translation energy by Parseval and the characteristic function of t−s (its Fourier transform is |f̂(k)|^4) gives exactly

    E ||U−R_s R_t U||₂² = 2 Σ_k μ(k) [1−|f̂(k)|^4].

Thus

    C(f)−1 ≥ (1/5) Σ_k μ(k)[1−|f̂(k)|^4].

The point is that the frequency k is chosen from U's **own** spectral distribution, not from an externally controlled test set. Since f=U², translate in Fourier and apply the absolute value to the L² inner product to obtain

    |f̂(k)| ≤ Σ_l sqrt(μ(l) μ(l−k)) = A_k,

the Hellinger affinity of μ and its integer shift T_k μ. For any probability measures with Hellinger affinity A, Cauchy–Schwarz on the product of sum and difference square roots gives TV²≤1−A² (the same holds for densities). Hence

    Σ μ(k)[1−|f̂(k)|^4] ≥ Σ μ(k) TV(μ,T_k μ)^2.

We now prove a simple uniform **self-shift instability** on the integers that does not assume any spectral scale, support bound, or finite moment. Put δ=1−μ(0). For every k≠0, scanning the CDF at 0 for k>0, and reflecting for k<0, gives TV(μ,T_k μ)≥μ(0): the difference of masses of (−∞,0] for the positive shift contains the point 0. Thus if δ≤1/2 the weighted squared shift distance is ≥δ μ(0)^2≥δ/4.

For δ≥1/2, put q=δ/2, positive-half-axis mass by symmetry. At each integer k>0, scan instead at −1:

    TV(μ,T_k μ) ≥ μ({−k,...,−1})=μ({1,...,k}).

For K on positive integers with probability ν(k)=μ(k)/q, F_ν(K)=ν({1,...,K}) stochastically dominates Uniform[0,1]: the initial segment on which the cumulative value is ≤t has probability≤t. Consequently E F_ν(K)^2≥1/3. By symmetry the weighted squared distance summed over all positive and negative k is therefore ≥2 q³/3=δ³/12≥δ/48. Combining both cases and the factor 1/5 above proves C(f)−1≥δ/240. Finally μ(0)=(∫ sqrt(f))², and the Hellinger-TV bound relative to density one gives TV(f,1)^2≤δ. This completes the proof.

As a check of the local scale, for any fixed real bounded g with ∫g=0 and f=1+εg≥0 as ε→0,

    C(1+εg)=1+(6/5) ε²∫g²+O_g(|ε|³).

Expand f³=1+3εg+3ε²g²+ε³g³, and convolve on the circle, giving 1+ε²[6∫g²+9(g*g)]+O_g(|ε|³) uniformly. Taking the 1/5 power and integrating uses ∫g*g=0. Thus the quadratic TV scaling has the correct local power; the explicit global coefficient above is not the exact local Hessian coefficient.

## 2. Two independent rigidity mechanisms at the sharp bounded-density supremum

Fix 0≤a<1<b, a≤f≤b a.e., ∫f=1. Let

    m_3=[(b−1)a³+(1−a)b³]/(b−a).

The prior theorem proves sup C(f)=m_3^(2/5), unattained. We now give the exact equivalence of its deficit to two independent, nonnegative defects:

    m_3^(2/5)−C(f)
       ≍_(a,b) ∫_T (f−a)(b−f) dx + Σ_(k≠0) |widehat(f³)(k)|^4.

In particular a sequence is asymptotically maximizing if and only if it concentrates its density values near the two endpoints AND its cube-valued angular mass has vanishing nonzero Fourier fourth-power sum. This latter condition is genuinely an additive pair-correlation mixing condition, stronger than simply matching the proportions of the two endpoint values or individual fixed Fourier modes.

Proof. Set m=∫f³∈[1,m_3] and C_s=(f³*f³)(s), so 0≤C_s≤b^6 and ∫C_s=m². Split the total deficit into

    [m_3^(2/5)−m^(2/5)] + [m^(2/5)−∫ C_s^(1/5)].

The first bracket is comparable with m_3−m by derivative bounds on [1,m_3]. The chord through (a,a³),(b,b³) has pointwise exact difference from t³

    chord(t)−t³=(t−a)(b−t)(t+a+b).

Since t+a+b is bounded above and away from zero on [a,b], and using the mean f=1, the first bracket is comparable to ∫(f−a)(b−f).

For the second bracket use the tangent deficit of the strictly concave power x^(1/5) at μ=m²:

    D_μ(x)=μ^(1/5)+(1/5) μ^(−4/5)(x−μ)−x^(1/5).

Uniformly in μ∈[1,m_3²] and x∈[0,b^6], we have D_μ(x)≍_(a,b)(x−μ)²: the ratio extends continuously and positively across x=μ by the second derivative; at x=0 the numerator is finite, denominator nonzero; the rest is compact and strict concavity makes the ratio positive. The integral of D_μ(C_s) is exactly the second bracket since the tangent linear term integrates to zero. This bracket is comparable with ||C_s−m²||₂². By convolution and Parseval (f³ bounded), this is exactly Σ_(k≠0)|widehat(f³)(k)|⁴. This proves the claimed equivalence including both directions.

## 3. Exact Gaussian localization threshold (a reverse-Young transfer)

Let f be supported in a circular arc of any length l≤1/2. In this class the exact infimum of C(f) is

    G_* = 2^(2/5) sqrt(5)/3^(3/5) ≈ 1.5262449768,

independent of l>0, and the infimum is not attained. This replaces the previous example of uniform density on one arc, whose C is 5/3: the optimally concentrated profile is a localized Gaussian limit, not uniform on its support.

This is an application of the established sharp reverse Young inequality on the line, not a new reverse Young theorem. Primary references: H.J. Brascamp and E.H. Lieb, *Best constants in Young's inequality, its converse, and its generalization to more than three functions*, Advances in Mathematics 20 (1976), 151–173, DOI 10.1016/0001-8708(76)90184-5; F. Barthe, *Optimal Young’s inequality and its converse: a simple proof*, Theorems 1 and 3, https://arxiv.org/pdf/math/9704210. The latter explicitly states the sharp reverse convolution inequality for p,q,r≤1 with 1/p+1/q=1+1/r, and the one-dimensional nonzero Gaussian equality classification when they are below one.

Translate the support to [0,l], lift f by zero to the real line, and write v=f³. Because 2l≤1, its ordinary line convolution is supported in [0,2l], and circular convolution equals this lifted convolution up to endpoint null sets. Thus the functional is its line version

    C_R(f)=∫_R (v*v)^(1/5).

Use p=q=1/3, r=1/5 in the sharp reverse Young inequality, with ||v||_(1/3)=(∫ f)^3=1. This gives the optimum constant obtained at a real Gaussian f. To calculate it directly take a normalized Gaussian of standard deviation σ. Then

    (f³*f³)(s) = (2πσ²)^(−3) sqrt(πσ²/3) exp(−3s²/(4σ²)),

so integrating its 1/5 power gives G_* as written. The equality classification is Gaussian (nonzero normalization excludes the identically zero case); compact support cannot realize it. Truncate a fixed real Gaussian to [−R,R], renormalize it, and rescale its support into any fixed arc of length l>0. The line functional is invariant under induced probability-density dilation: f_r(x)=r^(-1) f(x/r) gives f_r³*f_r³ = r^(-5)(f³*f³)(x/r), so the fifth root integral is unchanged. Monotone convergence of the unnormalized truncated Gaussian cube convolutions and convergence of the normalization constants give C_R→G_*. This proves exact infimum and nonattainment.

The same localization examples can be made to satisfy TV(f,1)→1 by choosing their support arc lengths tending to zero. Conversely the global uniform-minimum stability in §1 does not alone prove a Gaussian lower threshold for arbitrary concentrating supports spread around the circle.

## 4. Exact discrete additivity factor for finitely many localized common-profile bumps

Let a_1,...,a_m be distinct circular centers, p_i>0 with Σp_i=1, and g a probability density on the real line in L³ with compact support. Form f_ε by placing disjoint translates of the same probability profile at scale ε at these centers, with weights p_i, periodizing on T. For all sufficiently small ε>0, independent of any n,

    C(f_ε)=C_R(g) D(p,A),
    D(p,A)=Σ_(s∈A+A) [Σ_(i,j : a_i+a_j=s mod1) p_i³ p_j³]^(1/5),

where A={a_i}. In particular no asymptotic equality approximation is needed at fixed sufficiently small ε. Indeed the original supports are disjoint so cubing splits into p_i³ times each cube-profile. The convolution sum groups precisely by its circular center sum. Distinct sum clusters also have disjoint supports for sufficiently small ε, because there are finitely many sums and the common line profile has compact support. Each sum's repeated components have exactly the same convolution profile, multiplied by the sum of p_i³p_j³. Taking fifth root and integrating cancels the spatial scaling and gives the formula, including circular wrap by local lifts.

The discrete factor D satisfies D≥1, with equality precisely for uniform weights on a coset of a finite subgroup of T. Proof: use discrete Hölder interpolation exactly as in §1, substituting p(x) for f and summing finite supports. The reflection affinity at a sum s is bounded by one; equality in the integrated (now summed) inequality forces p(x)=p(s−x) at **every** s∈A+A since the cube convolution is positive there and Cauchy–Schwarz equality holds for the two normalized square roots. Composing two such reflections gives invariance under (A+A)−(A+A). The subgroup generated by these differences equals that generated by A−A (fix one point for the reverse inclusion). A probability law on finite support invariant under this subgroup must have the subgroup finite, and since A lies in one coset and is invariant it must equal that coset with uniform weights. Conversely that uniform finite-subgroup probability gives D=1 immediately: there are m distinct sum residues and m equal ordered representations per residue.

For fixed positive weights and size m, the sharp maximum over center arrangements is

    D_max(p)=Σ_i p_i^(6/5) + 2^(1/5) Σ_(i<j) (p_i p_j)^(3/5).

The two orderings of an off-diagonal pair always have equal sum, giving combined coefficient 2p_i³p_j³. Apart from this unavoidable symmetry, grouping two positive pair coefficients into one sum strictly reduces their 1/5-power total. Hence the displayed upper holds, with equality exactly when all unordered pair sums (including doubles) are distinct, attainable by avoiding the finitely many proper torus linear-equality sets in the center coordinates. For uniform weights this is m^(-6/5)[m+2^(1/5) binom(m,2)] ~2^(−4/5)m^(4/5).

Together with §3, this gives exact concentration rigidity within the finite common-profile bump class: its infimum functional at arbitrary compact profile and weights/centers with fixed m is G_*, approached by localized Gaussian profiles and uniform finite-subgroup cosets. The opposite extreme has an additive Sidon amplification of order m^(4/5). This is a literal physical leading-constant factorization and bridge between Gaussian analysis and additive representation structure, not a claim for arbitrary nonlocalized densities or n-dependent stock laws. If the profile support is made to shrink after choosing f_ε, the physical n→∞ theorem is applied separately to each fixed density.

There is also exact invariance under every circle covering x↦m x mod1, m a positive integer: C(f(m·))=C(f), since the convolution of the cubed pulled-back profile is (f³*f³)(ms) by Haar pushforward. TV(f(m·),1)=TV(f,1) as well. Thus microperiodic Gaussian bumps on arbitrarily fine finite subgroups exhibit the same limiting G_*, even when their macroscopic support is distributed over the entire circle.

## Scope

Dependencies: c4_circle_l3_density_constant_final/proof.md for the physical asymptotic, unquantified minimum, bounded-density supremum, and uniform-arc example. Reverse Young is imported as an explicitly attributed established sharp analytic tool. The spectral self-shift estimate is proved here on Z without invoking any inverse theorem, and the bounded-density defect equivalence and finite common-profile additive formula are proved directly. The general concentration threshold for arbitrary sequences with TV→1 is not proved in this package.
