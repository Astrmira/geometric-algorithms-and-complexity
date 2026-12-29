# C5 — actual fourteen-safe-five 16-stock, shallow-event walk and exact two-site catalogue update

**Result and scope.** A new actual general-position stock of 16 integer-coordinate points has exactly 14 safe five-sets, 87 exact ball pairs and 209 exact ball triples, and four hull vertices. It improves the previous 16-hole rational control, not the universal H(16,3) bound. Both stocks still have safe fives; the unrestricted question remains H(16,3)∈{11,12}.

The new coordinates were found using the shallow-mutation geometry rather than indiscriminate coordinate perturbations. A subsequent finite exact joint-two-site candidate test finds no further improvement. That is a verified finite negative result, not exclusion of all two-site movements or of any continuous neighborhood.

## 1. A physical shallow-event-targeted walk

For each site temporarily delete that label, holding the other 15 fixed. Compute the shallow four-site sphere family (at most one strict interior old label) and shallow three-site plane family (at least one old strict side of size at most one). These are exactly the possible isolated insertion surfaces changing three-point ball traces, by the already proved shallow insertion arrangement/mutation theorem.

For each sphere of radius r and center c, current moving point z, consider the orthogonal radial projection c + r(z−c)/||z−c|| followed by a step of small relative size across that sphere. For a plane, analogously project along its affine normal then cross. A sphere candidate is prioritized by how many current safe fives would be eliminated if the previously forbidden directed circuit side at that event (together with unchanged old interior labels) became a true triple. The entire altered physical catalogue is re-evaluated for each candidate. The intended event may not be isolated along the entire motion to the projected point; no assertion that only one trace changes along such a motion is made. Candidate generation and ranking are numerical discovery only.

Starting from the verified 16-hole stock with 88 pairs/208 triples, a 15-round run evaluating 13441 candidate states generated a 14-hole candidate. Integerization at common scale 10^10 and independent exact tetra-sphere center catalogue confirm 14 safe fives, 87 exact pairs, 209 triples, hull labels [2,6,10,15]; 1820 tetra orientation and 21840 off-contact power checks, all nonzero. The 14 safe mask list is
    5665,7201,37633,39169,33306,35346,8732,8404,8788,24660,24772,11360,27712,58112.
Labels are 0..15 and mask m means Σ_{i in W}2^i. Exact coordinates and full catalogue are in input/results. A follow-up 35-round 36961-call event walk, and a separate 1377-call target-ball radial repair run, did not produce a numerical result below 14. These latter searches are finite discovery provenance only.

## 2. General exact pair-motion correction identity

For any affine and sphere GP stock P of n points in R³, the missing strict triple T criterion is a directed five-contact affine circuit. For each five-label circuit Q define b_Q(P,T)=1 when its heavier squared-moment affine side lies wholly inside T and its other side is disjoint, otherwise zero. Let B_T(P)=Σ_Q b_Q(P,T). Then T is exact iff B_T(P)=0.

Write P_i for moving only site i to a specified new coordinate, P_j analogously and P_ij for applying both changes simultaneously. The following identity is exact, provided the four physical stocks are all GP:
    B_T(P_ij)=B_T(P_i)+B_T(P_j)−B_T(P)
              + Σ_{Q contains both i and j}
                [b_Q(P_ij,T)−b_Q(P_i,T)−b_Q(P_j,T)+b_Q(P,T)].
For a circuit avoiding both sites all four contributions agree. For circuits touching exactly one moved site, its two occurrences on one side are equal and the other occurrences are equal. Hence only circuits containing both labels need correction. This proves the formula directly, without an assumption that the two motions' geometric effects are independent.

In affine dimension d with all (d+1)-tuples independent, the same reasoning works on (d+2)-point affine circuits. In 3D a single-site physical change requires at most choose(n−1,4) circuit recalculations; two-site combination after precomputing each single change requires exactly choose(n−2,3) common circuit recalculations, instead of choose(n,5). When changing a directed heavier side of size two, update blockers for triples made by appending any point outside Q; for size three update the one triple. Larger sides affect no triples, and a heavier singleton is impossible by strict convexity of squared norm. Counting the true triple and safe five masks afterward is a separate step; the displayed circuit counts are not a claim that the entire routine takes only that many scalar operations.

## 3. Verified two-motion finite stock bank

Fix the new 14-hole 16-stock. For each of its 16 labels retain 8 alternate integer-rounded coordinates from the shallow-event projection search, giving 128 specified single moves. For every two distinct labels and both candidate choices there are 120×64=7680 simultaneous stocks. These are actual coordinates (not abstract sign patterns). The attached exact algorithm:
* Reconstructs all 4368 old directed affine circuit signs.
* Recomputes all 174720 single-move circuit signs (128×1365).
* Applies the pair correction formula, recomputing all 2795520 pair-overlap circuits (7680×364) in exact BigInt arithmetic.
* Checks every candidate's GP (no zero affine orientation or lifted moment); none of the 128 singles or 7680 joint stocks is invalid.
* Computes all triple and safe-five mask counts by exact blockers. Every one of the 7680 joint stocks has at least 14 safe fives. Exactly 49 have 14; none of them improves the original's 209 true triples.

At a deterministic stride of 79 valid pairs, an independent exact four-point-sphere power catalogue was rebuilt from scratch for 97 actual two-move stocks, giving 176540 tetra-affine orientations and 2118480 off-contact powers, zero degeneracies and exact agreement for safe-five/triple counts. The original14 and previous16-hole coordinate catalogue controls are likewise exact. All finite-bank coordinates and the histogram are included; the exact result does not depend on a numerical claim about the search or nearest-event coverage.

Run node exact-joint-replay.js input.json for verification. The code uses literal BigInt coordinates and no floating arithmetic. event-walk-discovery.js and joint-beam-discovery.js contain optional discovery provenance (they use normalized double coordinates and may vary in last-bit behavior across engines). The finite candidate test does not optimize over arbitrary points or all pair movements along the shallow arrangement. H(16,3) remains open.
