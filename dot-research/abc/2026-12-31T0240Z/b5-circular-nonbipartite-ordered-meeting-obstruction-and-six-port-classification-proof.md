# B5 general signed circular demands: ordered-meeting obstruction and exact feasibility through six old ports

## 1. Model, necessary condition, and exact small result

Return to the original actual signed matched-pair model, now allowing an arbitrary simple old graph H, not necessarily bipartite. All old labels lie in a specified cyclic order on the boundary of a disk; all private poles and all open wires lie inside. Hidden-to-hidden comparisons are unrestricted. Exact projection has the original literal characterization: a demanded old pair a-b is exactly a reach from old positive a to formal old negative bar b, and no old positive reaches its own complement. A wire p-q yields the paired literal implications p->bar q and q->bar p. Direct old permissions D may be any subset of demanded edges; all statements of feasibility here are independent of D because old-old strokes can be replaced by local paid copies as in the earlier normal form.

Orient every old demand path by an arbitrary fixed reference orientation of its endpoints. For any pair of demanded chords e=(a,b), f=(c,d) with four alternating endpoints in the prescribed circle, their actual expanded witness paths must meet at some private paid coordinate. The relative literal sign at that meeting is one of two types:

* same orientation along the two reference paths: the bank contains the edges of {a,c} x {b,d}; in addition to e,f this requires a-d,c-b;
* opposite orientation: relative to e the bank contains {a,d} x {b,c}; this requires a-c,b-d.

Thus a first necessary condition is the **disjunctive crossing-rectangle condition**: at least one of those two cross-matching alternatives is in H for every proper crossing pair. In the bipartite case the within-color exclusions force just the earlier fixed alternative, but no such global choice is available here.

We give a stronger general necessary condition, **ordered meeting compatibility** (Section3), obtained by choosing one relative sign for each proper crossing pair and constraining the position of these meetings along every demand route. It requires both the ordinary bank-inclusion order and a new alternating-terminal reverse-order consequence. It makes no sufficiency claim for arbitrary large n.

For all n<=6, the full finite replay plus explicit universal obstructions and exceptional construction below yields the exact statement:

    H is feasible in its prescribed circular order
       iff it satisfies ordered meeting compatibility
       iff it satisfies the disjunctive crossing-rectangle condition
          and contains neither of the five-/six-port forbidden templates
          of Sections4 and 5 (with their specified cyclic orders).

The forbidden templates refer to the indicated demanded and missing edges on their selected old labels; any other edges are unrestricted. This exact classification is only asserted through six old ports; its universal necessity proofs are valid if these templates appear among any selected labels of a larger circular instance.

Moreover the standard construction putting one physical split pair at each proper crossing of every demanded straight chord is **not complete** in the nonbipartite model: a specific six-port feasible instance has no successful choice of local split signs, yet admits a three-pair alternative planar construction (Section6).

## 2. Arbitrary realizer paths and meeting banks

Use a simple literal witness P_e:a->bar b for each demanded oriented reference edge e=(a,b). It cannot traverse any intermediate old literal and cannot visit both signs of a private paid coordinate, because a would then reach its own complement by reversed complementary prefix. Choose one actual common paid coordinate for each proper crossing pair e,f, which exists by the Jordan disk crossing rule applied to the expanded physical witness paths. If a geometric meeting occurs on a physical edge, choose a coordinate at one of its private incident poles (paths have distinct old endpoints). At this coordinate both directed traversals have definite literal signs, same or opposite. Choose one meeting per pair consistently; this does not require their actual paths to meet only once.

Relative to the occurrence on P_e, let the two-element sets A_i,B_i be the bank's forced old predecessors and complementary predecessors, respectively. They are the respective pairs in the two local alternatives stated in Section1. In any actual literal network, the full predecessor sides are disjoint and their cross product lies in H by the reverse-complement implication paths. Thus every such forced bank satisfies its local edge condition (including the absence of own-label cross product). The chosen meeting's relative sign determines both forced banks, one read along e and one along f; these choices must be consistent between the two routes.

Along any directed path from a meeting literal q to another r, their full old predecessor sets are monotone:

    A(q) subseteq A(r),        A(bar r) subseteq A(bar q).

Here these denote the full original predecessor sets, not merely the two forced elements. This holds regardless of the bipartition, or lack thereof, of the old graph. Both inequalities follow by concatenating directed paths and reversing complements.

## 3. Ordered meeting compatibility: a general checkable necessary condition

On any fixed oriented demand path P_e, let i,j be two chosen meetings with other crossing demand witnesses; let their forced two-element bank sides relative to this path be (A_i,B_i),(A_j,B_j), as above. The possible path order i<=j (including equality of the physical paid coordinate) necessarily satisfies:

    (O1) every cross pair A_i x B_j is a demanded old edge,
         with no repeated old label across its sides;

    (O2) if the two A_i labels and two B_j labels alternate
         around the old disk boundary, then also every cross pair
         A_j x B_i is a demanded old edge, with no self edge.

Condition (O1) follows directly from the full predecessor monotonicities. We prove the stronger topological condition (O2). Let q,r be the actual directed meeting literals along P_e. If q=r both products belong to the same bank. Otherwise q->r along the path. Choose physical expanded incoming prefixes from the two A_i sources to q, stopping at the actual opposite pole bar q before q's final matching traversal. Choose two suffixes from r to the two B_j sinks, starting at the actual pole r. These two networks are connected at their respective end/starting poles. Since their four distinct old labels alternate, the networks must meet somewhere in the disk. There is no shared old terminal or intermediate old label, so they meet at a private coordinate w (including the possibility w is q or r).

The two directed occurrences at w must have the same literal orientation. If opposite, take the chosen incoming prefix from some s in A_i to its literal w (rename its sign accordingly); the outgoing suffix network contains a prefix r->bar w. Reversing and complementing this prefix gives w->bar r. Then s reaches bar r as well as q->r, implying old self reach from s, impossible. Thus the meeting orientations agree and there is a path r->w->q. Combined with the original q->r, the two meetings are in the same directed strongly connected component. Their two full predecessor sets agree in the corresponding orientations, and the opposite full sets agree by reversed complements. In particular the reverse forced cross product A_j x B_i must lie in H with no self edge, proving (O2). This proof relies on alternating *old* endpoints and the actual poles; it is valid for arbitrary hidden graph depth and arbitrary old conflicts.

For an abstract choice of one sign per crossing pair, on each reference chord compute its forced bank sets and these two ordering tests for every pair of its meetings. If neither the order i<=j nor j<=i passes, reject that sign assignment. If only one passes, require that meeting strictly precede the other (equality would require both). If both pass neither order is forced. Strict precedences cannot have a directed cycle, since they must fit the actual simple selected path's order. This yields the stated finite necessary condition: some relative sign assignment must obey each local alternative and pass these pairwise ordering and acyclicity tests on every reference chord. We do not assert that the surviving abstract ordering can always be simultaneously embedded in a disk or that all subsequent signed reach consequences are exhausted by these tests.

## 4. A forbidden five-port template, independently of any finite search

Take five selected old labels in cyclic order (or its reversal)

    a, s, b, c, d.

Require the three demanded chords a-b, s-c, s-d and the two missing old edges a-c and b-d. No condition is imposed on every other old pair. Then no actual circular signed realization exists at any paid budget.

To see this, the chord a-b crosses both s-c and s-d. The first requires, relative to a->bar b, a meeting q whose forced bank is

    A_q={a,c}, B_q={b,s},

because the other same-orientation choice would require missing a-c. (These forced edges include a-s and b-c.) The second requires a meeting r with

    A_r={a,s}, B_r={b,d},

because the other choice would require missing b-d. (It requires a-d,s-b.) In particular if either forced local alternative is itself absent the disjunctive condition already fails.

If r precedes q or they are the same coordinate on the chosen route a->bar b, the mixed bank A_r x B_q contains the old self pair s-s, impossible by (O1). The only possible order is q before r. But A_q={a,c} and B_r={b,d} alternate in the stated order a,s,b,c,d after ignoring s. Therefore (O2) forces the reverse cross product A_r x B_q, again containing s-s. Contradiction. The presence or absence of edge c-d is immaterial.

In the concrete circular labels 0,1,2,3,4, with a=0,s=1,b=2,c=3,d=4, the two local-condition-passing five-port forms are the 7-edge inventory {01,02,04,12,13,14,23} and the same with edge 34 added. Both are impossible for every actual hidden network, not merely for their unique straight-chord sign choices. Their five circular rotations give the ten passing-local-condition but impossible cases on five labels in the replay.

## 5. A forbidden six-port alternating-join template

Suppose six selected old labels alternate in circular order

    A_0, B_0, A_1, B_1, A_2, B_2,

the three A's are pairwise independent in H, all nine A-B edges are demanded, and at least one old B-B edge is demanded. Then no actual circular signed realization exists, regardless of other old labels or edges.

We use the disk part of main's alternating-boundary-runs SCC theorem (paper/geometric-transversals/chapters/19-face-edges.tex, Theorem rim-runs, blob 36940217b91c45b0cade81fa9c5ee503d241221d7d8ce867972fec1e92b14259). Choose one directed witness for each of the nine A->bar B cross demands. Their literal orientations are consistent: opposite signs reached by two A prefixes would imply a forbidden within-A conflict or self reach. The proof of that theorem, summarized and applied in the complete-scale circular block theorem, now yields a directed SCC q receiving all three A sources and reaching all three B sinks. Its topological proof only requires the within-A independence for this orientation consistency, the full cross demands, the alternating boundary order with at least three runs, and absence of intermediate old sites. It does not require within-B independence when deriving the common SCC. Thus the argument applies to the present six selected labels even though some B-B demands have been added. To recall the essential step, use a fixed a_0->bar b_1 path. Crossing routes from A on one boundary arc to B on the other arc give a vertex u on that path between the first incoming/last outgoing extrema; exchanging arcs gives v. If u comes first, alternating old endpoints a_0,b_0,a_1,b_1 force v->u by incoming/outgoing network intersection; in the other order use b_1,a_2,b_2,a_0. The shared SCC then receives all three A and reaches all three B.

Every B_j positive reaches bar q by reversing and complementing a q->bar B_j path. Thus no B_j can reach q without old self reach.

Let P be a required directed path B_i->bar B_j for a demanded B-B edge. It cannot visit either actual pole of any coordinate of the above SCC: a visit in the SCC orientation would imply B_i reaches q, and a visit in the complementary orientation would by reversed complement imply B_j reaches q. More generally P cannot meet any physical expanded incoming prefix from an A source to q. At a shared paid coordinate, if the orientations match, the prefix from B_i followed by the rest of the A prefix yields B_i->q; if opposite, the reversed complementary suffix of P gives B_j->the A-prefix literal->q. Both contradict the no-B-to-q fact.

But choose two A labels on opposite open arcs between B_i and B_j, possible by the alternating order. Their incoming paths leading to q, expanded physically and joined at its actual end pole (including the final matching traversal), form a connected physical network between those two A labels. The B_i-B_j physical path has endpoints alternating with them and must meet that network. The meeting cannot be at an old label (all four endpoints distinct and old paths cannot internally use an old), so it is exactly a prohibited private intersection. This contradiction proves the six-port obstruction. It is independent of which nonempty set of B-B edges was demanded.

## 6. The six-port straight-switch exception is genuinely realizable

Consider complete tripartite K_{2,2,2} whose three independent pairs appear as consecutive circular groups (the pair straddling the indexing wrap also counts as consecutive). In cyclic order 0,1,2,3,4,5 take the missing edges 05,12,34. All other 12 edges are demanded. This instance passes both necessary tests above, but no choice of straight chord crossing split signs succeeds (exact literal replay below).

An explicit alternative physical network uses three actual paid pairs x,-x, z,-z, y,-y. Put the three actual poles x,z,-y on a plane inner triangle, with actual comparison wires

    x+z<=0,       x-y<=0,       z-y<=0.

At each triangle pole put its physical matched mate in the outward sector for its own consecutive old pair, as a leaf of that triangle vertex before its two old attachments. Attach the original old pair {0,5} to the negative pole -x (each old value <=x); attach {1,2} to -z (each <=z); and attach {3,4} to the positive pole y (each <=-y). The three two-old fans are consecutive in boundary order and can be embedded in their disjoint outward sectors; the triangle and its three matching edges are interior. No direct old-old wire is needed.

Let the maximum actual old values in these groups be A,B,C respectively. Every physical solution has A<=x, B<=z, C<=-y, so all cross-group pair inequalities hold by the three triangle constraints. Conversely any old assignment satisfying those cross-group inequalities has A+B<=0, A+C<=0, B+C<=0; choose x=A, z=B, y=-C, all within the original symmetric interval, satisfying every actual wire and matching condition. Thus the exact old projection is K_{2,2,2}, with no within-group conflicts, as desired. This is a fully actual plane realization for any direct permission set D. We do not claim three is the optimal paid price.

The straight-chord switch construction still fails for this instance under every sign choice, so its failure cannot generally be used as a non-realizability certificate. Its triangle construction is a concrete reason the earlier bipartite straight-chord sufficiency cannot simply be transferred to arbitrary signed demands.

## 7. Exact finite classification through six labels

The independent replay enumerates all simple old graphs of each n=2,3,4,5,6 using fixed cyclic labels. For each graph:

1. Compute all proper crossing pairs of its demanded chords and their two locally allowed bank choices. Reject if neither local choice has all required edges.
2. Enumerate all permitted relative orientation assignments. For each compute the ordered meeting compatibility tests of Section3 and reject the assignment if a pair admits neither order or the forced strict precedences have a directed cycle.
3. Independently construct the actual signed straight-chord switch network for each tested orientation assignment, by a generic rational circle with exact proper intersection parameter ordering on each chord. At each crossing the two opposite actual pole groups are consecutive in the four-dart rotation; insert a physical pair and its matching edge. Every original chord's segments enter and leave opposite poles at every crossing, so it realizes that original demand. Check full signed literal reachability, including old self reach and every extra old edge. A passing assignment yields a true feasible disk realization; if needed, local old copies restore any direct permissions. Actual rotation/augmented sphere controls verify the physical split embedding.
4. Independently test the presence of the five- and six-port forbidden templates as explicit selected cyclic patterns. For the unique surviving non-straight six-port stock use the triangle construction of Section6, checking its literal projection and its actual disk rotation.

The counts are:

| n | all stocks | local disjunction passes | ordered compatibility passes | true plane feasible |
|---|---:|---:|---:|---:|
| 2 | 2 | 2 | 2 | 2 |
| 3 | 8 | 8 | 8 | 8 |
| 4 | 64 | 55 | 55 | 55 |
| 5 | 1024 | 553 | 543 | 543 |
| 6 | 32768 | 7195 | 6742 | 6742 |

At five labels the ten local-pass but order-fail stocks are exactly the five-port forbidden template rotations described in Section4; all remaining stocks pass the actual straight switch construction. At six labels, among the 7195 local-pass stocks, the five-port template occurs in 451, the six-port alternating join template occurs in eight, both occur in six, so their union is 453. These 453 are exactly the ordered-meeting rejected stocks. The remaining 6742 pass ordering; 6741 are directly certified actual straight switch realizations, and the sole remaining stock is the contiguous-pair K_{2,2,2} of Section6. Its explicit triangle gives the final actual certificate.

Consequently by the universal necessary conditions and these finite actual positive certificates, the small classification in Section1 is exact. Local disjunctive crossing alone is already insufficient at five old labels (the counterexample is minimal in old count, because n<=4 successful local tests have at most one crossing gate and hence straightforward realizations). Ordered meeting compatibility is an exact finite criterion through six, but no general large-n sufficiency is claimed. The replay is intentionally structured to retain the distinction between straight switch failure and genuine nonrealizability.
