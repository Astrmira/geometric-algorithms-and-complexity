# Quantitative defect-weighted continuity via reserve fill

The earlier continuity of D(μ) was qualitative. The reserve-fill map supplies a uniform modulus on compact ratio intervals, with stronger control near the zero arithmetic defect at integers. This also simplifies effective approximation at arbitrary computable real ratios.

**Theorem.** For any fixed B>1 there exists an explicit finite C_B (e.g. sufficiently increasing the conservative constant below) such that for 1<μ1<μ0≤B,

    0 ≤ D(μ0)−D(μ1)
        ≤ C_B [δ + sqrt(δ·(μ0−D(μ0)))],     δ=μ0−μ1.    (Modulus)

In particular D is locally Hölder-1/2, and if μ0 is an integer (zero defect), the bound from that side is linear. The exact integer cusp expansions remain stronger precise statements. If the proposed spectral pure-margin conjecture holds, D is locally Lipschitz on every compact ratio interval by the same reserve operation without discarding any tail, since optimum margins would uniformly satisfy m_i≤floor μ0+1.

## Proof

Monotonicity was already proved by appending zero-centered mean rows. For the upper difference fix any attainable finite dominated-fair energy e≥1/2 at μ0, with margins m_a≥e, and let

    p0=1−μ1/μ0=δ/μ0,     s0=1−p0,     g=μ0−e≥0.

We want a true finite-type pattern at μ1. Choose a margin cutoff U≥4B; discard every type whose margin m_a>U. Let p_t be their column proportion, M_D/T their margin mass per total original T, and M_A/T the retained margin mass. Since every margin≥e and average excess m−e equals g,

    p_t ≤ g/(U−e) ≤ 2g/U ≤ 1/2

(using U≥4B≥4μ0). Thus M_A/T≥(1−p_t)e≥1/4 at the limiting count. Retained types are a fixed finite set for this original finite pattern, with positive proportions; no grouping or margin width approximation is needed in this argument.

Keep the original M rows and increase total columns to T^+≈M/μ1, so T/T^+→s0. Enlarge each retained type count proportionally to fill all T^+ positions, rounding integers as in reserve lemma. Each s_a=n_a/n_a^+ tends to

    s=s0(1−p_t),       1−s=p0+s0 p_t.

Use exact reserve fill (reserve-fill-polynomial-parameter-cutoff.md) with a common shrink α=1−r, choice

    r=8p0 U/s0.

Assume for now p0<1/2 and r<1/2. Original retained types already have identical margin m_a within type (or convergent equal margins), so target additions on active columns are

    h_i = L/T^+−α(1−s_a)m_{a,T},
    L=M−α M_A=M_D+r M_A.

Since discarded tails have true aggregate margin mass≥U p_t T in limit, while retained m_a≤U,

    liminf h_i
      ≥ s0 U p_t+s0 r/4−(p0+s0 p_t)U
      = s0 r/4−p0 U
      = p0 U >0.

The inequality is uniform over active columns since fixed finite types. If an original type at exactly the cutoff is retained, its finite convergent margins still satisfy m_{a,T}≤U+o(1), harmless. Added/new columns have target positive margin directly. Thus all exact reserve assumptions hold for sufficiently large T. By the precise centered Map and raw diagonal retention, the new type covariance cap and diagonal lower are the SAME α² s e; independent smoothing within types yields a legitimate finite dominated-fair pattern at μ1 with common limiting energy α²s e.

The loss bound is

    e−α²s e ≤ e(2r+1−s)
              ≤ B[16 p0 U/s0+p0+p_t]
              ≤ B[32p0 U+p0+2g/U],

using s0≥1/2.

Choose

    U=max{4B, sqrt(g/p0)}   (if g=0 choose U=4B).

Then p0 U ≤4B p0+sqrt(p0 g), and g/U≤sqrt(p0 g) (trivial at g=0), so the loss is bounded by

    B[(128B+1)p0+34 sqrt(p0 g)].                        (Loss)

We must ensure the earlier r<1/2 condition. Since g≤B, p0 U≤4B p0+sqrt(B p0), for p0≤p_*=1/[10^5 (B+1)^2] we have p0<1/2 and r≤16 p0 U<1/2. This conservative cutoff follows directly by bounding 16·4B p0 and 16√(Bp0) separately. For p0>p_* the trivial 0≤e−D(μ1)≤B is already at most (B/p_*)p0. Thus combining all p0 cases yields

    e−D(μ1) ≤ C'_B[p0+sqrt(p0 g)]

for explicit C'_B=max{B(128B+1),34B,B/p_*}. Now choose attainable e→D(μ0) from below (possible with e≥1/2 because D≥1). Taking the limit replaces g by μ0−D(μ0); p0≤δ because μ0>1. This proves Modulus with C_B=C'_B.

If purity conjecture holds or one otherwise has a near-optimal family with uniformly bounded margins ≤B+1, use the same transformation retaining all types (p_t=0) with fixed U=B+1. Its required common shrink r=O_B(p0) and count factor s=s0, giving linear loss O_B(δ). This last Lipschitz conclusion for unrestricted D remains conditional on such a uniform near-optimal margin bound. The defect-weighted Hölder estimate above is unconditional.