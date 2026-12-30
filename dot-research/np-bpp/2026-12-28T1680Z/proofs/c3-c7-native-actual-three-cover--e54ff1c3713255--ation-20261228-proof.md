# Direct mixed-cycle turn branches for colored bipartite perfect matchings

## 1. Statement and relation to the rotation method

Keep the supplied three exact dual covers L,R,U of a proper square cubic physical inventory, with W=N/3 rows per class. The actual material IDs are the edges of a cubic bipartite graph G on L,R, carrying physical color equal to their U owner. Every U color occurs three times. An actual perfect matching M contains W selected physical material IDs, and is an exact-one material word iff its U parity syndrome

    s(M)=1_U + sum_{e in M} e_{u(e)}                          (1)

is zero in F_2^W. This follows because all U counts are then odd and their sum is W, forcing each to equal one. All accepted outputs are checked in the original physical rows.

Fix a proper 3-edge-coloring of G into actual PMs M_0,M_1,M_2 (successive Hall matchings). Its factor colors are kept distinct from the physical U colors. The earlier C3/C7 rotation-branch theorem compares complete three-factorizations, branching on vertices at which the local permutation is a nontrivial 3-cycle, then propagating transpositions. This addendum bypasses a full factorization and branches on the turns of the **target perfect matching alone**.

For one chosen reference factor M_t, contract each of its W edges, retaining distinct actual material identities on the other two factors. Identify a contracted vertex by its left endpoint, and direct every non-reference edge from its left endpoint's contracted vertex to its right endpoint's contracted vertex. Call the two remaining factor colors 1,2 for this discussion (relabeling only the factor colors). Each color forms a permutation of the contracted vertices, since it is itself a perfect matching of G. Denote the permutations P_1,P_2 and retain each unique actual outgoing edge identity. Parallel arcs and loops are permitted; an arc loop is a genuine non-reference material parallel to a reference edge.

The result is an exact and mechanically obtainable conditional search. It can have polynomial cost even when every target-containing full factorization requires linearly many rotation vertices relative to the selected initial decomposition. The analytic strict short-girth family in §5 establishes this distinction. No universal turn-rank/nullity bound is asserted. C3 proof, C7 independent conceptual PASS; credit the earlier rotation and actual colored-matching mothers.

## 2. Exact contraction and forced mixed routes

Any perfect matching M is equivalent to a vertex-disjoint union of directed simple cycles of non-reference arcs, with the old reference edges selected at every unused contracted vertex. For a selected non-reference arc leaving v, the reference edge at v cannot be selected. Its right endpoint must instead be covered by exactly one incoming non-reference arc. Conversely a kept reference edge blocks all non-reference incoming and outgoing edges at that vertex. Thus non-reference arcs are selected with each vertex having indegree=outdegree in {0,1}, and the finite directed graph is a union of disjoint cycles. The converse gives exactly one actual perfect matching after backfilling the unused reference edges.

A used contracted vertex is a **turn** when its incoming selected arc and outgoing selected arc have different factor colors. A cycle with no turn is an entire permutation cycle of one of P_1,P_2. All other cycles contain turns. The number of turns on any one cycle is even, since switching two colors around a closed circuit must return to the initial color.

Specify the exact set T of turn vertices and the outgoing color c(v) in {1,2} for each. The incoming color is necessarily the other one. The forced routes are obtained as follows.

- Starting at each v in T, traverse the prescribed outgoing arc of color c(v), then continue along that same permutation, until reaching the next vertex of T, at which the route stops. Every intermediate used vertex is straight because its name is outside T. If no different turn is met, the permutation eventually returns to the start; such a route arrives in the wrong color and is rejected.
- Check that every arrival at a designated turn has the opposite color from its prescribed outgoing color. Track the actual arcs and their endpoints. Reject any duplicate outgoing or incoming arc assignment at a vertex, interior-route intersections, or any mismatch of the prescribed turn types.
- At the end check that every vertex used by these routes has precisely one incoming and one outgoing selected arc, with turn status exactly its membership in T. This also detects a turn without an arrival, a repeated arrival, and path conflicts. All traversals need no more than W steps per starting turn; at every step the relevant arc identity is unique.

If these checks succeed, the forced arcs form vertex-disjoint directed cycles containing all and only the designated turns. They are the unique union of mixed cycles for any perfect matching with this turn profile: from a turn until the next turn the color cannot change, and the permutation fixes the entire route. Any additional cycle in such a perfect matching has no turn. It therefore must be an entire permutation cycle of P_1 or P_2 that avoids every vertex used by a forced mixed route.

There is a genuine baseline PM M_base: select these forced mixed cycles and keep reference edges everywhere else. List all entire single-color permutation cycles avoiding the forced vertices. Each of the two families is internally disjoint. Additional choices are precisely vertex-disjoint sets from both families, i.e. independent sets in their explicit bipartite intersection/conflict graph. Choosing them switches away from the reference edge on each of their vertices and selects their designated non-reference arc. This is an exact description of **all** actual PMs having the specified turn profile; it does not require completing any one of them to a full proper 3-edge-coloring.

When T is empty, the description is simply the familiar two-family choice of disjoint pure Kempe cycles. The strict class below requires a nonempty but constant-size T.

## 3. Exact physical parity backend

For each admissible pure cycle C on contracted vertices, let d_C be the physical toggle vector of its old reference edges together with the new arcs of its specified factor color. Define v_C in F_2^W as the actual physical U color-count parity vector of this material list. There are q candidates, let V=[v_C] have rank r. For any disjoint selector z,

    s(M)=s(M_base)+V z.                                    (2)

Actual vertex-disjointness guarantees each underlying selected edge and excluded reference edge is treated consistently. Overlapping physical U colors cause no problem for the XOR equation. The selected word has exact physical weight W. Thus the previous exact two-family parity backends apply:

- solve (2) with a zero right-hand-side syndrome by enumerating at most r selected cycles, since any inclusion-minimal feasible independent selector has linearly independent labels (removing a nonempty zero-XOR subset preserves disjointness and the target syndrome);
- or Gaussian solve the affine equation Vz=s(M_base), enumerate its 2^(q-r) binary solutions if consistent, and check the explicit conflicts.

Every candidate pure cycle contains a non-reference edge of its color which belongs to no other candidate among either family, so the physical toggle map is injective. A zero-label toggle combination preserves L/R parity (each cycle's material list does), as well as U parity. Thus q-r <= dim_F2 ker A, without assuming that this raw nullity is small. This is a measured restricted-space nullity, not the full affine syndrome rank of all PMs.

Enumerate all T with |T|<=tau and two outgoing labels per turn. The direct search costs N^{O(tau)} times the chosen conditional backend. For fixed tau and fixed r, or fixed tau and q-r=O(log N), it is polynomial on branches for which those caps hold. For tau=O(log N) and either r=O(log N) or q-r=O(log^2 N), it is quasipolynomial on a target-containing branch satisfying the cap. Search all three possible reference factors if desired. If no target is found after applying parameter caps, only absence in the fully explored profiles is certified, unless a separate proof covers all remaining profiles. In particular this is not a general NP solver, or a gap-NO classifier based on failing a cap.

## 4. Relation to full-factorization rotations and orientation choice

Fix a target PM M, a reference factor M_t, and any proper three-factorization containing M as new factor t. Compare its local permutations to the old factorization. At a contracted reference pair for which the reference edge stays in M, both endpoint permutations fix old t and hence are never rotations.

At a mismatched reference pair, let i be the old factor color of the selected outgoing target arc and j that of the selected incoming target arc. At its left endpoint, the local permutation sends i to t; at its right endpoint, it sends j to t. Each endpoint has only two possible permutations under that condition: the transposition with t, or the 3-cycle that sends the specified color to t. In the transposition case the old reference edge (old t) receives the specified incoming/outgoing arc's old color; in the rotation case it receives the other non-t color.

These two values of the old reference edge must agree at the endpoints. If i != j (a turn), exactly one endpoint is a rotation; if i=j (straight), both endpoints are transpositions or both are rotations. Consequently for every target-containing full factorization its number b of rotation vertices is

    b = tau(M) + 2 a,                                      (3)

where a is the number of straight mismatched reference pairs at which both endpoints rotate, and tau(M) is M's turn count. This proves tau(M)<=b with the same parity. The preceding direct procedure needs no enumeration of the extra rotations. Formula (3) holds also for a non-reference parallel edge at a contracted loop, which is a straight one-cycle.

A useful separate diagnostic: if the reference PM and a comparator M are supplied but we can change the initial orientations of the two factors on the complement of the reference PM, the optimum turn count over those orientations is an exact signed binary pair objective. The reference complement is a union of even cycles, each with two alternating color assignments. Introduce one swap bit x_C per such cycle. At a mismatched contracted vertex, its selected outgoing and incoming target materials lie in two specified complement cycles C,D (possibly the same one) and have old binary labels a,b among the two non-t colors. The turn indicator after the choices is

    a XOR b XOR x_C XOR x_D.

If the cycles coincide the terms x cancel, giving a constant contribution. Thus minimizing the number of turns for this fixed comparator is exactly minimizing the number of violated signed pair equalities on explicit cycle-swap bits, with constant terms and repeated-edge weights counted. This is a signed Max-2-LIN / cut objective, not a general polynomial algorithm or a way to acquire the unknown M. It explains how alternative decompositions can influence the branch parameter.

## 5. A growing strict physical separation: two turns, no residual cycles, but linear rotations

Start with k disjoint copies of K_{3,3}, indexed h=0,...,k-1. Index left/right vertices inside each block by 0,1,2 and assign the physical U colors u=i+j modulo 3, separately for each block. The old factor colors are these same Latin labels 0,1,2 within each block (matching the labels across blocks, not identifying the physical U rows). The old factor t=0 has three edges in each block. Designate two distinct, disjoint edges of this factor as connectors:

    left connector e_l=(L_0,R_0);
    right connector e_r=(L_1,R_2);
    third old-0 edge e_z=(L_2,R_1).

For each adjacent pair h,h+1, swap the right endpoints of e_r in block h and e_l in block h+1. Keep each actual material identity, its left endpoint, its original physical U owner, and its old factor color. The two swapped edges are both old factor 0, so at every actual vertex one edge of each factor remains.

The result is a connected simple cubic bipartite graph on 3k vertices per shore, with N=9k distinct material edges. Removing the two disjoint designated edges from a block leaves it connected, and the new cross edges connect the chain. Every physical U color is still a matching of three actual materials: colors 1 and 2 stay local. For an interior block the two moved color-0 edges go to distinct neighboring blocks on the right side, while its third is local; at an end at most one of these is rewired. Their left endpoints are unchanged and distinct. This ensures the three distinct physical row classes give a proper cubic square inventory with no repeated material in a row or repeated row scopes. Each material has one row in each class, so all three dual covers are explicit and exact.

Take the local rainbow matching j=i+2 in every block. It avoids both designated connectors and contains the third old-0 edge. Since those unmatched connectors are the only rewired edges, the union remains an actual perfect matching and selects one material per block-specific U color; it is a true legal target.

Contract the old factor-0 PM as reference, naming a contracted vertex by its left endpoint L_{i,h}. The target's non-reference arcs are exactly one mixed directed cycle:

- from L_{0,h} targeting R_{2,h}, the old factor color is 2; its contracted head is L_{0,h+1} if h<k-1 (because the swapped old reference partner of R_{2,h} is the left connector of the next block), and L_{1,k-1} at the last block;
- from L_{1,h} targeting R_{0,h}, the old factor color is 1; its contracted head is L_{1,h-1} if h>0, and L_{0,0} at the first block.

Hence this directed cycle advances through all k L_0 vertices at old color 2 and returns through all k L_1 vertices at old color 1. It has exactly two turns: L_{0,0} and L_{1,k-1}. The two-turn branch forces this entire length-2k cycle. All remaining vertices are L_{2,h}, which keep their old reference edges. Each of their two non-reference outgoing arcs goes to a contracted L_0 or L_1 vertex, since its right endpoint is R_2 or R_0 in its block. Both are already forced. Therefore there is **no remaining whole pure permutation cycle avoiding the forced mixed route**, so q=r=q-r=0 on this branch. The baseline itself is the true target. Enumerating all two-turn profiles costs polynomial time in N and necessarily finds an exact target on this whole growing physical family.

In contrast, starting from the given all-minus monochromatic decomposition, every target-containing proper factorization needs at least 2k rotation vertices. The reason is the local sign obstruction of the mother proof, which also applies with these disjoint same-color connectors:

- Every prefix cut has exactly two crossed edges, one in either left-to-right direction. An actual PM uses both or neither because the prefix has equally many left and right vertices. Consequently both have the same factor color in every proper three-factorization, and local restoration is possible.
- On each restored original block, the product of the signs of its three PM permutations is invariant under Kempe moves: swapping a two-color alternating cycle multiplies both signs by the same factor. A global Kempe move restricts, after restoring cut edges, to a union of such local alternating cycles, since the two edges of any crossed cut always share a factor. This preserves every block's product sign separately.
- With Latin physical colors i+j in K_{3,3}, the old monochromatic factorization has sign -, and any factorization containing a local rainbow PM has sign + (the rainbow permutations are precisely j=i+b, all even; its complement is a single six-cycle). The actual U counts of a global PM in any block coincide with those of its restored local PM because cut selections agree and actual edge identities/owners are retained. Thus every global rainbow target yields local rainbow matchings in all restored blocks and forces all local signs +.
- With zero rotations in a restored block, its local change from the old factorization is a union of disjoint transposition Kempe cycles and preserves its sign. To change - to + it needs at least one rotation, and the changed-edge support in the block has degrees 0,2,3 at identity, transposition, and rotation vertices respectively. The handshaking lemma makes its number of odd-degree vertices even, so there must be at least two rotations per block. Restoration does not alter the endpoint permutations because both old and new factor colors agree at each crossed cut.

This proves b>=2k for every target completion relative to the chosen old factors. No target PM can have zero turns, for the zero-turn procedure is a set of disjoint pure Kempe cycles and can be applied as simultaneous or sequential Kempe moves, which would preserve the local minus signs. A turn count is even, and the exhibited target has two; the minimum is exactly 2 for all k. Thus the direct PM search gives a genuine polynomial backend here, even though the preceding full-factor rotation branch parameter is linear. It does not claim that all initial decompositions are this bad, or a lower bound on arbitrary solvers.

For completeness the local sign patterns can all be realized also with the present same-color disjoint connectors: in a - block the two designated connectors belong to the same factor, in a + block they belong to distinct factors. Choose the connector factor colors successively along this path of blocks, relabeling the local factor representatives to match the preceding cut, then carrying its right-connector choice to the next block. Thus every prescribed sign pattern is realizable though, unlike the prior adjacent-connector chain, the cut colors need not be fixed identically for all patterns. The strict separation argument requires only the old all-minus factorization (all cuts factor 0), not a fixed cut palette for all other factorizations. The family is short-girth; no log-girth transfer or fixed-gap lower bound is stated.

## 6. Predeclared independent exact finite controls

The companion script independently enumerates all actual PMs by left-vertex DFS on nine fixed small proper inventories. Four are the earlier adjacent-connector chains k=1,2,3,4; one is the cube graph K_{4,4} minus the diagonal with fixed actual U color classes; four are the new same-color disjoint-connector chains k=2,3,4,5. For every raw PM and every reference factor, it extracts the true turn profile and compares the forced route plus disjoint residual selector reconstruction with the full empirical profile family. The actual U XOR labels and exact row-count verifier agree. It independently computes minimum rotation counts by alternating each target's complement, confirming (3). For sizes W<=6 it enumerates all arbitrary turn profiles and checks the acceptance decision against the exhaustive PM catalogue.

The fixed results include:

| Control | N | PMs | Rainbow PMs | Minimum target turns | Minimum target rotations |
|---|---:|---:|---:|---:|---:|
| adjacent chain 1 | 9 | 6 | 3 | 2 | 2 |
| adjacent chain 2 | 18 | 20 | 5 | 2 | 4 |
| adjacent chain 3 | 27 | 64 | 8 | 4 | 6 |
| adjacent chain 4 | 36 | 208 | 13 | 4 | 8 |
| cube | 12 | 9 | 3 | 0 | 0 |
| same-color chain 2 | 18 | 20 | 5 | 2 | 4 |
| same-color chain 3 | 27 | 68 | 8 | 2 | 6 |
| same-color chain 4 | 36 | 232 | 13 | 2 | 8 |
| same-color chain 5 | 45 | 792 | 21 | 2 | 10 |

There are 4,257 raw PM/reference-factor projection comparisons, 2,455 distinct turn profiles, 4,257 exact disjoint-selector/syndrome checks, 4,698 arbitrary turn branches of which 4,585 reject, and 4,257 rotation-turn comparisons; 987 comparisons have strictly fewer turns than rotations and 55 of those are true physical rainbow targets. Each same-color chain verifies directly the exhibited mixed cycle of 4/6/8/10 forced vertices and q=0, with the indicated target exactness. The growing strict result is analytic in §5, not an extrapolation from the small cases. No raw stock was used.
