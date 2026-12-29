# B5 exact planar-paid budget when every demand edge belongs to at most one square

## 1. Exact statement

Use the original free-placement actual-pole model, with one old pole y_i per old label, t paid opposite-valued physical pole pairs joined by matching edges, and comparison wires imposing the ordinary sum <=0 conditions on a common symmetric interval. No fixed old positions or prescribed rotations. Let D be the subset of H edges allowed as direct old-old wires.

Assume every edge of the simple demand graph H belongs to at most one simple four-cycle (a square, not necessarily induced). Let Q be the family of these squares; their edge sets are pairwise disjoint but their old vertices need not be disjoint. For S subseteq Q define the **physically split square-replacement graph** K(H,S): retain all old vertices and all H edges not in any selected square. For each selected square with its unique two opposite-vertex parts U={u_1,u_2}, V={v_1,v_2}, delete the four square edges, add two fresh vertices p_U,p_V and their edge, and attach u_1,u_2 to p_U and v_1,v_2 to p_V by four spokes. All new vertices are private to that square. This is the actual two-pole shape, not a degree-four unsplit hub with freely alternating spokes.

Write H_S for the spanning graph made of the unremoved H edges. Then the exact optimal number of paid pairs is

    t_opt(H,D) = min { |S| + tau(H_S \ D) : S subseteq Q and K(H,S) planar }.    (1)

The minimum over an empty family means infeasibility at every budget. Here tau is the minimum vertex-cover cardinality, including zero for an edgeless graph. For the original no-direct convention D is empty; for every permitted old-old wire D=E(H).

The theorem extends the square-free exact vertex-cover result (Q empty). It is a structural formula, not a general computational running-time assertion. Its proof explicitly keeps the physical matching-pair rotation constraint. No identification of distinct old labels, prescribed contacts, arbitrary edge rerouting, geometric crossing of wires, nonplanar graph embedded as a planar map, or finite-budget assumption is hidden in the formula.

## 2. Literal bank structure and elementary path facts

Use the same exact literal reach semantics as the current main free-pair proof (chapter 19-free-pairs.tex, blob 3956f77ee8907e736cb457b45f790fa4ead380109cf39394b0a8821f0586985a) and the preceding square-opposite-selected minor theorem. Let A(l) be the old positive predecessors of literal l. A(l) and A(bar l) are disjoint, and their product is a biclique in H. For a reach path l -> l', A(l) grows and A(bar l) shrinks. Every old demand edge is represented by a reach path i -> bar j; any productive old-prefix route may be chosen simple in the literal graph and never visits both signs of a paid pair (otherwise old self-reach). Its physical passage after contracting that paid pair is a simple path, with each transition an actual wire.

Under the assumption of at most one square per demanded edge, a nonempty such biclique is either a star (one side singleton), or exactly a K_{2,2}. Indeed if both sides have at least two vertices and one side at least three, an edge in the resulting K_{3,2} belongs to at least two distinct four-cycles, contradiction. Thus each nonstar paid coordinate has its predecessor sets precisely the two parts U,V of one actual square Q. There is a unique Q for that coordinate. Distinct Q types cannot share a paid coordinate. Their old endpoints, however, may intersect, and no disjointness of old endpoints is assumed.

A star biclique with at least two edges has a unique old center; with exactly one edge it is neutral and has a unique unordered old demand edge. A paid coordinate with empty biclique cannot lie on a chosen old-to-old reach route, nor on the old-prefix spoke routes used below.

## 3. Mixed square graph as an actual physical minor

Consider an arbitrary physical realization G of H. For each square Q that occurs as a nonstar paid coordinate, put it in S_1 if there is exactly one such actual coordinate, and in S_2 if there are at least two. These are sets of actual square types, not occurrences along a face. Let H_0 be the retained demand graph after deleting all edges of squares in S_1 union S_2.

Build the mixed graph L(H,S_1,S_2) as follows:

* all old vertices and all edges of H_0;
* for Q in S_1, the exact split replacement with two fresh vertices joined by an edge and two spokes attached on each specified side;
* for Q in S_2, one fresh unsplit degree-four hub incident to its four distinct old endpoints.

We show this mixed graph is a minor of G, with its S_1 split matching edges retained as actual edges.

### 3.1 Choose paths and spoke prefixes

For each unordered edge i-j in H_0, choose one simple literal route i -> bar j with an arbitrary fixed orientation. It contains only paid coordinates whose biclique is a star: any nonstar coordinate along it would have i,j on opposite parts of its Q, and therefore this edge would be in a removed square, impossible. Its center order is an initial i-centered block, a neutral block, then a j-centered block. For completeness, if there is a j-centered coordinate with an extra edge k-j, then in the route orientation i,k are both in A(l) there (j lies in A(bar l)); by monotonicity both remain in A at every subsequent literal and j remains in the matching complementary predecessor set. Since every internal biclique is a star, every later center must also be j. The reverse complement argument gives the initial i-centered block. Neutral coordinates can only be used by the selected route of their one edge. Assign centered vertices to the center old label and route-neutral vertices to the source old label. This creates a unique transition from i to j along the retained route.

For each Q in S_1 union S_2 select one representative actual paid coordinate q of this Q. Orient its two literals so A(q)=U and A(bar q)=V. For each u in U choose one simple old-positive prefix u -> q; for each v in V choose one v -> bar q. Each prefix exists by definition. Its only internal literals are paid. It cannot visit both signs of any paid pair. Along a prefix u -> q, the predecessor set at any internal literal l is a nonempty subset of U containing u, and its complementary predecessor set contains V: both inclusions follow from forward and reversed-complement monotonicity to the target. If A(l)={u}, that coordinate has a star with at least two edges and its unique old center is u; if A(l)=U, the biclique is nonstar and necessarily exactly Q (the other predecessor side equals V, by the no-K_{3,2} argument). Once the nonstar situation occurs, it persists to the target. Consequently the prefix is one old-centered block followed by one same-Q nonstar block ending at q. The analogous argument for v -> bar q exchanges the two sides.

These prefix paths never pass through a nonstar coordinate of another square type, even if the two squares share an old label. They also never use a neutral coordinate, since their complementary predecessor set always has at least the two opposite Q endpoints.

### 3.2 Retain the actual S_1 matching edges

In the full physical graph G contract the matching edges of every paid coordinate except the representative of each Q in S_1. For a representative q in S_1 there are no other paid coordinates of this square type. Thus every chosen spoke prefix towards q or bar q has all internal paid vertices in its old-centered star block: another internal nonstar vertex would be another coordinate of Q, and a prior occurrence of the final coordinate would repeat a literal or visit its opposite, already excluded.

The terminal step of a literal prefix to q is a physical wire to the actual pole bar q: if the last arc is l -> q, its underlying wire is l--bar q. Define the used physical spoke to end at bar q, without traversing the matching edge to q. Similarly a prefix ending at bar q produces a physical spoke ending at q. This is valid also for a single old-to-paid literal arc. All internal paid pairs of the spoke are contracted, and each step is a retained wire, so the source old-centered branch meets precisely the actual pole on its correct side. The two actual poles remain distinct vertices and their retained physical matching edge gives the split replacement edge.

No chosen residual-demand path or spoke prefix from a different square uses an S_1 representative internally, by the bank arguments above. Distinct S_1 representatives, their endpoints, and their two physical poles remain separate. Therefore this partial matching-edge contraction is legitimate and makes no tacit rotation change.

### 3.3 Contract S_2 components and old stars

For a selected Q in S_2, all its paid matching edges have been contracted. Assign every used nonstar contracted vertex of this Q to the fresh hub label h_Q. The union of the assigned suffixes of its four chosen prefixes is connected: each suffix ends at the same representative contracted vertex q, and the monotonic argument shows every vertex in the suffix has this same square type. It is immaterial if different spoke paths share an actual vertex or if unused extra coordinates of Q occur elsewhere. The four chosen paths each have a connected initial old-centered block followed by the connected hub suffix, with exactly one physical crossing wire at this transition. For different Q the hub branch sets are disjoint, since each nonstar paid coordinate has one unique square type.

Assign all used star-centered contracted paid vertices to their unique old center consistently across all residual paths and all spoke prefixes. Assign neutral used vertices as in the residual-demand paths; they cannot appear on a spoke prefix and can occur on at most the one chosen residual-demand route. For each old label i its branch set consists of i itself and the used contracted paid vertices assigned to i. It is connected: along each chosen route or prefix containing one of these vertices the assigned old segment reaches its own actual old endpoint i without leaving the branch set. This remains true if i is an endpoint of arbitrarily many squares, appears as a leaf of another physical star, or lies in the final vertex cover later. Different old branch sets are disjoint, because an actual star coordinate has just one center and a neutral coordinate has just one chosen route. Old branch sets never include a nonstar coordinate.

We now have pairwise disjoint connected branch sets in the partially contracted actual physical graph, for every old vertex and every S_2 hub. Every S_1 physical pole is its own singleton branch set, disjoint from these. Keep one physical wire for every residual edge transition and every chosen spoke transition, and keep the actual S_1 matching edges. Contract each connected branch set and delete any other wires and unused vertices. The resulting graph contains exactly the mixed graph L, after deleting any extra parallel edges.

This explicitly constructs the required physical minor. In particular L is planar whenever G is physically planar. It does not assume arbitrary cyclic order at a one-pair square, nor that the two signs of an S_2 hub can be separated at zero cost.

## 4. Paid-count lower bound for the mixed representation

The physically nonstar coordinates of different Q types are disjoint. They contribute at least |S_1|+2|S_2| paid pairs. Every edge of H_0\D must use a reach route with at least one paid coordinate, which by Section3.1 must have a star biclique. Choose the unique center of every nontrivial star bank, or one endpoint of a neutral bank. These at most (number of star coordinates) old labels cover every edge of H_0\D. Thus if G has t paid pairs,

    t >= |S_1| + 2|S_2| + tau(H_0 \ D).                (2)

Empty banks, unused coordinates, extra old wires, and star coordinates whose banks are confined to removed square edges only make this lower bound weaker. No lower bound counts them twice with a nonstar coordinate.

## 5. Exact mixed upper construction, respecting both signs

Conversely suppose such a mixed graph L is plane for arbitrary disjoint S_1,S_2 subseteq Q, not necessarily obtained from a prior realization. Fix a plane embedding. Choose a minimum vertex cover C of H_0\D. At every old vertex i in C introduce one pair z_i,-z_i and replace the old embedded vertex by z_i, transferring **all** its incident edges, including square spokes, to z_i. Add the physical two-edge leaf path z_i--(-z_i)--y_i in a free sector. Old vertices outside C retain y_i. Let w_i=z_i or y_i as appropriate. The attachment wire imposes y_i<=w_i. This local leaf operation preserves the embedding regardless of how many squares share i.

For every S_1 split edge use one actual paid pair x,-x whose matching edge is the given split edge. Use its negative pole for the two U spokes (w_u - x<=0) and its positive pole for the two V spokes (w_v+x<=0). No rotation is changed: the mixed graph already contains the two physical vertices and their incident wires. For an S_2 hub use at most two actual pairs, as follows. At the hub take a tiny disk cutting the four incident spokes in their cyclic order. If the sign classes are consecutive (U,U,V,V), one paid pair splits the hub locally, with its two poles of respective signs connected by their matching edge, and the spokes of each class connected in their own contiguous boundary sector. If the sign classes alternate (U,V,U,V), use four actual poles on a tiny cycle in exactly that order, with values

    -x_1, +x_1, -x_2, +x_2.

Use the first and second, and the third and fourth, as the two physical matching edges. Along the other two sides of the four-cycle the comparison wires impose x_1<=x_2 and x_2<=x_1, so the two paid values are equal. Attach one spoke to each corresponding pole with no crossing. This produces a single common x for all four spokes, yet permits the alternating physical rotation. In both cases the gadget fits the hub disk and has the required exact sign semantics. A contiguous hub may use only one pair; the bound with two per S_2 is conservative.

For a retained H_0 edge i-j use the wire w_i+w_j<=0. If both endpoints are actual old, that edge is permitted because C covers H_0\D. At each selected square Q, its four spokes enforce that some x satisfies max_{u in U} w_u<=x<=-max_{v in V} w_v. Thus all four required inequalities between U and V follow; conversely the four inequalities ensure the indicated nonempty interval. Its endpoints lie in the original common symmetric interval of values, including for the open interval convention as long as the old values do (the endpoint is one of finitely many w_u or -w_v). This is an exact lifting condition, not a sign-only test.

Every physical solution obeys the required old inequalities, because y_i<=w_i and every demanded pair of designated quantities obeys the appropriate inequality. Conversely extend any admissible old assignment by choosing each vertex-cover copy z_i=y_i, and separately for each square choose x=max_U w_u and both duplicate x values equal if required. The written wires then hold, no other constraints were added, and original interval conditions remain satisfied. Therefore projection is exactly H. The physical graph is plane by the local disk and leaf operations. The pair count is at most the right side of (2).

## 6. Eliminate all unsplit hubs without raising cost

The mixed formula can in fact be expressed only with the split replacements in (1). Start from any plane embedding of a mixed L with sets S_1,S_2. Process one S_2 hub, using a disk around that actual hub:

* If the two U spokes are consecutive (and hence the two V spokes consecutive), replace the hub by the two physical split vertices and their edge within the disk. Put its square into S_1 instead of S_2; the retained H_0 edge set remains unchanged and the pair cost decreases by one.
* Otherwise the spokes alternate by part around the hub. Remove the hub and restore the original four square edges as plane arcs. In detail, take a narrow strip along each incident spoke, containing two parallel arcs both leading from its same old endpoint to the tiny hub disk. In the disk connect neighboring strip ends successively around the cyclic boundary, one connection per adjacent unlike-part pair; these four disjoint short connections are exactly the four U--V edges of the square. Near each old endpoint the two parallel arcs occupy the former spoke's narrow sector. The curve strips and disk are disjoint from all remaining graph vertices and edges except the designated old endpoints, so the local modification preserves planarity. The two arcs may share their same old endpoint as ordinary graph incidences. This construction is valid even when the same old endpoint participates in other squares: each spoke has its own thin sector and other incidences are untouched.

In the alternating case remove this square from S_2, adding its four old edges back to H_0. The vertex-cover minimum for H_0\D rises by at most two: take an old cover of the former edges and add both old endpoints of either part of this square. The decrease of two in the S_2 term compensates. Thus the expression in (2) does not increase. Since the squares have disjoint edge sets, the restored edges do not duplicate an edge still represented by another selected square; all local operations may be performed sequentially.

After processing all hubs one obtains a plane split graph K(H,S) for some S subseteq Q, with

    |S|+tau(H_S\D) <= |S_1|+2|S_2|+tau(H_0\D).

Applying Sections3–4 to any physically planar realization gives a feasible S in (1) with right-hand cost at most its actual paid budget. Conversely Section5 with S_2 empty gives an actual plane realization for every feasible S with exactly its (1) cost. This proves the claimed optimal formula and infeasibility characterization.

The hub elimination argument is genuinely about the two-by-two case; it cannot simply be assumed for larger bicliques with arbitrary part order.

## 7. Independent scope and rotation controls

A. **Switch strictly permits a nonplanar demand.** Start from K_{3,3} with left a,b,c and right x,y,z. Keep exactly the selected square on a,b,x,y unsubdivided, and subdivide each of the other five original edges once. H then has 11 old vertices and 14 demand edges, exactly one simple four-cycle (the selected square), and remains nonplanar as a subdivision of K_{3,3}. Selecting that square and splitting it yields a plane graph: after suppressing five subdivision vertices there are two four-cycles a--p_U--b--z--a and x--p_V--y--c--x, joined by the edges p_U--p_V and z--c at opposite endpoints on each cycle. A rational straight-line plane drawing is given in the control. With D consisting of the ten subdivided-path edges, the exact optimum is one paid pair; with D empty the residual graph has five disjoint matching edges and a five-vertex cover comprising its subdivision vertices, so the exact optimum is six. With no square selected the demand graph itself is nonplanar.

B. **The actual split restriction is necessary for intermediate minors.** Take the four old vertices of one square in their alternating part order and add a distinct external path of length four parallel to each of its four edges. There are 16 old vertices, 20 demanded edges and just one simple four-cycle, the original square. Take D to contain the 16 external-path edges. Replacing the square by an unsplit degree-four hub is plane (a subdivided perimeter cycle plus interior hub), but splitting that hub into the two sign poles is nonplanar: contract each of the four external length-four paths to a single perimeter edge, leaving the split pole edge and the four spokes. The resulting six-vertex graph is exactly K_{3,3}, with the two split poles in opposite bipartition classes and the four perimeter endpoints alternating. Therefore the physical one-coordinate split cannot be inferred merely from abstract hub planarity. The alternating four-pole equality gadget of Section5 does give an actual planar two-paid-pair realization, with an exact rational straight-line drawing and exact old projection verified in the control. Restoring the square edges instead is also plane and a two-label vertex cover supplies the same optimal cost two. This explicitly checks the reason S_2 elimination preserves cost rather than pretending every hub is one-pair realizable.

C. The assumption is about every edge's square multiplicity, not merely a bounded number of squares or a demand graph's drawing. K_{3,3} has several squares through each edge and one paid pair already realizes its nine demands as a physical tree, not covered by (1). Nothing here extends (1) to overlapping square-edge banks.

## Verification

The supplied companion replay checks the exact bank and route minor construction on finite signed network inventories, including the physical two poles of all S_1 representatives separately. It verifies the residual-cover lower count without using a planarity assumption, and tests the explicit rational plane drawings plus independent subdivision-minor nonplanarity certificates in controls A and B. It also controls shared old labels for multiple squares and all possible four-spoke cyclic type words. The universal theorem itself is the constructive argument above, not a statistical claim.
