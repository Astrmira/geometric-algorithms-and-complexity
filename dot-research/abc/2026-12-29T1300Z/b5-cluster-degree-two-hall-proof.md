# A global nonenumerative Hall theorem for degree-two words with clustered literal incompatibilities

## Statement

In the actual free-placement signed planar B5 network (arbitrary hidden comparison wires, arbitrary paid budget, no direct old-old wires), take a subset X of vertices of an exact old clique with at least two old sites. Let q count the distinct actual physical poles directly contacted by X, and F the incompatibility graph on the q negative contact requirements: p--q in F means those two poles cannot both be negative in the feasible hidden sign bank.

Assume:

1. F is a disjoint union of complete graphs (including singleton components). In other words incompatibility of the individually feasible required literals partitions them into mutually exclusive groups, and requirements from different groups are compatible.
2. Every old word of X contacts at most two actual physical poles.

Then

    |X| <= q.

Since both hypotheses pass to any subfamily (induced subgraphs of a cluster graph are cluster graphs), this gives a genuine Hall condition in this subclass without a size limit on q. Thus every old terminal can be matched injectively to one of its actual contacted poles (for a nontrivial clique; a single old of a nontrivial clique has a nonempty contact word), implying the 2t upper bound for this whole subclass. The singleton trivial clique at zero budget remains separate.

This extends the earlier small-contact Hall theorem by a structural nonenumerative argument for arbitrary numbers and sizes of mutually exclusive groups. It does not assume the groups coincide with actual paid pairs; exclusivity may be implemented by arbitrary uncontacted comparator-routing infrastructure.

## 1. Reduction to two-group contact graphs

Each old trace is nonempty, and every two old traces in X are disjoint. The feasible hidden bank is majority-closed; for any three or more pairwise compatible individually feasible literal requirements, choose witnesses satisfying all but one of three different requirements (by induction) and take their majority. Hence finite pairwise-compatible requirement sets are jointly feasible. A contact word is therefore independent in F, and two old words can be disjoint only if their union contains an incompatible pair.

No old word is empty in a clique with at least two vertices, because its trace would equal the whole bank. If an old has just one contact p, no other old word can contain that pole: the other's trace would be a nonempty subset of this singleton-contact trace. Delete all these one-contact old words and their uniquely counted contact poles in the combinatorial analysis only (hidden physical graph is retained for conflict paths). They contribute equally to old count and contact-pole count. The remaining words have exactly two contacts from two distinct exclusivity groups, since contacts from the same group would make the word infeasible.

Moreover a given contacted literal p cannot participate in a pair word with a pole in group B and another pair word with a pole in a different group C. If it did, the two words' union consists of three poles in three different groups; all pairs are compatible, so by majority pair consistency the two traces intersect. Contradiction. Thus each literal pole chooses a single partner group for all its pair words. Suppress each remaining degree-two old vertex to a topological edge between its two actual contact poles. This is a simple graph: identical pair words would have identical nonempty traces, so there are no parallel edges, and loops do not occur. Every connected component then uses precisely two exclusivity groups: traversing any edge switches between one group's poles and their single partner group, and there is no way at a pole to switch to a different partner. The suppressed plane graph can therefore be treated separately for each such two-group component, or for the group pair as a whole. It suffices to prove that each two-group subgraph has at most as many edges as vertices.

## 2. Hidden conflict paths respect the grouping

The exact signed criterion from b5-hall-six / b5-general-faces says that for any incompatible negative contact requirements at p,q there is a hidden-only physical conflict path from p to q, obtained from an implication path bar(p)→q by the alternating matching/comparison expansion. Such a path cannot visit a third contacted pole's hidden coordinate unless that third literal is compatible with precisely one of the two endpoints and incompatible with the other: visiting its required literal implies compatibility with the source and incompatibility with the target, and visiting its opposite gives the reversed conditions.

For p,q in the same exclusivity group, every other contacted pole in that group is incompatible with both, and every contacted pole in a different group is compatible with both. Hence **the p--q conflict path avoids every other contacted pole's coordinate**. This includes possible opposite pole coincidences with another member: two complementary requirements cannot be accompanied by a third individually feasible requirement incompatible with both. If p,q are actual mates, the path is their matching edge alone.

Also every within-A conflict path is vertex-disjoint from every within-B conflict path, for distinct groups A and B, because all cross-group required pairs are compatible: same-sign concatenation of a common coordinate's implication paths, or opposite-sign reverse-complement concatenation, would give a forbidden cross-group incompatibility. This is independent of comparison depth.

Consequently in any retained plane subgraph composed of old pair edges between A/B literal poles, the hidden route for an A group pair or B group pair lies inside a common face of its two endpoint poles and avoids all other poles. Such paths cannot cross the contact-edge arcs (those are the original old-to-pole contacts, only topologically suppressed). The A routes and B routes are disjoint. This lets us use actual Jordan separation even when arbitrarily many auxiliary hidden pairs implement the conflicted literals.

## 3. No theta subgraph between two groups

Let G be any retained simple bipartite suppressed contact graph between two incompatible groups A and B. We show it contains no theta (three internally vertex-disjoint paths with the same two endpoints). Suppose such a theta subgraph is kept, deleting other old pair edges. In any plane embedding its three paths divide the sphere into three faces, one bounded by each pair of the paths. All internal vertices on one path are cofacial with internal vertices of a different path only in their common face. We use the literal-conflict paths of Section 2.

### Endpoints in the same group (all three path lengths even)

Suppose both endpoints a1,a2 are of group A. Every path has even length at least two; choose any internal B pole on each of the three paths. The conflict path a1--a2 must lie in one of the three faces because it avoids every other contacted pole. That face is bounded by two theta paths; the chosen B poles on those two paths are incompatible and their conflict path must lie in their unique common face. Its endpoints alternate with a1,a2 on this face boundary. Since A and B conflict paths are disjoint, this contradicts disk Jordan separation. This is the K3,2 lens obstruction at arbitrary even path lengths.

### Endpoints in opposite groups, all three path lengths at least three

Let endpoints a in A and b in B. Paths have odd lengths at least three. On each path P_i from a toward b, choose its first internal B pole b_i and next internal A pole a_i (both exist). The A conflict path a--a_i must choose one of the two faces incident to P_i, namely the face shared with some P_j. The B conflict path b_i--b_j is forced into that same face (its unique common face). Since the boundary order on P_i begins a,b_i,a_i and b_j is on the other path, their endpoint pairs alternate in that face. Disjointness is impossible.

### Endpoints opposite, one path is the direct edge

There can be at most one length-one path because the contact graph is simple. If one is direct, call the other two P_1,P_2, with the same choices b_i,a_i. The two long paths bound an outer theta face. Each A path a--a_i cannot be in that face because it alternates with the forced B path b_1--b_2 and is disjoint from it. Thus it must lie in the face between P_i and the direct edge. In that face, the B route b--b_i would alternate with a--a_i, so b--b_i instead must use the outer face. But there it alternates with the A path a_1--a_2 (forced to the outer face by unique cofaciality), again impossible. All theta types are eliminated.

Every statement above concerns the theta subgraph of the original actual drawing, not an assumed drawing of independent incompatibility edges. Path avoidance from Section 2 is exactly what forces the named face memberships. Thus G is theta-free.

## 4. No two cycles between the same groups

A simple theta-free graph has the cactus property: two distinct simple cycles cannot share two or more vertices. To justify the standard elementary fact, if a second cycle shares two vertices with the first but has an edge outside it, choose a subpath of the second cycle between consecutive distinct vertices on the first with interior outside that cycle; it and the two arcs of the first cycle form a theta. The only other possibility is that the cycles have identical edge sets, not distinct. Hence distinct cycles in G intersect in at most one vertex.

In fact G cannot have two distinct cycles at all, even in separate connected components. Take a simple cycle C in G. It has even length at least four and alternates A/B colors. Choose four alternating boundary poles a1,b1,a2,b2 along C. By Section 2 the A conflict route a1--a2 and the B conflict route b1--b2 avoid all other boundary poles, so each lies wholly on one side of the simple cycle, except endpoints. They are disjoint. Therefore they lie on opposite sides of C (on the same side they would connect alternating boundary points of a disk).

Let D_A be the open side of C containing the A conflict route. There is **no B contact pole strictly in D_A**. Indeed if b is such a pole, its required sign is incompatible with both b1 and b2. The A route a1--a2 is a proper arc across the disk closure of D_A; it separates the two B boundary endpoints b1,b2. The pole b lies on neither this route (boundary-literal avoidance) nor C, hence in one of its two separated regions. Its hidden conflict path to the B endpoint in the other region cannot cross C or pass any other boundary contact pole (by avoidance), so must stay in that disk; it also cannot meet the A route by cross-group path disjointness. This is impossible. Similarly the other open side D_B, containing the B route, has no A contact pole strictly inside.

If there were a second distinct cycle C', it shares at most one vertex with C by theta-freeness. All remaining vertices and edges of C' form a connected path or cycle lying on one side of C, except for the optional one shared endpoint (there is no crossing). Since a bipartite simple cycle has at least two poles of each color, removing at most one shared vertex leaves at least one A and one B pole strictly on that same side. This contradicts the preceding no-B/no-A property. Thus there is at most one cycle in G in total.

It follows in particular that every connected component has at most one cycle, so its edge count is at most its vertex count (a tree has one fewer edge, a unicyclic component has equal numbers). Summing gives the requisite m<=q among the remaining pair words and their contacted poles. Adding back the one-contact words with their unique poles proves |X|<=q.

## 5. Exact controls and sharpness

The companion replay checks the alternating endpoint patterns for 216 even theta length triples (648 face alternations), 125 all-long odd theta triples (750 alternations), and 25 odd theta cases with one direct path (150 necessary alternate paths). It also verifies 2,300 alternating pole choices across 23 even cycle sizes. These finite topological-bookkeeping tests are not a bounded-length assumption in the proof; all path-length families were handled analytically above.

There is a genuine equality example on six contact poles (three colors in each of two exclusivity groups), with six old pair words on a cycle alternating the groups. Give each of the six contact poles its own paid mate. Connect the three A mates with a triangle of hidden comparison wires, all inside the drawn hexagonal old-contact cycle; connect the three B mates analogously outside. Each mate is positive exactly when its boundary contact pole is negative, so these comparison triangles enforce at most one required negative pole per group; no cross-group constraint. The two groups of three each have four choices (three one-selected or none), a sixteen-state hidden bank. Every old edge requires one A and one B negative and has a distinct singleton trace. All six traces are pairwise disjoint and feasible, so they give an exact old K6. This is an actual plane graph with q=6, paid budget six (not claimed minimal). The replay constructs both triangle interiors/exteriors, unsuppresses the six old edges, verifies 48 darts, 18 vertex rotations and sphere Euler, and exhaustively checks all 16 states and 36 ordered disjointness relations. At q=4, the simpler K2,2 cycle with each exclusivity pair physically matched also gives equality.

**Scope.** This global local-structure Hall theorem applies to cluster incompatibility graphs and degree-at-most-two old words; it does not bound families whose literal-incompatibility graph has non-cluster components or whose old words require three or more contacts. These latter cases remain necessary for the full Hall/2t conjecture. In the pure poset subclass a cluster incompatibility graph is a disjoint matching plus isolated literals, so this theorem covers that specific restricted case, not all pure posets.
