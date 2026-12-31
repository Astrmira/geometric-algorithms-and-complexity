# A3: unrestricted plane navigation on any fixed number of parallel lines

## Main theorem

Let N distinct planar sites lie on k distinct parallel supporting lines, ordered transversely. For any fixed k, every additive rational edge-price plane A3 navigation problem on these sites, with arbitrary forced/forbidden admissible edges, is solvable exactly in time

    2^{O(k²)} (N+1)^{2k²} poly(N,L)

and corresponding polynomial space (L is input bit length). All real inter-line gaps, height configurations and nearest-distance ties are permitted; in the computational formulation the sites and supporting line descriptions are rational. A navigation graph is undirected and must have, for every ordered pair s≠t, an incident neighbor v of s with |v−t|<|s−t|. This is exactly strict greedy station-to-station success for all ordered pairs. Plane straight-line edges cannot cross, overlap or pass through a third site (shared endpoints are allowed).

Unlike the previous adjacent-strip-only theorem for k≥3, the new algorithm includes **every geometrically admissible edge**, even when endpoints lie on nonadjacent parallel lines. It uses unit cost for optimal edge count, arbitrary signed rational costs for exact prices, and yields a fully polynomial (1+ε)-approximation for positive Euclidean total length by rounding costs upward. It detects infeasibility exactly. It does not assert polynomial time for variable k or for arbitrary unbounded-track planar sites.

## 1. Row summaries and virtual tokens

Use linear coordinates (x,y) along a transverse and a longitudinal direction so each line has a fixed x and sites are ordered by y. For rational input, such coordinates may be taken rational, and all distance comparisons are made using squared original Euclidean distances rather than by changing the metric.

For fixed source s, chosen neighbor v, and target t, strict improvement is

    2(v−s)·t > |v|²−|s|².

On each target line this is a strict one-variable affine inequality, hence covers a prefix, suffix, entire line, or nothing. On the source line it fails at s, so its covered points lie on at most one side of s and coverage of the immediate next site on this side guarantees coverage of all sites further in this direction. Maintain two Boolean flags for the source line's immediate lower/upper targets (vacuous if absent), plus covered prefix/suffix lengths for each other target line. Merging neighbor contributions is componentwise OR/max. A source row passes iff all nonvacuous own-line flags are true and each other line's prefix + suffix ≥ its site count. Self is omitted. The row summary has at most 4(N+1)^{2(k−1)} values.

Build all eligible cross edges between any two different lines, except segments containing a third **real** site. A same-line edge can only join consecutive real sites. For every cross edge e from line a to line b, a<b, put its intersection with each intermediate line into that line's ordered list of virtual tokens. Merge coincident tokens; if such an intersection were a real site, e was already excluded. Include every actual site as a real token. Each edge e then has an exact token on every line a,...,b, real at its endpoints and virtual in the middle. Each line has at most N+O(N²) tokens, computed by rational interpolation. Keep the mapping e→its token indices. There are no graph vertices at virtual tokens; they are solely a scheduling device.

## 2. Vertical order lemma for a plane set of segments

For an admissible plane graph G, consider only its selected cross edges. Say e≺f when their closed x-intervals intersect and, at some common abscissa, the ordinate of e is strictly less than the ordinate of f. Since the edges are noncrossing and nonoverlapping, e cannot be both before and after f; on their common interval the two affine ordinates keep weak order. Shared real endpoints are harmless. Equivalently, the strict comparison occurs at some shared supporting line: the ends of the common x-interval are supporting lines, and an affine difference strictly positive somewhere must be strictly positive at at least one of those ends.

**Lemma.** This directed relation has no cycle.

Proof: Suppose a shortest directed cycle exists, of length≥3, and choose e on it with minimum right endpoint r of its x-interval. Let p be its predecessor and f its successor in that cycle. Both p and f have x-intervals containing r: each intersects e's interval, and neither can end before r. At abscissa r, y_p(r)≤y_e(r)≤y_f(r). If either inequality is strict then p≺f. Otherwise all three ordinates coincide at r. Since p≺e and e≺f are strict somewhere, neither p nor f can start at r and meet e only at this equality point. All three therefore have a common open interval immediately to the left of r. On that interval the strict inequalities hold: a nonzero affine difference with weak order and equality at r is strictly ordered just to the left; overlapping segments are forbidden. Again p≺f. This chord shortens the cycle by bypassing e (if its length were three, it would give a prohibited two-cycle). Contradiction. ∎

This lemma is not merely pairwise endpoint order in adjacent strips. It applies to arbitrary cross edges that span several lines, and to shared endpoints, without a generic-position perturbation.

## 3. Full frontier DP

Each line maintains a current token index, or finished sentinel, and advances only in increasing order. The state consists of:

- All k token indices.
- The row summary of a real current site, if present (otherwise the zero vector).
- One Boolean per line recording whether the current virtual-token interval lies inside a previously purchased same-line consecutive edge. At real tokens this flag is false. This is the *span bit*. Such an edge was chosen at departure of its lower real endpoint; if there are virtual tokens before its upper endpoint, the bit carries its pending contribution to that next real site.
- One occupancy bit for each current virtual token, recording if a cross edge has already been purchased through it.
- One purchase bit for each pair of distinct supporting lines recording whether the unique cross edge with those **present real endpoints and all its tokens present** has been bought. A bit persists while no line in its span advances. If a line in the span advances, clear it. A pair with no current eligible edge has bit zero.

At a state one may either buy a cross edge or advance a line.

**Buy.** For endpoint lines a,b, require both current tokens to be real sites forming an eligible edge e, and all its intermediate tokens to coincide with the current tokens of the intervening lines. Require its purchase bit unset, edge not forbidden, and all intermediate virtual tokens neither occupied nor inside a bought same-line span. Pay its price once; merge the neighbor contributions into its two real endpoint rows; set the purchase bit and the occupancy bits for its intermediate tokens. This transition moves no frontier. There are at most binom(k,2) candidates at a state: one for each current real-endpoint pair. No selected edge can be repurchased later: as soon as any of its tokens ceases to be current, it can never again have all tokens simultaneously present.

**Advance.** Choose any unfinished line. Before departing its token, impose the following condition for every forced cross edge e through that token. If any of e's other token indices are strictly behind their own current frontiers, it is already bought, by the invariant that no earlier departure of any token of a forced edge was allowed before purchase. Otherwise no token is behind; require that *all* of e's tokens coincide with current frontiers and that its purchase bit is set. If the current token is a real site, make a single yes/no decision on the same-line edge to its next higher real site, if any, respecting forced/forbidden status. If purchased, pay it, merge its contribution into the departing vertex, and carry the span bit through all intervening virtual tokens; if there are none, initialize the next real row immediately with its incoming contribution. Check the departing real site's complete row. If the token is virtual, do not test a real navigation row. Move one token upward, clear its old occupancy bit and all purchase bits for line spans containing this line. The span bit stays until the next real site is reached; initialize that site's row from its purchased preceding consecutive edge if any, then clear the span bit. No cross-edge contribution can already exist at a future token.

A same-line edge is considered and charged once, at its lower real endpoint's departure. A cross edge may be purchased once only. The state stores sufficient information for every future feasibility and cost decision: when some token of an edge has been passed, no future purchase is possible; any forced edge with a passed token has already been bought; row summaries retain all required contributions and occupancy/span bits retain remaining collision restrictions. Histories leading to the same state may be merged by minimum cumulative cost. A forced ineligible edge or contradictory lists are rejected at preprocessing (an ineligible forbidden edge is redundant).

## 4. Soundness

Every completed DP schedule checks the row of every real vertex, hence its graph is navigating. It buys all forced edges by the departure invariant and no forbidden edge. Prices are not duplicated.

For planarity of two selected cross edges e and f, assume e was bought first. At every common supporting line, e's token index is ≤f's token index because every frontier moves monotonically. Their ordinate differences on every intervening adjacent strip are affine and weakly ordered at both ends, so the segments cannot properly cross inside a strip. If they meet on a supporting line at a virtual token, simultaneous occupancy was forbidden by the transition rules. If they meet at a real token, neither can pass through a third site, so both are incident at that site and the meeting is allowed. Distinct eligible segments cannot overlap in a nontrivial subsegment: for collinear overlapping segments with distinct endpoint sets, one real endpoint would lie strictly inside the other, contrary to eligibility; identical edges cannot be bought twice.

A cross edge meeting an interior point of a bought same-line segment must have a virtual token in that segment's span. Such a purchase is forbidden by the span bit. Between real tokens, span bits persist whether or not the cross edge also touches other lines; buying the same-line segment at its lower token ensures no such crossing was already bought, since all its interior tokens are then still future. Same-line edges on different lines are disjoint; consecutive edges on one line can only share endpoints. This covers every collision type. Therefore the constructed graph is plane in the full unrestricted geometric sense.

## 5. Completeness

Fix any feasible plane graph G on the real sites, with all forced/forbidden restrictions. Topologically sort its selected cross edges by the preceding vertical-order lemma. Initially every frontier is at its first token. Process selected cross edges one by one in this topological order, purchasing exactly that graph edge. Before buying e, advance each line in e's span until its token of e is current; these advances can be performed one at a time.

No frontier can already be above e's token: if an earlier selected cross edge f advanced that frontier to a higher token, then on that line e≺f, contradicting the topological order. A departure of a lower token cannot skip an unpurchased selected cross edge f, because if f passes through that lower token, f≺e and f was already processed. In particular this holds for every forced edge encountered. At a real departure all selected cross edges incident to the vertex are already purchased, and choose its same-line successor edge according to G. Its row therefore passes. Previously bought consecutive edges initialize later real rows as in the state definition. Whenever e is finally current on all its lines, it may be bought: a selected G edge cannot share its virtual token with another selected cross edge, and cannot pass through a selected same-line span. No selected edge is forbidden.

After the last cross edge, advance all remaining frontiers, making same-line decisions according to G. Every real row passes and the algorithm purchases exactly G. This yields a legal schedule even for graphs containing long spanning edges; it does not require simultaneous movement of all lines. If G has no cross edges, the final advancing step alone gives its schedule. Different schedules may represent the same G, but the cost of each equals its additive price. Soundness and completeness imply exact optimality.

## 6. Complexity and length arithmetic

The number of token-frontier tuples is at most (O(N²)+1)^k. There are at most 4(N+1)^{2(k−1)} row-summary possibilities per line (virtual/finished rows fixed to zero), 2^{2k} occupancy/span patterns, and 2^{binom(k,2)} purchase patterns. The total state bound is 2^{O(k²)}(N+1)^{2k²}. Transitions number O(k²+k) plus polynomial work per transition for exact token/row/force checks. For acyclic scheduling order, use first the total number of departed tokens and then number of set purchase bits. Buy transitions strictly increase the second number without changing the first; advance strictly increases the first, even if some bits clear. Thus minimum cost is an ordinary acyclic shortest path, including signed rational prices. State count and bit length are polynomial for fixed k; storing predecessor choices reconstructs a graph. No assumption is made that the exponent is practical for large k.

For Euclidean total length, exact sums of square roots need not be compared. If any eligible edge exists, compute δ>0, a rational lower bound on its shortest length (e.g. the minimum positive max-coordinate separation across eligible edges in original rational Cartesian coordinates). With M eligible edges, round each length upward to a rational with error ≤εδ/max(1,M), by square-root bisection. For N≥2 every feasible graph has length≥δ. Apply the rational-price DP. The rounded cost of a true optimum is at most OPT+εδ, and the returned true cost is at most its rounded cost. Consequently the returned graph has length≤(1+ε)OPT with exact navigation and planarity. Empty or infeasible edge pools and N=1 are handled directly.

## 7. Controls and limitations

The executable verify.mjs uses 150 genuine integer stocks on 3–6 parallel lines (including explicit equal-coordinate, crossing and collinear cases), all admissible segments, direct segment-intersection tests and full-mask enumeration; direct navigation independently checks every distinct source-target pair. The token-DP is checked against exact brute optimum, signed/forced/forbidden costs, same-line blocking and past-forced invariants. It also reconstructs and directly checks the independent vertical order for selected plane masks.

Replay: 3,583,904 full masks; 350,092 plane masks with compressed and direct navigation agreement; 4,279 navigable masks; 18,425 independent topological edge alignments; 800 long-edge candidates, 102 through-site exclusions, 1,153 virtual tokens with 7 collisions; 94 banks whose returned optimum actually buys nonadjacent-line edges; 160 rejected same-line span crossings; 22,910 forced-past checks; 1,302,297 assertions. No occupancy rejections happened in this bank (in many configurations the order reversal already blocks a crossing); occupancy is retained as a safe explicit geometric guard. The complete proof is analytic. The finite replay is a control, not evidence that the algorithm extends to variable k, arbitrary directions, or unrestricted general A3.
