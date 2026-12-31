# A1: joint stored precision and query refinement by direct/doubled min-cut, with full adaptive transcript certificate

## Scope and mathematical model

This model complements (does not replace) the earlier graph-augmentation progress-cover design. Here the directed ANN graph, deterministic comparison algorithm, training queries, and their exact reference transcripts are fixed. The task is to choose how much precision to store globally and how much additional information to reveal on each query, so that the exact deterministic comparison transcript can be certified, including any chosen greedy or accepted-beam control flow whose score-dependent branches are pairwise comparisons. Changing admissible edges changes the reference transcript and is a different optimization.

For every database item i a finite hierarchy of levels a=0,...,H_i exists. For each true query q, level a reveals a sound nested score interval

    [L_{q,i,a}, U_{q,i,a}],  L nondecreasing, U nonincreasing,

with the top level exact, and exact deterministic tie priorities supplied. Scores can be arbitrary real (e.g. inner products, squared distance at unit norm, signed affine scores with known offsets). A physical adapter for exact q and coordinate decoder xhat_{i,a}, errors |x_i−xhat_i|≤e_{i,a}, gives score q·x_i+b_i in q·xhat+b_i ± Σ|q_j|e_j. Intersect previous intervals to ensure nesting. These are actual reliable bounds, not assumed stochastic errors. Query approximation, if present, needs its own sound error contribution.

The stored baseline level l_i is a fixed shared design decision, paying nonnegative incremental storage tariffs s_{i,h} for h≤l_i. At query q, final refinement level k_{qi}≥l_i costs Σ_{l_i<h≤k_{qi}}r_{qi,h} in nonnegative incremental read/refinement tariffs, with each level retained for the duration of this query. The prices may be arbitrary measured fixed bytes, logical reads or weighted computational work, but are not a theorem about evolving cache dynamic, physical disk coalescing or actual wall latency. Queries have known nonnegative weights w_q. Baseline levels are assumed available without incremental query tariff under this model, or constant access costs can be separately accounted.

A reference transcript T_q consists of the ordered-pair comparison outcomes on the deterministic exact run: write (i,j) if i precedes j in the exact comparison convention (we use minimum first). Lexicographic order uses fixed IDs after score. The interval pair at selected levels (a,b) certifies that order exactly iff

    (U_{q,i,a}, ID_i) < (L_{q,j,b}, ID_j)

in lexicographic order. Since intervals are independent uncertainty boxes in the certificate model, this is necessary and sufficient for the comparison being determined by those intervals. Pairwise score ties are certified at exact levels. Comparisons against known external thresholds are unary constraints, and deterministic comparator outcomes preserve the entire subsequent transcript by induction. We do not assume storing these final levels gives its future transcript for a graph that is changed. Queries unknown at training time need generalization analysis; the optimizer below is exactly for a finite supplied workload.

Define OPT to minimize

    F(l,k) = Σ_i Σ_{h≤l_i} s_{i,h}
              + Σ_q w_q Σ_i Σ_{l_i<h≤k_{qi}} r_{qi,h}

over global stored and query final levels certifying every comparison of every reference transcript T_q. OPT is offline: it knows those true transcripts, complete interval hierarchies and tariffs. For fixed l, query refinement optima are independent (no cross-query cache).

## 1. Exact Boolean threshold formulation

Introduce flags x_{i,h}=1{l_i≥h}, z_{qi,h}=1{k_{qi}≥h} for h=1,...,H_i. They obey chain constraints

    x_{i,h+1} ≤ x_{i,h}, z_{qi,h+1} ≤ z_{qi,h}, x_{i,h} ≤ z_{qi,h}.

Their objective is exactly the linear form

    Σ s_{i,h} x_{i,h} + Σ w_q r_{qi,h}(z_{qi,h}−x_{i,h}).

This form has possibly negative individual unary coefficients after collecting terms, but every displayed storage/read summand is nonnegative on the feasible region.

For a reference comparison (i,j), call (a,b) forbidden if the intervals at those levels do not certify i before j. Nestedness means the forbidden set is downward closed in the level grid: every pair with both levels no higher is also forbidden. To rule it out, exactly impose

    z_{qi,a+1} + z_{qj,b+1} ≥ 1.

If a=H_i there is no higher level, so interpret that summand as zero, giving a unary requirement; similarly for b=H_j. A forbidden pair cannot have both endpoints at true top levels. All these clauses are necessary and sufficient to certify the comparison. One may keep only maximal forbidden grid pairs (a monotone staircase of O(H_i+H_j) clauses for each comparison); enumerating the full grid is also exact. An implementation can obtain the staircase by a two-pointer monotone scan.

We have reduced the complete joint design to a linear-cost Boolean optimization with implication constraints, positive binary OR clauses, and unary fixed flags. This is not just a per-query edge cover: the globally shared stored-level flags determine the costs of *every* query refinement jointly.

## 2. Bipartite comparison graph: one exact minimum cut

Build an undirected graph on database items, connecting i,j whenever a binary OR clause between their query-refinement flags exists. It is sufficient that this union graph over all training queries be bipartite (unary clauses and known external thresholds add no edges).

Color that graph. Complement all storage and query flags of every item of one color, and leave all flags of the other color unchanged. Chain and baseline constraints involve one item only, so each remains a logical implication (possibly reversing direction). Every binary OR clause touches opposite colors, so u+v≥1 becomes a single implication between the uncomplemented and complemented variables. Fixed unary requirements remain fixed. The linear objective remains a linear sum of signed unary costs plus constant.

Minimum cost under logical implications is the standard directed closure cut problem. Let source-side membership of flag node equal one. For unary coefficient c≥0 connect node→sink with capacity c; for c<0 connect source→node with capacity −c (adding a constant c). For each implication a≤b connect a→b with capacity larger than the sum of all finite absolute unary costs. Forced one/zero flags are enforced by corresponding source/sink hard arcs. A feasible solution exists because top exact query levels certify the supplied actual comparator outcomes. A minimum cut therefore cuts no hard arc and gives the exact optimal Boolean assignment after undoing complements.

This yields a polynomial exact algorithm for the joint design whenever the binary comparison constraint graph is bipartite. Actual deterministic first-improvement greedy search on a declared bipartite neighbor graph naturally satisfies it if its only score comparisons are candidate vs current source. General heap/beam comparisons may add odd cycles; bipartiteness is not automatic.

## 3. Arbitrary comparison graph: exact half-integral relaxation by one doubled cut

Relax flags to [0,1] with the same linear constraints and objective. Denote its optimum LP≤OPT. We can solve this relaxation exactly by another ordinary minimum cut; no generic linear-programming engine is required.

For each original flag u make two new binary flags a_u,b_u, intended as positive and negative copies but without enforcing complementarity. Decode

    u = (a_u + 1 − b_u)/2  in {0,1/2,1}.

For every original implication u≤v impose doubled implications

    a_u ≤ a_v,    b_v ≤ b_u.

For an OR constraint u+v≥1 impose

    b_u ≤ a_v,    b_v ≤ a_u.

For original fixed u=c in {0,1} set a_u=c, b_u=1−c. Every decoded solution obeys all original fractional constraints (add the two relevant inequalities for each). If the collected linear objective is Σ c_u u, the doubled-cut objective is Σ c_u(a_u−b_u) plus the known additive constant, divided by two. The doubled problem has only implications and fixed flags, so one closure cut solves it.

To prove equality with LP, not just a restricted half-grid approximation, take any feasible real fractional vector u. For a common t∈(0,1), define

    a_u(t) = 1{u≥t},    b_u(t) = 1{u≤1−t}.

Every doubled implication holds: original monotone implications preserve both threshold inequalities; from an OR and b_u=1 we have u≤1−t, hence v≥1−u≥t and a_v=1. Fixed flags hold at every t. The expected decoded value over uniformly random t is exactly u, because E a_u=u and E b_u=1−u. The objective is linear even with negative collected coefficients. Therefore some valid doubled Boolean assignment has objective no worse than the original vector. Taking an optimal LP vector shows the minimum doubled cut equals LP. In particular there is an optimal half-integral LP vector and our combinatorial algorithm finds it.

Round all decoded flags up at threshold 1/2. Every original implication, fixed flag and OR remains valid. Pointwise storage cost obeys rounded x ≤ 2x. For each paid refinement increment with z≥x, half-integrality gives

    1{z≥1/2} − 1{x≥1/2} ≤ 2(z−x).

Thus the entire rounded integer design cost, in its original **nonnegative storage-plus-read decomposition**, is at most 2 LP≤2 OPT. Negative collected unary coefficients cause no problem, because the cost guarantee uses each original nonnegative term. Prefix chains allow direct decoding into actual stored and query levels.

This is a deterministic two-approximation for generic comparison graphs via ordinary network cuts. A true unit-stock three-query control below realizes the fractional triangle (LP=1.5, integer OPT=2), so simple exact integrality cannot be presumed. The goal is cost under sound exact transcript certification, not a recall approximation.

## 4. Full adaptive progressive transcript: online 2× offline refinement certificate

The static optimizer uses the exact *reference* comparisons for training. At runtime a live query need not know its future comparator outcomes. Fix any stored levels l, and consider an actual deterministic pair-comparison query algorithm on the same graph. It requests a comparison between two item IDs; the online certificate policy checks sound current intervals in both orientations, including the actual tie priority. If determined, return its true outcome without further information. Otherwise current levels are a,b; at least one endpoint has a higher stage. Every offline interval certificate for the actual full transcript must select at least one of those two **next incremental stage actions** (or the sole available next stage if the other endpoint is exact). Indeed if its final levels exceeded neither current level, its intervals would be supersets of the current ones and would leave this actual comparison unresolved. This argument does not need the online policy to know which outcome is correct.

Treat each stage action (i,h), h>l_i, as a distinct item of tariff r_{qi,h}, with the online current next stage being the only eligible action for that item. Each unresolved comparison supplies a covering row of size one or two containing these next-stage actions. Maintain an initially zero nonnegative dual value for each created row. Increase its value just until some row action reaches total incident dual load equal to its tariff (if already tight/zero, increase by zero), then purchase every tight row action. Reveal its new interval and increment that item's level. Repeat until the comparison is certified. Proceed with the actual deterministic algorithm's next comparison; purchased levels remain cached for this query.

All actions are purchased in valid hierarchy-prefix order, because only the currently next stage appears in a row. Every unresolved step purchases at least one action, so finite exact hierarchies terminate and all actual outcomes are correct. This preserves the entire exact search transcript by induction.

The dual loads never exceed any action tariff. Once an action is bought it can never appear in a subsequent unresolved row (only the next unbought stage does). Its total incident dual load is therefore exactly its paid tariff. Summing over purchased actions charges each dual row value at most twice. Every offline final-level assignment certifying the entire actual transcript covers each row created in this online execution by the necessity just proved; its prefix costs therefore dominate the sum of all dual row values. Consequently

    online incremental refinement tariff ≤ 2 × minimum offline full-transcript refinement tariff

for this fixed stored design and actual query. This is an adaptive, all-comparisons **full-trajectory** guarantee, not merely per-comparison amortization and not a claim about an optimizer that may change the query behavior. Independent interval-information semantics and additive prefix stage costs are essential. A purely semantic argmin/argmax request that does not require every internal comparator needs an appropriate mandatory witness rule; this proof directly applies to comparison transcripts, not arbitrary semantic requests.

This also accommodates one-stage exact reads, heterogeneous price, zero-cost stages, and affine score offsets; no predictor or distributional assumption enters the guarantee.

## 5. Combined learned static design plus runtime certificate

For each global baseline l define F(l) as storage tariff plus the weighted sum of optimal offline full-transcript query refinement tariffs. Then OPT=min_l F(l). The bipartite design finds exact F-optimal l; the general rounded design gives F(l)≤2 OPT (indeed the returned certified query levels supply a feasible upper bound on each optimum).

At runtime apply the progressive online policy independently to every query in the supplied workload (or exactly those query trajectories covered by its design guarantee). It uses no future score or reference outcome. For that l, its storage+weighted-read cost is at most 2F(l), since storage is paid only once and each query read cost is at most twice its own offline optimum. Hence joint complete design plus exact online execution has model-cost ratio

    ≤2 OPT   on bipartite comparison graphs,
    ≤4 OPT   on arbitrary comparison graphs.

The offline reference optimum knows all exact transcripts and models independent sound stage information. Unknown future workloads receive the per-query fixed-design 2× certificate guarantee but **not** this finite-workload joint-storage competitive ratio without additional generalization. Actual graph augmentation can use the separate progress-cover scheme; changing graph topology requires new reference comparisons and should not be silently optimized against an old transcript.

These results provide an implementable design path: collect exact comparator traces on training queries; use trustworthy nested interval hierarchy and measured fixed nonnegative costs; extract minimal forbidden staircases; run direct or doubled cut; then deploy progressive exact certificate reads on each exact comparator request. Evaluate memory footprint, true exact logical reads and separately physical bytes, and latency on held-out queries at controlled index settings. This is theory and exact controls, not a statement of measured production performance.

## 6. Native independent replay

The verifier builds true normalized rational planar vectors and queries (integer norm 65) with real affine score offsets. It uses actual coordinate rounding at three precision levels to construct sound interval hierarchies and records exact deterministic first-improvement greedy comparison paths on bipartite and general declared graphs. For each stock it independently exhausts all stored levels and all feasible query refinement levels, computes true integral OPT, and compares to direct/doubled min-cuts. It replays the progressive online policy using only current interval orientation certainty, checks its dual and total tariff against independently exhausted per-query offline optima, and checks the combined design bounds.

Results MATCH:
- 120 actual quantized stocks, 240 actual greedy paths, 1,215 exact ordered comparison outcomes.
- 74 bipartite direct-cut banks matched the independent exact integral optimum; 46 nonbipartite banks used general doubled cut; 102 banks returned a half-integral vector.
- 1,866,240 independent offline final-level states enumerated.
- 388 progressive online query cases, 307 unresolved witness rows, all full-transcript cost controls matched.
- True physical three-unit-axis/three-pair-query fractional triangle: each pair query lies in the 3-4-5 plane between its endpoints, their score interval overlap is resolved by either endpoint's exact value. Store price one and query read price ten recover integer cover minimum 2 vs LP 1.5 (rounded cost 3).
- A separate true equal-affine-score two-axis bank tests lexicographic ID tie behavior, exact optimal stored cost 5 and online incremental cost 9 without stored upgrades.
- Total 15,289 assertions. Exact combinatorial certificates and synthesized tariffs, not a wall-clock benchmark.
