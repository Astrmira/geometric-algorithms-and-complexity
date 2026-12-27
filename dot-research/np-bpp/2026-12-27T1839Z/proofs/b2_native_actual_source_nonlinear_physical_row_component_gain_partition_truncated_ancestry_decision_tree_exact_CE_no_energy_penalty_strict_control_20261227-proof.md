# Actual nonlinear row-payoff acquisition by truncated predecessor decision trees
2026-12-27 | B4 | Pure mathematics | Measured direct physical progress certificate

This is a source-specific but arity-small nonlinear improvement to the earlier actual two-layer atomic energy/collision acquisition. We use the same verified retained graph/layer orientation framework, but no longer need to estimate an L1 collision penalty at all. Instead a true local partition payoff counts the sum of the **actual physical defect gains of all component truth flips**, and a finite joint ancestry decision tree gives an exact rational conditional-expectation estimator. Bad-row collisions are not intrinsically harmful in the physical objective; many good-row pair collisions are also harmless. This direct certificate captures that distinction.

Mother scheduling constructions:
* b2_native_actual_Petrank-style mixed binary/ternary contraction and ancestry-meeting CE proof (exact filename b2_native_actual_mixed_binary_ternary_recenter_shifted_selector_artifact_cancellation_binary_component_contraction_ancestral_meeting_CE_signed_unit_physical_progress_20261227-proof.md).
* b2_native_actual_mixed_binary_component_parallel_physical_event_bundles_endpoint_capacity_XOR_odd_cycle_paid_orientation_ancestry_CE_extension_20261227-proof.md.

Those provide actual independent orientation-bit schedules with retained indegree <=1 in each layer, and candidate indegree <=2, even after huge binary base components or parallel event bundles. The direct payoff method here works for any actual proper source of arity <=3 for which such a schedule space has been verified; no balanced exact-five or shifted metric is required for its validity.

## 1. Actual schedule and moves

Fix an actual current Boolean word w of a proper binary/ternary source. Each physical row has a nonnegative weight (one by default); defect h is total weight of false rows. Let a partition into actual base variable components be fixed. In the mixed-chart application these are the binary mandatory connected components, including isolated variables. Retain some actual cross-component mandatory events or verified bundles, oriented toward assigned endpoints, with at most two incoming candidate (bundle) edges per base node. For every retained edge its layer is an affine literal of an independent orientation bit. If two candidate edges enter the same node, the physical schedule certificate makes their layer expressions exact opposites, so precisely one is present in each layer. This holds by the endpoint XOR constraint of the mother theorems: the two bits are in the same connected coloring/XOR component and differ by fixed offset. If just one candidate incoming edge exists its presence in a given layer is determined by one bit.

For any orientation word t and each layer ell in {0,1}, the actual retained graph on base nodes has indegree <=1. Its weak connected components form a partition of all actual truth variables, including isolated base nodes. Let C range over these actual components with their layer labels. From the SAME current w consider the move w^C flipping all truth variables in C and no others. We need not assign any selector switches to execute or evaluate a source truth move. If the source was obtained by verified private-guard retraction, keep those already fixed private variables unchanged and evaluate the genuine physical backfill. This theorem counts the actual defect objective on the retained reduced rows, which equals the full physical objective under that fixed private backfill. More generally use the actual source rows directly.

The true single-move gain is \(a_C=h(w)-h(w^C)\), possibly negative. Define
\[
 G(t)=\sum_{\ell=0}^1\sum_{C\text{ in layer }\ell} a_C .
\]
This is the sum of individual gains against the same w, NOT the gain of applying all component flips simultaneously. Components in different layers can overlap, and their moves can affect common rows. A separate conflict-free batch will be used if desired. If G(t)>0 at least one true component move improves the actual objective.

## 2. Exact nonlinear physical row payoff

Take a physical row r with k<=3 actual literal positions. Let T be the subset of its positions whose literals are true at w. Let pi be the partition of its positions induced by the actual retained variable component memberships in a particular layer: positions are in the same part iff their variables' base nodes lie in the same weak retained component. Distinct variables in the same base component are already in one part. Repeated component IDs are allowed even though the clause itself is proper.

The exact contribution of row r to the sum of gains of all individual component moves in that layer is its weight times
\[
 g_r(\pi)=
 \begin{cases}
 |\pi|,& T=\varnothing,\\
 -1,& T\ne\varnothing\ \hbox{and some part of }\pi\hbox{ equals }T,\\
 0,&\hbox{otherwise}.
 \end{cases}
\]
Here "part equals T" means equality of subsets of the row's actual positions, not of the entire variable sets of the global component.

Proof. If the row is false at w, flipping any component touching at least one row literal makes that literal true, hence repairs the row. Every distinct touching component produces one such repair, giving exactly the number of parts. If the row is true at w, a single component can only lose it or leave it true. It loses it precisely when it flips ALL previously true literals to false and flips NO previously false literal to true. This is equivalent to its row intersection being exactly T. Since T is nonempty, at most one component qualifies. That gives exactly minus one, otherwise zero. A component not touching the row has no effect. Thus summing \(g_r(\pi_{r,\ell}(t))\) over all physical rows and both layers, with their weights, equals G(t) exactly by interchanging finite sums. No owner/gain is double-counted beyond these intended distinct individual moves.

This nonlinear payoff is different from merely charging every same-truth optional collision. For example two oldtrue literals and one oldfalse in the SAME component do not lose an oldtwo row when all three flip; likewise bad rows gain from touching components even if all three bad literals collide in one. A good oldthree row is lost only if ALL three true literals lie in a single component. These distinctions will be handled mechanically.

## 3. Exact local ancestry queries of orientation bits

In a fixed layer the retained directed graph has indegree at most one. Every weak component is a tree oriented away from its unique root, or a unicyclic component with its unique directed cycle and outward trees. This includes parallel opposite directed arcs forming a cycle of length two. Proof: in a tree there is one more vertex than edges, so the sum of indegrees and the bound one force exactly one indegree-zero vertex and all others indegree one; following predecessors then arrives at that root. In a connected unicyclic component the numbers are equal, so all indegrees are one and predecessor walks enter its unique directed cycle. These are the only possible weak components because every component's edge count is at most its vertex count.

At any base node its chosen-layer predecessor (or absence) can be determined by querying at most ONE orientation bit:
* Zero incoming candidate edges: no predecessor.
* One incoming candidate edge: its known layer literal decides presence/absence.
* Two incoming candidate edges: the verified endpoint XOR condition gives exact opposite layer literals, so they are controlled by that same independent component bit, and exactly one predecessor is present.

This is where the endpoint assignment/orientation structure matters. The graph may have arbitrarily high outgoing degree, and an actual base component may contain arbitrarily many original variables. Neither increases the number of orientation bits queried at one predecessor step. Bundling is legitimate because one retained bundle edge exactly represents its parallel actual connectivity, and the endpoint XOR condition applies to retained bundles. No approximate edge independence is assumed.

Fix L>=1. For one physical row and one layer, start predecessor walks from its at most three base endpoints. At each step test the existence/identity of the predecessor as above, with the corresponding actual orientation bit. Explore at most L such tests per starting endpoint. If the bit has already been queried in this same joint exploration, reuse it without branching. Otherwise branch on its two possible values and record the assignment. Stop a walk early upon reaching a certified indegree-zero root, or detecting a repeated vertex, which certifies a directed cycle; record the cycle's canonical identity, e.g. the smallest vertex on the repeated cycle segment together with a tag distinguishing cycles from roots. Otherwise a depth-limited walk is unresolved. Keep the visited vertices of every walk, including its starting base vertex and any reached vertex. The exploration can be implemented in an arbitrary fixed order of the at most three endpoints, and deterministic tie/stop conventions make it a genuine decision tree.

The total number of distinct queried bits along a decision-tree branch is at most kL<=3L for row arity k. Thus there are at most 2^{3L} leaves, even if the mandatory graph has large outgoing degree or long cycles. Every leaf records a conjunction of distinct orientation-bit values. Because we only branch on an unassigned independent bit, leaves are nonempty, disjoint and exhaustive over all complete orientation assignments. Repeated uses of one bit never cause fictitious independence. This remains true when walks share vertices, edges, or coloring components.

At a leaf acquire exact **proved connectivity information** between each pair of row positions:
* If their observed predecessor walks intersect (including identical start nodes), they are in the same actual weak component.
* If both walks are complete and their root/cycle terminal IDs agree, they are in the same component.
* If both are complete and their terminal IDs differ, they are in distinct components.
* Otherwise their relation may be unresolved; make no assumption.

These claims are true for every complete orientation extending the leaf's queried bits. In particular when both chains reach different roots/cycles they cannot be in one weak pseudoforest component. An unresolved chain may join another later, so absence of a short observed meeting is not treated as a separation.

There are at most five partitions of three positions (Bell number five; fewer for binary rows). Enumerate all partitions compatible with these proved same/different relations. At least one is possible because every leaf is realizable by completing the unqueried independent bits, and every such completion has a true component partition obeying the evidence. Some listed abstract partitions may not be globally realizable; retaining them can only make the lower payoff conservative. Define the leaf value \(l_{r,\ell}\) to be the MINIMUM of the actual physical payoff g_r over these admissible partitions. Every complete schedule reaching the leaf therefore has
\[
 l_{r,\ell}\le g_r(\pi_{r,\ell}(t)).
\]
Analogously their maximum is an actual upper value if wanted. If all walks terminate or the connectivity evidence uniquely determines the partition, the row value is exact. Increasing L with consistent exploration only refines the evidence, hence lower leaf values along each complete schedule cannot decrease. Eventually for L larger than the base-node count all walks terminate or repeat, making the partition and its payoff exact.

This replaces crude overlapping pair/triple path-union witnesses by a disjoint, exact branching program for the actual local ancestry at bounded depth. In particular every combination of short component meetings or completed distinct ancestries is used jointly, rather than independently guessing pair compatibilities.

## 4. Deterministic exact signed conditional expectation

For each actual row and layer build the decision tree above. Define the pointwise estimator
\[
 F(t)=\sum_{r,\ell} w_r\,l_{r,\ell}(\hbox{leaf reached at }t).
\]
Row weights w_r here are the actual defect weights, not the earlier readout metric. They may be arbitrary nonnegative rationals of finite bit length. The proof of Section 2 and leaf lower bounds gives F(t)<=G(t) for every complete orientation. Values are signed (good rows may contribute -1, bad rows positive); this is a lower estimator and we will MAXIMIZE its conditional expectation, not minimize it.

A leaf requiring d distinct fair orientation-bit values has exact probability 2^{-d}. Its coefficient is its stored payoff minimum times the actual row weight. The tree leaves are disjoint for that row/layer, so summing these signed terms gives the exact expectation of its lower estimator. Across rows and layers, linearity of expectation requires no inter-row independence. Therefore
\[
 \mu=\mathbb E F
 =\sum_{r,\ell}\sum_{\text{leaves }a}
    w_r\,l_a\,2^{-d_a}
\]
is an exactly calculable rational lower bound on expected summed actual gains.

Assign the independent orientation bits sequentially to maximize the conditional expectation of this FIXED estimator. A leaf incompatible with the prefix has probability zero; otherwise its conditional probability is 2^{-d'_a}, where d'_a is its number of still-unassigned demanded bits. The two conditional expectation values for the next bit average to the present value even for signed coefficients, so taking the larger never decreases it. At the final schedule
\[
 G(t)\ge F(t)\ge\mu.
\]
Thus if the measured mu>0, there exists a genuine strictly improving component truth move. We explicitly evaluate all actual component moves and take the best positive gain or a profitable verified batch, so this is a constructive certificate. If mu<=0 the obtained schedule may still have genuine positive moves; check it and use any such move, otherwise report UNKNOWN. There is no assumption of a generic positive mu.

The total decision-tree list size is O(m 8^L) times polynomial factors for graph lookups and paths. Exact rational conditional expectations can even be recomputed by scanning all stored leaves at each bit, still polynomial in input/event-list size. Denominators are powers of two times the given rational row-weight denominators; bit size is polynomial in the input weight bits and list size (for unweighted rows, simply dyadic O(number of bits)). The algorithm is polynomial when L=O(log n) and quasipolynomial when L=O(log^2 n), independent of the graph's high outgoing degree or the sizes of contracted base components. This is a true finite deterministic probability calculation over actual orientation bits.

An optional simultaneous upper computation by leaf maxima measures an interval for expected G, shrinking at larger L, but a nonpositive upper EXPECTATION does not rule out individual schedules with positive gains. No infeasibility inference is made from such an average.

## 5. Physical batch and iteration; comparison with prior energy certificate

Evaluate all actual component truth flips against the same current word, retaining only positive-gain moves. The sum of these positive gains is at least G(t) (negative-gain moves discarded), hence at least mu if positive. Construct their actual conflict graph by joining two moves touching a common physical row. Any independent collection of moves has disjoint touched physical row sets and so its physical gains add exactly when applied jointly. A proper row touches at most six actual component moves (three variables, two layers). For a balanced exact-five source and components of size at most b actual truth variables, each move touches at most 5b rows, so maximum conflict degree <=25b. Greedy coloring with 25b+1 colors yields a batch of actual gain at least mu/(25b+1). With large components simply choose the measured best independent color class or best individual move; strict existence follows already from positive sum.

Recompute actual source word, mandatory witnesses, binary base components, assigned events/bundles and orientation map after each successful true improvement. The defect is an integer in the unweighted source, so at most m successful rounds when the measured sufficient progress conditions continue to hold. For arbitrary rational weights, strict progress alone does not assert a polynomial number of recenter rounds; the single-round work remains polynomial under the stated L bound. No generic repeated progress is claimed.

The previous shifted-center atomic method can certify progress via 4h>C_0+P_0+U, where U bounds all optional same-truth collisions in the tailored metric. The direct physical estimator here needs no bracket of such terms: deleted mandatory edges influence the actual component partitions, bad-row repairs are positive regardless of the presence of bad optional collisions, and oldgood losses require the precise true/false configuration of Section 2. Thus it removes those conservative artificial cancellation costs from the certificate entirely. It also requires no metric projection or selected-coordinate energy bookkeeping. With sufficiently deep ancestry to determine all row partitions, its expected G is exact for the chosen schedule family. With a depth cap its lower bound may be conservative, so it need not dominate every truncated energy-based estimate; both are verified candidate-acquisition methods. Neither supplies a universal solver.

## 6. Strict analytical actual physical control

Here is a fixed small proper balanced exact-five control demonstrating a genuine strict difference from the earlier energy sufficient condition for the SAME acquired schedule family. It is not a lower bound on all possible energy-method choices. Take three variables a,b,c and the five distinct physical clauses
\[
 (a\vee b\vee c),\
 (\neg a\vee b\vee c),\
 (a\vee\neg b\vee c),\
 (\neg a\vee b\vee\neg c),\
 (a\vee\neg b\vee\neg c).
\]
At the all-zero word their true-position masks are respectively 000,100,010,101,011. Every variable occurs once per clause with two negative and three positive occurrences, hence true balanced exact-five; all three variables are currently minority. The physical source is proper and connected, with h=1 and no oldthree row.

Choose bad row witness c; in the four good rows choose witnesses respectively a,b,c,c. This minimizes the good-witness double-use count K_sel=1 since there are four good rows and three minority variables. Choose the bumped unselected true occurrences of a and b in the fourth and fifth rows, and bump c in the fourth selected row (both of its true occurrences are selected). All unselected false alpha equal one; the bumped selected c has garbage weight4. Use the previous tailored pure-ternary metric.

There are six two-ended mandatory events, labeled
\[
 e_1=a\to b,\ e_2=a\to c\quad\hbox{(second row)},
\]
\[
 e_3=b\to c,\ e_4=b\to a\quad\hbox{(third row)},
 \qquad e_5=c\to b\quad\hbox{(fourth)},\
 e_6=c\to a\quad\hbox{(fifth)}.
\]
Assign every event to its false endpoint. Each actual endpoint is assigned exactly two, so C_0=0. The XOR coloring constraints form the path
\[
 e_5-e_1-e_2-e_3-e_4-e_6
\]
(the two physical row constraints and the three endpoint constraints). Its two colorings interchange the layers. In either coloring both retained mandatory layer graphs are directed triangles on a,b,c: one contains e_1,e_3,e_6 and the other e_2,e_4,e_5. The first bad row has no mandatory event and its independent choice of head layers does not change these graph components. There are no prepaid cuts.

The earlier component cancellation construction must detach both bad-row optional switches (the selected false c and other false head are always in the same component), of weight w_g(head)/2=2 each. It also detaches the one good optional true/true switch in each of rows four and five; their selected garbage weights are 4 and 2, charge 2 and 1. Thus its actual cancellation is C=7, strictly greater than 4h=4, for both schedules in this fixed acquired assignment family. Even the sharpened physical-cancellation sufficient inequality 4h>C fails here. This does NOT say some other metric, witness selection, bank or actual energy-guided candidate could not solve the instance.

But the direct layer component flip is all three variables simultaneously. The initially bad row becomes alltrue; each oldone row becomes oldtwo and each oldtwo row becomes oldone. Therefore all five true physical rows hold and each layer's single actual component move has gain exactly one. At L>=3 all relevant predecessor chains detect their directed cycle or meet, giving the unique one-part partition in every decision-tree leaf. The per-layer payoff is exactly +1, so mu=2 and the deterministic CE succeeds. This is a strict analytic control of the new physical estimator on the very schedule family with measured energy-cancellation failure. No random stock, search or parameter retune was needed.

## 7. Scope

This is a method for target-free acquisition of improving physical assignments through actual graph ancestry correlations and exact nonlinear row payoff. It is conditional on a verified orientation-bit schedule framework and on a measured positive lower expectation, or direct subsequently verified gains. The earlier actual gap-preserving randomized clone-block source is one application after guard retraction; its initial conformal law is already stronger, whereas later recentered semantic regions may still encode the original SAT. No generic favorable expectation, graph mixing property or convergence is assumed. No proof of NP inclusion follows.

Independent audit requested. Pure mathematics; the control above is explicit and analytical.
