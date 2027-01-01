# C6 — complete actual minimum-facet-star graph connectivity at 11 labels

Extend the companion N=7–10 finite theorem to N=11, with the identical definition of graph vertices as all genuinely realizable labeled uniform neighborly four-polytope chirotopes, modulo one orientation sign. Edges are exactly projective Hamming distance N−4 = 7, i.e. common tetrahedral facet stars. This is not a continuous path theorem for prescribed coordinate realizations.

## Primary completeness

Miyata–Padrol, “Enumerating Neighborly Polytopes and Oriented Matroids”, arXiv:1408.0688, Table 1 and §4.1.1, enumerate 13,937 abstract uniform rank-five neighborly types on 11 labels; two are nonrealizable by BFP certificates. Firsching, “Realizability and inscribability for simplicial polytopes via nonlinear optimization”, arXiv:1508.02531, Theorem 21(iii), establishes that the remaining 13,935 real types are ALL inscribable. The author provides rational sphere coordinates at https://firsching.ch/polys/inscribe/ and https://github.com/mo271/polytope-data. The original file is inscribe/neighborly/neighborly11_4inscribed.txt, Git blob SHA1 e908cc96dcf1d3a8fa24459959fbbff3522c3a59, under Apache License 2.0 (upstream LICENSE blob d645695673349e3947e8e5ae42332d0ac3164cd7). The checker validates the original unmodified file by its exact blob SHA. The public coordinate file need not be redistributed here.

The distinction between 13,937 abstract and 13,935 actual is essential: no nonrealizable bank is inserted or counted in the geometric graph.

## Full exact census

The prior companion proof gives the exact star-order criterion, neighborliness of a valid flip, complete facet-invariant-bucket isomorphism backtracking, direct full chirotope sign check of each target against rational coordinates, and the permutation-transport group argument. We apply the same algorithm without omitted types or approximate arithmetic. N11 uses a compact signed integer array for the sign matrix; numerical coordinates and determinants remain BigInts.

* 13,935 distinct actual unit-sphere neighborly types, each checked by all affine GP signs and all actual edges.
* 13,631 invariant buckets; maximum bucket 4, exact distinct-source pair checks 318.
* 89,752 directed valid facet-star choices; 91,886 exact target isomorphism attempts.
* ZERO unmatched valid stars, ZERO unlabeled self-loop choices.
* Exactly one unlabeled component containing all 13,935 types.
* Degree/valid directed choice histogram: 2:1, 3:63, 4:741, 5:2476, 6:4214, 7:3683, 8:1918, 9:650, 10:137, 11:39, 12:10, 13:3.

Thus every abstract-valid one-star target of every realizable type at N11 is itself real; neither of the two nonrealizable abstract types occurs as such a target. The actual graph is exhaustively found, not merely a spanning subgraph.

The root representative id 0 has trivial verified automorphism group. A BFS tree covers all 13,935 representatives. The distinct nonidentity loop transports number 236; the FIRST TWO already generate S_11. Their permutations and actual generating-edge provenance are preserved in control.json. Exact successive stabilizer orbit lengths 11,10,...,1 multiply to 39,916,800, the full symmetric group order. The companion proof shows why arbitrary labelings of every type are then reachable: use the group to reach the required starting root labeling, and follow its specific tree path.

## Replay and scope

Use node check.js neighborly11_4inscribed.txt; parsed JSON must equal control.json. Every source type, every valid directed star, every target sign matrix and every selected loop transport is recomputed. This is a complete geometric endpoint-realizability proof for N11. It does not establish all-N connectivity, individual point-continuous realizability for each fixed prescribed coordinate stock, or unrestricted C6 facet independence. Source completeness is a primary classification dependency, not a new enumeration proof.
