# A3: exact plane straight-line strict navigation on arbitrary two parallel lines

## Statement and collinear-plane convention

Let two nonempty finite point sets lie on distinct parallel lines at any positive separation D. After rigid motion write A_i=(0,a_i), i=1,...,m, and B_j=(D,b_j), j=1,...,n, with strictly increasing heights within each line. Let N=m+n. No comparison between D and either span is required. All distance ties are allowed.

Use the usual **plane straight-line graph convention**: edges may meet at common endpoints, but cannot cross properly, overlap, or pass through any other vertex. Thus a same-line edge may only join consecutive sites of that line; cross edges may be arbitrary endpoints subject to no proper crossing. This theorem does not claim the same for a different notion of noncrossing that permits segments through other collinear sites.

Then minimum-cost undirected strict navigation admits an exact dynamic program with O(m n N⁴) states before any forced-cross-edge index, constant transitions per state, and polynomial preprocessing. The result permits arbitrary rational signed edge prices, forced and forbidden edges, and returns an exact optimal plane graph or correctly reports infeasibility. With additional forced-cross-edge progress the state count gains at most an mn factor. On rational coordinates and rational prices its bit complexity is polynomial. On arbitrary Euclidean length prices it is exact in a comparison-arithmetic model; polynomial bit approximation is obtained by rational upper rounding, without assuming exact polynomial comparison of square-root sums.

This extends the earlier far-separated two-line exact class to **all separations** in the specified plane convention. It does not solve unrestricted abstract undirected navigation for all separations, nor arbitrary planar collinear point configurations. Indeed two exact six-site examples below show a genuine 6→7 crossing loss even if the unrestricted graph is also prohibited from using through-vertex same-line edges.

## 1. Exact constant-size row summaries

Strict navigation is equivalent to each source v and different target t having an incident neighbor w with ||w−t||<||v−t||: necessity is the first edge of a strict path, sufficiency repeats strict decrease in a finite stock.

Write v=(x_v,a), w=(x_w,b), target t=(x_t,y) where x_t is fixed to one of the two line coordinates. The strict improvement condition is the affine inequality in target height y

       ||v−t||²−||w−t||²
         = 2(b−a)y+a²−b²+(x_t−x_v)²−(x_t−x_w)² > 0.

Consequently on each fixed line's ordered finite targets, one neighbor covers a prefix or suffix (or all or none). Strict comparisons preserve the correct endpoint convention even at exact ties.

On v's **own line**, the affine expression evaluated at y=a equals −||w−v||²<0. Its positive portion, if any, therefore lies strictly on one side of a and is a ray extending farther in that direction. Thus to cover every higher target it suffices to cover the immediately higher own-line site (if one exists), and this is also necessary. Likewise for lower targets. The self target v is omitted; if no higher/lower site exists the corresponding requirement is vacuously satisfied. This reduces the own-line row summary to two Boolean flags U,L indicating coverage of these nearest above/below demands.

On the **other line**, keep integer summary P,S giving longest currently covered prefix and suffix lengths of that line's ordered targets. If a neighbor covers all the other-line targets, it may be recorded with both counts full (or one full), and if none both zero. The covered union of selected edges is exactly the union of prefix and suffix with componentwise maximum lengths, so it covers the entire other line iff P+S≥number of other-line sites (overlap allowed). No self-target omission is necessary on the other line.

Thus every current source row has summary (U,L,P,S), with two bits and two O(N)-bounded integers. Starting empty summary has the vacuous own-line flags, other entries zero. Adding a particular neighbor merges bits by OR and counts by maximum, using its precomputable contribution determined from the true strict squared-distance comparisons. A completed row is valid iff both bits are true and the summed other-line counts reach the number of other-line targets.

This summary works for arbitrary positive separation, unequal heights, ties between heights on different lines, and all possible available edges. It requires neither an independent small-cardinality minimum row nor sparsity of the desired graph.

## 2. Plane cross-edge sets are monotone chains in an index grid

By the no-through-vertex convention, all same-line candidate edges are consecutive pairs A_i A_{i+1} or B_j B_{j+1}; every cross edge A_i B_j is possible in isolation.

Two cross edges with distinct endpoints cross properly iff their endpoint orders are opposite. Therefore a cross-edge set is plane iff its pairs (i,j) ordered lexicographically by i then j have both coordinates nondecreasing. Edges sharing a same-line endpoint may of course coexist; their monotone sequence contains separate distinct pairs. Every such sequence can be embedded in a grid path of unit increments from (1,1) to (m,n), visiting all of its chosen cells in order and possibly extra unchosen cells. Conversely all chosen cells of any such path form a monotone sequence and hence a noncrossing cross-edge set. Consecutive same-line edges meet only at their endpoints with cross edges, so impose no further crossing constraint.

A grid path might represent the same graph as another grid path that visits different extra unchosen cells or interleaves row/column advances differently. This is harmless: every representation selects the same edges of that graph at most once and pays exactly its edge cost. Minimization over representations is therefore minimization over graphs, not a path-dependent surrogate.

## 3. Dynamic program

At a state (i,j) the current active vertices are A_i and B_j. Keep their two row summaries accumulated from every previously selected edge. All vertices with smaller indices on either line have departed and their full rows have already been checked. The cross candidate A_i B_j at the current cell has **not yet been processed** in this state.

At each state:
1. Choose whether to purchase cross edge A_i B_j (respecting any force/forbid rules). If chosen add its price once and merge its neighbor contribution into each of the two current summaries; otherwise keep both. Then make one of the available advances:
2. Advance i if i<m. Choose whether to purchase consecutive same-line edge A_i A_{i+1}. If chosen, pay once and merge its contribution as neighbor of A_i. Now **finalize A_i's full strict-navigation row** using the summary test; if it fails this transition is infeasible. If valid, initialize A_{i+1}'s empty summary plus its chosen predecessor A_i if any, keep B_j's accumulated summary as already updated by the current cross decision, and go to (i+1,j).
3. Or advance j if j<n, symmetrically handling B_j B_{j+1} and finalizing B_j.
4. At terminal (m,n), after processing its cross candidate, no further same-line edges are possible. Require both current summaries valid and finish.

Initialize at (1,1) with empty summaries for A_1 and B_1 and cost zero. At each state retain the minimum accumulated cost (and a predecessor to reconstruct edges). A future cost/feasibility continuation depends only on these two summaries, grid coordinates and any forced-edge progress below. Signed rational prices cause no issue: the graph has finitely many candidate edges, the DP is acyclic (i+j strictly increases until terminal), and every edge is paid at most once. Even redundant negative-price edges may be selected if plane and permitted.

### Correctness

When a source A_i is finalized, all its possible incident edges in the represented graph have been decided: predecessor same-line edge on entering its index, successor edge on departure, and every selected cross edge incident to its row encountered along the monotone path. Future cells have larger A index so cannot contribute any more incident cross edges to A_i. The current row summary is exact, so its validity test is necessary and sufficient. The same holds for B_j and terminal states.

Every feasible DP path therefore purchases a plane straight-line graph with every actual strict row satisfied. Conversely every feasible plane graph has a monotone cross chain, which can be extended to a grid path as above. At each visited cell choose its cross edge iff present, and choose the graph's specific consecutive same-line edges at their departures. The full row test at each departure holds because the graph is feasible and all incident selected edges have by then appeared. Thus the DP can represent every feasible graph and its actual cost. This proves optimality and correct infeasibility reporting.

### Complexity

The two current summaries have four Boolean flags and four O(N)-bounded counts in total. Thus O(m n N⁴) states, with constant work choices per state (two cross choices, two possible advance directions, two adjacency choices for the departing vertex). Neighbor contributions can be precomputed by actual squared-distance comparisons against finite ordered target lists in polynomial time. Without additional constraints there is no need to retain chosen-edge histories in the state beyond a reconstruction pointer.

For rational coordinates, comparisons of squared distances are exact rational comparisons of polynomial bit length. With rational prices the path purchases at most m+n−1 cross edges (at most one per visited cell) and at most m+n−2 same-line edges, so every accumulated rational sum has polynomial bit length in the input. The state bound therefore gives an exact deterministic polynomial bit-time algorithm (large fixed exponent, not an optimization claim).

## 4. Forced/forbidden edges and Euclidean price scope

Same-line nonconsecutive forced edges are infeasible under the graph convention. A same-line consecutive edge is forced/forbidden by restricting its single departure choice. Forbidden cross edges restrict the current cell choice to skip. A forced cross edge must be visited and selected, not merely selected if incidentally visited.

One simple general implementation is as follows. If the forced cross-edge list itself contains a proper crossing, immediately report infeasible. Otherwise sort its monotone pairs. Augment the DP state by the index of the next forced pair. At a state (i,j), if either coordinate has already exceeded that next required pair coordinate, discard the state (future moves cannot return). At the matching cell, force purchase and advance the index. At terminal require the entire list consumed. This increases states by at most mn. Detect inconsistent force+forbid instructions immediately. Forced noncrossing candidate graph conditions alone are not enough for navigation, so the actual row tests are still required.

For arbitrary rational signed edge prices the exact DP above applies. With true Euclidean edge lengths, the exact arithmetic/comparison model can compare the finite sums; polynomial bit time for arbitrary such root sums is not assumed. Since Euclidean costs are nonnegative and positive for distinct sites, for a requested ε>0 one can replace each length by a rational upward approximation within factor 1+ε (polynomial bit precision by rational square-root bisection), optimize those rational costs with the same feasible graph model, and obtain a true length ≤(1+ε) optimum. All strict comparisons remain exact on the original coordinates, not their rounded distances.

## 5. Genuine crossing-only losses at arbitrary separation

The far-separated regime from earlier A3 packets had exact equality of unrestricted and plane optima (D≥max individual spans). This does not persist for all D. Here are two actual six-site examples, labelling in displayed order:

       P₁ = [(0,−5),(0,0),(0,4), (1,−5),(1,−1),(1,4)],
       P₂ = [(0,−3),(0,2),(0,6), (3,−3),(3,0),(3,5)].

For each, exhaustive exact checking of all 15 candidate edges in the unrestricted graph gives one unique six-edge optimum

       {03,05,12,14,25,34}.

No same-line nonconsecutive edge is used, so this unrestricted optimum does **not** rely on an edge through another station. Edges 05 and 14 cross properly. Exhaustive checking restricted to the 13 no-through candidate edges still gives this same unique six-edge optimum; imposing plane monotonicity then raises the true optimum to seven. For both examples the DP yields one plane optimum

       {01,12,34,03,14,15,25}.

All these graph rows are checked by the true strict Euclidean comparisons. The full plane count distribution for each stock is four feasible 7-edge graphs, eight feasible 8-edge graphs and four feasible 9-edge graphs; no feasible plane graph with fewer than seven edges. These are actual collinear-stock losses, not an approximation claim for arbitrary input or a lower bound on strictly convex cases.

The exact unrestricted and plane mask enumerations, including the unique optimum and counts, are supplied by a separate verifier.

## 6. Independent exact controls

The main DP replay builds 170 actual two-line stocks with arbitrary positive integer separation, ordered varying heights and ties; 126 have D below a line span, 42 show strict distance ties. It includes 113 banks of signed rational integer prices, 66 with forced edges and 67 with forbidden edges. For every brute candidate mask satisfying the external edge constraints, it compares the local summary validity against direct full strict-navigation evaluation (448,740 exact mask comparisons), and independently finds the exact feasible plane optimum by proper-crossing exclusion. The dynamic optimum matches it in every bank, with 124 feasible recovered actual plane graphs and 46 infeasible instances (five with forced crossing). An additional 200 no-force unit searches find the two explicit crossing-only losses above.

The main replay uses exact integer squared distances and costs, 459,346 assertions. A separate exact full-graph replay enumerates all 15 unrestricted and 13 no-through candidate subsets for both specified six-site examples; it also runs the plane DP and reports every feasible count class separately. This is independent of relying on a generic-position perturbation. The state summary and monotone path proof establish the result for arbitrary input sizes, not just those enumerated.
