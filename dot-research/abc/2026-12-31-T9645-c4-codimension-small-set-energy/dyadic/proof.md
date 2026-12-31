# A dimension-sensitive small-set additive-energy ceiling from sharp Lie-group doubling

Let G be a fixed compact connected Lie group of positive dimension, normalized Haar probability, k=min positive codimension of a proper closed subgroup. For arbitrary measurable A_j⊂G with α_j=μ(A_j)>0 and α_j→0, set U_j=1_(A_j)*1_(A_j) using ordered convolution and V_j=1_(A_j)*1_(A_j^(-1)) its overlap autocorrelation. Then

    limsup_j α_j^(−3)∫ U_j²
       ≤ limsup_j α_j^(−3)∫ V_j²
       ≤ min { 2/3, β_k },
    β_k=1/2+3/[2(2^(k+2)−1)].

For k=2 this gives 3/5=0.6 instead of the universal 2/3; for k=3, 17/31≈0.548387; for larger k it tends to 1/2. This is a new explicit codimension-dependent upper bound, **not claimed sharp**. It complements the qualitative toric energy inverse and positive concentration gap. Its mechanism only uses true compact autocorrelation metric balls and sharp small-set doubling, not an unproved higher-dimensional rearrangement inequality.

For each fixed p>1, r=1/(2p−1), it implies for the uniform density probabilities f_j=1_(A_j)/α_j on any such small sets,

    liminf C_(G,p)(f_j) ≥ [min{2/3,β_k}]^(−(1−r)).

This lower is also to be combined with the already proved universal G_p concentration threshold. It is not a lower of the conjectural sharp value G_p^k in general, and it only uses the uniform-on-set special inputs in its last assertion.

## 1. Primary doubling theorem and autocorrelation metric balls

We import Simon Machado, *Minimal doubling for small subsets in compact Lie groups*, arXiv:2401.14062v5 (29 October 2026), https://arxiv.org/pdf/2401.14062, Theorem 1.2 (sharp asymptotic small-set doubling). For each fixed compact connected positive-dimensional Lie group G with k as above, for every η>0 all compact sets of sufficiently small positive Haar measure satisfy μ(Q²)≥(2^k−η)μ(Q). This is the proved Breuillard–Green minimal doubling bound. We need only the symmetric actual compact-set formulation, not its asymmetric Brunn–Minkowski extension, and no stability theorem from that source.

Suppress j for now. The overlap V(g)=μ(A∩gA) has its usual continuous representative (translation continuity of L²), and

    d_A(g)=||1_A−1_A(g^(-1)·)||₁=2(α−V(g))

is a continuous symmetric subadditive pseudo-length for ordered group products. For t∈(0,1) define the actual compact ball

    Q_t={g:V(g)≥(1−t)α}.

It has positive Haar measure since it contains an open identity neighborhood (continuity and V(e)=α). Also Q_t²⊂Q_(2t) for t<1/2 by the pseudo-length triangle inequality. Since ∫V=α², Markov gives μ(Q_t)≤α/(1−t). In particular μ(Q_t)≤2α uniformly for t<1/2. As α_j→0, the imported doubling theorem therefore supplies

    ν_j(2t) ≥ D_j ν_j(t)    for all 0<t<1/2,
    ν_j(t)=μ_j(Q_t)/α_j,
    D_j=2^k−o(1),

with a single D_j→2^k valid uniformly in t in that range. Formally choose the error η_j→0 slowly using the sufficiently-small cutoff and the uniform bound 2α_j; no rate of the external theorem is assumed.

The function ν_j is nonnegative and nondecreasing with ∫_0^1 ν_j(t)dt=1: for each g put v=V(g)/α in [0,1], then ∫_0^1 1{v≥1−t}dt=v, and integrate dμ/α. The exact energy identity is

    α^(-3)∫ V² = 2∫_0^1 (1−t) ν_j(t)dt
                  = 2−2∫_0^1 t ν_j(t)dt.

It follows by integrating 2(1−t) over [1−v,1] to get v². Endpoints and measure plateaus are harmless. Nonabelian convolution sum energy is at most difference energy, by the explicit cyclic-at-identity and Cauchy–Schwarz proof in the rank-one nonabelian theorem. Independently, the forward circle Riesz inequality gives the universal ceiling 2/3 for V (both input sizes α≤1/2).

## 2. Dyadic conditional-scale calculation

We prove a deterministic inequality for every integrable nonnegative nondecreasing ν on (0,1) with unit integral and the property ν(2t)≥D ν(t) for 0<t<1/2, D>1/2. It will be applied to ν_j.

For u∈(1/2,1) and l=0,1,2,... define

    w_l(u)=2^(−l) ν(2^(−l)u),       W(u)=Σ_l w_l(u),
    q=1/(2D)<1.

Then w_l≤q w_(l−1) for l≥1. By partition into the dyadic scale intervals and change of variables, W has integral one on (1/2,1); hence it is finite almost everywhere. For any u with W(u)>0 use w_l/W as the conditional law of an integer L. Its tail satisfies

    Pr(L≥m | u) = Σ_(l≥m) w_l/W ≤ q^m

by iterating the ratio inequality termwise. Thus this L is stochastically dominated by the geometric law with Pr(L≥m)=q^m. For the decreasing function 2^(−L) this proves

    E[2^(−L)|u] ≥ Σ_(m≥0) (1−q)q^m 2^(−m)
                    = (1−q)/(1−q/2).

On the null weight set W=0 define conditional expectation arbitrarily. Note W(u) itself is nondecreasing, since it is a sum of nondecreasing functions. The mean of u under this density on (1/2,1) is at least 3/4: pair u=3/4+t with 3/4−t, or apply the monotone covariance inequality on the uniform distribution of that interval. This remains valid if W unbounded near the endpoint by integrability, or by truncating W and taking limits.

A second exact change of variables now yields

    ∫_0^1 t ν(t)dt
       = ∫_(1/2)^1 u W(u) E[2^(−L)|u] du
       ≥ (3/4) (1−q)/(1−q/2).

No smoothness, limiting scale distribution or metric-ball shape assumption is used. Applying D_j→2^k gives q→2^(−k−1). Hence

    limsup normalized difference energy
      ≤ 2−(3/2) (1−2^(−k−1))/(1−2^(−k−2))
      = 1/2+3/[2(2^(k+2)−1)].

This proves the theorem after taking the minimum with the universal 2/3 bound. The dyadic argument cannot be silently assumed sharp for actual overlap metric balls: it uses only one scaling constraint, not all products or the additional group geometry.

## 3. Uniform-density functional lower

For f=1_A/α and U=1_A*1_A we have C_(G,p)(f)=α^(−2pr)∫U^r. Interpolate between powers r and 2 by Hölder:

    ∫U ≤ (∫U^r)^[1/(2−r)] (∫U²)^[(1−r)/(2−r)].

Hence ∫U^r ≥ (∫U)^(2−r)/(∫U²)^(1−r). Since ∫U=α² and normalized sum-energy E=∫U²/α³, this simplifies exactly to

    C_(G,p)(1_A/α) ≥ E^(−(1−r)),

using 1+r=2pr. Along α_j→0 the energy ceiling just proved yields the displayed dimension-sensitive lower. For example p=3,k=3 this bound is (31/17)^(4/5)>1.61, exceeding the rank-one scalar threshold G_3≈1.526, but still far below G_3³. The separate nonabelian rank-one theorem provides a qualitative gap >G_p for arbitrary torus-free concentrating densities; the inequality here is an explicit dimension dependence only for uniform-set densities.

## Scope and dependencies

- Primary Machado sharp asymptotic compact Lie doubling theorem as linked in §1.
- nonabelian_rankone_threshold_and_rigidity_final/proof.md for forward Riesz to circle and the correct noncommutative sum/difference energy inequality.
- nonabelian_subgroup_gaussian_concentration_conjecture/conjecture.md for the still-unproved higher-codimension concentration principle.

No claim is made that this energy ceiling is sharp or that the exact non-Abelian Gaussian exponent k has been proved. The mathematical contribution is an explicit transfer from the nonabelian minimal doubling theorem through actual autocorrelation metric balls and dyadic scale statistics.
