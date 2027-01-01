# A1 — exact adaptive ANN certificate scheduling with shared prerequisite cost

This packet extends prior A1 ordered-ID semantic witness and fixed paid-page models (T4030, T6985, T7805, T4225) to separate shared infrastructure reads and item decode/score costs, arbitrary fixed overlapping AND prerequisites, and deep laminar storage activation. It does not claim a new general submodular-cover approximation theorem. Prior general work: Christos Koufogiannakis and Neal E. Young, *Greedy Δ-Approximation Algorithm for Covering with Arbitrary Constraints and Submodular Cost*, Algorithmica, DOI 10.1007/s00453-012-9629-3, Definition 1 and online covering discussion / §§2–3; author-hosted primary PDF https://www.cs.ucr.edu/~neal/publication/Koufogiannakis13Greedy.pdf . Their general online Δ-competitive result covers width-two submodular-cost covering. Here the independent-score semantic witness coupling yields the specific offline ANN transcript certificate benchmark, an explicit tight polymatroid proof, a fixed prerequisite min-cut implementation, and path-local laminar activation algorithm. No production code or latency measurement is involved.

## 1. Information and cost model

A logical item i may be an exact score, next precision record, or a (query,label) score computation. Items reveal certified information when acquired; their acquired information is retained. For a fixed deterministic score-based greedy/beam/ordered-top-k semantic transcript, use the previous independent score interval-information model. Scores are compared by fixed unique tie IDs, so equality is handled by the total order. Each actual semantic request is emitted only after it is certified. At an unresolved semantic action the previous optimistic-prefix/min-max witness rule supplies a set W of one or two not-yet-known logical items, with this property:

    Every offline information certificate of the actual entire reference transcript must acquire at least one item in W.        (H)

For exact ordered IDs, among remaining labels take the two highest upper score/ID keys a,b. If the lower key of a exceeds the upper key of b, emit a. Otherwise use unresolved endpoints of {a,b}. If some actual alternative would change an earlier semantic decision, it already contradicts the full-transcript certificate; if earlier decisions are unchanged, the current ordered action changes. The counterfactual varies omitted endpoint scores within their permitted independent intervals and holds all other actual scores fixed, including any already-known endpoints. This is the prior semantic witness argument, not an assumption of a fixed candidate array throughout an adaptive search. For progressive precision use the earlier next-record witness (prefix prerequisites, certified nested intervals, finite final exact level). When a future refinement is acquired, predecessors must also be made available. In a shared query batch the per-query witnesses are still necessary for the common retained certificate, with independent per-query intervals (no additional physical cross-query correlation exploited in the denominator).

The new cost is a fixed normalized monotone submodular function F of acquired item sets, F(∅)=0, finite and nonnegative. Of particular practical interest each item i has a fixed finite set A_i of **all required actions** (AND), every action has nonnegative known price c_a, and

    F(S)=Σ_{a∈∪_{i∈S} A_i} c_a.                             (1)

Action examples: activate a segment, read its fixed page, decompress a shared block, decode a vector, compute the exact score for a specified query. Shared prerequisites are paid once and retained; item acquisition may reuse them. Fixed disjoint pages are a special case. Arbitrary overlapping required action sets are allowed; alternative OR replica choices are NOT included. Initially purchased actions can be removed from all sets at zero additional cost. A progressive logical item can require all earlier level actions as part of A_i. Any item whose prerequisites are already all activated is known without additional action price.

For exact single-query ordered-ID requests one can still compute the full offline certificate obligations by the winner path/final-winner star of necessary comparisons. For each actual ordered comparison, test certificate before reading and after reading each endpoint alone or both. It gives no obligation, a mandatory endpoint (or both), or a pair requiring at least one endpoint, exactly as T7805. Union across semantic requests. Under independent intervals and the fixed transcript semantics this describes the exact feasible item certificates. Their price is now F(S), not a sum of individual item tariffs. Progressive versions need only (H); no new pair-graph static characterization is asserted for arbitrary levels.

Oracle execution may buy helpful non-current items known to the scheduler; if only exposed candidate items are accessible, restrict the ground set to those currently exposed. The certificate may include any information accessible under the stipulated model; no dependence on unrevealed API side effects is assumed.

## 2. Tight-polymatroid online scheduler with exact 2× guarantee

Maintain purchased/known item set P, and a nonnegative cumulative load b_i on every logical item. For every subset A impose the invariant

    b(A)=Σ_{i∈A} b_i ≤ F(A).                                 (2)

Initially b=0, P=∅, and P is tight: b(P)=F(P).

Upon a witness W⊂E\P of size one or two, find

    δ = min_{A : A∩W ≠ ∅} [F(A)−b(A)]/|A∩W|.               (3)

The ground set of presently known logical items is finite and F finite, so the minimum exists, δ≥0. Increase b_i by δ for each i∈W and record witness charge α_W=δ (a repeated witness can have separate charge occurrences). Definition (3) preserves every inequality (2); at least one minimizing set A is now tight and includes an item of W.

Purchase all not-yet-known items of one such A, paying only the new fixed actions in the coverage model, and put P←P∪A. Previously tight P remains tight because W∩P=∅. For any two tight sets P,A, submodularity and the modularity of b give

    F(P)+F(A)=b(P)+b(A)=b(P∪A)+b(P∩A)
                ≤F(P∪A)+F(P∩A)≤F(P)+F(A).

All inequalities are equalities, in particular P∪A is tight. If some other item becomes free due to acquired prerequisite actions, its inclusion changes no F cost. Then (2) and the tightness of P imply its current b_i=0, so adding all such items retains tightness. In a prefix-record layout this closes the purchased set under predecessors. A physical acquisition of a score already available by actions should not pay again.

Now at least one witness item is acquired; recompute intervals and the semantic action. A zero δ still acquires new information, so no infinite zero-charge loop on finite ground. Since every action is certified before it is emitted, the entire original reference state, successor candidate selection, ordered output and stop/admission/eviction semantics remain exact in the prior information model. This is not a claim that the actual original graph itself is globally optimal nearest-neighbor search.

For any true offline certificate S of the entire actual transcript, (H) and (2) give

    Σ_W α_W ≤ Σ_{i∈S} b_i ≤ F(S).

The actual total paid cost is F(P) in the fixed union model, and by tightness

    F(P)=b(P)=Σ_W α_W |P∩W| ≤ 2 Σ_W α_W ≤ 2 OPT.

The equality b(P)=F(P) also yields an explicit dual lower-bound witness for each run. The factor depends precisely on the maximum number of needed options in each semantic witness, not on page fan-out, tree depth, shared action multiplicity, batch size, or number of prior candidate comparisons. The deterministic factor two is tight already for modular unit costs and the earlier two-overlapping-score-interval adverse read (two distinct items; choose actual scores making only the other first read sufficient). No lower factor is claimed for randomized policies.

Future queries or newly exposed logical items may enlarge the ground set, provided the fixed global prerequisite pricing is consistent with its restrictions. Initialize every new item's b to zero. Prior feasibility (2) extends to any new subset A because b(A)=b(A∩old)≤F(A∩old)≤F(A) by monotonicity. The already acquired P cost and tightness stay fixed. Thus no future queries or unexposed records need be known in advance. Per-query compute items may be introduced online while raw-record or page actions remain shared, without conflating raw bytes and exact dot-product work.

This general submodular competitive principle is a specialization/application of the prior online submodular-cost covering theorem, not a novelty claim about the general width-two ratio.

## 3. Fixed arbitrary AND prerequisite graph: three exact min-cut calls

For cost (1), the minimizing δ in (3) can be found without enumerating 2^n item subsets. For each nonempty J⊆W (at most three options), minimize F(A)−b(A) subject to A∩W=J; divide the optimum by |J| and take the minimum.

Use a directed source-sink network with item nodes i and action nodes a. Source→item i has capacity b_i; item i→action a has capacity INF if a∈A_i; action a→sink has capacity c_a. Add INF source→i for forced included items J, and INF i→sink for forced excluded items W\J. Choose INF greater than the sum of all finite capacities. The prescribed constraints are feasible with a finite cut; hence a minimum cut respects all these hard implications. For a source-side item set A, the minimum choice of source-side action nodes is exactly its required union (zero-priced surplus actions can be ignored). The finite cut value is

    b(E\A)+F(A)=b(E)+F(A)−b(A).

Thus one exact min-cut per J gives its minimizing A and its slack. Use exact rational arithmetic if the costs are rational and report an exact minimum. This is a prospective implementable arithmetic procedure, not a claim of low overhead for arbitrarily large overlap graphs. Pairwise disjoint groups, shared resources, cache setup, and item-specific decode costs are all special cases. For arbitrary normalized monotone submodular F, (3) can instead use submodular minimization with included/excluded witness items fixed (or the direct finite definition); this general theorem does not require a cheap oracle for an arbitrary cost.

## 4. Fixed laminar activation forest: path-local exact overflow implementation

A particularly natural structure is a forest of fixed prerequisite actions. Each logical item is a leaf, requires every ancestor on its root-to-leaf path including its leaf action, and node v has cost c_v≥0. Previously purchased ancestor-closed actions are free. Maintain the unpaid forest (children of a purchased internal node become separate unpaid roots). Keep b loads only on still-unknown logical leaves.

Because purchased P is tight, full polymatroid feasibility is equivalent to residual feasibility on unknown leaves: for A⊂E\P require b(A)≤F(P∪A)−F(P). Necessity uses (2) on P∪A. Conversely for any full set B, add b(B∩P)≤F(B∩P) to this residual inequality on B\P and use submodularity

    F(B∩P)+F(B∪P)−F(P) ≤ F(B).

Thus we can reason purely about the unpaid forest with paid ancestors removed. Its costs equal the incremental union cost. Any already free extra leaf is harmless and can be acquired at zero.

For unpaid subtree rooted at v define its overflow E_v as the maximum over arbitrary chosen subsets A of its leaves of b(A) minus their union cost within this subtree, including the empty subset. Then exactly

    E_v = max(0,b_v−c_v)                             at a leaf,
    E_v = max(0,Σ_{w child v} E_w−c_v)              at an internal node. (4)

For a nonempty leaf choice in an internal node, its own cost c_v is paid; each child contributes at most E_w. If the sum is positive enough, choose all positive child maximizers to attain the expression; if none is positive, the empty choice proves the outer max zero. Thus (4) follows by induction, including zero prices. Residual feasibility holds precisely when all unpaid root overflows equal zero (because disjoint unpaid roots add their excess maxima).

Suppose a witness consists of one or two unknown leaves. Raise their b variables together by δ≥0. Only their unpaid ancestor paths (including the leaves) change the overflow functions E_v(δ). Each E_v(δ) is a continuous convex piecewise-linear function with nondecreasing integer slope among 0,1,2. A leaf has the form (b_i+δ−c_i)_+ for a witness leaf; the other leaves are constant. Inductively sums of child functions preserve the integer slope bound (subtrees have disjoint sets of the at most two modified leaves), and taking max with zero preserves convex nondecreasing piecewise linearity. Consequently every such function has at most two positive slope-change locations on δ≥0. A constant number of exact arithmetic operations merges the affected child functions and clips the sum at zero; precompute and maintain the current sum of unchanged child overflows per node. Work only along the one/two unpaid ancestor paths.

The largest δ preserving all zero root overflows is the minimum over touched roots of their last-zero point. At least one touched root eventually has positive overflow (the witness leaf's load tends to infinity with finite path cost). This δ equals (3): by (4) and the residual equivalence it is precisely the furthest joint load increase consistent with all item-subset constraints. At a root reaching its last-zero endpoint, its untruncated expression in (4) is exactly zero and its right derivative is positive. This includes the δ=0 case with zero-cost/tight prerequisites.

Construct an explicit nonempty tight subset of unknown leaves under any such root by including the root action and recursively including every child subtree with positive E_w at this δ, and any zero-overflow child whose right derivative is positive. For a leaf selected by this recursion include that logical item. Every selected internal node either has strictly positive overflow (hence at least one positive child unless there is a zero-cost leaf case) or has zero overflow with positive right derivative, so its untruncated expression is zero and at least one child has positive right derivative. Its selected children realize its exact maximum excess, by induction on subtree height. At the chosen root the excess is exactly zero, and positive right derivative ensures at least one witness leaf is selected. Any positive child that is not on the witness paths is evaluated from its maintained constant overflow. Thus the selected leaves form the desired residual tight subset A, with their actual prerequisite union exactly the selected nodes. Any unselected child of a purchased node has zero E (all positive children were included), so the new unpaid roots remain feasible. This proof handles roots or children initially tight with no positive overflow until a descendant reaches its zero-cost/tight threshold: select the right-derivative branch to obtain a nonempty witness-containing choice rather than the empty maximum.

Activate the chosen ancestor-closed node collection, add its leaves to P, and remove those paid nodes from the unpaid forest; retain their dual loads frozen (they will never be unresolved endpoints again). The residual tightness proof or §2 union proof gives the same global cost accounting and 2× ratio. After raising δ, evaluate and update the maintained overflow numbers along the touched paths. Unselected subtrees retain their exact internal overflows when an ancestor is removed; other branches do not change. Scanning the child list of a newly purchased node is charged once over that node's lifetime. Ignoring score evaluations/metadata discovery and the price/bit cost of an exact arithmetic operation, the total forest bookkeeping can be bounded by O(number of forest nodes + Σ witness union-of-unpaid-path lengths) over the run. This assumes fixed prerequisite parent relations, no evictions and persistent data, and no hidden reparenting or repricing. It is a static arithmetic/cost theorem, not a hardware latency guarantee.

## 5. Why alternative OR replica pages are fundamentally different

If logical item i can be revealed by **any one** of several page actions, minimizing action cost for a chosen item collection need not be submodular. For example with two unit pages containing {a,b} and {b,c}, the minimum reveal costs of sets {a,b},{b,c} are each one, of their union two and intersection one. This violates the submodular inequality. The preceding AND union proof must not be used for such a cost.

There is an explicit unbounded competitive obstruction even with one-item necessary witnesses and fixed unit page prices. Have m physical pages. For every nonempty subset S of pages, introduce one logical label ℓ_S present in exactly those pages, and reading any one page in S reveals the exact information for ℓ_S. Within the independent-score model each request can be a true two-label ordered-top-one ID action: ℓ_S has uncertified score interval [0,2], the other label has known score 1, tie IDs fixed; exact ℓ_S scores may all be 2 in the actual reference. No certificate can determine that action without revealing ℓ_S, because either side of 1 remains possible if it has not been revealed. This is a sequence of supplied two-label semantic requests (or fixed known entry-specific candidate sets), not a claim of a particular production ANN graph's path.

For a deterministic online algorithm, request the label corresponding to the unread pages; after it pays one or several pages, repeat with the remaining unread set, until all m pages have been paid. Each requested label requires a new action, so cost m. Choose a page bought in the final step: it was unread at every earlier request and belongs to every requested subset, so the offline certificate buys only that one page and costs 1. Extra speculative page buys do not help.

There is also an oblivious randomized-input lower bound, not relying on an adaptive transcript adversary. Uniformly choose a random permutation of the m pages and request the labels for its successive decreasing remaining sets of sizes m,m−1,...,1. The final remaining page certifies all requests, hence OPT=1. At the stage with s active pages, any correct online algorithm must have at least one bought active page after satisfying the request. Conditionally on its history and any algorithm coins, the next deleted page is uniform among these s; the probability it is bought is at least 1/s. Charge each deletion of a bought page to that distinct purchase. Summing over all s, including the final one, gives expected online cost at least H_m=Σ_{s=1}^m 1/s. This proves no universal constant ratio for general OR overlaps, even in expectation against an oblivious sequence (average over permutation forces some sequence-level lower expected cost). This does not exclude special replica layouts with other guarantees. The construction uses 2^m−1 labels, and the explicit scaling should not be confused with lower bounds for homogeneous disjoint pages.

## 6. Controls and practical scope

The companion independent exact verifier exercises dynamic ordered-ID semantic requests, arbitrary shared AND page/decode action unions, enumeration of the actual offline semantic certificate subsets, all witness hit checks, min-cut versus brute slack-minimum checks, progressive prefix records, and laminar path-local overflow versus brute residual minimizers. It separately tests the OR replica countermodel. These are exact arithmetic controls, not production latency/recall measurements. Physical coalescing discounts, variable block boundaries, alternative replicas, eviction/re-read, correlated score constraints, non-retained computations, and adaptive repricing need separate modeling. In a real ANN evaluation keep raw-byte/physical-request/score-evaluation counts distinct, and state whether the comparison benchmark is ID-only or score-output. No user system has been modified.
