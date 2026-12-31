# Local deletion influence controls fractional repertoire moments and typical power

## Theorem: a sufficient condition adjacent to, but not equivalent to, C-R1

Let a stock P be a finite set (or consistently indexed sample) with demands \mathcal D(P), all feasible, and fixed free shape space Θ. Assume for every inclusion P⊂P':

- old demands persist, \mathcal D(P)⊂\mathcal D(P');
- for any old demand d, its feasible shape window satisfies A_(d,P')⊂A_(d,P).

These are the ordinary universal-outsider monotonicity conditions: adding outsiders cannot create a previously invalid shape for an old demand (and new demands may be added). In particular candidate parameters are not restricted to an enlarging sampled bank. Suppose 1≤m(P_n):=|\mathcal D(P_n)|≤n^k for all sufficiently large n in iid stocks, k fixed, and all optimum values below are measurable.

Let F(P) be the ordinary fractional hitting/packing optimum for its finite demand family and E(P) the minimum integral repertoire. Suppose there is a constant L and deterministic sequence b_n≥1 such that for the fractional optimum on every n-stock the following deletion inequalities hold along all single-point deletions x:

    0≤Δ_x=F(P)−F(P\{x})≤b_n,
    Σ_x Δ_x≤L F(P).

A concrete sufficient geometric condition is given in §2. Then, writing µ_n=E F(P_n), for every integer m≥1,

    E[F(P_n)^m] ≤ C_(m,L) [max(µ_n,b_n,1)]^m,
    Var(F(P_n)) ≤ L b_n µ_n.

If b_n≤C µ_n uniformly, all fixed positive moments of F are comparable to the corresponding power of its mean, with constants depending on the moment, L and C; if µ_n/b_n→∞ then F/µ_n→1 in probability.

Most importantly, suppose the expected logarithmic repertoire exponent

    α = lim log E[E(P_n)]/log n

exists and limsup log b_n/log n≤d≤α, where d is a fixed finite influence exponent. Then

    log E(P_n)/log n → α in probability,
    lim log E[E(P_n)^q]/log n = q α for each fixed real q>0.

This works in particular at the equality case α=d even when b_n/µ_n varies by arbitrary subpolynomial factors. No uniform ratio or constant is assumed there. If α=0 the lower typical bound is automatic from nonempty demands. For positive α, independent iid substock amplification at a small loss of exponent handles the critical case.

The theorem is a **sufficient structural mechanism**, not a general proof of C-R1 under semialgebraicity alone. The actual fixed-free extreme-outsider counterexample falls outside the condition α≥d: one outsider can affect order n^k demands, while the mean exponent is strictly below k. The distribution-free physical circle theorem is an especially strong case with d=1 and deterministic linear lower bound.

## 1. Fractional LP on a continuous free shape space

At a fixed stock, although Θ can be continuous and unbounded, every parameter θ induces a finite coverage mask M(θ)⊂\mathcal D. There are at most 2^m distinct masks, m=|\mathcal D| finite. Select one realizable parameter representative of each occurring nonempty mask. Feasibility of all demands ensures the resulting finite hitting LP has bounded optimum ≤m. The primal and dual are

    minimize Σ_M v_M,   v_M≥0,   Σ_(M∋d)v_M≥1 for every d;
    maximize Σ_d w_d,   w_d≥0,   Σ_(d∈M)w_d≤1 for every occurring mask M.

Ordinary finite LP duality gives common attainable optimum F. Every individual dual weight w_d≤1 since d belongs to at least one mask. The integral optimum E is the minimum mask cover, exactly equal to the minimum actual free shape repertoire because each mask has a realizable representative. F≥1 for m≥1, and F≤E.

For completeness the ordinary greedy harmonic gap is exact:

    E ≤ H_m F ≤ (1+ln m)F.

Run greedy maximum-uncovered-demand cover. At each step covering s new demands, assign charge 1/s to each newly covered demand. Total charge equals greedy number of shapes. For any fixed mask M containing r demands, their total charges are at most H_r: order its demands by removal time (ties arbitrary); when r' of them remain, greedy covers at least r' new demands since mask M itself is an available shape, so the charge of the next removed demand is at most 1/r'. If multiple elements are removed at once, replacing their common bound by the successive reciprocals only enlarges the upper bound. Then using any fractional optimal primal v,

    total charge = Σ_d charge(d)
                 ≤ Σ_d charge(d) Σ_(M∋d)v_M
                 = Σ_M v_M Σ_(d∈M)charge(d)
                 ≤ H_m Σ_M v_M = H_m F.

The inequality H_m≤1+ln m follows by integral comparison. No discrete shape enumeration requirement or numerical rounding error enters the theorem.

For stock inclusion P⊂P', the old dual packing on P remains feasible on P': its positively weighted windows only shrink, and new demands get weight zero. Hence F(P')≥F(P). This proves the required sign Δ_x≥0 directly from the stipulated monotone selection semantics; it would generally fail in sample-derived banks where a newly added point creates new shared parameters.

## 2. A concrete local dependency criterion

A sufficient condition for the deletion inequalities is: for every demand d∈\mathcal D(P) there is a set W(d,P)⊂P of at most L local witness/selected points such that deleting any x∉W(d,P) preserves the demand and its entire feasible shape window exactly. Also assume that for each x the number of demands with x∈W(d,P) is at most b_n. A weaker enough assumption is that *for some optimal fractional dual at each stock*, the total weight over demands whose W contains any fixed x is ≤b_n. This weight bound can be substantially smaller than the raw affected-demand count.

Choose such an optimal dual (w_d) on P. Upon deletion of x, retain its weights on unaffected demands and give all other demands of the smaller stock weight zero. Each unaffected demand retains its identical feasible window, so this is a feasible dual on P\{x}. Therefore

    Δ_x ≤ Σ_(d:x∈W(d,P)) w_d.

The individual bound by b_n follows from the assumed weighted bound or from the count bound and w_d≤1. Summing over x yields

    Σ_x Δ_x ≤ Σ_d |W(d,P)| w_d ≤ L Σ_d w_d = L F(P).

The same single optimal dual suffices for all deletions. No uniqueness or continuity of optimal dual weights is assumed. More generally one can prove the two deletion inequalities directly by any valid geometric certificate, without providing an explicit W for every demand. It is the inequalities, not the particular certificate format, that are used below.

## 3. Deletion Efron–Stein and uniform moment recursion

Let Z=F(P_n), Z_i=F(P_n without iid observation i). By inclusion monotonicity Z≥Z_i≥0. An independent replacement of the i-th observation gives Z^(i)≥Z_i likewise. For any increasing real φ, Efron–Stein and the fact that both compared variables are above the deletion comparator yield

    Var(φ(Z))
      ≤ (1/2) Σ_i E[(φ(Z)−φ(Z^(i)))²]
      ≤ Σ_i E[(φ(Z)−φ(Z_i))²].

Here (a−b)²≤(a−c)²+(b−c)² when a,b≥c; the two resulting expectations agree under exchange of iid original and replacement. This derivation only uses independent samples and full inclusion monotonicity.

From the deletion inequalities, Σ_i(Z−Z_i)²≤ b_n Σ_i(Z−Z_i)≤L b_n Z pointwise. Applying φ(z)=z gives Var(Z)≤L b_n µ_n where µ_n=E Z. For integer m≥2, derivative monotonicity gives

    0≤Z^(m/2)−Z_i^(m/2)≤(m/2) Z^(m/2−1)(Z−Z_i).

Thus

    Var(Z^(m/2))≤(m/2)² L b_n E[Z^(m−1)].

Write T_n=max(µ_n,b_n,1). Induct on integer m:

    E Z^m = (E Z^(m/2))² + Var(Z^(m/2))
           ≤ (E Z^(m−1))^(m/(m−1))
             + (m/2)² L b_n E Z^(m−1)
           ≤ C_(m,L) T_n^m,

using Lyapunov since m/2≤m−1 and the previous induction bound. The m=1 base is µ_n≤T_n. This proves the stated moment upper for all integers. For every fixed real q>0, take integer m≥q and apply Lyapunov for E Z^q≤C_q T_n^q. For q≥1 Jensen gives E Z^q≥µ_n^q. For q<1 use the m=2 upper and Paley–Zygmund

    Pr(Z≥µ_n/2) ≥ µ_n²/(4 E Z²) ≥ c_L (µ_n/T_n)²,

hence E Z^q≥c_(q,L) µ_n^q (µ_n/T_n)². Thus if b_n≤Cµ_n, all moment orders are comparable to mean powers with genuine multiplicative constants. Also µ_n/b_n→∞ gives Var(Z)/µ_n²→0, so relative concentration of F by Chebyshev. The integral E only has the harmonic upper bound here, so relative concentration of E itself is not asserted from this comparison alone.

## 4. Equality of moment powers and critical influence threshold

The harmonic gap and m(P_n)≤n^k give F_n≤E_n≤(1+k log n)F_n pointwise, so the expected power exponent α exists for F as well whenever it exists for E. In particular µ_n=n^(α+o(1)). Suppose limsup log b_n/log n≤d≤α. Then

    log T_n/log n → α,     log(µ_n/T_n)/log n → 0.

The second equality permits arbitrary subpolynomial factors, not necessarily a bounded ratio. If α>d T_n is eventually µ_n (up to the irrelevant constant 1), but the equality case is fully included. The last section's upper and lower moment estimates therefore give for all fixed q>0

    E F_n^q = n^(qα+o(1)).

For q<1 the Paley–Zygmund factor (µ_n/T_n)² is n^o(1), so it has zero logarithmic power even if it tends to zero. Since (1+k log n)^q is also subpolynomial, this proves the identical exponent for E_n^q.

## 5. Typical power at α=d via independent-block amplification

For any ε>0 Markov and the expected exponent give Pr(E_n>n^(α+ε))→0. If α=0, E_n≥1 completes the typical claim. Suppose α>0. The Paley–Zygmund estimate above implies

    Pr(F_m≥µ_m/2) ≥ m^(-o(1))

along all sufficiently large integers m: concretely for each fixed η>0 the lower probability is at least m^-η eventually, because log(µ_m/T_m)/log m→0 and fixed constants absorb into η. Also for each ρ>0, µ_m/2≥m^(α−ρ) eventually because µ_m=m^(α+o(1)).

Given a desired tolerance ε>0 below α, choose s∈(0,1) close enough to 1 and ρ>0 small enough that s(α−ρ)>α−ε. On the target N-stock take m=floor(N^s) and split into floor(N/m) disjoint m-stocks. They are independent and follow the same fixed iid sampling law and the same fixed family of geometry rules, so every block has the above probability lower at its own size m. Choose η>0 so small that sη<1−s. Then

    Pr(no block has F≥m^(α−ρ))
        ≤ exp(−floor(N/m) m^(−η)) →0,

since the exponent count is Θ(N^(1−s−sη))→∞. Inclusion monotonicity of F implies the full-stock F is at least the F of every block. Thus E(P_N)≥F(P_N)≥m^(α−ρ)>N^(α−ε) with probability tending to one. Combining with the upper gives convergence in probability of the logarithmic exponent. The proof works at α=d even when µ_m/b_m tends to zero subpolynomially; the independent-block enlargement loses an arbitrarily small power by taking s close to one, rather than assuming F is concentrated at its own mean.

This amplification specifically uses a fixed underlying sampling law, not an n-dependent family of input measures. Nor does it require b_N and b_m comparable to one another along the coupling; only the uniform asymptotic influence bound at m and the expected exponent existence at all m were used.

## 6. Interpretation and limits

The threshold is meaningful: if rare single-point restrictions can simultaneously affect n^k demand windows, then b_n may have exponent k, too large to infer mean/typical equality in intermediate α<k. The actual semialgebraic fixed-free global-minimum counterexample has exactly that mechanism. In contrast, circular Voronoi-sum windows have at most six local dependency points per pair and deleting a site affects only O(n) demands. Their exact packing analogue gives the stronger distribution-free comparison in c4_circle_distribution_free_self_bounding_final/proof.md.

For other geometric selection families this theorem offers a route via local deletion certificates for an optimal fractional packing and bounds on their influence. It does not follow from bounded local polynomial format alone: the number of outsiders affecting a window may be unbounded, and a finite-arity *infeasibility witness* need not be a finite set of outsiders determining the entire window. The threshold condition must be separately verified for the actual geometry.

No claim is made of priority for general Efron–Stein moment inequalities or harmonic LP rounding. The result combines these standard tools with the local fractional-packing deletion structure, giving an explicit sufficient criterion for equality of mean, typical, and all positive moment logarithmic powers.
