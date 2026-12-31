# A1: output-sensitive continuous event construction in near-linear theoretical time

## 1. Result

The separately frozen continuous event-scale weighted ANN graph has O_d(n α^{−d}) final shared candidate interval records, aspect-free O(log n) strict approximate-greedy hops, and direct constant-size candidate probes per step for fixed d,λ. Its simple construction was O_d,λ(n³) real arithmetic by scanning every active net to find each event and all pairs to find interval records.

Here we construct EXACTLY the same weight-biased event hierarchy and candidate intervals in
    O_{d,λ}(n (log(n+2))^{d+1})
deterministic worst-case real-arithmetic/comparison time, using temporary O_{d,λ}(n (log(n+2))^d) storage, and retaining the same O_d(n α^{−d}) final representation. We use an established deterministic exact dynamic closest-pair primitive and an elementary coordinate-compressed active orthogonal range structure. The new idea is a geometric OUTPUT-SENSITIVE event schedule: only process nontrivial conflict components, whose total processed vertices are O_d(n) across all events, and create a pair's interval precisely when its first endpoint drops. No aspect-level enumeration or complete-pair enumeration is necessary. The independent replay checks this reduction and primitive call counts with brute true closest-pair computations and a working canonical range-list implementation; it does not purport to implement the published dynamic closest-pair data structure or benchmark the asymptotic time. This is static graph preprocessing, not an incremental-update theorem for the final ANN index.

## 2. Pre-event geometry: bounded-degree conflict components

Use the notation and rules of the continuous event theorem. At the start of an event the active net N_i is strictly separated by more than t_i. Its true minimum distance is δ_i>t_i, and the next event radius is
    T = max(2t_i,δ_i).
Define the conflict graph on the **FULL pre-event active stock** N_i by undirected edges exactly when ||x−y||≤T, with self excluded. This graph records all pairs that cannot jointly survive the event separation requirement (>T). The minimum active-pair distance δ_i is strictly greater than T/2: if T=δ_i then δ_i=T>T/2; if T=2t_i then δ_i>t_i=T/2. Thus the entire pre-event stock is strictly T/2-separated. A ball of radius T about an active vertex can contain at most 5^d active labels (disjoint balls of radius T/4 fit in radius 5T/4). Therefore its conflict maximum degree Δ_*≤5^d−1, uniformly for every event and aspect. The conflict graph is nonempty at each event because δ_i≤T.

The original event rule sorts all active labels by nonincreasing PRE-EVENT weights, with one fixed label-order tie convention, and greedily retains a vertex when no earlier retained conflict neighbor exists; any rejected vertex assigns its parent to the first earlier retained conflict neighbor in that fixed ordering. This is a maximal independent set of the conflict graph. The operation is EXACTLY separable across its connected components: no choice in another component can affect which earlier retained neighbors a vertex has. In a singleton component the vertex is retained with unchanged weight. Thus it suffices to discover and process only NONTRIVIAL conflict components, apply the same weight/label ordering locally, and leave the isolated active vertices entirely unprocessed.

If a nontrivial component C has s labels and greedy retains K⊆C while dropping D=C\K, every retained vertex has some neighbor (because C is nontrivial connected), and every such neighbor must be dropped (K is independent). Each dropped vertex has at most Δ_* neighbors. Consequently
    |K|≤Δ_* |D|,    s≤(Δ_*+1)|D|≤5^d |D|.            (1)
At least one vertex drops in every processed component. Across all events each original label drops at most once and there are exactly n−1 drops before the root singleton, so the TOTAL number of processed (event,vertex) occurrences is ≤5^d(n−1), not ∑_i |N_i|, which can be Θ(n²). The total number of processed components and events is at most n−1. The constant is geometric in fixed dimension, and this charging is independent of the chosen weights and tie labels.

## 3. Two indices and exact output-sensitive event extraction

Maintain two logically separate indices:
* C, a fully dynamic exact closest-pair structure whose labels are the not-yet-processed part of the current event;
* R, an active orthogonal range-reporting structure whose labels remain the **FULL N_i for this entire event**, even as components are temporarily extracted from C.

We use the established deterministic fixed-dimensional L2 closest-pair data structure of S. N. Bespamyatnikh, *An Optimal Algorithm for Closest-Pair Maintenance*, Discrete Comput. Geom. 19(2), 175–195 (1998), [DOI and primary paper](https://doi.org/10.1007/PL00009340), [paper mirror](https://users.ime.usp.br/~cris/aulas/14_2_331/projetos/bespamyatnikh.pdf). Its introduction explicitly states linear storage, deterministic O(log m) **worst-case** insertion/deletion time, and operation in the algebraic computation-tree model, for fixed dimension and fixed L_t metric; we use t=2. It maintains an actual closest pair, with any tie among them legitimate. Initialization by n insertions costs O_d(n log n); empty/singleton active sets can be handled by a trivial sentinel. Our reduction does not reconstruct this sophisticated primitive from scratch. The independent replay replaces it by brute exact comparisons solely to check the event schedule and number of dynamic primitive calls.

At each event:

1. Query C's actual closest pair to get δ_i and T=max(2t_i,δ_i), while C and R hold the same original N_i. Freeze the PRE-EVENT weights for all local priorities.
2. While C has an actual closest pair of distance ≤T, seed its conflict component at one endpoint. Discover the WHOLE connected component by BFS: for each discovered label x, query R for the closed axis-aligned cube centered at x of coordinate half-width T, and filter every returned actual label by exact Euclidean squared distance ≤T², excluding x itself. This yields exactly x's conflict neighbors in the full pre-event N_i. The cube is contained in a ball of radius √d T; since the pre-event net is >T/2-separated, the full cube output is O_d(1) by packing, even before filtering. Visit each discovered label once.
3. Remove ALL labels of this nontrivial component temporarily from C. Apply the original weight/label greedy maximal independent set rule to its recovered conflict adjacency, recording every actual drop parent. Retain the selected survivors in a separate list for later reinsertion; postpone all reinsertion until the whole event finishes.
4. Repeat step 2. R is still unchanged. Since a complete conflict component was extracted before processing, **no remaining vertex can have a true conflict edge into any previously extracted component**. Therefore BFS of a new seed never repeats a previously processed component, although R intentionally still exposes its points. If the closest pair of the remaining C has distance >T (or C has <2 labels), there are no conflicts among the remaining vertices; they also have no conflicts to earlier components, so they were precisely the original isolated vertices and must survive with unchanged weights.
5. After all nontrivial components are decided, let D_event be the full set of their dropped labels. Perform the interval record output of §4 using the still-full pre-event R, then delete every D_event label from R. Restore the selected survivors of extracted components into C. The untouched isolated vertices never left C. Both structures now hold exactly the original rule's next active net. Update cluster weights simultaneously from the unchanged old weights and the recorded parent assignments; in implementation only processed/receiving labels need edits because isolated vertices get no assignments. Advance t_i to T.

Each extracted component is complete and disjoint from the others. Local greedy outcomes, including first-selected parent ties, therefore match the global total priority order vertex for vertex. Distinct components have no conflict edges and cannot assign parents into one another. Weight updates don't alter any other component because they occur after selection from the frozen old weights. Consequently this schedule produces exactly the original event scales, drop indices, selected true nets, parents, and cluster weights, not just some alternate maximal nets. It preserves the weighted-chain hop theorem unchanged.

Every processed label causes one temporary C deletion, and each retained processed label causes one reinsertion. By (1), total such updates are O_d(n) over all events; actual drops are n−1. The number of closest-pair retrievals is at most the number of events plus a constant per extracted component (both O(n)), aside from harmless extra state tests. BFS incurs one R query per processed label, again O_d(n), each with O_d(1) output. Sorting the actual components by old weights costs at most O_d(n log(n+1)) in total, since their total sizes are O_d(n). This is not a claim that the conflict graph construction at every individual event has only O(1) work; the total charge is the essential improvement. Large active nets with mostly isolated vertices are explicitly skipped.

## 4. Generate each live candidate interval when its first endpoint drops

Recall M=2A+4. The continuous full-band record for unordered original pair u,v of true distance L is nonempty precisely when its lower scale bound L/M is STRICTLY below the earlier drop radius
    T=min(T_drop(u), T_drop(v)).
The complete interval is
    [L/M,L/(A−4)] ∩ [0,T),
with the specified open upper endpoint if cut at T. If the earlier drop is T, BOTH endpoints belong to the full pre-event stock N_i just before T, and at least one is in that stage's D_event. Therefore:
* after determining all drops of the event, for each u∈D_event report the closed axis-aligned cube of half-width M T around u using the unchanged R index;
* exclude u itself and filter exact length L<M T (equality is empty because s<T);
* if both labels are in D_event, emit the pair only from the earlier fixed label (e.g. smaller ID), otherwise emit it from the unique dropping endpoint;
* emit its two ordered source interval records with earlier drop exactly T. Use squared interval endpoints [L²/M²,L²/(A−4)²] clipped by open T².

Every nonempty record is produced at its unique first-drop event in this procedure. If the other endpoint dropped at an earlier event, it is absent from the current R and any eligible pair was already emitted then. If the other endpoint survives the current event, knowing its ultimate future drop is unnecessary because the earlier drop is already T. Simultaneous drops are deduplicated using the full D_event set, not through incomplete component-processing order. The candidate search is deliberately done **before deleting ANY drop label from R**; otherwise valid records between different components can be missed even though those components are separated at the smaller conflict radius T.

The cube of half-width M T lies in a Euclidean radius √d M T ball, and the full pre-event stock is >T/2-separated. Its output is O_d(A^d) by packing. There are only n−1 dropping source queries, so the total interval-construction work is O_d,λ(n) returned labels plus O(n) indexed range inquiries. No original all-pair scan is needed. The final records still obey the earlier sharper O_d(n α^{-d}) proof; this is a constructive output-sensitive method for exactly those records.

## 5. Elementary deterministic active range-reporting structure

We only need axis-aligned cubes, which can be queried as closed orthogonal boxes and then exactly filtered by a true distance test. The original point universe P is fixed during preprocessing; the range index deletes actual drop labels permanently and never inserts new labels. This permits a simple static rank structure with active lists (we need not invoke a dynamic nearest-neighbor black box).

For every coordinate axis, sort its distinct actual coordinate values and give each point that coordinate's rank. Build a balanced segment tree on the ranks. Each original label belongs to O(log(n+2)) node intervals along its leaf-to-root path in each axis. Form all d-fold products of those paths per label; these are canonical axis-aligned boxes, each represented by a tuple of d node IDs. Insert the label into a linked ACTIVE list for each such tuple, storing per-label pointers to its copies. Store nonempty tuple keys in a deterministic balanced search dictionary keyed by integer tuples. Total label memberships and tuple keys are O_d(n log^d(n+2)), because there are O(log^d n) per label. Building by enumeration and dictionary lookup takes O_d(n log^{d+1}(n+2)); a tuple search compares only a fixed number of IDs and its logarithm is O_d(log(n+2)). Deleting a drop label removes its original O(log^d n) lists using stored direct pointers; there is no need to rebalance/deallocate dictionary keys.

For a closed box query, binary search the two inclusive coordinate rank endpoints on each axis, decompose each rank interval into O(log n) disjoint canonical node intervals, and take their Cartesian products. These O_d(log^d n) product boxes are disjoint and partition the query's rank set. Look up their dictionaries and return every active member of their lists; no inactive record or duplicate label is emitted. This costs O_d(log^{d+1}(n+2)+k) worst arithmetic/index operations for k active outputs. Arbitrary coincident individual coordinates are fine because ranks are for distinct coordinate values and each label has a unique rank on each axis. Inclusive cube boundaries include ties. Distances and radii may be held squared (event/candidate cube membership on a single coordinate can compare signs and exact squared differences instead of calculating a square root). No bit-level or integer-grid floor assumption is used.

This temporary index is not part of the final graph representation; discard it and the closest-pair structure after construction.

## 6. Overall deterministic preprocessing bound

* Initial closest-pair index construction by insertions O_d(n log n), active range-list construction O_d(n log^{d+1}(n+2)).
* O_d(n) actual temporary closest-pair updates and O(n) retrievals, deterministic O_d(n log n) time by the stated primitive.
* O_d(n) conflict BFS range queries (each fixed-d output count) and n−1 drop-candidate range queries (each O_d(A^d) output), plus n−1 permanent range deletions: total O_{d,λ}(n log^{d+1}(n+2)) time.
* Local weight sorting/updates, actual-parent drop records and true interval endpoint calculations O_{d,λ}(n log(n+2)) or less with the above counts. Centered interval tree construction on the retained linear candidate volume takes O_{d,λ}(n log²(n+2)) (sort endpoints at each balanced level), dominated for d≥2.

Thus the complete aspect-free construction in the stated fixed-dimensional arithmetic model uses O_{d,λ}(n log^{d+1}(n+2)) deterministic worst-case time with O_d(n log^d(n+2)) auxiliary range-list space plus the linear fixed-parameter record output and closest-pair index. After discarding the temporary indices, final stored space is the original linear record theorem. All queries, approximate-min allowance and actual nearest-ancestor charging are unchanged, since the graph/index produced is EXACTLY the same. This is a theoretical composition of a published dynamic closest-pair data structure and our proven event/output reduction, not a claim to have engineered that complex dynamic closest-pair structure or to beat real high-dimensional ANN rebuild times. Fixed d and λ constants can be large; no arbitrary-bit model performance guarantee is implied.

A simpler intermediate build without advanced primitives is also possible: pre-sort all original pair distances once, maintain a monotone cursor for the minimum surviving pair, and enumerate each new threshold conflict edge when its distance first falls below the event radius. Because surviving N_i has no old conflict edge of length ≤t_i, every conflict belongs to the newly advanced interval of distances; sorted pairs crossing a threshold are scanned once. One can then generate final records by scanning once the pair list against the drop times. This gives deterministic O_d(n² log n) time but O(n²) temporary pair storage. The main theorem improves this by avoiding all-pair sorting at all.

## 7. Independent exact reduction and canonical range-list controls

The standalone replay implements the above product canonical range-list index on original integer stocks (exact squared coordinate endpoint tests). It compares every returned active box list against an independent direct subset scan and checks no duplicates. The closest-pair primitive in the replay is intentionally a brute exact true distance scan on its current temporary active labels; it is used to verify the **number of primitive calls and component extraction correctness**, not to measure the published dynamic algorithm’s running time.

For eight actual stocks in dimensions 2–5 (regular plane/spatial grids, irregular spread stocks, binary clusters, a very high-aspect 2^640 stock, plus a targeted 64-label line stock with 63 distinct positive events), each output-sensitive component schedule is compared independently against the original global naive continuous event algorithm. Every event radius, surviving actual net label set, true updated cluster weight, drop time and parent identity matches. Every emitted interval record (actual endpoints and open/closed upper flag) is compared with a separate exhaustive original-pair enumeration of true earliest-drop intervals. The replay also checks no conflict connects to a previously processed component, local conflict degree bound, each component's processed-label charge, actual temporary delete/reinsert totals, pre-event full R membership, no duplicate records, and final two-index active membership equality.

Relevant exact counts:
{
  "asserts": 529816,
  "banks": 8,
  "sites": 459,
  "events": 132,
  "naiveActiveNodes": 3739,
  "naivePairComparisons": 75086,
  "cpCalls": 344,
  "cpBruteComparisons": 164721,
  "cpTemporaryDeletes": 805,
  "cpReinserts": 354,
  "components": 212,
  "processedLabels": 805,
  "componentDrops": 451,
  "bfsRangeCalls": 805,
  "bfsCubeOutputs": 4602,
  "actualConflictEdges": 2182,
  "candidateRangeCalls": 451,
  "candidateCubeOutputs": 14181,
  "intervalPairs": 10406,
  "canonicalKeys": 467283,
  "canonicalMemberships": 498951,
  "canonicalDeletes": 484718,
  "canonicalProbes": 520265,
  "rangeExactChecks": 1256,
  "referenceStageMatches": 132,
  "referenceWeights": 3288,
  "referenceRecords": 10406
}

For the targeted 64-label many-event line stock, the naive algorithm revisits 2,079 active-label occurrences over 63 events, while this schedule processes exactly 126 nontrivial-component label occurrences (two per event), with 63 actual drops; the dynamic call schedule is 126 closest retrievals, 126 temporary deletions and 63 reinsertions. The replay still performs brute pair comparisons inside those closest-pair calls, as explicitly reflected in its statistics; these counts therefore are NOT a measured speedup claim. In the 100-label grid and some small banks the parameter-dependent interval output is itself dense (as allowed by the O_d,λ(n) asymptotic constants), another reason not to interpret the finite controls as a practical memory/performance benchmark. The original continuous query proof is untouched.
