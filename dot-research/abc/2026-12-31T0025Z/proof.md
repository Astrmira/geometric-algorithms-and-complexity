# B5 ordinary graph block-cut decomposition and shared old-copy cost

## 1. Structure and exact formula for arbitrary H

Continue in the original free-placement actual-pole planar model with arbitrary direct old-old permission set D subseteq E(H). Use the universal nonstar core normal form. Let \mathcal B be the ordinary undirected graph blocks of H (maximal vertex-biconnected edge subgraphs, with a bridge treated as a two-vertex block; isolated vertices have no edge block). Their edge sets partition E(H). Distinct blocks intersect in at most an old articulation vertex; the usual block-cut incidence graph is a forest.

For a block B and M subseteq V(B), define g_B(M) as the minimum number of paid pairs in a plane core skeleton on the old labels V(B), that

* has exact old projection B,
* has only nonstar paid coordinates, and direct old-old wires precisely its residual edges outside the nonstar-bank union,
* has every residual edge outside D incident with some label in M.

Here D is restricted to the edges of this B, and the old-copy pairs for M are *not counted or inserted* in g_B. If there is no such plane skeleton write g_B(M)=infinity. This local function does not assume any prescribed cyclic order of the incident edges at an articulation old vertex.

Then the exact global minimum budget is

    t_opt(H,D) = min_{C subseteq V(H)} [ |C| + sum_{B in mathcal B} g_B(C intersect V(B)) ].      (BC)

In particular physical realizability of H is equivalent to that of each ordinary graph block. This is not an assertion that their minimum paid costs simply add: the same old-copy pair at an old articulation may serve all its incident graph blocks, and is counted only once by |C|.

## 2. Why the paid core separates by ordinary graph blocks

Every simple four-cycle is contained in one ordinary graph block. The square-edge equivalence classes (edges connected by successive common four-cycles) therefore lie entirely within ordinary graph blocks, because a chain joining four-cycles uses common edges, and distinct ordinary blocks have disjoint edge sets. In the universal normal form every nonstar bank lies in one such square-edge class. Every physical paid-core comparison joins coordinates of one same square-edge class, hence also of one ordinary B. The old contacts of those paid coordinates belong to the old endpoints of that class's edges, hence to V(B).

Thus the physical core graph of the global normal-form skeleton decomposes into pieces assigned to \mathcal B. Each piece contains all nonstar private paid vertices and internal comparisons of that block, its actual old contact wires, its old labels V(B), and the residual direct old edges of that B. These pieces share only their old articulation labels; no hidden comparison joins distinct ordinary blocks. A private paid pair and each of its actual poles belongs to a single piece. Any old-demand reach mediated by hidden nodes lies wholly within its own piece, because old positive labels cannot be internal targets of an ongoing path and old negative labels have no outgoing arc; paths cannot concatenate into another piece through a shared old articulation. Consequently each piece considered by itself has the same nonstar predecessor banks and realizes exactly B, with direct wires exactly its own residual edges. If the global physical skeleton is plane, each piece is plane as a subgraph.

Starting with any feasible physical realization, apply the universal normal form to obtain its core plus a shared old-copy set C covering every residual edge outside D, with no more than the starting paid count. Restricting to ordinary blocks as above produces feasible candidates for each g_B(C intersect V(B)). The sum of these core pair counts is at most the original nonstar count, counted exactly once across blocks; |C| is counted once globally. This proves the lower-bound direction of (BC).

## 3. Gluing local physical skeletons exactly

Conversely take a global subset C for which all g_B(C intersect V(B)) are finite, and choose minimum local skeletons for these finitely many pieces. Pick a plane embedding independently for each. We can form a plane embedding of their disjoint private physical vertices with common articulation old vertices identified, using the block-cut tree.

The elementary geometric fact is that two plane graphs with exactly one specified vertex in common can be placed in one plane graph, identifying that single vertex and preserving each graph's own cyclic order of incident edges. View the embedding of the child graph on the sphere and choose any face incident to its specified vertex as the exterior face. The child has an embedding in a small disk whose boundary meets that vertex at the designated attachment point, with its other vertices and edges in the disk interior (the old contact corner at the chosen exterior face provides its outside). In the parent's embedding take a small free sector between consecutive darts at the shared vertex, disjoint from all other edges/vertices, and place this child there by a local topological placement. Keep the parent's rotation order and the child's internal rotation order; their two incidence lists at the identified vertex are concatenated in that sector. If the parent vertex is isolated there is a full disk available. Iterating finitely along the block-cut forest glues all pieces; distinct articulation old labels stay distinct. For disconnected H place the component drawings in disjoint disks.

Equivalently this standard one-vertex planar-sum embedding follows by concatenating the two cyclic rotation lists at the common old vertex: at most one face is joined, V becomes V_1+V_2-1, E becomes E_1+E_2, and F become F_1+F_2-1, giving sphere Euler two for connected pieces. No fixed old placement or cross-piece cyclic-order requirement was part of the model. This gluing would not be a valid argument for arbitrary prescribed old rotations or multiple shared vertices; those are intentionally outside this step.

The glued actual-pole graph contains the original private nonstar matching edges, all their same physical sign rotations, and exactly the residual old wires of its block pieces. Its old projection is H, not a larger graph: every local edge is realized, and every directed path from one old source to an old sink stays in one piece if it uses any hidden vertex; a direct old edge is already one original H edge. Thus sharing old articulation labels creates no new reach between labels from different pieces. Exact continuous projection follows from the literal extension theorem.

Finally introduce one paid leaf-copy pair z_i,-z_i for every i in C, replacing the old embedded vertex by positive z_i, transferring ALL its incident wires from every incident block to z_i and attaching the original y_i via the wire y_i-z_i<=0. This is one local actual two-edge tree path at the shared old vertex, not one copy per piece. Since in every block all residual unpermitted edges meet C, every remaining direct old-old wire after these transfers is in D. The continuous projection argument is unchanged: designated old values w_i=z_i or y_i satisfy H, with y_i<=w_i; conversely choose all copies exactly y_i and lift the glued skeleton. Thus the cost is exactly |C| plus the sum of local nonstar pair counts. It proves the upper-bound direction of (BC).

For feasibility alone, if every block is realizable under its local permission subset, each admits a finite g_B for some M by the normal form, hence g_B(V(B)) is finite. Take all old vertices in C and glue as above. Conversely the global realization's local pieces plus old copies give valid realizations for each block. (The same conclusion holds if local copies are chosen more economically.)

## 4. Bounded ordinary block-size finite-menu reduction and exact tree recurrence

Let d=max_B |V(B)|. For a fixed local block B of size d_B, if g_B(M) is finite it can be minimized within a bounded core inventory independent of every other block and the full graph size. If d_B<4, no nonstar bank exists. Otherwise the local terminal-contact compression theorem and the core incidence minor bound give at most (3d_B-7)(d_B-2) paid core pairs in a minimum local skeleton: each connected core component may be reduced on its own contact labels to C(l_i), without changing that component's full old reach or residual edges and retaining the rest of the physical local graph. Hence a strictly larger core cannot minimize g_B(M). Sum the l_i-2 incidence bound among d_B old labels, exactly as in the finite square-contact menu corollary. This argument preserves the fixed condition that the local residual edges outside D be hit by M; it does not need to change M.

Enumerate finite simple signed physical inventories on |V(B)| old labels and at most this many private paid pairs, retaining all matching edges, verifying actual-pole planarity, exact old projection B, nonstar-only paid pairs, and residual direct-edge condition. For each inventory and each M subseteq V(B), test whether M hits the local residual unpermitted edges. Taking minima computes the finite table g_B or certifies infinity; this is a bounded finite menu depending only on d. Plane testing and literal reach here occur only at the stated local size. No general efficient optimization claim is needed for arbitrarily large blocks.

For clarity, take the bipartite incidence forest with one node for EVERY old vertex and one node for every ordinary edge block, joined when the old vertex belongs to that block. This is the usual block-cut forest with its additional non-articulation vertex leaves. An isolated old is a singleton component node. Root each tree at an old vertex. Each old vertex node v has copy bit x_v in {0,1} and pays x_v. Each block node B has the cost factor g_B({v in B:x_v=1}). Equation (BC) is precisely the minimum over these binary variables of the sum of node costs.

The exact bottom-up recurrence is

    A_v(x) = x + sum_{child blocks B} F_B(x),

    F_B(x_parent) = min_{bits x_w of its child old vertices}
                   [ g_B({parent old if x_parent=1} union {w:x_w=1})
                     + sum_{children w} A_w(x_w) ].

At a root old vertex minimize A_root(0),A_root(1); sum over disconnected trees. In the recurrence an infinite local table entry simply excludes that choice. Every shared articulation copy bit is one old-node bit and its unit cost is paid exactly once. Each block recurrence has at most 2^(d-1) assignments per parent state; the incidence forest has exactly |V(H)|+#edge blocks-#components edges. Thus, after the finite bounded-size geometric menus, the combination work is linear in the size of this forest with a factor depending only on d. In particular this gives a genuine exact parameterization by *ordinary block size*, independent of the total number of distinct old neighborhoods. It applies to the B5 plane signed demand geometry defined here, not to an unrestricted universal solving claim.

If local costs are known by specialized formulas (for example square-free block, K_{2,r} block), those tables may be substituted directly; the recurrence itself is unchanged.

## 5. Strict sharing example

Take two old four-cycles sharing only one old vertex v, and two additional pendant old leaves u,w attached to v by separate bridge edges. No direct old-old wire is allowed. The independent minima for the two ordinary four-cycle blocks are one paid pair each (a complete K2,2 split tree), and the independent minima for the two bridge blocks are one pair each. The sum of isolated block minima is therefore four. But using a single old-copy pair at articulation v serves both bridge demands at one unit; the two square gadgets require two more pairs, making three in total. This is plane by the one-vertex gluing and copy-tree construction.

The lower bound of three follows directly from (BC) or the square-split formula: if both squares have core gadgets, the bridge residual edges require at least one shared old-copy pair; if just one square has a core gadget, the other uncovered four-cycle needs at least two old-copy labels; if neither has a gadget, the residual graph has a matching of three edges (one non-shared edge in each square and one bridge edge), requiring at least three old-copy labels. This exact example demonstrates that ordinary block minima do not simply add, and that sharing one physical old-copy pair across different blocks is an essential part of the composition formula.
