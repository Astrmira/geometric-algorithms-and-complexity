# Pair-overlap scope components exactly localize global submodular cancellations

2026-12-28 C7. Concise structural addendum to actual local minorant = BLP boundary and strict global cancellation reverse control. Mechanically identifies which actual row scopes can cancel mixed derivatives. Standard factor grouping/BLP and submodularity, no novelty claim for generic decomposition or arbitrary merged-scope tractability. No new raw stock.

## 1. Actual owner scope graph and exact equivalence

On verified actual independent-bit odd chart (fixed common gauge if used), let delta_r be true count3 indicator for original physical row r, with actual parameter scope U_r equal union of actual three readout supports. More generally use disjoint verified owner factors with their summed row energies; each actual original row counted once. For any local real function f_r on U_r (not assumed submodular), extend to full cube by ignoring other coordinates and put F=sum_r f_r.

Build graph on actual row/factor owner IDs: connect two distinct owners iff their scopes intersect in at least TWO parameter coordinates. This is mechanical: index every unordered pair ij contained in scope; union all owner IDs listing it (star edges suffice), size polynomial in sum of squared measured scope sizes. Let components C, union scope V_C, and component energy F_C=sum_{r∈C} f_r.

**Equivalence:** F is submodular on full cube iff every F_C submodular on its own union scope V_C. Proof by actual pair mixed second differences. For any coordinate pair ij, only local terms whose scopes contain BOTH i,j can have nonzero mixed difference. All owners of such terms belong to a single pair-overlap component (they list same pair), if any. Hence global mixed difference for that pair equals the corresponding one component mixed difference, all other components identically zero. All local contexts on component union scope are realized by some global coordinate assignment because chart bits independent. So sign nonpositivity for all global pair/context choices iff every component pair/context nonpositive. This proof does not require distinct component union scopes disjoint or intersecting in ≤1 (they may overlap through unions; only individual row pairs matter). Singleton/constant scope terms create no mixed differences, always submodular. Signed gauge complements leave scopes invariant and preserve this localization for the transformed tables.

Thus every actual mixed-derivative cancellation across local owner terms is confined to one explicit pair-overlap component. In the reverse BLP control, the {a,b,c} and {a,b,d} scopes share pair {a,b}, hence merged in same cancellation region; global cancellation was not visible to unary consistency across old factors.

## 2. Global-sum minorant cone and measured exact separation

Unlike the preceding local minorant cone (each f_r submodular), allow signed f_r≤delta_r pointwise on explicit actual local tables, require only TOTAL F globally submodular. By §1 equivalently each component sum submodular. This permits actual cancellations between non-submodular row contributions. To optimize lower m=min_b F(b) over this measured cone, impose all global mixed second differences≤0 (linear in local table entries), all local upper bounds, and m≤F(b) for all b. As earlier, zero tables feasible, use 0≤m≤N and −N≤f_r≤delta_r (safe for opt with m≥0 by extending any local profile and other rows ≤1). Finite rational bounded LP, global lower true Q3.

If measured derivative context union

    Z_ij = union_{r:{i,j}⊆U_r} (U_r\{i,j})

has small size k, enumerate all 2^|Z_ij| contexts for each pair and impose its global mixed derivative inequality explicitly. No need enumerate entire component union V_C. For a candidate f, each such derivative is sum of small local signed tables on U_r\{i,j}; instead of full context enumeration, any verified exact maximization backend for this explicit derivative factor problem can separate (e.g. measured tree decomposition of its context primal graph, sum-product/head maximization DP with state2^(width+1), local terms assigned once). Exact context optimum≤0 certifies submodular for that pair; positive optimum yields violated actual derivative inequality. No generic small context/width or efficient arbitrary derivative optimization.

Once all derivative sign constraints verified at a query f, ordinary exact rational SFM computes min F and separates global lower inequalities m≤F(b). Standard exact rational bounded polytope optimization/separation (GLS) then optimizes the global-sum minorant cone in polynomial time relative to explicit local tables and the measured exact derivative separation cost, with integer linear inequalities in f table entries. If derivative oracle incomplete, UNKNOWN rather than accepting nonverified candidate. This is a measured extension, not generic SFM of a non-submodular input.

## 3. Exact lower comparisons with singleton and merged component BLP

For each pair-overlap component C define true summed row table

    Delta_C(b|V_C)=sum_{r∈C} delta_r(b|U_r).

If union scopes small enough to explicitly store these tables, form ordinary BLP on these MERGED factors with common unary marginals. Call its optimum L_merged; old per-row/factor BLP optimum L_old. Both are actual chart relaxations, not physical arbitrary legal-word lower. Let L_globalcone maximum lower m from §2.

Then

    L_old ≤ L_globalcone ≤ L_merged.

First inequality: old individually submodular-minorant cone equals L_old (prior exact dual/threshold proof), and is feasible subset of global-sum cone. For second, any cone solution has F_C submodular by §1 and F_C≤Delta_C pointwise. Apply local BLP/Lovász common threshold bound to these merged component functions: for any merged BLP laws with common unary marginals, there is threshold expectation of actual F≤their expected summed Delta. Thus min F≤L_merged. If instead one directly allows arbitrary signed component-level submodular minorants G_C≤Delta_C (not requiring decomposition into original row-wise f_r), optimized lower equals L_merged by same modular dual argument. Do NOT assert L_globalcone always equals L_merged; row-wise decomposition constraint may matter.

Important exact case: if TRUE global Q3=sum delta_r is submodular under chosen gauge, then each true Delta_C submodular by §1. Taking f_r=delta_r in global cone gives exact original chart min Q3. Merged BLP also exact (common threshold chain expectation for each submod component ≤its local law expected cost, so some actual b no larger than optimum; actual assignments feasible BLP gives reverse). This relies verified global/component submodularity, not arbitrary merged scope. Even if V_C huge, global true Q3 can itself be optimized by exact SFM value oracle once submodularity proved; merged explicit BLP may then be exponentially expensive and need not be built. Measured explicit union scopes or measured derivative separation, no generic guarantee.

Previous strict controls establish distinct possibilities: local BLP detects NO beyond every gauge Fourier residual-drop lower; global true cancellation detects NO when singleton/equal-scope grouped unary BLP has zero bound, through a shared-pair component. No broader overlap-consistency lower or generic native solver claim. This scope grouping is a conservative mechanical cancellation localization, not assertion pair-overlap components always small nor arbitrary component-energy easy.

No new raw stock. Standard submodular pair criterion, BLP and DP credited.
