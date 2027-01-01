# Exact finite-rare variational geometry with arbitrary actual short primary rows

This gives a natural exact optimization model for the reciprocal right-hand 3/2 coefficient in the **finite-mesoscopic-rare flexible-primary architecture**. Unlike the earlier clean spectral transport sphere theorem, it permits arbitrary short rows (including several missing primary slots), same-type primary and tail coexistence, multiple rare primaries on a row, and tails on any actual row. It retains the precise actual short-row quadratic interaction instead of replacing it by separate tail-only Jensen.

The result gives a necessary-and-sufficient variational supremum over finite-dimensional short-row mixtures, a rare transport flow, and a covariance matrix. Every strict rational solution is physically realizable by actual arrays with exact type fairness and full covariance; boundary solutions are approximated. This is a scoped coefficient theorem, **not** a determination of the original unrestricted coefficient (which can include arbitrary scale spectra, unbounded margins, and nonpure columns).

## 1. Architecture and model

Fix q≥1,n≥2, a0=1/n, C0=a0(1−a0), c=2(1−a0). At mean q+a0+δ put ε=sqrtδ. Assume each actual column has q dedicated pure unit rows, exactly one designated actual residual primary a0+x, every nonunit row has at most n distinct designated primaries, and |x|=O(ε) uniformly. Let column residual margin a0+d_i, d_i≥0, and actual tail W=d_i−x≥0 (all other residual cells of the column). Tails may share rows with any other primaries, but a tail cell is never its own primary cell.

Suppose there are finitely many fixed positive mesoscopic rare types i=1,...,r with p_i/ε→P_i>0, d_i/ε→h_i>0; all remaining low types have maximum d=o(ε) uniformly, arbitrary number and physical grouping. All actual banks obey exact type-average raw fairness q+e and true full dominated covariance. Define the coefficient G=(e−a0²)/ε³, or its limsup along such sequences; Euclidean baseline differs by Oε⁴.

Then the supremal positive coefficient in this architecture is EXACTLY the following variational supremum (allow arbitrary finite r and finite collections of patterns).

**Resource and physical short-row mixture.** Choose

    P_i,h_i>0, m_i=P_i h_i, D≥0, D+Σ_i m_i=1.

Choose finitely many short patterns indexed a, with nonnegative row count coefficients s_a (zero can be omitted), integer missing slots ℓ_a∈{1,...,n}, integer rare-primary counts j_(a,i)≥0, and nonnegative real tail mass vector y_a∈R^r, satisfying

    Σ_i j_(a,i)≤n−ℓ_a,
    Σ_i y_(a,i)≤ℓ_a/n,
    Σ_a s_a ℓ_a=n,
    Σ_a s_a y_(a,i)=m_i   for each i.

These are actual row counts divided by δT, not probabilities necessarily summing to one: rows of ℓ missing slots use ℓ units of the exact budget nδT. The remaining primaries on a pattern are n−ℓ−Σ_i j low columns, and its remaining tail capacity belongs to low columns. Define a symmetric true short interaction matrix

    C_sh=Σ_a s_a [(a0 j_a+y_a)(a0 j_a+y_a)^T
                                      −a0² diag(j_a)].

Its entries are nonnegative (diagonal j(j−1), plus primary/tail and tail/tail terms), but the matrix itself need not be PSD. In particular this is not a Gram with missing diagonal: it is the actual distinct-column interaction on short rows to leading order.

**Energy sources and full-row transport.** Choose

    0≤u_i≤P_i h_i²,
    0≤q_i≤2a0 h_i Σ_a s_a j_(a,i),
    b symmetric entrywise nonnegative, b_ii=0,
    x antisymmetric, x_ii=0,
    −2a0 b_ij h_j≤x_ij≤2a0 b_ij h_i,
    L_i≥0,  g_i=u_i+q_i+Σ_j x_ij,  0≤g_i≤2n L_i.

Here u_i is used rare raw-tail square energy; q_i is used positive rare short-primary linear source. b_ij (i≠j) counts actual unordered rare i/j full-primary cell pairs per δT; x_ij is net gain into i from j. Positive x_ij comes from j primary giving a shift to i and is capped by i's available margin h_i. g_i delivers energy to the low types via single-rare full rows. We can omit same-type pair loops and replace b_ii by zero in the model because it only increases the covariance diagonal.

**Full dominated covariance.** Require the (r+1)×(r+1) matrix

    Q_00=C0 D²,
    Q_0i=C0 D P_i−L_i,
    Q_ij=C0 P_i P_j−a0² b_ij−(C_sh)_ij,    i,j≥1,
    Q≽0.

The objective

    G=Σ_i (u_i+q_i)=Σ_i g_i.

When G>0, necessarily D>0, since Q_00=0 implies Q_0i=−L_i=0, hence every g_i=0. The zero-objective case does not affect the positive supremum. All finite rare patterns, tail masses, and type coefficients here refer to actual residual columns, not arbitrary signed PSD completions.

## 2. Necessary energy and actual short patterns

Normalize all sums by number T of columns, average over actual arrays. The proved flexible-primary upper estimates apply: total full-row tail mass O(ε³), all short primary absolute deviations O(ε³), low raw tail squares and low primary squared errors o(ε³), rare absolute primary deviations O(ε³) and rare primary square errors O(ε⁴). For each rare type total tail mass m_i ε²+o(ε²), and its true raw tail squares sum ≤P_i h_i² ε³+o(ε³). These estimates use actual gain≥0 and true nonnegative mixed cross interactions, not assumptions that tails are separately packed. All full tails together contribute o(ε²) to rare-rare Cross, so rare short tail aggregate also equals m_i ε²+o.

In each actual row with ℓ=n−#primaries≥1, record rare primary count j_i and rare aggregate actual tail y_i. The exact global missing-slot budget is Σ_short ℓ=n ε²; therefore normalized row measures divided by ε² have total≤n. The count bound and y mass constraint hold in the limit (short deviations uniformly Oε each). Compactness yields a limiting nonnegative finite measure on the compact union of possible integer ℓ,j and bounded y. Its moments satisfy model resource identities and C_sh formula. For actual short rows, the rare type score vector is a0 j+y+O(ε) componentwise, and the real identical-column raw diagonal to leading order is a0² diag(j): all rare raw tail squares O(ε³) disappear after scaling by ε². This gives exactly the displayed C_sh of actual distinct-column interactions; it explicitly includes all same-type primary/tail and primary/primary pairs. A rare short primary cannot be the same physical cell as its tail.

The limiting measure can be replaced by a finite collection of patterns preserving all needed moments: include total count, missing-slot count, each j_i,y_i, and each entry of [(a0 j+y)(a0 j+y)^T−a0² diag j] in a finite-dimensional moment vector. Normalize mass if positive, apply compact convex hull and Carathéodory to preserve its integral with finite support, then restore mass. Positive missing-slot mass n ensures nonzero measure. Thus the model's finite pattern list is not a hidden restriction.

## 3. Necessary actual energy flow and source removal

Every full-primary row has n real primaries and Σ x equals minus its real tail mass. Match negative deviations to positive deviations; any unmatched negative is a waste sink. Positive deviation at a recipient of type i ≤d_i. This is the same distinct-cell finite flow construction as the unrestricted flow-cancellation proof, here with pure unit rows so no clipping correction required. On full rows with two or more rare primaries, the number of such rows is O(ε²) by true rare indicator Cross; positive low deviations sum≤n d_max per such row, hence o(ε³) there. All short-row positive low deviations likewise o(ε³). All rare pair counts per ε² are bounded by their actual positive interactions. For i≠j aggregate real unordered rare primary pairs into b_ij; aggregate signed matched flows rare j→rare i, multiply by 2a0/ε³, to get antisymmetric x_ij with model cap. Individual pair transfer cannot exceed recipient d_i, irrespective of how many other rare primaries share that row.

Use the exact whole-type fairness identity. Available positive medium source at each rare type is its actual raw tail energy plus its actual positive short-primary linear gains. Those can be bounded in the limit by P_i h_i² and 2a0 h_i Σ_a s_a j_(a,i). All rare short negative shifts, unmatched full negative shifts, etc. are waste sinks; low raw tail/square and short positive shift contributions vanish in the limit. Positive sources from low negative-to-rare transfers can be removed. More formally form a finite type flow network as in the proof of the unrestricted flow upper, with actual positive source energies, desired fair demands p_i(e−a0²), and waste sinks. Delete cycles, paths starting from negligible/external sources or ending in waste sinks. Almost all true fair demand is low because total rare proportion Oε and coefficient bounded, so rare terminal demand vanishes after ε³ scaling. Retain only paths originating at rare actual sources and delivering low demand. If a path enters a low type and later leaves for rare types, truncate it at its first low vertex: this preserves the useful total originating source, decreases all rare edge usages, and now each low sink is an aggregate entering from a rare type. The model does not need the fine low-type demand partition, only total low energy. The total saved rare source equals G in the limit; every retained source can be split between actual tail part u_i and actual short linear part q_i in the displayed caps. This accounts for real full rows with unused negative shift and never presumes all potential high tail or short gain is realized.

Low deliveries from full rows containing multiple rare primaries vanish (their positive low cap oε³ as just observed). Therefore each retained sink g_i comes from full rows with a SINGLE rare i and low recipients. Let v_L=d/δ on low and zero on rare, define L_i as the limit of true mixed row product with rare indicator i divided by ε. This is bounded by the same positive-score covariance estimates. Each such actual recipient has original primary mass ≥a0−Oε and the rare primary also ≥a0−Oε. The mixed product on those rows is at least (a0²−o(1)) times sum of low d/δ, so their possible linear gain g_i≤2n L_i. All useful rare pair flows satisfy antisymmetric caps, and conservation gives exactly g_i=u_i+q_i+Σ_j x_ij≥0. Full same-type pairs have no useful transfer after cycles/loops deletion; their interaction can be dropped by adding a nonnegative diagonal to covariance.

## 4. Necessity of full matrix

Use actual covariance deficit on scores v_L, and indicators of each rare i scaled by 1/ε. Low diagonal ≤C0D²+o, since Σ p_L d/δ→D and Σ p_L d²/δ ≤d_max→0; the actual raw diagonal is subtracted in the true Cross as in prior proofs. Mixed deficit F_(L,i)/ε→C0 D P_i−L_i. Tails and low-score terms on short rows do not create an additional leading mixed incidence: their count Oδ and maximum low score d_max/δ=o(1/ε), so contribution oε; full tails total Oε³ likewise negligible. No assumption on their actual placement is used.

Rare–rare distinct-column interactions on full rows equal a0² b_ij ε²+o, since each actual pair of primary cells has masses approaching a0 and the counts Oε²; total full-row tail effects oε². In short rows the leading interaction is exactly C_sh from section 2, with same-type primaries counted through the actual diagonal subtraction. Extract all bounded finite quantities on a subsequence; the scaled full deficit is PSD. Increase low diagonal to C0D² and drop nonnegative same-type full-primary pair costs from rare diagonals. This yields exactly Q≽0. All necessary variables and G satisfy the model.

## 5. Strict rational sufficiency: primary roles and exact counts

Assume a rational strict model with D>0, Q positive definite, all positive pattern coefficients s_a and all y_(a,i)>0, every pattern total tail sum strictly less than ℓ_a/n, 0<u_i<P_i h_i², q_i<2a0 h_i Σ s_a j_(a,i) if this cap is positive (q_i=0 if its cap is zero), every positive pair b_ij has strict internal flow, L_i>0 and 0≤g_i<2nL_i. Density later establishes no loss in these hypotheses.

Take k large integer, δ=1/k², rare proportions p_i=P_i/k. Choose a small fixed rational special-low type S with fraction s>0, s<1/n, and ordinary low type O with fraction o=1−s−Σ p_i. Prescribed rare residual margins a0+h_i/k. As before choose d_O=d_O^0/k³ (constant chosen for low fairness below) and d_S=(D/k²−o d_O)/s>0. All margins correct and q actual dedicated pure rows per column.

Choose actual short row count s_a T/k² for each pattern. Use j_(a,i) distinct rare i primary columns per such row, with mass a0+α_i/k, where

    α_i=q_i/(2a0 Σ_a s_a j_(a,i)) if denominator positive,
    α_i=0 otherwise.

Then 0≤α_i<h_i if positive cap. Fill the other n−ℓ_a−Σ_i j_(a,i) primary slots by distinct O columns with residual primary a0. These rows have unused capacity ℓ_a/n+O(k^-1) until their actual tails are placed. All short rare positive linear shift energy is exactly q_i/k³.

For i<j use b_ij T/k² full rare pair rows, each with one distinct rare i,j, respective primary deviations x_ij/(2a0 b_ij k), its opposite, and n−2 ordinary O primaries a0. These are feasible by strict pair bounds, and realize exact pair shift energy x_ij/k³.

Each rare i has p_i T minus its short and pair roles remaining = P_i T/k−O(T/k²) single-rare full rows; positive for large k. Choose λ_i=s L_i/(C0 D P_i) and f_i=(n−1)λ_i. By sufficiently small s, all f_i∈(0,1), s<1/n. On fraction f_i of remaining i rows use one special S and n−2 O. Give S positive deviation g_i/(2a0 f_i P_i k²), feasible since g_i<2nL_i=2a0 f_iP_i D/s. Rare i primary is a0 minus that deviation. On other single-rare rows use n−1 O and rare primary all a0. These rows deliver leading g_i/k³ of low energy to S. No full rare row is used more than once.

Each remaining S column gets one full row with n−1 ordinary O columns; use deviations −(n−1)x on S and +x on each O, where x=ξ/k³ will repair low equality. Group all remaining O columns into full all-a0 rows. There are abundant O columns because s<1/n and all rare/short roles consume O(T/k) columns; all counts can be made integral by suitable divisibility of T. Each actual column has exactly one designated residual primary. The full count of residual rows is exact, since their total number of primary slots is T and missing slots Σ s_aℓ_a T/k²=nT/k², so row count is (a0+1/k²)T. No extra independent tail rows or row count slack are introduced.

## 6. Realization of arbitrary short tail patterns, including collisions and splits

Fix an integer split count R_i≥1 for each rare type, later used in fairness repair. Each rare i actual column has nonnegative leftover W_c; its primary was either in ordinary single-rare full row (W_c=h_i/k+O(k^-2)), or in short/pair role (W_c=O(k^-1)). Exceptional short/pair rare columns total O(T/k²). Divide each actual rare i leftover into R_i equal parts, assigned in R_i separate passes over disjoint sets of short rows.

Partition the rows of each short pattern a into R_i equally sized pass groups for rare i, choosing T sufficiently divisible. In one pass assign each rare i column exactly once to a row of its pass, with row slot count near

    R_i k y_(a,i)/h_i.

Sum of these real ideal row slot counts over the pass equals P_i T/k EXACTLY, since Σ_a s_a y_(a,i)=P_i h_i. Round row counts down and give one extra slot to the necessary number of rows, preserving total rare i columns. All row slot counts are Θ(k) for fixed strict model, since y_(a,i)>0. Distribute exceptional columns evenly among these row groups so each row gets O(1) exceptional columns (their total O(T/k²) and pass row count Θ(T/k²)); fill remaining slots with ordinary full-primary rare columns. This can be done by distributing exceptional columns round robin before ordinary ones, since each row has many more slots than the required bounded exceptional count.

Ensure no tail of a column is placed in its own primary row. All ordinary rare primary rows are FULL, automatically avoiding collision with a short row. Exceptional rare pair columns also have full primary row. The only potential collisions are short-primary rare columns; in a pass at most n−1 forbidden actual columns belong to any one of its rows. For every collision swap this assigned column with an ordinary full-primary column assigned to the next row of SOME cyclic ordering of that pass (choose T so the pass has at least two rows). Each row sends and receives at most n−1 such columns, so it has ample ordinary slots for large k; the moved collision is now on a DIFFERENT row from its primary, and ordinary columns never collide. The cyclic swaps can be executed simultaneously on reserved distinct ordinary slots to eliminate any interaction between swaps. Each row still has O(1) exceptional columns. Within one pass a column was assigned exactly once; between passes the row sets are disjoint. Hence no repeated same-column cell, even with primary/tail coexistence of the same type.

The actual rare i aggregate tail on each short row of pattern a is therefore

    y_(a,i)+O(k^-1),

uniformly: its count is R_i k y/h plus O(1), almost all column portions W_c/R_i=h_i/(R_i k)+O(k^-2), and O(1) exceptional portions O(1/k). All types independently use their own split passes, disjoint actual column labels. Thus the true remaining row capacity after all primaries and rare tails is

    ℓ_a/n−Σ_i y_(a,i)+O(k^-1)>0

by strict model. All rare actual tail mass is placed. Some rare short primaries have zero or tiny tails; their zero slots cause no issue and are included only in grouping count.

Ordinary O columns whose primaries are on short rows have their leftover d_O=O(k^-3); assign these to the next short row in a cyclic order of ALL short rows. Sender and recipient sets of primary columns are distinct, and each row receives at most n−1 such leftovers. Remaining row capacities stay positive. All other low S/O primaries are full, so their nonnegative tails may be distributed proportionally to those remaining row capacities without primary collision. Exact sum of leftover column mass equals exact total remaining row capacity by correct overall margins and exact row counts. Thus all actual rows sum to one and all actual column margins exactly prescribed. This handles arbitrary short patterns and type reuse without any fictitious aggregate cell.

## 7. Exact simultaneous fairness with the same previous mechanism

All leading low gain g_i from rare single rows is delivered to S, so total G=Σ_i g_i. Ordinary S rows provide a tunable small transfer −(n−1)x on S and +x on O. For x=ξ/k³ and any fixed rare split choices, direct raw energy expansions are

    E_S−a0² = [G/s−c ξ]/k³+O(k^-4),
    E_O−a0² = [c s ξ/(1−s)]/k³+O(k^-4).

Other O primary roles, including shorts, have a0; low raw tail squares O(k^-4). Count changes from rare short/pair roles are O(k^-2) and do not affect these leading low terms. Choose ξ0=(G/s−G)/c, two rational ξ values ξ0±1, and d_O^0>|ξ0|+2. This ensures positive O deviations within margins, S positive shift (if any) O(k^-3) within d_S~D/(s k²), and both actual row assignments feasible. For large k the two exact raw S-minus-O differences have opposite signs; exact rational mixture cancels the difference, giving common low raw energy a0²+G/k³+O(k^-4) in each rare split configuration.

Rare i linear primary energy across all roles has normalized leading q_i +Σ_j x_ij−g_i=−u_i by model. Its own raw tail energy, for split R_i, has normalized leading P_i h_i²/R_i, because exceptional column count O(T/k²) and all their tail sizes O(1/k), ordinary leftover h_i/k+O(k^-2). Thus its actual individual type mean excess is

    E_i(R_i)−a0²=[−u_i+P_i h_i²/R_i]/(P_i k²)+O(k^-3).

Its own energy is independent of other rare split counts and the ordinary low ξ, because high primary role assignment fixed and each tail piece per high column split equally by its own R_i; physical group locations do not affect raw individual squares. Choose integer M_i so P_i h_i²/M_i<u_i<P_i h_i². The R_i=1 and R_i=M_i raw energies straddle every low common energy strictly for large k. Use exact endpoint product-mixture procedure of the earlier finite-rare theorem: calculate minimum and maximum low common energies across all split configurations, use product high split probabilities making every rare raw energy equal to each one of these endpoints in turn; final affine mixture of those two distributions cancels low-minus-high. All probabilities rational, all full column margins unchanged; independent label randomization within types if needed gives exact common full raw energy q+e with e=a0²+G/k³+O(k^-4). This establishes actual type fairness, not just leading equal energies.

## 8. True covariance of physical strict model

Full covariance deficit annihilates constant type vector exactly, since all actual rows sum to one and full margins correct. Check its principal block on special S and all rare types, using the pinned ordinary O as reference. Scale S score by D/s and rare indicator scores by k. S has no row with two special S primaries, so F_SS→C0 s² and the scaled diagonal→C0 D². Single-rare i S-containing rows count f_i P_i/k+O(k^-2), hence F_iS scaled by k→C0 P_i s−a0² f_i P_i=C0 P_i(s−λ_i); after scaling S by D/s, this is C0DP_i−L_i. Short rows and pair rows have only O primaries besides rare, S tails only; their contribution to S–rare mixed entry O(k^-2), even though short rows may contain many rare primaries and S tails.

Rare–rare scaled deficit from full pri­mary pairs is −a0² b_ij, with actual masses tending a0, as before. In actual short patterns the true aggregate rare type vector is a0 j_a+y_a+O(k^-1) uniformly, with count s_a T/k². Exact common raw energy subtracts same-column raw diagonal; their primary contribution a0² diag j_a to scaled diagonal, raw multi-tail diagonal O(k^-3) negligible after k². Thus scaled actual distinct-column short cost is exactly C_sh+o(1), including all same-type physical primary/tail products. No cross term is silently treated as independent of primaries. The scaled rare-rare block tends C0 P_iP_j−a0² b_ij−(C_sh)_ij. All limits uniform over finitely many exact fairness variants. This is precisely the model Q; strict positive definiteness implies full original covariance for large k by its exact constant-null identity. These are genuine unrestricted feasible banks satisfying the stated architecture, and their realized coefficient is G.

## 9. Density of strict rational models

Remove any diagonal b_ii; only increases covariance and no useful same-type net flow. Assume G>0, so D>0. Normalize rare coordinates and Schur-complement the low diagonal. Set

    β_ij=a0² b_ij/(C0 P_iP_j),
    K_ij=(C_sh)_ij/(C0 P_iP_j),
    t_i=L_i/(C0 D P_i)−1≥−1.

The Schur condition is 11ᵀ−β−K−ttᵀ≽0. For ρ<1 replace h→ρ h, P→P/ρ (m unchanged), t→ρt, β→ρ²β+(1−ρ²)(11ᵀ−I). Leave all short patterns j,y,s unchanged; C_sh unchanged, normalized K→ρ²K. Hence new Schur=ρ² old+(1−ρ²)I positive definite. New physical b off≥old, normalized β diag0. New caps on u_i and q_i scale by ρ, pair signed capacities at least ρ times old. New L_i=C0D(P_i/ρ)(1+ρt_i)>0, and its sink cap is strictly larger than ρ times old (since t_i≥−1). Scale all used u,q,flows by ρ(1−η), η>0, add arbitrarily small positive source u to formerly zero rare types, and adjust their sinks accordingly. This fits all strict source/flow/sink caps, with q=0 kept if its cap is zero. Objectives approach original as ρ↑1, η↓0. Pattern tail capacities may be on the boundary: soften by replacing each y_(a,i) by

    (1−σ)y_(a,i) + σ m_i ℓ_a/n.

This preserves Σ_a s_a y_i=m_i due exact missing-slot budget, and yields all y positive and sum shorter than ℓ_a/n since D>0. Continuous perturbation for small σ preserves Q positive definite; source caps depend only j,s,h, unchanged.

Finally choose rational strict approximations: s_a rational positive with last adjusted to preserve Σ s_aℓ_a=n; choose y_a rational sufficiently close and define m_i=Σ s_a y_i and D=1−Σ m_i; choose h_i rational close and P_i=m_i/h_i. All strict pattern tail/Schur inequalities persist. Approximate u,q,flow, b,L rational preserving exact antisymmetry and define g from conservation. With the arbitrarily small positive additions to u and sink slack, g can be chosen strictly positive in this approximation; zero-cap q fixed zero. Thus rational strict feasible points are dense in objective. Physical construction of the preceding sections realizes their coefficients. This proves exact variational supremum equality within the given architecture.

## 10. New structural directions

The earlier clean-primary sphere model is the special pattern ℓ=n,j=0,s=1,y=m. All three short-row lower mechanisms correspond to other single or two-pattern instances. In the new model, the true short interaction C_sh couples the rare covariance and used short-primary source capacities; no isolated raw tail heuristic can account for it. The model enables principled fixed-n optimization and independent new multi-type physical constructions, with the remaining question of whether the original unrestricted optimum is attained within such a finite rare flexible-primary architecture. Our unrestricted three-term large-n theorem does not require that hypothesis, and this exact finite model does not imply it.

