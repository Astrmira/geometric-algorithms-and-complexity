# Conditional attainable shore syndrome affine hulls, centered hidden cut width, and exact filtered packet DP

2026-12-28. B4 with C3/C4/C7 adjacent-method credit. This is an exact algorithmic addendum to the earlier local pair-closed GF(3) packet / maximum-overlap tree theorem. It does not assert a universal width bound, and the finite controls below are abstract verified group-algebra/additive-menu controls, not new raw cubic inventories.

## 1. Exact additive tree menu model

Use a verified packet family U_i in the stable GF(3) affine character quotient Q from the parent theorem. Each U_i contains the common unit q_0. It is pair-closed in the verified degree-two product quotient. Its normalized simultaneous left eigenmenu M_i is finite and explicit, with at most dim(U_i) states; actual represented character values have already been restricted to ±1. Use every actual material readout in at least one individual packet if an exact physical solve is intended. For partial coverage, use precisely the paid physical row union from the parent theorem.

Choose any tree T on the packets, initially the maximum-overlap spanning tree if desired. Adjacent menu states must agree on U_i∩U_j. The tree identifications H in the direct sum A=⊕_i U_i are spanned by the pair differences (u in i, -u in j) for actual adjacent overlaps. The addition map A→Q' = span_i U_i has kernel K containing H. Put B=A/H. Choose a basis of K/H, dimension δ, and actual representatives k_1,...,k_δ in A. Evaluating the i-th component of each representative on local state σ_i gives a syndrome vector g_i(σ_i)∈GF(3)^δ. For a tuple satisfying every adjacent equality, the total syndrome G(σ)=Σ_i g_i(σ_i) vanishes if and only if the tuple descends to a functional on Q'. This is the previous exact hidden-syndrome formulation. No assumption of independent packet spans is made.

The methods here apply more generally to any explicit tree of finite menu states, arbitrary specified adjacent compatibility tables, additive vectors over GF(p) (fixed p), and target total zero. They also apply after deleting any number of local states or allowed adjacent pairs by other target-safe methods. To handle an arbitrary fixed target total t rather than zero, subtract t from one node's contributions. We state the proofs for p=3 and target zero.

For an oriented edge i|j, let L_{i|j} be its i-side component. For each local state σ_i, let A_{i|j}(σ_i) be the exact set of attainable syndrome sums over complete assignments on that side, with endpoint state fixed and respecting every internal edge table. The set is empty if that state is deleted or has no compatible side extension. Define

G_{i|j}(σ_i)=aff(A_{i|j}(σ_i)),

where aff(empty) is indicated separately by an EMPTY flag, not treated as a vector space. For a nonempty affine hull, retain an exact offset and a basis of its direction subspace, all over GF(3). Let

H_{i→j}(σ_j)=aff( ⋃_{σ_i ~ σ_j} G_{i|j}(σ_i) ).

Empty terms contribute nothing to the union.

The elementary identities are

aff(⋃_a S_a)=aff(⋃_a aff(S_a)),
aff(S+T)=aff(S)+aff(T) if S,T are nonempty.

For the second equality, choose s_0∈S,t_0∈T. The direction span of S+T contains every (s+t_0)-(s_0+t_0) and every (s_0+t)-(s_0+t_0), and is contained in their sum. The offset is s_0+t_0. A sum with any empty factor is empty. These facts give the exact recursion

G_{i|j}(σ_i) = g_i(σ_i) + Σ_{k∈N(i)\{j}} H_{k→i}(σ_i).                  (1)

For a leaf, the sum is the singleton zero. Deleted state means EMPTY. The reason (1) is exact, rather than a relaxation of an already relaxed recursion, is that fixing σ_i leaves its tree child assignments mutually independent. The attainable side sums are the actual Minkowski sum of child attainable unions, plus g_i. Taking affine hull commutes with these operations. Inductively every message in (1) is precisely the affine hull of the corresponding attainable set, although the attainable set itself may be exponentially large.

Compute all directed messages in polynomial field arithmetic by a postorder and a preorder pass, or by separate rooted passes for every edge if simplicity is preferred. Taking a union hull needs only the offsets and direction bases of the input hulls. Taking a Minkowski sum concatenates direction bases and adds offsets. Gaussian elimination bounds every basis size by δ. The number of nodes, edges, menu states and explicit compatible pairs bounds the number of such operations polynomially. No search through GF(3)^δ occurs.

## 2. Exact target-safe pruning and effective global syndrome rank

For each nondeleted state σ_i, its full-tree conditional attainable hull is

g_i(σ_i)+Σ_{k∈N(i)} H_{k→i}(σ_i).                                        (2)

If (2) is EMPTY or excludes zero, no true zero-syndrome assignment can contain this state. Delete it. For each currently compatible adjacent pair σ_i~σ_j, the exact full-tree conditional hull is

G_{i|j}(σ_i)+G_{j|i}(σ_j).                                                (3)

Again, the two sides are independent after their endpoint states are fixed. If (3) is EMPTY or excludes zero, delete that pair from the compatibility table. If a node has no remaining state, the system is infeasible. Recompute messages and repeat until there is no deletion. Simultaneous deletions are valid since each individual deletion is necessary for every solution of the previous model. There are at most the initially explicit number of states and pairs deletion rounds, and each round is polynomial. In a full target-necessary packet chart this yields an exact NO only if a contradiction really results. Failure to delete is not certification of feasibility.

The affine hull F of the total attainable syndromes, over every tree-consistent tuple in the current model, is obtained by taking the affine union of (2) over the states at any root. If F is EMPTY or excludes zero, exact NO. Otherwise F is a linear subspace. Let r_eff=dim(F). Mechanically choose a linear map P:GF(3)^δ→GF(3)^{r_eff} injective on F, for example the pivot coordinate restriction of a direction-basis matrix. Replace each local contribution by P g_i(σ_i). For every tree-consistent tuple, G(σ)∈F, hence G(σ)=0 iff P G(σ)=0. This yields exact global dimension compression, including r_eff=0. It does not assert that the true targets' syndrome hull was inferred from actual target samples: F is computed from all compatible tuples, irrespective of total zero. After additional deletions recompute the hull and compress further if useful.

The projection is also consistent with the edge filters below. If σ_i~σ_j is allowed and its two original side hulls are G_L,G_R, then G_L+G_R is contained in F, by (3). Therefore for x∈G_L and y∈G_R, P x=-P y implies x+y∈F and P(x+y)=0, hence x+y=0. In particular P(G_L) ∩ -P(G_R) = P(G_L ∩ -G_R), with empty sets handled separately. Projection cannot create spurious matching sums across an allowed fixed pair by merging two totals differing outside the original zero set.

## 3. Cut-filtered exact DP, potentially far below δ

For each allowed adjacent pair define the affine filter

J_{i,j}(σ_i,σ_j)=G_{i|j}(σ_i) ∩ (-G_{j|i}(σ_j)).                           (4)

If it is EMPTY, the pair is impossible, equivalent to the zero exclusion in (3). Otherwise its cardinal is exactly 3^{dim J}. Measure w as the maximum dimension over nonempty filters, in the chart/tree actually used. The outer endpoint states are part of the interface; the width does not hide their enumeration.

Root the tree. A child-to-parent message is now an exact list of attainable CHILD syndrome sums, indexed by both endpoint states, and containing only sums in (4). Each stored sum has an actual backpointer or exact count of side menu tuples realizing it. At a leaf add that leaf's contribution, then filter. At an internal node take compatible child menu states and actual attainable sums from the child messages, add them and the local contribution, and filter for the chosen parent state. At the root require total zero without a parent filter.

No hull point is ever inserted as an attainable sum merely because it lies in a hull. Every entry is produced by actual compatible child assignments. Conversely, every globally feasible tuple is present: on each edge its true child sum has the opposite true outside sum, hence is in (4). Induction through the bottom-up DP retains it. This proves exact decision, witness reconstruction and counting of tree menu tuples. A full covering packet family with uniquely specified local states as restrictions of a global functional gives the corresponding global functional count; if a noncanonical physical backfill permits extra choices, this is NOT automatically the full raw physical word count.

For high-degree trees, before measuring w, replace a vertex by a path or binary tree of copies of the SAME explicit menu. Require identical states across copy edges and put the original syndrome contribution on one copy, zero on all others. Distribute the original incident edges among copies. This replaces each original tuple by exactly one expanded tuple and keeps its total syndrome. The expanded tree has degree at most three and polynomial size. Recompute the hulls and w there. It is not assumed that the old measured width persists through a bad choice of expansion. Alternatively use sequential accumulation with separately measured intermediate filters.

Each directed message has at most 3^w distinct sums per compatible pair; there are polynomially many explicit pairs. At a degree-three node, a product of at most two child sum lists costs 3^{2w} times the explicit menu enumeration factor, then exact vector addition, table lookup, and affine membership. Integer counts have polynomial bit length in the explicit input since there are at most the product of all menu sizes possible tuples. Runtime poly(input)·3^{O(w)}. The initial dimension δ may be linear or larger in local rank and is not in the exponent. A mechanically measured w=O(log² N), with polynomial explicit packet acquisition, gives a deterministic quasipolynomial solver for this packet-gluing subproblem; w=O(log N) gives polynomial time. Full physical solution or paid near backfill then requires the original theorem's actual coverage checks. No generic small w is claimed.

### 3.1. A rank upper bound intrinsic to a packet cut

This supplements, and may be weaker than, the conditional hull calculation. It explains why total δ alone need not be the relevant parameter.

For tree cut L|R at edge i-j, first quotient by tree relations internal to each shore. Write B_L and B_R for these two tree amalgams; write W=U_i∩U_j. Each local U_i injects into its tree amalgam: remove a leaf, where the single identification matches a common subspace injectively, and induct. Thus B=B_L⊕_W B_R, the quotient of their direct sum by (w,-w), w∈W; both shore maps into B are injective. Put Q_L=Σ_{l∈L} U_l and Q_R=Σ_{r∈R} U_r as actual subspaces of Q'. Let K_L=ker(B_L→Q_L), K_R=ker(B_R→Q_R). These embed as disjoint subspaces of the global hidden kernel K_B=ker(B→Q'): their intersection is in W, whose map to Q' is injective. Dimension subtraction gives

dim K_B - dim K_L - dim K_R = dim(Q_L∩Q_R)-dim W =: c_L.                  (5)

Take an auxiliary basis of K_B beginning with bases of K_L,K_R. Lift the first group to direct-sum representatives supported on L, the second on R. A compatible left-side assignment evaluated on a representative of K_R contributes zero; right-side assignment on a K_L representative likewise. Therefore the direction spans of the two conditional side syndrome hulls annihilate K_R and K_L respectively, in dual coordinates. The direction of their intersection, when nonempty, annihilates K_L+K_R, hence has dimension at most c_L.

The conclusion holds for the original chosen hidden basis and representatives. A hidden basis change is invertible. Changing a representative by an internal tree relation evaluates to zero on every side-consistent assignment for its own shore; if the relation is on the crossing edge, its left or right part evaluates to a constant for fixed corresponding endpoint state. Therefore conditional direction subspaces are merely transformed by the invertible basis change, while offsets may change by endpoint-fixed vectors. The same bound applies to the projected filters of §2 by the exact-intersection identity there. For equality-copy expansion, regard each copy as the same U_i and its identification as its full space. The amalgam and hidden quotient remain unchanged, and (5) applies to each new measured cut.

Thus an exact certified upper bound is

w ≤ max_{cut L|R} [ dim(Q_L∩Q_R)-dim(U_i∩U_j) ].                          (6)

All ranks use actual packet subspaces, not an inferred semantic graph. This is the natural hidden (non-adhesion) interaction rank, not the global hidden cycle rank. The conditional hull width can be strictly smaller because actual local menus and endpoint fixing are stronger than linear span data. The previous C3 owned-label syndrome cut-rank and B4/C4/C7 exact interface group DPs are the adjacent generic backend; the new element is exact **attainable conditional affine hull** acquisition and target-safe state/pair and rank filtering, plus this specific packet quotient bound. No claim of a complete acquisition of a good tree is made.

## 4. Strict scalable abstract character packet control

Here is a group-algebra control showing that even when the parent theorem's maximum-overlap hidden δ grows arbitrarily, exact cut-filtered DP may remain polynomial. It is not a new physical cubic compiler.

For each of m independent GF(2) three-dimensional blocks take four distinct nonzero character labels a,b,c,a+b+c. Their signs χ_1,χ_2,χ_3,χ_4 on a phase assignment have product +1. Add the verified GF(3) affine relation

χ_1+χ_2+χ_3+χ_4=0                                                         (7)

per block. On sign vectors this is exactly two plus and two minus, six states. Indeed the possible integer sums are -4,-2,0,2,4, of which only zero vanishes mod 3, and every exact-two pattern has product +1. The product phase chart realizes every product of these six-state patterns.

Take Q to be the span of the constant and the local character readouts modulo (7). Its dimension is 3m+1, and it injects as actual affine functions on the exact support. To see there are no additional affine linear relations on the support, fix all other blocks. A linear combination of the four local signs constant on the six patterns must have constant zero by global complement of the block (2 invertible), and all four coefficients equal by comparing two plus-pairs differing in one index. This gives only (7) locally. Vary the blocks independently to prove the global statement. Consequently a stable symmetric-square product quotient that uses exactly these relations and actual frequency collisions has no extra quotient killing Q, since evaluation on the verified support preserves every imposed relation.

Use local packets U_i=span(1,χ_i), one for each of the 4m labels. Each is pair-closed by χ_i²=1 and has two normalized eigenstates with χ_i=±1. No two distinct actual label seeds can lie together in a pair-closed packet inside Q. For two in the same block their product is a nonconstant even function under block complement; an affine function of the local signs is constant plus a part odd under complement, and if even must be constant. The pair product takes both signs among six exact-two patterns. For distinct blocks the product changes sign under complement of each separately and has nonzero mixed difference under two independent complements (its mixed difference is 4 χ_iχ_j, nonzero mod 3). An additive affine function on the blocks has zero such mixed difference. Thus in both cases the product is genuinely not in Q on the true support, which precludes a product-quotient identity into Q. This validates distinct maximal pair-seeded packets in this abstract bank; it does not preclude other noncharacter-seeded packets.

Every pair of distinct packets overlaps exactly in the unit. Every spanning tree has maximal total overlap 4m−1. Thus δ=8m−(4m−1)−(3m+1)=m. Choose the path ordering with blocks contiguous. The hidden relation basis can be exactly the m equations (7), with each local contribution its sign to its block coordinate. All assignments of local signs are initially permitted by the tree. The full attainable syndrome hull is all GF(3)^m: each independent block can change its sum by a nonzero value, holding other blocks fixed. So the effective global rank remains m before and after pruning. Every single sign and every adjacent pair of signs can extend to exact-two within its block (or independently across two blocks). No unary or pair pruning can remove anything.

For a cut between blocks, the two shore direction spans have no common active block coordinate, so w=0 there. For a cut inside a block at most that block coordinate appears on both shores, hence w≤1. At a middle cut of a four-label block, one endpoint fixed on each shore and one additional free sign on each side generate a full affine line in that common coordinate; both sides can have cancelling sums and the filter dimension is one. Thus w=1 for all m≥1. A polynomial exact count of the 6^m global tuples follows (and can be computed directly from block factorization in this control). This is a strict width/δ separation, not a hard family.

## 5. Additional controls and honest boundary

A fixed path of m menu nodes b_i∈{0,1}, hidden dimension m−1, with contributions b_i(e_i-e_{i−1}), where e_0=e_m=0, has zero total exactly when all b_i are equal. Conditioning either adjacent mismatch makes the corresponding hidden coordinate b_i-b_{i+1} a fixed nonzero independent of all other choices. Edge-pair pruning removes both mismatch pairs on each edge, no node state. Thereafter the global hull is {0}, effective rank zero and width zero. Both constant tuples survive. This is an abstract additive-tree example, not a locally reconstructed raw packet chart.

Conversely, pairwise and unary hull exclusion is not complete even at small width. In GF(3), consider four sign labels ±1 and hidden equations q_3=q_1+q_2, q_4=q_1−q_2. All four projective coefficient lines in GF(3)^2 are distinct; any prescribed signs on any two labels admit a unique unrestricted GF(3) extension. Unfixed labels' affine hulls are the entire GF(3) line, so every node or adjacent-pair conditioned attainable syndrome hull contains zero (take any tree with unrestricted compatibility). The global hull also contains zero. But for q_1,q_2∈{±1}, one of sum and difference is zero, hence no all-nonzero assignment. Exact filtered DP rejects. This distinguishes a necessary affine pruning test from a true semantic decision.

Companion standalone exact path replay (no raw data or actual physical row sampling) uses GF(3) Gaussian bases, affine union/Minkowski sums, both-direction endpoint passes, exact state/pair deletions and reachable side-sum tables filtered by opposite attainable hull, and independently brute-forces every original tuple for the fixed controls. Four-label blocks m=1,2,3,4: δ=r_eff=m, w=1, no deletions, maximum 4 distinct live table entries across endpoint states, counts 6,36,216,1296 vs 16,256,4096,65536 tuples. Equality chain m=3,5: 4/8 pair deletions in one round, r_eff=0, w=0, exact count 2 (8/32 brute tuples). Four-projective-line no-Boolean: no deletions, global rank 2 containing zero, w=0, exact count 0 (16 brute tuples). The replay's path state table may aggregate a union over next-endpoint states because all such actual suffix choices are still checked; its count is not summing duplicate tuple witnesses merely for lying in more than one opposite hull.

## 6. Actual measured status and limitations

The root's independently acquired N2115 raw GF(2)/GF(3) chart has stable affine quotient dimension 173, global multiplier algebra only constants, 408 actual labels including zero-frequency unit, and 235 rank-three pair-closed packet scopes covering all labels. Root reported maximum-overlap tree with every one of 234 edges overlap dimension 2; hidden total δ=235·3−234·2−173=64. This is a **measured δ**, not a measured conditional width w. No actual conditional hull computation, deletion, solve, or low width is claimed by this worker. Formulae (1)-(6) specify the next exact test, with no enumeration of 3^64 before the test. The conditional width may remain large, and full menu compatibility and actual physical checks remain mandatory. A raw NO inferred only from failure to find a small width is invalid.

Other branches, partial packet coverage and accepted typed high-girth repetitions have exactly the scope of the parent theorem; no new high-girth sample or compiler transfer is claimed. If only part of the physical rows is covered by a verified packet solution, reconstruct actual carried binary labels, extend the linear functional as authorized, clamp only uncovered physical labels, and pay the actual row union and legal trim as previously proved (D≤2P). This is useful only if the measured payment is below the promise threshold. This abstract width theorem independently does not prove a universal quasipolynomial or BPP algorithm.
