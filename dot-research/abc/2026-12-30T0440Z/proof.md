# C5 — small D-lex controls and an exact nontrivial Möbius-chart improvement at 13 points

This supplements the D-lex lift-class exclusion (n≥15 ordinary and n≥16 signed safe-five). It records actual integer controls in smaller sizes and a genuine pole change that removes the sole ordinary safe five of a 13-point stock. It does not claim a sharp minimum size threshold for either class, nor affect unrestricted H(16,3).

## 1. Literal smaller D-lex lift examples

As in the preceding theorem, for a prescribed permutation of (t,t²) in convex position, t=1,..,n, and high/low signs, use integer heights h_i=s_i(2^32)^(i+1). Every recursion satisfies the D-lex strict plane/outside-sphere hypotheses; this is independently checked exactly. Complete exact affine sphere and signed-cap lift circuit catalogues give:

| n | ordinary true pair traces | ordinary true triples | ordinary safe fives | signed cap triples | signed safe fives |
|--:|--:|--:|--:|--:|--:|
|10|45|64|0|70|0|
|11|55|81|0|88|0|
|12|66|100|0|108|0|
|13|78|121|1|130|0|
|14|91|144|10|154|4|
|15|105|169|32|180|18|

All vertices, GP, all Delaunay pairs, and both true triple catalogues are checked exactly. The six literal permutations and signs are in input.json. For n10..12 this supplies actual no-safe-five D-lex stocks; for n13 it supplies an actual D-lex stock whose entire signed-cap union has no safe five although the original chart has one. The n14 and n15 entries are successful finite search candidates, not lower bounds.

Discovery used the exact combinatorial fan/ear recursion for ordinary Delaunay triples: each new sign selects the corresponding old prefix envelope's edges, adds that new vertex to form triangles, resets its own envelope to the fan, and appends an ear to the opposite envelope. This recursion was checked against the full actual exact sphere catalogues on the prior six controls; its discovery hole counts agree with the independent exact physical counts on these smaller six. A bounded permutation/sign search found these particular controls after 1,7,28,70000,70000,70000 evaluations respectively. The earlier temporary discovery runtime was reset; definitive literal signatures and independent exact geometric reproduction remain. No finite search claim is used to infer a universal minimum.

## 2. A selected physical inversion makes the 13-stock no-safe-five

Take the n=13 input. Its unique original ordinary safe-five mask is 5650, using zero-based masks. Its 130 signed-cap triples have no safe five.

Write a rational inversion pole p=z/q, with
    z=(1568,16376,178303199754370156020849549591386528397899216191488),
    q=151.
All transformed points are distinct and finite. In this chart exactly 122 ordinary triple traces occur, and all 78 pairs occur. The safe-five family is empty. There are 9 new ordinary true triples gained and 8 lost relative to the original chart, with gained masks 4610 and 4624 both contained in the original unique safe five. Most importantly no new safe five appears; this is a full exact catalogue check, not merely the success of adding one triple.

This pole was discovered by a finite exact search of 4243 rational locations, prioritizing the four-contact spheres whose exterior triple could cover the original hole. At any candidate pole, a sphere through four old labels is inverted to another sphere provided the pole is not on it. The side not containing the pole is the preimage of the bounded interior in the inverted chart; if the pole is outside the old sphere take the old inside label set, otherwise take the old outside set. As usual any subset of its four contacts can be chosen by local ball-parameter perturbation in GP. Thus all exact triple masks at a pole off the walls can be evaluated by rational sphere-power signs, adding each such side plus suitable contact subsets. Conversely any inverted exact bounded-ball nonempty triple has a four-contact sphere in GP, so this is its complete catalogue. The search uses 520 relevant old spheres (those with inside or outside side cardinality at most three), with 20 exterior candidate sphere families touching original hole triples, and intentionally treats encountered zero power as ineligible for the finite exact search. The recorded best pole has no degeneracy as established by independent transformed-coordinate reconstruction.

For independence, directly invert each original integer point P_i:
    d_i=q P_i−z,    y_i=d_i/||d_i||².
The factor q omitted from the exact inversion is a uniform positive similarity, preserving ball traces. Clear all denominators by their positive least common multiple (6278 bits), obtaining literal integers Y_i. Recompute every four-point sphere and the entire exact ordinary triple catalogue of Y_i, without taking any sphere side inventories from pole search. The verification gives 715 old transformed tetrahedron orientation and 6435 off-contact power computations, all nonzero, 78 pairs, 122 triples, zero safe fives. This independently proves the exact physical chart improvement. Only the small pole and original stock signatures need to be stored; replay reconstructs all large integers from them.

This is a contrast to the four previously verified 16-point near-extremal physical stocks, whose entire signed-cap unions retain every ordinary safe five, so no Möbius chart can improve them. The 13-point result does not challenge their whole-chart exclusions or the D-lex n≥15 ordinary subclass theorem; a Möbius image need not itself be a D-lex lift of a convex planar polygon.

## 3. Replay

Run node replay.js input.json to construct the six actual integer D-lifts, check all exact physical/line recursion conditions, and independently invert the specified 13-point stock with BigInt rational clearing. Full original controls and pole search results are provided; the enormous inverted point coordinates are deliberately reconstructed from exact inputs rather than rounded. All six physical original stocks and the transformed 13-stock are general position.

