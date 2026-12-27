# Fixed N=40320 frozen rank-two weighted basis: actual single-pin and predeclared greedy coordinate flag controls

## Stock and immutable inputs

This is a follow-on to b4-fixed-N40320-post-lattice-weighted-basis-coordinate-paid-rank2-legal-trim-20261227-proof.md. It uses exactly that fixed actual affine basis (115 independent normals), original raw N=40320 cubic incidence stock, and the same source-free NAV post-lattice giant chart. Original raw SHA-256 is 245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e, chart mapping SHA-256 6df0298459654b98593094cddc8931561bdf34696095eedf288952b0f665b408. Small/fixed independent selected lists contain 5760+3456 actual materials. No hidden source labels, no further basis optimization, no retuned stock. Initial unpinned result W=13440,D=3734.

All physical giant rows are 12672, live rank2=9216 and taut rank1=3456. The 115 basis coordinates are indexed from zero. Actual union-of-literal-coordinate support histogram of the 4536 initially paid rows is size3:2880, size4:1080,size5:432,size6:144. Initial support-deficit sum is 6912. Initially kept live rows have support2, taut rows support1.

The first structural-only scan of all 115 single pins considered literal readout support, independent of pin signs. Best exact rescue was 936 for j=1 and j=2, fixed smallest-index tie j=1. This was predeclared before two-sign solve. This criterion differs from greedy deficit (below), so the separate greedy prefix begins j=2. Previously coordinate-supported rows stay coordinate-supported after fixing any basis bit; touching those rows need not incur payment.

## Exactly checked branch method

Fix the selected basis coordinates to the sign mask, first listed coordinate is bit0. For each actual giant row, substitute those bits and compute union of remaining homogeneous readout supports. If >2, pay the physical row once. Otherwise evaluate its at most four actual local states, add a clause blocking each state whose count is not one. An empty blocking clause is a constant conflict; a unit is exact. The affine chart remains odd on all rows. Solve the retained 2SAT by deterministic Kosaraju in actual row/table order: nodes 0,...,2d-1, depth-first adjacency order, reverse finish order, bit1 iff SCC(2i+1)>SCC(2i). Restore pinned values. Verify every retained physical row directly.

For each feasible sign word, combine with independently verified nongiant word. The initial word is odd, count1 or count3 only, and may overweight. Use the original deterministic legal trim: among selected giant material IDs choose largest number of current count3 incident rows, tie smallest physical ID, remove until W=N/3. Every original row is recounted; q3=0 for all returned legal words in these controls. This trim is not assumed to preserve every previously good row. No structural paid count is reported as the final legal defect.

## Single pin j1

Both signs feasible, physical retained=9072, paid=3600 (rescue936), nontriv retained5040.
- Sign0 retained 5184 binary/unit clauses, giant W4896, combined W14112, count3=1008, trim672 (score bins 0..3:262,66,90,254). Final W=13440, histogram [804,38712,804,0], parity D=integer Q=1608.
- Sign1 retained 5040 clauses, giant W5088, combined W14304, count3=1296, trim864 (score bins 336,82,124,322). Final W=13440, histogram [1012,38296,1012,0], D=Q=2024.
The fixed first-stage improvement is D3734→1608 for best actual sign. Both actual signs were frozen.

## Structural deficit greedy prefix, fixed before outcome

Greedy maximizes exact next decrease in \Phi(P)=\sum_r (|S_r\P|-2)_+, tie smallest coordinate index. Independent of all 2SAT signs. Total eight pins predeclared and all signs enumerated only at h=2,4,8. No next coordinate is selected by branch outcome.

| h | index j | decrease \Phi | rescued physical rows | remaining \Phi | remaining paid |
|--:|--:|--:|--:|--:|--:|
|1|2|2160|936|4752|3600|
|2|1|1584|1008|3168|2592|
|3|0|1440|864|1728|1728|
|4|3|216|216|1512|1512|
|5|4|216|216|1296|1296|
|6|5|216|216|1080|1080|
|7|7|216|216|864|864|
|8|8|216|216|648|648|

h2: all four signs feasible, physical retained10080. In mask index order 0,1,2,3 the final legal defects are1210,2194,1924,2370. Best mask0 (both pinned zero) retained5688 clauses, giant W4704, initial W13920, physical count histogram [0,39600,0,720]; removed480 (score bins191,39,69,181). Final legal W13440, histogram [605,39110,605,0], D=Q=1210. Whole sorted JSON selected IDs SHA-256 d47e6ed807709daf71f929456e3489ef4b4cdf6d5accf7a7f7429bb9886958dc, exact removal-order SHA-256 8cf6abe2968ab27a97b4d53b64a3646d1de3564c9f808a616d30c8520ace9878.

h4: physical retained11160, paid1512. All16 signs infeasible, 4 constant conflict, 12 genuinely contradictory SCC. h8: retained12024, paid648. All256 signs infeasible, 196 constant conflict,60 SCC. The SCC variables in every nonconstant contradictory case number at most3. These failures refer exactly to the strengthened retained-row language. They prove no original NO or fixed-gap bound and are not hidden away. Additional paid row restoration would be a separate predeclared test, not part of this control.

## Reproducibility and independent verification

The combined standalone replay reads the immutable original and chart manifests, frozen original basis, and independently verified fixed/small lists; then repeats both j1 signs, all four h2 signs, all16 h4 signs, and all256 h8 signs. It checks exact saved branch feasibility/contradiction class, clause counts, and actual word and trim hashes for every feasible branch. A separate implementation of simple physical trim replay reproduced all sign hashes and all 276 prefix branch metrics exactly (4+16+256); no stock retune.

Files:
- b4-fixed-N40320-post-lattice-frozen-weighted-basis-115-coordinate-singlepin-support-rescue-scan-20261227.json
- b4-fixed-N40320-frozen-basis-j1-two-sign-coordinate-pin-20261227-result.json
- b4-fixed-N40320-frozen-basis-j1-sign{0,1}-20261227-{giant-selected.json,trim-removed.json,final-legal-manifest.json,final-legal-part1.json,final-legal-part2.json,final-legal-part3.json}
- b4-fixed-N40320-frozen-basis-greedy-coordinate-prefix-h2-h4-h8-20261227-result.json
- b4-fixed-N40320-frozen-basis-greedy-coordinate-prefix-h2-h4-h8-20261227-h2-best-{giant-selected.json,trim-removed.json,final-legal-manifest.json,final-legal-part1.json,final-legal-part2.json,final-legal-part3.json}
- b4-fixed-N40320-frozen-basis-j1-and-greedy-coordinate-prefix-h2-h4-h8-20261227-replay.js

Root independently verified all original40320 physical row counts and legal weights for both j1 sign words and the h2 best word, including every480 h2 trim decision and exact removal hashes. The h2 manifest was corrected to use SHA on actual ASCII bytes (an initial string-to-byte tool invocation mistake); the physical data parts never changed. Exact notes readback + independently computed hashes agree. This is local finite diagnostic evidence of finding substantially better legal words, not a uniform promise-gap solution. Best D/N≈3.001%; no claim it is below an arbitrary given gap.