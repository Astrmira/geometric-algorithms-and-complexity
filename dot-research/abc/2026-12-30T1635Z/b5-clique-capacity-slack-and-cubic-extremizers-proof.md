# Exact clique-capacity slack identity and cubic marked skeleton of extremizers

Assume the analytic local Jordan lemma and unjoined-star capacity of b5-direct-all-t-corner-count-candidate-proof and b5-direct-all-t-unjoined-star-capacity-proof. This is a direct further consequence for an individually contact-irredundant normalized actual plane signed old clique with every old degree at least two, regardless of connectivity. It does not independently assume that the global lower construction is unique.

## 1. Slack identity

Use the unjoined actual matching/contact skeleton G_0, keep every old vertex, and count its facial-turn occurrences via the oriented rotation walks of each component. An old corner is unmarked if both neighboring hidden turns are ordinary and marked otherwise. An unmarked corner of a degree-two old is forbidden, and a degree-d old has at most d−2 unmarked corners. Put

    Delta = sum_over_olds [degree(O)−2−(# unmarked corners at O)] >=0.

Let K count marked old corner occurrences, each once. Since the d rotation corners partition into marked and unmarked at every old,

    K=2n+Delta.

Let L count actual hidden poles having no old-contact edge in G_0; since every hidden pole has exactly one retained matching edge, these are exactly the degree-one hidden vertices of G_0. Let B count marked old corners for which **both** ends are immediately adjacent to matching darts along their oriented occurrence walk. Let A count all incidences of old corners with matching-dart ends, so a doubly marked corner is counted twice. Then

    A=K+B.

Every actual matching edge has two directed darts, each with two ends, for 4t possible incidences. At a hidden pole having at least one contact, its retained matching dart has an old-contact dart each side in the cyclic physical order, giving exactly two used end incidences (possibly using the same actual old contact edge on opposite faces). At a hidden pole having no old contacts, the actual M dart immediately reverses at that degree-one pole, so both possible end incidences are unused. There are no other unused M incidences: there is no third edge type in G_0. Thus

    A=4t−2L.

Combining gives the exact nonnegative identity

    2(2t−n)=2L+B+Delta.

For a near-extremal stock n>=2t−g it follows that L<=g, B<=2g, Delta<=2g jointly, with their exact weighted relation as displayed. This is a quantitative structure theorem, independent of face connectedness or total face excess.

## 2. Tight equality structure

When n=2t, necessarily L=B=Delta=0. Every hidden pole has at least one actual old contact; every actual old has exactly two distinct marked corner occurrences, each incident to exactly one matching-dart end; every old of degree d>=3 has all its remaining d−2 corners doubly ordinary and eligible. There is no matching-to-matching consecutive dart in any occurrence walk, since it would have an unused M end. There is also no single-old run between two consecutive M sides, since that old corner would touch M at both ends. Therefore in each occurrence walk with matching darts every W-run between successive M sides has at least two old paths, and all its internal old corner occurrences are unsuppressed eligible old corners (not degree-two S).

These properties hold for any normalized tight realization at t>=2. If an original extremizer has redundant direct contacts, prune them preserving traces; in the already proved universal c(t)=2t regime a remaining singleton old at t>=2 would permit the safe removal of its paid coordinate and itself, contradicting n=2t with the smaller-budget bound, and an empty word cannot coexist with another old. Likewise a globally fixed pair can be removed with no old loss, contradicting tightness. Thus original tight stocks at t>=2 admit this normalization by deleting only redundant physical contacts.

## 3. A cubic plane marked-incidence skeleton

At tight equality, each actual hidden pole contributes exactly two used matching-adjacent rotation slots, one on each side of its matching dart. Every actual old contributes its exactly two marked corner incidences and hence pairs two such slots. Regard the hidden poles as 2t vertices and each actual old as an edge pairing the two slots that it receives. Every hidden pole has degree two in this marked-incidence multigraph (loops count twice), and the original hidden matching is a perfect matching on the same vertices. Their union is therefore a cubic multigraph on 2t vertices with t distinguished matching edges and 2t old-labelled edges forming a 2-factor.

This marked-incidence multigraph is plane. For each old whose two marked incidences use different hidden poles, retain its two actual direct contact edges to those poles; delete all other direct contacts from this auxiliary drawing and suppress that old of degree two. The retained edges are a subgraph of the original physical matching/contact skeleton and therefore planar. If an old's two marked incidences use the same actual hidden pole h, those are the two sides of the same actual contact dart at h in its fixed rotation. They can both be adjacent to the matching dart only when h has exactly one actual old contact (degree two in the original skeleton); hence no other old-edge incidence remains at h. Draw a little loop through the old along opposite sides of a very thin collar of its sole retained contact edge, meeting h in the two indicated slots of its rotation and avoiding the actual matching edge. Such hairpin loops for distinct old edges have disjoint thin collars and do not cross the remaining graph. No old can receive more than the two counted slots, and every hidden slot is accounted for. Thus the cubic 2-factor skeleton exists with its natural embedding.

At every hidden pole with two distinct selected mark contacts, any additional original unmarked contact darts lie in the one rotation sector between the two selected contacts opposite the retained matching dart: the two selected contact darts were precisely the immediate neighbors of the matching dart in the original rotation. At a pole whose two slots use a loop, no other original direct contact exists. This supplies a geometrical constraint on the extra old-contact wires not represented in the cubic skeleton.

The skeleton retains exactly the two marked incidences per old, not necessarily its entire direct requirement word. Extra original old contacts can be essential and must not be silently deleted from the feasible polar stock. The cubic graph is an auxiliary physical topology of extremizers, not a new equivalent signed network. It suggests systematic equality classification via the marked plane 2-factor and its supplementary spokes; no uniqueness claim or full classification follows from it alone.

## 4. Actual physical positive controls

The explicit signed plane stocks of b5-direct-all-t-explicit-nonsimple-physical-controls are independently replayed with every actual matching-dart incidence separately identified and checked for duplication. The script b5-clique-slack-explicit-physical-controls-replay.js gives the following exact values (all reproduced from the actual rotations and feasible sign banks):

| Stock | t | n | L | B | Delta | 2(2t−n) |
|---|---:|---:|---:|---:|---:|---:|
| all-C hexagon | 6 | 3 | 6 | 6 | 0 | 18 |
| hexagon + one inner paid branch | 7 | 3 | 7 | 6 | 2 | 22 |
| hexagon + two inner paid branches | 8 | 3 | 8 | 6 | 4 | 26 |
| actual one-M/S heptagon | 5 | 3 | 4 | 5 | 1 | 14 |
| heptagon + one inner paid branch | 6 | 3 | 5 | 6 | 2 | 18 |

Every case verifies K=2n+Delta, A=K+B=4t−2L, and the exact identity, including the nonsimple appended branches.

The explicit tight lower-stock family is independently replayed by b5-tight-lower-cubic-rotation-controls-replay.js. For t=2,...,32 the actual two marked incidences of each old produce a degree-two graph over all 2t actual hidden poles. Its components always consist of one four-cycle and t−2 two-cycles (parallel old-labelled edges), with zero loops, and together with the original matching it is cubic. This tests the precise marked-slot construction, not merely incidence totals. The lower-family component pattern is specific to this constructive family, not a classification of all tight realizations.

## 5. Conditional-fibre expansion corollary (once the universal capacity is accepted)

Let n=2t−g for a normalized or original stock, t>=2. Fix any simultaneously feasible set U of k<t distinct paid-coordinate negative requirements. Condition on U, remove its k fixed paid pairs and any additional forced pairs, erase automatically satisfied direct contacts and comparators, and retain exactly old words having nonempty trace in the conditional bank. This is an actual plane signed stock on at most t−k paid pairs. If at least one paid coordinate remains, its clique count is at most 2(t−k) by the universal theorem; if none remain, at most one word remains, also at most 2(t−k) since k<t. Thus at least 2k−g old labels are excluded.

For each selected negative literal l let X_l be the old labels whose complete word is incompatible with l-negative in the original full bank. The actual excluded-label set after conditioning on U is exactly the union of X_l over l in U: if a given old word is compatible with every selected literal, all its direct requirements together with U are pairwise jointly feasible (within the word and U by their own feasibility), so pair consistency supplies a simultaneous full witness. Therefore

    |union_{l in U} X_l| >= 2|U|−g    for every feasible coordinate-distinct U with |U|<t.

At tight equality g=0 this is a two-fold Hall condition. From any complete feasible hidden assignment omit one of its t coordinates; clone each of the remaining t−1 selected negatives twice and connect each clone to its excluded old labels X_l. For any subset of clones, its neighborhood is the union for its underlying literal set U, hence has size at least 2|U|, at least the clone subset's own size. Hall's finite matching theorem supplies an injective assignment of the 2(t−1) clones to distinct excluded old labels. This does not imply that a feasible complete state hits an old word, that the old stock is unique, or that such matching alone certifies planarity; it is a necessary combinatorial extremizer structure.
