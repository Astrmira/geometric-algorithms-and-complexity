# B5 signed carrier holonomy: a genuine triangle obstruction

**Status:** proved necessary condition for arbitrary actual fixed-boundary B5 signed plane comparison/matching witnesses, independent of paid budget or straight-chord construction. In particular it gives a six-old exact rank-two partial-incidence instance with outerplane ground demand graph which passes EVERY local two-demand Jordan test but is physically impossible. The same abstract incidence at a different old order is genuinely realizable. This identifies why the earlier cyclic-side rank-two sufficiency theorem (m>=5) cannot be extended simply to arbitrary outerplane ground graphs or to a full ground triangle. It does not claim that absence of the new obstruction suffices universally.

## 1. Physical literal paths and forced signs

Use the ordinary B5 model: hidden coordinates each have a matched positive/negative pole (mate pair); an actual comparison between poles induces the two contrapositive literal arcs. Each old terminal has a positive source and negative sink and cannot be transit. A demanded pair x,y has a directed path from x's positive state to y's negative state, and the mate-reversed path realizes y to x. No old self means no old positive can reach its own negative. This implies a useful global fact: the reachability set of an old source cannot contain BOTH literals of any hidden pair. If x reaches h and its mate h*, mate-reverse the x-to-h* path to obtain h-to-x* and concatenate with x-to-h, an old self.

Select a simple directed literal path P for each demanded old pair, oriented from its first chosen old endpoint (start/source) to the second (end/sink). Its visual carrier in the disk after contracting each disjoint hidden matching edge to a point can be taken as a simple embedded arc (more precisely, a simple path in the planar contracted graph). Indeed P has no repeated literal, its old terminals are only endpoints, and it cannot contain both hidden mates by the preceding no-self argument; hence its projection visits each physical hidden pair vertex at most once. Match contraction preserves the plane embedding and the old exterior cyclic order. Physical carriers may share vertices and whole edges. For two with distinct alternating old endpoints they MUST have a common physical hidden vertex by Jordan separation. If two share a physical edge, its endpoint vertices are common as well. No vertex corresponding to a distinct old terminal can be internal; the alternating case has four different old endpoints. If necessary, the simple carrier P can be viewed as a proper disk arc by a slight topological adjustment off the outer ring at nonterminal contacts, without changing its intersection vertex groups or the boundary endpoint order.

At a shared physical pair of P and Q, compare the hidden literal states used by their chosen forward directed paths. Define the switch sign epsilon(P,Q)=+1 if their states agree and -1 if opposite. The two directions used on each carrier are FORWARD (the selected literal path) and BACKWARD (the mate-reversed literal path, not the ordinary reverse of the same implication arcs). If P is traversed in direction s in {+1,-1}, a switch at a shared pair permits continuation on Q in direction epsilon(P,Q)*s: this uses exactly the same literal state at that pair. For opposite-state forward paths, reversing exactly one path mates its state, making the two equal. For same-state forward paths either both forward or both backward agree. Thus every claimed switch is an actual concatenation of directed literal arcs, not motion along an imagined geometric matched edge.

A pair of demanded paths with four distinct endpoints induces the two alternative switched pairings of old endpoints depending on this sign. If one alternative is forbidden by the prescribed relation (one or both switched old edges forbidden), the sign realizing that alternative cannot occur at ANY common physical vertex of the two paths. When the other sign is compatible its value is therefore forced at their EVERY intersection, regardless of layout or which paths were selected.

## 2. General negative-holonomy signed cycle law

Let P_0,...,P_(r-1), r>=3, be selected paths in an actual no-self witness, with consecutive pairs sharing physical hidden vertices (indices cyclic). Suppose each consecutive pair has forced switching sign epsilon_i. Assume product_i epsilon_i=-1. For every choice p_i of an actual common physical pair of P_i,P_(i+1), with successive meeting locations distinct along each path, form the directional sign d_i: +1 if the subpath of P_i from the preceding meeting p_(i-1) to p_i is forward, -1 if backward in the mate-reversed direction. Say there is a *mismatch* at junction i when

  epsilon_i d_i != d_(i+1).

Then there MUST be at least THREE mismatches, an odd number.

Parity alone gives oddness: the product of the junction ratios epsilon_i d_i/d_(i+1) equals product epsilon_i=-1. If there were exactly one mismatch, say i, start at the old endpoint of P_(i+1) corresponding to direction d_(i+1), proceed in that literal direction to its next meeting, switch onto each succeeding carrier, and follow its indicated subpath around the entire cycle. At every matched junction the endpoints of the two literal subpaths are the same literal by Section 1. On returning through P_i to the exceptional meeting p_i, the switch leads to orientation epsilon_i d_i=-d_(i+1) on P_(i+1), i.e. from p_i toward the SAME OLD endpoint where the walk started, arriving at its negative literal. This is a valid directed literal walk, so violates no old self. The walk need not be simple; repeated physical/literal vertices do not invalidate reachability. If different meeting groups share a physical vertex with other far-apart groups, the proof is unchanged as long as the chosen successive locations along each carrier are distinct so d_i is defined. No cyclic geometric order of crossing locations is assumed beyond the actual order on each path.

This condition is genuinely global in the prescribed signs and intersection orders: one crossing at a time cannot imply it. It is not sufficient in general, and further geometric constraints exist even when it holds. The native controls build finite literal cycle graphs independently for r=3,...,8, enumerate every sign pattern with product -1 and every directional choice, and check that exactly-one-mismatch cases have an explicit old self by literal BFS. That synthetic part is not claimed as physical geometry, whereas the obstruction below is proved for all actual plane witnesses.

## 3. The triangle law and boundary obstruction

Suppose three demanded pairs have six distinct old endpoints, pairwise alternate in their circular order, and their consecutive switch signs are all forced. If their sign product is negative, orient the carriers so that ALL THREE switch signs are -1. This is always possible: reversing orientation on a path multiplies its signs with each neighbor by -1. On a triangle this gauge operation preserves the sign product, so choose the first orientation arbitrarily, then the second and third to force the next two signs negative, and the remaining sign is negative by the product. There are exactly two such choices, globally complementary.

Call the resulting oriented paths P,Q,R. Since every pair shares some physical hidden vertex by alternating endpoints, the three intersection sets I_PQ, I_QR, I_RP are nonempty. There cannot be a physical vertex common to all three: their forward states there would be pairwise opposite, impossible with only two mate literals. In particular for any selection p in I_PQ, q in I_QR, r in I_RP the selected locations are distinct on each carrier. Define signs for segments

  r -> p along P, p -> q along Q, q -> r along R.

The negative-holonomy cycle law says the three junctions ALL mismatch (the only possible odd count >=3 for r=3). Since each epsilon=-1, the mismatch at a junction means the two corresponding directional signs are EQUAL, not opposite. Therefore all three directional signs are equal.

Crucially this holds for EVERY triple of common vertices. Their shared directional value is constant over all choices: changing p leaves the sign on R (defined by q,r) unchanged; hence the common value is unchanged. Changing q leaves P's sign unchanged, and changing r leaves Q's sign unchanged. Every triple can be reached from any other by such coordinate substitutions. Thus along each oriented carrier the two entire intersection groups are strictly separated in its order, with a cyclic orientation pattern. If the common sign is forward, the groups are ordered

  P: I_RP entirely before I_PQ;
  Q: I_PQ entirely before I_QR;
  R: I_QR entirely before I_RP.

If backward, all these orders reverse. This conclusion concerns ALL vertices shared by the two carriers, including endpoints of any shared edges; thus no extra meeting hidden in an overlapping carrier segment can defeat the order argument.

We now prove the purely boundary consequence:

**The three chosen STARTS must alternate with their three ENDS in the six-endpoint circular order after the all-negative gauge orientation.** Otherwise no actual plane no-self witness can realize the forced signs, for any paid budget.

To see this, label the pairwise alternating endpoints cyclically as P,Q,R,P',Q',R' (the first labels here denote one endpoint of each underlying pair, NOT necessarily the starts). Select one endpoint of each pair as start. There are eight choices; exactly two yield an alternating start/end cycle. In every other case the starts are three consecutive endpoints of this six-label order. This follows directly by choosing the P endpoint at position 0 after a global complement and checking the four choices of Q and R; or from the eight choices replayed natively. Pick a carrier, say P after relabeling, with an extreme start in that start triple. Then the starts of Q and R are on the SAME open boundary arc between P's endpoints. Their ends lie on the OTHER boundary arc since each alternates with P.

By simplicity the proper arc P divides the disk into two Jordan sides corresponding to these two open boundary arcs. Denote the side of the Q and R starts by S, and that of their ends by T. In the forward cyclic intersection-group order above, EVERY vertex in I_QR lies on Q strictly after Q's last vertex in I_PQ, hence lies on a suffix avoiding P and connected to Q's end in T. It also lies on R strictly before R's first vertex in I_RP, hence on a prefix avoiding P connected to R's start in S. Such a vertex cannot be simultaneously in the two disjoint sides. For the backward cyclic order exchange the roles of Q and R: one prefix and the other suffix again require opposite sides. The intersection sets already exclude a common P vertex. This contradicts I_QR nonempty. The argument uses arbitrary curved planar carriers, not straight crossings, monotone strands, single crossing per pair, or a finite hidden budget.

Thus a forced odd-sign triangle of pairwise alternating demands can appear only with alternating starts after its canonical all-negative gauge. This necessary condition is distinct from the local pairwise Jordan consistency across each of its three edges. It does not assume a global common halfplane or a particular pseudoline arrangement.

## 4. Six-old counterexample with every pairwise Jordan test satisfied

Take the circular old order

  A, B, C, X, Y, Z.

Ground labels A,B,C form K3. Outside exact pair centers have patterns X={A,B}, Y={B,C}, Z={A,C}. The three mutual center edges XY,YZ,XZ are FREE (may be learned or absent), all six old self conflicts are forbidden. Every ground-ground and ground-center status is prescribed exactly, including the three absent ground-center pairs AY, BZ, CX. The known demands are AB,AC,BC, AX, BX, BY, CY, AZ, CZ.

Every proper crossing of known demanded chords has at least one compatible two-demand Jordan switch. There are precisely eight such crossings in this order. An allowed alternative for each is:

| crossing known demands | one compatible switched pair |
|---|---|
| AC, BX | AX, BC |
| AC, BY | AB, CY |
| AX, BY | AB, XY |
| AX, CY | AC, XY |
| AX, CZ | AC, XZ |
| BX, CY | BC, XY |
| BX, CZ | BC, XZ |
| BY, CZ | BC, YZ |

In the first two cases both switched demands are prescribed present; in all others the ground edge is present and the center-center edge is free. These are ALL crossings with distinct endpoints; chords sharing an endpoint are not prohibited crossings. If a testing criterion also includes pairs potentially later learned between distinct centers, the table already shows the necessary switches for all specified demands; no completion by assigning center-center edges can repair the no-go below.

Select the demanded spokes P=A-X, Q=B-Y, R=C-Z, oriented from ground root to outside center. They pairwise alternate. At each meeting the same-forward-state switch would require the two swapped ground-to-center edges, and at least one is absent: for P,Q it is AY; for P,R it is CX; for Q,R it is BZ. More explicitly for P,R the swapped pair is AZ,CX; for Q,R it is BZ,CY, and for P,Q it is AY,BX. Therefore all three signs are forced opposite (-1), at EVERY actual intersection. They are already in the all-negative gauge. Their starts A,B,C are consecutive among the six endpoints, not alternating with their ends X,Y,Z. The triangle theorem prohibits ANY actual plane signed witness with no self, even if arbitrary center-center edges are permitted and arbitrarily many hidden pairs are added.

The ground graph K3 is outerplane and every outside pattern is a distinct exact two-element pattern (no singleton or duplicate used). If one insists on m>=5 ground labels in the hypothesized outerplane generalization, add any desired number of isolated ground labels in boundary gaps; forbid their adjacency to all original labels and centers. This adds no demanded chords, leaves the eight local tests and forbidden six-endpoint configuration unchanged, and the induced ground graph remains outerplane. Hence arbitrary outerplane ground is strictly beyond the scope of the earlier side-ground m>=5 local iff theorem. At m=3 the ground side-only cycle is a special small triangle, which the earlier theorem explicitly excluded. This does not contradict the earlier classification of possible D PAIR GRAPHS when witness placement is free: the pair graph K3 can have a different realizable center order.

## 5. Exact positive order control and honest finite census

The SAME six-label incidence, with cyclic old order A,Z,B,X,C,Y, is physically realizable. The three spokes A-X, B-Y, C-Z now pairwise alternate with starts alternating with ends. The frozen replay provides explicit actual chord parameters, crossing order, comparison edges, matched poles and planar rotation, literal BFS and learned graph; it is no-self, has exactly the prescribed nine ground/ground-center demand edges, and may learn center-center edges. This physical witness uses nine paid pairs (not optimized). It demonstrates that the obstruction is topological orientation, not merely the abstract presence of three patterns or a forbidden underlying unsigned crossing triangle.

For independent small-order controls, fix the first old label A and the ground cyclic order A,B,C. All 60 remaining distinct orders of the three outside pair labels and two remaining ground labels pass the ordinary local pairwise Jordan tests. Exactly six contain a three-spoke forced-negative triangle with nonalternating starts (certified impossible by the theorem). For the other 54 orders the script tries actual generic straight chord realizations with forced compatible signs. It finds 27 actual planar no-self witnesses, all exact on specified statuses. The remaining 27 are **UNRESOLVED** by these controls: 500 generic straight chord attempts each failed, but this does NOT imply arbitrary curved physical infeasibility. The separate canonical bad order failed all 300 generic attempts, for which the theorem supplies the actual universal proof independently of experiments.

The native packet also replays all eight orientation choices of three pairwise alternating endpoint pairs, with exactly two alternating versions and two extreme-start choices for each nonalternating case. The general signed cycle controls for r=3,...,8 use 43,680 (sum 32+128+512+2048+8192+32768) abstract literal models, all exactly-one-mismatch cases showing self. No priority over any existing signed graph/pseudoline obstruction is asserted; this is an explicit B5 partial incidence theorem and a structural sign-order mechanism.

Further open directions: characterize all realizable forced signed carrier order constraints, particularly longer negative-holonomy cycles and the physical topology of their intersection groups. This theorem isolates a natural global obstruction that is invisible to every two-demand consistency test, but does not settle general ordinary B5 feasibility or price.
