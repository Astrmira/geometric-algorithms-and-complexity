# A1 / ANN: progressive multi-precision exact search with weighted 2-competitive semantic refinement

## Statement

The previous two A1 packets give a weighted factor-two interval-certificate scheduler using cheap per-site intervals and one exact read. We now generalize to progressive precision, so a recheck can buy an inexpensive intermediate code rather than load the full original vector.

For each label i, let its fixed (possibly query-dependent) sequence of true-score intervals be nested:

    I_(i,0) ⊇ I_(i,1) ⊇ ... ⊇ I_(i,h_i) = {f_i}.

Level zero is cheap, and advancing from level j−1 to j incurs positive known incremental cost c_(i,j). The actual interval at that level is revealed only when paid for, and cached. It need not have a predictable width or symmetric errors. A level may already be singleton before the nominal final level. Scores and fixed tie keys define the reference deterministic adaptive search; requests are semantic min/max labels, pair comparisons, and optional mandated minimum precision levels (e.g. full precision at expanded anchors). The independent-interval certificate model is as in A1-semantic-extreme-ann-recheck: given paid levels and cheap records, all scores in the remaining ranges are possible independently. We do not assume additional side information from the underlying code bytes.

An offline semantic certificate chooses one maximum paid level k_i per label and pays the full prefix cost Σ_i Σ_(j≤k_i)c_(i,j). It must force every reference request using only information then available, and include mandated levels. It can purchase its chosen levels on first revelation of each label. Let OPT_prog be the minimum such prefix certificate cost. An online algorithm below exactly preserves the semantic reference trace and satisfies

    total incremental refinement cost ≤ 2 OPT_prog.

It never needs to know the true scores or offline optimal levels beforehand. This holds for arbitrary numbers of levels, arbitrary positive increments, all finite deterministic reference traces, and either fixed initial intervals or baseline interval records exposed identically to both competitors by the causal reference state (including required anchor data). The sharp lower factor two in the one-refinement special case remains. No latency, storage bandwidth, output-only certificate, or extra-geometric-inference optimality is asserted.

## 1. Witnesses require a NEXT refinement, not necessarily exact score

Suppose at a particular request the current purchased levels are j_i. Use current intervals, intersected with any baseline cheap records available then; append fixed tie keys as before. All intervals at smaller purchased levels (with the same baseline records) contain the current interval.

For an unresolved pair comparison of i,j, the two current key intervals are not disjoint in the required order, so if an offline certificate buys levels ≤j_i and ≤j_j, it cannot force the comparison. In particular any such certificate must buy either the next action (i,j_i+1) or (j,j_j+1). If the interval of one label is already a singleton, the other label's next action is compulsory, since even knowing the singleton does not resolve the comparison. This holds even if the offline chose a lower level for the singleton label.

For a minimum request on S, take a,b with smallest and second-smallest current lower keys, unless the set is a singleton. If the upper key of a is strictly below the lower key of b, return a for free. Otherwise if the true minimum is not a, the current feasible lower key of a beats the true minimum's key; it remains feasible if an offline certificate buys precision for a only up to j_a. Thus (a,j_a+1) is compulsory in that case. If the true minimum is a, the current upper of a lies above b's lower. A certificate having levels ≤j_a,≤j_b permits the competing value choice, so it must buy at least one next action. If b is already singleton the next action for a is compulsory. A currently singleton a would already have certified the minimum, so it cannot occur in the failed test. Max requests use reversed key order.

All these witness statements are valid regardless of the previous online refinement decisions. They concern BASELINE nesting, not a comparison between the online and offline states. A hypothetical permitted value vector causing an earlier semantic divergence also contradicts a certificate of the complete reference trace, as in the previous proof.

## 2. Per-action dual-credit algorithm

Maintain for every incremental action (i,j) its credit load b_(i,j), initially zero. Purchased actions form prefixes. Use the same reference semantic search interface.

At each request:
- First use its interval-order/extremum certificate. If certified, return its answer for free.
- For a two-label witness of two non-singleton intervals, identify their next unpurchased actions A=(i,j_i+1), B=(j,j_j+1). Add Δ=min(c_A−b_A,c_B−b_B) credit to both, record a pair charge Δ, then purchase every action now saturated (at cost).
- For a witness with a singleton counterpart, the remaining label's next action A is compulsory. Add c_A−b_A credit as a singleton charge and purchase A.
- Intersect the newly revealed interval records as required, advance precisely those levels, and re-evaluate the same request, possibly discovering another witness. A mandated precision advance similarly adds a valid singleton charge for each required not-yet-purchased next action.
- Continue until the request is certified. All scores are exactly known at final levels, so every request terminates after finitely many total possible refinements. No speculative search or backtracking is needed.

A saturated action is purchased immediately and never charged again. Only next actions receive charges. Therefore every action has load ≤ its cost; every purchased action has equality. Each pair charge's witness is a constraint on EVERY offline certificate's purchased action-prefix set, and every singleton charge is compulsory, by §1. Summing pair/singleton charges gives Z≤OPT_prog (assign a pair charge to a contained required next action, or sum its dual constraints). The cost paid is the sum of saturated action loads, at most 2Z because pair charges add at most twice their value and singleton once. This proves the factor-two bound. Exact request answers by interval containment give full semantic trace identity by induction. The proof does not require solving the prefix certificate optimization online.

## 3. A concrete low-bit codec interface

The earlier actual squared-score record uses one exact norm n_i=||p_i||², approximation vector \hat p_(i,j), and a certified residual norm e_(i,j)≥||p_i−\hat p_(i,j)||_∞ at resolution j. The decoded score \hat f_(i,j)=||q||²+n_i−2q·\hat p_(i,j) has absolute error at most 2e_(i,j)||q||_1. Even if raw intervals from successive codebooks are not themselves nested, take the intersection of all valid records revealed through the purchased level. They are nonempty (contain the real score) and become nested. A final exact vector/score is the singleton level. The same applies to translation-invariant anchored displacement records with q−p_s replacing q, provided the baseline anchor schedule is fixed as in the earlier packet.

An engineering implementation could store a cheap 4-bit code, optional residual enhancement at 8/16-bit precision, and full original vector behind an expensive fetch. Costs are per incremental enhancement rather than assumed proportional to bits; compressed data representation, exact outward error bounds, and deployed I/O policy must make these guarantees true. Decisions certified at a lower level need no further read, including sites eventually excluded. If multiple actions share a disk block or GPU batch, this theorem's additive-cost model does not capture shared I/O; model such blocks separately before claiming a physical competitive bound.

The advantage over binary cheap/exact reads can be arbitrarily large in this information model: two scores 4 and 9 both have cheap interval [0,10], next inexpensive intervals [3,5] and [8,10] at unit incremental cost, and final exact level costs M more per site. An early refinement of both suffices for cost 2, while any scheme permitted to choose only low-bit or full exact level needs at least one complete read of cost M+1 (in this particular example both full endpoints are compulsory under the cheap intervals, so optimal binary cost is 2(M+1)). No impossible numeric scores are used; these are ordinary squared distances of integer sites. This is an interval control, not a claim for arbitrary codecs; actual codec controls below use physical integral coordinates and exact norm/residual metadata.

## 4. Independent exact replay

The companion replay exhausts every precision-level vector of small banks and checks all actual winner-to-competitor and explicit-comparison constraints against revealed nested intervals. It verifies every recorded pair/singleton charge against every valid offline prefix certificate, handles equal numeric scores with label ties and tests actual Euclidean progressive code records using integer coordinate grids with successively finer quantization and exact final levels. Both greedy and accepted-result beam retain the same deterministic semantic trace as direct full scores, rather than certifying arbitrary internal comparison history. Results count the given synthetic incremental-cost units only. No real index performance benchmark is claimed.

### Replay results

Run `node A1-progressive-precision-semantic-recheck-replay.js`; compare compact JSON. 88,520 exact assertions. There are 48 independent adaptive mixed min/max/comparison banks (382 requests, 31 numeric-score ties, 344,064 level vectors exhaustively tested). Actual physical controls use 72 paired scenarios with integer 2D/3D Euclidean sites, resolutions with step 16→8→4→exact, mixed costs, optional mandate to read full expanded anchors, greedy and accepted beam ef=2,4, two query positions and two common translations. Each progressive and binary run matches its true semantic reference exactly; the two reference interfaces have identical paths/admission/output. There are 1,040 actual semantic requests, 276 expansions, 264 admission decisions and 40 tied-score constraints per method. The progressive method exhaustively checks 884,736 precision vectors across these scenarios; binary checks 7,680 subsets. All charges are independently checked against every valid prefix certificate.

Synthetic incremental-cost totals over the same 72 physical scenarios: progressive 8,983 against its own offline 8,798, binary 11,227 against its offline 11,227. Progressive bought 1,130 individual incremental actions including 321 full-level sites; binary bought 425 full-score sites. Without forced full anchors, costs 4,022 vs 5,461; with forced anchors, 4,961 vs 5,766. These observations explicitly include the higher number of individual refinement operations; no wall-clock or actual bit-I/O savings is claimed. The three independent unbounded-ratio controls M=10,100,1000 have progressive paid and optimum cost 2, versus binary 22,202,2002.

Compact data arrays are ordered: semantic requests, expanded labels, admit decisions, tied-score constraints, paid cost, dual total, optimum certificate, valid certificate count, enumerated precision vectors, number of bought incremental actions, number of labels reaching nominal full precision, final precision levels, output labels.
