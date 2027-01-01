# True fairness-flow covariance charging improves unrestricted bound to 2 and closes the large-degree limit

This is an exact strengthening of reciprocal-unrestricted-uniform-degree-coefficient-upper.md, which proved universal leading upper (1+sqrt5) sqrt(1−1/n). **The sharper result is**

    limsup_(δ↓0) [D(q+1/n+δ)−E(q+1/n+δ)]/δ^(3/2)
       ≤ 2 sqrt(1−1/n)             for every q≥1, n≥2.

Together with the real maximal rare short-primary lower, this proves the exact high-degree limit of BOTH unrestricted liminf and limsup coefficients:

    lim_(n→∞) liminf_(δ↓0) [D(q+1/n+δ)−E(q+1/n+δ)]/δ^(3/2) = 2,
    lim_(n→∞) limsup_(δ↓0) [D(q+1/n+δ)−E(q+1/n+δ)]/δ^(3/2) = 2.

The squeeze is uniform in integer q≥1 at the level of these asymptotic coefficients (no joint finite δ,n,q limit asserted). This is not yet exact finite-n coefficient determination.

The essential new mechanism is that a positive short-primary gain on a rare type is NOT free source energy: its type-average fairness obliges that type to deliver excess energy along actual full-row primary transfers or waste it. Each such transfer itself consumes the SAME weighted physical covariance budget used to charge short-row interactions. By choosing one common score, and thinning short primaries to only the gain actually delivered through a type-level flow network, the transfer cost precisely cancels the diagonal subtraction in the earlier virtual-slot variance bound. This yields 2, for arbitrary many rare scales and nonpure columns, without relying on a one-rare ansatz.

## 1. Reuse the unrestricted cleaning and scale cutoffs

All definitions and estimates up to section 6 of reciprocal-unrestricted-uniform-degree-coefficient-upper.md hold unchanged. In particular fix n,q, κ∈(0,1/2), η>0, ζ∈(0,1), L>max(1,A,ζ), and a sufficiently small fixed τ>0; then let ε=sqrt δ→0 first. Here a0=1/n, C0=a0(1−a0), S=sqrt(n C0), A=S/sqrt(1−κ)+η.

Far types E={d>Lε} are excluded; N are the others. Their actual good columns have sorted top q near-unit entries with total deficit U≤τ, next true primary z=a0+x and total tail W≤τ, with x=d+U−W; actual bad N columns have strictly negative whole energy. Good unit rows have no good residual primaries, full rows have n good residual primaries, other nonunit rows are short. Write B_F for total full-row nonprimary mass, N_sh for negative short primary magnitude, b for bad column count/T. All sums and counts are normalized by T and averaged over physical arrays. Cleaning gives

    U_G+B_F+N_sh+τ b=O_(n,q,L)(ε³),
    Σ_short |x|=O_(n,q,L)(ε³),
    Σ_good W≤δ+O_(n,q,L)(ε³),  b=o(ε²) at fixed τ.

The small-height types d≤ζε have total actual good primary-square plus good raw tail-square error ≤K_n ζ ε³+O_(n,q,L,ζ)(τ ε³)+o(ε³). The medium H={ζε<d≤Lε} good primaries have total |x|=O_(n,q,L,ζ)(ε³), and total primary squares O_(n,q,L,ζ)(τ ε³)+o. For every subset of H, actual good raw tail squares are bounded by Σ p_i d_i²+O_(n,q,L,ζ)(τ ε³)+o, but the following stronger uniform *sum of per-type positive excesses* also follows directly from the pointwise expansion:

    Σ_(i∈H) [R_i−p_i d_i²]_+
        ≤ Σ_(good H columns) [W²−d²]_+
        ≤ Σ_(good H columns) [2d|U−x|+|U−x|²]
        = O_(n,q,L,ζ)(τ ε³)+o(ε³),                   (A)

where R_i is actual good raw tail-square energy of type i. We use this summed bound rather than repeating a per-subset error for arbitrarily many types. The first inequality also uses the fact good-column raw tail squares≤W² and p_i includes any bad columns of its type.

Regular short rows have total far-plus-bad mass≤κ a0. The scaled sum of their missing slots ℓ=n−number of good primaries is M_slots≤n/(1−κ)+o(1). For any subset of H, its regular short good tail mass is at least Σ p_i d_i−ρ_cut ε²−o(ε²), where ρ_cut=K_(n,q)/(κ ζ L). This holds uniformly also for weights in [0,1] on H. To see uniformity directly, good unit/full tails total O(ε³), bad-rich short rows total o(ε²), E-rich H actual tail mass bounded by Mix(1_E,1_H) as proved, and the aggregate U+|x| on H is O(ε³); no per-type error is summed.

Oversized mesoscopic group J={i∈H:d_i>A ε} satisfies limsup p_J/ε≤ρ_cut/η by the previous true Cross bound and short-tail Jensen. Its total excess budget need NOT vanish. Retain all N except J, including the low types. Let K=H minus J be the retained medium types. Define one nonnegative type score on ALL retained types,

    w_i=d_i/(A ε)∈[0,1],                                 (B)

and zero on E,J. (In the earlier upper, the score was only on retained medium K; the extension to low types is essential to pay full-row transfers.) The exact comparator C0+o(1) on these bounded margins and Σ p_i d_i≤δ give

    n Cross(w)/ε² ≤ (S²+o(1))/A² ≤ 1−κ+o(1).              (C)

Every actual physical distinct-column interaction counted below is part of this same total nonnegative quadratic Cross. No separate spectral budget is used.

## 2. Actual primary shifts and matching in clean full rows

For each good retained column, clip only its positive deviation to its prescribed excess:

    x' = min(x,d),      0≤x−x'≤U.

Negative deviations stay unchanged. The unit raw energy loss in that column is −2U+Σ(top individual deficit²)≤−(2−τ)U. Hence its unit loss PLUS the linear shift change 2a0(x−x') is nonpositive, since n≥2 and τ sufficiently small.

Call a full good row clean if none of its n good residual primaries belongs to excluded J. Every good residual primary on a clean full row is from a retained type (E were never good). The full good-row identity Σ x=−B_row≤0 gives Σ x'≤0. Match its negative magnitudes to its positive magnitudes x'_+ along distinct actual primary cells of the row, keeping arbitrary unmatched negative magnitude as waste. An individual match from donor column of type i to recipient column of type j has physical deviation amount y≥0 and linear energy

    f = 2a0 y,     y≤x'_recipient ≤ d_j.

Each physical unordered pair can have one direction only, with at most one such combined match (the same matching can aggregate all contributions on that pair). The actual same-row primary entries are ≥a0−τ and have scores w_i,w_j. Their ordered distinct-column Cross contribution is at least

    2 (a0−τ)^2 w_i w_j
       ≥ a0 (1−τ/a0)^2 w_i f/(A ε),                     (D)

because f≤2a0 d_j=2a0 Aε w_j. The inequality includes matches between two columns of the same type, and is zero when any relevant score is zero. The match itself never uses a fictitious repeated cell. Across all clean full rows the entire matched flow has this actual Cross lower bound, even if one donor sends to many recipients in the same row: each distinct physical pair is charged only once. The factor a0 is critical and will exactly match the short-row scaling.

On a nonclean full row (at least one good J primary) we do NOT match retained deviations; its positive retained clipped d gain is bounded by true Mix(1_J,d_retained) times 4/a0² as in section 7 of the previous paper, and its negative retained deviations can be waste. On irregular short rows the positive retained clipped d gain is likewise small: E-rich part by (1) and cutoff κ, bad-rich part O_(n,q,κ)(L ε b)=o(ε³). On regular short rows, low-type positive clipped gains total O_n(ζ ε³/(1−κ)) since regular row count≤n δ/(1−κ)+o(δ). Thus only medium K positive clipped gains on regular shorts are retained as useful sources.

## 3. Exact type flow identity and source selection

Aggregate matched clean-full-row energies f by directed type pair (after averaging arrays and dividing by T). Denote resulting nonnegative flows f_ij. Loops may be kept provisionally and later deleted in path decomposition. For each retained type i the EXACT normalized common raw energy identity, including bad columns, is

    p_i g = (good raw tail squares) + (good primary deviation squares)
             + 2a0 Σ_(good primaries of type i) x'
             + L_i,

where L_i≤0 consists of all bad columns' whole negative energy and good unit raw losses plus 2a0(x−x'). This follows from the pointwise expansion of q+z²+tail squares with actual top-unit losses; no fairness of a role-conditioned subset of columns is assumed. It is the full retained prescribed type that has fair demand p_i g. If a sequence is given as a limiting bank, perform this identity in the limit at fixed finite types and δ using the same normalized finite approximation conventions as the previous upper.

For i∈K put

    u_i^0=min{R_i,p_i d_i²},
    r_i=u_i^0+2a0 Σ_(regular short good primaries of type i)(x')_+.

For low retained types set u_i^0=r_i=0. Here R_i is their actual good raw tail-square energy. These nonnegative r_i are available sources. Put all other POSITIVE energy terms into an error source e_i≥0: primary deviation squares of good columns, raw tail squares not included in u_i^0, positive clipped shifts on irregular short or nonclean full rows, and regular short positive clipped shifts of low types. Put all negative terms into waste sinks b_i≥0: −L_i, negative clipped shifts on nonflow rows, unmatched full negative shifts (each times 2a0). On clean full rows matched shifts are exactly incoming minus outgoing minus unmatched negative. The displayed actual energy identity now reads

    r_i + e_i + Σ_j f_ji = p_i g + Σ_j f_ij + b_i.        (E)

Every term is well-defined for the finite type set, and all r,e,b,f values are nonnegative. All error sources together satisfy

    Σ_i e_i ≤ ε³ [K_n ζ/(1−κ)
               + O_(n,q)(1/(κ L)+p_J/ε)
               + O_(n,q,L,ζ)(τ)+o(1)].                  (F)

This is just the actual charging in section 2 plus the summed square estimates (A), not a per-type error multiplied by the number of types. Constants in 1/(κL) and p_J/ε are independent of L; τ-dependent terms are taken to zero before L→∞. The error sum includes any positive raw tail contribution of low types, bounded by their low square estimate. Every lost good unit contribution is nonpositive after clipping, so no uncharged positive U term enters (F).

Make a finite directed flow network by adding one source with edges of amounts r_i and e_i (marking which is which), and one terminal with edges of amounts p_i g and b_i (marking demand vs waste). Equation (E) is conservation. Decompose all flow into source-terminal paths and cycles; this standard greedy finite decomposition uses at each step a nonzero directed path or cycle, subtracts its minimum edge amount, and terminates after finitely many edge eliminations. Delete cycles, all paths starting at error sources, and all paths ending at waste sinks. For the paths left, let s_i∈[0,r_i] be amount of actual available source used, let f'_ij≤f_ij be edge flows, and let d_i^*≤p_i g be amount of demand delivered at type i. Then

    s_i+Σ_j f'_ji = d_i^*+Σ_j f'_ij,
    Σ_i s_i=Σ_i d_i^* ≥ (1−p_E−p_J)g−Σ_i e_i.             (G)

The demand lost can only have come from paths starting at error sources. This operation is ANALYTIC, not a modification to actual array entries or real covariance. It works with arbitrary type count and arbitrary paths, and removes same-type loops as cycles. If demand or source zero, the same inequalities still hold. In particular

    Σ_i w_i Σ_j f'_ij ≥ Σ_i w_i s_i − Σ_i w_i p_i g
                       = Σ_i w_i s_i−o(ε³),

because Σ p_i w_i≤ε/A and g=O(ε³). Use (D) on actual original matches and f'≤f (nonnegative coefficients), so the total original Cross on clean full rows satisfies the genuine flow charge

    n Cross_clean_full(w)/ε²
       ≥ c_τ Σ_i w_i s_i/(A ε³) − o(1),
    c_τ=(1−τ/a0)^2.                                    (H)

Notice the score was required on *recipient* low types in (D). With a score only on rare types this transfer cost could vanish, which is why the previous 1+sqrt5 bound could not see it.

## 4. Thin short primaries to the gain actually delivered

For each medium type i∈K, allocate s_i≤r_i between a retained tail-energy amount v_i∈[0,u_i^0] and retained regular short positive primary energy. For example set v_i=min(s_i,u_i^0) and allocate the remaining s_i−v_i proportionally across actual regular short positive x' entries of that type. Since each is ≤d_i, this defines individual utilization factors β_c∈[0,1] on those actual primaries, with β_c≤(x'_c)_+/d_i and

    s_i = v_i + 2a0 Σ_(reg short good primaries of type i) d_i β_c.

Here indices c include the actual array role; for a randomized bank use the same per-type proportional factor times the actual clipped shift, then average. Both source and positive entry sums are over the same actual physical roles. Set β=0 on unused or low primaries. If a type has no positive regular shift, the remaining source portion is zero; no division by zero. Low types have s_i=0 because r_i=0.

Define bounded quantities

    μ_ε=ε^-2 Σ_(i∈K) p_i w_i d_i,
    θ_ε=(n ε²)^-1 Σ_(reg short good K primaries) w_i β_c,
    ψ_ε=(n ε²)^-1 Σ_(reg short good K primaries) w_i² β_c.

These differ from the earlier unthinned θ and diagonal. They obey the EXACT source identities

    Σ_i s_i/(A ε³) = Σ_(i∈K) v_i/(A ε³)+2 θ_ε
                     ≤ μ_ε+2 θ_ε,
    Σ_i w_i s_i/(A ε³) = Σ_(i∈K) w_i v_i/(A ε³)+2 ψ_ε
                         ≥ 2 ψ_ε.                      (I)

The tail cap follows v_i≤p_i d_i², while d_i=Aε w_i and n a0=1. This is the cancellation identity.

On a regular short row, retain all good K tails and retain each good K primary cell with its score multiplied by β_c. Nonnegative pair interactions can only decrease by this thinning. It is an analytic fractional weighting of original cells; not a claim that modified arrays are themselves dominated-fair. The true full score w remains fixed per type in the comparator.

Replace the retained primary mass z by a0; total error in row score-square and primary-diagonal terms is O(Σ_short |x|)=O(ε³), since all actual scores≤1 and new primaries remain uniformly bounded. Drop raw tail diagonal terms O(ε³) by the actual square bounds. Truncate regular-row tail aggregate to a0ℓ if necessary, losing at most Σ_short|x|=O(ε³). Split each row with ℓ missing slots into ℓ virtual slots as in the earlier upper: assign its actual retained primary cells (or their fractional β weights) to slots with at most n−1 original cells per slot, and pour tails with capacity a0 per slot. The squared total score of a row dominates the sum of squared slot scores; the subtracted primary diagonals are unchanged. In each slot the latter, after dividing by a0², is Σ w_i² β_c²≤Σ w_i² β_c. This upper on the diagonal subtraction is the reason for linear rather than squared β in ψ.

Let M*=max(n/(1−κ),M_slots), pad with empty virtual slots, normalize to probability; M*→n/(1−κ). The mean of weighted retained primary units is n θ_ε/M*. The mean of weighted tail units is at least n (μ_ε−ρ_cut−o(1))_+/M* by the uniform tail retention bound. The expected diagonal upper is n ψ_ε/M*. Jensen therefore yields actual regular-short interaction lower

    n Cross_regular_short(w)/ε²
       ≥ (n/M*)[θ_ε+(μ_ε−ρ_cut−o(1))_+]² − ψ_ε − o(1).  (J)

Derive the scaling directly: a0² ε² M* times the virtual probability expectation bounds unscaled Cross from below; multiplying by n/ε² gives M*/n. The expectation's squared mean factor is (n/M*)² and diagonal factor n/M*, yielding (J). We have retained actual same-type primary/tail cross in the row square, and used the true raw physical diagonal subtraction. A pair on a regular short row is never also charged on a clean full row.

## 5. Covariance pays the diagonal; finish unrestricted bound

Add (H) and (J). Every physical pair used is in a disjoint row class, and both only lower-bound the same exact total Cross(w) from (C). Using (I),

    S²/A²+o(1) ≥ (n/M*)[θ_ε+(μ_ε−ρ_cut−o(1))_+]²
                             +(2 c_τ−1) ψ_ε − o(1).

Choose τ sufficiently small that 2(1−τ/a0)^2≥1 (already compatible with the cleaning choices). Since ψ_ε≥0, its entire net coefficient is nonnegative. The previous obstruction from subtracting a primary diagonal has been paid by the actual fairness transfer budget. As ε→0 at fixed cutoffs, n/M*→1−κ and S²/A²≤1−κ, so

    limsup [θ_ε+(μ_ε−ρ_cut)_+] ≤1,
    limsup (θ_ε+μ_ε) ≤1+ρ_cut.

By (G),(I),

    limsup g/(A ε³) ≤ 2(1+ρ_cut)
          +A^-1 [K_n ζ/(1−κ)
                 +O_(n,q)(1/(κ L)+ρ_cut/η)
                 +O_(n,q,L,ζ)(τ)].

Here p_E,p_J→0, (14) of prior proof bounds p_J/ε, and errors from whole-type demand have been accounted in (F,G). This is true at each fixed L,ζ,κ,η,τ along any original competitor sequence. Let τ↓0, then L→∞ at fixed κ,η,ζ (ρ_cut→0), then ζ↓0, then κ↓0, and finally η↓0. All order-dependent constants were inherited from the verified cleaning/escape estimates, and no number-of-types assumption enters. A→S, and the bound is exactly 2S. The previously proved E baseline differs from a0² by Oδ², so the original unrestricted D−E bound follows by taking near-supremal competing sequences.

In the defining limiting bank, all identities and inequalities first pass to their normalized limits at fixed δ and finite type set. Type flow network has this fixed finite size before ε→0; its path decomposition and all actual Cross charge bounds are finite nonnegative inequalities. This does not assume a single fixed bank width or type set throughout the δ sequence.

## 6. Consequence and interpretation

The actual lower from the earlier short maximal rare-primaries construction is

    L_n=2 sqrt[(n−1)(n⁴+2n³+n²−n−2)/(n(n+1)^4)],

and L_n→2. The new unrestricted upper 2 sqrt(1−1/n) also tends2. Since both are independent of q≥1, liminf and limsup coefficients converge to the same exact 2 high-degree constant, including the possibility of varying q after the δ limits. No equality of finite-n coefficients or proof of universal limit as δ→0 at each fixed n is claimed.

The gain mechanism must not be optimized over the virtual short-row moment alone. A scarce tall rare type can apparently create many cheap short-primary gains in that relaxation, while its fairness requires those gains to be transferred through actual full-row pairs or thrown away. The combined covariance charging excludes the apparent extra gain. This identifies a natural source-to-delivered-energy principle spanning discrete packing and spectral domination.

