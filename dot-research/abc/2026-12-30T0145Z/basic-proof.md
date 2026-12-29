# General signed eight-pair K17, m=10: reduce all physical support graphs to three types

## Result

Assume a normalized actual arbitrary-signed plane B5 clique of 17 olds on eight paid pairs, with m=10 suppressed degree-two old words. The support graph S lies in one of just three possible graph types after the complete necessary support/matching/sign-bank relaxation below. The three reported types are only relaxed survivors, not physically realized networks. This packet is one of the finite components in further eliminating m=10; it does not alone close that case.

## Complete generator and changes from the prior eight-pair K18 sieve

The standalone script is the same exact finite support/mate/pair-disjointness branch framework as b5-t8-lowmatching-sieve, with the following expressly justified changes:

* n=17 and m=10 (we do not enumerate other m).
* S maximum degree four, because a literal incompatibility K5 is impossible in K17 by the natural planar forcing-region edge-count theorem b5-t8-k17-no-F-K5. A vertex's S neighbors are pairwise incompatible. Thus generate all connected simple graphs of degree at most four with at most ten needed edges (the shared generator safely also allows eleven-edge components; they cannot appear in the m=10 bank). Rooted unordered trees with at most four children, tested for the true degree bound, enumerate every possible spanning tree up to isomorphism. Add edges retaining degree and hereditary necessary conditions, exactly as in the preceding sieve. All candidates have at most twelve generated vertices per component, with at most sixteen actual used poles in a total bank.
* Besides the earlier forbidden C3,C5,K2,3,theta and overlapping square/side-bundle conditions, exclude the actual S C7, proved by b5-s-negative-implication-distance (and independently b5-no-seven-cycle-two-disk). The S-distance<=3 matching restriction and opposite-side square matching restrictions are unchanged. Every graph-generation restriction is hereditary under edge deletion: a cycle or other forbidden subgraph cannot appear by deleting, and an exterior square component may only shrink/split.
* The maximum matching number remains at most six, because an S matching with at least seven edges gives n<=2t=16 by the existing arbitrary-signed matching-VC argument.
* A residual assignment outside the ten S word traces is needed for each of the seven remaining old words. Thus r=17−10 replaces the previous 18−m. The coarse packing bound and exact mate enumeration are unchanged, using ceil(r/2^free) for the represented-coordinate residual count. Every actual assignment's negative S-used poles outside the S words form a 2-packing.
* The literal-clique test now excludes F K5, not the stronger special K18 no-K4 theorem. For each branch candidate W, any five pairwise incompatible represented sign masks would persist as incompatible in the true sub-bank and violate the K17 no-K5 theorem.
* The per-sign conditioning balance lower bound is three (rather than four): condition on the opposite feasible sign, eliminate at least one paid pair, and at most 14 old traces survive by exact c(7). The conservative candidate upper is the number of S words with any possible witness of the relevant sign plus the number of residual states with that sign, multiplying by 2^free as required. If less than three, rejection is safe.

All pairwise-disjointness branches, bitmask states, canonical partial-mate keys, dominance pruning, and explicit limits are exactly as proved in the predecessor sieve. The complete branch bank is necessary, not sufficient, for actual physical planarity or realization of remaining high words. Both signs individually feasible on represented coordinates is a normalized necessity. Actual extra unsigned relations may be dropped in the relaxation.

## Exact output

This run generates 1,607 connected graph types and 1,028 initial total m=10 support banks; 101 are excluded by the safe coarse packing bound and 927 undergo complete mate and sign-clause search. Exactly 924 of those are excluded, three survive, and none are inconclusive. The branch totals are 894,706 partial mate nodes, 2,176 complete mate placements, and 108 signed clause nodes. The V8 run took 94.561 seconds. The three survivor records include explicit adjacency, a candidate internal mate placement, a represented-state relaxation and residual subset, but they are not full geometric constructions and do not list all surviving mate placements.

The three actual S graph shapes (with the exact labels emitted by the script) are:

1. Eight vertices, edges 01,12,23,34,45,56,67,03,16,47. Two disjoint squares on 0,1,2,3 and 4,5,6,7, with two connecting support edges.
2. Ten vertices, edges 01,12,23,34,03 and 56,67,78,89,58. Two separate square-plus-tail components (each five vertices).
3. Ten vertices, edges 01,23,34,45,56,67,78,89,25,69. One isolated edge and one connected two-square component on eight vertices.

For later use, the long-face profile theorem b5-t8-k17-m10-profile-reduction implies an actual remaining m=10 K17 must in particular have a hidden-only face of length five or six with precisely two distinct M sides, each flanked in the cyclic walk by S sides (matching darts cannot be adjacent as adjacent distinct M edges). Thus it needs two internal physical matching pairs whose endpoints are all S-used. The first survivor's short-distance and square-side matching restrictions permit **no** internal mate at all: within either square and among nearby vertices distance<=3 forbids pairing; across the squares, the attachment component is on the side opposite the matching darts of the attaching parity, excluding all remaining distant pairs (the standalone necessary profile replay can recompute this rather than relying on the text). The second survivor permits internal mates only across its two separate components, and the third only between its isolated edge and the eight-vertex component, by the same restrictions. These are useful next filters, not substituted for a full sign/face check.

The standalone replay generates all 1,028 initial banks from scratch and emits all three survivor records with its exact counts. All limits are explicit; this run had zero inconclusive. This packet depends on the normalized genuine S-support structure and the K17 no-F-K5 proof, not on an assumed complete abstract sign-band characterization.
