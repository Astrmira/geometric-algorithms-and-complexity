# A fixed true gate stock obstructs all consecutive periodic crops, even flexible event coordinates

**Scope.** This is the recovered original fixed-gate packet (precedes the stronger all-opposite-gate packet). It establishes a scoped obstruction to a particular attempted upper-bound method, not to the Erdős–Szekeres conjecture.

Use the six actual hull vertices in CCW order
(100000000,0), (50000000,86602540), (−50000000,86602540),
(−100000000,0), (−50000000,−86602540), (50000000,−86602540).
The fixed gate pair is v₀,v₃, i.e. the two three-edge boundary arcs from v₀ to v₃ and v₃ to v₀.

The full nine-inner-point actual stock Q9 is

    (3904,229), (−1424,−7763), (−5107,−734),
    (3062,8559), (−7083,3887), (−8079,3679),
    (6352,7773), (−2733,−8778), (4901,−9320).

The checker independently proves 455 nonzero triple determinants, the actual hull is exactly the six indicated vertices, all 36 inner pair lines strictly separate the designated opposite gate vertices and each side contains at least two hull vertices. Every one of 6,435 seven-element subsets has hull size at most six (histogram 3:632, 4:4139, 5:1607, 6:57). Hence χ=6.

For a comparison between canonical scanning and the more flexible model, use Q11 made of
(−8273,3156), (−742,−1104), (−6800,7695), (3630,5468), (−3033,2772), (−8982,1191), (−918,−6586), (−3730,3238), (4486,−4282), (−4080,−3478), (5000,17321).
The same genuine six-vertex hull/χ=6/gate geometry is checked (680 triples, 55 inner pairs, 19,448 seven-subsets). Canonical gate scanning records coordinate pairs at every angular event. For zero-based inner indices 6 and 8, every possible long path containing the respective canonical event vertices has the same unique admissible crop code 010111; this is a two-point Hall violation even when events outside the crop can be discarded. The supplied explicit witness repairs Q11 under the broader model below, so the canonical obstruction alone is not evidence for the stronger one.

## Flexible model

All long paths go from (0,3) to (4,7), with eight unit horizontal or vertical steps, and stay in 1≤Y−X≤5. There are exactly 54 labels. A literal consecutive six-step crop between path vertices k,k+6 (k=0,1,2) must have end=(Y,X+6) at start=(X,Y). Its T-twisted periodic extension, where T(X,Y)=(Y,X+6), has a unique six-bit code read at coordinate sum zero. In the code algorithm translate the crop word of six steps by its starting coordinate sum, and its complement gives the next six steps. The code has even number of horizontal steps. Exactly 26 codes correspond to paths staying in the interior band; the 32 even strings also include six that touch a band boundary. Exact enumeration yields 62 distinct (long-label,code) choices, counting duplicates only once. No other restrictions on padding or crop position are imposed.

Every inner point chooses a long path and one of its crop codes, distinct codes between points. At each actual forward line event x→y, with actual hull edge entry a and exit b, choose vertices of the selected long paths satisfying

    a≤X_x<X_y<b≤Y_y<Y_x<6+a.

For each point, event positions must be coordinatewise nondecreasing in its actual sorted incident forward-event angle order. Crops need not contain those vertices. Thus this model permits arbitrary redistribution of all angle-event coordinates, beyond the canonical scan, as well as arbitrary padding and discarding out-of-crop events.

The finite formula in check.py is exactly equivalent. Each point chooses one of the 62 label/code pairs, using one positive clause and all pairwise choice exclusions. Each pair of points forbids pairs of choices with equal codes. For each incident point/event define threshold variables for both integer coordinates over 0..4 and 3..7, with lower/upper units and monotonic threshold clauses; precisely one coordinate value results for each. For every chosen label, every coordinate pair not a vertex on the label is excluded by one guarded clause. The four hull index inequalities have corresponding direct thresholds; strict comparison X_x<X_y is written for every t as X_x≥t ⇒ X_y≥t+1, similarly Y_y<Y_x. Local monotonicity is encoded threshold by threshold between successive actual incident events. Conversely any satisfying assignment selects exactly a label/code for each and gives its selected integer coordinates meeting every actual geometric event condition. No putative feasibility is omitted.

## Exact proof, deletion witnesses

For Q9 the input formula (rebuilt from integer geometry, not supplied by the solver) has 1,422 variables and 96,282 clauses. CaDiCaL 3.0.0 under Python-SAT 1.9.dev28 generated the original recorded UNSAT trace. Its raw size is 4,397,693 bytes and SHA-256 is 50b71901510676e56dc6192f2fe870acbe4fe6070ac4971ae24e695a8665aab8. Independent watched literal reverse unit propagation verifies every addition and the empty clause: 180,393 records, 56,222 RUP additions, 124,171 deletions, zero RAT additions. The checker reconstructs its exact original bytes by zlib decompression of the base64 stream.

The provided witness.json also supplies nine explicit feasible assignments, one for deletion of each of the Q9 points, using the same fixed designated gate and hull. These each give eight distinct crop codes and all 28 actual ordered pair events. The checker validates every choice and its exact positions, all gate inequalities and local coordinatewise monotonicity. Thus Q9 is deletion-minimal for this fixed-gate model *relative to this stock*, not necessarily globally smallest. It also verifies the 11-point repair described above.

This packet therefore rules out the literal consecutive-crop proof strategy, not the actual bound 26 for every real two-gate K=6 stock. It does not rule out nonconsecutive deletions, genuinely different encodings, changing the gate choice, or other geometric methods. The subsequent all-opposite-gate result strengthens the obstruction to a fixed stock and all three opposite gate pairs, using the same flexible model.

## Reproducibility

Run the self-contained standard-library checker against proof.b64 and witness.json:

    python check.py proof.b64 witness.json

The recovery script reuses the exact model generator and RUP implementation already replayed in the subsequent all-gate packet. The original proof stream/witness bytes are unchanged. The nine-point stock was uniquely recovered from the original 14-point bank by comparing all nine recorded deletion event lists, and the new checker independently reconstructs their geometry, matches all explicit witnesses, and verifies the original raw RUP trace. This new recovery manifest supersedes only the inaccessible temporary-note copy; it does not change the mathematical theorem.

