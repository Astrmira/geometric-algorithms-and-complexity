# H52 Q36 E32: no eight-set spans nineteen missing pairs

Assume the [same setting and bounds](../c5-h52-q36-e32-low/README.md).
Let A maximize the edge count t of H over the eight-sets and B be
its complement. Each site in B adds at most 21−t edges into A,
and B spans s ≤ t edges. Thus 52 ≤ 2t + 8(21−t), giving t ≤ 19.
If t=19, every exterior contact count is at most two and
s ≥ 52−19−16 = 17. Minimum degree inside A is at least four by
the seven-site ceiling 15; inside B it is at least three by the
full degree floor five. The previous nine- and eleven-site bounds
and the seven-site bound apply on both sides without any assumptions
about where the densest twelve-set or thirteen-set occurs.

## Exact elimination

* r8.cpp generates both halves by the ordered-block procedure in the
  [eleven-site proof](../c5-h52-q36-e32-min3/README.md), with N=8,
  degree sum 2E8 and the weaker minimum degree two. At 17,18,19
  edges there are respectively 39,9,2 rows.
* r19.cpp pairs each 19-core with each possible opposite core.
  Write d_i for the contact counts. They lie in [0,2], sum to 33−s,
  and give full degrees at least five on B and a total of at least
  eleven incident edges on every pair there. Check A plus every
  subset of B against the ceilings 19,21,25,28,32,36,41,47,52 on
  sizes 8 through 16. Require d to be lexicographically greatest
  under all automorphisms of B. This leaves 52 cases.
* Assign one contact mask per site of B. Precheck ok, force and
  bad_five for each single and each pair of rows together with A;
  store pair compatibility as bit sets. Choose a lexicographically
  greatest sequence of mask integers under independent automorphisms
  of A and degree-vector-preserving automorphisms of B. A prefix is
  discarded only when a larger image is already determined before
  any unassigned entry is queried. Starting with three rows check
  the same induced guards and upper bounds on all new subsets of
  size at least twelve. Also check the monotone ok guard on the
  scaffold with all B edges present, as in the previous proof.
  It is harmless that some smaller induced ceilings and final core
  degree conditions are not tested; this is an overgeneration.
* The same [isomorphism, forced closure and linking tests](../c5-h53-mid32/README.md)
  leave just one survivor, recorded in REPS.txt. Use the original
  [cell test](../c5-h56-four-packing-star/README.md) followed by
  [ordinary star compatibility](../c5-h55-linking-cap/README.md),
  changing only the asserted number of present pair edges to 68.
  Among 306 eligible cells, some required target has **no** candidate
  cell even before any branching. Hence this survivor too is impossible.

Run sh replay.sh with sibling packets present, GNU C++17 and Python
3.10+. COUNTS.txt gives the nonempty degree strata, the case and leaf
counts followed by visits at depths 0..8, then 8038 labels, 7852
isomorphism classes, three closure and one linking survivor (followed
by two legacy counters); the final row is index, cells and search nodes.
This proves at most 18 on eight sites in this stratum only, not that
18 is achievable or that H52 has been eliminated.
