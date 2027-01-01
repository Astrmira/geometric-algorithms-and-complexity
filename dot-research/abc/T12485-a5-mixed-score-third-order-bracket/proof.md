# Mixed-score flow cancellation, retained tail energy, and a third-order high-degree bracket

This further uses the SAME original unrestricted physical covariance and fairness-flow packet, but tests the cross-score pair (w²,w), rather than only w against itself. The consequence is a new necessary finite-degree scalar constraint, and a narrower high-degree third-order bracket.

Write C^±_(q,n) for the unrestricted reciprocal asymptotic coefficients as before, S_n=sqrt(1−1/n). The presently proved bounds are

    liminf_(n→∞) n²[C^-_(q,n)−2+3/n] ≥ 11/4,
    limsup_(n→∞) n²[C^+_(q,n)−2+3/n] ≤ 13/4,

uniformly along any integer q=q(n)≥1. Equivalently, after dividing coefficients by S_n, the third-order bracket is [2,5/2] around 2−2/n. The lower is the previously constructed physical maximal rare-short bank; the upper is new. The exact third-order constant remains open, as does each fixed-n exact coefficient.

## 1. Retain the actually used tail source measure

Use the exact unrestricted flow-cancellation theorem and its quantitative second-order supplement, with the same ordered cutoffs and original physical arrays. Score w_i=d_i/(A ε) on all retained types, A=S_n/sqrt(1−κ)+η, zero on excluded types. The source path deletion yields used source s_i on medium K, split as used tail-energy v_i and positive short primary utilization β, with

    s_i = v_i + 2a0 Σ_(regular short good type i) d_i β_c,
    0≤v_i≤p_i d_i².

In addition to measures M_ε,T_ε of the second-order theorem, retain the used tail-energy measure

    V_ε = Σ_(i∈K) [v_i/(A ε³)] δ_(w_i).

This is dominated by w times M_ε, by the exact per-type tail cap (sum of cap-overflow errors was already an error source). Through the same weak ordered cutoff limits, extract M,T,V with

    V≤w M,
    h=V([0,1]), ν=∫w dV,
    θ=T([0,1]), ψ=∫w dT, μ=∫w dM, z=θ+μ.

All these finite positive measures are uniformly bounded for fixed n; the weak measure domination survives by testing continuous nonnegative functions. Since V≤wM, V has no atom at zero and ∫1/w dV≤M([0,1])≤1. Thus Cauchy gives

    h≤μ,   ν≥h².

By actual source decomposition, G/S_n≤h+2θ≤2z−μ. The earlier w-score full transfer cost retained Σ_i w_i s_i/(A ε³)=2ψ+ν, rather than just 2ψ. Thus keeping this positive used tail term from the exact flow identity, and the short-row Jensen lower, gives

    z²+ψ+ν≤1,     ψ≥θ²/(n−1).                           (1)

The measure inequality V≤wM, and this strengthened moment, use actual delivered energy, not all potential raw tails.

## 2. Actual full mixed-score transfer charge

Put u_i=w_i² (on the same retained type set). For two nonnegative scores a,b write Cross(a,b) for the symmetric bilinear version of actual ordered distinct-column row interactions; explicitly each actual unordered pair of cells of distinct columns contributes (a_i b_j+a_j b_i)s_i s_j. This is the bilinear form underlying the same exact physical covariance, not an independent spectral budget.

On each clean full row of actual matched negative to clipped positive shifts, a donor of type i transfers matched energy f=2a0 y to a recipient of type j, with y≤d_j=A ε w_j. Its original mixed interaction is at least

    (a0−τ)^2(w_i² w_j+w_j² w_i)
       ≥ (a0−τ)^2 w_i² w_j
       ≥ a0 c_τ w_i² f/(2 A ε),      c_τ=(1−τ/a0)^2.

This explicitly retains one of the two ordered mixed terms, hence the factor 1/2 compared to the equal-score transfer charge. Each actual unordered pair can carry at most one direction of the matching, and the actual pair is counted only once in this lower bound (including different columns of the same type). Summing over full rows and using the source-selected subflow f'≤f, weighted type demand p_i g=o(ε³) after multiplying by w² (since Σ p_i w_i²≤ε/A), gives

    n Cross_clean_full(u,w)/ε²
       ≥ (c_τ/2) Σ_i w_i² s_i/(A ε³)−o(1).

The source allocation identity in the same physical β cells is

    Σ_i w_i² s_i/(A ε³) = ∫w² dV_ε + 2 ψ_3,
    ψ_3=(n ε²)^−1 Σ_(regular short good K primary cells) w_i³ β_c.

Therefore the mixed full-row cost is ≥c_τ ψ_3−o(1), even after dropping its nonnegative used-tail part.

## 3. Actual short mixed score cancels its own physical diagonal

On the regular short good K primary cells thin BOTH actual scores u,w by the same utilization β∈[0,1]; keep all good K actual tails. Every mixed pair product is nonnegative, so this only lowers the original mixed interaction. Replace actual primary entries by a0 (same uniform Oε³ score product + diagonal error from Σ_short |x|), remove actual raw tail-square terms in the mixed diagonal (bounded by actual tail-square sum Oε³), and truncate tail mass to missing-slot capacity if necessary (loss Oε³). Split actual original primaries and tail aggregates among ℓ virtual slots, preserving the same at-most-n−1 original primary cells and tail capacity one per slot in a0 units. 

The product of the two sums of nonnegative scores across all slots of a row dominates the sum of their individual slot products. The subtracted mixed primary diagonal is unchanged and equals a0² Σ w_i³ β_c²≤a0² Σ w_i³ β_c; raw tail diagonal errors were already bounded. All same-type primary/tail cross terms in the original row are still in the product. With padded M* slots per ε² and normalized slot probability, define

    X_1=Σ_primary w_i β_c + Σ_tail w_i ρ_i,
    X_2=Σ_primary w_i² β_c + Σ_tail w_i² ρ_i,

where tail units ρ_i have total at most one. The original actual mixed interaction on these regular short rows then obeys

    n Cross_regular_short(u,w)/ε²
       ≥ (M*/n) E[X_2 X_1] − ψ_3 − o(1).

Precisely the SAME ψ_3 is paid by the full-row transfer bound of section 2 as c_τ→1. Full and short pair sets are disjoint row classes. Neither original score is adaptively changed in the full covariance comparator; the β-dependent thinning only supplies a physical pair lower bound.

The effective unweighted count in one slot is Σ β_c + Σ ρ_i≤n, from n−1 available original cells plus tail mass≤one. Cauchy on these weights shows X_2≥X_1²/n, hence E[X_2 X_1]≥E[X_1³]/n≥(E X_1)³/n. The bound on retained tail mass gives E X_1≥(n/M*)[θ+(μ−ρ_cut−o)_+] at fixed cutoffs, and after the same ordered limits this means E X_1≥z; M*/n→1. Summing actual full and short costs, sending τ↓0 at fixed L before the remaining cutoff limits, and using uniform boundedness of ψ_3 therefore yields

    limiting (or liminf) normalized n Cross(u,w)/ε² ≥ z³/n.   (2)

All errors above are uniform in type counts by the underlying actual short deviation and tail error estimates, and the two scores are bounded by one. We may keep a convergent subsequence of the normalized full covariance matrix's three relevant scalar entries as we take the cutoff limits, or simply bound the upper by its limiting expression below. There is no attempt to use the slot probability space as a real array for a covariance upper.

## 4. Mixed-score PSD Cauchy gives the scalar resource law

Let B=S_n²/A² at fixed cutoffs and m_tot=ε^-2Σ_retained p_i d_i≤1. Let m_u=ε^-2Σ_retained p_i w_i d_i, so m_u=μ+O(ζ/A) since retained low d≤ζε. The exact type covariance deficit F satisfies

    F(a,b) = M_full(a) M_full(b)/(q+a0+δ)
             −(q+e)(Σ p_i a_i)(Σ p_i b_i)−Cross(a,b),
    F≽0.

All scored types have d_i≤Lε. Thus after normalizing by n/ε² the comparator terms for (w,w), (u,u), (u,w) are respectively B m_tot²+o(1), B m_u²+o(1), B m_tot m_u+o(1). The signs and constants follow from the exact C0+O(Lε) expansion and nonnegative bounded scores with means O(ε).

Denote normalized total equal-score Cross(w,w) by C_w. By F PSD Cauchy,

    n Cross(u,w)/ε² ≤ B m_tot m_u
        + sqrt[(B m_u²+o(1))(B m_tot²−C_w+o(1))]+o(1),

using the nonnegativity of actual Cross(u,u) to upper the first deficit diagonal. After cutoff limits B→1, m_tot≤1, m_u→μ. The equal-score actual lower in section 1 gives C_w≥z²+ψ+ν in these limits. Therefore

    n Cross(u,w)/ε² ≤ μ [1+sqrt(1−z²−ψ−ν)]

in the limiting upper (if a residual is zero, continuity handles it; PSD ensures nonnegative radicand). Combine with (2):

    n μ ≥ z³ / [1+sqrt(1−z²−ψ−ν)].                   (3)

Together (1), h≤μ, ν≥h² and v=G/S_n≤h+2θ form a new universal scalar relaxation for the original unrestricted coefficient. No claim that all points of this relaxation are realizable. Its fixed-degree upper may be optimized as a finite-dimensional inequality; any numerical exploration of that optimization is only a diagnostic. For example even dropping ν gives a stronger finite-degree restriction than the preceding slot-only bound, while keeping ν is essential to the third-order derivation.

## 5. High-degree third-order upper

Use the previous quantitative proof C^+/S_n=2−2/n+O(n^-2), and consider any near-supremal coefficient sequence G_n with v_n=G_n/S_n≥actual lower. In particular v_n≥2−2/n for sufficiently large n. The verified quantitative estimates for its moments are

    ψ = 1/n+O(n^-2), μ = 1/n+O(n^-2),
    θ = 1−3/(2n)+O(n^-2), z=1−1/(2n)+O(n^-2).

Because v_n≤h+2θ, the actually used tail source satisfies h≥1/n−O(n^-2); its upper h≤μ gives h=1/n+O(n^-2). By ν≥h²,

    liminf n² ν≥1.

This argument is a lower bound on the ACTUALLY USED tail energy weighted by w, not an assumption that the raw-tail upper is reached for every type.

Define bounded variables

    Z_n=n²[z−1+1/(2n)],
    M_n=n²[μ−1/n],
    r_n=sqrt(1−z²−ψ−ν),    t_n=n r_n.

The last is bounded by (1), the above quantitative estimates, and ν≥0. In any convergent subsequence of these bounded variables, the finite-count Cauchy inequality gives

    ψ≥θ²/(n−1)=1/n−2/n²+O(n^-3),

uniformly since Z_n,M_n bounded. Also

    z²=1−1/n+(1/4+2Z_n)/n²+O(n^-3).

Together with ν≥(1−o(1))/n², this yields

    t_n²≤3/4−2Z_n+o(1).

The mixed inequality (3), using r_n=t_n/n and z³=1−3/(2n)+O(n^-2), gives

    μ≥1/n−(3/2+t_n)/n²+O(n^-3),
    M_n≥−3/2−t_n+o(1).

Consequently

    n²[v_n−2+2/n] ≤ 2Z_n−M_n
          ≤ 3/4−t_n²+3/2+t_n+o(1)
          = 9/4+t_n−t_n²+o(1)
          ≤ 5/2+o(1).

All preceding moment laws after fixed-n cutoffs are independent q, so this holds along arbitrary q(n). The exact actual lower normalized by S_n from its closed formula expands as 2−2/n+2/n²+O(n^-3). Finally S_n=1−1/(2n)−1/(8n²)+O(n^-3), so the third unnormalized coefficient adds 3/4. This proves the stated [11/4,13/4] bracket, without claiming equality or even convergence of the third-order coefficient.

