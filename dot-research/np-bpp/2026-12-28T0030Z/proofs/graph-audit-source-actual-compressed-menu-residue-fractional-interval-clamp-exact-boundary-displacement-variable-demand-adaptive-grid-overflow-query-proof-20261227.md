# Fractional residue-interval clamping; exact boundary-displacement reserve and integer overflow amplification

This is a stronger exact query mechanism than rounding each exception count to the nearest integral progression point. A fixed-residue period count can remain REAL until the final verified integral period LP. We only need to clamp it to the real interval of the chosen residue class. This removes unnecessary perturbations and gives a measurable convex boundary-displacement demand, including zero-demand regimes. No universally favorable source chart or reserve is asserted.

As before, the input is the exact old Boolean bank query Vq=d with integral complete-coin count intervals [0,S_j] (shift signed intervals first), all actual affine offsets and old-menu dependency rows retained. Core columns have full real rank and image lattice K0. Exception v_j has exact positive order δ_j modulo K0. The enlarged period matrix [V0,δ_jv_j] in exact K0 coordinates must have its verified TU/integrality property. For graph reserve and surface variants it is actual reduced incidence. All previous residue-acquisition conditions remain exact.

## 1. Real residue intervals and precise maximum boundary displacement

Allowed residues for exception j are integers r in R_j={0,…,min(S_j,δ_j−1)}. For fixed r, the exact integral progression for q_j is

    r + δ_j k,   k integer, 0≤k≤floor((S_j−r)/δ_j).

Its REAL relaxation is the closed interval

    I_{j,r}=[r, r+δ_j floor((S_j−r)/δ_j)].

Given any real original count x∈[0,S_j], replace it by the closest point x' in I_{j,r} (ordinary interval clamp). The new period count k'=(x'−r)/δ_j may be fractional. That is allowed: the final integral period LP will choose an integer period count. We preserve actual count bounds and the exact chosen residue model at the real level, without requiring an integer progression point immediately.

The maximum distance over all allowed residue intervals is exactly

    max_r dist(x,I_{j,r})
      = max(0, L_j−x, x−U_j),
    L_j=min(S_j,δ_j−1),
    U_j=max(0,S_j−δ_j+1).

Proof: distance to [l,u] is max(0,l−x,x−u). Maximize each of the three expressions separately over the finite nonempty residue set. Largest left endpoint is L_j. If S_j<δ_j−1, each residue 0,…,S_j occurs once, intervals are singleton points, so smallest upper endpoint is0=U_j. Otherwise all residues 0,…,δ_j−1 occur, and their largest progression values run through S_j−δ_j+1,…,S_j, one per residue; smallest is U_j. The displayed equality follows. In particular this treats short residue ranges exactly, not by extending them to unavailable residues.

Normalize by δ_j to define the exact worst factor

    α_j(x)=max(0,L_j−x,x−U_j)/δ_j.

It is a convex piecewise-linear function with rational coefficients. On [0,S_j] it lies in [0,(δ_j−1)/δ_j]⊂[0,1] (δ_j=1 gives zero), since L_j≤δ_j−1 and S_j−U_j≤δ_j−1. The intersection of all real residue intervals is [L_j,U_j] if L_j≤U_j, empty otherwise. If nonempty, every count in it gives α_j=0 and needs no perturbation for ANY allowed residue. If S_j≥δ_j−1 this common interval is nonempty exactly when S_j≥2δ_j−2; if shorter, it is nonempty only for S_j=0. Empty common interval causes no error: the same maximum formula yields positive demand. No residue feasibility assumption follows from the real common interval alone; the separate global congruence condition remains necessary.

## 2. Exact no-reserve and reserve LP certificates

Acquire one actual permitted residue tuple by the previous exact lattice/syndrome method. A complete cyclic residue range (S_j≥δ_j−1) allows HNF/Smith representation reduced modulo δ_j, even for binary-large orders; short ranges use the exact finite quotient DP or another valid exact method. If no permitted tuple satisfies d−Σ_j r_jv_j∈K0, original query NO is sound.

A particularly simple sufficient certificate is a real feasible original count vector q* with **all** exception counts in their actual common intervals [L_j,U_j]. Once any permitted residue tuple is chosen, every q*_j belongs to the real interval of that residue. Set k'_j=(q*_j−r_j)/δ_j, leave all original core variables unchanged. The fixed-residue period box now has a real feasible point and integral right-hand side. Its verified TU property gives integral period counts, hence exact old-bank Boolean backfill. No reserve, rounding to integral progressions, cut test or extra flow is needed. Finding q* in the common intervals is an ordinary exact rational LP. This covers many large orders/capacities without enumerating residue combinations, but is not universal.

More generally introduce α_j variables with

    0≤α_j≤1,
    δ_j α_j≥L_j−q*_j,
    δ_j α_j≥q*_j−U_j,

and enforce the original real count equation and boxes for q*. In actual graph incidence coordinates let core s_e≥0 satisfy s_e≤both symmetric slacks of q*_e. Require weighted cut domination

    Σ_{core crossing X} s_e ≥ Σ_{exception crossing X} α_j

for every actual vertex cut X. This is a linear reserve LP in the actual counts, reserves, and normalized boundary demand bounds. At any feasible point, choose an actual allowed global residue tuple and clamp each exception as in Section 1. Its actual core divergence change is a linear combination of period incidence columns with magnitude of each factor ≤α_j. Weighted cut domination is exactly the earlier whole-perturbation-cube transshipment sufficiency; obtain the one needed signed core correction within s. Then the real fixed-residue period box is feasible and its integral LP produces exact counts and old bits. The α variables need only upper-bound true boundary displacement, and the linear system permits taking their exact convex minima.

The same stronger demands can be used in previously verified cut-motif, PSD sufficient or distributed lift reserve certificates as appropriate: for distributed lifts one can use direct variables lifting α_j p_j and bound their shared L1 reserve (if α_j=0, lift0); actual correction is a linear combination with factors ≤1 after scaling by α_j. All variants must keep actual capacities and final TU backfill. Weighted motif reserve replaces coverage≥1 by coverage≥α_j. The graph full-cut version is pursued below.

## 3. Upward reserve / downward demand grid: fixed-genus exact query acquisition

Assume actual core and exception period columns form the verified reduced incidence chart, its union graph has a verified fixed-genus orientable embedding componentwise, and use the same exact bounded-integer-weight signed cut optimizer as in the earlier overflow paper (classical Galluccio–Loebl–Vondrák theorem, primary detailed implementation https://kam.mff.cuni.cz/kamserie/clanky/1999/s443.pdf). We do not assume an arbitrary signed-rational cut oracle.

Let m_c,m_d denote actual core and exception direction counts. Because α_j≤1, all cut demand sums are at most m_d, so reserves can be capped at m_d without excluding a true weighted reserve: if a cut contains a clipped edge, that edge alone supplies m_d, and otherwise the cut unchanged. Handle vacuous rank-zero or demand-free cases directly. Choose integer

    M>m_c(m_d+1).

At a rational candidate satisfying all explicit constraints, round core reserves UP to s^+_e=ceil(Ms_e)/M and demands DOWN to α^-_j=floor(Mα_j)/M. Give actual core edges weights M s^+_e, exception edges −M α^-_j. These are integers of polynomial magnitude in actual group counts, independent of capacities and present rational denominators. Exact bounded-weight signed cut minimization and the previous bounded penalties recover an actual minimum cut (merge parallel weights if necessary, retain original cut evaluation; loops never cross).

If the rounded cut weight is negative, actual s(X)−α(X)≤s^+(X)−α^-(X)<0. Thus this concrete cut inequality is a true separator of the **weighted** reserve LP. If all rounded cuts are nonnegative, augment each core reserve by a common m_d/M:

    s_aug,e=s^+_e + m_d/M.

For any cut crossing at least one actual core edge, the added reserve on crossing core edges is at least m_d/M, covering the total lost demand from downward rounding, which is less than m_d/M (or zero). Thus s_aug(X)≥α(X). If no core edge crosses the cut, no exception period edge can cross it: all exception period columns lie in the real span of the actual core incidence columns, whose divergence tested by the cut indicator is zero. An exception crossing would give a signed unit nonzero cut divergence, contradiction. This proves the isolated/full-span boundary carefully. Such a cut has zero demand and needs no compensation. Loops are harmless since no crossing. Componentwise treatment is equivalent.

The total extra available reserve over actual s obeys

    Σ_e(s_aug,e−s_e)
      < m_c(1+m_d)/M < 1.

Therefore, for the chosen actual residue tuple, clamping exceptions produces factors of magnitude at most α_j; route the one needed signed core correction within s_aug. Every core coordinate may exceed its actual bound by at most s_aug,e−s_e; all exception period counts remain in their REAL residue intervals. The total real box overflow is strictly less than one. Invoke the previous integral overflow amplification: replace each core count by x_e+p_e−n_e with in-box x_e and overflow variables p_e,n_e∈[0,1]; append duplicate signed core columns to the verified TU period matrix, retain exact exception period bounds and integral RHS in K0. Minimize Σ(p_e+n_e). The routed/clamped real point gives objective<1. The bounded LP has an integral optimum; its nonnegative integer objective must be zero. Hence all overflow removed and exact original integer boxes hold. Reconstruct actual old Boolean evaluations and verify the original full query.

Run exact rational separation-based feasibility on the true weighted reserve polytope, stopping immediately when rounded acceptance yields this exact integer witness. All nonaccepting calls return genuine separators of that polytope. If the true weighted reserve feasible, the process necessarily finds an accepted point. If it proves weighted reserve infeasible without acceptance, this is UNKNOWN for original integer query (except independent necessary residue or ordinary real LP infeasibility). The accept may occur even outside the true weighted reserve polytope; we certify an integer query witness by overflow, not an exact unrounded reserve at the candidate. For fixed genus, bounded-integer separator magnitudes, graph size and LP bit complexity are polynomial (plus prior residue acquisition cost). No positive margin, small dual negative odd set, or arbitrary large integer weight cut assumption is needed.

## 4. Strict no-reserve supplied simplex control

Use three vertices u,a,v with v pinned, core two directed path edges u→a→v each having direction twice its incidence and count interval [0,1]. Exception chord u→v with primitive direction w has complete-coin copies1 and2, giving count interval [0,3]. Actual old four-coordinate simplex P={0,e_1,…,e_4}; its supplied integer subchart maps potentials to the two core direction forms and the two chord multiples. The map is injective. All four coordinate forms have offset0, and the zeroth barycentric form has offset1, so zero-offset query forces coefficient0 there. Core lattice is twice the reduced integer incidence lattice, chord orderδ=2 and doubled period matrix in those coordinates true incidence, TU.

Request slope d=2w. The original real feasible choice is core q^*=(1/4,1/4), exception q^*_j=3/2; the path contributes (1/2)w and chord (3/2)w. The allowed residue intervals are [0,2] for r=0 and [1,3] for r=1, with common [1,2]. Actual congruence requires r=0. Thus clamp leaves the exception value 3/2 unchanged; its real period count is k=3/4. α=0, no correction needed. Exact integral fixed-residue period LP has either core0, chord2 or both core edges1, chord0. Both are genuine old-bit choices, no extra affine conditions.

For this query or any other point on these capacities, the previous unit whole-cube reserve is impossible: cut {u} has only one core crossing edge of capacity1, whose symmetric reserve at most1/2 is smaller than unit chord demand. Even the previous upward-grid test with M=m_c+1=3 cannot accept any reserve on that cut, because ceil(3/2)/3=2/3<1. The fractional-clamp zero-reserve certificate does succeed. This is a strict applicability difference, not merely half-unit rounding improvement, since the real exception is left nonintegral and yet no correction is required. It is an abstract supplied simplex query, not a hard instance or physical native reduction.

## 5. Scope

This improvement is exact because integrality is postponed to the correct **fixed-residue period** box, not abandoned. Clamping must use actual permitted residues and actual upper progression endpoint; replacing it by an arbitrary residue interval independent of modular target feasibility is unsound. The weighted demand formula is exact worst boundary displacement for an arbitrary permitted residue in each group; the whole-cut cube certificate may still overapproximate globally correlated residue patterns. No universal TU/graph representation, central interval solution, small residue quotient, genus bound, fixed-gap implication, or general NP inclusion is established.
