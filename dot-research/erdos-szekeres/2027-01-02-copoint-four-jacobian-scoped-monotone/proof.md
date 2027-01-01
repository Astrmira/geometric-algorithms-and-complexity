# Scoped monotone transport for the cyclic-Jacobian four-root macro

**Status: proved under an additional explicit all-low condition, not for arbitrary center bodies.** This independent addendum to the general volume-only cyclic-Jacobian proof uses an actual injection and avoids smoothing. The construction was proposed in an independent research pass and is here given a direct audit and exact replay. It does not upgrade the unrestricted arbitrary-child cyclic-Jacobian theorem to dominant transport.

Use the true macro 001201211220, with base i∈{0,1,2} the all-two submacro, and center A viewing base i in class i while base i views A in class i−1. Let base body D_i have own extent W_i and successor fiber maximum
   f_i(t)=max{x_{i+1}:x∈D_i,x_i=t} for 0≤t≤W_i, otherwise zero.
All indices modulo 3. Let center body K be downward. The input may be a finite integer downset or compact anti-blocking real body. Suppose every positive a∈K lying inside the own-width box ∏[0,W_i] is *all-low*:
   a_{i+1}≤f_i(a_i) for all i.                      (1)
For example a sufficient condition independent of K is f_i(W_i)≥W_{i+1} for every i, since the fiber functions are nonincreasing. No condition is imposed on center points outside the own-width box.

Use the ordinary all-two base cyclic fiber maps: each base i preserves coordinates i,i+1, and increases i+2 by f_{i+1}(x_{i+1}) (otherwise zero when the successor coordinate lies outside that child's extent). These are actual two-child face sums, mutually disjoint and dominating. Every base image has a low edge i, q_{i+1}≤f_i(q_i), and a high edge i+1, q_{i+2}>f_{i+1}(q_{i+1}). In particular they avoid both all-high and all-low regions.

For a positive center point a inside the width box map it to itself. It is a feasible center-alone vector and all-low by (1), thus disjoint from every base image. For a outside the width box choose the least j with a_j>W_j. Define q successively:
   q_{j+1}=a_{j+1},
   q_{j+2}=a_{j+2}+f_{j+1}(q_{j+1}),
   q_j=a_j+f_{j+2}(q_{j+2}).
This dominates a and q_j>W_j, so f_j(q_j)=0. Consequently **all three** identities q_i=a_i+f_{i−1}(q_{i−1}) hold. Every edge is high since the corresponding a_i is strictly positive. The image recovers its unique original a by subtracting those three fiber values, independent of which outside-width index j was selected. Thus the map is injective across all outside-point branches, and its all-high region is disjoint from the all-low identity portion and the base images.

To verify actual feasibility choose J={i:q_i≤W_i}. Each selected base i can contribute own q_i, plus successor coordinate f_i(q_i) if i+1 is unselected, and set its predecessor coordinate zero. It meets the imposed faces: base i sees the center in predecessor role and every other selected base in that other base's own role. The center contributes a_i on exactly the unselected coordinates i∉J and zero elsewhere, a reduction of its input K point satisfying all its external restrictions. In each selected coordinate the own base supplies q_i. In a missing coordinate the center supplies a_i and its predecessor, if selected, supplies f_{i−1}(q_{i−1}); if predecessor missing this latter value is zero. Thus the sum is exactly q by the three identities. The all-low identity inputs use the center alone. No outside-width argument is used for the inside-box case.

For real compact downward inputs, all fiber functions are measurable and attained. On each of the three least-missing-index branches the mapping is a composition of two coordinate translations along fibers and preserves measure by Fubini; restricting the input branch cannot change this equality because the composed translations are injective. Their outputs are globally disjoint as proved by the explicit inverse. The all-low identity branch and base maps also preserve measure. Coordinate-plane boundaries are null. Therefore the whole tagged mass admits a feasible dominating measure-preserving injection, and every nonnegative coordinatewise-monotone weight is superadditive under the stated condition.

This scoped result deliberately excludes arbitrary inside-box center points that are not all-low. The earlier unrestricted cyclic-Jacobian theorem pays such extra volume by an all-low compensating image which need not dominate its own original input, so neither proof yields unrestricted dominance.

## Independent exact replay

Run node check.js and compare control.json. The checker builds 1,200 exact arbitrary integer base families and constructs center sets satisfying (1), including random outside-width extensions and an alternate sufficient-condition family with arbitrary center bodies. It verifies all 311,194 base mapped points, 39,521 all-low center points, and 53,985 forced-absence center points against the direct full face union, their coordinatewise domination and global disjointness. For all 53,985 forced cases it independently constructs the displayed selected-base/center face sum and checks every forbidden zero and resulting coordinate exactly. There are 391 degenerate base families. All pass. In separate exploratory exact lattice maxflow controls on 10,000 arbitrary input families of the unrestricted cyclic-Jacobian class no dominating-matching counterexample was found; this evidence does not establish that stronger statement.
