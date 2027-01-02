# Critical arc extension and necessary two-sided support in a minimal scalar counterexample

Use the two-sided box count J(S)=N_S(S,S) and its cumulative monotonicity. This note is about pair-consistent three total orders: every distinct pair agrees exactly in one of the three cyclic adjacent pairs of coordinates, with the third coordinate in the opposite direction. Actual strict stage-generic sum-zero scores have this property. No assumption of additivity is needed for the arc extension or graph statements below.

## 1. Every critical arc extends to a double-sided box

Let role r have an arc e from input root p to output root x. Either p=x, or p precedes x in both stages r and r+1 (ordinary endpoint property), and hence x precedes p in the remaining stage t=r+2. Choose any critical arc g of preceding role t active at p's cut (its input ≥p_t, output ≤p_r) and any h of following role q=r+1 active at x's cut (its input ≥x_q, output ≤x_t). Such active arcs exist because the root alone is an ordinary chain of length one. The triple (e,g,h) has coordinatewise overlap:
* g.out≤p_r=e.in,
* e.out=x_q≤h.in,
* h.out≤x_t≤p_t≤g.in.
Its lower corner is componentwise ≤x, and its upper corner ≥p:
* lower at stages r,q,t is (g.out,x_q,h.out) ≤ (x_r,x_q,x_t),
* upper at those stages is (p_r,h.in,g.in) ≥ (p_r,p_q,p_t).
Thus it is counted in J, with actual source witness x and target witness p. The assertion holds for every choice of the two active outer arcs. If x is the global maximum root of stage q, its source set is exactly {x}. If p is the global minimum root of stage r, its target set is exactly {p}. In actual geometry each such box is genuine plane feasible.

## 2. Exact necessary support conditions

Suppose there is a smallest stock S failing J(S)≥n in a hereditary class. Then J(S)=n−1: for any root x, J(S−x)≥n−1 (minimality) and J(S)≥J(S−x) (cumulative monotonicity and witness inclusion). Fix the full arc banks of S but use witness sets S−x on both ends. The count is sandwiched
    J(S−x) ≤ N_S(S−x,S−x) ≤ J(S),
so every counted old box still has both a source and a target after deleting any one witness x. Hence every J box has at least two distinct source labels and at least two distinct target labels. In particular, by Section 1, no critical output label can be the global maximum of its stage, and no critical input label can be the global minimum of its stage. These exclusions are on the opposite extrema from the automatic maximum input and minimum output critical loops.

One root cannot be simultaneously minimum in two distinct stages, nor simultaneously maximum in two distinct stages. For two minima, choose the cyclically adjacent pair of stages r,r+1 in which they occur. Every raw own-cut triple for x (which exists) has previous output at the global minimum x_r and role r output at the global minimum x_(r+1). Such an output arc must be a loop: by the ordinary endpoint property, a distinct input root would have even smaller output, impossible. Thus the role r input is x_r as well, forcing its target set to be exactly {x}. This contradicts support ≥2. The two maxima proof reverses all orders and swaps inputs/outputs (or uses maximum input arcs, which are necessarily loops). A minimum and maximum sharing a root is not excluded by this argument.

More generally, for any subfamily F of counted boxes choose independently for each box either its source set or its target set; their union U satisfies |U|≥|F|+1 for every nonempty F. Indeed removing U as witnesses kills all F old boxes, and cumulative monotonicity bounds the new stock's J by the surviving count. If U is proper, minimality of the original counter gives n−|U|≤J(S−U)≤n−1−|F|. If U=S, the claimed inequality holds since |F|≤J(S)=n−1. This is the hyperforest condition permitting a spanning tree selection of two distinct labels per box (by the elementary hyperforest/Rado lemma stated earlier in the project), for any independent choice of source or target side. It does not imply a common tree for all side choices.

## 3. Connected arc projection subgraph

For each actual root x, its own-cut active arc triples form a nonempty Cartesian product, connected in the Hamming graph changing one arc at a time. For an ordinary pair p→x in role r, the preceding-role active arcs of p are also active at x, because the third score decreases while the role-r input score increases. Similarly the following-role active arcs of x are also active at p. Choose two such common outer arcs. Then the raw products for p and x are connected by changing only role r between a role-r arc active at p and one active at x. Every pair has an ordinary direction, so the union of raw products together with these links is connected. The extension of Section 1 for any individual arc shares its outer choices with a raw triple at p; it connects by changing role r alone. Therefore a connected subgraph of the J-box graph projects onto every critical arc of every role. Any connected distinct-triple family projecting onto g_r values per role has at least g_0+g_1+g_2−2 vertices: order a spanning tree from an initial vertex, and each new vertex introduces at most one new projected coordinate value. This is an unconditional lower bound on J, not the full n-bound.

## 4. Exact controls and scope

Run node check.js. It derives all genuine critical arcs by unit mixed differences of independently computed DP tables and checks the promised two-sided extension for every choice of the two active outer arcs, both extreme implications, and the witness-deletion sandwich.

The integer six-root GP fixture in expected.json has J=7, unchanged upon deletion of any one root. Every source set has size at least 3 and every target set size at least 2. Thus the unqualified claim that some root always has a unique source or target witness, or that some single deletion must reduce J, is false. This is not a counterexample to J≥n or the conditional necessary properties of a minimal counterexample. Its six stage extrema are distinct. An additional argument using the exact budget J=n−1, not just witness redundancy, is required.
