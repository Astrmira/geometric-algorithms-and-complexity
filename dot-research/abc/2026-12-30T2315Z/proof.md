# B5 local nonstar-core compression by terminal contacts, and a literal-planarity obstruction

## 1. Statements and relationship to prior reachability-minor results

Use the actual planar signed paid-pair model of the current main 19-free-pairs.tex chapter. After the universal nonstar-core normal form, consider one connected component of the actual paid-core graph (only the two physical poles per paid pair, matching edges and comparisons between paid poles). Include its old contact vertices and all old-to-this-component wires, but no other edges between old vertices and no other core components. Let l be the number of *distinct old contact labels*. All paid pairs are nonstar: each literal and its complement has at least two old-positive predecessors; all old contact labels are among these component terminal labels.

**Local compression theorem.** This one component can be replaced by a physical plane signed core on at most

    C(l) = (l-2)(3l-7)/2

paid pairs, while preserving exactly its own old-to-old reach relation, retaining the original old vertices at their physical locations, and preserving planarity with every unchanged wire of the rest of the original realization. No merging of old vertices is performed. The new core has only nonstar paid pairs. Its actual old projection and hence that of the entire realization are unchanged. The construction contracts physical matching edges temporarily, then hidden-pair groups, followed by local sign-block splitting; the end result is not asserted to be a strict graph minor of the original actual-pole graph (the final splitting may create new equality copies). At l<4 no nonstar component exists.

This is a contact-local refinement of the main chapter's global quadratic compression argument. It uses the additional fact that every intermediate hidden predecessor and successor set is at least two, shortening the path-length bound, and makes the fixed outside embedding property explicit.

**Consequence for bounded square-edge blocks.** Let the number of old labels be n>=4. Suppose each nonsingleton square-edge class (edges joined by a chain of common H four-cycles) has at most d distinct incident old labels, d>=4. If H has a planar realization under its arbitrary direct-wire permissions D, then there is an optimal normal-form realization with at most

    (3d-7)(n-2)

nonstar core pairs and at most n additional old-copy pairs. In particular for bounded d this is a linear bound in old count, independently of the number of initial physical coordinates. The exact optimum still depends on actual planar composition and the residual vertex cover. No general solver or optimal complexity class is asserted.

**Obstruction to a naive planar directed-minor transfer.** The full literal digraph of a physical planar signed realization may be nonplanar even in its productive nonstar part. An explicit plane K5-minus-one-edge contact construction below has a hidden literal underlying subgraph with 10 vertices and 18 edges, bipartite and hence nonplanar. Thus the planar reachability-preserving minor asymptotics of Goranci–Henzinger–Peng (arXiv:1702.01136, final SIAM DOI 10.1137/17M1163153) cannot be applied to the arbitrary literal graph without addressing physical pole involution. In the bipartite demand special case, however, the productive literal graph separates into two reverse-complement planar directed copies after physical matching contraction. One-sided directed compression plus symmetric sign splitting is then compatible with actual physical planarity, but is not needed for the sharper contact-local bound below.

## 2. Exact paired reachability operations in the local component

Work initially with the literal digraph of this component. Let A(u) be its old-positive predecessors, B(u) its old-negative successor labels; B(u)=A(bar u). Old vertices cannot be internal on a directed source-to-sink path, so every old prefix/suffix of a hidden literal in the full graph belongs to this component. Every old-producted hidden literal is nonstar, all |A(u)|,|B(u)|>=2, and A(u) and B(u) are disjoint by absence of old self reach. No productive literal reaches its opposite.

Contract physically every paid matching edge, noting that signs remain distinguished at the contracted coordinate and recording the plane rotation of incident wires. This temporary contraction preserves the outside graph.

### 2.1 Paired SCC contraction

A hidden literal SCC and its reverse-complement SCC are distinct: if they met, some productive literal would reach its own complement. They have the same set of physical coordinate identities under matching contraction. Different complementary SCC pairs have disjoint physical coordinate sets; this uses that if either sign of a coordinate is in an SCC, its opposite belongs to the complementary SCC. Each such physical group is connected after matching contraction by the SCC's underlying comparison paths. Contract these connected groups in the embedded graph into single signed coordinates, identifying all signs in each SCC and in its complementary SCC respectively. This contraction is a physical graph minor operation on the temporarily contracted graph. No old positive or old-negative formal terminal participates in a nontrivial SCC, because they are sources/sinks. Directed reachability under SCC contraction is exact, so no original old reach is lost or added.

The resulting literal graph is a DAG with its involution. All hidden predecessor/successor sets remain at least two.

### 2.2 Remove redundant mirrored arcs

If a hidden comparison arc u -> v has another directed route from u to v, so does the reverse-complement arc bar v -> bar u. The alternative route for the first cannot use the second arc: reaching bar v along it would mean a productive old source reaches both v and bar v, and reaching bar u would give the corresponding contradiction at u. Thus both physical comparison arcs may be removed together, preserving all literal reachability, not just terminal reaches. The same reasoning applies to a redundant old-to-hidden or hidden-to-old arc and its complement because old self reach would otherwise occur. Remove all such redundant wire pairs, without deleting retained actual matching coordinates.

### 2.3 Safe equal-predecessor or equal-successor paired contraction

Suppose a retained hidden arc u -> v satisfies A(u)=A(v). Let P={u,v}, Q={bar u,bar v}. These two sign branches are disjoint and have no original directed path from either to the other:

* If a path went from x in P to y in Q, pick an old i in the common nonempty A(u)=A(v). It would reach y and its opposite in P, giving old self reach.
* If a path went from x in Q to y in P, pick an old i in A(x), nonempty by the nonstar property. After the path it lies in A(y)=A(u)=A(v) and so reaches bar x in P as well, again giving self reach.

Identifying u with v, and their complements with one another, is equivalent on directed reach to adding just the two reverse arcs v -> u and bar u -> bar v and then taking their SCC quotient. No new old-to-old reach can arise. A path using the first added arc cannot also use the second: original P-Q paths do not exist and the new arcs never leave their respective branches. A simple old-to-old path using v -> u has its prefix to v replaced by an original prefix to u, because A(v)=A(u), and its original suffix preserved. A path using bar u -> bar v has its suffix replaced by an original terminal suffix out of bar u, because B(bar u)=A(u)=A(v)=B(bar v); its prefix is unchanged. If neither reverse arc is used the path is original. Old-to-old reach is therefore unchanged, and existing hidden predecessor/successor sets can only enlarge under the quotient, never lose old labels. Hence all remaining hidden pairs remain nonstar. In the B(u)=B(v) case apply the same argument to the reverse-complement arc.

Because redundant arcs were removed, there is no alternate original directed route from u to v (nor its complementary route). The two added reverse arcs cannot create any SCC beyond the pairs of endpoints: a cycle using one added reverse arc would need another original u-v route through intermediate literals; a cycle using both would need a P-Q or Q-P path, already excluded. Thus the quotient remains a DAG. Identifying the two paid coordinates is physically the contraction of their actual comparison edge in the temporarily matching-contracted plane graph, recording incident signs. The outside physical wires and old contact vertices are not moved.

Repeatedly remove redundant wires and contract a hidden arc with equal A or equal B at its ends until no such operation applies. Every step reduces the finite number of comparison wires or hidden coordinates. At the end, every hidden sign has indegree and outdegree at least two. Indeed if it has one incoming arc from a hidden predecessor, its predecessor sets agree and the contraction was still possible; if that unique incoming arc is from an old positive terminal, its predecessor set would be a singleton, contrary to the preserved nonstar condition. The outdegree argument is reverse-complementary. Zero degree is also incompatible with productivity.

Along every surviving hidden-to-hidden literal arc, A strictly grows and B strictly shrinks. These sets remain disjoint, each size at least two, among the l distinct original old labels. No old terminal was ever contracted into a hidden group.

## 3. Plane count in the reduced physical signed graph

Consider one resulting connected component containing hidden coordinates, with l' old contact vertices and h temporarily contracted signed vertices. Every retained old vertex is a single physical old pole; each hidden coordinate carries two signs. All its productive banks remain nonstar, so l'>=4. The planar physical graph at this stage can be regarded as simple:

- duplicate wires using identical endpoint signs are redundant;
- two physical comparisons between the same coordinate pair differing at only one sign produce a productive literal reaching both signs of another pair, impossible;
- if both signs differ, their literal arcs form a two-cycle, impossible in the reduced DAG;
- two old-to-hidden wires differing at the hidden sign produce old self reach, and duplicates are redundant.
There are no loops from paid comparisons in the reduced DAG; the physical matching edges were temporarily contracted. Old-to-old wires were not part of this component.

On each facial walk, call a corner a break if the two consecutive physical incidences use the same sign at that vertex; at an old vertex there is only one physical sign. Let s(f) denote its break count. At a hidden vertex v let a(v) be the number of sign changes between consecutive physical darts in its full cyclic rotation. Both signs occur with total hidden in/out degree at least two, hence a(v) is even and >=2.

Every facial walk has at least two breaks. With no break, following its physical edge sequence would give a directed closed literal walk since successive actual pole signs are opposite at each visited corner, contradicting DAG. With precisely one break at a hidden vertex, start at that break and follow the remaining continuous literal route; it reaches the opposite of its initial productive literal, giving old self reach. If the unique break is at an old vertex, it gives an old-positive source-to-own-negative-sink self reach directly. The argument is about facial *walks*, so is valid also with bridge traversals and repeated vertices. A triangular face with only two breaks has a unique sign-change corner, and its two incident edges give a directed two-step literal route realizing the third edge's arc between its same-sign corner endpoints, making the third wire redundant. Thus each triangular face has at least three breaks.

Counting all corners and using Euler's formula in this connected plane component gives

    sum_f(s(f)-2) + sum_{hidden v}(a(v)-2) = 2l' - 4.           (1)

Indeed all facial corner incidences total 2e; those not counted by face breaks are precisely the sign changes at hidden vertices; subtract 2 per face and 2 per hidden vertex and use V-E+F=2 with V=l'+h. All summands in (1) are nonnegative. If T is the number of triangular faces, T<=2l'-4.

There are no facial walks of length one by simplicity. A length-two facial walk in a simple undirected plane graph must traverse the same bridge out and back with no other dart on that face at either endpoint; it would require both endpoints of degree one, hence the connected graph would just be one edge. Here the component has at least one hidden vertex of degree >=4 and l'>=4 old labels, excluding this case. Other bridge traversals are counted with their actual multiplicity on longer walks. Hence all nontriangular faces have length >=4. From 2e>=4F-T and Euler we obtain

    sum_old deg(v) + sum_hidden (deg(v)-4)
      = 2e-4h <= 4l'-8+T <= 6l'-12.                        (2)

No assumption of a cellular simple face or bridgeless embedding is needed.

## 4. Shorter terminal path count in a nonstar component

Pair incoming and outgoing arcs locally as much as possible at every hidden literal. At all old positive formal literals keep outgoing starts; old negatives are incoming ends. Since the literal graph is a DAG, this partitions directed arcs into finite directed paths (some may start or end at a hidden sign when its degrees are imbalanced).

At a hidden physical coordinate the indegree/outdegree pair for its two literals is swapped by complementation; if at one sign these degrees are I,O, the total number of unmatched arc ends over the two signs is 2|I-O|. At an old physical pole of degree d, the old-positive source and old-negative sink add 2d unmatched ends. Thus the number of paths is

    P = sum_old deg(v) + sum_hidden |I-O|
      <= sum_old deg(v) + sum_hidden (deg(v)-4)
      <= 6l'-12,

because both I,O>=2 and deg(v)=I+O. Every hidden sign is visited max(I,O)>=2 times across the path decomposition; each physical coordinate is counted >=4 times across its two signed literals. Along any one path the consecutive hidden A-sets strictly grow. Their sizes are in {2,...,l'-2}, so the number of hidden visits in that path is at most l'-3. This is precisely where the nonstar hypothesis improves the global l' bound of the original chapter. Hence

    4h <= P(l'-3) <= (6l'-12)(l'-3).

No cycle or repeated hidden literal can occur within one path.

## 5. Restore actual paid poles, and preserve the original exterior

At any temporary hidden coordinate with a(v)=2j sign changes, its rotation consists of alternating nonempty positive and negative contiguous blocks. In a sufficiently small disk about the vertex, replace it by j actual paid pairs, placing the actual poles along the successive negative/positive block order on a small cycle. Pair consecutive negative/positive poles by physical matching edges. For j>1, on the complementary ring sides impose x_i<=x_{i+1} cyclically by the appropriate positive-to-negative comparison wire. These force all x_i equal, and the original incident wires are attached to the corresponding actual sign pole in their own rotation sector. For j=1 a single pair suffices without extra comparisons. Thus exact original local signed semantics are preserved (continuous values, not just sign choices), all copied pairs have the same two predecessor banks because equality propagates both literal signs, and actual planarity is restored. The cost beyond h is

    sum_v(j-1) = (1/2) sum_v(a(v)-2) <= l'-2

by (1). Therefore the paid count for this component is at most

    (6l'-12)(l'-3)/4 + l'-2 = (l'-2)(3l'-7)/2 = C(l').

If redundant wire deletion or hidden contraction has separated the original physical component into several connected pieces, apply the bound to each resulting hidden-containing piece. Their distinct old vertex sets are disjoint (a shared physical old vertex would make the underlying graph connected), and their sizes l_i sum to at most the original l. Every such l_i>=4. The function C(x)=(3x²-13x+14)/2 is increasing for integers x>=4, and C(a+b)-C(a)-C(b)=3ab-7>=0 for a,b>=4; hence sum_i C(l_i)<=C(l). Old-only pieces have no paid cost. Old contact labels participating in an original demanded edge remain present and have their original old reaches.

All matching-edge contractions, hidden SCC group contractions, hidden comparison contractions and deletions above can be performed in the embedded full graph, avoiding every old vertex and the unchanged exterior graph: only original hidden connected groups and their incident edges are contracted, while old vertices themselves are never merged. Other core components and all residual old-old wires meet this part only at old contact vertices. The cyclic order of every remaining edge in its old endpoint's rotation is unchanged except for deleted redundant edges. The final disk splittings use only small hidden-vertex neighborhoods, with the original incident rotation and no contact with outside wires. Thus the old vertices can stay at their original physical points, and the rest of the realization is left physically fixed throughout. The replacement preserves the original component's old-to-old reach, which is its full exact interval projection by the monograph's theorem; independent other components cannot concatenate through old terminals, so the full demand H stays exactly the same.

## 6. Component contact incidence and sharpness of the component-count bound

In the universal core skeleton, contract each connected paid-core component (including both actual poles of every paid pair) to one hub. Its old neighbor set is exactly the union of the old predecessor sets of every literal in this component: an old predecessor must use an initial old-to-core wire in that same connected component, and every actual old attachment supplies a predecessor to its opposite literal. A component has at least four such old labels, since it includes a nonstar bank with disjoint parts of size at least two.

Delete all residual old-old wires. The resulting simple old-hub bipartite incidence graph is a physical planar minor (suppress parallel incidence edges between an old label and a hub). For n old labels and h hub components with neighbor sizes l_1,...,l_h, every nontrivial incidence connected component has at least five vertices; the ordinary planar bipartite bound on each, then summation and isolated-old inclusion, gives

    sum_i l_i <= 2(n+h)-4,
    sum_i(l_i-2) <= 2n-4,      h<=n-2

whenever h>0 (trivial for h=0 and n>=2).

This boundary is sharp at the level of arbitrary physical realizations, not necessarily optimal ones. For r>=3, take old labels a,b,v_1,...,v_r. On the sphere embed the r parallel two-edge paths a--h_i--b in their cyclic order around poles a,b. In the quadrilateral face between h_i and h_(i+1) put v_i and two spokes to h_i,h_(i+1). Each hub has four adjacent old labels a,b,v_(i-1),v_i, in alternating part order. Replace that hub inside a small disk by the two actual paid pairs on an equality four-cycle, with a,b attached to one sign class and v_(i-1),v_i to the other. Every paid pair is nonstar (equality propagates both old labels on each side), and no paid comparison joins different hubs. The physical realization has H=K_{2,r}, n=r+2, exactly r core connected components and equality sum_i(l_i-2)=2r=2n-4. It is deliberately not a minimum-budget realization: K2,r alone has a one-pair physical tree realization. Thus this example does not claim a lower bound on optimal paid count, only sharpness of the component/contact count for actual networks.

## 7. Bounded square-edge blocks give a linear parameter bound

Take any exact optimal realization and put it in nonstar-core normal form, with at most its original pair cost (therefore exactly optimal). Each paid core component is entirely within one square-edge class by the core-core comparison theorem, and its old contact labels are all incident to that class. Under the hypothesis that each nonsingleton class has at most d old vertices, every component has l_i<=d. If an optimal component exceeded C(l_i), Sections2–5 would replace only that part by a strictly cheaper realization, contradiction.

Consequently its total core paid count satisfies

    sum_i C(l_i)
      = sum_i (l_i-2)(3l_i-7)/2
      <= (3d-7)/2 sum_i(l_i-2)
      <= (3d-7)(n-2).

The old-copy part of the normal form contains one pair per old vertex in its residual minimum cover, at most n. If there are no nonstar components the statement reduces to the exact square-free vertex-cover regime. This is an upper bound on finite optimal inventories for bounded square-edge-block contact size; no claim of reaching that coefficient or of optimizing general H is made.

## 8. Primary comparison and explicit nonplanar literal counterexample

Goranci, Henzinger and Peng, *Improved Guarantees for Vertex Sparsification in Planar Graphs*, arXiv:1702.01136 (v2, December 2017), https://arxiv.org/abs/1702.01136 and published DOI https://doi.org/10.1137/17M1163153, study terminal reachability-preserving directed graph minors. The general and planar vertex bounds stated in their abstract are O(k³) and O(k² log k), respectively; their lower-grid family is quadratic. The paper's ordinary directed contractions (including the unique incoming nonterminal arc contraction and the SCC steps) need not respect the paired actual-pole involution. In our physical model the literal digraph itself need not be planar.

To see this concretely, take any plane embedding of K5 with one edge removed, on five actual positive paid poles p_i (nine edges). Such a plane drawing is a triangular bipyramid: the three base vertices form a triangle, and each of the two apices is joined to the three base vertices, with no apex-to-apex edge. Attach each actual negative mate bar p_i by its matching edge as a leaf. Attach two private old labels a_i^1,a_i^2 to bar p_i, and a private old label b_i to p_i; these are all local tree attachments, hence the whole actual physical graph is plane.

The directed comparisons among paid poles are exactly p_i -> bar p_j and p_j -> bar p_i for each edge ij of the original triangular bipyramid. Thus

    A(p_i)={a_i^1,a_i^2},
    A(bar p_i)={b_i} union {a_j^1,a_j^2 : ij in E(K5-e)}.

These sets are disjoint, each size >=2. No old source reaches its own negative: old a_i enters p_i, may reach bar p_j only for actual neighbors j!=i, and its possible terminal sinks are b_i or old a labels at those different neighbor coordinates; old b_i enters bar p_i and only reaches the two a_i sinks. The resulting demand is therefore a valid exact H via the literal projection characterization. Every paid pair is nonstar and already belongs to the core. However the underlying undirected literal graph induced by the ten paid literals is exactly the bipartite double cover of K5-e: each original edge contributes two distinct p--bar p edges, 18 in total. Any simple planar bipartite graph on 10 vertices has at most 16 edges. Hence this literal graph is nonplanar despite its physically planar realization and all coordinates being genuinely productive.

When the old demand H is bipartite, the retained productive literal structure has a contrasting useful property. Each productive bank has nonempty disjoint A(u),A(bar u), and its complete cross product lies in H. Thus A(u) lies entirely in one fixed old bipartition class and A(bar u) in the other. Orient each physical pair by choosing the literal whose predecessor set lies in a fixed left side. Every hidden comparison wire connects two actual opposite-type poles: if both were left type, the literally paired arc would give left predecessor inclusion into a right predecessor set, impossible; similarly for both right type. Hence its directed arcs connect left literals to left literals, and, dually, right literals to right literals in reverse. Old left-positive sources and right-negative sinks attach to this left-literal directed copy; the complementary terminal copy reverses it. After contracting physical matching edges, the underlying graph of either copy is a subgraph of the planar physical contraction, with no arbitrary sign alternation assumption. This is why an ordinary directed planar compression argument can be used on one copy in this bipartite case and mirrored, provided final actual pole sign-rotation repair is paid for via the disk equality splitting above. For arbitrary H the double-cover counterexample shows that the corresponding literal-planarity premise fails.

The main local compression proof in Sections2–5 works directly on the paired physical contraction and does not rely on applying the ordinary planar RPM theorem.
