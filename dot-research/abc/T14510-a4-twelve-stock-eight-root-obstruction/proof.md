# A4 — an actual twelve-gon whose minimal integer fan obstruction requires eight roots

We exhibit a new literal rational strictly convex generic **12-stock** with full continuous shaving feasible but integer shaving impossible. Its minimum cardinality of an infeasible selected-root line-null integer fan matching is **eight**. Every subset of at most seven original roots has an actual physical eight-point matching. Among the 495 eight-root subsets exactly seven are infeasible; their zero-based root indices are listed below.

This reduces the size of our previously exhibited fractional/integer-gap example from 13 to 12, but we do NOT claim that 12 is the smallest possible polygon size. It also **refutes** the earlier independent Seven-Root Helly conjecture ("if every subfamily of at most seven roots has an integer matching, then the full root set does") as a universal statement. The separate conjecture of universal feasibility for at most six roots is unaffected. These are genuine ordinary planar point constructions, not abstract combinatorial incidences.

## 1. Physical stock and exact continuous certificate

The supplied certificate.json contains the literal integer coordinates of twelve ordered vertices. They are strictly convex, as checked by every ordered triple determinant, and all alternating chord crossings are simple. The full actual arrangement is built by exact homogeneous integer line intersections, sorting each chord's crossings, walking actual embedding faces and retaining strict K₂ cells. It has exactly 442 eligible open cells, with 442 distinct full fan signatures. Every cell representative is the exact rational average of the vertices of that convex cell and is strictly off all original chord lines. The order of representatives in verify.py is deterministic (actual directed-face traversal followed by ear-core filtering).

The certificate provides 41 positive rational weights in the form (eligible-cell index, mass). This is a compact exact representation of physical rational points: the native verifier regenerates the actual rational centroids, not an abstract table, from the supplied coordinates and deterministic order. Their weights sum to 8. It verifies all 108 maximal cap equalities (4428 exact point/cap membership checks), all 220 original vertex triangle equalities (9020 exact point/triangle checks), all line-null conditions and strict K₂ membership. This proves genuine continuous A4 feasibility on the literal stock; for an absolutely continuous version choose tiny disks around the strict centers. The weight certificate was discovered using linear optimization, then rationalized and independently verified with integer/Fraction arithmetic; the native replay itself uses no numerical LP solver.

## 2. Complete exact cover for integral fan marginals

A selected root asks for unit mass in each of its m−4=8 central fan triangles, precisely as in A4-two-fan-integer-matching. For any root subset R there are 8|R| required labels. Each physical eligible cell has one label for each selected root. Restrict the literal 442 full signatures; merge identical restricted signatures, retaining one physical representative.

There is an integral physical matching if and only if this set of rows has an exact cover of the required labels. Each physical line-null matching point belongs to one eligible cell. No row can be selected twice, because that would put two units in a unit-load triangle of every selected root. Conversely any exact cover gives eight distinct actual cell representatives, one per selected row. This holds for every nonempty selected family and does not rely on a conjectured signature realizability. A full A4 integer shaving would in particular give such a full-root matching.

Verify.py uses an independent exhaustive arbitrary-precision bitmask recursion: given the mask of still uncovered labels, select an uncovered label with the fewest compatible rows, try every compatible row covering it and contained in the remaining mask, recursively delete that row's labels, and memoize the remaining mask. The empty mask is success and a label without any compatible row fails. This exhausts all exact covers; every positive witness is independently checked to have exactly eight rows and cover every selected root's eight different labels exactly once.

The full-root exact search on this stock has 442 distinct rows and fails after 742 memoized states. Exhaustive subset results through eight roots are:

|roots|subsets|sum memoized states|distinct-row sum|max states|integer impossible|
|---:|---:|---:|---:|---:|---:|
|1|12|108|96|9|0|
|2|66|594|2544|9|0|
|3|220|1996|18784|12|0|
|4|495|4779|70320|38|0|
|5|792|8750|160728|115|0|
|6|924|15064|243180|187|0|
|7|792|28334|252456|1125|0|
|8|495|66950|181389|1335|7|

Exactly these seven sets fail at size 8:

    (0,1,2,3,4,5,6,11)
    (0,1,2,3,4,5,9,11)
    (0,1,2,4,8,9,10,11)
    (0,1,2,7,8,9,10,11)
    (0,1,3,4,5,8,9,11)
    (0,1,4,5,8,9,10,11)
    (0,1,5,7,8,9,10,11)

The full positive fractional certificate satisfies all roots and hence each of these individual negative integral systems. Thus every at-most-seven-root family is integrally feasible but the whole family is not, with the first integral obstructions at eight.

## 3. Consequences and scope

The earlier independently stated Seven-Root Helly conjecture is false. This is not a refutation of a known published external conjecture; it is a falsification of our own bold structural conjecture. The earlier exact all-size minimum-seven family also remains valid as a different set of stocks. There may be polygons whose integral obstructions require still more roots, or whose minimum size is smaller; neither is ruled out by these constructions.

For full integer A4 with possible chord ties, the earlier generic smoothing lemma can be applied to all maximal cap upper bounds together with zero singleton ears, giving a line-null integer solution if one existed (the full original problem). Thus this generic stock is indeed full integer-infeasible even in the tied formulation. The selected-root minimum cardinality statement is stated for the explicit line-null physical fan-marginal problem; partial root variants with different boundary conventions are not implied unless the partial smoothing premise applies.

The stock was discovered in a search of several geometric banks (near-parabolic and irregular/near-regular angular stocks) and independently checked via the full physical graph and the exact certificate above. Negative search results on sampled smaller sizes are not universal classification and do not enter the proof. The full native replay of this literal stock and its exact root subset classification is self-contained.
