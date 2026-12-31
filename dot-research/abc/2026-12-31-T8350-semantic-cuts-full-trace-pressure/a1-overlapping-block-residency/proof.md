# A1: overlapping fixed physical-block union certificates and joint resident-block design

This removes the disjoint-page/additive-per-vector read assumption from the previous A1 weighted progressive certificate theorem. It still uses fixed deterministic block identities and nonnegative additive costs per distinct block, with all fetched blocks retained during one query. It explicitly allows blocks shared among many vectors, a vector or precision stage requiring several blocks, and nested precision hierarchies. It does not model variable request overhead, dynamic eviction, changing coalescing windows, or actual latency. Prefetching arbitrary known blocks is allowed.

## 1. Actual block and information model

Use a finite set of immutable block IDs p with supplied nonnegative read tariffs c_p (possibly query-specific). Some blocks are already resident at the beginning of a query and have zero incremental read tariff. For each item i and precision level h=1,...,H_i, a known cumulative required block set B_{i,h} is specified with

    B_{i,h−1} ⊆ B_{i,h}; B_{i,0}=∅.

The block set can overlap any other item's sets. Reading all blocks of B_{i,h} suffices to reveal the reliable nested score interval at that level (full precision exact), from known decoder data. All achieved levels and blocks are retained for this query. If some incomplete block subset can reveal additional interval information, that information must be included as another appropriate modeled level/action before claiming a comparison to its richer offline optimum; here available levels are determined by the stipulated required sets.

For a selected action a=(i,h), reading B_a gives that level and implicitly all its predecessors; many other item levels may become available as well due to overlap. For a set S of actions define incremental fixed-block union cost

    f(S)=Σ_{p∈ (∪_{a∈S} B_a) \ resident} c_p.

This is a normalized monotone submodular set function. It is not necessarily additive across vectors or reveal actions. A physical read count or bytes interpretation is valid only when distinct modeled blocks are each charged once at their supplied fixed tariff; this counts union logical/physical blocks as specified by the chosen partition, not any unmodeled filesystem behavior.

For an actual pair-comparison request, or an exact unordered top-k semantic request from the previous theorem, if current interval levels don't certify the response, there is a mandatory witness row R of size one or two containing current next-level actions on selected endpoints. Every offline final achieved-level set certifying the *same actual requested response* must contain some action from R. The previous semantic top-k proof showed this even without knowing the actual returned ID set; if the provisional set of k smallest uppers is wrong, its minimum-lower outsider itself must advance. Any block-based offline certificate uses a prefix-closed achieved-level set, so the same witness necessity applies. The offline optimum is the minimum fixed-block union cost giving level certificates for the entire actual adaptive transcript, not the cost of an alternative path/search algorithm.

## 2. Submodular online dual: exact semantic trajectory at ≤2 offline union cost

Let A be the finite set of all level actions. Maintain nonnegative dual load y_a on each action subject to the full polymatroid inequality system

    Σ_{a∈T} y_a ≤ f(T)   for all T⊆A.

Initially y=0. A set T is called tight if equality holds. Let S be the set of all currently achieved levels (including levels made free by already-resident blocks); their union of required blocks equals the acquired blocks apart from any irrelevant initially resident blocks. Initially f(S)=y(S)=0, so S is tight.

Given an unresolved witness R⊆A (each of its actions is a current next unachieved level), increase the new row's dual by

    δ = min_{T⊆A, T∩R≠∅} [f(T)−y(T)] / |T∩R|.

Equivalently add δ to y_a for each a∈R. The minimum exists, is nonnegative and finite. Every polymatroid inequality remains feasible because sets disjoint from R are unchanged and all others have slack at least δ|T∩R|. A minimizing set T touching R is now tight. Fetch all blocks required by actions of T, not just the selected row endpoints. Some of these blocks may already be fetched and cost nothing additional.

### Union-of-tight-sets invariant

For two tight action sets S,T the submodular inequality and modularity of y imply

    f(S∪T)+f(S∩T) ≤ f(S)+f(T)
                 = y(S)+y(T) = y(S∪T)+y(S∩T).

Feasibility gives the reverse inequality term by term, hence both S∪T and S∩T are tight. The previous achieved set S is still tight when the dual row is increased, because R contains only unachieved actions. Therefore S∪T is tight after acquiring the blocks of T.

Expand this set to include **every** action whose required blocks are now already present (including all lower prefix levels). Adding such an action a costs f(S∪{a})−f(S)=0. Feasibility and tightness imply y_a=0 if a was not yet included; thus adding it preserves tightness. Repeating yields exactly the full achieved-level set from current blocks. It remains tight at every step.

At least one previously unachieved next-level action of R has become achieved, so progress is strict; there are at most |A| unresolved witness iterations before full precision makes all requests certain. The procedure is online: it uses only current intervals, fixed known block sets/tariffs and accumulated witness loads, not the actual answer, true future comparisons or future pool states. Every returned pair comparison or semantic set is certified, so the whole deterministic adaptive semantic trajectory is exactly preserved.

### Cost proof

Let S_final be the final achieved action set, and δ_r the dual increments for all unresolved witness rows R_r. Its incremental read-block cost is exactly f(S_final), because the policy fetched only blocks required by its selected action sets. By the invariant and modularity,

    online cost = f(S_final) = y(S_final)
                = Σ_r δ_r |R_r∩S_final|
                ≤ 2 Σ_r δ_r.

Every offline action set O certifying the entire actual transcript contains some action from every mandatory row R_r. Hence

    f(O) ≥ y(O) = Σ_r δ_r |R_r∩O| ≥ Σ_r δ_r.

Consequently the online block-union cost is at most twice the optimum offline block-union certificate cost for that same full semantic transcript. The argument charges actual distinct fetched blocks and permits arbitrary sharing, unlike accounting for each vector separately. It is indifferent to how many other items are revealed by buying a block. No probabilistic score error assumption is involved.

The proof more generally works for a normalized monotone submodular paid-action cost when buying a set is allowed and any implied free actions have zero marginal cost. The explicit algorithm and controls below concern weighted fixed coverage only.

## 3. Compute every online dual increment by at most three ordinary min-cuts

Naively δ uses all subsets of A; with coverage f no such exponential search is needed. For every nonempty J⊆R (at most three choices since |R|≤2), constrain T∩R=J and minimize the current slack

    f(T) − Σ_{a∈T} y_a.

This is a directed closure minimization:
- One node per action a, unary coefficient −y_a.
- One node for each block p, unary coefficient c_p (zero for initially resident blocks).
- Hard implication arc a→p for every p∈B_a.
- Force exactly the selected row action members J to one and R\J to zero.

For any action choice T the minimum block-node cost is exactly its weighted union cost (zero-cost extra block nodes do not change value); the original slack is thus precisely the cut objective up to the known constant. A minimum cut gives a minimizing action set and slack. Divide that slack by |J| and choose the minimum among the at most three cases. The action set realizing this minimum is a tight set after increasing loads by δ, and becomes the prefetch action set. Exact finite rational tariffs allow exact rational dual arithmetic (each division is by one or two). The number of iterations is at most the finite action count, so this is a genuine polynomial combinatorial policy for the explicit coverage model.

The algorithm can fetch unrelated item's blocks if they belong to a tight set; this may be useful shared reads or actual prefetch. Its guarantee assumes such prefetch is allowed and fetched blocks retained during the query. Restricting to current requested item's blocks or evicting previously read blocks would require another proof.

## 4. Joint global resident-block selection and per-query refinements

We can additionally optimize what fixed blocks are resident/preloaded across a finite training workload and which additional blocks each query must read. Let s_p be nonnegative resident/storage tariffs and r_{q,p} nonnegative query read tariffs; w_q≥0 query weights. Use binary flags

    x_p = resident block p,
    z_{q,p} = total block p available during query q,
    u_{q,i,h} = claimed available level h of item i during q.

Require x_p≤z_{q,p}; u_{q,i,h+1}≤u_{q,i,h}; and u_{q,i,h}≤z_{q,p} for every p∈B_{i,h}. The latter are hard implications. Keep level zero assumed initially known as specified. Objective is the block-union analogue of the preceding joint design:

    Σ_p s_p x_p + Σ_q w_q Σ_p r_{q,p}(z_{q,p}−x_p).

Each block is charged once for residency and once at most per query if not resident, no matter how many item refinements share it.

For every necessary ordered comparison from the reference training semantic transcript (in a top-k request, only true selected-vs-outsider pairs; not all internal heap comparisons), impose the same OR clause for every maximal forbidden level pair using u flags:

    u_{q,i,a+1} + u_{q,j,b+1} ≥ 1

with a unary constraint when a or b is already the top level. All constraints are implications, positive ORs, or unary fixed flags. This is an **exact equivalence** to the offline joint resident+read block design. Actual feasible chosen blocks give their actual achieved levels, satisfying the flags/clauses. Conversely any valid flag solution purchases the designated blocks and thereby makes at least the claimed levels available; actual highest achieved levels may be greater because of sharing, which cannot invalidate an interval comparison certificate. Its objective is exactly the stated block costs.

The previous direct/doubled cut machinery now applies with no change to its relaxation proof. For exact direct cut, the sufficient condition is a balanced signed constraint graph on *all flags*: assign a flip color, equal across every implication link, opposite across every binary OR. Complement one color and every hard constraint becomes an implication. This can be tested by parity propagation. Simple bipartiteness on item IDs alone is no longer sufficient when shared block implication links connect the colors; conversely some constraints may be unaries and avoid parity conflicts.

For the general case, one doubled implication cut gives exact half-integral LP relaxation (the common-threshold positive/negative-literal construction from the predecessor). Rounding all LP flags at ≥1/2 preserves every implication/OR and fixed flag. The original nonnegative objective terms satisfy rounded x≤2x and rounded(z−x)≤2(z−x), because z≥x and both are half-integral. Hence a deterministic two-approximation to the true offline joint block optimizer follows. There is no approximation of the certified comparison correctness or semantic IDs.

For a fixed chosen resident block set, the online submodular dual policy above is 2-competitive against its offline minimum same-transcript block union read cost on each query, even on unseen queries under the stipulated information/coverage model. On the finite workload used for joint optimization, combining them yields total resident+online-read tariff at most 2 OPT in the balanced signed case and 4 OPT in general, exactly as in the earlier per-item model, but now accounting for overlapping actual fixed blocks. Generalization of the resident placement to unseen workloads is not implied.

This enables a concrete theoretical memory/IO path: define a fixed physical block layout and dependable nested score decoders; collect exact semantic reference traces; choose global resident blocks with direct/doubled cut and use live dual-prefetch reads to certify each decision. Compare controlled held-out recall, exact/approximate decodes, distinct logical/physical bytes, cache hits and latency separately. Real deployment may have request startup costs, dynamic cache eviction, or window coalescing and reuse not reducible to this fixed coverage function; no production improvement is claimed.

## 5. Native exact fixed-block controls

The replay uses true rational normalized vector/query geometry and actual nested coordinate-quantizer intervals with affine score offsets, from the preceding accepted-beam control. It attaches explicit nested required block masks to each level, allowing overlapping blocks among different items and several blocks per action. These are explicit model layouts with synthesized fixed tariffs, not production page-size measurements.

It independently enumerates every global resident subset and every per-query available block superset to obtain the exact joint optimum. It compares the doubled cut and any balanced direct cut. It then re-executes the actual semantic beam search, online with current block availability only. At every unresolved witness it computes the slack minima by closure cut and checks them against exhaustive action subset search. It also verifies all polymatroid load constraints, tight acquired action set and exact block union cost after every step.

Results MATCH:
- 80 true quantized beam banks, 160 actual semantic query paths, all 80 sharing blocks across items, and up to four required blocks for one level.
- 116,640 joint resident/read subset states independently enumerated, all 80 general signed graph banks unbalanced and approximate optimizer bounds verified.
- 15 explicit balanced two-axis independent block layouts exact by direct cut, and 15 explicit shared-item block layouts.
- 160 combined online execution cases on beam stocks plus explicit two-axis controls; 99 unresolved online witness rows, 231 exact slack min-cuts.
- 116,040 independent slack/load action-subset checks; 165 additional prefetched nonrow actions and 176 free closure actions verified.
- Every actual complete semantic trajectory matched, and online union tariff ≤2 its independently minimized fixed-resident offline certificate.
- Total 84,668 assertions. No real engine/software changes or latency benchmark.
