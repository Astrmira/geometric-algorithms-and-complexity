# A3: exact plane navigation on arbitrary convex-boundary stocks

## Theorem

Let P be N distinct planar sites, **all on the boundary of their convex hull**. First suppose they are in strict convex position (every site extreme); the weakly convex boundary case, including collinear boundary sites and distance ties, is handled in Section 5. An undirected graph is navigating if for every s≠t in P it contains a neighbor v of s satisfying |v−t|<|s−t|. This is equivalent to greedy delivery for all station-to-station pairs. Plane means straight segments with no proper crossing, no overlap, and no through-site edge.

For rational input, arbitrary signed rational additive edge prices, and forced/forbidden eligible edges, one can compute an exact minimum-price plane navigating graph (or report infeasibility) in O(N⁹ poly(L)) time and O(N⁶ poly(L)) space, with L the input bit length and polynomial overhead for arithmetic. Cardinality is unit cost. There is also a fully polynomial (1+ε)-approximation for Euclidean total length, keeping strict navigation and plane validity exact. The number of carrier lines is unrestricted. This theorem is about the plane optimum; it does not assert equality with unrestricted crossing-allowed optimum, nor does it solve stocks with interior sites.

## 1. Convex boundary improvement intervals

Index the sites 0,...,N−1 counterclockwise. Fix source s and order all N−1 target indices cyclically starting immediately after s; denote their positions 1,...,N−1. Neighbor v has strictly improving target interval

    I_s(v) = [l_s(v), r_s(v)].

Indeed, translating s to 0, strict improvement is 2v·t>|v|². Its boundary trace is a single arc on a convex polygon: the perpendicular bisector intersects the hull interior since s and v have strictly opposite signs, and the positive side meets the boundary in one contiguous arc excluding s. Strict equality points are not included. The interval contains v's own target position (distance to itself=0), so is nonempty.

For strict convex position, the polar angles θ_t of target vectors from s are nondecreasing along this boundary order and lie in the tangent cone of width <π. This follows because each oriented triangle (s,t_i,t_j), i<j in cyclic order, has nonnegative orientation, and every target vector lies in the source tangent cone. Distinct noncollinear rays have strict order. The weakly convex extension of angle order is proved in Section 5.

## 2. Anti-reverse interval lemma and exact prefix automaton

Write v<w for neighbor order in the source-relative scan. The following property is central:

    l_s(w) < l_s(v)   implies   r_s(w) ≥ r_s(v).       (1)

Thus, if a later neighbor reaches strictly farther backwards, its improving interval contains the earlier neighbor's interval. To prove this, suppose instead both endpoints decrease strictly. Take t_L at position l_s(w)<l_s(v) and t_R at position r_s(v)>r_s(w). They satisfy t_L≤v<w≤t_R because each interval contains its own neighbor. Thus θ_L≤θ_v≤θ_w≤θ_R. At t_L, w improves strictly and v does not; at t_R, v improves strictly and w does not.

The improvement at t_L of w implies θ_w−θ_L<π/2; improvement at t_R of v implies θ_R−θ_v<π/2. Therefore on the whole angular interval [θ_L,θ_R], cosine relative to either v or w is strictly positive. The ratio of their normalized linear scores, removing target magnitude, is

    ρ(θ) = (||w||/||v||) cos(θ−θ_v)/cos(θ−θ_w).

The derivative of log ρ is −tan(θ−θ_v)+tan(θ−θ_w)≤0 since the tangent is increasing on (−π/2,π/2). This also applies when θ_v=θ_w. At θ_L the ratio must be <1, because the normalized score 2t_L·w/||w||²>1 and 2t_L·v/||v||²≤1. At θ_R the ratio must be >1. Contradiction. All inequalities compare the strict improvement predicate, including equal-distance non-improvement. This proves (1).

Now define a deterministic automaton for any sequence of selected neighbors in increasing source-relative order. State p∈{0,...,N−1} represents a contiguous target prefix which is already covered; initially p=0, or any prescribed prefix p_0 if considering a subroutine. On processing neighbor v, apply

    U_s(p,v) = max(p,r_s(v))   if l_s(v)≤p+1,
             = p             otherwise.

The automaton's state after every prefix of the selected-neighbor sequence equals the true largest contiguous covered prefix, where coverage from the arbitrary initial prefix is also included. To see this, maintain two facts: all target positions 1,...,p are covered, and every interval previously skipped by the automaton is either contained in [1,p] or starts strictly after p+1. Already accepted intervals are contained in [1,p]. If the next interval does not meet or touch the contiguous prefix, it is safely skipped and the facts persist. If it starts at l_w≤p+1, let new p'=max(p,r_w). An earlier skipped interval I_v not contained in [1,p] had l_v>p+1. If it could now meet p'+1, then l_w<l_v and (1) gives r_v≤r_w, so the entire I_v is contained in the newly covered prefix. All other skipped intervals remain strictly beyond p'+1. Therefore p'+1, if it exists, is not covered by any processed interval; all positions≤p' are covered, proving the exact invariant. This handles skipped intervals even if the next selected neighbor reaches backwards across many earlier candidate neighbors. The final acceptance condition is p=N−1.

## 3. Polygon-triangulation DP with automaton endpoint states

A plane graph on a strict convex stock can be augmented to a noncrossing triangulation on the same vertices; structural triangulation edges need not be purchased. For each interval [i,j], i<j in the global order, make the side edge (i,j) structural. Its table stores

    D[i,j; a_i,b_i,a_j,b_j],

the minimum price of a selected subset of a triangulation on that subpolygon (including the optional purchase of (i,j)), such that every strictly interior index i<k<j accepts its entire navigation row, and for boundary sites i and j the partial selected-neighbor sequence inside [i,j] converts the stated initial state a_i to final b_i and a_j to b_j. The source-relative order at i is i+1,...,j; at j it is i,...,j−1. Missing neighbors cause no state change. The four states lie in 0,...,N−1. Boundary states are arbitrary conditional states, not assertions that the outside graph has already supplied these prefixes. Root acceptance checks true initial zero.

If j=i+1, the unique structural edge has one binary choice, and both table state transitions are the single-neighbor updates or identity. The price is paid only if selected.

If j≥i+2, split by the unique structural triangle (i,k,j) incident to the side, with i<k<j. The child triangulations occupy [i,k] and [k,j]. Side (i,j) does not occur in either child; give it purchase bit δ∈{0,1}. Write V_s(p,v,δ)=U_s(p,v) for δ=1 and p otherwise. Choose intermediate states c_i and c_k; set c_j=V_j(a_j,i,δ). Require

    b_i=V_i(c_i,j,δ).

Then combine the two child states

    D[i,k; a_i,c_i,c_k,N−1]
    D[k,j; 0,c_k,c_j,b_j]

and add δ times the price of (i,j).

Why the order is exact: for boundary i, all possible purchased neighbors in [i+1,k] belong to the left child; no edge to an internal vertex k+1,...,j−1 is in the triangulation because it would cross the structural side (k,j); the optional neighbor j appears last. For boundary j, the optional neighbor i appears first, followed by its right-child neighbors k,...,j−1. There are no purchased edges from j to interior indices of the left child. For the newly finalized site k, its full cyclic order starts with indices k+1,...,j in the right child, then continues to i,...,k−1 in the left child; all outside indices are absent, because k is strictly interior to polygon [i,j] and a triangulation edge from k to outside would cross (i,j). Thus its right-child scan starts at 0, outputs c_k, then its left-child scan ends at N−1. This proves row acceptance across the separator and covers the wrap in the cyclic order. In a child interval of size two the same logic holds, with one or both of these sequences consisting of a single optional edge.

Child edge sets intersect only at vertex k and have no shared edge; parent (i,j) is a distinct side. Every structural edge occurs once as the distinguished side of a subproblem; all prices are charged exactly once. Inductively the recurrence covers every triangulation and every selected edge subset, and a finite table entry reconstructs a plane selected graph satisfying the required rows. The final entry is

    D[0,N−1; 0,N−1,0,N−1].

For root endpoints both initial states are zero and final states accept, so the result is a genuinely navigating graph. Every feasible plane graph is contained in some triangulation, hence its price appears as a candidate in the recurrence, proving exact optimality.

## 4. Arbitrary prices, forced/forbidden edges, arithmetic

Preprocess ineligible forced edges, conflicting force/forbid lists, or intersecting forced segments as infeasible. Structural triangulation edges cannot cross any forced segment; this suffices to guarantee that every forced edge is present somewhere in the structural triangulation. Indeed an eligible noncrossing edge missing from a maximal triangulation could be added without crossing, contradicting maximality (its relative interior would have to stay entirely in one triangle, with endpoints among the triangle vertices). Force its purchase when it is the distinguished side; forbid purchase of forbidden sides, but allow them as unpurchased structural separators.

There are O(N²) intervals and O(N⁴) boundary-state tuples. For each fixed parent tuple, choose k (O(N)), δ (two), c_i,c_k (O(N²)); c_j is determined by δ and a_j. Hence O(N⁹) elementary table operations, O(N⁶) states, with polynomial bit complexity for rational distance tests, side visibility, additions, comparisons and reconstruction. Signed rational cost poses no cycle problem: the decomposition strictly shrinks intervals. The verifier implements an equivalent sparse join of child states rather than the dense stated recurrence.

For Euclidean total length, avoid comparisons of arbitrary sums of radicals: take δ_0>0 a rational lower bound on the length of any eligible edge, and M=#eligible edges. Round each length upward rationally within εδ_0/max(1,M) by square-root bisection. For N≥2 any feasible navigating graph has at least one edge and OPT≥δ_0; the rounded true optimum is at most OPT+εδ_0, and the returned true cost no larger than returned rounded cost. Thus the ratio is at most 1+ε. Feasibility uses exact strict squared-distance and orientation signs, not rounded geometry. N≤2 or all-collinear input is handled by the consecutive-line chain (forced/forbidden status still respected); any feasible plane graph on a nontrivial collinear stock must contain all consecutive chain edges.

## 5. Weakly convex boundary, collinear sites

Assume K has nonempty interior, all P lies on ∂K, and some adjacent boundary sites may be collinear. List all sites in their actual boundary order, including points along flat sides. The source tangent angle is now ≤π. For any two targets in cyclic order from s, orientation(s,t_i,t_j)≥0 by convexity. With directions in a closed cone of width ≤π, this implies the same weak angle order, except one must exclude an apparent reversal of exactly π (zero sine). This can only occur if s lies on a flat hull side and the two targets lie on its opposite rays. Along that hull side the cyclic scan from s visits all forward-ray sites as an initial block and all backward-ray sites as a terminal block, so the reversal cannot occur. Equal angles cause no issue in the ratio lemma, and every improvement interval still comes from a bisector crossing the hull interior with strict signs at s and v. Thus (1) and the automaton are unchanged with exact strict comparisons.

For structural geometry, an edge passing through a third site is ineligible even as a structural diagonal. Require all chosen triangle areas strictly positive. Any plane graph on these weakly convex sites can be augmented to a triangulation using every site and no through-site edges: add missing consecutive hull boundary edges; the selected noncrossing diagonals cut the convex polygon into convex cells. Each positive-area weakly convex cell can be triangulated by first triangulating its strict corners, then inserting each collinear boundary site by splitting the unique triangle incident to the boundary subedge containing it into two triangles connecting that site to the existing opposite vertex off the line. This keeps all triangles positive and introduces no through-site edge. No original selected eligible diagonal is subdivided because it contains no extra site. Consequently every weakly convex feasible graph still extends to a valid structural triangulation. Any degenerate subinterval with a through-site side is inadmissible; consecutive two-vertex subintervals remain the base case. The recurrence requires an eligible side and a nondegenerate triangle at every split. Its previous scan-order proof applies unchanged; all actual edges are eligible and in a true triangulation.

## 6. Exact independent controls and prior context

verify.mjs uses integer stocks, all actual vertices on convex hull boundary, and exact integer signs. It validates every source's interval property, 7,017 anti-reverse pair tests (37 strict left inversions), and 162,272 automaton cases over **all neighbor subsets and all initial prefixes** against direct explicit Boolean target coverage. For small banks (N≤6) it exhaustively checks every eligible edge mask with independent actual segment-intersection and all-pairs strict navigation; for larger banks it enumerates all valid structural triangulations and deduplicated subsets, using the same direct tests. It also checks reconstructed DP solutions, exact prices, constraints and no double-counted edge.

100 stocks: 66 strictly convex and 34 weakly convex, 36 with distance ties, 34 signed-price, 61 forced, 48 forbidden, including a deliberately crossing forced pair (exact infeasibility). 1,783,872 full masks on small banks; 1,050 triangulations / 2,150,400 subset visits on larger banks; 402,712 plane masks and 3,589 feasible navigating masks; 351,827 assertions. Exact optima agree for every bank. These are independent implementation controls, not substitutes for the geometric automaton and triangulation proofs.

The greedy-coordinate graph definition is standard (e.g. Bose and Morin and the literature on greedy drawings; see the explicit modern definition in “On Planar Greedy Drawings of 3-Connected Planar Graphs,” SoCG 2017, https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.SoCG.2017.33). Drawing a given graph, constructing path-greedy length spanners, and selecting a minimum cost strict-navigation subgraph of fixed sites are distinct problems. The interval DP above is proved directly; no unsupported claim of exhaustive literature novelty is made.
