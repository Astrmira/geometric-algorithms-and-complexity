# C6: a facet-hitting Hamiltonian path in every real neighborly four-polytope with at most eleven vertices

## The finite theorem and the unrestricted conjecture

For every actual neighborly 4-polytope P on N=5,...,11 vertices, there is a Hamiltonian path in its complete edge graph such that EVERY actual tetrahedral facet contains an edge of the path. This stronger finite structural statement implies weak two-colourability and alpha(P)>=ceil(N/2), independently of searching vertex two-colourings.

**Conjecture (all N, not a theorem):** Every actual neighborly 4-polytope admits such a path. This would place the entire exact-neighborly class in a strong constant-transversal-complement regime, even though the monograph constructs arbitrarily large weak chromatic number once the missing-edge maximum degree is allowed to diverge arbitrarily slowly. A counterexample would identify a genuinely different facet architecture in a maximally dense one-skeleton. This is not merely the conjecture that weak two-colouring exists: a facet-edge cover must be concentrated on N-1 consecutive edges of one permutation. If every facet has an edge in a Hamiltonian path, the sum of its N-1 edge valences is at least N(N-3)/2. Thus any family of neighborly four-polytopes with maximum edge valence o(N) would refute this path conjecture even if weak two-colourings persist. Conversely, the path theorem would force linear-scale valence concentration in every such polytope.

The general C6 power-saving question for non-neighborly as well as neighborly polytopes is not settled here. A candidate that a fixed facet's four coordinate orders already hit every other facet by consecutive pairs was disproved earlier at N=11; the path must be optimized globally.

## Exact finite verification

Use published exhaustive classification and real rational coordinate files as in the adjacent weak-colouring packet: Moritz Firsching, arXiv:1508.02531v2, Theorem 21 and Tables 1–2, https://arxiv.org/pdf/1508.02531 . There are exactly 1,1,1,3,23,431,13,935 real neighborly combinatorial types for N=5..11. For N=5..7 provide the moment-curve representative; for N=8..11 use the author's pinned rational inscribed files at https://github.com/mo271/polytope-data under inscribe/neighborly/: 
- neighborly8_4inscribed.txt, Git blob c070b77d60422feb085008756c1a780e945932f9
- neighborly9_4inscribed.txt, Git blob be0a680cb1535d534515dcaeb10564420fff2075
- neighborly10_4inscribed.txt, Git blob edd23e79293c9fede2fa52a2e6d144c7900769bb
- neighborly11_4inscribed.txt, Git blob e908cc96dcf1d3a8fa24459959fbbff3522c3a59

The 13,935 N11 rows exclude the two unrealizable rank-five OM indices 13749 and 13767. All supplied rational stocks have exact unit sphere coordinates, nonzero five-point homogeneous determinants, complete true edge graph, and exactly N(N-3)/2 strict tetrahedral facets.

For a complete graph, a set of edges that is a disjoint union of paths (a linear forest) and meets every tetrahedral facet can always be extended to a Hamiltonian path: order its components, choose an orientation for each path, and add one edge between each consecutive pair of endpoints. Singleton components are allowed. The discovery search therefore needs only find a facet-hitting linear forest. It branches on an uncovered facet with the fewest admissible pairs; a pair is admissible precisely when both endpoint degrees are at most one and its ends are in different components of the partial forest. This ensures acyclicity and maximum degree two. Search orders choices by number of newly hit facets. It can prune if the sum of the largest remaining edge-coverage values for the available edge-count budget is smaller than the count of unhit facets (ignoring overlaps only makes the bound optimistic). The N=11 whole census reached a positive witness for every one of the 13,935 types, total 127,300 recursive nonterminal nodes, maximum 82 in one case, no cap or negative. The search is not relied upon for the proof: all positive witnesses are stored, and a separate checker verifies their correctness directly against exact coordinates.

The concrete witness ledger records [author type index, Hamiltonian path label word]. Labels are single hexadecimal digits (0..a). The eight N11 chunks and the early-N ledger are listed by manifest.json. Each is a literal permutation and every facet is independently checked to contain two consecutive entries; no graph-solving or unverified heuristic enters the replay. The native checker verifies the four source Git blob hashes, recomputes exact determinants and every facet, then validates each path. Run:

  node check.js /path/to/pinned-author-files /path/to/this-packet > actual.json
  cmp actual.json control.json

For reproducibility the optional discovery code is search.js; it accepts an original source file and returns linear-forest witnesses. The proof of the result uses only the separate positive-path witness checker.

## Why this direction is mathematically significant

The boundary of a neighborly four-polytope is a simplicial 3-sphere with the complete one-skeleton. Its vertex links happen to be stacked 2-spheres (Perles); deleting one vertex exposes a visible stacked 3-ball with no interior edges. That makes the geometrically realizable neighborly case much more constrained than an arbitrary neighborly 3-sphere or arbitrary 4-uniform hypergraph. The proposed path cover turns this hidden local stacking rigidity into one single global sparse certificate. The finite coverage through 11 vertices does not impose that general claim, and the existence of exotic real neighborly types without universal edges is explicitly accommodated in the verified finite catalog. A general theorem must explain compatibility across all vertex links; an arbitrary collection of local stacked links, or an inductive sewing argument only for totally-sewn polytopes, does not suffice.

