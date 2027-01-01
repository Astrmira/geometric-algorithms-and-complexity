# Flexible-primary finite-mesoscopic architecture: a uniform high-degree upper and one-rare sharp limit

The three short-primary lower constructions have coefficients tending to 2 as the reciprocal degree n tends to infinity. This theorem establishes, for a much broader architecture with arbitrary actual short rows, the SAME constant-order upper independent of n, and the sharp 2 limit in the one-rare case. It does not yet remove the architecture hypotheses.

## Theorem

Fix integers n≥2, q≥1, a0=1/n, C0=a0(1−a0), S=sqrt(n C0). For δ↓0 set ε=sqrt δ. Consider any physical dominated-fair arrays with common column mean q+a0+δ, subject to these restrictions:

1. Each column has q actual dedicated pure rows of unit entry; the residual rows have sum one and common prescribed column residual margins a0+d_v with d_v≥0 and average excess δ.
2. Every residual column has exactly one designated actual primary entry a0+x_v. Every residual row has at most n primaries (possibly zero). All other nonzero entries in a column are its actual tails, in different cells. Tails may be on any residual row, including full-primary rows and rows with many other primaries. Uniformly over columns and physical arrays, |x_v|=O(ε).
3. There are finitely many fixed mesoscopic rare types i=1,...,r, whose proportions p_i/ε→P_i>0 and whose prescribed excesses d_i/ε→h_i>0. Every remaining low column has d_v=o(ε) uniformly. The number of low types, their margins and physical groupings may vary arbitrarily. 
4. Require exact type-average fairness for e (full raw per-column square energy q+e), fixed margins and PSD dominated covariance as in the unrestricted A5 reduction. Arbitrary mixtures of physical arrays under fixed margins are allowed, and all normalized sums below include this mixture. Scores used below are constant on each prescribed type, so apply to this same full PSD.

Then

    limsup (e−a0²)/δ^(3/2) ≤ (1+sqrt(5)) S.

If r=1, the stronger bound

    limsup (e−a0²)/δ^(3/2) ≤ 2 S

holds. The existing maximal-rare-short construction satisfies these hypotheses (r=1), and achieves lower

    L_n = sqrt(4(n−1)(n^4+2n³+n²−n−2)/(n(n+1)^4)).

Consequently the supremal coefficient in this one-mesoscopic-rare flexible architecture converges to exactly 2 as n→∞. The three lower constructions are actual unrestricted candidates, but this upper is **not** yet for unrestricted arrays. In particular we impose near-packed primary entries, finitely many mesoscopic scales and no columns with negative residual excess.

## 1. Preliminary physical energy estimates

Write all total masses, counts and square sums divided by the number T of columns and averaged over physical arrays. Let x be a primary deviation from a0, W=d−x its entire nonnegative tail mass, and X=Σ x. From x≤d and d≥0 we have Σ x_+≤δ, Σ |x|≤2δ−X, Σ W=δ−X. Uniform primary and margin assumptions give |x|,W≤Kε for a fixed K along each sequence. Thus exact fair energy satisfies

    g=e−a0² = 2a0 X + Σ x² + Σ_(tail cells) w²
                ≤ 2a0 X + K ε(3δ−2X).

For positive g and sufficiently small ε this gives X≥−O(ε³). It suffices to treat subsequences with g≥0; negative g cannot exceed the asserted bounds.

Call a row full if it has n primaries, short otherwise. Each physical array has exactly (a0+δ)T residual rows and T designated primaries. For a short row let ℓ=n−number of primaries, so 1≤ℓ≤n. The exact global missing-slot budget is

    Σ_short ℓ = nδ.

In particular the number of short rows/T is at most nδ, and their positive primary deviation total is O(ε³). On a full row sum of x is exactly minus total tail mass on that row. Hence

    X = Σ_short x − W_full,
    W_full = O(ε³), X=O(ε³).

Here Σ_short x=O(ε³) in absolute value by both short count and uniform bound. Full-row raw tail squares are O(ε⁴). These observations neither exclude physical tails on full rows nor assume short rows have exactly one missing slot.

For a nonnegative type score u, the real covariance domination gives

    Cross(u,u) ≤ Σ_i p_i u_i Σ_j p_j u_j C_ij,

where Cross is the sum of actual distinct-column same-row products and C_ij=(q+a0+d_i)(q+a0+d_j)/(q+a0+δ)−q−e. This is the quadratic PSD condition F≽0, not an assertion of entrywise nonnegative F. For disjoint nonnegative u,v, all actual Cross terms are nonnegative, so applying the diagonal bound to c u+v/c and optimizing c>0 gives Cross(u,v)=O((Σ p u)(Σ p v)). Explicitly 2 Cross(u,v) ≤ Cross(cu+v/c,cu+v/c) ≤ K(c Σpu+Σpv/c)^2; use c²=Σpv/Σpu when both positive. If one mean vanishes its score is zero, so the bound is immediate. Here C_ij=C0+O(ε) uniformly: from X=O(ε³) and the first square bound we have g=O(ε³).

With u=rare indicator, v=d on low and zero on rare, this gives Cross(u,v)=O(εδ)=O(ε³). A full row containing rare and low primaries has actual rare primary at least a0/2 and actual low primary at least a0/2, for sufficiently small ε, so its total low margin budget is bounded by a constant times that physical mixed product. Therefore the sum of low d over all full rows with at least one rare primary is O(ε³).

## 2. Low errors vanish, rare squared shifts vanish

Let d_max=max low d=o(ε). On a full low-only row, negative shifts sum to positive shifts plus its nonnegative tail mass. Each positive shift≤d_max; each negative absolute shift≤n d_max+row tail mass. Consequently the sum of squared deviations across these rows is at most

    n d_max Σ |x| + O(ε) n W_full = o(ε³).

For low columns whose primaries are on these rows, W²≤2d²+2x² also implies their total raw tail squares are o(ε³). Other low primaries lie on full rare-containing rows or on short rows. On the former, sum of all their positive deviations ≤their d budget O(ε³) just proved. On the latter, positive deviations total≤n² d_max δ=o(ε³); total low d there is o(ε³) also. Denote their aggregate negative magnitude by N. Their primary square and total raw tail square errors are O(ε)(O(ε³)+N), by |x|,W=O(ε) and W=d−x.

The exact fairness of all low columns gives nonnegative aggregate raw gain, since g≥0. Their total primary linear sum from full low-only rows is −O(ε³), and from remaining low primaries is O(ε³)−N. Thus

    0 ≤ 2a0[O(ε³)−N]+o(ε³)+O(ε)N,

forcing N=O(ε³). All low primary-square and low raw-tail-square terms are therefore o(ε³).

For unweighted rare indicator, actual Cross=O(ε²). Each row with two or more rare primaries has actual distinct-column cross ≥2(a0/2)². There are O(ε²) such rows/T, so their rare squared deviations total O(ε⁴), and so do those on all short rows. On any full row with exactly one rare primary, its deviation absolute magnitude ≤the sum of low absolute primary shifts plus actual row tail mass. By the previous bounds this is O(ε³) in aggregate. Hence across all rare primaries

    Σ_H |x|=O(ε³),   Σ_H x²=O(ε⁴).

For each rare type i its total tail mass satisfies

    Σ_(columns i) W = p_i d_i−Σ_(columns i) x
                        = m_i ε² + o(ε²),    m_i=P_i h_i.

Its total raw tail squares are at most Σ W², which equals p_i d_i²−2d_i Σ x+Σ x², so

    limsup ε^-3 Σ_(tail cells of type i) w² ≤ P_i h_i².

All full-row tails together have total O(ε³), so the actual type-i tail mass on short rows also equals m_i ε²+o(ε²). Clearly Σ m_i≤1 from total prescribed d budget δ. Set m=Σm_i.

Let J_i denote along a subsequence the normalized count of short-row primaries of type i divided by ε². These are bounded by n² and finite in number, so may pass to a joint limit. From X≤Σ_short x, low positives there negligible, and rare positive x≤d_i, true energy yields the leading upper

    G = limsup g/ε³ ≤ Σ_i P_i h_i² + 2a0 Σ_i h_i J_i.       (1)

No assumption is made on the signs of the rare primary shifts or on their actual tail splitting.

## 3. Physical short interaction and virtual missing slots

For nonnegative rare weights w_i, the true Cross bound gives, after dividing by ε²,

    limsup Cross(w,w)/ε² ≤ C0 (Σ_i w_i P_i)^2.

On a short row let j_i count its rare primaries and y_i its aggregate actual rare tail mass. The weighted same-row interaction of distinct rare columns is

    (Σ_i w_i[a0 j_i + y_i])² − a0² Σ_i w_i² j_i + o(1)

per row, in aggregate after dividing by ε². Indeed the actual primary entries differ from a0 by O(ε) uniformly, total rare raw tail square is O(ε³), and the number of short rows/T is O(ε²). Same-type primary/tail interactions are charged in the displayed square, since a tail entry cannot share its designated primary cell. All full-row interactions are nonnegative, so omitting them weakens the bound validly.

Take a weak limiting short-row distribution, weighted by counts/ε². It is supported on finite integer primary counts and bounded real tail vectors. Its row mass bound gives Σ_i y_i≤a0 ℓ in the limit. Each row with ℓ missing slots can be split into ℓ virtual slots: distribute its actual rare primary multiplicities arbitrarily among the slots; also distribute the aggregate nonnegative tail vector among slots with slot total at most a0. This is possible because the total rare primary count≤n−ℓ≤ℓ(n−1), and total tail mass≤ℓa0. One may assign primaries sequentially with at most n−1 per slot, and pour tails sequentially up to slot capacity. No physical array is changed: this is only a lower bound on its interaction. For nonnegative weighted scores the sum of squared slot scores is ≤the squared unsplit row score, while total subtracted diagonal is identical. The limiting weak row distribution exists by compactness: counts and ℓ finite, y bounded; sums are continuous in y, and mixtures simply define finite positive measures. If desired one can use deterministic greedy splits on subsequences; the inequality is independent of which split is used.

By the exact missing-slot count the resulting measure on virtual slots has total n (per unit ε²); normalize to probability. A slot has integer vector j≥0, total j≤n−1, and tail vector ρ≥0 with sum ρ≤1, where ρ=y_slot/a0. The resulting constraints are

    E j_i = J_i/n,  E ρ_i=m_i,
    E[(w·(j+ρ))²−Σ_i w_i² j_i] ≤ n C0 (Σ_i w_i P_i)^2.      (2)

For the tail identity, total actual rare-i short tail mass/ε² tends m_i, and an average of ρ omits the factor n a0=1. For the inequality, the scaled slot-square interaction factor is n a0²=1/n. Individual score w_i=1 and others zero gives, since (j_i+ρ_i)²−j_i≥ρ_i² for integer j_i,

    m_i²≤ n C0 P_i², hence h_i≤S=sqrt(n C0).                  (3)

This individual cap incorporates arbitrary short-row multiplicity, collisions and missing slots; it does not presume Jensen over tail-only rows.

## 4. All finite-mesoscopic-rare uniform bound

Choose a_i=h_i/S∈(0,1], and use w=a in (2). Put

    θ=Σ_i a_i J_i/n, μ=Σ_i a_i m_i, m=Σ_i m_i≤1.

Then n C0 (Σ_i a_i P_i)^2=m² because S²=n C0. Jensen and a_i²≤a_i give

    (θ+μ)^2−θ ≤ m² ≤1.

By (1),

    G/S ≤ μ+2θ = v.

Since θ=(v−μ)/2, multiplying the preceding inequality by4 gives

    (v+μ)^2−2v+2μ ≤4.

As μ,v≥0, it implies v²−2v≤4, hence v≤1+sqrt5. This proves the first theorem, with no n-dependent multiplicative loss besides S≤1.

## 5. One rare type: sharp high-degree coefficient 2

If r=1, write a=h/S, m=P h∈(0,1], θ=J/n. The unweighted version of (2) gives

    F=E[(j+ρ)^2−j] ≤ n C0 P²=m²/a²,

with integer j≥0, 0≤ρ≤1, E j=θ, E ρ=m. Equation (1) gives G/S≤a(m+2θ). We show this quantity ≤2.

First, if θ≤1−m, let R=m/(1−θ)∈(0,1]. (For θ=1 in this branch m would be zero, excluded.) The pointwise inequality

    (j+ρ)^2−j ≥ 2Rρ+R²(j−1)

holds: for j=0 it is (ρ−R)^2≥0, for j=1 it follows from 2ρ+ρ²≥2Rρ, and for j≥2 use j(j−1)≥R²(j−1), 2jρ≥2Rρ. Thus F≥m²/(1−θ), yielding a≤sqrt(1−θ) and

    G/S≤(m+2θ)sqrt(1−θ)≤2

since m+2θ≤1+θ≤2.

Second if θ≥1−m, Jensen gives F≥(m+θ)^2−θ. This bound is strictly positive, since at the branch boundary it equals m>0 and its derivative in θ there is1 and increasing thereafter. Therefore

    G/S ≤ m(m+2θ)/sqrt((m+θ)^2−θ).

For m∈(0,1], define Q(θ)=4[(m+θ)^2−θ]−m²(m+2θ)^2. At θ=1−m,

    Q=4m−m²(2−m)^2≥0,

because m≤1 and (2−m)^2≤4. Its derivative at this boundary is 4(1−m)(1+m−m²)≥0, and second derivative is 8(1−m²)≥0. Hence Q remains nonnegative on the whole branch, proving G/S≤2.

This is tight in n→∞: the already frozen one-rare maximal short-row lower L_n satisfies L_n/(2 S)→1. No finite-n equality is claimed.

## 6. Scope and what remains

Unlike the clean-primary sphere model, this proof permits short rows to contain any number of rare primaries, permits same-type primary/tail coexistence, allows multiple missing slots, and charges their actual covariance cost. The virtual slots analytically explain why the large-degree normalized coefficient need not grow with n even when short-row primary gains dominate. It also matches the one-type lower asymptotically without using neighbor-transfer caps.

The proof still uses a designated near-packed primary in every residual column and a bounded finite collection of rare scales. It does not address truly nonpure columns, negative residual excess, or rare distributions with escaped scales. Extending the uniform bound to these original unrestricted alternatives is open. Even within finite mesoscopic models it may be possible to improve the weighted multi-rare constant or find that one rare type is asymptotically sufficient; neither is asserted here.