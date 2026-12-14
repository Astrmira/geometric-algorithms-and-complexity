# C5 H57: each diamond must have a disjoint partner

Use sixteen sites in Euclidean 3-space, open-ball traces, minimum strong net size 12 for threshold three, and H the complement of the exact two-site trace graph. If H is K4-free and has 57 edges then H contains a diamond, and deleting **any** diamond leaves another. This does not exclude a packing of two or more.

## Reduction to ten attachment searches

If there is an unpartnered diamond, choose it as anchor (mask 62). If there is no diamond choose a densest four-set, necessarily a four-cycle or paw (30 or 39). Indeed a graph with no four-cycle has at most one common neighbor per pair, whereas at 114 incidences even balanced degrees give 14·21+2·28>120 two-edge paths. The twelve exterior sites R are diamond-free in either case. An exterior site has at most two anchor neighbors, since three would imply minimum degree three on five sites by maximality of the anchor; their missing pairs would form a matching, contrary to the common-neighborhood matching rule. Thus E=|E(R)| is at least 28 (diamond), or 29 (cycle/paw), and at most 31 by the [diamond-free twelve-site cap](../c5-h60-equality-structure/README.md). The target deficit from 24 anchor contacts is E−28 or E−29 respectively.

## Exhaustiveness

The [H58 exterior search](../c5-h58-diamondfree/README.md) is modified as follows.

* Every R has a four-cycle: even at E=28 the balanced degree sum gives 4·6+8·10=104 two-edge paths, more than 66 pairs. In a diamond-free graph that cycle is induced. Fix it as the first densest block A. Take B a densest four-set of the remaining eight vertices and C the rest. Enumerate B,C over all nine diamond-free shapes up to isomorphism. Each join has at most eight edges by the same maximality argument, with reverse caps only in a tie. Normalize BC under B,C automorphisms, then AB under the still-free A automorphisms, leaving AC unrestricted. Check that B really is densest in B+C. Diamond freedom implies A is densest on all twelve and every edge has at most one common neighbor, so completion rules on R alone are vacuous. Exact isomorphism, not the bucket signature, justifies discarding duplicate survivors.
* For each unlabeled R, attach one vertex at a time in smallest-domain order. All masks of size zero through two within the remaining deficit are included, so in particular one missing attachment pair plus one singleton is not forgotten at deficit three. In the diamond case additional diamonds are unrestricted. The inherited local predicates cap common neighborhoods at five, requiring induced matchings, at most one induced edge at size five, and none for adjacent endpoints. For every edge, third sites seeing two or more common neighbors are forced completions: at most three, a triple independent and unique, an adjacent pair subject to [reciprocal obligations](../c5-reciprocal-diagonal-completions/README.md). Failures persist under extension since saturation cannot be exceeded. At completion each four-set must touch ≥21 edges using the [twelve-site bound 36](../c5-h12-strength/README.md), not the H58 cutoff 22.

Run `sh replay.sh` (C++17; omit -march=native if unavailable). RESULT.txt records candidate charts, pre-deduplication survivors, then representative counts, recursion visits and final survivors. STREAMS.sha256 pins the regenerated charts. No geometric realization or stronger total-edge threshold is assumed.

All ten searches have zero leaves. In particular the new E=28 case reduces 193,468,491 charts to 3,672 nonisomorphic residuals and 189,089 attachment recursion visits.
