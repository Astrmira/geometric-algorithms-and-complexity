# A1: progressive certificates for actual semantic beam top-k, not internal heap comparisons

The preceding joint direct/doubled-cut optimizer and online primal-dual certificate were stated for exact pair-comparison transcripts. This extension proves the same complete-workflow guarantees for a stronger semantic transcript of actual **unordered top-k sets of item IDs**, preserving deterministic expansion/admission/eviction/output behavior while allowing internal comparator choices to differ.

## 1. Semantic request and certificate

For a finite pool P of distinct item IDs with real exact scores s_i, use lexicographic minimum order (score, fixed ID). Query levels reveal sound nested intervals [L_i,U_i], with the top level exact. For notational convenience below let L_i and U_i themselves denote their (endpoint score,ID) lexicographic keys, so L_i≤s_i≤U_i. Distinct IDs ensure no equality between keys of different items even if scores tie.

For fixed k between one and |P|, the semantic output is the true set T of k smallest exact keys, unordered. Under the independent interval-box information model, that output is certified iff

    U_i < L_j  for every i∈T, j∈P\T.

Sufficiency is immediate. Necessity follows because if one such pair overlaps in lex order, the box admits a completion with j before i, which changes the proposed membership. For k=|P| the request is trivial. An argmin is k=1; argmax uses reversed order. Ordered top-k can be represented as successive semantic argmin requests on the remaining pool, or certified directly by adjacent selected keys and the last selected key preceding every outsider. These are exact IDs, not coarse terminal classes or arbitrary functions of the scores.

The finite offline *semantic* training transcript consists of the candidate pools and k's requested by the reference deterministic algorithm, and the exact returned ID sets. For deterministic future actions depending only on those prior semantic outputs and known other state, preserving them reproduces the semantic search transcript. This is less restrictive than preserving all heap comparisons: internal heap tie/structure behavior need not be preserved unless actually relevant to the requested semantic outputs.

The preceding storage+query refinement Boolean optimization applies exactly, using only the cross-boundary ordered pairs above for each request. For each pair's monotone forbidden-level staircase create the same positive binary clauses. The globally shared stored-level flags and additive incremental tariffs remain unchanged. Thus the direct bipartite cut is exact, doubled closure cut solves the half-integral relaxation for arbitrary union graph, and threshold rounding gives ≤2 OPT for the semantic offline joint objective. Per-request cross-pairs are bipartite, but their union over multiple adaptive requests and queries need not be.

## 2. A two-item mandatory witness for any unordered top-k

For the current sound intervals, choose the provisional set S of k smallest **upper** keys. Let

    a = maximum upper key among S,
    b = minimum lower key among P\S.

If U_a<L_b, every member of S precedes every outsider under all compatible scores, so S is the true certified answer. Otherwise the two next-level actions of a,b (omitting an unavailable higher level for an already-exact endpoint) form a mandatory row for **every offline refinement certificate of the actual true top-k set T**.

We prove this assertion without knowing T, which is the key to the adaptive online policy.

First if T=S, the actual certificate must distinguish its member a from outsider b. Their current upper/lower overlap, so if neither final offline level exceeds the current one the offline intervals are supersets of these intervals and fail the necessary order. Thus one of the two must advance.

Now suppose T≠S. We claim more strongly that b itself must advance.

- If b∉T, choose w∈T\S (nonempty because both sets have size k). Since b has the smallest current lower key among outsiders of S,

      exact s_w ≥ L_w ≥ L_b.

  If the offline final level for b were no higher than its current one, its lower key would be ≤L_b. Even revealing w's exact score could not prove w before b; the necessary true-membership certificate thus fails. Therefore b must advance.

- If b∈T, choose c∈S\T, again nonempty. Because the k smallest upper keys form S and b is outside,

      exact s_c ≤ U_c < U_b

  (the strict inequality is also valid when endpoint scores tie, because fixed IDs order their keys). If the offline b level were no higher than current, its upper key would be ≥U_b, so even revealing c exactly could not prove b before c. The certificate fails. Again b must advance.

These are all cases. Hence every offline refinement assignment certifying the true outcome includes at least one of the available next stage actions of a,b. This remains true if some other items have already been refined farther in the online run than offline would choose; the proof compares only the selected endpoints' current and offline intervals. It does not rely on independently resolving all possible pairwise comparisons or on the provisional set being correct.

If the request is unresolved, at least one such next stage exists. Otherwise both selected endpoints would be exact and U_a≥L_b would contradict a's membership in the k smallest upper keys while b is outside.

## 3. Online full semantic transcript bound

Fix a stored baseline l, and run the actual deterministic search with a semantic oracle. For every requested pool/k compute the above a,b. If resolved, return S. Otherwise create a size≤2 witness row with their available next stage actions. Increase that row's dual value until an action reaches its nonnegative fixed tariff under cumulative incident load; buy every tight action, reveal its next interval, and iterate. All earlier bought stages remain available for this query.

Every step buys an actual next stage, so exact finite hierarchies ensure termination. All returned semantic outputs are true, and the whole adaptive semantic trajectory is unchanged. The policy never needs the true set, scores or future requests to select witness rows.

Every row is mandatory for any offline certificate of the **same entire actual semantic transcript**, by the preceding proof for that particular true requested set. Once a stage is bought it no longer appears in witness rows. Its paid tariff equals cumulative incident row dual values. Each row is incident to at most two bought actions, while any offline semantic certificate selects an action from every row and all loads are bounded by stage tariffs. Therefore

    online total incremental query cost ≤ 2 × offline minimum same-semantic-transcript incremental cost.

All additive heterogeneous tariffs, lexicographic ties, nested affine score intervals and prefix constraints of the preceding theorem are preserved. This is one guarantee for the **entire** adaptive sequence of semantic requests with shared query-level caching, not a sum of independent per-request certificates.

With the earlier joint stored-precision optimizer, for a fixed finite training workload total stored + online semantic certificate cost is ≤2 OPT for a bipartite union constraint graph, ≤4 OPT for arbitrary union graph. Per-query runtime 2× for a fixed stored design also holds on unseen queries; storage generalization over unseen query distributions is separate.

An accepted-beam implementation can, for example, request argmin of its frontier to choose the next expansion, top-k of the accepted IDs plus a newly discovered candidate to choose admission/eviction, and ordered top-k for final output, with exact pair-comparison requests for any other score-dependent stopping decision. These observable operations are certified, not an arbitrary internal heap comparator order. If the implementation's later behavior genuinely depends on internal tie heap structure, include those decisions as semantic requests rather than claiming automatic preservation.

The result assumes independently sound intervals and additive stage actions cached within a query. It does not imply an online latency factor, physical disk reads under variable coalescing or graph-augmentation recall. The separate progress-cover construction addresses graph modifications; they change the semantic reference transcript and should be retrained/revalidated.

## 4. Semantic saving can be arbitrarily large relative to a full-rank trace

Consider n actual unit coordinate vectors e_0,...,e_{n−1}, q=e_0, with arbitrary known affine offsets to yield exact scores s_0=−10, s_i=i for i>0 in a common score unit. The coarse reliable intervals are [−20,n+1] for item 0 and [−1,n+1] for every other item; a unit-cost next level reveals the exact score. (Intervals are sound, and no particular quantizer construction is asserted for this separation.)

For the semantic top-one request the single exact refinement of item 0 suffices (−10<−1). It is necessary since its unrefined upper n+1 is above an outsider's exact score. Thus optimum is one. For the full ordered rank of all n IDs, every loser must also be exact: if an interior loser remains coarse, an adjacent true rank comparison fails even when all other keys exact; for the last loser its lower −1 fails the preceding comparison. So full-rank interval certificate cost is n. This separation is not a statement that every actual heap implementation pays n; it illustrates why requiring a full ranking or preserved internal comparison transcript can be arbitrarily stronger than the actual semantic search output.

## 5. Exact independent controls

The verifier builds actual rational unit vectors and queries with norm 65 and known affine offsets, and actual three-level coordinate rounding hierarchies refined by interval intersection. It executes a deterministic accepted-beam search: expand semantic frontier argmin, admit/evict using top-2/3 IDs of the actual old accepted set and new candidate, finally return ordered IDs by successive min. The exact reference records candidate pools and set outcomes. For each finite stock the verifier builds only necessary semantic cross-boundary clauses, independently exhausts all stored/refinement levels, compares direct/doubled closure optimizers, and runs the progressive policy on a fresh actual adaptive search, with no stored reference decisions used in the policy. It checks equality of complete pool/set/expansion/output transcripts and independent offline cost bounds.

Results:
- 100 physical quantized beam stocks, 200 actual adaptive search paths, 1,804 necessary semantic cross-pairs across their reference requests.
- 1,555,200 independent complete offline level states; 2 bipartite union banks exact by direct cut and 98 general banks using doubled cut.
- 204 online query executions, 1,004 nontrivial semantic requests, 503 with unordered k>1, 241 bought witness rows.
- Independent oracle on 240 small actual affine unit-axis score banks, including 136 exact lex-score-tie banks. At every current hierarchical level assignment it exhausts *all* offline true-top-k certificates: 31,653 unresolved witness rows, 929,542 complete certificate coverage checks, including 425,039 checks that changed provisional membership forces b itself to advance.
- Physical full-rank vs semantic-top1 contrast for every n=3,...,30 confirms costs n vs one.
- 1,377,565 assertions MATCH.

These are exact synthetic-cost controls and real score geometry; not a claim of measured TriviumDB or HNSW deployment gain.
