# C6: a genuine neighborly 21-vertex polytope with no facet-hitting Hamiltonian path or bipartite degree-two cover

## Exact geometric counterexample

There is an actual rational affine-GP neighborly four-polytope P on 21 vertices with the following exact properties.

1. No linear forest of graph edges meets every actual tetrahedral facet. Because the true graph is complete, this is equivalent to no facet-hitting Hamiltonian path.
2. More strongly, no **bipartite** graph of maximum degree two meets all tetrahedral facets. Equivalently, allowing any number of even cycles as well as paths does not repair the obstruction.
3. A graph of maximum degree two meeting all facets DOES exist: its components consist of one odd 19-cycle and one path on two vertices. Thus the minimum odd-cycle defect among degree-two covers is exactly one.
4. The polytope itself is weakly two-colourable, with a 10+11 partition. Its exact facet-independence number is 11, attained by 106 subsets. Hence this is NOT a counterexample to the conjecture of universal weak two-colourability, or to a universal linear alpha bound for neighborly polytopes.

This settles the all-N Hamiltonian facet-edge cover hypothesis negatively, despite the separate exhaustive positive theorem through N=11. It is a genuinely global obstruction, not a failure of a particular vertex order or search. The 21-vertex example is actual convex geometry, not claimed inscribed. No minimality of 21 among *all* neighborly polytopes is claimed; this explicit sewing chain's earlier prefixes up to 20 did have a positive Hamiltonian cover.

## Actual geometry via rational universal sewing

Use the exact rational homogeneous coordinate seed from the author's N11 type 0, https://github.com/mo271/polytope-data/blob/main/inscribe/neighborly/neighborly11_4inscribed.txt , Git blob e908cc96dcf1d3a8fa24459959fbbff3522c3a59. It is one of the genuine rational inscribed neighborly 4-polytopes of Moritz Firsching, arXiv:1508.02531v2, Theorem 21.

Sew a real vertex at each of the following 10 universal flags (edge and retained facet):
- new label 11: e={1,10}, retained F={1,4,7,10}
- new label 12: e={5,9}, retained F={1,5,6,9}
- new label 13: e={1,11}, retained F={1,9,11,12}
- new label 14: e={11,13}, retained F={2,3,11,13}
- new label 15: e={13,14}, retained F={1,12,13,14}
- new label 16: e={14,15}, retained F={2,6,14,15}
- new label 17: e={14,16}, retained F={6,14,15,16}
- new label 18: e={16,17}, retained F={0,8,16,17}
- new label 19: e={5,12}, retained F={0,5,8,12}
- new label 20: e={17,18}, retained F={3,11,17,18}

The previous no-good-apex theorem supplied a self-contained 4D sewing proof. We recall the construction here. If universal edge uv has link cycle containing all remaining labels, and uvwx is a chosen actual facet, take any old y outside that facet and set a new homogeneous row

  H_p = B^4 H_u + B^3 H_v - B^2 H_w - B H_x + H_y

with sufficiently large positive rational integer B. In every new five-row determinant, the first nonzero coefficient in this lex polynomial decides its sign. Such a coefficient exists: uvwxy is an actual independent basis. A finite constructive choice of B is one plus a sufficiently large integer bound (e.g. 2 plus the maximum over all these polynomials of the sum of absolute lower coefficients divided by the absolute leading coefficient); increase if necessary to make the first homogeneous component positive. This gives an explicit rational straight-line recipe at every stage. No appeal to a hypothetical realization of an abstract oriented matroid is involved. The full expanded final integer coordinates are not necessary and are not asserted stored; the seed and ten successive finite rational construction rules define actual coordinates exactly.

The strict visible old facets are exactly the star of uv except retained uvwx, by the sign of the first nonzero term of the normal at p. The horizon consists of uab and vab over edges ab of the link cycle with wx removed, plus uvw,uvx at the two ends. New facets are cones on these horizon triangles. All other old facets remain. All old pairs survive: any old edge other than uv lies in at most one of the removed facets if disjoint from uv, at most two if it shares one endpoint, but has at least three incident facets. Edge uv remains in uvwx. Every old label is adjacent to p, and new edges pu,pv are universal. This proves real neighborliness and GP at each repeated operation. This is the classical Shemer sewing construction (1982), also the lexicographic form in Padrol, arXiv:1202.2810, section 3.

The independent checker obtains every seed determinant sign by integer arithmetic. In each of ten extensions it calculates every new five-basis sign as the sign of the first nonzero coefficient, which is certified to be realized by the finite rational operation above. It independently computes all true facets from the complete sign table and checks precisely the stated surgery, universality of the chosen edge, complete graph, and strict uniformity at each stage. At N=21 there are all binom(21,5)=20,349 nonzero basis signs (10,375 positive and 9,974 negative in the specified row order), 210 true edges, and 189 actual tetrahedral facets. The bank records every facet and the entire final sign word, plus the leading-coefficient counts at each induction stage. Thus the symbolic rational certificate is exact despite avoiding unnecessarily gigantic expanded denominators.

## Finite exhaustive negative certificates

For a graph B of maximum degree two on N labels, each connected component is a path, a cycle, or an isolated vertex. A graph is a linear forest iff cycles are absent; it is bipartite iff every cycle is even. An edge set hits a tetrahedral facet iff it contains at least one of its six pairs. If a linear forest hits every facet, it extends to a Hamiltonian path simply by connecting its components end to end in the complete graph. Conversely a Hamiltonian path is itself a linear forest.

The exhaustive proof starts from no selected graph edges. For an uncovered actual facet F, every completion must select one of its six pairs. An admissible pair must have both endpoint degrees below two. In the linear-forest mode its endpoints must be in distinct current components. In the even-cycle mode it may close a path into a cycle only when the component contains an even number of vertices. Components of already closed cycles have no spare endpoints. These rules are necessary and sufficient for the chosen partial graph to remain a member of the stated class. A previously selected edge cannot be admissible for an *uncovered* facet containing it, because such a facet would already be covered.

Branch over **all** admissible pairs of the specified uncovered facet. Each addition decreases the uncovered facet set. The only nontrivial pruning inequality used in the proof trace is the following elementary optimistic coverage bound. With r edges left before the budget N-1 (linear forest) or N (maximum degree two) runs out, compute how many unhit facets each currently admissible pair covers. If the sum of the largest r such numbers is smaller than the number of unhit facets, no completion can succeed: future admissible edges are a subset of the present admissible edges (for even-cycle mode, see qualification below), and the sum ignores overlaps, hence only overestimates possible coverage.

**Qualification for even-cycle mode:** within a partial path, a pair of endpoints in an odd component is not currently admissible as a cycle-closing edge. Could such a pair later become admissible? If both remain free, the odd path cannot gain another edge without consuming one of its two endpoints. Any modification of its size therefore consumes at least one endpoint of that particular pair. Thus such a pair can never become admissible later. All degree-obstructed pairs remain obstructed by monotonicity; same-component pairs in path mode remain forbidden. Admissibility is therefore monotone for the purposes of the bound.

Other leaf reasons are only zero remaining edge capacity, no admissible pair on the recorded uncovered facet, or previously verified identical selected edge set. The selected edge set determines remaining uncovered facets, degrees and component partition; memoization is sound. Component representatives may differ by union order but only equality and component size are used. The proof checker parses a complete preorder proof trace and validates every leaf and **every** admissible branch. It does not trust the discovery heuristic. Each recorded branch index refers to a real uncovered facet in the deterministic sign-derived order. Children are ordered by coverage only for serialization. The memo leaf can refer only to a fully verified earlier subtree for the identical selected-edge mask, not an unfinished or hypothetical result. No solver status or finite search cap is part of the proof.

Two independent exhausted traces:
- path: 48389 verified nodes; 40223 completed branch states; leaf counts {"m":308,"c":5205,"z":0,"x":2653,"b":40223}.
- even: 58226 verified nodes; 49305 completed branch states; leaf counts {"m":380,"c":4833,"z":0,"x":3708,"b":49305}.

Token format is ASCII: m = completed memo, c = optimistic coverage bound, z = edge-budget exhausted; x or b followed by a two-digit base-36 real-facet index = no admissible pair or expand all admissible pairs. The chunk manifest gives all filenames and exact character lengths; concatenate in listed order. Both proof traces are replayed directly against the independently derived actual 189-facet list. A separate earlier search with different pair order and an optional extra degree-budget upper bound found the same negatives, but the frozen proof does not use that extra bound.

## Positive parity and independence controls

The explicit 20-edge degree-two cover is stored in bank.json. Its connected components have sizes 19 (cycle) and 2 (path); it hits every true tetrahedral facet. Since every bipartite degree-two cover was excluded above, the minimum number of odd cycles of a degree-two cover is exactly one.

The explicit weak-two partition is red={1,4,5,6,7,8,11,12,17,18} and its complement. The checker verifies all true facets are bichromatic. It also enumerates all 2^21 masks and finds exact alpha=11, with 106 maximum independent sets. This distinguishes a global sparse edge-cover parity defect from ordinary weak colourability, not merely a negative result from a candidate search.

Replay the complete packet:

  node check.js /path/to/this-packet > actual.json
  cmp actual.json control.json

The global Hamiltonian path conjecture is hereby disproved. The stronger still-open conjecture of some degree-two cover **allowing odd cycles** is logically distinct; this example has a positive such cover and does not establish that conjecture. The original C6 unrestricted polynomial-independence problem remains open. No restriction on cryptographic, computational complexity, or other unrelated research is involved.
