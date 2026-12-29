# The conflict-tree contour block theorem, its transversal Hall consequence, and a real multi-contact obstruction

## Result and exact scope

Take any actual plane signed B5 network with no direct old-old wires and an old clique X. Form the literal incompatibility graph F on its q distinct contacted actual physical poles (negative requirements). For every edge of F choose one actual hidden-only conflict path witnessing its sign incompatibility. Suppose that for every nontrivial connected component of F the union of its chosen paths is a **tree**. This holds in particular if the whole physical hidden graph (matching edges and hidden comparison wires, no old contacts) is a forest.

Then, after contracting each conflict tree in the actual plane drawing, the old contact spokes at its hub can be partitioned into at most as many cyclically consecutive color blocks as there are distinct contacted poles in that component, with each block a set of mutually compatible required literals. This is the contour block theorem. Distinct F-components give disjoint geometric hubs.

If in addition every old word has **at most one direct contact literal in each connected component of F**, the colored-hub clique theorem from b5-cluster-full-hall applies and gives the full Hall inequality |X|<=q. Both the tree hypothesis and the one-contact-per-component hypothesis pass to any subfamily: its conflict routes are selected from the original trees, and its connected literal components can only split, not merge. Thus this restricted class satisfies Hall for all old subsets, yielding n<=q<=2t.

**Essential limitation.** For general forest hidden networks an old may contact two compatible literals belonging to the same non-cluster F component. Contracting its conflict tree can give that old incidence spokes in multiple independent color blocks. The single-color-per-old-per-hub hypothesis of the colored-hub lemma then fails. We give below a real planar two-pair pure-poset K3 example where the greedy contour partition has two blocks and no choice of one representative block per old preserves the three clique conflicts. It is not a counterexample to global Hall itself and must not be used to claim it settled. In particular the unrestricted forest 2t theorem remains unproved in this packet.

## 1. Geometric conflict trees and actual contours

As in b5-hall-six, each literal p denotes its required negative sign, and a conflict p-q in F admits a signed implication path bar(p)→q. We use a hidden-only physical version of the path, starting at the actual pole p with its matching edge, alternating actual comparison wires and matching edges, and finishing at actual pole q with its matching edge. If p and q are mates, use that matching edge alone. These paths can be chosen simple: an individually feasible signed starting literal cannot reach both signs of a hidden coordinate along a path, since that would make it infeasible.

For each F-component, the union of selected paths is connected because the pair endpoints of its connected literal graph are joined by those routes. Components of F have all cross requirements compatible, so two selected conflict paths for different components cannot share a coordinate (same/opposite literal intersection creates a forbidden cross-component incompatibility), and cannot visit another component's contacted poles. Thus the assumed conflict trees are mutually disjoint in the actual plane drawing. Every contacted pole within a nontrivial component occurs in its tree; the tree's leaves are all contacted poles because the tree is a union of paths whose endpoints are contacted poles. If a vertex of this union were a nonterminal leaf, any selected path containing it would have to end there; otherwise that path would supply two distinct incident edges.

Keep the old contact spokes and these trees, discarding other physical hidden edges for the contraction argument. Contracting a plane tree to a vertex gives a well-defined cyclic rotation of all contact spokes of its contacted poles, obtained by taking the contour (oriented boundary) of a small regular neighborhood of the tree. The contour traverses each tree edge twice, once in each dart direction. Old spokes at a contacted pole occur at that pole's incident corner sectors in the cyclic contour according to the original rotation; a contacted pole can appear at several corners if it is an internal tree vertex. A contacted *leaf* has one such corner, so all of its spokes occur together in one consecutive contour run.

A trivial one-literal F-component is already a singleton hub and has one block; the following argument is for a nontrivial tree.

## 2. Greedy independent blocks and the matching-dart budget

Fix a conflict tree T with q_T distinct contacted poles. Start the cyclic contour sequence just before the contiguous run of contact spokes of some contacted leaf p0. Read every old contact spoke in contour order (repetitions of a pole are allowed). Greedily maintain a linear block of mutually compatible required literals: append the next spoke if its pole is compatible with every literal in the current block, otherwise finish the block and start a new one with this spoke. Give each block its own color. Every block is F-independent; each is explicitly consecutive in the cyclic rotation (the first and last may meet at the chosen cut, which does not spoil any individual block's contiguity).

Let b be the number of blocks. For each of the b−1 greedy resets, the first spoke v of the new block is incompatible with at least one spoke u of the preceding block; choose any such witness u. Associate to this reset the forward contour interval from this occurrence of u to this occurrence of v. Intervals of successive resets have disjoint interiors: the end of the previous interval is the first spoke of the next block, and the start of the latter interval is a spoke inside that next block. They may share a single spoke endpoint but cannot share an edge dart traversal.

By the tree hypothesis, the selected physical conflict path between u and v is exactly their unique simple path within T. Every edge on that path occurs as at least one dart in the associated contour interval. To see this, delete any such edge e. Its two connected pieces contain respectively u and v. The contour segment from the one endpoint spoke to the other must transition between these pieces, which can happen only by traversing one of the two boundary darts of e in this interval. Since reset intervals are dart-disjoint, a given tree edge can thus participate in the conflict paths for at most two resets.

For each contacted pole p that is an endpoint of a reset path, that path contains its mandatory matching edge e_p (as its first/last physical edge). Therefore p itself can be an endpoint of at most two reset paths: each such interval consumes a distinct dart of the same e_p. This remains true if two contacted opposite poles share e_p (a reset involving both counts once for each endpoint but still no more than two reset incidences for either pole).

The initial contacted leaf p0 appears in just one contiguous contour run, at the very beginning. All its spokes are mutually compatible with one another and hence lie in the first block. It is never the initiating target of a later block reset, and can be selected as the earlier witness of at most one reset (the boundary ending the first block). Its reset-endpoint count is therefore at most one, rather than two. Every reset has two distinct incompatible endpoints. Summing the endpoint counts gives

    2(b−1) <= 2(q_T−1)+1 = 2q_T−1.

The left side is even, so b−1<=q_T−1 and b<=q_T, as desired. This is an exact physical dart argument, not a bound on color change of the normalized positive/negative types. In particular a naive two-type recoloring of a noncluster tree can have too many transitions (the example below already shows why independent-compatible blocks are the right object).

The greedy proof does not require pure signs: it uses only the actual matching edges, the selected conflict tree, and literal compatibility of its marked poles.

## 3. Conditional Hall consequence (the needed incidence hypothesis)

Contract all disjoint F-component trees. Any true incompatibility pair belongs to one component and its two literals cannot cohabit an independent color block, so their old spokes receive different colors. The old clique's every pair of traces is incompatible; by majority pair consistency this gives an incompatible pair of direct contact literals, one from each word. Thus after contraction the pair has a common hub at which it has different-color spokes.

**If every old word contacts at most one literal of each F-component**, the contracted old/hub graph is simple bipartite and one incidence per old-hub has exactly one color. The independent blocks are consecutive around each hub, and their total count over all components is at most q. Apply the general colored-hub plane clique lemma from b5-cluster-full-hall to get |X|<=q. (It uses actual map-clique classification and the common-hub, one-outsider, and three-main-hub color-transition proofs.) Restricting to any old subfamily retains this condition, and the selected original paths still form connected acyclic unions in every new literal F-component. Hence Hall's theorem gives a matching of all old sites to distinct directly contacted physical poles in this restricted tree setting. In particular n<=2t.

If the one-contact-per-component condition is omitted, the same contraction can give parallel old-to-hub incidences with different block colors. The resulting multicolor old object is not the simple colored-hub witness of the lemma. It is invalid to select one representative color per old without proving all pair demands remain covered. The following example demonstrates this concretely.

## 4. Actual two-pair plane K3 with impossible representative selection in the greedy blocks

Take two hidden variables x1<=x2 with pure normalized comparison. The physical hidden graph is the path of four actual poles

    0=x1^− -- 1=x1^+ -- 2=x2^− -- 3=x2^+.

Edges 0--1 and 2--3 are matches; 1--2 is the unique comparator wire. The feasible bank on the two coordinates is {(0,0),(0,1),(1,1)}. Add three old labels 4,5,6 with direct contacts

    C=4: {0},       trace {(1,1)};
    B=5: {1,2},     trace {(0,1)};
    A=6: {3},       trace {(0,0)}.

Thus each is feasible, the traces are pairwise disjoint, and the exact signed projection of these three old vertices is K3. The literal incompatibility graph on four contacted actual poles has edges 0--1, 0--3, 2--3, hence one connected component. B directly uses the two compatible literals 1 and 2 in that same component. The whole hidden graph is a forest (indeed a path).

The actual plane graph has seven vertices and seven edges. One oriented sphere certificate has face boundary walks

    (1,2,5,1,0,4,0),
    (2,1,5,2,3,6,3).

Every dart is used once, the cyclic links are single cycles, and 7−7+2=2. The triangle 1--2--5 separates the two attached end branches in this embedding. This is a literal physical example, not merely an abstract possible order.

Its hidden-tree contour of contact spokes, starting at literal leaf 0, is

    0, 2, 3, 1.

The greedy independent-block rule gives exactly two blocks

    block I  = (0,2),
    block II = (3,1).

Each is compatible (normalized identical requirements), and the two boundary turns represent true conflicts. Thus old C has only block I, old A has only block II, and old B has one spoke in each block. If selecting block I for B, the pair B,C becomes same-colored at the only contracted hub and loses its required conflict. If selecting block II instead, B,A loses its conflict. There is no representative-color assignment from these greedily obtained blocks preserving the K3. Both possible representative choices fail. One could refine the partition into more blocks for this simple example, but a general refinement/representative theorem within the q-literal budget has not been established; the example explains why the present greedy theorem alone doesn't prove it.

For comparison, the same four-pole hidden path with markers entered at every tree corner (rather than this specific old-spoke placement) has contour sign-type sequence alternating 0,1,0,1,0,1 and hence six normalized-type blocks despite only four distinct literal poles. This is another reason one must use independent compatible blocks and the matching-dart argument, not merely color by bit type.

## 5. Replay

The replay independently generates 6,900 signed comparison forests up to 24 paid pairs, with arbitrary comparison signs on tree edges and random contacted literals, computes each literal conflict relation from complementary signed reachability, forms the actual conflict route subtrees, and samples plane rotations. Across 19,616 nontrivial conflict tree components (98,495 marked poles) it verifies 201,460 contour darts, 152,590 marker occurrences, 86,767 greedy blocks, 67,151 reset pairs, 95,161 interval dart-disjointness checks, and 134,302 endpoint matching-dart checks. Every source/target matching edge lies in the corresponding contour interval, endpoint incidence bounds hold, and the maximum blocks/poles ratio is exactly one. These random checks are only controls; the unbounded theorem is the direct greedy/dart proof.

It also reproduces the explicit two-pair counterexample as a full physical plane sphere, verifies 14 original darts and seven vertex rotations, checks the three actual sign traces and all nine ordered overlap conditions, extracts the actual contour from the rotation, and tests both possible single-block representative assignments for old B: zero survive.

**Scope.** Conflict-tree contour block decomposition is valid for arbitrary signed actual plane networks with tree route unions. Its Hall consequence requires one direct literal per connected conflict component for each old word. The planar single-outsider/three-hub colored theorem does not license choosing representatives for a multicolor old word. The real counterexample exhibits that loss even in a two-variable pure-poset forest. Stricter old-aware block refinement or a different treatment of multicontact forest words is still needed for unrestricted pure-poset or forest 2t.
