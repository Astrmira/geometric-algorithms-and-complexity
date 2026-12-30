# Exact graphic 2-tree presentation of ternary forests and short-cycle localization of all dependent planes

2026-12-28. C3/C7. Pure abstract addendum to the rank-two plane incidence forest/cycle-rank/hidden-syndrome theorem. No supplied stock data or new raw analysis. First an exact structural characterization (not just a solver): a complete ternary incidence forest is precisely a disjoint union of graphic triangle-attachment 2-tree dictionaries. Second, bounded cycle rank of an independent plane basis localizes all dependent plane relations to a bounded set of short-cycle factors, giving an exact acquisition algorithm. No generic favorable intrinsic cycle bound.

## 1. From ternary incidence forests to 2-tree graphic dictionaries

Use the previous abstract definitions: T distinct nonzero binary normal labels indexed by n variable IDs, chosen distinct complete rank-two planes each a triple {i,j,k} whose true normal sum is zero. Let their relation row span be R in GF(2)^T. The FULL relation space of the actual normal map is K, with R subset K. The ternary incidence graph has one node per label, one per plane and three incidences per plane. Suppose it is a forest. As previously proved, its plane relation vectors are linearly independent, so dim R=m (#planes). Each connected component with m_C plane factors has n_C=2m_C+1 labels, including the degenerate single-label no-plane component.

Define the abstract presentation space

    P=GF(2)^T / R,

with one distinguished vector [e_i] per label. We now construct a simple graph G such that these distinguished vectors are isomorphic to its ordinary binary edge-gradient normal dictionary. Work component by component, rooting the bipartite incidence tree at any label node. Start that root label as an edge uv between two fresh graph vertices. Process plane nodes away from the root: each plane has one parent label already processed, and precisely two OTHER label nodes as children, not previously seen (the incidence graph is a tree). If its parent label currently denotes edge xy, introduce a fresh graph vertex w and create edges xw,yw, using the two child label IDs for these distinct edges in either fixed order. Proceed until the entire component is processed. An isolated label remains a single edge graph. Separate components receive disjoint graph vertex sets.

This is exactly a triangle-attachment 2-tree construction (including the initial K2 as a degenerate 2-tree): start one edge, add each new vertex adjacent to the endpoints of one already existing edge. Each step creates two new edge IDs; fresh vertex ensures no loop, duplicate edge or identification. In the binary edge-gradient dictionary of G, label xy represents e_x+e_y in the graph vertex coordinate space (equivalently reference-potential quotient). The new triangle satisfies

    (e_x+e_y)+(e_x+e_w)+(e_y+e_w)=0.

Thus the map sending each label to its graph edge normal annihilates every ternary relation row and factors through P. It is onto the span of all graph edge normals by construction. The span rank of each connected graph component is graph-vertex-count minus one: pick a spanning tree, whose edge normals are independent by leaf removal and express every edge as path XOR. Here vertex count is m_C+2, so its rank is m_C+1=n_C-m_C. Distinct constructed graph components have disjoint vertex coordinates, hence their ranks add. The presentation space P also has dimension n-m=sum_C(n_C-m_C), since all m original rows were independent. Thus the onto map P to the graph normal span is an isomorphism. In particular the presentation labels are all nonzero/distinct; this is not assumed in the proof but also visible from their actual edge IDs.

Consequences:
* If the ternary presentation is COMPLETE, R=K, then the actual T dictionary itself is isomorphic as a binary vector configuration to the edge-gradient dictionary of this disjoint union of 2-trees. This is an exact linear relation and normal-coordinate representation, not mere graph pattern similarity or low width.
* If the ternary presentation is incomplete of hidden dimension s=dim K-dim R, the same constructed 2-tree presentation still holds for P. The actual normal map is its quotient by the s-dimensional subspace K/R. This explains structurally where hidden nonlocal dependencies live: they are additional linear identifications/relations in an otherwise explicit graphic presentation. The actual distinct nonzero labels ensure that this quotient has not killed a distinguished vector or made two of them collide; it need not preserve graphic representation. The earlier star quotient of b_i by a minimum-weight-four code is one special construction of this exact hidden quotient phenomenon, even when the actual complete-plane collection is a forest. Do not infer that every graphic edge dictionary remains graphic after an arbitrary quotient.

The construction is mechanical from the actual incidence forest using graph traversal and vector span equality; one need not search for an isomorphism or reconstruct hidden source vertex names. It is a proof on the verified abstract label/plane system, not an assumption that arbitrary raw physical rows yield this system.

## 2. Converse and exact characterization

Conversely, consider the binary edge-gradient dictionary of a disjoint union of simple graphs each obtained by that triangle-attachment 2-tree construction. Every new vertex at its insertion has exactly two older neighbors, endpoints of its chosen old edge. Every graph triangle has a youngest vertex in the insertion order, and that vertex's only two older neighbors are exactly those endpoints. Thus every graph triangle is an insertion triangle, with no additional triangles; K2 has none. This is true even after later attachments because edges between old vertices are never added retrospectively.

For distinct nonzero edge-gradient vectors e_i+e_j, e_p+e_q, e_r+e_s of a simple graph, their sum is zero iff the three edges form a graph triangle: every involved vertex must have even incidence degree among the three edges; a nonempty simple graph of three edges with every degree even is a 3-cycle. Thus the full complete-plane collection in this dictionary is exactly the set of insertion triangles. Its incidence graph is a forest, recursively adding one factor node plus two fresh label nodes incident to one old label. The plane relation rows are independent (each insertion introduced two new labels, or use the previous general forest proof), and complete because edge count n_C=2m_C+1, span rank m_C+1, relation dimension m_C, equal to the number of independent insertion triangles.

Therefore, up to linear isomorphism, the following are equivalent:
1. Distinct nonzero label dictionary has a complete ternary presentation whose chosen plane incidence is a forest.
2. It is the binary edge-gradient normal dictionary of a disjoint union of 2-trees, including isolated K2 components.

In (1) its chosen complete presentation already contains every actual complete plane (proved previously from the forest XOR support bound), and in (2) that full complete-plane collection is required. If one arbitrarily omits insertion triangles then completeness can fail; the statement is not about a partially supplied constraint list.

This characterization is stronger than mere correspondence of rank and cycle count. It gives an actual graph representation of all label dependencies, not just a graph on related labels. It does not imply all small-cycle or all higher-rank charts are graphic.

## 3. Low-rank quotient of a 2-tree forest when chosen-plane cycle rank is small

For an arbitrary chosen actual plane bank, let R have rank r, let K/R have hidden dimension s, and choose any independent basis B of r plane rows. Its incidence graph cycle rank is beta_B (previous exact identity beta=beta_B+2t with t=m-r and identical component counts). Choose a spanning forest of this basis incidence graph, and let F be its beta_B nonforest incidence edges. Delete every PLANE node incident to any edge in F, keeping the label universe T and the other plane nodes. At most beta_B plane nodes are deleted (a plane can account for several of those edges). The incidence graph of the retained full plane rows is a subgraph of the chosen spanning forest, hence a forest. Denote by u<=beta_B the number of deleted basis rows. Since the original basis rows were independent, the retained relation span R0 has rank r-u.

By §1, P0=GF(2)^T/R0 is exactly the binary edge-gradient normal dictionary of a constructed disjoint union of 2-trees. Its quotient to the actual normal dictionary has kernel K/R0 of dimension

    dim(K/R0) = (r+s)-(r-u) = s+u <= s+beta_B.

Thus small intrinsic ternary-basis cycle rank and hidden relation rank give an exact graph-based presentation with a bounded-dimensional additional relation quotient. One could instead delete plane nodes touching feedback edges of the whole bank, giving the weaker bound s+beta. The independent basis version exploits the rank accounting explicitly.

This structural statement does NOT delete actual local costs or constraints at the removed plane nodes. Their table conditions, and those on any other original chosen planes, must still be checked/enforced, even if their ternary parity now follows from the quotient. Some forbidden-phase tables may couple graph edge labels across distinct constructed 2-tree components. The statement is about the binary normal presentation, not a target-equivalent solver obtained by silently removing nonlinear conditions. For exact finite decoding keep the removed table conditions or use the previous feedback-incidence + hidden-syndrome DP, whose correctness already accounts for them. No generic low quotient rank or favorable basis assumed.

## 4. Localization of dependent ternary rows to bounded short-cycle factors of an independent basis

Now consider ANY distinct weight-three relation among the original label normals that lies in the span of a specified independent ternary basis B but is NOT one of that basis's plane rows. This relation might be an extra complete actual plane in the supplied larger bank, or a virtual candidate that happens to have three existing labels; only its ternary support and membership in span B are used here. Its unique representation is an XOR of some nonempty subset S of B's relation rows. As proved in the mother theorem, S's induced incidence subgraph (rows S plus all incident labels) is CONNECTED: different components give disjoint-support nonzero true relations by independence, each weight at least three, while total target weight is only three. Moreover

    3 <= |S| <= 2 beta_B+1

with odd |S|, by the exact XOR support bound (the representation is not an individual basis row). S contains a cycle.

We sharpen that observation. There cannot be a BRIDGE edge of the induced incidence graph B_S whose deletion separates two parts BOTH containing at least one selected factor node. Suppose otherwise. Let S_1,S_2 be their respective selected plane rows. The edge in question is a single incidence (factor to label). Any label incident to rows on both sides of this cut must be the boundary label of this unique incidence: otherwise another crossing incidence would remain, contrary to the bridge disconnection. Hence the variable-label sets incident to the two row subsets overlap on at MOST one label. Since the basis is independent, each nonempty S_i has a nonzero XOR relation vector r_i; since all label normals are distinct and nonzero, each such true relation has weight at least three. Their overlap in support is at most one, so

    weight(r_1+r_2) >=3+3-2=4,

contradicting the dependent target relation's weight three. This proves the bridge exclusion. It is important here that the two row combinations cannot individually vanish; this uses independence of the basis, not just acyclicity or exact relation spans.

Consequently EVERY selected factor node of B_S lies on a simple cycle of B_S. Indeed if a factor node lay on no cycle, each of its incident graph edges would be a bridge (an edge is nonbridge exactly when it belongs to a cycle; the elementary proof uses the alternative endpoint path). Because B_S is connected and has at least three factor nodes, take a path from this factor to any different factor. Its first edge would be a bridge separating two factor-containing parts, which we just ruled out. Thus the asserted cycle through every selected factor exists. It is also a simple cycle of the basis graph, with at most |S|<=2 beta_B+1 factor vertices (the same number of variable vertices), so at most 2(2 beta_B+1) ordinary incidence edges.

A graph of cycle rank beta_B contains at most 2^{beta_B}-1 distinct simple cycles: their nonempty edge-incidence vectors are distinct nonzero vectors of the binary graph cycle space, which has that dimension. For completeness the cycle-space dimension follows from a spanning forest: recall each nonforest edge plus its unique tree path gives one fundamental cycle; these vectors are independent on their distinct nonforest edges and span every even-degree edge vector by eliminating its nonforest edges, leaving a forest even subgraph which must be empty.

Let L_B be the union of BASIS factor nodes on all simple cycles of length at most 2(2 beta_B+1) in the actual basis incidence graph. Then

    |L_B| <= (2 beta_B+1)(2^{beta_B}-1).

Every dependent ternary representation S is contained in this SAME set L_B, regardless of the number of basis rows elsewhere. Hence the number of distinct dependent ternary relation vectors in span B is bounded by

    sum_{j=1}^{2 beta_B+1} binom(|L_B|,j)
       <= 2^{O(beta_B^2)}                                     (for beta_B>=1),

with zero such relations if beta_B=0. The upper includes harmless length-one or even subset candidates; actual omitted relations are the odd lengths at least three. Distinct relation vectors have distinct basis supports, so this count is valid without assuming injectivity of original plane candidates. In particular if B is a complete ternary relation basis of the FULL label dependency space, then ALL additional complete planes of the actual label dictionary (beyond B) are in this bounded short-cycle localization. If B spans only the chosen plane row space, the claim covers all ternary relations in that span; further complete planes outside it are neither inferred nor excluded.

The mechanism is mechanical. Compute a basis of ordinary graph cycles by a spanning forest, enumerate its 2^{beta_B} binary cycle-space vectors, retain those whose nonempty support graph is connected and every used node has degree two (exactly simple cycles in this simple bipartite graph); also enforce the length bound. Collect their basis plane nodes. For every odd subset of these factors of size between three and 2 beta_B+1, XOR their true ternary relation vectors (over the full original label ID dictionary); return those of weight three that are not already basis rows. Verify the resulting three-label sum is zero, though it follows from exact linear combinations. By the bridge/localization proof every such dependent ternary plane is found. Conversely every returned weight-three relation is a genuine complete rank-two plane by distinct nonzero labels and equation membership. The count bound gives deterministic 2^{O(beta_B^2)} poly(n,m,encoded label size) time. This is polynomial if beta_B=O(sqrt(log inputsize)), QP if beta_B=O(log inputsize), and fixed-parameter in beta_B generally. A naive all-triples enumeration is already polynomial for unweighted finite dictionaries; the point here is a structural localization independent of n and an explicit bounded dependent bank, not a new general faster-than-polynomial plane search.

For beta_B=1 this recovers the earlier one-extra Pasch characterization: only a unique six-edge incidence cycle with exactly three factors can yield a weight-three omitted relation. More generally long acyclic attachments and long basis cycles cannot secretly create arbitrary additional ternary relations. This does not localize longer hidden label dependencies outside the ternary span, which our explicit code quotient showed can be large on a tree.

## 5. Scope

The characterization and quotient construction concern abstract binary normal-vector dictionaries and exact known ternary row spans. The short-cycle localization is for dependencies represented in an independent ternary basis, not arbitrary high-degree parity relations. All proof steps use exact graph/vector operations and no supplied instance data. No generic bounded cycle rank, hidden rank, quotient structure after an arbitrary virtual pin, or NP/QP/BPP conclusion. C7's earlier complete-basis cycle-rank DP and arbitrary-basis expander obstruction, and the mother C3/C7 hidden syndrome theorem, are credited; C7 confirms the precise 2-tree representation is distinct from those prior results.
