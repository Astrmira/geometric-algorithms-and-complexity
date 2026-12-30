# Positive random-cluster event representation of signed partitions; entropy-temperature obstacle and stronger expansion impossibility

Status: exact positive-event identity and conditional randomized relative approximation, with a critical stronger correction to the prior NO-only global row-expansion asymptotic. This is NOT a general fixed-gap algorithm. At the ordinary raw entropy-suppressing decision temperature the event can be proven exponentially rare in measured GF2 nullity; the inverse-QP-density premise then already implies an enumeration regime. The earlier asymptotic expansion+tiny exception+low entropy regime is in fact impossible for ANY such raw code sequence, not merely incompatible with exact YES. The finite positive-tail and signed conditional polymer calculations remain valid; their raw positive-normalized bound alone is trivial. State the superseding qualification explicitly, rather than claim a new NP result.

Credit primary L. A. Goldberg and M. Jerrum, A Polynomial-Time Algorithm for Estimating the Partition Function of the Ferromagnetic Ising Model on a Regular Matroid, arXiv:1010.6231, https://arxiv.org/abs/1010.6231 (PDF https://arxiv.org/pdf/1010.6231), Theorem 1: FPRAS for the normalized multivariate Tutte partition at q=2 on a represented regular matroid with nonnegative rational activities. This is used only on positive random-cluster partitions; no substitution of it for a general signed or affine-coset partition. Their ferromagnetic 3-sum signature gadgets are prior to our arbitrary complex orbit-unary theorem (separately credited).

## 1. Exact positive event, no sign cancellation

Let C be a binary linear code on m coordinates, choose actual full check matrix H with C=ker H, M(H) the column matroid. For rational 0<z_i<1 define

    F_C(±z)=sum_{c∈C}(±1)^{|c|} product_{i:c_i=1} z_i.

Let A ⊆ [m] be independently activated at probabilities z_i initially; write B(A)=product_{i∈A}z_i product_{i∉A}(1−z_i). The shortened cycle code C_A={c∈C:supp c⊆A} has dimension |A|−r_H(A). For any c, the sum of B(A) over A containing its support is product_{i:c_i=1} z_i. Thus exactly

    F_C(+z)=sum_A B(A) 2^{|A|−r_H(A)}.                         (1)

Factor b0=product_i(1−z_i)>0 and γ_i=2z_i/(1−z_i)>0. In primary normalization this is b0 times Ztilde(M;2,γ)=sum_A 2^{−r_H(A)} product_{i∈A}γ_i. Define RC law

    P_RC(A)=B(A) |C_A| / F_C(+z).                             (2)

Sampling A then a uniform c∈C_A gives exactly the positive codeword Gibbs law: each c conditional contributes P_RC(A)/|C_A|, sum over A containing supp c recovers its positive monomial divided by F_C(+z). Conditional signed parity expectation is

    E[(-1)^{|c|}|A]=1 if all c∈C_A have even weight, else 0.

Proof: parity is a linear functional on C_A. If nonzero then its two fibers have equal size by translation, signs cancel; if zero every sign +1. Consequently the exact positive identity is

    F_C(-z)=F_C(+z) p,    p=Pr_RC[E(A)],
    E(A) = {C_A consists entirely of even words}.              (3)

Equivalently E(A) holds iff the all-one row on A lies in rowspace(H_A), checked by binary Gaussian elimination. Or no odd binary circuit is supported in A: binary cycles decompose into disjoint circuits by repeatedly removing a minimal nonzero supported kernel word; an odd codeword must contain an odd circuit in such a decomposition, and any odd circuit itself violates event. Equivalently the extra column (0,1) is NOT in the span of augmented columns (H_i,1) for i∈A; an odd dependency would sum to (0,1). All these are actual basis-independent events, not a local generator-only test.

Also p>0 for all z_i in (0,1) because A=empty has positive mass and event. Conditional expectation estimator 1_{E(A)} has variance p(1−p), instead of variance 1−p² of direct sign sample with same mean, improving relative variance by factor (1+p)/p. This matters in sparse rare-event regimes but does not remove exponential rarity.

A useful stability missing from naive signed polynomial perturbation: numerator of (3) is sum_A∈E B(A)|C_A|, every term nonnegative. For rational z' with |z'_i−z_i|≤η min(z_i,1−z_i)/(4m), 0<η≤1/4, each activated or nonactivated factor changes by ratio within 1±η/(4m). Therefore BOTH F_C(−z') and F_C(+z') differ from their z values by multiplicative exp(±η) bounds (use elementary products/log bounds), independently of cancellation or rarity. Exact event E depends only on H, not z. Thus approximating real z_i by these rational values is sufficient for signed relative accuracy; no exponentially small absolute signed-coefficient precision is inherently needed for this step. This is an identity valid for arbitrary binary C, but approximate RC sampling below uses regularity.

## 2. Conditional randomized algorithm on a verified regular matroid

Check regularity of M(H) mechanically (primary represented regular recognition/decomposition as in the GOOD proof). For native C=rowspace A, a check matrix H is basis of ker A as its rows, so column matroid M(H) is dual of column matroid of A; check either via regular duality. This is not guaranteed for arbitrary raw inputs.

Goldberg–Jerrum Theorem 1 gives FPRAS for Ztilde(M;2,γ) for any represented regular M and nonnegative rational γ. Multiplying b0 known exactly yields relative approximation to F_C(+z). It also yields approximate samples from (2) by standard prefix self-reduction, explicit as follows. Conditioning a chosen e excluded gives deletion M\e. Included gives contraction M/e with coefficient γ_e 2^{-r_M(e)} since

    r_M(A∪{e})=r_M({e})+r_{M/e}(A).

Thus conditional probability of inclusion, at any fixed prefix represented by deletion/contraction minor M', is ratio b/(a+b), where

    a=Ztilde(M' \ e;2,γ),  b=γ_e 2^{-r_{M'}(e)} Ztilde(M'/e;2,γ).

Both a,b positive for 0<z<1. All minors regular and represented by exact linear algebra; inputs polynomial. Relative FPRAS estimates of a,b within 1±ρ (ρ≤1/4) give additive probability error ≤2ρ/(1−ρ). Choose ρ=τ/(16m) small and amplify each estimate failure probability ≤τ/(16m) by independent repetitions. Even adaptively chosen minors are valid conditional on previous prefix, because use fresh estimator randomness and uniform guarantee on each input. At each step a rational approximate probability can be sampled to additional error≤τ/(16m) by standard random-bit comparison (or fixed dyadic rational approximation of that precision). Couple conditional choices with the exact law; union bound over m steps yields full sampled subset TV distance ≤τ. This is worst-case polynomial time in m, bit lengths and 1/τ, assuming the FPRAS time guarantee, with chosen failure amplification; no exact sampling or unbounded rejection needed.

Suppose verified/measured premise p≥p0>0. For target relative accuracy η∈(0,1/4) and failure ϑ, choose sampler TV τ≤η p0/16. Each sampled event indicator has mean q with |q−p|≤τ. Independent runs produce iid indicators from the same approximate sampler. With O(p0^{-1}η^{-2} log(1/ϑ)) samples, multiplicative Chernoff gives relative O(η) error estimate p with failure≤ϑ, since q≥p0/2. Combine with independent relative approximation to F_C(+z) via (1). Therefore relative approximate signed F_C(-z) in poly(m,encoded weights,η^{-1},p0^{-1},log1/ϑ). Inverse polynomial p0=P randomized FPRAS-type regime, p0≥exp(-O(log² m)) gives QP here. No signed complex-weight application of Goldberg–Jerrum; the event positivity is the bridge. If declared sampling budget/estimate is insufficient, report UNKNOWN unless an independently sufficient confidence interval proves target gap. No target-NO from missed samples.

This conditional counting is strictly a reduction for arbitrary signed partitions with verified regular code and nonvanishing event-density regime; the next section explains why its direct use at the ordinary raw native entropy threshold is NOT a stronger universal solver.

## 3. Direct raw B2 decision temperature: rigorous exponential rarity

Native proper cubic square A, N columns/rows. Let C=rowspan_GF2 A, K=ker A, d=dim_GF2 K. Odd affine chart x=1+y,y∈K (all-one odd reference). Every odd word has integer Q3(x)=(3|x|−N)/2≥0. If u=3t/4, z=tanh u>0, then exact partition

    Z(t)=sum_{odd x} exp(-t Q3(x))
        =2^d exp(-tN/4)(cosh u)^N F_C(-z).

Define its positive normalized companion

    M(t)=2^d exp(-tN/4)(cosh u)^N F_C(+z)
        =sum_{y∈K} exp(-tN/4+u sum_i (-1)^{y_i})
        =exp(tN/2) sum_{y∈K} exp(-3t|y|/2).                   (4)

The second equality follows by expanding product cosh(1+zχ) and uniform kernel character orthogonality. The homogeneous zero y term gives

    M(t)≥exp(tN/2),      Z(t)≤2^d,     p=Z(t)/M(t)≤2^d exp(-tN/2). (5)

This floor on M makes a simple positive-normalized upper bound M≥Z useless by itself for certifying Z<1 at t>0. The finite positive-tail upper bounds for F_C(+z) remain algebraically true but cannot beat this floor for a valid raw code. The same observation constrains any threshold-event sampling based solely on normalization M.

For odd chart, exact trim property for legal fixed-gap promise: Q3=q, W=(N+2q)/3, remove excess selected bits down to N/3 (when divisible, proper B2 setting). Initial odd defects zero; remove 2q/3 bits, each touches ≤3 rows, D≤2q. If every legal word D≥εN then q≥δN with δ=ε/2. (Same standard premise as prior partition proof.) At t=(d+2)/(δN), exact YES Z≥1, fixedgap NO Z≤2^d exp(-tδN)≤exp(-2)<1/4. But (5) gives

    p≤exp( -(1/(2δ)−ln2)d −1/δ ).                             (6)

For fixed δ<1/(2 ln2), certainly the small-gap regime, coefficient of d positive. Thus the inverse-QP p premise for this FULL raw signed partition at this decision temperature forces d=O(log² N). Straight exact enumeration of 2^d odd phases is already QP there. Similarly p inverse polynomial forces d=O(log N), straight P enumeration. This is an honest method boundary: positive event identity improves sign estimation, but at the usual entropy-suppressing t no generic QP leap occurs. Other structured weighted/canonical charts or temperatures require separate analysis, not a claim all randomized solvers limited.

## 4. Stronger correction: expansion + tiny exception + low GF2 entropy cannot occur at all

Supersedes the qualification of prior addendum b4-native-actual-highgirth-row-basis-global-boundary-expansion-small-exceptional-support-low-GF2-entropy-implies-extensive-odd-score-NO-only-structural-method-boundary-20261228-addendum.md. That note proved absence of exact YES in the asymptotic regime using a positive partition upper bound. The conclusion true but now stronger: the regime itself is inconsistent for any sequence of native raw codes, including NO. Explain using an exact homogeneous-zero lower bound omitted from the earlier interpretation. This also explains why the finite positive bound alone cannot be useful as raw threshold test. No cancellation-proof claim changed.

Recall C=rowspan A of connected proper square cubic raw inventory N, full binary nullity d. Let B' be independent residual actual-row basis bank and L a complementary exceptional code subspace of dimension ell so C=span B'⊕L. Let b be the material support-union size of L. Row overlap max degree Δ=6 (if a smaller degree measured, replace by at least 1). Assume actual global boundary expansion

    |∂S|≥α |S| for every nonempty connected subset S of B' rows, α>0 fixed,

where ∂S is xor of row material indicators. Incidence girth g grows. For 2|S|<g, the row/material induced incidence of a connected S is forest/tree and degree count gives |∂S|=|S|+2+2n3≥|S|+2 (n3 degree-three material count). Number of connected size-s subsets≤N(4Δ)^{s−1}, standard rooted spanning tree traversal bound as in earlier audited proof. Distinct connected components of a row subset share no material, hence boundary weights add. For z∈(0,1) the positive partition satisfies, by summing all collections and dropping incompatibility,

    ln F_B'(+z) ≤ sum_{nonempty connected S} z^{|∂S|}
       ≤ 2 N z³ + [N/(2Δ)] (4Δ z^α)^{ceil(g/2)},             (7)

when 4Δ z≤1/2, 4Δ z^α≤1/2. Indeed small s geometrically sum N z³(4Δ z)^{s−1}, large s sum N/(4Δ)(4Δ z^α)^s. This is the earlier positive bound, independent of YES or NO. For any l∈L, c'∈span B', |l+c'|≥|c'|−|l|≥|c'|−b, so F_C(+z)≤2^ell z^{-b} F_B'(+z). On the OTHER hand exact MacWilliams formula gives

    F_C(+z) = 2^{-d}(1+z)^N
               sum_{y∈K} ((1-z)/(1+z))^{|y|}
             ≥ 2^{-d}(1+z)^N                                (8)

from y=0. Combining:

    (d+ell) ln2 + b ln(1/z)
      ≥ N [ ln(1+z) − 2z³ − (4Δ z^α)^{ceil(g/2)}/(2Δ) ].      (9)

Choose fixed sufficiently small z0 depending only on α,Δ, e.g. min(1/8, 1/(8Δ), (1/(8Δ))^{1/α}); then both geometric premises and 2z0³≤(1/4)ln(1+z0) hold. As g→∞ the last term≤(1/4)ln(1+z0) eventually. Thus

    (d+ell) ln2 + b ln(1/z0) ≥ (N/2) ln(1+z0) = Ω_{α,Δ}(N).    (10)

In particular d+ell+b=o(N) impossible for ANY such sequence. More quantitative: if b≤k ell (exception generated by weight≤k bank) and d=o(N), a complementary fixed global expansion demands ell=Ω_{α,Δ}(N/(k+1)). This is a method-premise tradeoff, not lower on actual target solver. For variable α not bounded away from zero, inequality (9) still valid under its explicit z conditions; do not infer a uniform linear lower then.

This superseding stronger asymptotic statement is independent of any odd score, NO premise, real nullity or PCP. The previous NO-only asymptotic premise had no instances, rather than a nontrivial NO class. Finite conditional signed polymer algorithm can still apply when d/ell/b are sufficiently large or other parameter regimes/condition numbers hold; no contradiction there. Positive-z raw normalized cap's triviality also follows directly (4), without expansion. We should not use earlier formal positive bound alone to claim promise distinction.

## 5. Circuit avoidance density certificates and limitation of singleton deletion

A positive lower bound for E(A) can be acquired if a verified covering family of odd circuit witnesses is manageable. Conditional on all other activation choices S in RC law, inclusion odds for edge i are those of Bernoulli z_i multiplied by 2^{1−(r(S+i)−r(S))}, multiplier either 1 or2. Thus conditional inclusion probability lies in

    [ z_i, z_i^+ = 2 z_i/(1+z_i) ].

The same bounds hold under any PARTIAL prefix by conditional expectation; couple sequentially with independent uniforms to stochastically dominate RC by independent Bernoulli(z_i^+) product B^+. Decreasing E probability under RC at least its product-law probability.

Let explicit family ℱ of nonempty label subsets have verified property: EVERY odd circuit contains some W∈ℱ. Then absence of all W⊆A implies E(A). Under independent Bernoulli, decreasing cylinder events {W not⊆A} are positively associated (Harris inequality, elementary induction on independent coordinates), and their intersections remain decreasing. Hence

    p ≥ product_{W∈ℱ} (1−product_{i∈W} z_i^+).                (11)

This is a positive rational mechanically computable lower bound for verified polynomially sized family. Alternatively combine verified truncated odd-circuit enumeration plus union-bound tail if such tail is available; not a generic circuit-cover acquisition. Measured −log of this product O(log² N) suffices for conditional estimator §2, but §3 limits direct raw decision temperature. Do NOT assume a generator-row family covers all odd circuits: long nonlocal relation witnesses were precisely earlier obstruction.

Singleton deletion is exactly original odd-chart support condition, not a free way around it. A set S hits every odd circuit iff C shortened to E\S has every word even. Equivalently the parity linear form c→1.c vanishes on kernel of projection C→GF2^S, hence factors through that image and extends to some x_S linear functional on all GF2^S. Set x=0 outside S. Then x.c=1.c for all c∈C, i.e. x∈1+C^perp. Conversely such x vanishing off S forces every supported-off-S cycle even. Thus a singleton hitting certificate is verified exactly by Gaussian elimination and coincides with existence of actual odd chart word supported on S. Minimum weighted such deletion size equals minimum weighted odd chart support, not automatically cheaply acquired. Formula (11) for singleton S gives p≥product_{i∈S}(1-z_i)/(1+z_i), which can still be extremely small.

At fixed z, disjoint direct-sum codes factorize signed partition/event probabilities; estimate each component separately if individual density suitable, even if global density exponentially small. More complex annealed conditioning across nontrivial sum trees would need actual sampling from E-conditioned RC law or another exact structure; simply sequential acceptance compounds rare probabilities and is not a proof of efficient general sampler. No mixed-field or arbitrary odd-boundary FPRAS is assumed.

Fixed elementary sanity: C={000,111} cycle code of a triangle, z_i=1/2. F_C(+z)=9/8, F_C(-z)=7/8; RC event fails exactly when all three edges activated, which has probability 2/9 under (2). Thus p=7/9. For a direct sum of J such triangles (or a connected graph joining them by bridges, same cycle code), p=(7/9)^J exponentially small, even though underlying matroid regular. Factorization still computes it, so this is rarity for direct global sampling, not an algorithm lower bound. No raw physical generation.

All conclusions conditional or method-boundary as stated. NP⊆BPP and NP⊆BPTIME(n^{O(log n)}) remain unproved.
