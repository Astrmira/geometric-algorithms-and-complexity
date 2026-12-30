# Complete classification of arbitrary circular orders for the apex-over-path demand

## Theorem

Take m>=1 distinct path old roots P_1,...,P_m and one old apex Z. Demand the graph H consisting of every Z--P_i and every P_i--P_(i+1), and no other path-vertex edge. Prescribe **any** circular old-site order in the actual signed-pole one-disk model, with arbitrary hidden comparisons and no new direct old-old comparisons.

Rotate the order to start at Z and read the remaining m old sites linearly. The following is the exact feasibility classification:

- For m=1,2,3 every order is feasible.
- For m>=4 the order is feasible if and only if, up to reversing the path labels, it is the natural path order P_1,...,P_m with either or both of the adjacent pairs at its two very ends optionally exchanged. When m=4, exchanging both ends is forbidden. When m>=5 all four endpoint-swap choices are feasible.

Thus only the natural order and its endpoint swaps/reversals are possible, not arbitrary noncrossing permutations of the path. In every feasible order the unrestricted minimum paid price is the same:

                        t_min = floor(m/2)+1.

For the isolated single vertex Z (m=0) price is zero. The result is analytic. The previously proved natural-order exact price is a special case; its lower for m=4 is strengthened below from a specific alternating-crosscut contradiction to a physically cofacial theta obstruction independent of old order.

## 1. Necessary endpoint order

Use the actual signed path property: for two demanded pairs with four alternating old endpoints their physical witnesses must meet in the disk; a shared paid coordinate forces two cross conflicts between the endpoint pairs, one for each opposite sign (see b5-circular-apex-induced-path-exact-price-proof.md, Section 1). Therefore two disjoint induced-path edges cannot have alternating boundary endpoints, because their four endpoints have at most one cross edge in the path graph.

Consider a demanded path edge U--V, with U before V in the linear old order after Z. Any other old vertex W strictly between them has its demanded Z--W route crossing U--V (the four endpoints alternate). Sharing a paid coordinate forces W to conflict with one of U,V. Its only path-neighbors are its immediate predecessor/successor along the path, so W must be one of the at most two **external path neighbors** of the edge's endpoints, excluding the endpoints themselves. Thus an edge's positional length is at most three.

### 1a. An edge cannot skip two old vertices

If both external neighbors are present between U and V, name them W (neighbor of U) and X (neighbor of V). They are distinct from U,V and each other. If their positional order is U,X,W,V, the two disjoint path edges U--W and X--V have alternating endpoints, already impossible. In the other order U,W,X,V, rotate the selected five old vertices to

                 a=V, s=Z, b=U, c=W, d=X.

They occur in the cyclic order a,s,b,c,d (other unselected labels irrelevant). This is exactly the universal forbidden five-port template of the earlier ordered-meeting theorem, dot-research/abc/2026-12-31T0240Z/b5-circular-nonbipartite-ordered-meeting-obstruction-and-six-port-classification-proof.md, Section 4: the demands a-b, s-c, s-d are present, while a-c and b-d are absent. Indeed V--W and U--X are nonedges of the induced path. Its analytic impossibility proof applies at every hidden budget. Hence every path edge has **positional length at most two**.

### 1b. The middle vertex of a length-two edge is a true path endpoint

Suppose a path edge joins old positions j,j+2, skipping the middle old vertex at j+1. By the earlier crossing condition with its apex route, that middle vertex must be adjacent to at least one of the two endpoints; it cannot be adjacent to both, since the path is triangle-free. Its possible other path-neighbor must lie at positional distance at most two by Section 1a. The only candidates besides those two endpoints are positions j-1 or j+3 when they exist. An edge to either would properly cross the edge j--j+2, with four distinct endpoints. These are two disjoint path edges, which cannot have alternating endpoints. Therefore this middle vertex has exactly one path-neighbor. It is P_1 or P_m.

In particular there are at most two length-two edges, as the middle sites of distinct such edges are distinct. Remove all skipped true path endpoints. Every remaining path edge now joins consecutive remaining old positions: an original length-one edge still does, and an original length-two edge had its middle site removed. The remaining nonempty induced path is connected (only true path ends were removed). Therefore its old linear order must be its ordinary path order or its reverse; a connected graph on a line using only successive adjacency edges uses every such adjacency. If P_1 was removed as a skipped middle, its path-neighbor P_2 was one endpoint of the skip edge. In the remaining path, P_2 is an end and the only available consecutive next vertex is P_3 (unless the small path has ended). Inserting P_1 back between these two positions exchanges exactly the first endpoint pair of the natural path order. Similarly a removed P_m exchanges only the last endpoint pair. If m=4 and both endpoints P_1,P_4 were removed, their required insertions would both be between the sole retained edge P_2--P_3, forcing positional length three for that edge, impossible. For m<=3 the same reasoning leaves every permutation represented by a natural/reversed order and an endpoint swap, with the small overlaps immaterial. This establishes the stated necessity.

For avoidance of overlapping-swap conventions, the small linear orders after Z are explicitly:

| m | permitted lists, using digits for path labels |
|---|---|
| 1 | 1 |
| 2 | 12, 21 |
| 3 | 123, 132, 213, 231, 312, 321 |
| 4 | 1234, 1243, 2134, 3421, 4312, 4321 |

For m>=5 there are exactly eight lists: natural, one swap at either end, both end swaps, and the same four with reversed path labels. In particular 2143 and 3412 are the two distinct m=4 double-swap lists and are forbidden by Section 1a's five-port template. The native independent replay checks all original permutations through m=8 against the disjunctive crossing-rectangle condition and the universal five-port pattern by exhaustive cyclic tests, and obtains precisely 1,2,6,6,8,8,8,8 feasible survivors. It then constructs and verifies actual signed geometry for all permitted orders through m=128, not just the natural order.

## 2. Lower price for any old order

The disjoint matching-edge lower and sign-arrow count in b5-circular-apex-induced-path-exact-price-proof.md depend only on the demanded graph, except its last special case m=4. We recall the logical lower precisely.

Let r=floor(m/2). The r disjoint demanded matching edges (P_1,P_2),(P_3,P_4),... have pairwise coordinate-disjoint signed conflict routes: if two shared a coordinate, the forced sign orientations give two cross conflicts between their four endpoints, whereas the induced path has at most one. Therefore t>=r. If t=r, each of these r routes traverses exactly one paid pair and exhausts all pairs. Name its poles h_j,q_j, so P_(2j-1) directly contacts h_j and P_(2j) directly contacts q_j. A path vertex can force a sign at another matched coordinate only if the sign conflicts with its external neighbor, the sole possibly adjacent root in that pair.

For m=2r, define arrow j->j-1 when P_(2j-1) forces h_(j-1), and j->j+1 when P_(2j) forces q_(j+1). At most one incoming arrow to each index (two would force opposite signs from two nonneighbor roots three path positions apart). At least one outgoing arrow at every index because Z conflicts both matched endpoints yet cannot force both signs of their own pair. Every consecutive index gap has an arrow in at least one direction because its connecting path-edge demand must use one of its two possible coordinates. Thus indegree/outdegree exactly one, directed cycles must be adjacent two-cycles on the index line, and all r-1 gaps must be covered; only r=2 can remain. The case r=1 also violates the clique/arrow bound. For m=2r+1 the unmatched terminal root P_(2r+1) can force signs only at the final matched pair, and must force h_r in order to conflict P_(2r). Consequently Z must force q_r to conflict that unmatched endpoint. The matched even endpoint P_(2r) directly forces q_r and cannot force any other matched coordinate (its only other neighbor is the unmatched vertex), so its own Z conflict is impossible. The m=1 lower is the trivial single-edge one-pair lower.

For r=2 the two arrows must both occur. Thus P_2 directly requires q_1 and forces q_2, and P_3 directly requires h_2 and forces h_1. Apex Z must force q_1 and h_2, since P_1 and P_4 can use only their own matched coordinates. As in the earlier detailed proof, P_2 must directly contact q_2: otherwise its word is just q_1, implying q_1->q_2 and contradicting the apex's h_2 force. Analogously P_3 directly contacts h_1. We now also show Z directly contacts **both q_1 and h_2**, for any old order. Its word is a nonempty subset of these two signs, since it forces them both and cannot also require either opposite. If it were only q_1, its h_2 force would give q_1->h_2, contradicting P_2 (which directly requires both q_1,q_2). If it were only h_2, its q_1 force would give h_2->q_1, contradicting P_3 (directly requires h_2,h_1). Thus the original physical edges to Z are present.

These actual edges give three internally vertex-disjoint paths between the distinct physical poles q_1 and h_2:

           q_1 -- Z -- h_2,
           q_1 -- P_2 -- q_2 -- h_2,
           q_1 -- h_1 -- P_3 -- h_2.

The length-three routes use the original matching edges q_2--h_2 and q_1--h_1. Their union is a physical theta graph, with Z,P_2,P_3 on its three different branches. Every face in an embedding of that theta graph is bounded by a cycle consisting of two of its three branches: the graph is a subdivision of three parallel edges, is 2-connected, and its three faces each use two distinct branch paths. In particular no exterior face contains interior vertices of all three branches. Restricting any original actual disk drawing to this subgraph would place all three distinct old roots on its common exterior face (all are on the disk boundary), impossible. This conclusion uses neither a tree assumption nor alternating order of these particular roots. It rules out t=2 for the apex over P_4 in **every** circular order, even when the earlier crosscut parity argument cannot apply.

Combining the cases gives t>=floor(m/2)+1 for every feasible old order.

## 3. One unified exact upper for every allowed order

Reverse path labels if needed so the prescribed order is the natural one with a left and/or right endpoint swap as stated. We build exactly r+1 paid pairs, where r=floor(m/2). Partition the m-1 ordinary path edges consecutively into r blocks, each a two-edge star except, when m is even, one single-edge block.

- If m is odd, all blocks are two-edge stars centered at their middle path vertices. The first and last block contain the potentially exchanged endpoint pairs. For m=3 there is one such block, and if the middle path vertex is at either extreme in the prescribed order, use the inverted version below; this covers every order.
- If m is even and only the left end is swapped, use the single-edge block at the rightmost end. If only the right end is swapped, use it at the leftmost end. When neither is swapped, either end is fine. For both ends swapped (m>=6), choose the single edge in the middle, e.g. path edge P_3--P_4; this leaves the first and last block of size two. Thus no swapped endpoint separates the old members of a block. The m=2 single edge is itself a block and can be used in either order.
- The blocks' old vertex sets occupy consecutive boundary intervals in the prescribed order. Any two successive blocks share just their common original path endpoint, which is an extreme of both intervals (endpoint swaps are only at the two global path ends, never at an interface between blocks). Other blocks have disjoint old sets. For a two-edge block its middle path vertex is either the middle old site in its interval (ordinary case) or one of the two extreme old sites (swapped-end case).

Use one common paid pair p,q; apex Z directly contacts p. For each block j use one pair a_j,b_j and add the physical comparator q--b_j. For an ordinary two-edge block, its center (middle path vertex) directly contacts a_j, and its two leaves contact b_j. For an inverted two-edge block (center at the extreme of the boundary block order) put its center's contact at b_j and its two leaves' contacts at a_j. Single-edge block endpoints receive opposite contacts in either choice. If an old P_i receives no direct a_j requirement from any block, add one direct contact P_i--q. If it receives any a_j requirement, no direct q contact is necessary.

This is the full list of comparisons. Each P_i has a nonempty word and **forces q-negative**: either it directly requires q, or it requires an actual a_j negative, whose matched b_j becomes positive and whose comparator q--b_j forces q negative. In the q-negative bank fiber all block pairs' sign choices are independent (their only hidden comparators q--b_j are then satisfied). Hence two distinct path roots conflict if and only if they share a block's opposite requirements. In a two-edge block these are exactly the center--leaf demanded edges, not leaf--leaf; a single-edge block gives its own edge. Since different blocks are independent in that fiber, all demanded path-neighbor conflicts occur and every nonneighbor pair has a joint feasible witness. Apex Z requires p-negative, which makes q-positive and forces all b_j negative by the actual comparator constraints; every P_i either requires q-negative or has an a_j negative requirement. Both choices conflict with this apex word. The apex itself has a feasible assignment (all b_j negative with q-positive), and the path root words have feasible assignments in the q-negative fiber. Thus the exact graph H follows from the productive trace/continuous bridge. The m=1 case has no block and just the actual pair p,q with old contacts Z--p,P_1--q.

### Real physical embedding of the block sectors

Put q in the disk interior. Draw noncrossing **auxiliary radial arcs** from q to the extreme old vertices delimiting all consecutive block intervals (between successive blocks their common old endpoint receives only one such arc). These radial arcs are only separators of a geometric construction; they are physical comparison edges **only** at those old endpoints that actually need direct q contacts. Draw ordinary block gadgets in their sector between two successive radial arcs, with their old roots on its outer rim interval. The sectors have disjoint interiors and share only q, their auxiliary boundaries and common old endpoints.

In an ordinary two-edge block, the actual b_j contacts its two bounding old leaves through the sector, creating an internal crosscut between them. Its mate a_j lies in the outer cap with the middle old center and contacts that center, while q--b_j is drawn in the inner sector. This is the standard physical star pocket.

In an inverted two-edge block, its center is at one extreme old endpoint and its two consecutive leaves are the other two old sites. Put a_j next to the two leaves and draw its two actual contacts as a short crosscut between them. On the side of this crosscut containing q and the extreme center, place b_j, with the actual matching a_j--b_j, the comparator q--b_j and the direct old center--b_j contact. These can be drawn as a small Y with one matching arm and two comparison arms, all in that inside region, with the two leaf old spokes on the cap boundary. No edges cross. The opposite orientation is obtained by reflecting the sector. The actual matching connects the two distinct poles in this same sector. A single-edge block uses the chain between its two old endpoints with its matched pair and the comparator from q to b_j, all in its sector.

Any old P_i whose whole word lacks an a_j requirement is an endpoint of every block in which it appears: in an ordinary block only leaves have the b requirement, in an inverted block only its extreme center has b, and both single-edge endpoints are block extremes. Therefore every added direct P_i--q contact can occupy exactly its own radial separator arc without crossing any block gadget. The remaining auxiliary arcs are omitted as physical edges. Shared sector-boundary old endpoints are allowed to have multiple ordinary comparison incidences, but are never used as internal transit. All retained hidden comparisons to q are actual interior wires in distinct sector incidence wedges.

Finally the one sector going around the complementary rim arc from the last block endpoint back to the first contains Z. The actual p-q matching edge and Z--p contact are placed there; this is disjoint from all block gadgets. If m=1, the single q contact and p branch alone give the two-site path. Every old site stays on the prescribed boundary, and all hidden nodes/matching edges/other open comparison wires are strictly interior except their own old endpoints.

Thus this is a true physical planar realization using exactly r+1 pairs, not an abstract independent-star cover with a crossing q fan. It works with either or both permissible endpoint swaps, including the m=5 case where the two inverted blocks share the central old root (that root simply requires the two a signs). Together with Sections 1–2 it proves the full arbitrary-order classification and uniform exact paid price.
