# A local Hall theorem: six contacted physical poles cannot serve more than six clique terminals

## Statement

In the actual signed planar free-placement B5 network, with arbitrary hidden comparison wires and arbitrary paid budget, no direct old-old wires, let X be any subset of at least two old vertices of a projected old clique. Let q count the **distinct actual physical poles directly contacted by X**, counting opposite poles separately and not counting auxiliary uncontacted poles. If q<=6, then

    |X| <= q.

This is a local Hall condition with no bound on the number of uncontacted paid pairs. It does not assert the condition for q>=7. If every subset of an old clique satisfied the analogous inequality, Hall's marriage theorem would give an injective assignment of old sites to directly contacted physical poles, hence the general 2t bound. The full Hall property remains a research target; this note establishes its first nontrivial range including all six-pole literal graphs.

Unlike a budget count, a violation here might a priori use arbitrarily many additional hidden pairs to implement conflicts among a very small set of contacted literal poles. The proof rules out that workaround by actual plane paths and their signed intersections.

## 1. The incompatibility graph on contacted literals

Let W be the feasible hidden sign bank. A contact pole p represents the literal l_p requiring p negative (equivalently its physical mate positive). Every old trace is nonempty and requires all the literals of its contact set. In particular each such literal is individually feasible. Every two distinct old traces in the clique are disjoint. No old contact set is empty if |X|>=2 (it would have trace W). Define a simple graph F on the q contacted physical poles, with edge p-q if the negative requirements l_p,l_q are incompatible in W.

The majority-closed bank has the exact pair-consistency property: any finite set of individually feasible required literals with every pair compatible is jointly feasible. For completeness, use induction on the number of literals: for a set of at least three, take three witnesses satisfying respectively all but each of three distinct literals, possible by induction; their coordinatewise majority satisfies every literal. This is valid even if some physical poles belong to the same pair, since the opposite requirements would already be an incompatible pair. Consequently an old contact word is an independent set of F, and two old words yield disjoint nonempty traces exactly when their union is **not** independent in F. In particular, their sets of maximal independent extensions in F are disjoint. Hence the old count is at most the number of maximal independent sets of F.

For q<=4 the maximum number of maximal independent sets of a q-vertex graph is at most q. This is directly verified by the 75 graphs on 1,...,4 vertices in the replay (or the standard small values 1,2,3,4). For q=5,6 use the finite literal-graph classification in Section 3. It concerns only a graph on at most six *contact literals*, not an enumeration of arbitrary-budget signed networks.

## 2. Incompatible literal pairs require actual conflict paths with strong avoidance

For any edge p-q of F, there is a signed implication path l_p→bar(l_q) among the hidden literals. This is the exact 2-SAT pair criterion. It applies here even if some uncontacted hidden signs are forced: the two individually feasible literal closures are each compatible with the global forced set, and if their union were consistent it could be extended, by repeatedly choosing an unassigned literal and adjoining its closure, to a feasible full assignment. If the union conflicts, e.g. l_p reaches a literal z and l_q reaches bar(z), reversing and complementing the second chain gives the required l_p→bar(l_q) path. This is the same argument as the productive unforced criterion in b5-general-faces, with forced signs included initially. A path from an individually feasible literal cannot visit both signs of a coordinate. Choose a simple path and use the physical matching edge at the start, each original comparator wire followed by the matching edge of the reached variable, and the final matching edge at the other endpoint. This yields a physical hidden-only conflict path from actual pole p to actual pole q. When they are mates the matching edge alone is the path. Such paths never pass through an old terminal.

Two elementary consequences will be used repeatedly:

**Boundary-literal avoidance.** If a third contacted pole r has the same compatibility status with both endpoints p,q of a conflict (either both compatible or both incompatible), then the conflict path cannot visit its hidden coordinate. Indeed visiting the required literal l_r would imply l_p→l_r (compatible p/r, since l_p is feasible), and l_r→bar(l_q) (incompatible r/q). Visiting its opposite gives instead incompatible p/r and compatible q/r, by reverse-complementing the suffix. Thus every visited third literal has exactly one endpoint incompatible with it. This argument covers also the possibility that r's coordinate equals an endpoint's coordinate: visiting that coordinate would still impose the same exclusive pattern, so a third literal with equal statuses cannot be physically touched. A set of three individually feasible pairwise incompatible requirements cannot contain two complementary literals, since their third requirement would have no feasible state.

**Intersection restriction.** If two conflict paths p→q and r→s share a hidden coordinate, then their signed paths either agree or oppose at a common literal. Equal-sign concatenation makes both p/s and r/q incompatible; opposite-sign/reverse-complement concatenation makes both p/r and q/s incompatible. Thus if each of these alternative pairings contains at least one compatible pair, the two conflict routes must be physically vertex-disjoint. This also handles endpoint or matching-only paths. All uses below identify these feasible cross pairs from the literal graph F, rather than assuming disjoint paths of arbitrary shape.

When only pair-contact old words of a selected family are retained, suppress their two incident contact edges into topological edges between the actual contact poles. The resulting graph is planar and is embedded in the original drawing. Hidden-only conflict paths cannot cross an edge of this graph (the edge represents the original old contacts) or pass through an old subdivision. A conflict path avoiding all other contact poles must lie within a single face having its two poles on the boundary. If several contact poles may be visited, the subpath between consecutive visited poles likewise lies in a common face. This permits exact disk-separation arguments, including paths using arbitrarily many uncontacted intermediary hidden pairs.

## 3. Literal-graph classification and reduced contact families

For q=5, the only isomorphism class with more than five maximal independent sets is F=K3 disjoint union K2, with six sets. A family of six old words must use all six two-pole independent pairs, one from each component (no singleton because it extends to at least two maximal sets).

For q=6, there are exactly nine isomorphism classes with at least seven maximal independent sets. They are listed here by the integer mask of edges in lexicographic order of unordered pairs of labels 0,...,q−1 (bit index zero is {0,1}):

    Mask   Incompatibility type                    Maximal independent sets
     656   three disjoint edges                     8
    5872   K4 disjoint K2                            8
    5873   K4 disjoint K2 plus one cross edge        7
    5905   two disjoint K3                          9
    5907   two K3 plus one cross edge                8
    5911   two K3 plus two cross edges sharing end   7
    5919   two K3 plus three cross edges same end    7
    5941   two K3 plus two disjoint cross edges      7
    5948   exceptional compatibility theta          7

The final graph has compatibility graph (complement of F) with edges

    {0,1},{0,2},{1,3},{1,4},{2,5},{3,5},{4,5},

which is a theta between vertices 1 and 5 with two length-two paths via 3 and 4, and one length-three path via 0 and 2. Its maximal independent sets in F are exactly these seven compatible pairs.

We can reduce a hypothetical old family larger than q to a subfamily of exactly q+1 by deleting other old vertices. For q=6, the following contact-family possibilities exhaust the classes:

* In the three-disjoint-edges class, arbitrary old partial independent words are permitted.
* In the K4/K2 classes, a seven-word family always contains all six pair words of a K3,2 between three mutually incompatible poles P and two mutually incompatible poles Q, with every P/Q pair compatible. In the disjoint case there are eight possible maximal pairs. If a singleton P is used it consumes two maximal extensions, and the remaining six words must be the full 3-by-2 pairs on the other three P; a Q singleton consumes four extensions and is impossible. Otherwise at most one pair is absent, leaving three full P. With the one cross incompatibility, all seven maximal extensions must be used and the three P not incident to that extra incompatibility yield the same complete 3-by-2 pattern.
* In the two-K3 classes, a seven-word family either contains such a complete compatible K3,2 pair-word subfamily, or consists of exactly seven pair words giving K3,3 minus two nonincident edges between the two K3 groups. In the latter case the actual cross incompatibilities of F are a subset of those two disjoint missing pairs. To see this, maximal independent sets are the compatible pairs, except a vertex incompatible with the entire other triangle may form a singleton (the three-extra-cross-edge, common-end case). A singleton consuming more than the spare maximal extensions is impossible. A possible singleton consumes all pairs incident to it; removing that pole leaves a complete 3-by-2 subfamily in the feasible cases. If there are just seven pair words, missing pairs sharing a common endpoint leave a complete 3-by-2 subfamily; otherwise the two missing pairs are nonincident, with any semantic cross incompatibility among them. A selected eight- or nine-word family can of course be reduced to seven.
* In the exceptional theta class every one of the seven compatible pair words must occur; singletons extend to at least two maximal sets and would consume more extensions than available.

The companion replay verifies this classification without trusting its prose: it enumerates all 32,768 six-vertex graphs, checks maximal independent sets, verifies that all 850 graphs with more than six such sets are covered disjointly by the labeled orbits of the nine explicit masks, and enumerates every pairwise-union-incompatible seven-word family on the representatives. All 91 distinct families fall into the four stated geometric categories (20 matching, 47 complete lenses, 23 triangle theta, one exceptional theta), with none unclassified. The q=5 classification is likewise exact over all 1,024 graphs. The contradiction in each category below is analytical and independent of the hidden budget.

## 4. Three independent incompatibility pairs: a physical depth-one reduction

Suppose F is the disjoint union of three edges. For each incompatible pair, choose its actual hidden conflict path. It avoids every contacted pole of the other two pairs by boundary-literal avoidance (both endpoints compatible with that third pole). The three conflict paths are pairwise coordinate-disjoint since all cross pairs are compatible. Thus they form three disjoint topological matching edges between the six contact poles, after suppressing their interior vertices and keeping all original old contacts; this is a planar graph obtained from the actual drawing. Regard them as three matched variable pairs in a depth-one sign bank (full 3-cube). The old words fix at most one required sign of each pair and pairwise disagree on one paired coordinate because their unions are not independent in F. Hence they have pairwise-disjoint nonempty subcube traces. Seven such traces on eight corners force at least six singleton traces; a singleton full-cube word contacts all three variable pairs. Contracting the three new matching edges gives a literal K3,3 old-to-pair incidence subgraph, using any three such singleton old labels and the three pair hubs, impossible in a plane graph. This excludes the matching category without any assumption about original comparison depth or number of hidden auxiliary variables.

## 5. Complete K3,2 pair-word lens obstruction

Let P={p1,p2,p3} consist of three pairwise incompatible literal poles and Q={q1,q2} another incompatible pair. Suppose every cross P/Q pair is compatible and all six corresponding old pair words occur. Suppress these six old vertices; the actual planar subgraph is K3,2. In every embedding it consists of three lenses bounded by q1,q2 and two cyclically consecutive p vertices. Any pair of distinct p vertices share precisely their corresponding one lens (there are three p vertices).

For each pair of p vertices, its hidden conflict path avoids the third p (incompatible with both endpoints) and both q (compatible with both), by boundary-literal avoidance. It therefore lies in that pair's lens. The q1-q2 conflict path avoids all p as they are compatible with both endpoints, hence lies in one of the three lenses. In that lens its endpoints alternate with the corresponding p-p path. These two hidden routes cannot intersect physically by the intersection criterion, since all four cross pairs are compatible. They would have to intersect by Jordan separation in the lens. Contradiction.

The argument remains valid in a larger contacted-pole set: delete other old vertices and their contacts to retain precisely this physical K3,2. Conflict paths may use additional hidden poles, but the retained face separation and the five-pole compatibility conditions still apply. Thus every complete-lens family from Section 3 is impossible.

## 6. Triangle theta: K3,3 minus two disjoint edges

Label the two pairwise-incompatible triples P1,P2,P3 and Q1,Q2,Q3. The retained seven pair words are all cross pairs except (P1,Q1),(P2,Q2). Every actual cross incompatibility lies among these missing pairs. In particular P3 is compatible with all Q and Q3 is compatible with all P.

For any P-P conflict route involving P3, and any Q-Q conflict route, an intersection is impossible by the criterion (both possible pairings would give a cross incompatibility with P3, which is compatible with all Q). Similarly any Q-Q path involving Q3 is disjoint from every P-P path. This includes all combinations needed below; it does not assert P1-P2 and Q1-Q2 are disjoint if both missing semantic cross conflicts exist.

The six within-triple conflict routes avoid all other retained contact poles. For third poles of their own group this follows from equal incompatibility status. For cross-group poles, use the foregoing disjointness: a P-P path involving P3 is disjoint from every Q-Q path, so cannot visit any Q coordinate (each is an endpoint of a Q-Q path); a P1-P2 path is disjoint from the Q3-Q1 and Q3-Q2 paths, whose endpoints together cover all Q poles. Apply the symmetric statement for the Q group. These arguments handle even contact poles on opposite sides of one physical matching pair: sharing that coordinate would contradict route disjointness when applicable.

The suppressed contact graph is a theta from P3 to Q3 with one direct edge and two length-three paths via Q1,P2 and via Q2,P1. In any sphere embedding the three faces can be named

    F1 = (P3,Q1,P2,Q3),
    F2 = (P3,Q2,P1,Q3),
    Fh = (P3,Q1,P2,Q3,P1,Q2).

This follows from the three internally disjoint theta paths; each pair bounds its corresponding face. The P1-P2 and Q1-Q2 paths must lie in Fh, their unique common face. A P3-P2 path cannot lie in Fh: its endpoints would alternate with Q1-Q2 and they are disjoint, as P3 is compatible with all Q. Thus it must lie in F1. Likewise P3-P1 cannot use Fh and must use F2. The Q3-Q1 path cannot use F1 because it alternates with the disjoint P3-P2 path; it therefore must lie in Fh. But in Fh it alternates with P1-P2, and those paths are disjoint since Q3 is compatible with all P. Contradiction.

This proves the theta obstruction for zero, one or two actual cross incompatibilities among the two disjoint missing pairs, including the case where P1-P2 and Q1-Q2 might intersect. No stronger unjustified cross-path disjointness is assumed.

## 7. Exceptional theta: two paths of length two and one of length three

The compatible pairs are exactly the edges of a theta with endpoints P,Q, two length-two paths via R,S, and one length-three path via A,B (P--A--B--Q). The eight pairs not in this compatibility graph are the literal conflicts. In particular P,Q conflict, R,S conflict, and every A/B pole conflicts with R and S. P is compatible with A,R,S; Q with B,R,S; A,B are compatible.

The P-Q conflict path is disjoint from the R-S path (all cross pairs feasible). It is also disjoint from each A/B-to-R/S conflict path by the intersection restriction: if one endpoint is A or B, the other R or S, both possible intersection patterns include at least one feasible cross pair with P or Q (P,R; Q,R; P,S; Q,S are feasible, as are P,A and Q,B). Thus P-Q cannot visit any other contact pole's coordinate, since every other pole is an endpoint of one such disjoint path.

The R-S path avoids all other poles by boundary-literal avoidance: P,Q are compatible with both, A,B incompatible with both. It lies in the unique four-face between the two short theta paths. The P-Q route cannot be in that face, where it would alternate with the disjoint R-S path. It therefore lies in one of the two pentagonal faces of the theta (each includes the long path), say the one containing R. In that face it is a crosscut from P to Q, separating R from A,B along the two opposite boundary arcs.

Now take the A-R conflict path. By boundary-literal avoidance it cannot visit P (compatible with both endpoints) or S (incompatible with both). It cannot visit Q because it is disjoint from the P-Q path. Its only possible other contacted pole is B (compatible with A, incompatible with R). Consequently take the final subpath from one of A,B to R, avoiding all other contacted poles. This subpath lies in their unique shared face, precisely the chosen R pentagon. Its endpoints are separated by the P-Q crosscut, and the whole route is disjoint from that crosscut. This contradicts Jordan separation. If instead P-Q had chosen the S pentagon, the A-S path gives the symmetric contradiction. Thus the exceptional theta is impossible.

## 8. Replay, exactness, and remaining Hall conjecture

The exact finite replay enumerates 33,867 graphs on one through six vertices, verifying the maximum maximal-independent counts and the nine six-vertex orbit classes (850 labeled bad graphs) plus the unique five-vertex orbit (10 labeled). It enumerates every size-seven old-word family on the representatives in the six-literal case (91 families) and the sole size-six family in the five-literal case; the matching/lens/triangle-theta/exceptional-theta classification accounts for every one. Independently the replay audits all three lens alternations, all sixteen possible within-triple theta face assignments (zero survivors under the valid cross-path disjointness), and all four exceptional pentagon crosscut possibilities. Its exact controls use only these contact literal graphs. The actual hidden graph may be arbitrarily large and is not searched; its only role is supplying the necessary signed implication paths, with the geometric contradictions established analytically.

It follows that no subset of a true physical clique can have more old labels than directly contacted poles when that union has at most six poles. This includes arbitrary uncontacted comparison infrastructure and arbitrary sign bank. In particular, the small-support Hall obstructions cannot be evaded by adding hidden routing pairs that are not old contacts. We do not claim that testing just small supports suffices for global Hall, nor that all larger-contact Hall deficiencies are impossible. The latter would imply the general 2t clique conjecture and remains open.
