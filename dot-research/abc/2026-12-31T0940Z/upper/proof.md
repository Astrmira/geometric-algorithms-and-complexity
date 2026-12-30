# Sharp leading coefficient 1/2 for the general circular old-vertex-cover paid price

We prove a new structural theorem for the prescribed-boundary actual signed matched-pole projection model. Let H be arbitrary, possibly nonbipartite; let K be a supplied old vertex cover of size m, so S=V(H) minus K is independent. Comparison depth is unrestricted. Every physical pole and open wire lies inside the disk, old boundary order is prescribed, and direct old-old permissions may be any subset of demands. If H has an actual realization, it has one using, for m>=4, at most

    paid <= binom(m,2) + 8m - 10,

even with every direct old edge forbidden. This substantially improves the earlier quadratic coefficient 3 from the linear kernel and path-exhaustion method. If K is itself independent (so the entire old graph has this given bipartition), the improved bound is

    paid <= binom(m,2) + 7m - 7.

The sharp smaller-cover maxima 0,1,4,8 for m=0,1,2,3 remain unchanged. Combining the new general upper with the explicit lower family of price binom(m,2)+2m-1 (minimum cover exactly m, no direct edges) proves that the unrestricted worst paid price in minimum old vertex-cover m equals

    (1/2) m^2 + O(m),

with the leading constant **exactly** 1/2. The same leading constant holds if all direct old edges are permitted, by the previous direct-permission-independent triangular grid lower binom(m,2). The exact linear term and exact maximum for m>=4 remain open. We do not claim a universal feasibility criterion or an optimal minimum-budget procedure.

The key new ingredient is not a stronger planar edge count. It is an extremal pair assignment for each strictly normalized hidden variable, using each unordered K source pair's two boundary-side slots, plus a planar noncrossing bound on the only pairs that can have weight above one.

## 1. Strict temporary core and conventions

Apply the earlier exact actual-to-signed contraction, productive deletion, paired SCC contraction, equal predecessor/successor contraction, redundant edge deletion, and singleton star suppression from b5-general-signed-planar-quadratic-budget-proof.md. This preserves exact old projection, actual plane rotation with matched edge contractions, and the old boundary. Record and temporarily remove direct old-old wires. In the remaining nonstar core each temporary variable represents one opposite pair of literals. For every productive hidden literal v write A(v) for its old sources and B(v) for its old sinks (labels of old negative literals reached from v). We have

    B(v)=A(bar v),  |A(v)|,|B(v)|>=2,  A(v)∩B(v)=empty,
    A(v)×B(v) subset E(H).

Every hidden implication arc grows A strictly and shrinks B strictly; the oriented literal graph is a DAG. These properties were proved previously by exact projection-preserving contractions. No productive literal reaches both orientations of any variable: a productive old-source prefix to that literal would otherwise produce an old self-conflict by reversed complementation. Old positives are source-only and old negatives sink-only, so no implication path has an old internal vertex.

Here and below we reason in the physically embedded **temporary** graph, with matching edges contracted. A simple literal path visits each temporary physical variable at most once, because revisiting in the opposite orientation gives opposite reach from its productive source, and revisiting the same orientation violates simplicity. Whenever paths using the same temporary vertex are combined, we explicitly check their literal orientations; a geometric intersection alone does not imply a directed connection. Physical paths and unions of paths lie in the disk, with every old endpoint at its prescribed boundary location.

Because S is independent and A×B lies in H, S cannot meet both A(v) and B(v). Thus every variable has an orientation with A(v) contained in K. Call it *mixed* if some old in S occurs on either bank; in that case the K-only A orientation is unique and B meets S. Call it *pure* if both banks are contained in K; both orientations can be used. These are properties of this normalized core, not of arbitrary unproductive private variables.

## 2. Two extreme old sources force a minimal common ancestor

For any orientation v with A(v) contained in K, choose an old sink b in B(v). In a mixed variable we will always choose b in S. Consider the cyclic old order cut at b, and let a,c be respectively the first and last old labels of A(v) in this resulting linear order. They are distinct, and b is distinct from both. All A(v) labels lie on the closed a-c boundary arc not containing b. Assign the literal v the unordered pair {a,c}, together with the one open arc between a and c containing b (its *slot side*).

**Minimality lemma.** No strict productive ancestor u of v can have both a and c in A(u).

Proof. If such u exists it is necessarily hidden: no old source has two distinct predecessors. Take directed paths a->u and c->u. Their physical union is connected and contains a simple a-c crosscut; it meets the boundary only at a and c. Any directed suffix v->bar b is physically disjoint from this union. Indeed, at a common private vertex with the same orientation, the suffix would connect v to a path into u, then u->v, contradicting acyclicity. If orientations are opposite, write q for the literal on the incoming path to u; then q reaches v and v reaches bar q. Reversing and complementing the latter prefix gives q->bar v, contradicting no opposite reach from q. There is no common old endpoint or old transit. In particular v is on the b-side of that a-c crosscut.

For every x in A(v) distinct from a,c, x lies on the other open boundary arc. Its directed path x->v must meet the crosscut. At any geometric meeting with an incoming path to u, the orientations agree: both paths continue to v, and if they used opposite q/bar q, reverse complementation would let the productive bar v reach both q and bar q. Thus x reaches u. The same holds trivially for a,c. Consequently A(v) is contained in A(u); the original u->v gives the reverse inclusion. But a strict ancestor with two hidden endpoints has strict A growth along its hidden path, so equality is impossible. This proves the lemma.

The lemma applies to every choice of b, not only the ones ultimately counted. In particular a and c admit incoming paths to v that are disjoint in physical vertices except at v: if they meet earlier in the same orientation, that would be a prohibited common ancestor; if opposite, their continuation to v contradicts no opposite reach as just proved.

## 3. Two assigned coordinates with the same pair: the lens lemma

Let v1,v2 be assignments at two distinct physical variables with the same unordered source pair {a,c}, each satisfying the extremal rule above with chosen sinks b1,b2. We will use either of two hypotheses:

* b1,b2 belong to the same open arc between a and c;
* at least one of the two variables is mixed, oriented with K-only A and its selected sink in S.

For these hypotheses, every meeting of the four incoming prefixes from a,c to v1,v2 uses matching literal orientations. If two prefixes ending at different v_i meet at q and bar q, reverse complementation of their suffixes implies

    bar v1 -> v2,   bar v2 -> v1,
    B(v1) subset A(v2),   B(v2) subset A(v1).

In the first hypothesis, b1 belongs to the entire open arc excluded by A(v2) (and b2 analogously), impossible. In the second, a selected S sink belongs to B of a mixed variable but cannot belong to the K-only A of the other. Meetings of prefixes to the same v_i already have consistent orientation by the no-opposite-reach fact.

Moreover, the union of the two prefixes from a and the union of the two prefixes from c, excluding their final v_i vertices, are disjoint as physical sets. Otherwise matching orientations give a common ancestor of a and c strictly before at least one v_i (Section 2). Neither v_i can occur on any prefix to the other v_j: it would itself be an earlier common ancestor, again impossible. Hence we may choose the a-prefixes as paths in one actual directed out-arborescence rooted at a, and the c-prefixes in another, disjoint except for their designated endpoints v_i. This pruning is possible by taking one incoming parent per reached vertex in each rooted prefix subgraph, where all literal orientations at each physical variable agree. Acyclicity and reachability ensure the resulting rooted paths exist. Each root's two paths then share only an initial segment before branching.

Take the two resulting simple crosscuts P_i joining a to c through v_i. They share an initial tail at a and an initial tail at c, possibly trivial, and their remaining interiors are disjoint, forming a simple closed lens between the two divergence points. The complement of their union in the disk has the two exterior regions incident to the distinct open boundary arcs from a to c, and the lens interior containing no old boundary point. To see the exterior-region assertion explicitly, each P_i alone separates the disk into its two boundary-arc sides. The nonshared middle segment of P_j lies entirely in one side of P_i, because it is connected and disjoint from P_i; it splits that side into the region touching its original open boundary arc and the closed-lens interior. The nonshared segment of P_i borders only the opposite exterior region and the lens, and conversely for P_j. This remains true with shared endpoint tails and with either divergence at a boundary endpoint, by the same Jordan rule (or by a slight parallel displacement of the common tails).

Any chosen suffix from v_i to bar b_i avoids both crosscuts except at its own starting vertex. At a physical meeting with a prefix to v_j, the same orientation would give v_i->v_j, a prohibited earlier common ancestor if i!=j and a forbidden cycle if i=j. At an opposite meeting with literal q on a-prefix or c-prefix, the suffix v_i->bar q gives q->bar v_i by reverse complementation. Its old source a or c already reaches v_i, giving forbidden old self-reach. A suffix cannot hit the other v_j in opposite orientation either since a already reaches both v_i and v_j; a same-orientation visit again contradicts minimality. No old endpoint is shared, and there is no old transit. Thus an outgoing suffix from v_i must leave into the exterior region incident to its nonshared middle segment, because it cannot escape from the lens interior to an old boundary sink. The two chosen sinks b1,b2 therefore lie on **opposite** open arcs between a and c.

**Consequences.** First, for any unordered K pair and any one of its two slot sides, at most one physical variable can admit that assignment, even if all old labels are in K or K has edges. This holds simultaneously over every permitted choice of orientation and b. Indeed two distinct variables with same side meet the first lens hypothesis, which concludes opposite sides, contradiction.

Second, a pair occupied by two distinct assigned variables of which at least one is mixed cannot alternate with the source pair of any third mixed assigned variable. To prove this, suppose b,d are the distinct extreme sources for that third mixed variable w and that a,b,c,d alternate. By the second lens hypothesis, the two a-c crosscuts P1,P2 just constructed bound opposing exterior regions with chosen sinks on opposite arcs. Relabel so P1 faces the open arc containing b, P2 the other arc containing d. By their extremal definitions b∉A(v1) and d∉A(v2). Any incoming b->w prefix is physically disjoint from P1: a same-orientation meeting implies b∈A(v1); an opposite meeting implies B(w)⊆A(v1) by reversing the appropriate suffix, impossible as B(w) contains S and A(v1)⊆K. This also excludes a meeting at v1; all old endpoints differ. In identical fashion d->w avoids P2. The first prefix must keep w within the exterior b-side of P1, the second within the exterior d-side of P2. These two open regions are disjoint by the lens topology just proved. Contradiction. In this argument the other a-c variable may be pure; the mixed S sink of w is enough to disallow opposite intersections with either cut.

## 4. Weighted pair slots: the sharp leading coefficient

For every mixed variable choose one assignment (K-only A, a chosen S sink) and give that occupied slot weight 1. For every pure variable choose one assignment in EACH of its two opposite literal orientations and give each occupied slot weight 1/2. Its two source pairs are different because its A and B are disjoint K sets; so a single pure variable does not occupy the two sides of the same pair. Each variable contributes total weight exactly one.

By the first consequence of the lens lemma, each unordered K pair holds at most two occupied slots, one on each side, each at a distinct variable if two are occupied. A pair used only by pure assignments has total weight <=1. A pair with just one mixed assignment (and no other assignment) likewise has weight 1. Thus the ONLY pairs with weight >1 are doubly occupied pairs with at least one mixed variable. Denote this set D_M. Every such pair has weight at most 2.

By the second consequence of the lens lemma, no pair in D_M alternates with any other chosen mixed source pair at a third physical variable. In particular no two distinct pairs of D_M alternate: take a mixed variable assigned to the second pair. It is distinct from both variables assigned to the first, since every mixed contributes only one chosen slot, and pure variables cannot become mixed. So the straight chords between the K labels for D_M are pairwise noncrossing in their prescribed cyclic order. They form a subgraph of a triangulated convex m-gon, hence |D_M|<=2m-3 for m>=3 (for m=2 at most one). Summing weights over all binom(m,2) unordered source pairs proves the universal temporary-core bound

    h = sum all occupied slot weights
      <= binom(m,2)+|D_M|
      <= binom(m,2)+2m-3.

This proof covers all core components simultaneously because their old and physical vertices are disjoint; assignments and lens implications remain valid in the common disk. No generic clique planarity characterization or assumption on internal edges of K is used.

A supplementary stronger mixed-only count is useful. Consider only the chosen mixed assignments. Any doubly occupied mixed pair has two mixed variables, and hence cannot alternate with ANY chosen mixed pair. All doubled mixed pairs form a noncrossing chord set. Extend it to a triangulation of the convex K polygon. For each doubled pair that is an interior diagonal, take the other diagonal of its two incident triangles' convex quadrilateral. This flip diagonal crosses precisely that triangulation diagonal and no other triangulation chord. Consequently different doubled interior diagonals give distinct flip pairs, none of which can be a chosen mixed pair by the no-alternation consequence. Thus the excess count from doubled interior pairs is fully offset by distinct unused mixed pairs. At most m doubled polygon-boundary pairs remain, giving

    h_mixed <= binom(m,2)+m   (m>=3),

and h_mixed<=2 for m=2. In particular if K is independent, all nonstar variables are mixed, since a pure variable would have nonempty K-K product, forbidden. Then the sharper bound applies to the entire temporary core.

As a separate check, each pure variable contributes two different occupied slots while each mixed contributes one; the unweighted total is <=2 binom(m,2). This follows from the same-side uniqueness and is consistent with, but weaker than, the weighted sharp-leading-coefficient estimate above when combined with the mixed-only count.

## 5. Restore actual poles, old copies, and arbitrary old multiplicities

Use the earlier exact linear old-cover kernel: delete S isolates and collapse each consecutive same-neighborhood active S run per K gap to one representative. There are at most 3m-4 multineighbor runs, at most 5m-4 active runs overall, and the remaining core after star suppression contains only K plus multineighbor S representatives. Indeed an S singleton-neighbor old cannot contact a nonstar variable whose B from that old would have size >=2. Thus the sum of distinct old counts l_C of hidden-containing core components is <=4m-4.

The signed facial break identity of the strict-core theorem gives sign-port restoration overhead <=(l_C-2)/2 in each component of the disk core. Specifically the outer face has at least l_C old break occurrences, exhausting that portion of the 2l_C-4 face/vertex slack, leaving sum_hidden(a(v)-2)<=l_C-2, and restoring the alternating incidence blocks costs a(v)/2 actual pairs per temporary variable. Since each core component has l_C>=4 and their old counts are disjoint, the total overhead over h is <=2m-3 if any core exists, and zero otherwise. These operations have exact physical local rotations.

Restore the recorded direct demands; transfer the local whole fan of each K old to its actual positive copy pole with an opposite mate receiving that original old, costing at most m pairs and eliminating every direct old-old comparison by the vertex cover property. Restore each multineighbor S run by one local aggregate pair (cost <=3m-4). A singleton run needs no further paid pair: its single recorded edge now touches the positive K copy, and the old representative's single-wire fan can be duplicated in the prescribed local order at no extra cost. Restore isolates unwired. This is exactly the previously verified physical fan transfer with maximum semantics, not an arbitrary free placement of duplicate roots. Total additional cost beyond h is <=6m-7.

Combining with Section 4 yields binom(m,2)+8m-10 in general and binom(m,2)+7m-7 when K independent, for m>=4 (small exact maxima are stronger). The previous exact family b5-circular-old-cover-half-quadratic-plus-linear-sharp-family-proof.md gives binom(m,2)+2m-1 with minimum cover exactly m and no direct edges. Its unaugmented triangular grid gives binom(m,2) even with all direct edges permitted. Thus the leading coefficient in the worst feasible paid-price function is exactly 1/2 in both permission extremes, and uniformly between them.

## 6. Independent exact native controls

The standalone Node replay begins with actual physical networks, executes the earlier full matched contraction, productive deletion, strict hidden SCC/equal-set reduction, star suppression and signed-port restoration, and verifies exact old reachability, plane rotations and designated boundary cycle. In addition it constructs two-sided common-pair positive geometry and eight augmented triangular grid stocks m=2..9 by explicit verified pole rotations; the latter normalized cores exhibit binom(m,2)+m-1 temporary coordinates.

On 226 actual stocks (217 boundary stocks), it checks all old covers for the small instances and explicit/greedy covers for bigger stocks, including the designated minimum source covers on the augmented triangles. 4,760 verified covers; 13,241 candidate extreme-pair-slot options; 202,546 independent proper-ancestor tests (exact DAG reach); 4,061 occupied side-bank distinctness tests; 3,461 chosen variables, including 2,917 mixed and 544 pure; 4,005 weighted slot incidences with 544 independent dual-orientation choices. The mixed-only double and mixed-pure double controls cover 80 and 30 actual banks, respectively. It verifies 5,494 direct no-alternation incidence tests, 84 distinct double-with-mixed pair comparisons, and all 4,760 weighted core bounds. The two-sided common-pair construction is a positive example where two slots of one pair are genuinely necessary in the strict core, not a fictitious one-slot theorem; choosing different old covers of the same actual geometry supplies mixed-pure double positive controls. The replay also continues the old face-count and restoration checks: 43 core components, 443 temporary variables, 451 restored actual pairs, 2,804 face darts, 896 exhausted directed paths, 2,004 hidden visits, 226 complete old-reach comparisons and physical rotations. All controls pass; runtime 1.542 s, exit 0. The arguments of Sections 2–5 are analytic and all-size, not conclusions extrapolated from these finite controls.
