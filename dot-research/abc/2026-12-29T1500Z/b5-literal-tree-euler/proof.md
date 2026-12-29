# A literal-forest Euler bound with embedded terminal routing

## Result and precise geometric scope

In the actual B5 plane polar network with arbitrary hidden signs/depth and no direct old-old wires, take a projected old clique of n>=3 and its q distinct directly contacted actual poles. Let F be the exact literal incompatibility graph (two individually feasible required-negative literals are adjacent iff their joint requirement is infeasible). Suppose F is itself a forest, and suppose the exact physical paths for its edges have tree unions within each F component, with all directly contacted poles terminal leaves of those route trees (the harmless isolated literal has no route tree). We allow the following weaker geometric variant: at each contacted pole, all retained old contact spokes lie in a single sector between consecutive retained route-tree edges, so that its terminal can be leafized in that sector. Equivalently for the Euler argument below one may directly assume there exists a plane embedding of the graph consisting of the actual old--literal spokes and the edges of F, with the same literal and old vertices. We explicitly establish this embedding under the preceding terminal-routing hypotheses; it is **not** automatic for arbitrary interior marked poles.

With c the number of connected components of F (isolated literal vertices included), we prove

    n <= q+c−1.

If the clique contains a degree-one old vertex, the bound improves to

    n <= q+c−2.

In particular if F is connected (a tree), n<=q<=2t, with strict n<=q−1 whenever there is a degree-one old. This is a clique-size theorem for the connected literal-tree terminal-routing subclass, allowing all old degrees and arbitrary signed hidden comparisons. For a literal forest with several components the stated c term remains; it is **not** a full Hall theorem on all subfamilies, since restricting to an old subset can disconnect F.

## 1. Justification for the plane literal-edge witness

Old words are independent sets of F, and every pair of words has at least one F edge between their contacts, by majority pair consistency. The exact actual hidden-only conflict paths between incompatible literals have the endpoint matching-edge property and the signed intersection property from b5-hall-six: if two such paths meet a hidden coordinate, some cross pairing of their endpoints gives two incompatibilities.

In a literal forest F, two conflict paths corresponding to edges with disjoint endpoint sets cannot intersect. Such an intersection would produce both original F edges and two cross edges on the four distinct endpoints, giving a four-cycle. Within one selected physical route tree, any two chosen paths sharing an endpoint p can intersect only in a common initial subpath from p, possibly only p, by uniqueness of tree paths. The route trees of different F components are already physically disjoint.

First assume every marked contact pole is a leaf of its route tree. For each marked literal p, take the union K_p of the intersections of all pairs of different chosen paths incident to p, also including p itself. This is a connected subtree (each intersection starts at p). If p has only one incident F edge, set K_p={p}. Each K_p is disjoint from every K_r for r!=p. If either has only its terminal leaf the other cannot reach it, since a tree path cannot visit a different terminal leaf internally; otherwise any common point would be visited by two different routes incident to each literal, and among these one can choose a pair of edges with disjoint endpoint sets. Indeed at p and r two distinct incident edges are available; if p,r are adjacent, choose the nonshared edge at each and their other endpoints cannot coincide (a triangle in F), and if nonadjacent choose distinct other endpoints. The disjoint-edge route intersection is impossible.

Contract all K_p to their respective literal vertices. For each F edge p--r its selected physical tree path now joins p and r, and its interior is disjoint from that of every other F-edge path: any intersection would be either between disjoint-endpoint edges (impossible) or already in the corresponding shared-endpoint contracted tree. No path passes an unrelated K_s, for the same intersection argument, or the leaf property if K_s is just s. Keep every original old contact spoke, now still incident to its original marked literal vertex. Suppress the unmarked internal vertices of each F-edge path. This gives a plane embedding of the desired old--literal incidence graph plus literal forest F.

For the single-sector variant, attach a new terminal leaf for a marked pole in that one sector and move all its old spokes onto the new leaf in their existing order; extend precisely the route paths ending at that pole by the new terminal edge. This is a local plane-tree modification at a vertex with all such spokes in a single sector. Literal identity is represented by its new leaf, and the chosen paths now have exactly the same endpoint relations and disjoint-route intersection property, with no route passing an unrelated leaf internally. Apply the preceding contraction to this auxiliary leafized representation. No additional literal is counted. This is solely an embedding reduction, not a change of the actual hidden sign bank.

**Important restriction.** A marked pole lying in the middle of another conflict route may have its old spokes on both sides of that route. In a literal forest such a marked pole must be an F-degree-one vertex (otherwise its other F edge route would intersect a disjoint-endpoint edge and force a four-cycle), but it need not be a terminal leaf or admit the sector leafization. In this case the above literal-edge embedding is not asserted. The proof below uses the embedded literal-edge witness, not a forbidden shortcut through such a marked pole.

## 2. Suppress degree-two olds and count triangles

Let s,m,r be the numbers of old vertices of degree one, two, and at least three respectively. Every old has nonzero degree since this is a nontrivial clique. Degree-one old vertices contact mutually incompatible literals, so s<=2 because F is a forest. Each of their literals is exclusive to that old: any other word containing its sole literal intersects its trace.

Delete the degree-one old leaves, and suppress every degree-two old to an edge between its two compatible literals. Let S denote this new simple literal graph, with m edges. Two distinct old words of degree two cannot have the same literal pair, because their nonempty traces would intersect; S has no duplicate edge and is disjoint from F. No triangle of the suppressed plane graph contains a remaining old of degree at least three: its two literal neighbors in such a triangle would either be F-incompatible, impossible, or form an S edge whose old two-literal word is then contained in its own word, also impossible for a clique. Thus every triangle lies entirely in F∪S. The original old--literal--F graph is connected: any old pair has an F conflict edge with its endpoints contacted by the pair, yielding a path; every counted literal is directly contacted. Deletion of degree-one old leaves and suppression of two-edge paths retain connectivity. The suppressed graph has q+r vertices, at least four (a forest F on at most three literals has at most two maximal independent sets, so it cannot support three old disjoint words). It is simple.

We establish the following purely combinatorial triangle caps in F∪S:

    T <= 6 if s=0;
    T <= 3 if s=1;
    T = 0 if s=2.

Here T counts all distinct three-cycles, so it bounds the number of triangular faces in the suppressed plane graph; a triangle cannot bound both faces unless the entire connected graph is that triangle. As there are at least four vertices, every face boundary has length at least three, including bridges (a length-two facial walk in a connected simple graph would be the one-edge component). Euler with all nontriangular faces of length at least four yields

    E <= 2(q+r)−4 + T/2.

On the other hand, E >= (q−c)+m+3r, from the literal forest edges, suppressed S edges, and the remaining old spokes. Thus

    n=s+m+r <= q+c+s−4 + T/2.

The three claimed caps give respectively n<=q+c−1, n<=q+c−2 after integer rounding, and n<=q+c−2. It remains to prove the caps.

## 3. Degree-two old edge graph S has a very small structure

For any literal x, two different S edges x--y and x--z represent feasible degree-two old words. Their required conflict must be y--z in F, since x is compatible with both. Every pair of S-neighbors of x is therefore adjacent in F; as F has no triangle, deg_S(x)<=2. The nontrivial S components are paths or cycles.

All distance-two pairs along any S path or cycle are compulsory F edges. A three-cycle of S is impossible because these required edges would already be S edges; any cycle of length at least five forces cycles in F on its step-two pairs (one odd cycle or two even parity cycles). Thus the only S cycle allowed is C4, whose forced F edges are its two diagonals. No S path has six or more edges: take six successive edges e_i={v_i,v_{i+1}}, 0<=i<=5. The forced step-two F paths connect the even and odd vertex classes separately. No further F edge within either parity class can be added without a cycle. At most one F edge joins these two parity trees. To conflict e_0 with e_4 that edge must be 0--5 or 1--4; to conflict e_0 with e_5 it must be 0--5 or 1--6; to conflict e_1 with e_5 it must be 1--6 or 2--5. No one edge works for all three. Thus each S component is a path P_j of j=1,...,5 edges, or C4. Its matching number mu is respectively 1,1,2,2,3 or 2.

Let k be the number of nontrivial S components (if m=0, T=0 immediately). The required step-two F edges within each S component form its two parity trees, with a parity singleton allowed. Contract these compulsory edges to two nodes per component, 2k nodes in total. All other F edges between endpoints of S must form a forest on these parity nodes: in particular direct links within or between components have no parallel edges or cycles. Any pair of S components A,B requires at least max(mu_A,mu_B) direct F links between their endpoints, because every S edge of A must conflict with every S edge of B; for any fixed S edge in B, its cross-link endpoints in A must hit every edge of A, requiring at least its matching number. In particular

    sum_{A<B} max(mu_A,mu_B) <= 2k−1.

Consequently k<=4, and if k=4 every component has mu=1; if k=3 at most one component has mu=2, with all others mu=1; if k=2 the possible higher matching values are further restricted below.

## 4. Count F-F-S triangles by contracted forest resource

There are precisely t_2=sum_{paths P_j}(j−1)+4*(number of C4) triangles with two S edges and one F edge: each arises from an S degree-two vertex and its compelled F neighbor edge. There are no triangles with three F edges or three S edges. Let t_1 count triangles with one S edge and two F edges.

Every F-F-S triangle is a length-two F path between the opposite-parity endpoints of one S edge in its S component A. In the contracted forest on parity nodes, classify its middle vertex.

1. **Middle in one of A's own parity trees.** There must be a direct F link joining its two parity nodes. Let I count such direct internal links over all components, at most one per component. Each such link produces at most two F-F-S triangles: the other edge is a compulsory step-two edge within one parity, and the intersection of that step-two-neighbor set with the opposite endpoint's step-one S-neighbor set has size at most one on each side (in a path, two step-two and two step-one neighbors cannot coincide as pairs because their numerical center positions differ). C4 has no permitted direct cross-parity link (all four cross pairs are S edges), nor do paths P1 or P2. Thus only P3,P4,P5 may contribute I.

2. **Middle in another S component B.** This triangle connects both parity nodes of A through one parity node of B. The contracted forest permits at most one such connection for a given A, with fixed endpoints. If the number of direct cross links between A and B is l, there can be at most l−1 such triangles mediated by this unordered component pair (l=1 gives none; l=2 gives at most one shared-center connection; l=3 gives at most two, one in each direction). The four links would form a cycle in the bipartite parity-node graph and are impossible. Write L for the total number of direct cross links between different S components; summing gives at most L−binom(k,2) triangles of this type.

3. **Middle outside all S endpoints.** There can be at most one such connecting triangle per S component (two would supply two distinct paths between its parity trees in the F forest). Let O count them. Each is a length-two path between its two parity nodes through an external middle vertex. Replace each by one auxiliary edge between the parity nodes. These paths are edge-disjoint for distinct S components (their endpoints are different parity classes), and disjoint from all direct links. Even if several use the same external middle vertex, any cycle of the new abstract edges and direct links would lift to a closed trail of distinct edges in the underlying contracted F forest, impossible.

Therefore L+I+O<=2k−1, and

    t_1 <= 2I + O + L−binom(k,2)
         <= 2k−1−binom(k,2) + I.

The presence of other F vertices or components that are not on a triangle does not affect this forest resource bound.

## 5. Finish the six-triangle cap (s=0)

We use the preceding inequalities and the following direct cross-link facts.

- If two components both have matching number at least two, and only three total cross links are available between them, every S edge of each must touch at least two of the links (view it as the fixed other-component edge). Since a link hits at most two S edges on each side, both components have at most three S edges, hence must both be P3. Their two end-edge sets are disjoint, and each end edge must touch at least two links, requiring at least four links already on one side. This is impossible.

- If a component A has matching number three (P5) and B=P2, three cross links are insufficient. Each of the two edges of B must hit all three links, so all three end at their common center. They connect to at most two parity nodes of A, forcing parallel links in the contracted forest. Thus when a P5 coexists with one other component under the total three-link budget, the other component must be P1 and I=0.

- If A=P4 or C4 and B=P2, at most three cross links are insufficient. A minimum vertex cover of A has size two, and its two members must have the same parity (P4 has the unique minimum cover by its two odd interior nodes; C4 has exactly its two alternating covers). For two cross links, both must touch both B edges, hence their B endpoints are the common center, giving two parallel links if the required two A endpoints have the same parity. For three cross links, either all three hit the common B center (impossible), two at the center and one at a B leaf (the B edge to the other leaf forces the two center links to hit a same-parity A cover, impossible), or one at the center and one at each B leaf. In the last case the center link and either leaf link must hit a same-parity size-two cover of A; all three A endpoints are in the same parity tree. The two B leaves are in the same parity tree too, so the two leaf links are parallel in the contracted forest. This is impossible. This fact also applies when exactly two cross links are allotted to this component pair independently of other pairs.

We now exhaust k, not the underlying literal trees:

- k=1: t_2<=4 and t_1<=1+I<=2.
- k=2: the two components cannot both have mu>=2, by the first fact. If both have mu=1, t_2<=2 and I=0, t_1<=2. If one is P5, the other P1 and I=0, giving t_2<=4, t_1<=2. If one is P4, the other P1, t_2<=3, I<=1, t_1<=3. If one is C4, the other P1, t_2<=4, I=0, t_1<=2. If the larger is P3 and the small one P1 or P2, t_2<=3 and I<=1, t_1<=3.
- k=3: if all have mu=1, t_2<=3, I=0, t_1<=2. Otherwise exactly one has mu=2, others mu=1. The required cross links are at least 2+2+1=5, exhausting the forest budget, so I=0. If the larger is P4 or C4, both smaller ones must be P1 by the third fact (each pair with the larger gets exactly two links). Thus t_2<=4. If the larger is P3, even two P2 give t_2<=4. In all cases t_1<=2.
- k=4: all components have mu=1, t_2<=4, I=0, t_1<=1.

Thus t_1+t_2<=6 in every case.

## 6. One or two singleton old vertices reduce the triangle cap

Suppose there is a degree-one old with sole literal p. All S edges must touch N_F(p), and none contains p. On an S path mark vertices lying in N_F(p). Every edge has a marked endpoint, and no distance-two pair can both be marked, because their forced F edge would make a triangle with p. The only allowed four-vertex pattern is unmarked, marked, marked, unmarked; no five-vertex pattern is possible, and C4 is impossible by cyclic wrap. Thus S components are only P1,P2,P3, and a P3 has its two middle vertices marked. No parity tree contains two marked vertices, because its F path together with their p-edges would make a cycle. The p-star connects the a marked parity nodes, where a>=k and a<=2k.

In the contracted forest including p, its a edges use part of the budget. Therefore the direct cross links plus internal links plus external-triangle abstract edges (now excluding p-mediated triangles) satisfy L+I+O<=2k−a. In particular binom(k,2)<=2k−a<=k, hence k<=3.

A P3 component has both parity nodes connected to p, so all its vertices lie in this p-connected forced forest. It cannot coexist with any other S component: any S edge in another component has a marked endpoint already connected to this same forest; that endpoint can have no additional F edge to the P3 vertices without a cycle. Its other endpoint can have at most one edge into this connected forest. No single P3 vertex hits all three P3 edges, so that S edge cannot conflict with all three. Thus any case k>=2 has only P1/P2 small components, with I=0; their t_2<=k, and at most one F-F-S triangle per component can be mediated by p, requiring both of its parity nodes marked.

- k=1: P3 contributes t_2=2 and its two marked middle vertices give at most one connecting F-F-S triangle via p (the parity trees already connected so no alternative internal or external connecting path). P1/P2 have t_2<=1 and at most one F-F-S triangle.
- k=2: if a=2 no triangle is mediated by p. Here L>=1, L+O<=2, and t_1<=L−1+O<=1. If a=3, the budget permits only one cross link, leaving no external or additional cross-mediated triangle, and at most one triangle via p. If a=4, no cross link is possible. In every feasible case t_2<=2.
- k=3: a=3 and the three cross links exhaust the budget, one per component pair. No component has both parity nodes marked, and there is no p-mediated, cross-mediated or external triangle. Here t_2<=3.

Thus T<=3 with one degree-one old. This argument still applies to the triangle bound when there might be a second singleton, but a stronger simple statement handles that case. If two old singletons contact p,q, then p--q in F, and all other words must contain a member of N_F(p)\{q} and a member of N_F(q)\{p}, with neither p nor q themselves contained. These neighbor sets are disjoint and have no F edges within either or between them (a triangle or four-cycle would result). Every degree-two old must consist of one member of each. Two such words could never conflict, hence m<=1. Its two endpoints are F-distance three by the unique F path through p--q, so no F-F-S triangle arises. There is no F-S-S triangle with at most one S edge. This proves T=0.

Combining with Section 2 completes both numerical bounds.

## 7. Replay and limits

The companion standalone replay enumerates the S-component type banks satisfying matching and intercomponent forest resource constraints. For each component it keeps compulsory step-two F edges, enumerates allowable direct internal and cross links between parity trees that really cover all relevant degree-two old-pair conflicts, and tests acyclicity on the contracted nodes. For additional middle literals outside S endpoints it tests all allowable abstract internal parity links (an upper control on possible extra F-F-S triangles, not an assumption of physical realizability). It checks 41 type banks, 1,482 cross-pair option sets, 14,209 feasible direct parity forests and 18,885 external triangle options. The maximum triangle count is exactly six. The one-singleton-old cases enumerate 183 admissible marked parity banks, 169 feasible direct forests, and 190 external options, maximum triangle count exactly three. A distinct finite control verifies that the two singleton neighbor sides cannot supply two mutually conflicting S words. The unbounded combinatorial proof is Sections 3–6, and does not depend on these finite computations.

**Limits.** The literal incompatibility graph must itself be a forest, not merely BDH or bipartite. The terminal-route plane embedding restriction is also necessary for this proof, because an interior marked pendant literal may obstruct geometric routing around its spokes. For a connected forest under the explicit embedding hypothesis this proves a full clique-size inequality n<=q, but it does not claim unrestricted Hall across subfamilies that disconnect the literal graph, nor general forest-Hall when many old vertices have multicontact words at hidden interior poles. The c term from Euler is intentionally retained.
