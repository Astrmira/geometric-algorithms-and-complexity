# A1 / practical ANN: weighted lazy exact rechecks with a sharp factor-two transcript certificate

## 1. Fixed search and information model

Fix any finite set of labels V, a deterministic comparison-based search procedure, entry state, ordered adjacency lists, tie rule, and termination rule. The search can be ordinary greedy graph search, or accepted-result beam search with a separate candidate frontier and fixed ef. It may adaptively reveal candidates and change its subsequent comparison pairs. Each site i has one fixed real score f_i for the query, smaller being better. Ties use a fixed label order. Thus each key K_i=(f_i,i) belongs to one total order, even when true numeric scores tie.

One cheap score record supplies a certified interval L_i≤f_i≤U_i. It need not be stochastic or unbiased. A paid exact read/fallback reveals the true score (for real vector ANN, this may read a high-precision original vector and compute its distance). Reads have arbitrary known positive costs c_i, and are cached for the remainder of the query. For the theorem, treat the cheap intervals as independent feasible ranges: no hidden-query reconstruction, additional score relation, or correlation inference is assumed by the certificate. Actual Euclidean scores can be used, but the comparison guarantee is based on their interval information. Cost here means exact score fetch cost, not cheap-code time, heap operations, or preprocessing.

A fixed true score vector defines the full reference comparison transcript T, including every directed comparison result and its ordered pair; along this transcript the original deterministic search has a definite sequence of expansions/admissions and output. An interval transcript certificate is a label subset R whose exact scores, together with the cheap intervals for the other labels, force this entire reference comparison transcript for every score vector consistent with this information. The certificate may be chosen offline knowing the true score vector and exact transcript. Its cost is Σ_(i∈R)c_i. Let OPT_T be the minimum such cost. This is NOT a certificate for the final nearest label alone: the latter can be cheaper, and unrelated graph recall remains whatever the fixed exact-score search achieves.

We prove an explicit online weighted read scheduler requiring no lookahead or reference transcript:

    cost of exact fallbacks ≤ 2 OPT_T,

with exactly the original full-precision transcript and final result. The factor two is worst-case tight for deterministic algorithms in the stated interval-information model, already for a single comparison and equal costs. This is a practical per-query instance-sensitive guarantee, not an ANN recall benchmark or a speedup claim for arbitrary hardware.

## 2. Which exact reads certify a specified transcript?

Write l_i=(L_i,i) and u_i=(U_i,i), ordered lexicographically with the fixed tie key. A comparison between distinct labels is free when u_i<l_j or u_j<l_i. Otherwise it is ambiguous. An exact read replaces both endpoints for that label by its actual key. Comparing a label to itself is trivially known.

For each reference comparison orient the two labels as (i,j) with true K_i<K_j. If the current baseline intervals are already ordered u_i<l_j, it imposes no certificate constraint. Otherwise, consider whether each individual exact read would suffice:

    I: K_i<l_j,
    J: u_i<K_j.

If both I and J hold, at least one endpoint must be read and either suffices. If only I holds, i must be read; if only J holds, j must be read. If neither holds, both must be read. Necessity follows because interval endpoints are legal possible independent values; without the stated revelation(s) the interval extremes can reverse the comparison. Sufficiency is exactly the ordered interval test, with strict key comparisons handling all numeric ties. Thus OPT_T is precisely a minimum-cost vertex cover of the optional comparison-pair edges after all individually forced labels are included. This is a characterization, not a requirement to solve vertex cover to run the scheduler.

To justify this for adaptive search, if every comparison along T is universally certified, induction on the deterministic state gives exactly T for all consistent score choices; structural decisions are unchanged. Conversely a certificate forcing T must in particular force each of these comparisons. If a comparison could reverse for some consistent vector, either an earlier comparison already diverges on that vector, or that comparison itself diverges. In either case the complete transcript is not forced.

## 3. Online weighted dual-credit fallback scheduler

For each label initialize load b_i=0. For every comparison requested by the ORIGINAL search code:

1. If the cached exact scores and/or interval endpoints already determine its result, return that result at no paid cost.
2. If both endpoints i,j remain unread and their intervals are ambiguous, add a common credit
       Δ=min(c_i−b_i,c_j−b_j)
   to b_i and b_j, and record a pair charge Δ. At least one reaches its cost; fetch every endpoint reaching its cost and cache the result. Test the comparison again.
3. If now exactly one endpoint v is unread and the comparison STILL ambiguous, add c_v−b_v to b_v (a singleton charge), fetch it and cache its true score. This step also handles comparisons that initially had one unread endpoint.
4. Return the determined exact comparison result. Proceed using the original search state transitions.

Fetched labels are never charged again. All charges are positive (or may be skipped if a zero credit arises under an implementation with already saturated labels; immediately fetching saturation avoids this). Every requested comparison is resolved after at most two exact reads. The scheduler never runs a speculative alternate search and does not know T in advance.

**Exact transcript.** Every comparison returned is the true key comparison, since an ordered interval containing the true keys proves that order, and a final exact read leaves no ambiguity. Induction on the original deterministic search therefore gives exactly the reference trace, including stop, beam admissions/evictions, returned ranking, and number of graph expansions. There is zero first divergence. This does not improve the intrinsic quality of a graph that already has a poor exact-score search output.

**Cost bound.** Each recorded pair charge Δ was made when baseline intervals for distinct compared endpoints were ambiguous and neither score was known. Any full transcript certificate must contain at least one of these two labels; otherwise that comparison could vary. Each recorded singleton charge is compulsory for ANY certificate: the known endpoint's exact true score did not separate it from the other one's cheap interval, so reading the known endpoint alone cannot suffice; without reading the remaining endpoint the comparison is ambiguous even after revealing the first. The certificate characterization in §2 confirms these statements even if the certificate does not include the online known endpoint.

For any transcript certificate R, charge every recorded pair to at least one endpoint in R, and each singleton to its compulsory endpoint in R. Summing all charges counts no more than Σ_(i∈R)b_i≤Σ_(i∈R)c_i, because every label accumulated at most c_i credit. (One may sum the inequality per pair Δ≤Δ[|pair∩R|] and per singleton exactly.) Thus total dual charges Z≤OPT_T.

Every fetched label has b_i=c_i, and its load comes from pair or singleton charges. Each pair contributes at most twice its value to the sum of fetched loads, singleton once. Hence

    Σ_(fetched i)c_i = Σ_(fetched i)b_i ≤ 2 Z ≤ 2 OPT_T.

This uses no assumption of nonadaptive comparisons, no independence between their events, and no graph-specific path structure. The only independence is the explicit interval certificate information model.

For equal costs the rule simply fetches both previously unread endpoints upon the first ambiguous comparison (unless a sequential implementation chooses to resolve after the first, which only helps). An equivalent direct argument charges disjoint pairs needing at least one offline read, and disjoint singleton probes compulsory for the offline set. In the weighted case the credit mechanism matters: an expensive vector can accumulate credit while cheap competing vectors are rechecked across the query, then be fetched only once sufficient cost has been charged. Immediately reading both could have unbounded cost ratio with heterogeneous costs.

## 4. Tightness and unavoidable limitations

For one comparison of labels i,j, give intervals [1,9] and [4,16] and equal read costs. Before any read the order is ambiguous (there are consistent score choices in both orders). A deterministic scheduler must choose an endpoint to read. If it reads i first, respond f_i=9 with actual f_j=16; the first read leaves comparison ambiguous, while reading j alone would certify the correct order. If it reads j first, respond f_j=4 with actual f_i=1; again the first read is insufficient, and reading i alone would suffice. In either case the algorithm requires two exact reads while the optimum certificate has one. The actual scores are squared distances to integer sites on a line, so no impossible numeric scores are needed for this interval-information lower; no claim is made that a full-geometry oracle could not infer them from other side information.

A theorem versus output-only optimal reads is impossible by this reasoning: a search may take different intermediate comparison outcomes and paths yet reconverge to the same output; forcing the comparator transcript deliberately demands more. Nor is it a lower bound on methods exploiting the actual shared query geometry or more informative compression metadata. Dynamic comparisons based on exact score arithmetic beyond comparisons must be explicitly represented in the model; a state must include all queue and stopping history. Fixed score thresholds can be implemented as comparisons to exact known dummy keys. The theorem does not replace candidate frontier by the accepted set; both are separate state in accepted-beam controls.

## 5. Geometry-specific coarse records and translation-invariant local precision

For actual Euclidean q,p_i, suppose a low-bit code represents approximation \hat p_i and stores exact squared norm n_i=||p_i||² plus a certified residual bound e_i≥||p_i−\hat p_i||_∞. Then the coarse squared score

    fhat_i = ||q||²+n_i−2 q·\hat p_i

satisfies |fhat_i−||q−p_i||²|≤2 e_i ||q||_1. Use this interval (clip lower endpoint at zero if desired) in the scheduler. This costs one norm and one residual-bound scalar per compressed vertex; it does not assume an exact independent geometric oracle. Floating implementations need rigorous rounding outward; the controls use exact integer arithmetic.

For graph traversal with an already exact source anchor p_s, there is a different, **translation-invariant** coarse record available for each outgoing displacement d_i=p_i−p_s. Store its approximation \hat d_i, exact squared length h_i=||d_i||², and residual bound e_{si}≥||d_i−\hat d_i||_∞. Then

    fhat_(si)=||q−p_s||²+h_i−2(q−p_s)·\hat d_i,
    |fhat_(si)−||q−p_i||²| ≤ 2 e_(si) ||q−p_s||_1.

This is just the exact polarization identity followed by Hölder's inequality. Common translation of query and stock leaves the anchored record and its error invariant. A relative displacement quantizer with e_(si)≤η||p_i−p_s||_∞ gives error scaling with both the local query distance and edge length. Thus when a graph search approaches the query, or explores short links, the uncertainty can be much smaller than a global absolute-code bound (which can be huge under a change of origin). For two compared neighbors, the sum of these two local error bounds suffices to decide an observed strict score gap. Anchored records cost edge-level rather than vertex-level storage; the anchor must already be exact or be fetched. This is a proposed engineering option, not a universally superior compression method.

We can combine the scheduler with time-varying valid interval records and mandatory exact anchors as follows. Fix, on the reference transcript, the schedule of cheap interval records made available at each comparison (e.g. records exposed when expanding a known anchor, intersected with earlier cheap ones). These must depend only on the common reference state and the mandated exact anchor data, not on optional fetch choices; both competitors receive the same cheap records at the same times. An admissible **causal** certificate must certify each reference comparison against the baseline intervals then available and must include all mandated anchors, which are charged at their ordinary read costs if not already cached. It can choose to fetch a future anchor earlier once that label is revealed. Use the same scheduler, adding a compulsory singleton charge for any mandated anchor not already read. The prior proof applies comparison by comparison, because each charge's constraint is required against the baseline intervals at the time it occurred; all mandatory singleton charges are valid. Total cost is at most twice the minimum such causal transcript-certificate cost, including mandatory anchor reads. This does not compare against a policy allowed to look into future undiscovered star records or derive additional constraints from optional exact coordinates. An offline certificate can pay the chosen sites on first revelation, so the same forced/optional-edge description still applies using the intervals at each comparison time.

## 6. Exact replay and engineering scope

See the companion replay for integer-coordinate Euclidean stocks, actual squared scores, deterministic greedy and accepted-beam traces, independent brute-force certificate minimization, and deliberately adversarial interval controls. It compares every original comparison result and full state trace, not only final top-k. It reports paid reads/costs and does not pretend these are wall-clock benchmarks. No real dataset, GPU, SSD, or production HNSW implementation was used. The immediate implementation path is a checked comparator around a fixed index traversal (cheap interval, sparse exact fallback cache, optional heterogeneous credit), then separately measure real exact read latency, recall, and metadata memory on held-out data.

### Replay results

Run `node A1-weighted-lazy-ann-transcript-recheck-replay.js` and compare the compact JSON. The independent verifier enumerates every subset of discovered-label inventory (up to 12 labels) and tests certified comparison outcomes directly, separately checking the forced/optional vertex-cover characterization and every pair/singleton charge against every feasible certificate. The actual accepted-beam implementation uses separate candidate frontier and accepted-result list; deterministic linear scans stand in for heaps so the comparison transcript is fully reproducible. It checks the complete internal compare, expand, admit, evict, stop and returned-ranking history.

- 64 independent interval controls: 1,406 comparisons (54 numeric-score ties), weighted cost 7,327 vs offline 7,006 on these synthetic banks. The two single-pair tight controls each read cost 2 vs optimum 1. In the heterogeneous star, the weighted credit algorithm reads cost 8 and never fetches the cost-100 center (naively fetching both would pay at least 108); the alternative center-cheap star has cost 8 vs optimum 4, with accumulated credit fetching the center only after several cheap reads.
- 144 actual integer-coordinate ANN runs, four matched settings over 36 query/index/quantization combinations: two/three-dimensional stocks, true greedy and accepted beam ef=2,4, two quantizer widths, original/commonly translated coordinates, absolute/anchored intervals. All exact comparisons, expansions, admissions and final outputs match the reference individually. Across the four settings: 7,880 comparisons, 728 expansions, 896 admission decisions. Anchored records have EXACT same read list/cost/offline optimum under translation in every paired test, as predicted.
- For these limited synthetic stocks, totals per 36 runs were: absolute origin 297 reads, weighted cost 3,140; absolute large shift 357 reads, cost 3,544; pure anchor either origin or shift 289 reads, cost 2,928, including mandated anchor fetches. These are synthetic model cost counts, not measured latency or a general superiority theorem. Anchor mode here begins with a neutral interval and exposes only local records; absolute mode uses the compressed vertex record. This deliberately isolates translation invariance, and the memory footprints differ.
- Two actual disconnected-graph failure controls have reference and certified search both return label 1 despite true global nearest label 2. They independently guard against interpreting trace identity as exact nearest retrieval.
- 580,906 exact assertions in the whole replay. All Euclidean squared-distance, quantizer and interval arithmetic uses integer BigInts; prices and subset masks are small exact integers.
