# Every circular order of four- and five-group pair path: exact price classification

In the actual fixed single-disk rim signed model without direct old-old comparisons, let P_r[K2] denote r two-element old groups along a path, each group an edge and each neighboring group pair completely joined. Each old word is individually feasible. The two old roots of a group need not be consecutive in a feasible rim order. The earlier independent all-order strip theorem established all feasible circular group words by starting with 0011 and successively inserting the next consecutive root pair immediately before, between, or after the previous group's two consecutive entries (the latest group is always consecutive). Up to cyclic rotation, reversal of the rim, and reversal of the path group names, this gives exactly four order classes for r=4 and ten for r=5. The new prices are:

| r | canonical group word | minimum actual paid pairs |
|---|---|---:|
| 4 | 00112233 | 6 |
| 4 | 00112332 | 6 |
| 4 | 00113322 | 6 |
| 4 | 00123321 | 6 |
| 5 | 0011223344 | 8 |
| 5 | 0011223443 | 8 |
| 5 | 0011224433 | 8 |
| 5 | 0011233442 | 7 |
| 5 | 0011234432 | 7 |
| 5 | 0011244332 | 7 |
| 5 | 0011334422 | 8 |
| 5 | 0011344322 | 8 |
| 5 | 0012234431 | 8 |
| 5 | 0012344321 | 8 |

These are actual minimum prices, not just force-pattern or generic-chord counts. In particular path price genuinely depends on its feasible rim order. This is distinct from the all-size analytic result for the natural contiguous path and for cycles of length at least five.

## 1. Exact lower relaxation from three proved physical necessary conditions

Use the earlier forced-sign interval, two-coordinate nonshattering, and alternating crossing-support lemmas. For a paid coordinate let A,B be its two opposite force sets of old roots. A coordinate with either set empty cannot witness any old conflict and is irrelevant to this relaxation. For every active coordinate:

- A,B are disjoint nonempty subsets of old roots, and every cross pair is a demand edge, since forcing opposite signs makes old words incompatible.
- For every v in A, B is a consecutive interval in the linear clockwise list of all demand neighbors of v, cut at v. The analogous assertion holds for every v in B with A. This is the actual force-sign interval lemma.
- For any two active coordinates (A,B) and (C,D), at least one of A∩C, A∩D, B∩C, B∩D is empty, by two-coordinate nonshattering.
- Every demand edge is covered by at least one rectangle A×B (unordered cross pairs), by the exact signed implication/old-word bridge. For every two demand edges with alternating distinct rim endpoints, at least one such rectangle covers both, by crossing-support necessity.

Each actual inventory therefore gives a collection of such distinct rectangle types covering every demand edge and every required crossing pair, with pairwise nonshattering. Duplicates may be removed for this relaxation because they cover exactly the same objects and add no new compatibility restrictions. Their removal decreases cost; we do not assert the actual physical graph can be reduced by removing them. Each rectangle has unit cost. This proof does not require the additional stronger active-clique rank or SCC-run weight constraints; both may be omitted, as done in the final replay.

## 2. Complete finite enumeration of the lower

For each canonical group word, enumerate all unordered pairs (A,B) of nonempty subsets of the at most ten rim positions; encode subsets by bitmasks and require disjointness. Test the cross-demand condition and interval condition explicitly at every selected root. The crossing condition is enforced as coverage of a universe of objects consisting of all demand edges plus all unordered alternating pairs of such edges. For each rectangle record the exact bitmask of objects it covers; for a pair of crossing edges this bit is set only when both edges are covered by the same rectangle. Precompute compatibility of every two rectangle types by the four-intersection nonshattering test.

A recursive exhaustive set-cover search with a fixed integer cost cap enumerates all compatible covers. Select any currently uncovered universe object (the implementation selects one with fewest remaining covering types). At least one type from its remaining candidate list must be selected by any completion. Partition possible completions by the earliest selected type in that list: for each candidate choose it, remove it and preceding list candidates, also remove all types violating nonshattering with it, and recurse with one less cost and updated coverage. This partition covers every possible completion; no geometric heuristics or incomplete search budget are used. If a candidate list is empty, no completion exists. If the budget is zero before all objects are covered, no completion exists. These are the only failure conditions (apart from the same exact compatibility/cost predicates).

Run successively at increasing cap, starting from the elementary lower bound 3 supplied by any K4 and the circular clique theorem. For every listed word the search completely excludes all budgets below the recorded first success. Starting at 3 is merely a convenience; the earlier K4 lower is exact and all these graphs contain K4. The replay also covers the two r=3 classes as independent checks (both return four). All rectangle masks are retained, not just inclusion-maximal ones, since interval and no-shatter constraints need not survive arbitrary enlargement. The lower replay outputs the full deterministic node totals and explicit first relaxed covers for each class. This establishes each displayed number as a genuine lower bound, independent of how an upper realization is found.

## 3. Independent actual upper witness validation

For each of the fourteen r=4,5 classes, an explicit physical stock is embedded in the independent witness checker as its old group word, t, list E of actual matching/comparator/old-contact edges, and inner facial walks F. The checker does not invoke the rectangle enumeration or a planarity guess. It appends the distinguished six/eight/ten-position rim polygon to the physical graph, together with its reverse outer face. It verifies a simple connected graph, every directed edge incidence exactly once in the face rotations, exactly one cyclic neighbor rotation at every vertex, and Euler characteristic 2. This is a verifiable orientable cellular sphere embedding, with the distinguished old-only rim face on the exterior; hence it is a genuine disk embedding of the physical edges. All hidden vertices lie off the exterior face, matching edges are present explicitly, and there are no direct old-old comparator edges. The embedding can be transported to the specified boundary positions by a disk homeomorphism.

The checker separately enumerates every one of the 2^t sign rows of the actual comparator bank, forms all old traces from actual incident contact edges, and confirms every old trace nonempty and every demanded/non-demanded pair exact. It reconstructs all row requirements and clauses from E, rather than trusting the search-era claimed forced-sign matrix. Thus each upper stock is a true realization at the exact lower number. The positive witness replay is independent of both the lower proof and the heuristic used to discover the stocks. The full search-era candidate generator is not needed for validation.

The outer-order class generation follows the earlier already-proved insertion theorem; relabeling the two roots inside a group does not change the old conflict graph and is immaterial to price. This is finite all-orders closure for r=4 and r=5, not a general formula for longer nested paths.
