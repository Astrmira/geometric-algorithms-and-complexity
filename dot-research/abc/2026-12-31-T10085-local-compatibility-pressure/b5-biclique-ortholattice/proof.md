# B5 maximal-biclique ortholattice labels for every physical witness

**Status:** exact general ordinary B5 normal-form theorem. Every actual no-self physical signed planar matching witness of a fully specified old demand graph H can be stripped of nonproductive paid pairs and labeled so that each remaining paid pair consists of two complementary closed common-neighborhood sets, equivalently the two sides of a maximal nonempty biclique of H. No physical comparison edge needs to be added or changed, and every required relation stays identical. Negative conflict safety becomes a purely LOCAL comparison-edge compatibility certificate in the ortholattice of common-neighborhood concepts. The theorem supplies a general conceptual and combinatorial reduction for feasibility/price, NOT an assertion that positive path connectivity follows from local compatibility alone and NOT a solved general price formula.

## 1. Common-neighborhood closure is an ortholattice

For a finite simple old conflict graph H on a nonempty label set V, define
```
Gamma(S) = intersect_{v in S} N_H(v),  with Gamma(empty)=V.
cl(S) = Gamma(Gamma(S)).
```
N denotes the OPEN neighborhood. The absence of self means Gamma(V)=empty. These maps are defined on subsets of the old label set only.

The map Gamma is antitone: if X subset Y, then Gamma(Y) subset Gamma(X). By symmetric adjacency, S subset Gamma(Gamma(S)), since every s in S is adjacent to every common neighbor of S. Consequently cl is extensive and isotone. Also Gamma^3=Gamma: extensiveness applied to Gamma(S) gives Gamma(S) subset Gamma^3(S); antitonicity applied to S subset Gamma²(S) gives the reverse. Thus cl is idempotent. Let L be the finite lattice of closed subsets C=cl(C), ordered by inclusion. Meet is intersection, join of two closed sets is cl(C union D), bottom is empty and top is V. Gamma maps closed sets to closed sets and is an order-reversing involution on L.

For any closed C, C intersect Gamma(C)=empty because an element in both would be adjacent to itself. Furthermore
```
C join Gamma(C) =
cl(C union Gamma(C)) =
Gamma(Gamma(C) intersect Gamma²(C)) =
Gamma(empty) = V.
```
Thus (L,Gamma) is an ortholattice, meaning a lattice with an antitone involutory complement having bottom meet and top join. No distributivity, orthomodular law, or Boolean algebra identity is asserted. The lattice depends only on the actual fully specified old demand graph, not the drawn witness.

A complementary ordered pair (C,Gamma(C)) with both sides nonempty is exactly a maximal complete bipartite rectangle of H: every vertex of C is adjacent to every vertex of Gamma(C); neither side can be enlarged while keeping all cross edges because C=Gamma(Gamma(C)) and Gamma(C) is the common neighborhood of C. Conversely any maximal nonempty rectangle has its sides equal to the other's common neighborhood and hence is such a pair. Vertices within either side are not required to be independent; a rectangle is a cross-edge biclique, potentially noninduced, with disjoint sides forced by no self.

For a literal old source v define its canonical label cl({v}); for its barred terminal the complementary label is Gamma(cl({v}))=N_H(v). In particular this is not assumed to be literally the singleton v; closure may contain other old vertices, but v itself belongs by extensiveness.

## 2. Productive pruning and initial closed labels on hidden states

Use the usual actual implication graph from physical comparisons: a comparison between actual poles/literals u,v gives u -> barred v and v -> barred u, where bar denotes physical mate for a hidden literal and the formal barred sink for an old source. Every implication arc has its mate-reversal. There is no old transit and no direct comparison between two old terminals in the ordinary model. A physical matching edge itself is not an implication arc.

For each hidden literal l, let R(l) be the set of old sources reaching l by actual implication paths. If a is in R(l) and b in R(bar l), then the mate-reversed prefix from b to bar l concatenates at l with the path from a, giving a reach from a to barred b. Therefore
```
R(l) cross R(bar l) subset E(H),
R(l) intersect R(bar l) = empty.
```
In particular no old source reaches both mates. Along any implication l -> l', source reach sets are isotone, R(l) subset R(l'), and mate reversal implies R(bar l') subset R(bar l).

First delete every paid pair with at least one of its two actual source sets empty. All required old relations survive after this simultaneous deletion. Indeed on any actual old a-to-barred b path, at every visited hidden literal l the old a reaches l and, by mate reversal of the remainder of that path, b reaches bar l. Thus every visited paid pair has both source sets nonempty in the original witness, and all paid pairs of such a demanded path are retained. Conversely a pair with both source sets nonempty participates in an old demanded walk via the displayed concatenation and can remain on at least this retained productive walk; the paths used by its endpoint sources together form such a walk, and every pair of the walk satisfies the two-source condition. Deleting other pairs cannot create new old reaches, and preserves physical planarity. Thus after deletion every remaining paid pair is productive (each state is reachable from an old source), and the exact learned H is unchanged. In particular any hidden pair whose mates belonged to one strongly connected component is deleted: if either literal were reachable, both would be, forcing self. In fact for any retained pair there is not even a one-way hidden implication path from one mate to the other, as this would give one old source both reached literals.

For the pruned witness recompute the actual source sets R. Put C_l=cl(R(l)). Since R is isotone along implication arcs, so are the closed labels C. The mate-orthogonality relation is
```
C_l subset Gamma(C_bar l).
```
To verify closure does not destroy it: actual source rectangles imply R(l) subset Gamma(R(bar l)); this right-hand side is closed by Gamma^3=Gamma. Hence C_l subset Gamma(R(bar l)) = Gamma(C_bar l). The symmetric assertion follows in the same way. Thus all initial closed label pairs are already compatible and disjoint, though not necessarily complementary/maximal. They contain all actual old sources by extensiveness.

On the hidden implication graph, either work with its preorder reach relation or quotient strongly connected components to the reachability partial order P. A state and its mate belong to different components, and mate reversal defines an order-reversing involution of P. R and C are constant inside an SCC because of mutual reachability, so labels are well-defined on P. Write bar p for the involution and <= on P for reachability. Productive pruning ensures p != bar p and in fact these two are incomparable. The abstract completion argument below only needs p != bar p.

## 3. An elementary ortholattice completion lemma

**Lemma.** Let P be a finite partially ordered set with a fixed-point-free order-reversing involution p -> bar p. Let L be a finite ortholattice with antitone involution Gamma. Suppose an isotone assignment C_p in L is given with
```
C_p <= Gamma(C_bar p)   for every p.
```
Then there is an isotone assignment X_p in L with all X_p>=C_p and
```
X_bar p = Gamma(X_p)   for every p.
```
In particular the upper bound X_p<=Gamma(C_bar p) also holds with the original C values. The result is proved constructively by monotone propagation; no distributive lattice identity or satisfiability theorem is required.

Proof. Treat pairs whose current labels are already exact complements as completed. Choose any not-yet-completed unordered mate pair {p,bar p}, orient it so bar p is not <= p. Such an orientation exists because p and bar p are distinct elements of a partial order (both inequalities would imply equality). Keep the current C_p and put M=Gamma(C_p). Enlarge the current labels by replacing
```
C_q by C_q join M    for every q with bar p <= q,
```
and leave all others unchanged. The affected set is upward closed, so isotonicity is preserved: if q<=r and q is affected then r is also affected and the same join preserves order; if only r is affected then its increase poses no obstruction. All labels only increase.

No affected q can have its mate also affected. Indeed bar p<=q implies bar q<=p by reversal, so if bar q were also a successor of bar p we would get bar p<=p, contrary to orientation. For an affected q, its mate is therefore unchanged, and bar q<=p gives C_bar q<=C_p before updating. Antitonicity yields M=Gamma(C_p)<=Gamma(C_bar q). The old C_q also lies below Gamma(C_bar q) by hypothesis. Their join lies below that unchanged upper bound. Thus all mate orthogonality inequalities remain valid, including the symmetric ones (by applying Gamma). Any previously exact complementary pair remains unchanged: if q's label happens to be affected, the preceding argument bounds its enlargement above by Gamma(C_bar q)=C_q, and its mate is not affected. Both labels are thus fixed.

Finally p is not affected by design, while bar p is affected; its old label is <=Gamma(C_p)=M, so the new label of bar p is exactly M and the pair becomes completed. This completes at least one new pair without losing any previously completed pair. Finitely many steps finish all pairs. The optional upper bound follows from X_p=Gamma(X_bar p) and X_bar p>=original C_bar p. The proof also works on an involutive preorder with mates in distinct SCCs by quotienting them first.

## 4. Exact maximal-biclique labeling of the physical signed network

Apply the completion lemma to the lattice of common-neighborhood closed sets and the hidden implication SCC poset of the productive pruned witness. Assign every hidden pole/literal l the concept label X_l of its SCC. These labels satisfy:
- X_l contains the original actual R(l);
- X_mate(l)=Gamma(X_l), and both sides are nonempty since both actual source sets were nonempty after pruning;
- every hidden implication l -> l' gives X_l subset X_l'.

Thus EACH paid pair is now labeled by the two complementary sides of a maximal nonempty biclique of the FULL actual old graph H. The labels have been changed and possibly enlarged, but not the physical matching/comparison geometry; all realized old demands are still exactly H.

Moreover local compatibility checks suffice to establish the absence of any forbidden old conflict:
Assign canonical cl({v}) to the old physical source pole v, and N_H(v) to its barred terminal. At a hidden-hidden comparison between physical poles u,v, the first implication u -> bar v gives
```
X_u subset X_bar v = Gamma(X_v).
```
The symmetric comparison implication is equivalent. For an old-hidden comparison at v_old and q, the actual arc v -> bar q gives v in R(bar q) subset X_bar q. Since X_bar q is closed it also contains cl({v}), so the same local compatibility check holds. There are no old-old comparisons in ordinary B5; if one were added, the same test would simply require the corresponding demanded old edge, but that is not part of this model.

We have therefore proved the following normal form:
- every physical pair has complementary maximal-biclique labels;
- every comparison joins labels C,D satisfying C subset Gamma(D), or equivalently all old labels in C are adjacent to all old labels in D;
- each old label has its fixed canonical concept.

Conversely ANY planar physical comparison/matching network with such a labeling (and required old boundary geometry) is automatically free of forbidden old conflicts, even if its labels were assigned without computing actual reachability. A comparison between C and D supplies directed logical relations C<=Gamma(D) and D<=Gamma(C); moving along implication arcs is isotone in the lattice. A path starting at old source a therefore keeps a in every traversed label because a belongs to cl({a}). If it ends at old sink barred b, the terminal label is N_H(b), so a adjacent to b in H. Self conflicts are impossible since a does not belong to N_H(a). This is a purely local certificate for all NEGATIVE requirements in the complete specified H. It is necessary up to removal of unproductive pairs by the construction above, and sufficient to certify safety. To realize H itself one must still supply directed paths for every required positive demand; the local conditions do not by themselves imply any such paths exist.

There is also a useful uniqueness-free source-set interpretation: the maximal label pair at a paid vertex need not equal its true reachable source sets. Completion can make it larger; positive connectivity is evaluated on the actual comparison network, not inferred from membership in these enlarged labels. The theorem supplies a local safe superset certificate, not a claim to saturate all source sets physically.

## 5. Consequences for general paid-price mechanisms, and the remaining issue

Every paid pair in the productive pruned witness represents a maximal nonempty biclique of H. Their union of cross edges is exactly H: the union is contained in H by the label definition, and every demanded pair has an actual old-to-old literal path visiting at least one paid pair; its two source endpoints belong to the actual opposite-state R sets there, hence to its labeled rectangle. Thus the ordinary biclique cover lower bound is realized using maximal bicliques as labels even for arbitrarily deep actual signed witnesses.

Similarly, any two alternating demanded pairs choose actual simple physical carriers, which must meet at some hidden paid pair by Jordan separation. At that pair each demanded pair has its endpoints in opposite true source states (via prefix and reversed-mate suffix). The completed maximal rectangle therefore contains BOTH of these edges. This is a maximal concept normalization of the earlier crossing-bank-cover lower bound. Replacing an arbitrary biclique by any maximal one containing it is of course possible, so the cover count lower alone need not become numerically stronger. The additional **monotonicity constraint along physical comparison arcs** is the new global mechanism: physical bank concepts must also be arranged as a locally compatible signed plane network.

Connected physical regions with the same complementary concept labels can be safely merged by the earlier spanning-tree contraction and two-channel arm-bank construction: all local comparisons propagate labels monotonically, so merging identical labels does not create forbidden final old reaches; the bank supplies the original internal channel connections. For a productive pair the two concept sides are nonempty and disjoint, so an implication within an identically oriented label region cannot go from one nonempty side into the disjoint other side (it would violate inclusion). As usual the new bank can be re-physicalized with O(number of external arms) paid pairs in the correct cyclic order, not necessarily one paid pair. Unlike the bounded-degree rank-two compression theorem, no bound on the number of such connected same-type regions or their arm budget has yet been proved for arbitrary H.

This suggests a precise structural viewpoint on the general B5 price problem: a minimum-cost disk routing over the old-demand graph's ortholattice of maximal biclique concepts, with fixed canonical old terminals, local incompatibilities excluded by a simple order test, and all positive demand paths routed. The hard remaining part is the simultaneous geometric routing of the positive demands with few physical banks, NOT the global safety of negative demands once such a local label assignment is known. One can equivalently seek a minimum plane concept-labeled signed network with locally compatible comparisons and exact positive reach coverage. This is a genuine change of variable/normal form, not a proof of sufficiency of an arbitrary maximal-biclique cover, an unrestricted graph algorithm, or general fixed-circle price exactness. In particular the large unresolved crossing-cover-to-plane-routing step remains.

The same abstract completion lemma is of independent mathematical interest: any isotone involutive-poset labeling by an ortholattice that respects mate orthogonality can be monotonically completed to exact complementary mate labels. The elementary proof above needs no distributivity nor any particular special lattice of the B5 graph. We state it as a tool used here, not as a claim of novelty in lattice theory or priority over existing concept-lattice results.

## 6. Native exact controls

The attached replay constructs actual finite physical witnesses and learns their old relation by literal BFS, with real rotation/outer-face validation before computing concepts. The test families include hidden comparison trees, convex rational signed chord arrangements (bipartite and nonbipartite), noncrossing path and cycle demands, and detached contradictory hidden K4 comparison gadgets with mates in the same hidden SCC. The latter are nonproductive by construction; their actual rotation and no-self old graph are still checked. The productive-pruning routine removes every pair with at least one unreachable state from old sources, and independently recomputes the full old graph from remaining actual comparison arcs. Exact equality with the original learned H is required. No old label is removed.

Using exact finite bit masks of old source sets, the native routines compute common-neighborhood Gamma and closure cl, test closed mate-compatible initial labels, then run the full monotone join-propagation algorithm on hidden state reachability (equivalently the SCC order). It checks source inclusion, closure, orthogonality and arc monotonicity after each update, and verifies that any already exact-complementary pair remains unchanged. The final labels are checked to form exact nonempty maximal rectangles, and every physical comparison passes the local compatibility certificate including canonical old labels. The union of all labeled rectangles is recomputed and must equal the actual graph H. For every two alternating demanded chords, the replay independently checks that a maximal bank rectangle contains them both.

Native results: 154 actual stocks, 3997 original paid pairs and 3726 productive retained pairs; 271 pairs pruned, including 38 pairs from unreachable contradictory SCC gadgets. There are 371 nontrivial completion steps, 478 label increases in propagation, 39,308 closed orthogonality checks and 61,612 directed inclusion checks, 108,468 same-SCC state membership checks, and 35,095 alternating-demand joint-maximal-rectangle checks. 472 paid pairs' concept-label pairs actually enlarge, so the experiment is not merely verifying a pre-existing maximality assumption. A representative nontrivial actual stock with ten old vertices and 78 paid pairs changes 18 concept pairs via four propagation steps; its full comparisons, learned H, original closed labels and final maximal concept labels are retained in the native summary. This verification does not use the abstract labels to synthesize a desired actual H. It starts from exactly learned physical signed-network demands, and all negative/positive identities required here are checked independently after productive pruning.

This theorem does not invoke or imply any universal NP-class statement. Its effect is on the fully specified finite old conflict geometry and the maximal biclique / ortholattice mechanism inside an already physical planar witness.
