# Sharp second-order unrestricted reciprocal coefficient and margin-budget rigidity

Let

    C^-_(q,n)=liminf_(δ↓0) [D(q+1/n+δ)−E(q+1/n+δ)]/δ^(3/2),
    C^+_(q,n)=limsup_(δ↓0) [D(q+1/n+δ)−E(q+1/n+δ)]/δ^(3/2),
    S_n=sqrt(1−1/n).

The actual lower and true unrestricted flow upper gave exact high-degree leading 2. Here we sharpen this to a two-term law, uniformly in integer q≥1 at the level of these asymptotic coefficients:

    lim_(n→∞) n[2−C^-_(q,n)/S_n]
      = lim_(n→∞) n[2−C^+_(q,n)/S_n] = 2,

equivalently

    C^-_(q,n)=2−3/n+o(1/n),   C^+_(q,n)=2−3/n+o(1/n).

The same limits hold along every sequence q=q(n)≥1. No claim of fixed-n equality, finite-δ uniformity in growing n,q, or a third-order coefficient is made.

Furthermore every sequence of competitors attaining this two-term high-degree value has a genuine **margin-budget concentration law**: after first taking δ→0 at each fixed reciprocal degree, then n→∞, asymptotically all its normalized excess budget lies at

    d ≈ (S_n/n) sqrt δ.

Precisely, any weak subsequential limit at fixed n of full excess-budget measures weighted by p_i d_i/δ, on compactified y=(n/S_n)d_i/sqrtδ∈[0,∞], converges weakly to point mass at y=1 as n→∞, for sequences whose normalized gain coefficients satisfy G_n/S_n=2−2/n+o(1/n). This is a measure of excess budget, NOT a statement that most columns have such excess, nor a full first-moment assertion ruling out tiny escaped mass.

The novelty beyond the single weighted covariance flow inequality is to use **all threshold scores** to compare the distribution of actually delivered short-primary gain against the true column margin resource. This creates a transport/measure constraint and forces the previously missing first-order tail-resource penalty.

## 1. The finite-degree theorem and its cutoffs

Use the established unrestricted cleaning/escape and flow-cancellation proofs, including the finite-degree slot-strengthening supplement. For fixed n,q, consider any gain coefficient G realized as a limit of physical competitors g/ε³ with ε=sqrtδ→0 (or choose a subsequence for limsup). All proofs first take δ/type-bank limits as previously specified, then ε→0 with fixed cutoffs. They give cutoff quantities for retained medium K and ALL retained score w_i=d_i/(Aε)∈[0,1], A=S_n/sqrt(1−κ)+η, where each regular short good medium primary has β∈[0,1] chosen by exact source path decomposition.

Define two positive finite measures on w∈[0,1] by weighting retained medium type margins, and actual utilized short primaries:

    M_ε = Σ_(i∈K) [p_i d_i/ε²] δ_(w_i),
    T_ε = (nε²)^−1 Σ_(reg short good K primary cells) w_i β_c δ_(w_i).

Sums average over actual arrays and normalize by width. The previous notation is

    m=M_ε([0,1])≤1, θ=T_ε([0,1]),
    μ=∫w dM_ε, ψ=∫w dT_ε.

At the end of the usual ordered limits ε→0, τ↓0, L→∞, ζ↓0, κ↓0, η↓0, one can take weak compact subsequential limits of these positive measures (m≤1, θ bounded by n−1 times the scaled slot mass). Write the limits M,T and the same scalar names. The established flow gain and combined moment inequalities give

    G/S_n ≤ 2θ+μ,
    (θ+μ)^2+ψ≤1,
    ψ≥θ²/(n−1).                                        (1)

These follow from actual source-to-demand flow, with errors vanishing in the given order and positive diagonal remainder retained. At every cutoff before taking limits,

    ∫ (1/(n w)) dT_ε
        = (n² ε²)^−1 Σ_(reg short good K primary cells) β_c
        ≤ (n−1) M_slots/n²
        ≤ (n−1)/(n(1−κ))+o(1).

Here K consists of strictly positive-height types, so every w>0 before limits; if a slot has fewer than n−1 actual original cells, it only strengthens the inequality. By lower semicontinuity of 1/w on [0,1] with value +∞ at zero, the final measure obeys

    ∫ (1/(n w)) dT ≤1−1/n.                             (2)

In particular T has no positive mass at zero. This is a count/capacity fact, not a new covariance assumption.

## 2. All threshold scores compare delivered primary measure to resource measure

For any subset B of retained medium types at fixed cutoffs, use the ACTUAL nonnegative type score w_B=w_i on B, zero elsewhere. We count only regular-short good B primary interactions, with utilization β already chosen by the previous full-score flow. This thinning is legitimate because every distinct-column product is nonnegative. No need to recompute flow for this restricted score. Discard all tails in this lower bound, as they only contribute nonnegative pair interactions. Replace actual z by a0 at total o(ε²) error using the same cleaned short-row absolute deviation bound ∑_short|x|=O(ε³). This error is uniform over B, even if B depends on the competitor or ε. The diagonal subtraction after thinning is bounded by linear β exactly as before (w²β²≤w²β).

Split original cells among their ℓ virtual missing slots and pad empty slots to M* as before. Put θ_B=T_ε(B), ψ_B=∫_B w dT_ε, m_B=M_ε(B), where for a general type subset these are the corresponding type sums (for threshold subsets they are precisely measures on w). By Jensen,

    n Cross(w_B)/ε² ≥ (n/M*) θ_B²−ψ_B−o(1).

The same original full covariance comparator, now on the restricted score w_B, gives

    n Cross(w_B)/ε² ≤ (S_n²+o(1)) (m_B/A)^2
                      ≤(1−κ)m_B²+o(1).

Uniformity in B holds because all these scores are between zero and one, their actual margins ≤a0+Lε, Σ p_i w_i≤ε/A, and the lower interaction error is bounded by the total cleaned short deviations. Thus n/M*→1−κ implies uniformly over arbitrary B

    θ_B−m_B ≤ sqrt[(M*/n)(ψ_B+o(1))]+o(1)
             ≤ sqrt[(M*/n)ψ+o(1)]+o(1).                (3)

We may write the second bound using nonnegative errors tending to zero; θ_B,m_B≥0 and their boundedness justify the passage from squares.

After ordered limits, for every Borel set B⊂[0,1],

    T(B)−M(B) ≤ sqrt(ψ).                               (4)

For full rigor first take sets whose boundary has zero measure under T+M, and apply uniform (3) and weak convergence. These include finite unions of intervals with endpoints avoiding the at most countably many atoms, and the entire compact space. By regularity, arbitrary Borel sets can be approximated in T+M measure by such finite unions (first compact inside an open set, then finite cover by small intervals with non-atomic endpoints). Taking errors to zero gives (4). Equivalently the positive mass of the signed measure T−M is at most sqrtψ. This remains true at each cutoff stage with the appropriate M*/n and error, so the nested weak limits are valid; no finite type count uniform convergence assumption is being made across ε.

For any nonnegative bounded measurable function f≤R, (4) implies

    ∫ f dM ≥ ∫ f dT − R sqrtψ,                           (5)

by layer cake or signed-measure decomposition.

## 3. A resource penalty from truncated scaled height

Fix arbitrary R>0 and let f(w)=min(nw,R). By (2),

    ∫ 1/f dT ≤ ∫1/(nw) dT + θ/R
              ≤ 1−1/n+θ/R.

There is no atom with f=0 under T. Cauchy on T, treating zero total mass trivially, gives

    ∫ f dT ≥ θ²/(1−1/n+θ/R).

Also ∫ f dM ≤ n μ because f≤nw. Applying (5),

    n μ ≥ θ²/(1−1/n+θ/R) − R sqrtψ     for every R>0.    (6)

This is a new necessary moment law connecting actual margin budget to utilized short primaries. It is not obtained by testing a weighted score a second time with the same constant; the threshold family (3) is essential. Note that type probability itself need not approximate primary utilization, only the weighted budget measure after these constraints.

## 4. Sharp high-degree second-order upper

For any sequence n→∞, q arbitrary and coefficients G_n≥0 put v_n=G_n/S_n. We want the largest possible v_n. If n(2−v_n) is unbounded above along a subsequence, the desired lower bound on its liminf defect is automatic there; otherwise pass to a subsequence with v_n≥2−O(1/n). For near-supremal coefficients this always holds by the actual lower.

For each fixed n choose the measures/scalars from sections 1–3. From (1), write z=θ+μ≤1. Then

    v_n≤2z−μ,
    2−v_n ≥ μ+2(1−z) ≥ μ+ψ,                            (7)

using z²+ψ≤1 and 2(1−z)≥1−z². Thus μ,ψ=O(1/n), and θ=1−O(1/n). The primary count bound ψ≥θ²/(n−1) gives liminf n ψ≥1. For fixed R, (6) and ψ→0 yield

    liminf_(n→∞) n μ ≥ 1/(1+1/R).

Let R→∞ AFTER n→∞, obtaining liminf n μ≥1. Equation (7) now proves

    liminf_(n→∞) n(2−v_n) ≥2.

All inequalities (1)–(7) are independent q; earlier cutoff constants depending n,q vanish separately for each fixed n,q. Hence this conclusion holds uniformly over varying q(n).

The actual maximal rare short-primary lower from previous work satisfies

    L_n/S_n = 2 sqrt[(n⁴+2n³+n²−n−2)/(n+1)^4]
             = (2n/(n+1)) sqrt[1−(n+2)/(n²(n+1)^2)]
             = 2−2/n+O(1/n²).

This lower is valid on the original unrestricted liminf, for every q≥1. Use it and the preceding limsup upper to sandwich both coefficient bounds. Multiplying by S_n=1−1/(2n)+O(1/n²) gives exactly 2−3/n+o(1/n) unnormalized. The sequential nature of these limits is crucial: n and q are not allowed to diverge before taking δ→0 in each coefficient.

## 5. Two-term near-extremizer rigidity

If v_n=2−2/n+o(1/n), then (7) and the separate lower limits force

    n μ→1,    n ψ→1.

In addition v_n≤2(θ+μ)−μ gives limsup n(1−z)≤1/2, while z²+ψ≤1 gives the reverse lower limit. Hence

    n(1−z)→1/2,    n(1−θ)→3/2.

These are normalized source/slot moment identities, not a statement of finite-n exact optimizer uniqueness.

For utilized primary measure T, rescale to y=n w. Then

    ∫ y dT=nψ→1,  ∫1/y dT≤1−1/n,  T([0,1])=θ→1.

The nonnegative function y+1/y−2=(sqrt y−1/sqrt y)^2 therefore has integral tending to zero. For each fixed η>0 it is strictly bounded away from zero on {|y−1|≥η}, including near zero and infinity. Thus the utilized primary measure after rescaling to y concentrates at1 and has total mass→1. (It also has asymptotic reciprocal moment1 by Cauchy.) 

The budget measure M has m≤1 and by (4) with the entire space m≥θ−sqrtψ→1. Its total variation discrepancy with T tends to zero: the positive part of T−M is ≤sqrtψ, and the other part differs from it by m−θ=o(1). Rescaling measures to y=nw preserves this discrepancy bound. Thus the retained medium margin budget M also concentrates at y=1. This proves a real resource rigidity, stronger than mere scalar coefficient convergence.

To compare with the FULL original margin budget, fix n and a near-optimal physical competitor sequence, and any weak accumulation point ν_n of its full measure Σ_i p_i d_i/ε² δ_((n/S_n)d_i/ε) on compactified [0,∞]. Work along the subsequence realizing ν_n and the chosen gain G_n. At each fixed cutoff the retained M_ε, after replacing coordinate w by y=nw, is a submeasure of the full budget with its y coordinate scaled by S_n/A (because w=d_i/(Aε)). The full measure fix n after ε→0 is ν_n under this continuous dilation. At successive weak cutoff limits, integrate any nonnegative continuous bounded test function on the compactification; submeasure domination persists. Finally A→S_n, and the dilation converges uniformly on the compactified coordinate space (e.g. use y/(1+y)). Therefore the final rescaled M is a submeasure of ν_n. This argument does not require that every cutoff retains all types or that any escaped first moment vanishes.

Since m→1 as n→∞, ν_n minus this submeasure has mass→0. Consequently the completely unrestricted original full excess-budget laws ν_n concentrate at y=1. This is the announced rigidity. We do not assert a first moment for ν_n: a vanishing fraction of budget at very large y can have large first moment, and is not excluded by weak concentration. Nor do we claim all columns have the same scaled excess, because the measure weights by excess d itself.

## 6. Remaining questions

This closes the original unrestricted leading and first correction in high reciprocal degree. The stored budget's concentration at exactly d≈S_n sqrtδ/n explains why the maximal short-primary construction achieves the sharp first two terms despite the many additional finite-degree rare-scale mechanisms. The finite-n optimal coefficient, and the next correction of order n^-2, remain open. The theorem is not a proof that the lower construction is already globally optimal for every n.

