# Ordered quadrilateral boundaries with virtual corners: thirteen-site guarantee, literal eleven-site counterexample, and two remaining twelve-site distributions

## Definition and result

Let A_0,...,A_3 be four distinct (possibly noncoplanar) points, and take the four straight segments A_i A_{i+1} cyclically. They are geometric corners, **not necessarily data labels**. The physical stock consists of points on this union; each labeled corner occurs at most once, and every other site can be assigned to one of the edge interiors that contains it. Order each edge's sites along the segment. The four segments may form a skew chain; no parallelism, equal spacing, or genericity is required. Additional incidences of assigned sites on another edge only make our necessary interval tests weaker, never invalid.

**Theorem.** Any thirteen distinct sites supported on such a quadrilateral boundary have a safe five for ordinary balls (and for affine scores minus any one fixed convex height). For eleven sites this is false if corners may be virtual: the explicit rational, noncoplanar stock below has no safe five. The universal threshold in this broader class is consequently either twelve or thirteen. For twelve sites the finite proof excludes all but TWO dihedral distributions: all corners absent, edge-interior counts (2,4,2,4) or (3,3,3,3). These two are **not resolved**: both complete interval/crossing constraint systems admit abstract covers, and no actual no-safe-five witness at size twelve is given here. This is a new local geometric exclusion result, not a claim about free H(16,3). The earlier sharp result with the four corners themselves labeled has threshold eleven and is consistent with this more general theorem.

## Geometry retained in the finite model

Label the ordered sites around the chain. Let c_i in {0,1} indicate whether corner i is a physical label, and m_i>=0 be its following edge's number of strict interior sites. Each physical edge list contains the first/last corner if present and all assigned interior labels in order. For any ordinary ball score, the selected labels along that edge must be consecutive, since the score restricted to a line is concave. This remains true for affine-minus-one-fixed-convex-height scores. Hence any triple violating consecutiveness on some edge cannot be a strict trace.

The exact crossing incompatibility from the labeled-corner packet still holds when the common corner O is virtual. Choose near/far sites A,B on one incident edge and C,D on the other, all distinct from O. The segments [A,D] and [B,C] meet in their relative interiors, with the explicit convex-weight formula from the sharp eleven-corner theorem; that formula uses their ordered locations relative to O and does not require O to be selected or physically present. Two strict traces selecting opposite pairs and excluding the other pair cannot coexist: the common weighted height comparison would be strictly reversed. For each orientation and every pair of candidates, we check the exclusion of the opposite pair explicitly. The third selected label may be shared by the triples, provided it is not part of the other's excluded pair.

For a fixed distribution, let T be all interval-valid triples (not presumed real). Build a conflict edge between two if one of the ordered convex crossings supplies this strict incompatibility. Let F be all five-subsets. A no-safe-five physical stock would induce an independent subset of T covering every F set (one of its triple subsets must be true). Every constraint in this graph is necessary regardless of metric/height; a compatible abstract cover is not sufficient for geometry.

## Eleven-site catalogue (virtual corners arbitrary)

Up to cyclic relabeling and reversal, the count/presence sequences (c_i,m_i) with sum(c_i+m_i)=11 split into exactly 487 classes. The dihedral reflection reverses corner order and sends each following edge count to the corresponding preceding edge count; the independent checker implements this by all eight explicit permutations of the corner cycle. Counts by number of present corners 0,1,2,3,4 are 56,146,180,85,20.

There are 452 direct finite certificates: either one five-subset has no interval-valid triple, or two five-subsets have all opposite choices conflicting, so both cannot be covered. For the other 35 patterns, `virtual_cycle.py` branches on an uncovered five-subset having the smallest number of still-available candidate triples. A necessary cover must choose at least one of these candidates; selecting a candidate covers every five-subset containing it and bans its conflicting triples. A branch with an uncovered set and no available candidates fails. If all five-subsets are covered, the selected compatible cover is retained only as an abstract witness. Branches may overlap without affecting correctness. Exactly 27 of these 35 additional patterns have no compatible cover, and eight admit one. No recursion limit was reached for the eleven-site cases. In total 479 of 487 classes are rigorously ruled out as no-safe-five physical stocks. The eight remaining abstract patterns are:

| present corners c_0,c_1,c_2,c_3 | interior counts m_0,m_1,m_2,m_3 |
|---|---|
|0,0,0,0|1,4,2,4|
|0,0,0,0|2,3,2,4|
|0,0,0,0|2,3,3,3|
|0,0,0,1|2,3,2,3|
|0,0,1,1|2,3,1,3|
|0,1,0,0|1,3,2,4|
|0,1,0,0|2,2,3,3|
|0,1,1,0|2,2,2,3|

`independent.py` does not trust any negative solver verdict. It independently reconstructs all 487 distributions and ordered edge lists (using explicit corner permutations), verifies the 452 direct certificates (4750 interval-triple checks, 128 individual crossing conflicts), reconstructs the full conflict graph for each nontrivial pattern, and independently verifies all eight abstract cover witnesses. For the 27 no-cover cases it uses a different recursive checker: propagate every singleton available candidate in an uncovered five-set; then branch on the remaining smallest viable set, memoizing fully excluded (banned,covered) states. This is complete for the same elementary reason: some candidate must be chosen in every cover, and forced choices are valid. This independent checker explores 114320 nodes and memoizes 49052 excluded states across those 27 cases. It verifies exact graph sizes and reports all 487 classes accounted for. These are small fixed finite geometry conflict systems, not any general complexity-class claim.

## Twelve and thirteen sites by deletion

If a smaller stock has a safe five, inserting extra labels cannot destroy it: any strict triple trace in the enlarged stock would still be the identical strict triple trace in the smaller restriction. In particular removing a corner label changes only c_i from one to zero; removing an interior label changes only the corresponding m_i by one. The four geometric corners and their segment orders may remain as virtual points. Thus any larger distribution that has a one-label deletion to an excluded smaller distribution is itself excluded as a no-safe-five stock.

The 630 dihedral count/presence classes at size twelve each have at least one such deletion to an excluded eleven-site pattern, **except** two: (all corners absent, interior counts 2,4,2,4) and (all corners absent, interior counts 3,3,3,3). The checker enumerates all 630 classes and records the actual deletion witness for each of the 628 excluded classes. For the two residual types, `abstract12.json` provides compatible interval-valid covers of all 792 five-subsets, having 80 and 73 abstract triples respectively. They were found by a finite optimization routine but are independently verified by direct elementary membership/edge checks in `independent.py`; no solver statement is used as evidence for physical realizability. No actual twelve-site boundary stock with no safe five is delivered. We retain precisely these two as unclosed distribution classes.

At size thirteen there are 790 dihedral count/presence classes. Each has a one-label deletion to one of the 628 excluded twelve-site classes. The independent checker records one deletion witness per class, giving the claimed universal thirteen-site local omission theorem. Larger stocks containing thirteen such boundary labels inherit it by restriction. This proof does not require the chosen deletion to preserve a physical corner label; virtual corners were tracked throughout.

## True eleven-site counterexample with all four corners virtual

The exact rational virtual corners, in cyclic order, are

    A0=(0,0,0),
    A1=(-151/25000, 90253/100000, 0),
    A2=(6/5, 0, 0),
    A3=(9821/100000, 0, 65197/100000).

They are affinely independent (noncoplanar). None is a physical data label. On successive straight edges A_i A_{i+1}, place the sites with interpolation parameter lists

    [53969/100000],
    [11613/50000, 23879/100000, 16097/25000, 5893/6250],
    [2191/50000, 96297/100000],
    [14133/100000, 14419/100000, 13601/20000, 8139/10000].

The labels are in cyclic edge/parameter order, all strictly internal, all distinct. `counterexample11.json` contains these exact vertices/parameters and all eleven actual physical coordinates. `verify_counter.py` recomputes those coordinates, checks order and distinctness, verifies the complete exact ordinary-ball three-trace catalogue by both compatible score-ray coverage and an independent Gordan signed-circuit oracle, and constructs explicit rational true ordinary balls for all 66 accepted three-traces. It directly checks all 726 actual squared distances, plus 5820 raw score-ray evaluations, with 630 independent support-minimal signed circuits. Every one of the 462 five-subsets has at least one of the 66 actual strict traces, which is recorded in the output. Thus the true stock has zero safe fives. This is the physical lower endpoint for the broader threshold: the eleven-site local theorem with all four corner labels cannot be extended to unlabeled virtual corners. It does not characterize all eight unresolved abstract eleven-distributions.

## Reproduction

In the packet directory, with the unchanged standard-library helpers `core.py`, `circuits.py`:

    python virtual_cycle.py 11 > catalogue11.json
    python independent.py > independent.json
    python verify_counter.py > counterexample11.replay.json

The supplied `abstract12.json` covers are literal boolean-mask certificates, no optimization solver is required. All large exact outputs are reproducible and hash-pinned in the manifest. Counts/genus of corner lines, virtual endpoint cardinality, and actual physical stock membership are distinct notions throughout. The free H(16,3) remains unresolved.
