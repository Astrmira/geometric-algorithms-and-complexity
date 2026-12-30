# Cycle-intersection turn space, exact collision seed solver, and labeled even-subgraph prefilter

## 1. Setting

Use the previously verified three-cover rainbow matching formulation. The original rows of the proper square cubic inventory are partitioned into three exact dual covers L,R,U of size W=N/3 each. Material IDs are actual edges of the cubic bipartite graph on L,R, each with one physical color u(e) in U. Every color occurs exactly three times. A true target is a PM of L,R with every U count exactly one, equivalently a PM with odd U count at every U row, since a PM selects exactly W actual edges.

Fix a proper factorization of the bipartite graph into three PMs, choose one as reference M_0, and contract it. Name the contracted vertices v by their left endpoints, and call the two non-reference factor colors 1 and 2. Their directed images are two permutations P_1,P_2 on W vertices: a non-reference arc leaves the reference pair of its actual left endpoint and arrives at the reference pair of its actual right endpoint. Distinct physical material and arc identities are preserved, including parallel arcs and loops. The earlier direct turn-branch result reconstructed any mixed alternation cycle by prescribing its turn vertices. The present result represents **all feasible turn patterns as a mechanically computable affine projection**, and handles the remaining collision constraints by a separate exact seed problem.

All claims below are finite mathematical statements on the supplied physical inventory. There is no generic small parameter or universal NP algorithm. C3 proof, C7 independently conceptually checked the affine integration, collision constraints and minimum-cost even-subgraph proof. Prior exact small-rank 2SAT+syndrome source-SCC backend (B4/C4/C7) is credited and reused with an elementary reminder.

## 2. Exact affine turn coordinates of the raw odd chart

Let s_i(v) be the bit selecting the outgoing actual non-reference material of color i at v. Let m(v) be the bit selecting the reference edge at v. Over F_2 the L-row odd constraint is precisely

    m(v)=1+s_1(v)+s_2(v).

The R-row belonging to the corresponding reference pair sees m(v) and the incoming non-reference arc bits s_i(P_i^{-1}v). Its odd constraint is therefore equivalent to

    s_1(v)+s_1(P_1^{-1}v)
      = s_2(v)+s_2(P_2^{-1}v) = t_v.                      (1)

The common bit t_v is the turn bit. When the word is an actual PM, this is one precisely when the selected non-reference path changes color at v; the same affine readout is well-defined on every raw odd L/R word whether or not it is a matching.

Build an ordinary bipartite **cycle-intersection multigraph H**. Its nodes on side i are the actual permutation cycles of P_i. Every contracted vertex v is an edge of H joining its P_1-cycle node to its P_2-cycle node. It has W edges and q_0 nodes, where q_0 is the total number of the two families' permutation cycles. Two different contracted vertices can be parallel edges of H; H has no loops since its node families are separate. At a permutation cycle, summing (1) around it gives zero. Thus the turn set T=(t_v) belongs to the binary even-edge subspace Z(H)=ker ∂_H.

Conversely every T in Z(H) can be integrated. On each permutation cycle (v_0,...,v_{ell-1}) in its directed order choose one seed bit xi_C, set s_i(v_0)=xi_C, and define

    s_i(v_j)=xi_C + sum_{a=1}^j t_{v_a}, j>=1.              (2)

The equation at v_0, omitted from the recurrence, holds exactly because the T sum around the cycle is zero. This includes permutation loops: their one turn bit is forced zero and their seed is free. Equation (2) assigns both non-reference arc vectors; the reference vector follows from the L-row formula. Every L/R odd word is obtained once, since its arc values determine its T and its chosen seed bits. We have proved an affine bijection

    all raw L/R odd words  <->  Z(H) x F_2^(q_0).          (3)

As a check, if H has c components its cycle-space dimension beta=W-q_0+c, so the dimension in (3) is W+c (the expected dimension of the raw bipartite odd chart). This is an actual invertible binary coordinate change, not a true-matching relaxation being asserted tight.

By fixing the initial vertex on every permutation cycle, (2) gives a fixed linear extension in T and xi; on even T it is the exact solution. Let s_ref be the physical U parity defect vector of the reference PM. Let V be the matrix of physical U parity toggle labels of all q_0 pure permutation cycles (both families, without requiring disjointness), and let D be the linear T-readout obtained by integrating with all seeds zero and subtracting the reference word in F_2. D can be calculated by evaluating the linear extension (2) on the W coordinate vectors, whether even or not. The full U parity condition is exactly

    s_ref + D T + V xi = 0.                               (4)

The same formulation allows additional explicitly supplied target-containing affine GF2 equations on actual material bits, for example branch pins, by appending their linear readouts and right-hand sides to (4). In that case V and D are the augmented matrices and s_ref denotes the adjusted residual vector. No such extra pins are inferred without verification.

When (4) is consistent, its affine projection to T is computable by Gaussian elimination (or equivalently quotient by the column space of V). Let d_T be its affine dimension, and r_0=rank V. In the full raw chart, writing d_2=dim_F2 ker A, the exact fiber-dimension identity is

    d_2 = d_T + q_0 - r_0.                                (5)

For a restricted consistent chart replace d_2 by its actual affine dimension. Each feasible T has a fiber of the indicated seed nullity; projection of a dimension d_2 affine space has this identity by rank-nullity. In particular enumeration of all T and then all affine seed solutions, without exploiting any matching structure, is just the usual raw odd enumeration; the algorithmic gain must come from the collision seed backend.

**Important limitation:** in the unrestricted raw chart the all-one material word is always odd. In these coordinates it has both arc-use bits equal to one everywhere, hence T=0, with every pure-cycle seed equal to one. Thus s_ref lies in im V and the raw projected turn set contains 0. It is a linear, not shifted-away, feasible space. A minimum-turn-cost raw parity prefilter alone has value zero, and does not recognize a PM. This fact is kept explicit throughout.

## 3. Exact collision predicates and contraction of turn edges

On fixed T, let a_i(v) be the zero-seed part of (2). Thus

    s_i(v)=xi_{C_i(v)} + a_i(v).

The raw parity equations are not enough to give actual matching feasibility: a raw odd row of size three can have selected count three. At every contracted reference pair, consider its two outgoing arc bits and its two incoming arc bits. By (1) the incoming bits equal the outgoing ones plus t_v (coordinatewise in F_2). The reference bit is already 1+s_1+s_2.

The necessary and sufficient local conditions for both physical L/R rows to have selected count exactly one are:

- if t_v=0, forbid outgoing bits (1,1), a single binary forbidden pattern, since incoming bits are identical and all other possibilities give count one;
- if t_v=1, forbid both outgoing (1,1) and outgoing (0,0), the latter making incoming (1,1). Equivalently require s_1(v)+s_2(v)=1 in F_2.

These conditions also cover actual parallel-reference pairs: the arcs are still distinct material IDs and the local count uses all three physical slots. After enforcing them in every pair, every L/R row has exactly one chosen material, so the word is a PM. Requiring actual U parity then forces exactly one in each U row by weight W. Thus the conditions are sufficient as well as necessary for a true target, not merely for a parity word.

For each turn edge v of H (t_v=1), the XOR equation is

    xi_{C_1(v)} + xi_{C_2(v)} = 1+a_1(v)+a_2(v).            (6)

This is a signed equality/inequality system on the cycle seeds, found directly from the chosen T. On the subgraph H_T of all turn edges and all q_0 nodes, test each connected component by graph propagation (or Gaussian elimination). Inconsistent XOR around a cycle rejects this T. Otherwise one free seed variable per component is enough, with every original seed an affine bit in its component variable. Isolated nodes are included.

The t_v=0 clauses then become explicit 2CNF clauses forbidding particular combinations of two component bits, possibly the same bit. A same-variable clause reduces exactly to unary, tautological, or contradiction. Call the resulting number of component variables h and the formula F. Substitute their affine expressions into (4), obtaining an affine binary syndrome equation

    V_T y = b_T.                                          (7)

Each column of V_T is a sum of original columns of V, since the substitution merges variables with constant offsets. Therefore its rank r_T is at most r_0. Equations (6) are incorporated before (7) and before the 2CNF constraints. Everything is mechanically computable from the fixed turn shape. This merges all turns at once; it does not enumerate all orientation bits of a large turn set or require that T be small.

### Exact seed solving

Two complementary measured regimes are available.

1. Gaussian solve (7); if consistent enumerate its 2^(h-r_T) solutions and test F. This is exact even if r_T is large, when its actual nullity is small.
2. Use deterministic 2SAT plus the known small-rank syndrome source-SCC method. Here are the details to establish its precise application. First solve F by 2SAT. If unsatisfiable reject. Otherwise let y^0 be a satisfying assignment and use flip bits relative to y^0, so the all-zero flip word satisfies every clause. Each clause becomes an implication from one flipped bit to another, a conflict forbidding a pair of flipped bits, a unary ban, or a tautology. Hence feasible flip sets are forward-closed under the implication digraph, contain no conflict pair and avoid the unary bans. Collapse implication SCCs; a selected SCC contributes to the residual syndrome the sum of its members' columns of V_T. In any inclusion-minimal feasible selected set with the desired syndrome, the selected source SCCs (minimal in the chosen reachability/upset) have linearly independent syndrome contributions. If a nonempty subset of these source SCCs summed to zero, deleting just those SCCs would preserve forward-closure (no remaining selected node implies one of them), remove no required syndrome, and create no conflict or unary violation. This contradicts minimality. Thus there are at most r_T selected sources. Every feasible forward-closed set is the forward closure of its selected source SCCs. Enumerate at most r_T candidate sources, take their closures in the full implication DAG, and check the exact syndrome and all conflict/unary constraints. This costs N^{O(r_T)} poly(N), and is complete at that cap.

The proof of the second method is the previously established B4 source-generator argument; the new application is the mechanically obtained cycle-space seed geometry and exact collision clauses. No claim is made about signed flip objectives or arbitrary XOR rank.

Now enumerate the 2^d_T possible turn patterns in the projected affine space of (4); for each use the exact merged seed backend above. There is no need to enumerate each of the W turn bits independently. This gives a deterministic conditional bound

    2^d_T * poly(N) * max_T min(2^(h-r_T), N^{O(r_T)}).

Here the maximum ranges over feasible projected turns whose merge succeeds, with inconsistent branches discarded. For example d_T=O(log N), r_0=O(1) suffices for polynomial running time, and d_T=O(log^2 N), r_0=O(log N) suffices for quasipolynomial time. Large turn sets themselves can be handled, if their affine span is small. Actual accepted words are verified on the complete physical inventory. Exploring every projected pattern and every exact backend makes a complete solver for the supplied target-containing chart; skipping a branch by a computational cap is not a global NO certificate. No general small d_T, r_0, or merged nullity theorem follows.

## 4. Labeled even-subgraph quotient and exact minimum-cost parity prefilter

The projected turn constraints themselves admit an independent graph-theoretic interpretation. Let Q be the quotient of the syndrome output space of (4) by im V. Write bar D_v and bar b for the respective projected labels of each contracted vertex and the residual target. Since T must be even in H, projection of the equations gives precisely

    T in Z(H),  sum_{edge v in T} bar D_v = bar b.           (8)

Equivalently these are even-edge subsets of the cycle-intersection graph with an additive binary label condition. For a general augmented affine bank this target may not be zero. For the unrestricted raw inventory it is always zero as explained in §2.

We can reduce labels to the actual cycle-label span without assuming that Q itself is small. Choose a spanning forest of H and vertex potentials p_z in Q equal to the XOR of original edge labels on the tree path from the component root. Replace each edge label ell_uv by

    ell'_uv = ell_uv + p_u + p_v.

The replacement changes the label sum of no even edge subset, because each vertex has even degree. All forest edges now have label zero. Each non-forest edge's new label is exactly the original label sum of its fundamental cycle. Thus all new labels belong to the span K of cycle labels; let k=dim K, compute a basis and identify K with F_2^k. If bar b is outside K, no even subset can satisfy (8). Otherwise work with these k-bit **gauged labels**. This step matters: the span of original individual edge labels outside the even subspace can be larger than the relevant cycle-label rank.

Give every H edge a nonnegative rational or integer cost w_e (unit cost gives turn cardinality). There is a deterministic exact minimum-cost solution of (8) in 2^{O(k)} poly(input size). Construct the labeled state graph H x F_2^k: an undirected actual edge uv with label ell costs w_e, and permits a transition (u,a) to (v,a+ell) and conversely. Parallel edges are tracked by distinct identities. For each root u, compute Dijkstra's shortest path costs from (u,0) to (u,a) for all a. Taking the minimum over roots gives c(a), the minimum cost of any closed walk in H with label XOR a; c(0)=0 is allowed by the empty walk. An unreachable state has infinite cost. Store predecessor paths for reconstruction.

On the finite label group F_2^k construct a second shortest-path problem, transitions g -> g+a with nonnegative cost c(a). Its distance from 0 to bar b is the exact minimum even-edge-subset cost of syndrome bar b.

For rigor, any feasible even subset decomposes into edge-disjoint closed cycles. Each gives a closed walk with its own additive label and cost, so the group shortest distance is at most the subset cost. Conversely a finite group shortest path provides a list of actual closed walks. XOR all their edge-usage parities. The resulting subset is even at every vertex, has the prescribed XOR label, and its nonnegative total edge cost is at most the sum of the walk costs (repeated edges cancel, never increase cost). Thus the optimum subset cost is at most the group distance. Both inequalities give exact equality, and reconstruct a true minimizing subset. This includes zero-cost edges, disconnected graphs, and repeated labels. Complexity is polynomial in the number O(|H| 2^k) of first-stage states, over all roots, plus a polynomial in 2^k for the second-stage group graph; bit complexity for rational nonnegative costs is ordinary shortest-path arithmetic.

A useful unconditionally valid refinement even when the raw target label is zero is to prescribe one actual turn edge e=1. Work with the gauged labels and remove e from H. Any desired remaining subset has odd endpoints u,v of e and even degree elsewhere, and label bar b+ell'_e. It decomposes into an actual u-v path and edge-disjoint cycles (follow an Euler trail in the component of the odd endpoints and decompose the remaining even edges). Compute shortest labeled paths from (u,0) to (v,a) in H\e, and combine them with the above closed-walk group distances on H\e in the remaining label bar b+ell'_e+a. Add the cost w_e. The same two inequalities prove exactness: XOR one reconstructed path and all closed walks in the deleted graph yields the required boundary and label, no extra occurrences of e; adding e makes it even. Gauging was legitimate for the full even subset including e, and the path boundary is precisely compensated by e's label. If there is no path, the forced-edge branch is infeasible. Searching all forced edges when T=0 is rejected can give an exact lower bound on the minimum nonzero *parity-feasible* turn cost.

This is a **parity prefilter only**. Its minimizing subset need not satisfy the seed collision constraints of §3, so it is not in general the minimum true-matching turn set. One may pass its measured T to the exact seed solver, or use its cost as a necessary lower bound under the specified pins. There is no generic guarantee that the first parity-minimal turn set has a feasible seed. Neither the quotient rank k nor the turn projection dimension is claimed small on all native instances.

## 5. Strict growing connected physical seed-compression carrier

The following short-girth analytic inventory has full raw odd nullity growing linearly, but projected turn dimension and seed syndrome rank equal to two for every size. Moreover the reference factor is not a true target, so solving the projected seed problem is not merely accepting the reference.

### Two local blocks

The first block is the Latin K_{3,3} with physical and old factor colors i+j modulo 3. Use monochromatic factor 0 as reference. Over F_2 write the upper-left 2x2 material bits as a=x_00,b=x_01,c=x_10,d=x_11. The L/R odd equations give

    x_02=1+a+b, x_12=1+c+d,
    x_20=1+a+c, x_21=1+b+d, x_22=1+a+b+c+d.

The color-0 and color-1 odd equations require a+b+c=1 and d=a respectively; color-2 then follows. Thus the actual raw odd chart has dimension 2 and four words: all-one and the three rainbow slope +1 permutations j=i+b' (b' in F_3). This can also be checked directly from the four assignments of a,b. The two non-reference factors become the two length-three permutations after contracting factor 0. If T=0, there are four possible pure-cycle seed combinations before U parity: each of the three old monochromatic PMs and the all-one raw word. Only all-one is U-odd. Hence the projected turn dimension of this fixed block is two, and no nontrivial pure-cycle seed direction survives U parity. Choose the connector material (L_0,R_1), old factor 1. The true target j=i+2 avoids this connector.

Each additional block is a **neutral cube block**, a K_{4,4} minus the diagonal with row and column indices in Z/4. Its three materials leaving i have shifts +1,+2,+3, denoted a_i,b_i,c_i. Their physical U colors are respectively i, i+2, i+1 modulo 4, distinct physical colors for each block. Thus for each of the four colors the three actual materials have distinct left and distinct right endpoints (on the right the respective shifts minus the color offsets are 1,0,2). This is a proper actual three-cover cubic inventory. Choose shift +2 as the old reference factor 0, shift +1 as factor1, shift +3 as factor2.

The L odd equations are a_i+b_i+c_i=1. Substituting b in the R equations at index i+2 gives

    a_{i+1}+a_i = c_i+c_{i-1}.

The U equations at index i+2 similarly give

    a_{i+2}+a_i = c_i+c_{i+1}.

Adding the first equation at i and i+1 and comparing shows c_{i-1}=c_i for every i. Thus all c_i equal a single bit c, all a_i equal a single bit a, and b_i=1+a+c. Conversely all four such words satisfy every raw odd row. The local raw nullity is 2, with two unrestricted pure seed bits a,c. After contracting shift +2, the other two permutations are shifts -1,+1 on four vertices, both single cycles, so every raw odd word has T=0 and both pure seed labels vanish after raw U parity. The three actual local exact targets are precisely the three factor PMs (a,c)=(0,0),(1,0),(0,1); the remaining (1,1) is all-one.

### Chain connection and exact global dimension

Connect the initial K33 block to m >= 1 neutral cubes in a chain. In each cube use the distinct shift+1 edges leaving L_0 and L_1 as left/right connectors respectively. At each adjacent block cut swap the right endpoints of the outgoing right connector and the next left connector, retaining each physical material identity, left endpoint, and original block U color. The first block has just its specified connector. Both swapped edges are factor 1, so the three-factorization remains proper; all reference edges remain within their original blocks. The graph is simple, cubic, bipartite and connected (the local K33 or cube after removing its at most two specified shift-one edges stays connected, and crossing edges connect consecutive blocks). For instance the other two PM edge sets in a cube form the connected length-eight cycle from shifts +2 and +3, so removing two shift+1 edges cannot disconnect it. Physical U color classes remain matchings, because the two cube connectors have distinct local U colors and each changed color has at most one endpoint rewired to another block. K33 has only one connector. Hence there are no duplicate physical scopes and all three supplied actual dual covers are exact.

Every raw odd word on the global graph can be restored blockwise. For any prefix of the chain, sum the actual L/R odd equations within it over F_2. There are equally many left and right vertices, hence even many equations with right-hand-side one. All internal materials cancel in pairs and only the two crossed edges survive; their selected bits must be equal. Restoring each original connector with its own material identity therefore restores the local L/R odd equations, since the edge bit that used to come from the neighboring block equals the actual outgoing original connector's bit. All U rows retain their original block edge identities, so their parity is unchanged. Conversely arbitrary local raw odd words with equal chosen connector bits at each cut give a global raw odd word. This is an exact linear gluing, not only a claim about PMs.

A neutral cube's two connector bits are both the local a. Thus all cube a bits are fixed by the chosen K33 connector bit. Each cube c bit remains independently free. With the K33's two degrees of freedom, the global raw dimension is exactly

    d_2 = m+2, N = 9+12m.

Reference edges stay within blocks. At each contracted reference pair the actual local outgoing/incoming non-reference bits coincide with the corresponding restored local bits: outgoing identities are unchanged and the crossing incoming bit equals the restored connector bit by the cut parity equation. Consequently the global turn vector equals the collection of local turn vectors. It is zero throughout all cube blocks and ranges over the two-dimensional projected space on K33. Therefore d_T=2 exactly, for every m.

In the contracted graph P_1 is obtained by swapping the images of two permutation edges between successively distinct block cycles; each such switch merges the cycles into one longer cycle. Initially this factor is one cycle in each block, so globally it is one cycle. P_2 never changes and retains one cycle per block. Hence q_0=m+2. By (5),

    q_0-r_0 = m,   r_0=2.

For every one of the four possible global turn patterns, the merged seed rank is at most two. The exact 2SAT+small-rank backend of §3 thus takes polynomial time on this whole connected physical carrier, despite the 2^(m+2) raw enumeration cost. The rank statement is about the chosen cycle-projection chart, not a general lower bound on solving this easy structured family.

The designated reference word is not a target: its K33 factor-0 matching is monochromatic. A true target exists by choosing K33's local rainbow j=i+2 and each cube's reference factor (none selects any connector, so cut compatibility holds). More generally an actual rainbow K33 target selecting the unique connector forces a=1 in every cube, which gives the single actual cube choice c=0. The other two rainbow K33 targets avoid the connector and permit two actual cube choices each, independently. Thus the exact global target count is 1+2*2^m. This is consistent with the full chart and gives a strict growing positive control. No high-girth or fixed-gap transfer is asserted.

For illustration, the cycle-intersection graph of this family is connected with W=3+4m and q_0=m+2, so beta=2+3m. Its relevant pure-parity quotient rank on turns is beta-d_T=3m, which is large, despite the small projected turn dimension and seed rank. The two alternative parameters in §§3 and 4 are genuinely different; no universal small quotient rank is implied.

## 6. Fixed exact finite controls

The companion replay checks five predeclared small physical graphs (three previous adjacent-connector chains k=1,2,3; the same-color disjoint-connector chain k=3; the cube), each with all three reference factors. It independently enumerates all raw L/R odd physical words by choosing the four odd patterns in every L row and verifying actual R parities, filters U parity and direct exact physical row counts, and compares the complete integrated turn/seed family. For fixed even T it checks the seed XOR merge, remaining collision clauses, and small-rank SCC-source 2SAT backend against exhaustive seed states.

Counts: 6,672 raw L/R odd words, 144 full raw U-odd words, 81 exact positive word checks (counting repeated reference choices), 796 distinct even turn patterns, 6,672 integrated seed comparisons, 1,614 merged seed states, and 538 rank-2SAT branch checks. For the actual quotient labels with zero, one, or two predetermined material pin readouts, every pin profile was tested under both unit and fixed nonnegative zero-inclusive costs. There are 210 exact minimum labeled even-subgraph comparisons and 210 forced-last-edge comparisons, against exhaustive even subsets. These tests separately check the closed-walk/state-label prefilter, not a claimed matching from every parity solution.

For neutral chains m=1,...,6, the script constructs the actual stock, independently performs GF(2) RREF on all physical rows, enumerates all raw odd words by its actual kernel, verifies exact projected turns and merged seed behavior, and checks the explicit target. The results are:

| m | N | raw nullity | turn dimension | pure seed rank | pure seed nullity | raw words | exact words | successful turn patterns | max merged rank |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 21 | 3 | 2 | 2 | 1 | 8 | 5 | 3 | 2 |
| 2 | 33 | 4 | 2 | 2 | 2 | 16 | 9 | 3 | 2 |
| 3 | 45 | 5 | 2 | 2 | 3 | 32 | 17 | 3 | 2 |
| 4 | 57 | 6 | 2 | 2 | 4 | 64 | 33 | 3 | 2 |
| 5 | 69 | 7 | 2 | 2 | 5 | 128 | 65 | 3 | 2 |
| 6 | 81 | 8 | 2 | 2 | 6 | 256 | 129 | 3 | 2 |

The reference word is verified non-exact in all six cases. These finite checks are independent controls of the exact algebra and the analytic growing carrier in §5. No raw inventory or new high-girth lift was examined. The constructive algorithm remains conditional on its actual projected dimension and seed parameters.
