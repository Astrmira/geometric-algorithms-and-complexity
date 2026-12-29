# A general 3t−4 clique bound and a signed facial-run obstruction

## Statement and geometric setting

Use the free-placement planar polar network with t paid matched pole pairs, arbitrary hidden comparisons, and no old-to-old direct wires. Every matching consists of two physical poles with opposite values. Write W for the feasible full hidden sign bank (assign every pair one positive pole and one negative pole). An old terminal's positive trace in W consists of those assignments making every pole it contacts negative. In an exact old clique of size n, these traces are nonempty and pairwise disjoint. They are words on actual signs, not only on unsigned pair indices.

**General theorem.** For every t>=1,

    c(t) <= max{2t, 3t−4}.

This holds for arbitrary hidden comparison signs, not only the all-zero/all-one (pure poset) case. In a normalized realization defined below, suppress each remaining degree-two old terminal into an edge on its actual physical contact poles, remove the hidden comparisons, and retain all t physical matching edges and all degree>=3 old sites. The resulting graph is simple, planar and triangle-free. Moreover **no facial boundary walk contains three consecutive suppressed-old edge sides**. A quadrangular face has at most as many suppressed-old edge sides as matching edge sides. These last conditions refer to the actual physical sign-split embedding, not the relaxed unsigned graph.

If m denotes the number of suppressed degree-two old vertices, n'=n−m the remaining old vertices and d' their total contact degree, and if b auxiliary bridges join components of the reduced graph, put

    X = (1/2) sum_faces (boundary_length−4).

The sum counts all dart incidences, including bridge sides. Then

    n = 3t−4 − X − b − (d'−3n'),
    X >= max{0, (m−t)/3}.

The first equality is an exact Euler identity for the normalized drawing. In particular this strengthens the prior pure-poset 3t−2 upper result and the general 5t−6 neighborhood-antichain ceiling in the clique case. It does not prove c(t)=2t for arbitrary t.

## 1. Safe physical normalization for arbitrary signs

The sign bank W is a satisfiable binary forbidden-pair constraint bank, hence closed under coordinatewise majority. If three feasible sign vectors had a majority violating one forbidden pair, at least two vectors would violate its first allowed-literal condition and at least two its second, so one would violate both. This is impossible.

Remove any globally forced-sign coordinate (paid pair) and its incident wires. The bank on the remaining coordinates is obtained simply by keeping the internal comparison wires: after fixing all forced signs, any wire between a fixed and a free coordinate imposes no further restriction, since otherwise the free coordinate would be forced too. This holds for arbitrary comparison signs. Every old trace is nonempty, so its requirements on removed coordinates agree with the forced values; deleting those contacts preserves the trace under the natural bijection. The resulting actual graph is a plane subgraph. Remove duplicate wires and unneeded tautologies.

There are two further safe reductions, each deleting at least one paid pair and at most two old sites.

* If some old word has degree one, its trace is the entire fiber of its contacted sign. Every other trace lies in the opposite fiber. Delete that old site, fix the corresponding opposite sign, and delete all resulting forced-sign pairs. Retain the original comparison and contact wires only between surviving sites and poles.
* If two degree-two old words fix the same sign of one coordinate and opposite signs of another coordinate, then their traces partition the whole shared-sign fiber. Delete both old sites, fix the opposite shared sign, and delete all resulting forced-sign pairs as above.

No physical coordinate fusion is used. The conditional bank on the retained free pairs is exactly represented by the retained comparison wires, by the preceding fixed/free argument. Each surviving trace corresponds bijectively to its original trace intersecting the retained fiber, which equals its original trace. Thus every surviving old trace is nonempty and the traces stay disjoint. The exact projection equivalence via signed implication reachability shows that the surviving sites are an actual old clique (the proof of the needed implication criterion is recalled in Section 3). Planarity is preserved because every graph operation in these normalizations is a deletion.

The desired upper bound follows if it holds after these reductions. Indeed write f(t)=max(2t,3t−4) for t>=1. For integers t>u>=1, f(t)−f(u)>=2(t−u). Hence any putative n>f(t) counterexample remains a counterexample after a reduction to u>=1, since no more than two old sites are deleted. A reduction from t>=2 directly to u=0 would leave at least n−2>=3 old sites, impossible for the one-corner zero-coordinate bank. The base t=1 has at most two nonempty disjoint traces, so no counterexample ever reaches it. The process terminates, with t>=2 for any hypothetical counterexample, leaving no degree-one old sites, no globally forced signs and no adjacent double word block. A zero-contact word is impossible when n>1 because its trace equals all W.

## 2. Suppressing old degree-two paths yields a triangle-free graph

At this normalized stage, delete all hidden comparison wires. Suppress each degree-two old site into a single topological edge along its two original contact wires. Call these S-edges. Retain the physical matching edges (M-edges) and the original contacts of the remaining n' old sites (C-edges); their degrees are at least three. Call the resulting physical plane graph Q.

Q has V=2t+n' vertices and E=t+m+d' edges. It is simple: a suppressed edge cannot join opposite matched poles (that old word would be infeasible), and two suppressed edges cannot have the same two actual poles (identical words would have equal nonempty traces). There are no loops, matching duplicates or parallel C-edges.

Every triangle with a remaining old site would use two C-edges and a hidden edge between its contacted poles. That edge cannot be M because the old word would be infeasible. It cannot be S because its trace would be a nonempty subset of the word represented by S, violating pairwise disjointness. A hidden-only triangle has zero or one M-edge, since matches are disjoint. If it has no M-edge, its three S-edges require pairs of signs on three actual poles. Take one W witness for each of those three old words. Their coordinatewise majority satisfies all three contact-sign requirements, because each requirement occurs in two word pairs. It belongs to all three traces, contradicting disjointness. If the hidden triangle has one M-edge, its S-edges are exactly the forbidden adjacent double: they require the negative sign of one common pole and opposite signs of the other pair. That block was eliminated by Section 1. These are all triangle types; Q is triangle-free.

Q can have separate components after comparison deletion. Join components by auxiliary bridges **only between actual hidden poles of distinct components**, without adding vertices, within complementary regions of its plane drawing. Such choices always exist: each component has a matching edge or old-to-hidden contact edges, no component is a lone old vertex, and every component boundary incident to a joining face contains a hidden pole (there are no old-old edges). A bridge can be routed inside the shared complementary region between those boundary poles; repeating this joins components. This preserves simplicity, creates no cycle or triangle, and never changes the degree or rotation corner count of a surviving old vertex. The argument below about original support darts remains valid for any consecutive support darts in the augmented drawing, whose consecutive face sectors are also consecutive in the original drawing. Let b be the number of added bridges. The augmented graph has at least four vertices for t>=2, is connected, simple, and triangle-free. Every face has length at least four: a two-dart face would require both endpoints of its single edge to have degree one, making that edge the entire connected graph. In particular an ordinary bridge can contribute twice to a longer boundary but not a separate two-step face.

Euler gives E+b<=2V−4, i.e.

    t+m+d'+b <= 2(2t+n')−4.

Since d'>=3n', substituting n=m+n' proves n<=3t−4 in the normalized range. With the normalization this establishes the piecewise general bound above, including the smaller budgets.

## 3. A genuine hidden conflict path, not just a semantic pair prohibition

A hidden sign literal is the proposition that a particular physical pole is positive. Write bar(p) for the opposite pole. A comparison between a and b contributes signed arcs a→bar(b), b→bar(a); reversing a directed implication path and complementing every sign gives another signed implication path. If all hidden signs are individually feasible, two literals x,y cannot simultaneously hold in W precisely when x reaches bar(y).

For completeness, individual feasibility implies that the full directed closure of any sign is consistent. If neither x reaches bar(y) nor y reaches bar(x), their two closures have consistent union: a conflict x→z and y→bar(z) would give x→z→bar(y) by reversing and complementing the second path. This union is itself closed. A consistent closed literal set extends to a feasible full assignment: for an unassigned coordinate, either choice has an individually consistent closure; if adding a literal s conflicts with the old closed set at an opposite sign of a reached literal, reverse-complement closure already puts bar(s) into the old set, contradicting that its coordinate was unassigned. Add a sign and its closure repeatedly. Satisfaction of all signed implications is equivalent to satisfying every binary comparison. The forward implication is immediate; thus the criterion is exact. The same argument with two old contact words uses union of the required-literal closures and proves their incompatibility precisely when some required literal of one reaches the opposite of a required literal of the other. This is the no-old-self, exact-clique projection criterion used in Section 1.

In physical terms, if requiring poles p and r both negative is infeasible, there is an implication path bar(p)→r. Start at actual pole p, traverse its matching edge to bar(p), and replace each signed arc u→v by its actual comparison wire u--bar(v) followed by the matching edge bar(v)--v. This gives a hidden-only physical path from p to r, with the first and last edges matching. If p and r are already opposite poles of one pair, use the matching edge alone (the signed implication path has length zero). No repeated coordinate is needed: delete loops in the signed path; visiting both signs of a coordinate along it would contradict individual sign feasibility by implying one sign forces its complement. In particular every coordinate visited by the physical path is represented by one literal on the signed path (including endpoints), and the whole corresponding matching pair is traversed. All actual comparison arcs used here are present in the original plane drawing, even though they were deleted from Q.

## 4. No three consecutive suppressed old sides on a facial walk

Suppose a facial boundary in Q (or in its bridge-joined drawing) has three consecutive S-edge sides forming p--q--r--s. The four poles are distinct. Indeed each support-edge endpoint has its mandatory matching edge as a distinct neighbor, so the facial walk cannot immediately reverse a support edge at that endpoint; a return to the first vertex in three steps would be a triangle. Adjacent contact poles cannot be matched partners because the corresponding old word is feasible.

The three old traces require (p,q), (q,r), (r,s) respectively to be negative. They are nonempty and disjoint. It follows that p,r cannot both be negative in W, since a witness for that pair together with witnesses for (p,q) and (q,r) would have a majority satisfying all of p,q,r, intersecting the first two old traces. Likewise q,s cannot both be negative.

Use Section 3 to obtain physical hidden-only paths P from p to r and R from q to s, respectively. They have no shared hidden coordinate. To see this using the corresponding sign paths, P is bar(p)→r and R is bar(q)→s. If they share a signed literal, concatenate across it to obtain both bar(p)→s and bar(q)→r. The latter would forbid the feasible adjacent pair (q,r). If they share opposite signs of a coordinate, reverse-complement the second path before concatenating; the resulting bar(p)→q and bar(s)→r would forbid feasible adjacent pairs. The same argument includes endpoints/zero-length sign paths; it excludes any shared physical hidden pole, since each visited pair occurs through a literal on the respective implication path. Hence P and R are vertex-disjoint, and neither meets any of the other two endpoints.

The original drawing of the three-edge path gamma=p--q--r--s uses only the suppressed old arcs, which can be realized as their original two old contacts. The hidden-only routes P,R cannot cross or share the interiors of these arcs in the actual plane drawing. At each endpoint p,q,r,s, its assigned path leaves along the matching edge. At q and r the two consecutive S darts delimit a facial sector with no intervening Q edge, so the matching edge is outside that sector.

Take a sufficiently thin offset arc eta from p to s along the specified facial side of gamma, using the consecutive face sectors at q and r, and the sectors adjacent to the path at its endpoints. The union gamma and eta is a simple Jordan curve. This construction is possible also when the full face boundary revisits a vertex elsewhere: gamma itself is a simple path, and its consecutive darts specify a consistent local side in a regular neighborhood. The offset is taken narrow enough to avoid both selected hidden routes. Indeed their only intersections with gamma are at their respective endpoints, and their matching edges there are outside the narrow chosen sector (at p,s choose the arc immediately on the facial side of the first/last edge, before any other incident edge). There are finitely many embedded edges, so the remainder of their disjoint compact arcs can be avoided by a sufficiently thin neighborhood. Thus both hidden paths lie in the complementary side of the Jordan curve away from the thin strip, except for their endpoints. Added auxiliary bridges do not invalidate this local argument; they only refine original facial sectors.

On the sphere, the closure of that complementary side is a disk, with the four endpoints p,q,r,s in alternating order for the two pairs p--r and q--s. Two disjoint arcs in this disk cannot join alternating boundary pairs, by the Jordan curve separation theorem. That contradicts the coordinate-disjoint physical routes proved above. Consequently no such facial sequence of three S sides exists.

This geometric argument is stronger than a bare no-all-support-square claim. It allows arbitrary additional hidden comparisons outside the face and exploits their forced signed routes without assuming those comparison supports are local or direct.

## 5. The four-face classification and refined Euler deficit

A length-four face in the connected simple triangle-free augmented graph at t>=2 is a genuine four-cycle. If it repeated a vertex its boundary would have two edges traversed twice, and immediate reversals at the endpoints and transitions both ways at the central vertex would imply that the whole component is just that two-edge path (three vertices). This is impossible since V>=4. An auxiliary bridge does not lie on a simple cycle.

A quadrangle containing two remaining old vertices alternates old and hidden sites and uses four C-edges. A quadrangle containing exactly one remaining old vertex consists of its two C-edges and a two-edge hidden path. That path cannot use two S-edges: the feasibility of the old terminal provides a witness for the two endpoint contact signs, and the two S-edge words provide witnesses for the two consecutive pairs. Majority would combine them into a simultaneous witness to both S-edge words, contradiction. Two matching edges cannot meet at its intermediate vertex. Hence in this case it has one S and one M. A quadrangle with no remaining old vertices can have at most two M-edges. Zero M-edges contradicts the no-three-consecutive-S property. Exactly one M-edge leaves three consecutive S-edges; independently, in a cyclic arrangement p--bar(p)--q--r--p with p--bar(p) matched, every witness for its middle S word (q,r) must satisfy one of the other two S words, according to the sign of p, contradiction. Therefore two M and two S occur, alternating. These three types exhaust four-faces and give S_F<=M_F for every length-four face.

For every facial length ell>=5, the cyclic no-three-consecutive-S rule gives 3 S_F<=2 ell, hence S_F−M_F<=floor(2 ell/3)<=3(ell−4). Summing over all faces counts each S and M side twice, including bridge incidences, and yields

    2m−2t <= 3 sum_faces(ell−4) = 6X,

with X=(1/2) sum(ell−4)>=0. This proves X>=max(0,(m−t)/3). Finally the exact Euler identity is E+b=2V−4−X, and substituting V,E gives

    n=3t−4 − X − b − (d'−3n').

There is also an independent contact-only bound. Before suppressing the degree-two old sites, contract each matching edge to its unsigned pair vertex and delete hidden comparisons. The contact graph is simple planar bipartite (an old terminal cannot contact both poles of one pair), with t+n vertices and 2m+d' edges. The standard bipartite Euler bound holds for disconnected graphs too by adding bridges between components, flipping each component's bipartition when required. Thus

    2m+d' <= 2(t+n)−4,
    n <= 2t−4 + m − (d'−3n').

Combining the two bounds (and dropping the optional bridge credit) gives the refined normalized inequality

    n <= 3t−4 − (d'−3n') − max{ t−m, 0, (m−t)/3 }.

The theorem therefore charges slack if the degree-two old count differs in either direction from the paid budget. A possible equality in the general 3t−4 upper line would require connected Q, every remaining old degree exactly three, a quadrangular embedding, and **m=t**. At equality the contracted unsigned contact incidence is itself a bipartite quadrangulation (with no added bridges). This is a new structural target, not a proof it is impossible.

## 6. Independent controls

The companion standalone JavaScript enumerates all 4,169 nonempty majority-closed banks of four coordinates, 3,129 with every literal unforced. It tests 57,024 feasible support triangles, 1,601,568 feasible three-support paths (127,200 with three pairwise disjoint traces), 254,400 forced diagonal incompatibilities and 350,784 same/opposite-literal intersection possibilities. It also checks 89,328 adjacent-double fiber partitions and 349,056 constituent assignments, 311,616 one-matching-edge quadrangle candidates and 1,092,864 two-S-edge paths with feasible endpoint requirements (the high-old quadrangle obstruction). All logic checks are exact bit masks independent of geometry.

Explicit sphere rotations exercise actual physical signed examples: four support words on a square with two diagonal conflict routes, one inside and one outside; its original graph has four 5-faces, but deleting the comparisons still leaves both reduced boundary walks of length eight because interior/exterior matching spurs remain. The three permissible quadrangle types (two high old, one high old + one S + one M, and opposite-double two S + two M) are each realized by literal drawings. The replay verifies dart multiplicities, rotations, Euler characteristic, face-type counts, complete feasible sign banks, nonempty/disjoint old traces and signed reachability for all four controls. No numerical planarity approximation is used.

**Scope and novelty.** This is a uniform ordinary geometric result for the free-placement B5 model, no direct old-old wires; it neither claims the conjectural 2t for all budgets nor infers actual sign-split planarity from unsigned contractions. On the checked main head 80dc46c57f45624e42d1a6f0185a42f80b76d8f61edd7e2cd0a96cb76f49648e, the B5 chapter 19-free-pairs.tex and frontiers/results still contain R19FP twin-type FPT and generic hidden-budget bounds, not this triangle-free signed clique theorem or facial-run lemma.
