# Refined projected-matroid interaction graph: exact switching criterion for submodular owner-rank optimization

2026-12-28, Graph/C4/NAV. Pure rational represented-matroid algebra. Extends the earlier fixed-anchor bridge ownership SFM theorem from bipartite anchor-group graph to an intrinsic finer graph. Also gives a necessity statement for the particular ordinary submodular method under binary re-encoding, not a complexity lower bound.

## 1. Refine each local rank by its represented matroid components

Use the exact earlier ownership setting: actual row matrix T full column rank, actual anchor basis identity, supplied disjoint anchor groups I_i. Assign every singleton-footprint row to its unique group (never worse). Each remaining actual bridge j has nonzero footprint J_j of groups and must own in one of these groups (outside assignment never better). The uncapped intrinsic core cost is sum_i rank_Q of projected row vectors T_{j,I_i} for bridges touching i but owned elsewhere.

First assume EVERY bridge has exactly two touched groups. For each i, form the represented matroid on actual incident bridge IDs H_i with nonzero vectors T_{j,I_i}. Obtain its finest direct-sum components by selecting one basis of its span, linking each nonbasis row to all anchor basis rows with nonzero coordinates in its unique expansion. These connected components give spans in direct sum, by the basis argument in the previous common-pivot note. In particular, for ANY selected projected row subset X subset H_i,

  rank_i(X) = sum_{C component of H_i} rank_{i,C}(X intersection C).

Components of zero span are absent since incidence requires nonzero projection. The graph construction is exact polynomial rational Gaussian elimination; no hidden basis needed. Different actual bridge IDs remain distinct ground elements, including proportional vectors (then in same parallel component).

Define a refined interaction multigraph G*: each vertex is a pair (i,C) of anchor group and one of its local projected bridge matroid components; each actual bridge row j is an edge between the two vertices containing its two endpoint projections. Those endpoint groups are distinct, so no loops (parallel edges possible). Original group graph may be nonbipartite even when G* is bipartite, since a single group can split into multiple vertices.

Suppose G* is bipartite, verified by graph traversal. Color its vertices L,R. Choose A subset of all actual bridge IDs to own at L endpoint; other bridges own at R endpoint. Note ownership is still at the actual group of that endpoint; the component vertex simply identifies which projected rank bank is affected. The exact objective is

  f(A) = sum_{v in L} rank_v(H_v minus A)
       + sum_{v in R} rank_v(H_v intersection A).

Each term is ordinary submodular on the actual bridge ground set (rank of fixed projected vectors under restriction, or its complement). Hence exact value-oracle SFM finds the optimal owner assignment over ALL assignments respecting supplied anchor groups, even if original group graph nonbipartite. Construct actual partition and minimum core as before. No residual rank cap or coordinate-size constraint is optimized.

## 2. Exact necessity for making this objective submodular by bit switches

For the uncapped pair-footprint problem, fix ANY binary encoding of owner choices, one bit x_j per bridge. Complementing x_j is the only allowed change of encoding (exchange its two owners). At each incident refined vertex v, membership of row j in the unowned projection bank is either x_j or 1-x_j. Call the sign + or - accordingly. At opposite endpoint of a bridge these signs are opposite by definition.

We prove: if the total core cost as a set function of the chosen binary variables is ordinary submodular, then all incident signs must be identical within each refined local matroid component. It is enough to check membership signs of pairs of elements belonging to a common fundamental circuit in the basis used for that component. If such a pair e,f has opposite signs at v, choose the set S of other unowned rows at v equal to the fundamental circuit C minus {e,f}. This is possible by independent assignments to all other actual bridge bits. A fundamental circuit consists of a nonbasis element and exactly the basis elements with nonzero coefficients in its basis expression, and is minimally dependent. Hence r(S+e)=r(S)+1, r(S+f)=r(S)+1, r(S+e+f)=r(S)+1, giving mixed difference

  r(S+e+f)-r(S+e)-r(S+f)+r(S)=-1.

Under opposite membership signs exactly one binary variable is reversed, so the mixed difference of the local objective in x_e,x_f is +1 at these other fixed bits. For every other refined component, its contribution to this mixed difference is zero unless both rows are incident there. Since each bridge has only two endpoints, any other component containing both is their other common endpoint vertex (parallel edges in G*). At that other vertex the individual signs of BOTH rows are reversed from the first vertex; in particular they still have opposite signs, so its rank mixed difference is nonnegative after the one-variable reversal. It cannot cancel the strictly positive contribution. If the rows' other endpoints lie in different refined components they contribute no mixed term even if those components belong to the same anchor group, because rank was decomposed exactly as a sum.

Thus the total mixed difference is positive at some assignment, violating submodularity. We conclude every pair in a common fundamental circuit has the same sign in a submodular encoding. Fundamental-circuit incidence connects precisely each local component by its construction; hence the sign is uniform over each refined vertex. Since each bridge reverses sign between endpoints, the uniform signs supply a bipartition of G*. Isolated vertices cause no restriction.

Together with section 1, this gives the exact equivalence:

  there is a per-bridge binary switch encoding making the total uncapped owner-rank objective submodular
  iff G* is bipartite.

The argument permits parallel bridge edges and arbitrary rational local dependencies; no sign cancellation is assumed away. It is only a characterization of this particular ordinary submodular formulation under binary complements, not a claim that any other exact optimization, auxiliary-variable projection or general reduction is impossible. It does not apply to the capped objective (which can fail submodularity even for two groups, previous note).

## 3. Strict rational triangle control

Let anchor basis be a,b,c,d (four actual identity rows). Groups are I_1={a,b}, I_2={c}, I_3={d}. Add three actual rational row vectors j_12=a+c, j_23=c+d, j_31=d+b. The original pair footprint graph is a triangle. Local group1 projections a,b are independent and belong to different singleton matroid components; group2 projections both c form one rank1 parallel component; group3 similarly both d. The refined graph is the path from the a component of group1 through group2 and group3 to the b component of group1. It is bipartite.

Isolating all bridge rows would charge ranks 2+1+1=4. Every ownership instead charges each bridge at one of its endpoints. The refined endpoint projection ranks are all rank1, so each component charges 1 iff at least one incident row is unowned there. Minimum total cost is 2: no one vertex contains all three edges of the path, so cannot charge only one; charging the two middle vertices is feasible, e.g. own outer edges at their outside group1 endpoints, and own middle edge at either middle endpoint. Exact SFM obtains a cost2 solution. Thus the refinement strictly extends the original-group bipartite method, without requiring any hidden rank threshold. This is a pure rational four-dimensional finite control, not a native physical inventory.

## 4. Measured exceptional ownership enumeration with exact rank offsets

Allow arbitrary footprints J_j for a finite measured exception set X containing all bridges with footprint size>2 and optionally some pair-footprint edges. Before branching, compute each local projected matroid component on its FULL incident bank (including X). Draw the refined graph of the NONEXCEPTIONAL pair edges on these full projected-component vertices. Require this graph bipartite. This property is mechanically testable for any supplied X; no generic small X.

Enumerate all actual owner assignments to exceptions j in X, each from J_j. There are product_{j in X}|J_j| choices. For each refined local component v, let F_v be the fixed set of exceptional projected vectors unowned there. Its total rank contribution is exactly

  rank_v(F_v union Y_v) = rank_v(F_v) + rank_{v/F_v}(Y_v),

where the second rank is represented modulo span(F_v) by Gaussian elimination. This quotient may make some live projections zero or further split dependencies; neither affects rank submodularity. Crucially the local direct-sum decomposition computed on the FULL bank remains valid for all fixed + live subsets. Contracting fixed vectors within each precomputed component cannot introduce dependencies joining different original direct summands; we need not assume arbitrary contraction across a smaller previously computed bank preserves its components.

The remaining owner variables each join two retained refined vertices with opposite colors, so the branch cost is fixed sum_v rank_v(F_v) plus the same sum of contracted rank/complement-rank functions as section 1, exactly submodular. Solve by SFM and take the best exception assignment. This gives a complete exact algorithm over ownership respecting fixed anchor groups in time (product footprints of X) poly(input), conditional on the verified bipartite remaining graph. For pair exceptions each footprint factor is2. No generic small exceptional set or efficient optimal exception acquisition is asserted; if graph remains nonbipartite this backend alone is UNKNOWN. The if-and-only-if statement of section 2 concerned the original all-pair objective before exceptions, not this mixed-footprint class.

All results use genuine represented-rank arithmetic and the earlier exact intrinsic minimum orthogonal core identity. No generic favorable anchor grouping, small objective, bounded residual rank or solver theorem.
