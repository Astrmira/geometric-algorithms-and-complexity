# Sharpened general signed planar paid-budget bound and its circular refinement

## 1. Statement and status

Let H be an arbitrary simple old demand graph on n old labels in the original continuous matched-polar projection model. Realizations have actual plane hidden poles in opposite matched pairs, arbitrary hidden comparison wires, old contact wires, and actual direct old edges allowed only from D subset E(H). Require the old projection to be exactly the full set of prescribed pair-sum inequalities in the common nontrivial symmetric scalar interval. No bipartiteness of H, no bound on comparison depth, and no bound on the original realization's size are assumed.

**Sharpened bound (candidate, independently audit before publication).** If such a physical planar realization exists, there is another respecting the same old placement and direct permissions with, for n>=4, at most

    n + max{ (n-2)^2 , (3/2)(n-2)(n-3) }

paid pairs (integer floor). If all old terminals are specified on one disk boundary and all actual hidden poles and open wires must lie inside, the corresponding bound is

    n + (1/2) max{ (n-2)^2 , (3/2)(n-2)(n-3) }

(integer floor). For n<=3 the trivial n old-copy bound after the star reduction below suffices (no surviving nonstar component). The quadratic *order itself is already in the current main monograph* R19FP, `paper/geometric-transversals/chapters/19-free-pairs.tex` (Theorem `thm:free-pairs`, 2k^2+2k for k distinct old neighborhoods). That source already uses equal-A/B contractions, degree-one suppression, the signed break identity and three-break triangles. This note explicitly reconstructs those mechanisms, strengthens the strict path-size/triangle-slack arithmetic, and adds the general nonbipartite fixed-disk-boundary improvement using the exterior face's length and break charge. It is not a claim of priority for the quadratic order or the original reduction idea. The separate shortest-path/essential-orbit compression is another route with a weaker general order.

The sharpened theorem gives an upper bound conditional on realizability, not feasibility of every graph or an efficient minimum-budget algorithm. Sections 2–9 supply a self-contained proof of the refined bound and actual geometry; Section 10 compares the distinct-neighborhood version in current main. The new analytic coefficients and boundary hypotheses deserve independent audit.

## 2. Literal reachability, physical matching contraction, and productive reduction

For each actual hidden opposite pair temporarily contract its matching edge in the physical plane graph to one hidden vertex, keeping a sign on every incidence to distinguish which actual pole it touched. This operation is only a temporary representation of a single scalar with both signs, not discarding the opposite-sign rule. An edge between incidences representing literals u,v imposes value(u)+value(v)<=0, i.e. two order implications u->bar(v) and v->bar(u). An old label has its positive source i and its negative sink bar(i), with the actual incidence at the old vertex always positive. The exact continuous old projection is determined by source-to-sink reachability as in the original matched-polar lemma. It has no unwanted old self-reach. The reverse-complement of any literal arc/path is an arc/path.

Retain only wires on productive old-positive to old-negative routes and their matched pairs, deleting unproductive pairs. The reverse-complement path ensures both arcs of a retained physical wire are productive. Every surviving hidden literal is reachable from some old source and reaches some old sink. In particular no productive hidden literal reaches its complement; more strongly no productive source (old or hidden) reaches both opposite literals of any coordinate, for composing the two old-source prefixes with the reverse-complement of one would give old self reach.

For a hidden literal u define A(u) to be the set of old labels whose source reaches it, and B(u) the set of old labels whose sink can be reached from it. Reverse-complement gives B(u)=A(bar(u)). These sets are both nonempty and disjoint for every productive u, by the old self-reach prohibition. Every hidden arc u->v satisfies A(u) subset A(v), B(v) subset B(u).

We will keep the temporary physical embedding and exact projection during all reductions. It will be restored to actual separate poles in Section 9.

## 3. Exact paired contraction and deletion operations for arbitrary old demand

### 3.1. Strongly connected equal-value blocks

In the productive graph an oriented strongly connected component cannot contain both signs of any variable. Its reverse-complement gives a distinct SCC. Every literal of an SCC has identical scalar value in every feasible lift because of its two-way inequality paths, and all opposite SCC labels have its negative. Its underlying temporary physical hidden vertices form a connected graph (expand the SCC's implication paths along physical comparisons; the original matching has already been contracted). Contract a physical spanning tree of this paired SCC block into one temporary signed hidden vertex, selecting one orientation and adjusting each incidence sign relative to it. Internal comparison loops are tautological equalities between opposite incidences at that vertex and can be deleted. A same-sign loop would give opposite reach in a productive block, which is impossible. The contraction exactly preserves the projected scalar constraints because every scalar in the block was already equal in the indicated orientation. The physical graph is still embedded; old locations never change. Repeat over paired SCCs. The oriented hidden literal graph is now acyclic.

### 3.2. Equal predecessor or successor contraction

For any directed hidden arc u->v between distinct physical hidden vertices, if A(u)=A(v) or B(u)=B(v), we may identify the scalar values of u and v (with their opposite values identified correspondingly). To show exact old reachability preservation, this identification is equivalent at the literal level to adding the reverse arc v->u and its reverse complement bar(u)->bar(v), then identifying their equal SCC labels. No new old-source to old-sink reachability arises when these two arcs are added.

Indeed if a new old-reach path exists, choose a simple one. It cannot use both new arcs: in the order v->u then bar(u)->bar(v) the original segment between them would be a path u->bar(u), forbidden in the productive original graph; the other order gives bar(v)->v. If it uses just v->u, equality of A sets entails its old source already reaches u in the original graph, when A equality is the hypothesis. Its suffix then existed originally. Alternatively if B equality is the hypothesis, its original old sink already is reachable from v, so concatenate that old prefix instead. The argument for just bar(u)->bar(v) is the reverse-complement of this argument (using the corresponding equality of the opposite B or A sets). Thus every changed reachability would already exist, including any proposed self-reach.

Now contract physically the actual edge corresponding to u->v, aligning its two oriented scalar values, with the indicated sign updates of all other darts. No added reverse edge need be drawn: the equality identification represents both arcs by merging the actual endpoints of the existing contracted comparison. The resulting temporary signed graph is plane, with the same old projection by the exact reachability characterization. Additional hidden SCCs that form can be contracted as in Section 3.1. Every surviving hidden literal remains productive by mapping its previous source and sink paths to the contraction. Thus productivity and no-opposite-reach continue, and A and B of every surviving literal are preserved in the appropriate merged orientation whenever it follows from that equality; at least the old projection is always preserved. Recompute A,B as needed.

Repeat the contractions until none applies. Each such physical contraction decreases the number of hidden vertices, so the process terminates. All surviving directed hidden arcs then strictly grow A and strictly shrink B. This step does not require H bipartite or any globally consistent choice of source color.

### 3.3. Redundant physical comparators, loops, and parallel edges

Delete duplicate same-signed wires. A physical comparator is also redundant whenever its implication arc has a path with the same endpoints avoiding that arc, in the productive graph. Such an alternate path cannot use its reverse-complement arc: if the first arc is u->v, traversing bar(v)->bar(u) would mean u reaches bar(v) as well as v, forbidden. Thus the alternate path avoids both physical implications being deleted; its own reverse-complement path replaces the other arc. Deleting the actual comparator preserves all literal reachability. It suffices equivalently to check deletion of both explicitly. Repeat whenever needed. At the fixed point no such paired-redundant physical edge remains.

After contractions remove tautological loops. Non-tautological loops would introduce forbidden opposite reach. There are no actual parallel edges between two distinct hidden temporary vertices with different incidence signs. If only one endpoint sign differs, their order arcs (or reverse complements) force some productive literal to reach both opposite literals of the other variable. If both endpoint signs differ, one of the arcs is reversed by the other comparator, placing their associated literals in a common SCC, which was contracted. Parallel old-hidden contacts in opposite signs would yield old self-reach; same-signed duplicates were removed. Direct old-old edges may remain temporarily, but exclude these edges from the core face counting below. This gives a simple physical graph on the temporary signed vertices and old labels, after the stated deletions.

Deletion of redundant edges preserves A and B, and therefore strict growth/shrinkage on the surviving hidden arcs.

## 4. Star elimination after the strict-growth reduction

A productive hidden variable is called star if one of its literals u has |A(u)|=1, say A(u)={a}. Once Section 3 has terminated, u has no incoming arc from a hidden literal: any such productive predecessor would have a nonempty predecessor set contained in {a}, hence identical A, forbidden by the completed contractions. Its only incoming arcs are therefore from the actual old source a, and after duplicate deletion there is exactly one (productivity). The physical old contact giving this arc is a--bar(u). No other physical comparator is incident with the opposite sign bar(u) of this temporary variable: each such incidence would give another incoming arc to u. Equivalently all its remaining incident darts have the sign of u, and give outgoing arcs of u and incoming arcs of bar(u).

If the opposite literal also has singleton predecessor set {b}, the two physical incidence sides are each a single old contact. Their distinct old labels a,b give a demanded pair. Remove the temporary variable and put its direct old chord in the skeleton along its original physical path. Duplicate direct wires can be ignored. This exactly preserves the old reachabilities through it.

If just A(u) is singleton, contract the physical edge from a to the temporary vertex, merging the oriented value of u into the old value y_a. This is a physical plane edge contraction into the old endpoint, keeping the old at its root. All remaining incidence darts at the variable have orientation u and hence become legitimate positive old incidences. The removed contact a--bar(u) is tautological after the identification. At the directed level, all former outgoing arcs u->v are replaced by a->v, with their reverse-complements bar(v)->bar(a); the only incoming arc of u and the corresponding outgoing arc of bar(u) were the removed contact. Since the only source feeding u is a and it has no hidden predecessor, these replacements preserve exactly all old and remaining-hidden reachability: every new shortcut lifts through that contact and old u, and every original productive path using u/bar(u) can be shortened by the corresponding shortcut. Paths cannot concatenate through other old sources/sinks. Direct old chords that arise from two adjacent star branches are simply retained in the skeleton; they generate the corresponding legitimate H edge.

This operation may be repeated for all star physical variables. They never introduce new signs at the contracted old vertex. An old-boundary root remains at its original old port and all contracted subedges are on the interior side; equivalently keep an auxiliary untouched boundary cycle with one dummy between each consecutive old label during the contractions. In the unrestricted placement case the ordinary plane minor contractions keep each old root without identifying two old labels.

By preservation of surviving literal reachability, A and B and strict hidden-arc growth remain. No new hidden SCC or opposite reach appears. Delete redundant comparison pairs again if needed (their deletion preserves full reachability); the remaining hidden arcs are still strict. All remaining hidden literals have |A|,|B|>=2, the **nonstar core**. At each such literal indegree is at least two: indegree one from an old source would give singleton A; indegree one from a hidden literal would give equal A to that predecessor, both impossible. The analogous outdegree assertion follows either by B or reverse-complement. This is the only minimum-degree property required for the counting proof.

Remove the direct old edges temporarily for the core graph count (record them for later restoration). They have no effect on hidden reachability because they end at old sinks. Every connected component of the remaining temporary graph containing hidden vertices has at least four distinct old labels, since its nonstar coordinate's disjoint A and B are of size >=2 and old reach cannot go through other components. Distinct such physical connected components have disjoint old label sets, since otherwise they would share an actual old vertex and be connected. Isolated olds can be ignored for the core count.

## 5. Universal signed facial break identity

Consider one connected hidden-containing temporary component, with l distinct old vertices (l>=4), h hidden temporary variables, e physical comparison/contact edges, and f ordinary planar rotation face walks. It is simple, without loops or old-old edges, as above. At every hidden vertex v write a(v) for the number of sign changes in the cyclic sequence of its incident darts. Both incidence signs occur (each of the two orientations has indegree and outdegree at least two), so a(v) is even and >=2. All incidences at an old have the same sign.

For an oriented face walk F call a turn a break when its two adjacent incidence signs agree. Write s(F) for the actual number of break occurrences (count multiplicity even on a nonsimple walk or bridge). Counting all corners over face walks gives

    sum_F s(F) = 2e - sum_hidden_v a(v).

With Euler l+h-e+f=2 this yields exactly

    sum_F (s(F)-2) + sum_hidden_v (a(v)-2) = 2l-4.       (I)

Every term is nonnegative. We already know a(v)>=2. A walk with zero breaks would be a closed directed logical walk (a comparison arc reaches the sign opposite its arrival incidence, which is the outgoing incidence at every ordinary turn), contradicting the acyclic literal graph. A walk with exactly one break can be started at that break's outgoing incidence; all intervening ordinary turns give a directed path returning to the opposite of the starting literal, forbidden by productivity (or old self-reach if that vertex is old). This reasoning uses actual occurrences only, so remains valid with non-simple walk boundaries or repeated vertices.

## 6. Triangular face charge in general nonbipartite demands

This is the step replacing the earlier bipartite triangle exclusion.

A length-three facial walk in the simple graph is an ordinary triangle. It cannot have zero or one breaks by Section 5. If it has exactly two breaks, let v be its unique ordinary turn and u,w the other two vertices. The directed two-edge route u->v->bar(w) along the triangle connects exactly the signed endpoints of the third edge u--w, since the incidence signs at both u,w agree across their two triangle sides and the incidences at v are opposite. Thus the third edge's implication arc, and its reverse-complement, are redundant using the other two actual edges. This contradicts the completed redundant-comparator deletion. The argument applies as well if one of u,w is old (an old cannot be an ordinary turn). As there are no old-old core edges, no triangle with two olds occurs.

Hence **every triangular core face has exactly three breaks**, and contributes one to the face slack s(F)-2 in (I). Let T be the number of triangular faces. Every other face walk has length at least four: no loops or parallel edges exist; a length-two facial walk traversing the same bridge back would have to reverse immediately at each endpoint, hence both endpoints would have degree one and comprise the entire connected component, impossible since a hidden core vertex has physical degree >=4. Consequently

    T <= 2l-4,
    2e >= 4f - T,
    2e - 4h <= 4l-8 + T.                                   (F)

If all old labels are on the disk boundary, each of the l distinct old vertices occurs in the outer face walk (the preserved boundary/root contractions assure this). No two consecutive old vertex occurrences on that walk can be adjacent without at least one intervening hidden occurrence, so its length is at least 2l. It also has at least l breaks, one per old occurrence. Since l>=4, the outer face is not triangular. Its contribution s(F_out)-2 is at least l-2. Thus

    T <= l-2,
    2e >= 2l + 4(f-1) - T,
    2e - 4h <= 2l-4 + T.                                   (B)

The simultaneous sign-restoration slack below leaves these triangle charges explicit.

## 7. Edge exhaustion by increasing directed literal paths

In the oriented literal DAG of this reduced component, pair as many incoming arcs with outgoing arcs at each hidden literal as possible, bijectively on these selected pairs. Every arc then lies in an edge-disjoint directed path (some may start/end at hidden literals, since degrees may differ). Acyclicity ensures no paired-arc closed cycle. The total number P of such paths equals the sum of positive outgoing-minus-incoming degree imbalances, since each path has precisely one unpaired initial outgoing arc. At old sources this contribution is their actual physical degree, at old sinks zero. If a hidden temporary vertex has oriented literal indegree a and outdegree b, its complement has degrees swapped and their combined imbalance contribution is |a-b|<=a+b-4, because both a,b>=2. Its physical degree is exactly a+b: each incidence at either sign contributes an outgoing arc to that sign and an incoming arc to its complement. Therefore

    P <= sum_old degree + sum_hidden(degree-4) = 2e-4h.

Each hidden literal appears in at least max(indegree,outdegree)>=2 directed path occurrences, since every edge is exhausted and a directed path visits a literal at most once. Each hidden physical variable has two literals, so there are at least 4h hidden-literal visits across the paths.

Each path has at most l-3 hidden-literal visits. Indeed along consecutive hidden arcs the A sets grow strictly, and along a path all A set sizes are in the range 2,...,l-2 (A,B disjoint, both >=2 and their old labels are in this component). Old vertices can occur only at path endpoints; there are no old intermediate vertices. Thus the l-3 possible sizes bound its hidden vertex count even when some paths begin/end at hidden variables. This gives

    4h <= P (l-3).                                         (P)

Combining with (F) or (B) bounds h by quadratically many hidden temporary variables without any global bipartiteness.

## 8. Restore actual physically separate poles, get sharp coefficients of this proof

At a hidden temporary signed vertex v let a(v)=2j. Its incident darts are partitioned into exactly 2j alternating contiguous sign runs. Replace a small disk around this vertex by j actual paid pairs laid out in the alternating cyclic order of the runs, each with its two opposite poles on the corresponding two consecutive sign sectors. Join the pair's end pole to the next pair's starting pole by an actual comparison around the small polygon: these cyclic inequalities force equality of all j oriented scalar values. (For j=1 use the single original-style matching edge and no equality comparator.) Reconnect every existing incidence dart to the actual pole within its sign block. The alternating matching/comparison cycle and separated local sectors are plane. Distinct tiny neighborhoods are disjoint. This restores exactly a single scalar's signed meaning, keeps all outside wires and old roots, and does not change old projection. The cost is j pairs, so the total extra paid count over h is (1/2) sum_hidden(a(v)-2).

From (I) and the three-break triangle slack, this extra cost is at most (l-2)-T/2 in the general plane case. Combining (F),(P) gives the restored paid count p in this connected core piece at most

    [(4l-8+T)(l-3)]/4 + (l-2) - T/2
      = (l-2)^2 + T(l-5)/4.

Use 0<=T<=2l-4. For l=4 the coefficient of T is negative, and for l>=5 nonnegative. Thus in all cases l>=4,

    p <= max{ (l-2)^2 , (3/2)(l-2)(l-3) } = phi(l).

In the disk-boundary case the outer face consumes l-2 of the slack, so the extra restoration cost at most (l-2)/2 - T/2. From (B),(P),

    p <= [(2l-4+T)(l-3)]/4 + (l-2)/2 - T/2
      = (l-2)^2/2 + T(l-5)/4
      <= phi(l)/2,

using 0<=T<=l-2. These are rigorous bounds from face count with the appropriate sign-port restoration, not counts merely of temporarily contracted vertices.

Distinct connected hidden-containing core pieces have disjoint old sets of sizes l_i>=4 and sum l_i<=n. The function phi is increasing in this range and superadditive for arguments >=4: phi(4)=4, phi(l)=(3/2)(l-2)(l-3) for l>=5, and direct expansion checks phi(a+b)>=phi(a)+phi(b) for a,b>=4 (the quadratic cross term dominates the fixed low-size exception). Therefore sum phi(l_i)<=phi(n), or half this on the disk boundary. If no core piece remains, its paid cost is zero. All reductions and restorations have preserved exact projection of a skeleton with actual direct old edges recorded in Sections 3–4.

## 9. Remove unpermitted direct wires with at most n additional paid pairs

Restore all recorded direct old edges in their physical skeleton positions. If some are not permitted by D, an ordinary old-copy operation at every old label (or only a cover of forbidden direct edges) removes them within at most n paid pairs. For old value y_a, place a new actual opposite pair inside a small neighborhood at the original old root, designate its positive copy pole as the new junction for the *entire* old fan, and attach the original old terminal to its negative mate. The new contact enforces y_a<=w_a where w_a is the positive copy scalar. The actual fan transfer can be performed in the old root's own disk or half-disk, respecting all previous cyclic incidence orders: move the fan junction slightly inward, leaving a free local sector for the original root-to-mate contact and its matching edge. Different old neighborhoods are disjoint. In the boundary case the entire transfer remains on the interior side. All former direct edges incident to transferred old vertices now become comparisons with copy poles (which is allowed at arbitrary comparison depth).

At the semantic level every new lift gives copy values w satisfying the exact skeleton H inequalities and y_a<=w_a (equality for uncopied labels), hence y also satisfies H. Conversely for any allowed y choose w=y and lift the skeleton, so no legitimate old point is excluded. Copy poles have the same symmetric scalar interval. This proves exact projection and does not introduce any unpermitted actual direct old edge. Using all n copies always suffices.

Add at most n to the core paid bound obtained in Section 8. This establishes the stated general and boundary quadratic upper bounds, subject only to the original existence of an exact physical plane realizer. For n<4 no nonstar piece can occur; the star reductions followed by old copying immediately give the small bound. The proof does not assume H itself is bipartite or geometrically drawable by its old chords.

## 10. Distinct-neighborhood comparison to current main R19FP

The current main theorem states the free-placement cap 2k^2+2k, where k is the number of distinct old open neighborhoods. Equal open-neighborhood classes are independent and have complete or empty mutual adjacency. Deleting all but one representative per class preserves realizability of the quotient (old terminals never occur inside another source-to-sink path). Conversely each representative may be replaced by a paid pair with its old word transferred to the positive copy pole, and all members of that class attached to its negative mate. The copy scalar may be set to the maximum value of its original class, so cross-class complete adjacency makes the exact original projection both ways. A free plane fan at the relocated representative realizes such a class fan with one pair. This is the same multiplicity restoration as current main, not a new contribution.

Apply our Sections 2–8 (before the generic old-copy cost of Section 9) to the quotient k old labels. Its core plus direct skeleton costs at most phi(k) for k>=4. Restore each of its k classes by the single copy pair just described, transferring its entire quotient fan. This simultaneously restores multiplicities and removes all direct old-old wires, if forbidden, so the cost of Section 9 need **not** be added a second time. The resulting bound in precisely the free-placement distinct-neighborhood model of current main is

    phi(k)+k = k + max{(k-2)^2, (3/2)(k-2)(k-3)}

for k>=4. If direct old-old wires are allowed, singleton classes need not be copied; this only lowers the bound. For k<=3 the core is empty, and k class copies suffice. The original asymptotic quadratic lower bound is unchanged, so this is a coefficient refinement of a known order.

There is also a distinct-neighborhood version in the fixed boundary model **when all original twin classes occur as single contiguous runs of the prescribed circular old order**. First retain one per run; the quotient remains a realizable disk embedding. Use the half-core bound phi(k)/2, then restore each contiguous class fan near its single quotient port. Old class members can be arranged close together along that boundary sector in their prescribed within-run order, and a boundary-order-preserving homeomorphism maps them to the designated original positions. All open wires and the extra pairs remain in the disk interior. Thus its cap is k+phi(k)/2. Arbitrarily interleaving twin classes do not justify this quotient restoration, so the earlier general fixed-boundary result uses n, not k.

## 11. Independent exact physical reduction controls

The standalone Node replay starts from actual integer-coordinate plane stocks, including the free-placement extremal clique family, genuine nonbipartite three-break selector triangles, a deliberately redundant two-break triangle, alternating-sign equality rings, directed nonstar grids and long equal-bank chains, plus deterministic random plane stocks. It executes actual signed rotation contractions of matched edges, productive deletion, paired SCC and equal-A/B contractions, redundant comparison removal, singleton star contractions into old roots, then independently tests every reduced connected component's face/slack accounting and directed path exhaustion. It restores alternating sign-run cycles and finally copies every old root to remove all direct residual edges, checking complete original reachability and genus-zero rotation, and exact marked boundary cycle whenever prescribed.

Native exit 0. On 217 input stocks (62 with nonempty demands), there are 114,578 exact physical segment checks, 1,399 matching contractions, 129 SCC contractions, 86 equal-set contractions, 29 star contractions, one deliberate two-break triangle redundant removal, 925 repeated old projection checks, 34 remaining core components with 285 temporary hidden variables, 76 genuine three-break triangular faces, 1,876 face dart occurrences, 600 directed exhausted paths and 1,372 hidden visits. Restoring 293 actual paid pairs checks all 217 core old projections, then all 217 full-copy projections and full plane rotations including the 208 original boundary cycles. The long equal-A/B chain of 60 pairs contracts to one paid pair on its four-terminal core; an 80-pair alternating ring contracts to one logical variable then restores precisely three physical pairs for its six alternating ports. These exact controls substantiate the refined sign accounting and physical restoration; no finite test is used to replace the analytic proof.
