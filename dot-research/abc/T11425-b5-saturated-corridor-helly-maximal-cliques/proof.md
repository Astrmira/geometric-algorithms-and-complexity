# Helly-2 of hidden old-demand corridors in saturated B5, and bank-signature maximal cliques

**Status: proved unrestricted-size theorem for the ordinary fixed-circular signed planar B5 model in a globally reach-saturated physical witness.** The hidden productive SCC corridors of directed old demands form a Helly-2 family: pairwise common actual bank SCC implies a single common actual bank SCC for the entire family. Thus their nerve is flag. Equivalently, if one builds a graph whose vertices are directed old demands and whose adjacency means sharing a productive hidden SCC, its maximal cliques are exactly the distinct ordered bank-signature rectangles. This graph depends on the witness, not just the old support; we do not claim that the unrestricted B5 price can already be read from the old graph without determining a feasible signature system.

The proof of three-wise Helly uses both actual positive-sector topology and the prior globally saturated local meet/join result. In its only possible clean six-root obstruction, circular order forces an induced alternating K3,3. We eliminate that obstruction using a standalone **actual** sector argument that does NOT require the restricted witness to remain saturated or optimal. The higher-arity proof is purely a consequence of actual local meet/join and minimal obstruction.

## 1. Definitions and available actual structure

A physical hidden pair has mate literals p,p*. A comparison gives p→q* and q→p*, reversed by contraposition. Old roots are on a given boundary circle, have non-transit source a+ and terminal a−; direct old-old comparisons and old self are prohibited. For any hidden productive state p put
$$
A(p)=\{a:p\to a^-\},\qquad B(p)=\{b:b^+\to p\}=A(p^*).
$$
These nonempty sets are disjoint. Work in a globally reach-saturated physical witness as established by the earlier general no-increase normalization and global reach saturation theorem. Its defining actual property is
$$
p\leadsto q\iff A(q)\subseteq A(p),\ B(p)\subseteq B(q)
$$
for hidden productive literal states, and in particular if B(p) meets B(q), then A(q)⊆A(p) alone implies actual p→q. Distinct ordered-signature SCCs are genuine actual SCCs, and the mate involution swaps A,B.

For a demanded **directed** old edge e=(b,a), let C_e be the set of productive HIDDEN SCCs on actual paths b+→a−. Equivalently
$$
C_e=\{\text{hidden SCC }s:\ b\in B(s),\ a\in A(s)\}.
$$
It is nonempty because no direct old-old comparison is allowed. Direction matters: the opposite old directed demand has the mate corridor. We exclude the old endpoints themselves from C_e.

We use the preceding exact local lattice property: if two productive hidden states share an old origin and an old sink, their least common descendant (=join in directed reach order) exists with A equal to exact intersection of their A sets, and their greatest common predecessor (=meet) exists with B equal to exact intersection of their B sets. The join's B contains the union of both original B sets; the meet's A contains their union. These inclusions follow from actual reach. A join may be the singleton old terminal when no common hidden descendant exists; the meet may be the singleton-origin old source.

For precision we may use the same operations on *any literal SCCs*, including old endpoints, sharing an old origin and an old sink. They lie in that shared old-demand's full corridor lattice. If one operand is an old source, it is the source of their common corridor (old sources have no inbound; its origin set is its singleton). If one is an old terminal, it is the common corridor terminal (no transit; its sink set is singleton). Operations with that comparable endpoint are trivial and have exactly the same intersection/union properties. Thus we can perform joins/meets in the following proof without counting an intermediate old endpoint as a hidden bank. The final common SCC will have nonempty A and B and, in the nontrivial cases, >=2 old members in each, forcing it to be hidden.

## 2. A sector fact stronger than a minimum two-color price construction

We first give the actual topological lemma used to eliminate the six-root obstruction. It holds for any feasible physical witness, NOT just a saturated or minimum-priced witness.

Choose an old root x, let T=N(x) in inherited boundary order cut at x, and use its literal P reach set. Every productive positive D(v) (=A(v)) is a contiguous T interval, since positive descendant arcs to its extremes meet each intervening x-to-terminal path in a single same P literal. The actual positive SCC-quotient plane DAG with auxiliary exterior sink z, after deleting unused dead parts, decomposes neutral contacts into exterior sectors between consecutive T anchors or x. Each productive port in an interior sector belongs to one of two directed face branches; either its D ends at the left anchor, starts at the right anchor, or contains both. Outside old source y not adjacent to x lies in its corresponding actual sector, and its entire trace into T is the union of D labels of the **actual first positive-entry states** reached through the neutral sector. These entry labels are nested on each directed face branch. They follow from actual paths: y cannot reach P*, P is forward-closed, and the old t terminal after first P entry is a descendant of that entry state. Exterior sectors have only one usable positive branch.

The previously proved stronger crossing-port statement, crucial here, is:
> If any productive actual bank c has D(c) containing both consecutive T roots k,k+1, then c actually reaches EVERY productive port of that interior sector (not merely those of one prescribed hinge).

For clarity its proof is purely geometric and literal. The two actual positive c-descendant branches to k,k+1 form a simple arc in the productive positive SCC quotient. Closing it through their exterior dummy z edges gives a Jordan cycle, with that sector's z-corner on one side and x-z on the other. The sector face interior and boundary ports lie in the closure of the gap side; an x-to-port positive path must hit the selected c arc, except a target equal to a bracketing old terminal is already reached. No old transit or auxiliary dummy transit is possible. The meeting gives a true same-positive SCC path splice; lift through actual mutual reach inside contracted SCCs. Hence c reaches the port in the original literal graph. In particular D(c) contains that port's whole D, and for a productive ground-to-ground hinge also the union of its two disjoint adjacent endpoint intervals. This is exactly the rooted sector/Hasse theorem's crossing-bank reach, applied without requiring saturation.

### 2.1. Two interior full-trace sources force actual full positive bank entries

Suppose an outside old source y in interior T-gap k is demanded adjacent to all T roots. If one of its actual entry labels crosses its own gap, then by the stronger crossing-port statement it reaches all its other entry ports in that sector. Its D contains their union, which is the whole T. Thus that entry bank itself has full label T. It is a real hidden bank whenever |T|>=2 (not an old singleton, nor old x which has no inbound/negative physical port accessible from outside y).

If y has no such full entry bank, it follows there is no crossing entry for y. All its entry labels are one-sided ending/starting at the consecutive anchors. Their nested maxima on each branch must be the entire two complementary intervals T[1,k] and T[k+1,m], otherwise their union would miss a ground root.

Now suppose a second full-trace outside old source y' occupies a DISTINCT interior gap l. For l>k the actual forced right-maximal bank of y with label [k+1,m] crosses l; for l<k use the left-maximal bank [1,k]. The other source y' must reach some first entry port containing a ground root in the side omitted by this bank, because y' has full trace. This port is in sector l. The crossing-bank reaches that port by the preceding statement, contradiction to its omitted descendant. Therefore y necessarily has a real full entry bank, and the symmetric argument forces one for y'. If an outside full-trace source lies in an x-adjacent sector, it has a single usable branch, so its nested maximal entry already has full D. This result uses actual label reach and real sector anchors, not the existence of an optimal template.

In particular in an alternating six-old K3,3 realization, root at any old b in one color: T are the three opposite-color roots, and the other two b-color roots are outside y,y' occupying the two different interior gaps. Both have actual positive-entry banks with D=T. Consequently a true bank has all three T in A and at least b and one other member of b-color in B, using the original actual y→bank reach. This conclusion holds for an arbitrary restricted six-root witness even if all prior global saturation has been lost by removing other old roots. We will need only this two-origin conclusion, not a claim inferred from a minimum-price K3,3 construction.

As a further actual consequence, when a complete bipartite two-color stock has at least three alternating color runs, fix any old x in one color. There are at least two other runs of that color occupying distinct interior gaps of the ground color, so all outside full traces must have full entry by the preceding argument (the exterior ones by the single branch). The earlier proved actual equal-label positive meet lemma then supplies a common full-D descendant of all their full-D entry states, hence a true bank reached from the entire x-color and reaching the entire opposite color. This is a path necessity statement; our Helly proof below does not require the stronger equal-label common-descendant step.

## 3. Three-wise Helly

Assume three directed old demands e_i=(b_i,a_i), i=1,2,3, have each pair of hidden corridors intersecting. Choose actual hidden SCC states s_ij in C_ei∩C_ej for each i!=j. We prove there is a hidden SCC containing all three. Suppose for contradiction that no such SCC exists.

If the family has just one distinct origin or just one distinct sink, it already has a common hidden SCC: for a common old origin use its rooted positive interval order, take the two extreme demanded target roots in the family. Their chosen pairwise common bank contains every intermediate target because its D is an interval; hence includes all targets. (For one target use the nonempty carrier.) Dual for common sink using mates. These arguments work for any finite family of one-origin or one-sink edges and will also be used at higher arity. Thus in this proof assume at least two distinct origins and targets.

If two of these edges share an origin, say b_1=b_2, then s_13 and s_23 share at least b_1,b_3 as origins and a_3 as sink. Their actual local meet has origins containing B(s_13)∩B(s_23), which contains all the distinct required origins, and sinks containing the union of their sink sets, hence all three required targets. This state is hidden since there are at least two distinct required origins and sinks, impossible for an old singleton source/terminal signature. If two edges share a sink, apply the dual join argument. We may therefore assume all three b_i distinct and all three a_i distinct. The two triples are disjoint: a b_i equal to some a_j occurs together in the chosen pair's signature and would create old self. For every i,j the cross old pair b_i--a_j is demanded, since the pairwise banks support that product (including given edges).

### 3.1. No nonclean extra full side

If some true bank u has A containing all three targets and B containing two of their origins, say b_1,b_2, it cannot fail to imply a common triple bank. Join u with s_13, sharing origin b_1 and sinks a_1,a_3, to obtain v_13. Its B contains all three origins and its A contains at least a_1,a_3. Similarly join u with s_23 to obtain v_23 with all three origins and A containing a_2,a_3. They share origin and sink a_3, so their meet has all three origins in its B and all three targets in its A. This is hidden and contradicts the assumed no-common-bank. If a true bank has B containing all three origins and A containing two required targets, the exact dual argument (swap mates; join/meet reversed) gives the same contradiction.

Consequently a triple failure would have to be clean: each chosen pairwise bank s_ij has, among the six selected roots, exactly a_i,a_j in A and exactly b_i,b_j in B, excluding the third a and third b respectively. Each A excludes its own B roots automatically, though it might include some of the other old roots elsewhere; the proof below uses only the selected trace positions. If it additionally contained the third target or origin it would be a prohibited nonclean bank as just proved.

### 3.2. Six selected roots must alternate with three opposite index pairs

On the selected circle take the gap between a_i and a_j that avoids the third target a_k (cyclic target-only order). It cannot contain either b_i or b_j. Indeed all three targets are neighbors of both b_i and b_j, and the positive label of s_ij in the rooted linear neighbor order cut at b_i is an interval containing a_i,a_j and excluding a_k. If b_i lay in that target-only gap, the cut order of the targets would have a_k between a_i and a_j, impossible. Same for b_j. Apply this to all three target gaps. The gap between two targets indexed i,j can contain only the remaining origin b_k. All three distinct origins must lie in some such gap, so exactly that remaining origin occurs in each one. Therefore the six selected roots alternate target/origin, with each b_i opposite its same-index target a_i. In the cut order at b_i, the three selected target roots occur as a_j,a_i,a_k (or the reflection), with a_i the middle one. The same statement holds dually for the selected origins in the cut order at a_i. This is a circular-order proof for all cases, not a finite sample or numerical test.

### 3.3. All same-side selected old pairs must be absent

Fix distinct indices j,k and let i be the remaining index. In the cut T=N(b_i) order the selected targets are a_j,a_i,a_k after possibly interchanging j,k. The true positive D labels of s_ij and s_ik are intervals. The first contains a_j,a_i and excludes a_k; the second contains a_i,a_k and excludes a_j. If old pair a_j--a_k were demanded, its actual positive-core hinge around b_i would have two disjoint adjacent interval endpoints with a_j,a_k on opposite sides, so its consecutive gap lies somewhere between their positions. If this gap is before a_i it is crossed by the first interval label; if at or after a_i it is crossed by the second. In either case the stronger actual crossing-port reach statement of Section 2 forces that label to contain the whole productive hinge span, including both a_j and a_k, contradiction. This reasoning allows arbitrary extra old ground vertices between the selected roots and arbitrary actual neutral hinge carriers.

Hence all three selected target-target pairs are absent. By the same argument on the true mate states, rooting at a_i and using the dual cut order, all three origin-origin pairs are absent. Since all nine cross pairs are demanded, the six selected roots induce exactly K3,3 in the alternating order proved above.

### 3.4. Restrict the actual witness, not its saturation assumptions

Delete all other old roots and their incident comparisons, retaining the six selected old roots in inherited alternating boundary order and any needed hidden comparisons/pairs. Selected old support and self-nonedges are unchanged because old roots cannot be transited; the physical plane embedding persists. Some hidden pairs may become unused, and can be removed. We make NO assumption that this restricted witness is saturated or price-minimal. Use Section 2.1, which was proved directly from actual paths in any physical witness. Root at one b_i; the three selected targets are its ground T, the other two origins are the full-trace outside sources in its two distinct interior gaps. Thus there is a genuine hidden full entry bank whose actual positive descendant set contains all three selected targets and whose old origins include b_i and another selected origin. On restoring the other old roots/comparisons (or considering the same surviving literal paths in the original witness), these actual reached targets/origins remain in its original A,B. This is the nonclean full-target/two-origin bank ruled out in Section 3.1. Contradiction.

This completes three-wise Helly for hidden SCC old-demand corridors.

## 4. Arbitrary finite Helly-2: no higher-arity obstruction

Let a finite family of directed old demands have all pairs of hidden corridors intersecting. A one- or two-member family is immediate. If all origins or all sinks coincide, the extreme-interval argument at the start of Section 3 already proves the claim for any family size. Otherwise their distinct origin set B0 and sink set A0 each have at least two elements.

Suppose there is no common hidden SCC and choose an inclusion-minimal counterexample of size r. By three-wise Helly r>=4. Index its edges e_i=(b_i,a_i). For each i choose an actual hidden SCC s_i common to all family members except e_i (minimality). Repeated origin/target roots are permitted in this higher-arity proof.

For distinct i,j the two states s_i,s_j share any remaining corridor (at least two indices remain), so a genuine common-old-origin and common-old-sink local join exists. Put
$$
w_{ij}=s_i\vee s_j.
$$
Its B includes all B0 by union of the two original origin sets; its A includes every a_t with t not in {i,j}, by intersection. It may be hidden, or may be an old terminal if the remaining sink set is singleton and the join is that terminal. The old-endpoint local lattice convention of Section 1 applies, so we have not counted it as a hidden bank.

For fixed i choose two distinct j,k different from i. The two states w_ij,w_ik have common origins (all B0) and at least one common sink a_t for t not in {i,j,k}, which exists for r>=4. Their actual meet thus exists, even if an operand is an old terminal (if so the other reaches that terminal and they are comparable in the common full corridor). Put
$$
z_i=w_{ij}\wedge w_{ik}.
$$
Its B contains all B0 by intersection and its A contains all a_t with t≠i by union of the preceding two A sets. Now take distinct i,h. The states z_i,z_h share all origins B0 and all targets with index outside {i,h}; such an index exists. Their actual meet has B containing all B0 and A containing all A0. As both required sets have size at least two, the resulting state cannot be an old source (which has singleton origin), nor an old terminal (singleton sink). It is a genuine hidden productive SCC common to the whole family. Contradiction.

This includes the delicate r=4 case: the first joins may retain only the two other indices, and some remaining target roots may coincide. Intermediate endpoints are allowed by the full local lattice; the final state must be hidden because both distinct required sets have size >=2. No artificial old-endpoint "bank count" has entered any step. Therefore the family of hidden corridors is Helly-2 for arbitrary finite size, not only triples. Pairwise common hidden SCC is equivalent to a simultaneously common hidden SCC.

## 5. Maximal-clique representation and interval gluing corollaries

Construct an undirected auxiliary graph U as follows: its vertices are all directed old demands e=(b,a), and an edge joins distinct demands whose hidden corridor sets intersect. For each productive hidden SCC p, its support rectangle
$$
E_p=B(p)\times A(p)
$$
is a nonempty clique of U (every ordered pair from that product is a demanded old pair because b→p→a). Helly-2 means that EVERY clique of U is contained in one of these E_p.

In a saturated witness two distinct SCC signature rectangles cannot contain one another. Indeed E_p⊆E_q gives A(p)⊆A(q) and B(p)⊆B(q), all nonempty. With a common old origin, saturation implies q→p, so B(q)⊆B(p) and the B labels equal. Their mates now have equal sink labels and overlapping origins (A sets overlap), so are mutually reachable; p,q share one actual SCC. Thus equality/containment is possible only for the same SCC. Consequently each E_p is a maximal clique: a larger clique would be contained in another E_q by Helly, contradicting this property. Conversely every maximal clique lies in some E_p and is therefore exactly E_p. The resulting correspondence between productive directed SCCs and maximal cliques of U is bijective. Its mate action is rectangle transposition, reversing each directed old demand. The support family is both conformal (all cliques covered by a member) and an inclusion antichain. Again U depends on the physical saturated witness; this is not an assertion that its pairwise intersections are determined solely by the old support graph.

For a further gluing consequence consider any nonempty intersection of full old-demand corridors, including their possible old endpoints. Let B0,A0 be their required origins and sinks. Every state of the intersection is reached from all B0 and reaches all A0, so any two states share old origin and sink. Their full-corridor join and meet exist, and preserve these two required containments (join intersects A, contains union B; meet intersects B, contains union A). Thus the intersection is a finite sublattice, has a least and greatest element, and is a convex interval in actual SCC reach: any state w between those extremal states reaches all A0 through the last and is reached from all B0 through the first. If both distinct required sets have size >=2, the intersection has no old endpoints, so is also exactly the hidden corridor intersection, a finite interval local lattice. In a single-origin or single-sink case one old extrema may belong to the full interval and must be removed when considering hidden sets; the Helly statement above is specifically for hidden sets and has dealt with this endpoint issue.

This establishes a genuine Helly/flag intersection structure of the locally doubly-slim corridor lattice pieces in general saturated B5. It does not claim that every abstract flag system of such local intervals has a plane signed realization; that is a separate global compatibility question.

## 6. Native independent checks

The self-contained replay uses the preceding genuine physical root normalization and full-literal saturation builder, generating arbitrary actual plane signed-chord stocks and saturating them with explicit planar/rotation and literal audits. Then independently reconstruct every directed old demand's true hidden SCC carrier set by literal BFS on actual comparison/mate edges, and enumerate maximal cliques of their intersection graph using a complete pivoted recursive clique enumeration. For each recursive clique the actual carrier-set intersection is checked nonempty, and for every maximal clique it is checked to consist of a UNIQUE actual productive SCC whose whole support rectangle equals that clique. Every productive SCC must appear exactly once among these maximal cliques.

Run `node replay.js` to reproduce `native-summary.json`. Small mode is available.

On 1,000 independently generated arbitrary saturated actual stocks, there are 14,294 directed old demands, 5,992 productive oriented bank SCCs, 44,250 pairwise corridor overlaps and 93,434 pairwise-intersecting triples. All are consistent. Complete maximal-clique traversal (28,444 recursive nodes) identifies exactly 5,992 maximal cliques with the unique matching actual bank signatures; largest clique size 16 in this random bank. This tests arbitrary-size cliques in those finite examples, not only triples.

Explicit physical controls include:
- a genuinely alternating K3,3 three-bank directed SCC realization, all six old roots checked as root x, actual full positive reached banks of both outside-color sources recovered, common bank verified in each orientation; its 18 directed demands give exactly two maximal cliques, one per orientation, each size 9;
- an exhaustive six-root circular order control (fix one origin, all 120 orders) for the clean pair restrictions, finding the two reflected alternating orders; the uniform circular gap proof in Section 3.2 is the actual argument;
- independently known optimal, saturated double-slim realizations of N5, the 25-element and 42-element lattice grids, and the two-long-chain family. These have respectively 6,46,80,10 productive oriented SCCs and exactly as many maximal cliques, with up to 146,792 pairwise-intersecting triples for the grid42 stock.

The unrestricted-size proof above is not an extrapolation from the native bank. In particular the six-root restriction step relies only on actual sector geometry, not saturation or optimality inherited by restriction.
