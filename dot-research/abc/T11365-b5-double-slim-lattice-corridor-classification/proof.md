# Exact lattice types of saturated optimal B5 old-demand corridors

**Status: proved exact representation theorem.** The possible finite lattice types of an old-demand corridor of a globally reach-saturated, minimum-paid-price fixed-circular B5 witness are precisely the finite lattices with at least three elements for which BOTH the lattice and its dual are slim. Every such lattice L has an explicit exact physical realization whose whole prescribed corridor is L and whose minimum paid price is exactly |L|−2. The converse chooses an explicit circular old order and old support graph; it is not a claim about realizing the lattice in an arbitrary prescribed old order or arbitrary given graph.

As usual a finite lattice is slim if its set of nonzero join-irreducibles has width at most two. For its dual, slimness means that the set of nonunit meet-irreducibles has width at most two. We call this the two-sided slim condition explicitly, without assuming semimodularity, modularity or distributivity. In particular the nondistributive N5 and arbitrarily long horizontal sums of two chains occur already at exact minimum paid price, while M3 cannot occur as a sublattice of one of these saturated corridors.

The new result is a cross-domain geometric realization/classification statement, not just a sufficient lattice shape observation. The cost lower bound uses the actual positive-port sector constraint and exact physical interval intersections; it counts necessary hidden banks in ALL realizations of the constructed old support, not only the supplied Hasse drawing.

## 1. Model, prior saturation theorem and exact claim

Work in the ordinary fixed circular signed planar matching B5 model. Each old root a has source a+ and terminal a− with no old transit; a physical hidden pair has mate poles p,p*. Comparison p--q generates arcs p→q* and q→p*, so every literal reach has reversed contraposition. No old self, direct old-old comparison, or undesired old pair support is allowed. Cost counts actual hidden matching pairs only. For each productive hidden literal define sink set A(p)={old a:p→a−} and origin set B(p)={old b:b+→p}=A(p*).

The preceding grounded global saturation theorem ensures one may choose a minimum-price witness with all hidden pairs productive and
$$
p\leadsto q\quad\text{iff}\quad A(q)\subseteq A(p),\ B(p)\subseteq B(q).
$$
In such a saturated witness, if two productive states have a common old origin, then inclusion of their sink sets alone is equivalent to their reach in the reverse inclusion direction. The mate-dual property holds for common old sinks. Every old-demand corridor from b+ to a− in such a witness (including the endpoints, quotienting true directed SCCs) is a finite bounded plane lattice in the actual directed reach order. Join has sink intersection and meet has origin intersection for its hidden states, with singleton endpoint exceptions handled by actual old-terminal/old-source reach. These earlier theorems follow from the physical rooted Hasse no-increase normalization and global literal reach comparison. Here we strengthen their lattice consequence to a precise class and prove its reverse realization at optimal cost.

**Theorem.**
(a) Every corridor lattice of a saturated B5 witness (minimum price need not be assumed for this direction) has at least three elements, and both J(L) and M(L), the usual nonzero join-irreducible and nonunit meet-irreducible sets, have width at most two.
(b) Conversely, for every finite lattice L with |L|>=3 satisfying those width conditions, there is a specified old circular graph and a saturated physical witness of minimum paid price exactly |L|−2, such that a designated old-demand corridor is order-isomorphic to L.
(c) The graph in (b) can be chosen bipartite, with its entire productive hidden SCC order the disjoint union of L minus its two endpoints and that order's dual, with the mate involution exchanging them.

Part (a) applies to the saturated representative available for any feasible graph, not to all arbitrary unsaturated optimal witnesses. Parts (b,c) show the condition is complete as a characterization across constructible graphs and their fixed orders.

## 2. Necessity: two one-operation embeddings, including old endpoints

Fix a directed old-demand corridor from old b+ (bottom) to old a− (top) in a globally saturated witness. Let L be its actual SCC reach lattice. Every path from b+ to a− uses at least one hidden paid pair because a direct old-old comparison is forbidden, so |L|>=3. Hidden SCC elements have common old origin b and common old sink a. Their sink sets are intervals in the inherited linear order of N(b) cut at b; their origin sets are intervals in N(a) cut at a, by applying the positive descendant-interval theorem to the mates. Within hidden SCCs, reach is exactly reverse sink inclusion, and exactly ordinary origin inclusion, by saturation. Identical interval labels in a common positive root region give one actual SCC.

We construct an injective join-preserving order embedding into a product of two chains. Use 1-based interval endpoints l,r in the ground order of N(b). For every hidden SCC v put
$$
f(v)=(l,-r).
$$
Reach increases both coordinates. For distinct hidden SCCs this is injective because their nonempty A labels cannot coincide with a common old origin b. For their join, when hidden, its sink set is the exact nonempty intersection, so f(join)=componentwise max of the f-values.

The actual OLD endpoints require care: old b+ can have the same full sink label as a hidden SCC but is a distinct element, since no old transit/incoming. Old a− can have the same singleton label as a hidden SCC but is a distinct terminal element. We therefore assign f(bottom) an artificial pair strictly smaller than every other coordinate pair. For top, let i be the position of a in N(b).
- If no hidden SCC of this corridor has singleton sink {a}, assign f(top)=(i,−i). It is distinct from every hidden label. Any join of two hidden elements which equals top has exactly this singleton sink intersection, hence their componentwise max is indeed f(top).
- If some hidden SCC has sink {a}, that SCC is reached from EVERY hidden element of the corridor by common-origin saturation (singleton included in each sink set). Therefore the join of two hidden elements never equals top: they already have a hidden common descendant. In this case assign f(top) an artificial pair strictly larger in both coordinates than every other pair. The formula for joins among hidden states remains valid, and joins with top trivially hold.

Joins with the bottom also preserve max. Thus f is an injective order embedding of the WHOLE actual lattice L, with old endpoints separate, preserving joins into the componentwise maximum of two finite chains. It is not required to preserve meets.

Dually, using origin interval [p,q] in N(a) and coordinates (−p,q), obtain an injective meet-preserving order embedding g. Assign the old top an artificial pair strictly larger than all other values. For the old bottom, retain its actual singleton origin coordinate if no hidden SCC has that singleton origin; otherwise assign an artificial smaller pair, since every meet of hidden elements then has a hidden common predecessor. This is the exact endpoint-dual argument. Componentwise min gives all meets, including the old endpoints. Again this does not assert g preserves joins.

### 2.1. These embeddings force two chains of irreducibles, not just breadth two

Let f=(f_1,f_2) be any injective join-preserving order embedding of a finite lattice into the product of two chains. For coordinate k and threshold c, the set of elements with f_k(v)<=c, if nonempty, is a down-set closed under joins, hence is the principal ideal of its maximum z_k(c). The maxima z_k(c) for a fixed k form a chain as c increases. For any u,
$$
u=z_1(f_1(u))\wedge z_2(f_2(u)).
$$
Indeed u is below both terms; any common lower bound has both coordinates at most those of u and so is below u by the order embedding. If u is meet-irreducible and not the top, this identity forces u to equal one of the two terms (otherwise it is a meet of two strictly greater elements). Thus every meet-irreducible belongs to one of the two z-chains. Its width is <=2. Applying the dual argument to g proves that join-irreducibles likewise lie in the union of two chains. This proves (a).

This strengthening does not follow from breadth two alone. For example the join-preserving product embedding also forbids any M3 **sublattice**, not merely a cover-preserving M3: for three pairwise incomparable points in a product of two chains, sort by strictly increasing first coordinate, so their second coordinates strictly decrease. The three pairwise componentwise maxima cannot all be equal. The three middle elements of M3 would require exactly that. N5 is not forbidden; the following theorem realizes it and many others.

## 3. Classical lattice embedding fact used in the reverse direction

We use the standard finite slim-lattice outer boundary result, specifically Gábor Czédli and E. Tamás Schmidt, *Slim Semimodular Lattices. I. A Visual Approach*, Proposition 5 and Lemma 6, author PDF:
https://math.bme.hu/~schmidt/papers/118.pdf

The paper explicitly separates these elementary statements from a semimodular assumption (the sentence preceding Lemma 2). Its cited results give planarity for a finite slim lattice, and Lemma 6 situates every nonzero join-irreducible on the left or right outer boundary chain in ANY planar diagram. Apply the same result to the dual diagram, which is also slim, to conclude that every nonunit meet-irreducible of our L is likewise on the boundary of that SAME diagram. We use only these finite general lattice facts; no semimodular or 4-cell assumption is imposed on L. Standard finite lattice generation by join-irreducibles and by meet-irreducibles is used below (it follows by recursively decomposing reducible elements until reaching irreducibles).

Thus choose an upward planar Hasse diagram of L with its two exterior maximal chains from bottom 0 to top 1. Both kinds of irreducibles lie along them. A linearly decomposable articulation can belong to both sides; choose one side for attaching leaves at that element. This known outer-boundary result is the only external structural lattice ingredient in the realization; the price analysis and B5 transfer are new arguments here.

## 4. Explicit reverse construction and its physical embedding

Let L be a finite two-sided slim lattice of at least three elements. Write
- J*=all nonzero join-irreducibles, excluding 1 if necessary;
- M*=all nonunit meet-irreducibles, excluding 0 if necessary.

For every internal lattice element u∈L\{0,1}, make one hidden matching bank. Regard bottom 0 as actual old source x and top 1 as actual old terminal a. Add one extra old source y_j for each j∈J*, and one extra old sink t_m for each m∈M*. These are distinct old sites even if an element is both join- and meet-irreducible. The underlying directed positive network consists of the Hasse cover edges of L oriented upward, plus source leaf y_j→j and sink leaf m→t_m. No internal vertex u is removed. If J includes the top, we omit its extra source leaf (it is not needed to distinguish any internal element). If M includes the bottom, omit its extra sink leaf (also unnecessary for internal elements). This avoids prohibited old-old comparisons at the endpoints.

All y_j,t_m leaves are inserted into the exterior of the chosen planar lattice diagram at their respective irreducible elements, which lie on the two outer boundary chains by Section 3. Along each boundary chain in the direction 0→1, insert the source leaf at an element before its sink leaf if both occur there. More explicitly at that element's exterior face corner, the boundary arrives along an entering positive edge and leaves along an outgoing positive edge in the upward traversal. Place the source-leaf incidence adjacent to the entering negative side, the sink-leaf incidence adjacent to the outgoing positive side. Both leaves are short exterior arcs; in the reverse boundary traversal their order reverses. If an element occurs on both boundaries choose a single exterior corner and attach both leaves there in this order. The two old endpoints and all leaves have a simple enclosing rim in the resulting specified old order. This gives their actual fixed circular order: follow one boundary upward from x to a and the other back down to x, inserting the leaves in their just-defined order. The proof applies to this explicit order, not arbitrary reordering.

An upward planar Hasse diagram has all incoming and outgoing incidences in respective contiguous blocks (or use the elementary bipolar face argument of the earlier rooted theorem). The exterior leaf placement preserves those blocks. Physically split each internal element into a negative pole to receive incoming comparisons and a positive pole for outgoing comparisons, joined by its matching edge. The local split introduces no crossing. A directed positive edge u→v is the comparison of u's positive pole (or old source x or y_j) with v's negative pole (or physical old terminal root a or t_m). This comparison produces the desired positive arc and its reversed mate arc. No 0→1 cover edge exists since L has an internal element; every extra leaf attaches at an internal element by definition. Thus all actual comparisons have a hidden endpoint. No neutral paid pair is used.

The old support is particularly simple. Let the two old classes be
$$
S=\{x\}\cup\{y_j:j\in J^*\},\qquad
T=\{a\}\cup\{t_m:m\in M^*\}.
$$
Associate x with lattice element 0, a with 1, y_j with j, and t_m with m. Demand an old cross pair between s∈S,t∈T exactly when their associated lattice elements are ordered s_label<=t_label. These are all old demands. Indeed the directed positive Hasse paths from a source reach exactly the appropriate sink leaves, and their contrapositives produce the reverse demanded relation. Positive and negative literal regions do not switch except as old source/terminal incidence convention; hence no same-class pair or old self can arise. This is an actual fixed-order bipartite exact old support graph.

### 4.1. Corridor and full signature saturation

For each internal element u its positive sink set and origin set are, respectively,
$$
A_u=\{a\}\cup\{t_m:m\in M^*,\ u\le m\},\qquad
B_u=\{x\}\cup\{y_j:j\in J^*,\ j\le u\}.
$$
For internal u the omitted bottom meet-irreducible or top join-irreducible are irrelevant to these sets. Meet-irreducible generation implies that A_u distinguishes all internal u and that A_v⊆A_u iff u<=v. Join-irreducible generation gives B_u⊆B_v iff u<=v and also distinguishes all internal u. This proves the positive signature product order; the negative states have swapped sets and reversed reach. Across opposite polarities their sink sets lie in disjoint old classes and are nonempty, so neither dominance inclusion nor actual cross-polarity hidden-to-hidden path holds. Therefore the constructed witness is already globally saturated in the sense of Section 1, not just convertible to a saturated witness later.

The corridor x+→a− consists of precisely the positive hidden banks of all internal elements, and the old x+,a− endpoints. Each such bank is on an actual x-to-a Hasse path. Other old sinks cannot transmit to a, and other old sources cannot be reached from x. No negative hidden state is reached from x. Directed reach on this corridor equals the entire L order, with each internal bank one SCC (the Hasse graph acyclic). This also proves the full productive hidden SCC order claim (c).

## 5. The price |L|−2 is globally optimal for this constructed fixed-order graph

The preceding physical construction uses |L|−2 paid matching pairs. We now derive a matching lower bound for ANY actual signed planar realization of its exact old graph in the specified circular order. This is where old-label traces force actual hidden banks; an abstract lattice representation alone would not suffice.

Choose x as the rooting old vertex in an arbitrary realization. Its ground neighbor set is precisely the old sinks T since x associated with 0 reaches all of them, and the other old sources y_j are nonneighbors of x. For each internal join-irreducible j∈J*, the exact old trace of y_j into T is the set A_j in Section 4.1. Its old position was placed at boundary chain element j, so its gap, after restricting the original order to x,T, has the following property:
- on its chosen boundary side, in the direction from x toward a, every old sink leaf preceding y_j has associated meet-irreducible m strictly below j (if there is a t_j at that same element it is after y_j by the placement convention). None of these preceding leaves belongs to A_j.
- the first old sink leaf after y_j has associated element m>=j, or is the top a itself. It belongs to A_j. If no preceding old sink exists, that side of the anchor gap is the exterior x anchor.

These statements remain true at a vertex lying on both boundary chains, because leaves there were assigned to a single chosen corner in the specified order, and that boundary chain is ordered monotonically in L. Along the opposite boundary chain, other sink leaves are farther around the cut arc, irrelevant to which anchors bracket y_j. Thus the actual consecutive gap bracketing y_j has one ground anchor in its trace, and the other anchor absent from its trace (or old x exterior).

**Single-sided port forces the entire actual label.** Use the previously proved rooted positive-sector decomposition of an arbitrary actual realization around x. Every literal path from the nonneighbor y_j+ to a T negative terminal has a neutral prefix in y_j's own exterior face sector and a first positive core entry port; the path thereafter stays P. A boundary port of either real branch in this sector has a nonempty interval D containing that branch's bracketing ground anchor. Hence y_j cannot reach any entry port on the absent-anchor branch (or a crossing port), for otherwise y_j would demand that absent anchor by concatenation. If the sector adjoins x there is only the single real attachable ground branch, as before. All first-entry D labels through the remaining branch are nested by inclusion, because the branch is an actual directed positive face path. The union of those D labels is exactly the old trace A_j: every old demanded terminal is reached after some first entry, and every root in a reached entry's D is an actual y_j neighbor. There is at least one port because A_j is nonempty. Therefore their largest label is **exactly A_j** and occurs at an actual entry state in the physical positive core. This is stronger than finding a collection of ports whose traces cover A_j; the one-sided anchor obstruction makes a single port necessary.

Furthermore A_j contains at least two sinks. Since 0<j<1, in a finite lattice some nonunit meet-irreducible m is above j; necessarily m!=0, so m∈M*. Thus a and t_m belong to A_j. This positive entry state is a hidden paid bank, not an old singleton terminal. If A_j happens to be the FULL ground set, it is still at a hidden bank and not the old x: old x is a source without an enterable negative port, and a neutral first entry from its nonneighbor cannot reach old x+ or x−. Old ports at a ground terminal only carry singletons. In particular A_j is an actual hidden label even in the full-label exceptional case.

Now every internal lattice element u is the join of a nonempty set of j∈J* below it. (The omitted top join-irreducible is not below internal u.) For every old sink t_m,
$$
u\le m\iff (j\le m\text{ for every such }j).
$$
Consequently its prescribed interval label is exactly
$$
A_u=\bigcap_{\substack{j\in J^*\\ j\le u}} A_j.
$$
All these labels are nonempty (contain old a). They actually occur in the arbitrary realization's positive core: positive D labels are intervals in the inherited T order and closed under nonempty intersection. For strict nontrivial overlap this is the actual Jordan alternating-descendant-arc meet theorem, delivering an interior positive matched pair of the exact intersection; for nested intersection one parent label is present already. A multiple intersection reduces to two extreme interval labels (largest start and smallest end). Because u is internal, again some internal meet-irreducible m≥u exists, so A_u includes a and t_m, never singleton. If A_u is proper subset of T it cannot be the old full source, nor an old terminal; its forced actual positive state must be a hidden matched bank. If A_u is full T then EVERY operand A_j of its nonempty intersection is full T, and any such j has already forced a hidden full-label entry bank by the previous paragraph. Thus the full-label exception too gives a paid pair, not merely a free old x label.

Finally all the labels A_u for internal u are distinct, since finite lattice meet-irreducibles determine u as the meet of those above it; omitting 0 does not affect internal u. Hence there are |L|−2 distinct mandatory non-singleton actual positive hidden-bank labels. A physical matching pair has at most one x-positive state and one exact D there. These labels cannot share a paid pair. Thus ANY realization has cost at least |L|−2. The constructed feasible physical network attains that bound. This proves (b) at the actual globally optimal price, including the endpoint cases.

## 6. Explicit arbitrarily long nondistributive family and a direct lower certificate

As a transparent special case, the horizontal sum of two chains with p,q>=1 internal elements (bottom and top common, all cross-chain internal elements incomparable) is two-sided slim. Its size is p+q+2, hence minimum price p+q in the preceding construction. It is nonmodular whenever max(p,q)>=2, giving a five-element N5 already at p=2,q=1. Here is a simpler fully explicit old graph and independent lower count.

Let the fixed old order be
$$
x,y_1,L_1,y_2,L_2,\ldots,y_p,L_p,a,R_1,z_1,\ldots,R_q,z_q.
$$
The sink class T={L_1,...,L_p,a,R_1,...,R_q}; sources x,y_i,z_j. x demands all T; y_i demands {L_i,...,L_p,a}; z_j demands {a,R_1,...,R_j}; no other pairs. Create a left positive chain p_1→p_2→...→p_p→a and right chain q_q→q_(q−1)→...→q_1→a. x goes to both chain starts; each y_i enters p_i and p_i also goes to L_i; each z_j enters q_j and q_j also goes to R_j. Render these as matched-pole comparisons, incoming contacts negative, outgoing positive. The two vertical combs on opposite sides of the central x-a region are planar, with source leaf just above sink leaf at each bank on its exterior flank. Their x-start and a-end edges occupy the upper/lower exterior wedges. The native coordinates use vertically separated leaf pairs and a slight quadratic outward bow of each side's old points, yielding a strictly convex old stock and no segment crossings in the contracted drawing; the physical pole rotations are independently checked.

A direct unavoidable bank count uses the p+q required carriers y_i--L_i and z_j--R_j. Every one must use a hidden pair. If two carriers meet at the same physical literal, concatenating their opposite suffixes yields both crossed source-to-target demands. For two distinct left rows i<i' the later source y_(i') misses L_i, so at least one cross is forbidden; for two right rows j<j' the earlier z_j misses R_(j'), and for opposite sides both crosses are forbidden. If two carriers meet at opposite literals of a hidden pair, reversed contraposition gives demands between their two source old roots and between their two target old roots, both prohibited by the bipartite support. Thus the chosen carriers for these p+q edges cannot share ANY actual physical matching pair. Every realization costs at least p+q, matching the comb. This direct argument is independent of the abstract slim-lattice construction.

In the corridor x+→a− every internal chain state reaches each later state on its own chain and none of the other chain. If p>=2, let u=p_1, w=p_2, v=q_q. Then u<w, while v is incomparable with them, and
$$
u\vee(v\wedge w)=u,\qquad (u\vee v)\wedge w=w,
$$
which are unequal: the modular identity fails. Reflect if q>=2. In particular saturated optimal corridors genuinely need not be modular, distributive, or semimodular. This is not a failure due to insufficient normalization: the actual signature product dominance is exact for these combs, as it is for the general converse.

## 7. Independent native validation

The self-contained replay constructs actual comparison and matching incidences and physical rotations, uses exact integer geometry where coordinates are built, independently traverses all physical face cycles and the prescribed outer rim, and reconstructs literal BFS to check full old support and self exclusions. It verifies the complete designated old-demand corridor order by all lattice element pairs, checks actual hidden sink-label distinctness/intersection identities, and verifies full productive literal signature saturation. Every source leaf trace is checked at its actual adjacent old gap: exactly one bracketing anchor is contained in its trace, the other is absent or x. Thus the critical one-sided lower-bound hypothesis is independently reproduced rather than assumed from abstract labels.

For the necessary direction, independent actual arbitrary B5 stocks are normalized lexicographically via the earlier no-increase operations, and all old-edge corridors are recovered by literal reach. For both source and terminal endpoint cases the native checker builds the join-preserving and meet-preserving coordinate embeddings with the exact singleton/end-duplication adjustments, compares all pairs and operations, and checks absence of three-element antichains among join- and meet-irreducibles.

Run `node replay.js` to reproduce the complete native summary (small mode available).

A. **Exhaustive grid-based lattice stock.** Enumerate all subsets of the indicated finite grid containing bottom/top and at least three elements. Retain those closed under coordinatewise minimum; with these endpoints they are finite meet-embedded lattices. Compute irreducibles and retain those with both irreducible widths at most two. Produce the actual B5 graph above and audit EVERY retained stock, not just an abstract example. These are grid-represented lattices, not distinct isomorphism types or a complete inventory of all lattices of that cardinality.

| grid | tested subsets | meet-closed lattices | both slim, physically constructed |
|---|---:|---:|---:|
|2×2|3|3|3|
|2×3|15|13|13|
|3×3|127|75|72|
|3×4|1023|367|331|
|4×4|16383|2499|1950|

All 2,369 retained stocks have exact complete corridor order, exact price count and one-sided trace controls. Additional 300 random larger grid closure stocks yield 80 with both slim, all physically constructed, up to 55 lattice elements, paid label count 1,284 and all traces/intersections exact.

B. **General saturated witnesses.** From 300 arbitrary actual signed-plane stocks after lexicographic global saturation, recover 4,244 old-demand corridors and test 62,954 join and 62,954 meet-coordinate operations (including old endpoints), 11,172 irreducible triples. The sample corridors happen to be chains; this is merely its empirical shape, not a structural claim. The following deliberate nonchain controls ensure the operation checks also exercise substantial branching.

C. **Actual nonchain and exact-price controls.** The explicit N5 has three paid pairs at fixed order, exact five-element corridor, literal saturation, and witnessed failure of the modular law (also distributivity). The full 5×5 and 6×7 lattice grid diagrams realize 25- and 42-element designated corridors with paid counts 23 and 40, respectively, and complete two-chain operation embeddings across all of their old corridors. The horizontal-sum family of Section 6 has checked exact corpora (p,q)=(1,1),(2,1),(1,2),(3,2),(6,4),(10,8),(20,16),(32,24), up to 114 old roots and 56 paid pairs, with a nonmodular counterexample for every pair except (1,1), all geometry/rotation/signature/forbidden-cross checks exact.

The size-unrestricted necessity and optimal reverse realization proofs establish the classification; these finite stocks are independent controls and do not infer it by enumeration.
