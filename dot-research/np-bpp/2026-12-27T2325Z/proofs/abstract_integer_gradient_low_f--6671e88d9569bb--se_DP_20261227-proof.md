# Low-feedback integer gradient optimization by exact boundary difference zones and measured interval breakpoints

Independent formal abstract combinatorics. This is a conditional exact solver for integer difference-potential optimization with nonnegative separable piecewise constant costs, binary-encoded ranges/weights, and a verified small feedback vertex set. The condition is an explicitly measured number of interval thresholds in the actual computed boundary offers, not a claim of a universally small response. It extends the scalar interval-response DP to small interaction boundaries using exact integer projection. No real-world application or general solver claim.

## 1. Model and feedback decomposition

Let G be a finite undirected support graph with oriented edge constraints: each physical cost edge e=(u,v) has integer potential difference d=φ_v−φ_u, a finite hard interval [l_e,u_e]∩Z, and a nonnegative integer cost f_e(d). Its input describes a finite list of constant-cost integer intervals covering the hard domain. Parallel physical cost edges may be kept separately, and reversing an orientation reflects its interval and piece list. Loops have fixed difference 0 and can be tested or charged directly. Coordinates and costs are binary encoded. Quasiconvexity is NOT required by this theorem. There are no absolute unary costs for the pure-difference version. If absolute bounds or piecewise constant unary costs are present, introduce one distinguished symbolic anchor a; express them as costs/constraints of φ_v−φ_a and finally set φ_a=0 by common translation. Put a in every boundary. This increases the boundary size by one. It is necessary to count such an anchor if the instance is not translation-invariant.

Suppose a supplied feedback vertex set X of size k is verified: removing X leaves a forest of ordinary vertices. Verification is by support graph traversal. If a modulator is not supplied but k is fixed, trying all sets of size at most k is a separate n^{O(k)} acquisition option; there is no assertion this is needed or universally small.

Root each forest component. For each vertex v compute an exact response on X∪{v} for all cost edges of its descendant subtree, including its edges to X, but not its forest parent edge nor edges internal to X. For a child c, its response is on X∪{c}. Introduce the fresh boundary coordinate v, incorporate the original forest edge(s) between v and c, then project away c. The resulting child message has boundary X∪{v}. Sum these independent messages and v's actual local edges to X. At root vertices project away the root, leaving a response on X; sum all such components and all original X-internal edges. This uses O(n+m) elementary steps, with boundary size at most

    w=k+2

in the pure-difference case (w=k+3 with a separate anchor). Child interiors are disjoint and intersect only in the active boundary, including X. Each original cost edge is charged exactly once. The final response on X is minimized over all its feasible integer configurations; no enumeration over the coordinate range is assumed. If some terminal differences are required, they are included as hard constraints when their boundary variables coexist; additional retained terminal coordinates increase w correspondingly. Arbitrary raw constraints not represented in this decomposition are not silently ignored.

The same operations apply to any verified decomposition with bounded active boundary and disjoint child interiors; the feedback forest is an explicit way to obtain one.

## 2. Difference-bound zones and integer projection

For a boundary B, a difference-bound zone is the set of integer vectors p∈Z^B satisfying finitely many inequalities

    p_j−p_i ≤ d_ij,

where d_ij∈Z, with absent inequalities interpreted as +∞. Equivalently each distinct unordered pair has an interval (possibly unbounded) for one orientation of its difference. Empty zones are discarded. A zone is represented by a directed weighted graph of these inequalities, where an arc i→j of weight d means p_j≤p_i+d. A negative directed cycle is exactly infeasibility. Otherwise shortest-path potentials from an artificial zero-cost super-source give a feasible INTEGER vector, and all-pairs shortest-path closure computes the strongest implied bounds. These are standard difference-constraint facts: necessity follows by telescoping along directed paths; sufficiency follows from the shortest-path triangle inequality. Unreachable pairs have bound +∞. Translation invariance allows a chosen coordinate to be zero, without altering any bound.

Intersection of zones is simply conjunction of their inequalities, followed by negative-cycle testing. To project a feasible zone on U onto B⊂U, close all bounds on U and retain only the bounds with both endpoints in B. This is EXACT over integers, not merely an outer approximation over reals.

Proof of integer sufficiency: fix any integer p on B satisfying the retained bounds. Add a new vertex o (intended potential 0) and arcs o→b of weight p_b, b→o of weight −p_b for every b∈B. A negative directed cycle in this augmented graph would either be one already present on U (impossible), or contain o. Using a simple negative cycle through o, its segment inside U is a path b→b' of some weight L. Its total weight is p_b+L−p_b', which cannot be negative by p_b'−p_b≤closed_d(b,b')≤L. Hence the augmented difference system has no negative cycle and has integer shortest-path potentials. Translate by subtracting its potential at o. This realizes the fixed p on B and extends it on U. If B=∅, projection of any nonempty zone is the unique empty tuple and an integer extension is just a feasible point. Thus projection and integer backfill are both effective using the original zone constraints.

All later projection claims use this exact integer result.

## 3. Weighted response offers and exact min-envelope operations

A weighted offer (Z,c) is a nonempty boundary zone and a constant nonnegative integer cost. It asserts that for every integer boundary point in Z there is an actual backfill with cost c. A finite offer list represents the response

    F(p)=min{c : p∈Z for an offer (Z,c)},

with no covering offer meaning infeasible. In this invariant the exact response value may vary across overlapping offers, but each offer carries a genuine feasible extension of its own cost. A response computed from actual partial edge instances satisfies this invariant inductively, as follows.

* Empty local instance: one full-zone cost-0 offer.
* Introduce a variable: replace every offer by its cylinder in the new coordinate.
* Introduce one original cost edge: for each current offer and each input cost piece, intersect with that piece's actual edge difference interval and add its cost. Discard empty zones. This is exact since the boundary coordinates determine the cost edge's piece.
* Join independent partial instances on identical boundary: intersect every pair of offers, add their costs, discard empty zones. At any fixed boundary point, the optimizations are independent because interior variables and original cost edges are disjoint. Thus summing the two minima is exactly the minimum over these combined offers.
* Forget a coordinate: project each offer zone exactly by Section 2, keeping its cost. Taking the minimum over projected offers is exactly optimizing over the forgotten coordinate.

For each offer, store its construction provenance. Forget provenance retains the parent zone prior to projection; later extension is effective by Section 2. An offer may have more than one possible witness, but equality of cost holds for all its backfillable boundary values: every chosen original piece has constant cost, join sums them, and projection selects some actual integer extension.

The naive list may multiply at joins. We next compress it without enumerating any numeric potential range.

## 4. Exact arrangement compression and its dimension bound

Given the raw finite offer list at one boundary B, first close/test every zone, then use the following deterministic endpoint bank. For each unordered pair {i,j}, select a consistent orientation d=p_j−p_i. Every offer zone has a lower bound L or −∞ and upper bound U or +∞ for d. Collect every finite L and every finite U+1 into a set T_ij. Membership in any offered interval for that oriented difference is constant between successive threshold values, using integer intervals (including the two unbounded extremes). Let

    H = sum_{unordered pairs} |T_ij|.

Start with the unconstrained boundary zone. For every threshold b of pair i,j, split every current zone into the two children

    p_j−p_i ≤ b−1,     or     p_j−p_i ≥ b.

Discard empty children via shortest-path feasibility. Each retained cell is itself an integer difference-bound zone. Empty original B (or one coordinate) has only one cell and H=0. The splits partition all integer boundary points, with no overlap. At final cells, membership in every raw offer is constant: each of that offer's pair interval inequalities was split at its change threshold. Choose an integer feasible point of the cell by shortest paths and find a minimum-cost covering raw offer (fixed tie order). If none covers, discard this cell. Otherwise replace it by the single offer (cell,minimal cost) with stored source-offer provenance. Since membership was constant, this is the true response value at EVERY point in the cell, and the chosen source offer backfills every such point.

There is a sharp size bound much smaller than naively choosing one interval independently for each pair. The dimension of real boundary differences modulo common translation is

    d_B = max(|B|−1,0).

For |B|≥1 fix one coordinate at zero; the directions p_j−p_i are linear forms on this real space. Associate threshold b with the real affine hyperplane p_j−p_i=b−1/2. Integer points never lie on one of these hyperplanes. Each retained integer cell contains an integer point in a full-dimensional open region of this hyperplane arrangement; different cells have distinct strict sign patterns and hence correspond to different regions. The number of full-dimensional regions of H real hyperplanes in dimension d_B is at most

    R(H,d_B) = sum_{r=0}^{d_B} binom(H,r),

with binom(H,r)=0 for r>H. For completeness this follows from the standard elementary recurrence: introducing a new hyperplane splits at most as many old regions as the previous hyperplanes cut regions on that new hyperplane, a space of dimension at most d_B−1. Starting with one region and applying Pascal's identity gives the formula, even if some hyperplanes coincide or are parallel. The integer-feasible region count is no greater. This applies at every intermediate split as well, so incremental splitting uses at most O(H R(H,d_B)) zone feasibility tests.

Thus compression replaces ANY raw offer list by at most R(H,d_B) pair-interval cells, without any unproved integrality or convexity of the weighted response. Cells with different costs need not combine, and the union of equal-cost cells need not itself be a single zone. This is a geometric partition bound, not a statement that all partial cost functions are convex.

## 5. Measured complexity theorem

Fix the actual forest decomposition and the deterministic compression rule above, applied after every elementary operation. Suppose every generated raw offer list (closed before collecting thresholds) has at most P distinct finite thresholds TOTAL, or more restrictively a bank at most p per unordered boundary pair giving P≤p binom(w,2). The condition is mechanically measured, not assumed. Each compressed response then has at most

    S = sum_{r=0}^{w−1} binom(P,r) ≤ (P+1)^{O(w)}

cells. The elementary join uses at most S² raw pairs; introduce-edge uses at most S times its input piece count; projection at most S. The exact arrangement splitting, evaluating cell membership in each raw list, and selecting provenance use a polynomial number of tests in these list sizes and P, each test on at most w coordinates. Thus total time and storage are

    poly(input bit size,w) · (P+1)^{O(w)}.

In the per-pair formulation this is poly(input bit size,w) · (1+w²p)^{O(w)}. All arithmetic is exact integer. If P=0 the response is constant on the whole boundary or infeasible, and the formula is interpreted accordingly, with ordinary polynomial overhead. This is bit-polynomial for fixed verified feedback count and polynomial measured threshold count, and quasipolynomial if w=O(log input size) with polynomial P. Arbitrarily large binary-encoded cost weights and coordinate intervals are permitted. No iteration over their numeric magnitudes appears in this bound.

A safe algorithm can predeclare P, check the actual bank at every step, and return UNKNOWN when it first exceeds the cap. This detection itself is within the bound: before the first excess both child compressed lists are bounded by S, hence the raw list is still of the stated manageable size. It is not necessary to obtain an optimal possible compression with the fewest thresholds. The condition concerns this exact mechanical algorithm's measured banks, and may fail even when some other representation is small.

Bit sizes remain polynomial. Let L be a bound on magnitude of finite difference bounds currently stored. Closing a feasible zone on at most w vertices computes finite shortest-path values using simple paths of at most w−1 arcs, so magnitudes grow by at most a factor w. New threshold splits increase them by at most 1. Each operation has polynomially many closures but there is no iterative multiplication through all cells at once: every output cell closure depends on its own raw threshold constraints from that operation, and the latter were obtained by a bounded number of previous closures. Within incremental splitting, one can keep original split inequalities, using closure only for tests; do not repeatedly feed artificially closed redundant bounds back as new raw constraints. Consequently across O(n+m) elementary operations a bound of the form (2w)^{O(n+m)}(1+L_input) suffices, whose bit length is polynomial. Even the cruder bound including each split step stays polynomial in the measured computation size. Cost sums are at most the sum of maximum original edge costs, with ordinary polynomial bit length.

At the final boundary choose a lowest-cost nonempty compressed cell and an integer feasible point (set the symbolic absolute anchor to zero by translation, if present). Follow stored provenance backward: for a chosen compressed cell its source offer covers the entire cell, and at each forgotten coordinate the projected zone contains the chosen boundary point, so Section 2 gives an integer extension in its preprojection zone. Join child backfills agree on the active boundary and their interiors are disjoint; all original edges are incorporated exactly once. Terminal and hard constraints are respected; recompute every original difference and cost to verify the final word. If the final response has no feasible cell, the original hard constraints are infeasible. There is no confusing an intermediate cap failure with infeasibility.

## 6. Scope and comparison with scalar quasiconvex DP

For boundary two, every zone is an interval of one integer difference and the compression becomes ordinary endpoint sweep. The separately proved TTSP coarea theorem shows why quasiconvex series-only structure can sometimes guarantee a small interval list, and why general series/parallel composition cannot: a chain of simple diamonds with paired unit-window costs has minimum-budget response equal to the subset-sum set and can have 2^n isolated integer points. The current theorem avoids relying on such a guarantee and uses actual measured threshold counts instead. Higher-dimensional cells exploit real arrangement dimension w−1, but INTEGER feasibility/backfill is supplied by difference constraints, not inferred from the arrangement alone.

Low feedback count alone has NOT been proved to imply polynomial P. The diamond chain counterexample has growing feedback count, so it is not a specific lower bound for fixed k. Also, this is not an extension to arbitrary affine forms such as p_u+p_v−p_z, to unverified signed lattice parametrizations, or to arbitrary costs depending jointly on several original differences. A verified gradient chart and actual separable interval pieces are assumptions. Under those exact assumptions, and only for mechanically measured manageable threshold banks, the algorithm is an exact global solution using small interaction boundaries without enumerating large coordinate ranges.
