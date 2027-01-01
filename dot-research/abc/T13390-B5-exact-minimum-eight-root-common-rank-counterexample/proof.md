# Exact-minimum B5 rank counterexample: eight-root blown-up domino

Status: PROVED. A fixed-circle ordinary planar signed comparison demand instance has exact paid minimum t_min=4. An explicit actual globally minimum witness is comparison-edge-essential and internally thin-free, but its generic common-weight unsigned boundary-response log-Jacobian rank is 9, strictly below C−t=10. Independently choosing one finite actual walk per demand *can* attain rank 10. This refutes the previously open full C−t identifiability conjecture even for a true paid minimum, including the hoped-for inference from independent walk rank. The weaker possible theorem rank≥t and global price conjectures remain untouched.

## 1. Exact physical witness

Old roots in circular order
\[
 a,\ d,\ c_0,\ c_1,\ b,\ e,\ f_0,\ f_1 .
\]
Write A_T={c_0,c_1}, B_T={d}, A_B={e}, B_B={f_0,f_1}. Sources and sinks in the demand graph are respectively {a}∪A_T∪A_B and {b}∪B_T∪B_B. The demand graph is the union of two complete bipartite rectangles
\[
 M_T=(\{a\}\cup A_T)\times(\{b\}\cup B_T),\qquad
 M_B=(\{a\}\cup A_B)\times(\{b\}\cup B_B).
\]
They overlap only on ab. Both are K3,2 up to side interchange. There are exactly 6+6−1=11 edges; all other unordered old pairs, including same-color pairs and the private cross-wing pairs, are forbidden. In each wing restricted circular order the two colors have precisely two runs and contain an alternating 4-root restriction.

Use four physical matched pairs u,p,v,q. The comparisons are
\[
\begin{array}{ll}
 a-u^-,\ u^+-b,\ a-v^-,\ v^+-b,\\
 u^+-p^-,\ p^+-u^-,\ v^+-q^-,\ q^+-v^-,\\
 c_0-p^-,\ c_1-p^-,\ p^+-d,\quad e-q^-,\ q^+-f_0,\ q^+-f_1 .
\end{array}
\]
Each listed comparison is a physical edge, in addition to the four actual private matching edges. Place old a,b at (-1,0),(1,0); put d near angle 120° of unit circle, c_0,c_1 near 60° in decreasing angle order, e near −60°, f_0,f_1 near −120° in decreasing order. For example use each group's angle center ±9° divided into equal subintervals and pick subinterval midpoints. Put hidden poles at
\[
\begin{array}{llll}
u^-=(-.2,.2),&u^+=(.2,.2),&p^-=(.2,.6),&p^+=(-.2,.6),\\
v^-=(-.2,-.2),&v^+=(.2,-.2),&q^-=(.2,-.6),&q^+=(-.2,-.6).
\end{array}
\]
Straight segments give two a–b corridors and outward smooth two-cycle lenses at each corridor. The multiple old comparisons at p and q are disjoint fans in their exterior sectors; the order at old a and b agrees with the disk rim. The standalone native control gives explicit actual rotation, checks outer rim and Euler, and verifies all old reaches.

Literal transitions take the two mate-reversed arcs for every comparison. Old a can enter either of the separate upper u,p and lower v,q smooth cycle SCC orbits; the c_i can enter the upper only, e the lower only. Upper exits b,d; lower exits b,f_0,f_1. There is no old transit and no inter-orbit comparison. Opposite direction is obtained by mate reversal. Thus exactly M_T∪M_B occurs, no self and no additional demand. All banks and comparisons are productive.

Every comparison is essential. The upper branch comparisons a-u^- and u^+-p^- are needed for a→d; u^+-b and p^+-u^- are needed for c_0→b (c_1 likewise). The upper private spokes are needed by their old endpoints; lower is symmetric with e,f_0,f_1. Deletion of each of the 14 comparisons is independently audited. Every hidden pole has ≥2 comparison incidences, so no thin contraction. Each SCC orbit contains two banks and trace root sets with two alternating runs; thus independently SCC-run-minimal as well. The actual contracted comparison graph is a cactus, with central two-cusp cycle a-u-b-v-a and two attached smooth 2-cycles. C=14, t=4, m=11.

## 2. Trace-rectangle necessities and a self-contained singleton obstruction

This lower bound is for EVERY possible no-self actual plane witness for these eight circular roots, with arbitrary placements and comparisons, not only the displayed pure witness or cactus models.

In any productive bank s, let A_s be the old roots reaching one chosen state s, B_s those reaching its mate s*. They are disjoint (otherwise old self) and every pair A_s×B_s is required H: concatenate prefix a→s with contrapositive reverse of b→s*. Conversely any old demand route uses at least one bank, since old-old comparisons are forbidden; each bank on that walk has both old endpoints in opposite traces by prefix/suffix reversal. Thus the bank trace rectangles cover every demanded pair. Each used bank has nonempty traces, and its two trace sides must consist of one source and one sink color relative to the prescribed bipartite H (up to swapping the sides): mixing any two vertices of opposite prescribed roles on one side would force some common opposite-side root to be adjacent to both, impossible in a bipartite H. Remove unproductive banks first if necessary, preserving H and not increasing t.

All states in a literal SCC have the same set of old roots reaching them; the mate SCC has the counterpart trace. An SCC orbit therefore has identical unordered trace rectangles on all its physical banks.

We will only need the following elementary consequence of the sharp SCC run count, but prove it here so the lower bound is self-contained.

**Singleton alternating trace obstruction.** If a productive bank s's SCC orbit consists of only that one physical bank, its opposite-root traces cannot contain alternating a_1,b_1,a_2,b_2 around the boundary. To see this, for any old roots in its first trace select simplified literal paths to state s; their physical last edge traversal arrives at pole s* and then crosses the private matching. Stop just before the last matching edge, at the physical pole s*. Likewise choose paths for the opposite trace to the physical pole s, omitting their last matching traversal. All chosen paths can be simplified by erasing repeated states; because no old reaches both mates, they visit each physical bank at most once, and they cannot have entered the target bank before their last arrival. The union of chosen first-side paths is physically connected, as is the second-side union.

These two physical unions are disjoint. Away from the target bank, consider any common encountered hidden bank p; compare the two reached literal states at that visit. If equal, the two suffixes from that state give both s and s*, so a root reaching it reaches both mates and self, impossible. If opposite, call the first p and the second p*. The first suffix gives p→s, while contraposing the second suffix p*→s* gives s→p. Thus p is in the same SCC as s, impossible at a distinct physical bank by the singleton assumption. A shared comparison interior implies a shared endpoint, so cannot avoid this argument. Common old endpoints cannot occur, since trace sets are disjoint and no old transit. At the target bank the first union stops at s*, the second at s; neither uses the final matching edge, and no previous occurrence at that bank is possible. This proves disjointness of the two drawn connected unions. If their four old ends alternate, choose within each union a simple arc connecting its two respective old roots; the two arcs have alternating boundary ends and must meet by the Jordan theorem, contradicting disjointness. This proves the lemma for arbitrary actual rooted paths, rather than only direct spokes.

Consequently, any bank whose trace contains an alternating complete rectangle like M_T or M_B must belong to an SCC orbit with at least two banks, all having that same trace rectangle.

## 3. All-witness lower bound t≥4

Call a demanded pair **private to the top wing** if it belongs to M_T other than ab; this includes both wing-only spokes a–d, c_i–b as well as private-private c_i–d. Similarly for the bottom. A bank private-serving for a wing means its trace rectangle contains at least one such pair, whether or not a chosen path from some other demand also visits it. A bank that covers only ab is not private-serving for either wing.

No bank rectangle containing a top private-private edge c_i–d can contain any private bottom pair: to include a private bottom source e on the source side would force e–d absent, and to include any private bottom sink f on the opposite side would force c_i–f absent. The same argument interchanging top,bottom holds for a rectangle containing e–f_j. Thus, by coverage, at least one distinct exclusive (private-serving for only its own wing) bank is required for each wing.

Each wing in fact needs at least two private-serving banks. If exactly one bank served any of its private demands, all private edges would have to belong to its rectangle: private-private pairs, the a-to-private-sinks and private-sources-to-b spokes. Their incident root sets include the entire two appropriate wing sides, so this forces the bank's trace rectangle to contain full M_i including ab. No bank containing its private-private pairs can include a bottom/top private root, because the absent cross-wing demands listed above forbid such an extension; but even without equality, the opposite trace roots include alternating four labels. By the singleton obstruction, its SCC orbit must contain at least two distinct banks with the same opposite-root reach sets. Both are private-serving for that same wing. This contradicts the assumption of only one. The argument includes the case where additional hidden banks serve merely ab or other wing's spokes: they cannot help cover any of the necessary private edge types in the assumed wing without becoming private-serving. It also handles a hypothetical disconnected orbit versus one connected through hidden arcs, since the conclusion is about actual SCC membership and rectangle coverage.

Suppose t≤3. The two required exclusive banks U (top) and V (bottom) are distinct. Each wing requires another private-serving bank; with at most one further bank available, there must be exactly three banks, and the third W serves a private pair from each wing. There cannot be just two banks or a third ab-only bank: that would leave one or both wings with a single private-serving bank. Nor can one of U,V itself serve private demands of the other wing, by its private-private edge. Thus this case exhausts the count.

Classify W. It cannot contain any private-private edge (as such an edge precludes private service for the other wing). Any private edge it covers is consequently a **spoke**, of type a–private sink or private source–b. If it served one wing via an a-to-private-sink spoke and the other via a private-source-to-b spoke, its complete rectangle would force that private source adjacent to the other wing's private sink, forbidden. All its private-serving spokes in both wings must therefore have the same type. In the first case W has singleton source trace {a}, with at least one private sink in each wing (any other source in one wing would force a forbidden other-wing sink); in the second case W has singleton sink trace {b}, with at least one private source in each wing. There is no third type, even without a presumed global physical orientation, because demanded rectangle sides necessarily respect the prescribed bipartite colors and no self.

**Case I: W is the a-star type.** Every demand from a private top source to b and the top private sinks must be covered by U: W's only source is a and V cannot serve top private demands. Hence U's source trace includes A_T and its sink trace includes \(\{b\}\cup B_T\). If it also contained a on its source side, it would have full M_T alternating traces, whose SCC orbit needs a second bank with the same trace by the singleton obstruction. Neither V (contains other-wing private-private pair) nor W (contains other-wing private sink) can have that identical trace, contradiction. It cannot contain a on its sink side because a–c_i is absent. U therefore excludes a and all other-wing private roots. Likewise V's exact trace is A_B×(\{b\}∪B_B), excluding a. To cover all a-to-wing-private-sink demands and ab, W must now have both private sink groups and b. The exact three rectangles are forced:
\[
 W=\{a\}\times\{b,d,f_0,f_1\},\quad
 U=\{c_0,c_1\}\times\{b,d\},\quad
 V=\{e\}\times\{b,f_0,f_1\}.
\]

There can be NO comparisons between any two of these banks. From either state of W, a comparison arc to either state of U or V would propagate an old root forbidden in that recipient trace: its a-side departure is reached by a, which neither U nor V contains; the other departure side is reached by private sinks of both wings, including one forbidden in the recipient trace. From either departure side of U, a comparison to V would propagate a private top root c_i or d, both absent from V. These cases cover all three possible pairings of banks and all four physical pole choices for any comparison. This is an actual literal-arc contradiction, not an assumption that the witness is depth-one. Self/internal duplication of its own matching edge is disallowed as a comparison in this model. Thus all reached-root traces are necessarily achieved by direct old-pole comparisons only (old vertices not transit).

In particular two distinct physical poles, the sink-contact pole of W and that of V, are each directly adjacent by comparisons to all three distinct boundary roots b,f_0,f_1. The embedded subgraph contains three internally disjoint two-edge arcs between these two interior poles, through these three distinct old roots respectively. Such a theta cannot draw in the disk with all three middle vertices boundary roots. In any plane embedding the union of three internally disjoint arcs between the same two vertices has three faces (two bounded and one unbounded); the unbounded face boundary is exactly two arcs, leaving the interior of the third arc disjoint from the unbounded face. A boundary-circle vertex of a graph drawn wholly inside the disk is necessarily incident to the unbounded face of any subgraph containing it: a small radial neighborhood outside the disk connects to infinity without crossing an edge. Hence all three middle vertices would need to lie on the unbounded face of the theta, contradiction. Equivalently one arc through a boundary root is trapped inside a Jordan lens of the other two. This proof does not use alternating order or any other edges, so is an independent physical boundary obstruction (not general graph theoretic nonplanarity of K2,3, which is planar abstractly).

**Case II: W is the b-star type.** Exchange source and sink roles. The own-wing exclusive traces must contain \((\{a\}\cup A_T)\times B_T\) and \((\{a\}\cup A_B)\times B_B\), cannot contain b because then full alternating M_i would require a second identical SCC-trace bank, and cannot contain other-wing private roots. W has all private sources plus a on its source side and {b} on its sink side. No hidden comparison is possible by the same root-propagation argument (now W's b-side forbidden in both exclusive traces, other side includes a private source absent from the recipient). The two source-contact poles of W and U are directly adjacent to the three old roots a,c_0,c_1. The same theta boundary obstruction yields contradiction.

These two cases exhaust all three-bank possibilities. Thus t≥4 for EVERY allowed actual physical witness. The explicit four-bank witness attains it:
\[
 \boxed{t_{\min}=4.}
\]

The native trace-family audit independently enumerates all 53 nonempty allowable source/sink rectangles of H and all multisets of at most three such rectangles whose union covers H. Exactly one size-2 and 95 size-3 multisets cover; none at size1. Applying the necessary SCC run multiplicity lower bound leaves no size2 and exactly two size3 multisets, precisely the above W-star cases. It checks all candidate hidden pole-comparison trace propagations (none possible) and actual size-three common-neighbor obstructions (one per candidate). This is an independent finite check only; the all-witness case count and the theta proof above establish the lower bound without enumeration.

## 4. Exact generic common-weight response rank is 9, not 10

In the proven physical cactus loop-removing positive analytic reweight, write effective comparison weights as independent variables locally near zero (the reweight is analytic diffeomorphism there). The response equals the sum over simple literal paths on this same graph. All non-ab demands have one simple path; ab alone has the two a–b corridor alternatives.

First choose representatives c_0,d,e,f_0 and the two common roots. On their seven demanded edges the six non-ab rows are the six unique simple path incidence vectors in logarithmic effective weights. The three top vectors ad,c_0b,c_0d are linearly independent: the a→u and u→b stub comparisons occur only in ad and c_0b respectively, and then c_0d is nonzero. The corresponding three bottom vectors are independent on disjoint edge coordinates. The seventh row for ab is the positive weighted mean of the top and bottom direct corridor vectors. Its upper restriction is a positive multiple of the top ab path that uses only a-u^- and u^+-b. It cannot lie in the span of the three top rows: matching the two unique old stubs would force coefficients 1 on ad and c_0b, leaving a nonzero coefficient on u^+-p^- that neither other top row can cancel. Thus rank for the seven representative outputs is exactly 7 in their effective weights. These arguments hold for every positive effective weight; near zero they give rank 7 for the original response via inverse function theorem.

The extra old c_1 and f_1 are true comparison-stub clones: they attach to exactly the same poles as c_0 and f_0, with independent effective old-stub weights. Their output ratios
\[
 R_{c_1d}/R_{c_0d}=\widehat w_{c_1p^-}/\widehat w_{c_0p^-},
 \qquad
 R_{ef_1}/R_{ef_0}=\widehat w_{f_1q^+}/\widehat w_{f_0q^+}
\]
are exact (the simple-path factors shared by each pair cancel). Each ratio varies with its new private comparison coordinate, which is absent from the seven representative outputs and from the other clone ratio. The other cloned demands are products of this ratio with their representative demands; in particular all 11 response entries are determined by the 7 base entries and 2 clone ratios. Therefore their generic response rank is \(7+2=9\), neither smaller nor larger. Via the analytic reweight, this is exactly the generic original common-weight rank. In the original variables, twelve independent finite-field inverse/derivative evaluations are all rank9 as well; the formal rank proof is not inferred from that finite field.

Here \(C-t=14-4=10\), so a comparison-essential, thin-free, SCC-internally sharp, globally minimum-price witness has STRICT common-weight rank deficiency one. This directly disproves the full C−t conjecture for true minima, not just arbitrary redundant or locally minimal graphs. The example is pure bipartite H (allowed as a subclass of general B5).

## 5. Independent finite-walk rank is nonetheless exactly 10

Use the established integral physical quadratic/face decomposition. The carried cycle-block lattice is three-dimensional (upper smooth block T, lower smooth block B, central flexible diamond D), and each physical quad generator within a wing lies in Q_phys. In the simple-path representative selection choose ab's top corridor. For each top private source c_i, let
\[
 q_i^T=\epsilon_{ab}+\epsilon_{c_i d}-\epsilon_{ad}-\epsilon_{c_i b};
\]
for each bottom private sink f_j set
\[
 q_j^B=\epsilon_{ab}+\epsilon_{e f_j}-\epsilon_{a f_j}-\epsilon_{eb}.
\]
These are actual bank quadrics, because each smooth SCC sees all its wing's opposite-root traces. They form a basis of Q_phys: within each complete rectangle the usual reference row/column quadrics generate all rectangles, the two basis families are independent (unique private-private edge coordinate in each generator), and no bank trace extends across wings. Thus rank Q_phys=4 and quotient rank m−4=7 as also given by C−t−3. Let z_T,z_B denote positive smooth-cycle comparison count vectors and z_D the top-corridor minus bottom-corridor count difference. For the chosen simple representatives,
\[
 \sum_h (q_i^T)_h p_h=-z_T,\qquad
 \sum_h (q_j^B)_h p_h=z_D-z_B.
\]
Both identities follow directly by canceling old stubs and matching the two single directed cycle comparisons in the relevant wing. Their signs are consistent with z_D defined as top-minus-bottom.

Now for demand e f_0 only, choose instead of its simple path the actual finite literal walk that inserts one full forward lower smooth cycle through q,v,q before its final exit f_0. This is legal, visits q again in the same literal state, and adds exactly z_B to that demand row. Then q_0^B evaluates to z_D, q_1^B remains z_D−z_B, and q_i^T remains −z_T. These span all three independent carried cycle directions (each has disjoint comparison-block support). With unchanged quotient rank 7, this gives rank 10. No independent row choice can exceed C−t=10 since all walk vectors satisfy hidden switch equations. Thus
\[
 \boxed{\max_{\text{one actual finite walk per demand}}\operatorname{rank}=10,
 \qquad \operatorname{rank}_{\rm gen}D\log R=9.}
\]

This explicitly separates independent-walk path rank from actual shared-weight rank **even at a true minimum-price witness**, not just the earlier nonminimum two-cycle bouquet. An independent face-Hall basis cannot imply generic common rank without additional structure, and no universal full C−t theorem is true in this model. The weaker conjecture of rank at least t at a minimum is not contradicted (9≥4); no claim about all price bounds or other B5 original questions follows.

## 6. Reproducibility and scope

The frozen standalone script contains the exact eight-root physical rotation, support, 14 comparisons and four private matching pairs. It audits 68 actual darts, 12 plane faces including the rim exterior, no self, all 14 comparison deletions essential, no thin internal contraction, four oriented SCCs size/run2, and twelve independent exact GF(1009) Jacobian trials all rank9. It separately enumerates the 53 trace rectangles and all ≤3 price-covering multisets, applying necessary SCC run counts, literal trace propagation and boundary theta obstruction (two survivors after count, both physically impossible). The preceding analytic proofs determine the exact minimum and characteristic-zero ranks; these finite controls never stand in for either proof. The independent-walk rank proof is the explicit insertion above, also reproduced by the separate general cactus native rank calculation (five trials, independent rank10 vs common9).

All statements are ordinary planar signed B5 geometry. The result is a negative answer to the previous conjecture that every comparison-essential minimum witness has generic comparison-response rank C−t. We have not decided whether some differently structured minimum witness for this very H may have full rank, or whether a weaker existential/full rank lower conjecture survives. In fact a single counterexample to the all-minima version suffices here; do not inflate it into impossibility of all full-rank minimum representations.
