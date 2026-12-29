# Sharp width of the actual old-neighborhood order in a planar paired-pole realization

In the free-location R19FP model, **forbid direct old-to-old comparison wires**. Let w(H) be the maximum size of a set of old terminals having pairwise incomparable open neighborhoods in the projected simple demand graph H, inclusions including equality. Let W(t) be its largest possible value over planar realizations with t paid pairs and at least one old terminal.

**Theorem.** W(0)=1, W(1)=2 and W(t)=5t-6 for every t>=2. In particular this is a lower bound on the price of a given projection, and is sharp even for networks with no comparisons between distinct hidden pairs. This is a bound on the *actual projected neighborhood width*, not just on contact signatures and not just on the number of types at input.

## Upper bound

Fix an antichain X of old terminals. Its first-contact sets P(v) of actual physical hidden poles are an inclusion antichain: P(v) contained in P(w) would give N(v) contained in N(w) by signed reachability. Old-to-old direct wires are excluded here. If X has more than one vertex, every contact set is nonempty. A contact set cannot use both poles of a matched pair, for that would force a self-inequality at the old terminal. At t=1 this gives width at most two, attained by projecting a single old edge; t=0 is immediate. Assume t>=2.

Let a be the number of singleton contact sets. None of their a different contacted poles is used by another member of X. Remove these a terminals and poles, retaining q=2t-a poles. The r degree-two old terminals of X have distinct two-element sets. Suppress each to an edge on these two actual poles. Keep each of the h remaining old terminals with its at least three incident poles. Keep the m surviving matching edges with both ends in the q poles, where m>=t-a, but remove all other hidden comparisons. The resulting graph G is simple: the r edges have no duplicate, none is a matching edge, and the h old vertices have ordinary bipartite incidences. It is planar by deletion and suppression in the actual drawing.

No triangle in G contains one of these h old vertices: its two pole neighbors on that triangle could not be a matched pair, and a suppressed two-contact set within its neighborhood would contradict the antichain. Thus every triangular face uses three of the r+m edges. When q>=3, draw the components joined by bridges if necessary; adding bridges makes no triangle and supplies a connected plane graph with at least three vertices. There are at most 2(r+m)/3 triangular faces, counting sides. Euler's formula and other facial lengths at least four yield

    r + m + 3h <= |E| <= 2(q+h)-4+(r+m)/3.

Hence r+m+3h/2 <= 3q-6 and

    |X| = a+r+h <= 5t-6-a-h/2 <= 5t-6.

For q<=2 there is at most one remaining contact set of size >=2, and such a set is possible only if q=2. Then |X|<=2t<=5t-6. This covers small or disconnected drawings as well.

## Sharpness

For t>=3 take a bipyramid over the cycle on 2t-2 vertices. Its simple spherical triangulation has 2t vertices and 6t-6 edges; every vertex has degree at least four. Use the triangulation vertices as hidden physical poles. Match the two apex vertices to consecutive base vertices 0 and 1 respectively; pair the remaining base vertices consecutively. Keep these t edges as the matching. In the middle of each nonmatching edge e={p,q} place a new old terminal contacting p and q instead of that edge. This is a physical planar realization, with no wire between old terminals, no wire between hidden sites except the mandatory matches, and exactly 5t-6 old terminals.

Write bar p for the matched opposite pole. Two old edge labels e,f are adjacent in the projection iff f contains bar p for some p in e. This follows immediately by following the one hidden-literal transition. There is no self-reach because no old label came from a matching edge. For distinct e and f the two-element pole sets bar(e) and bar(f) are distinct. Choose x in bar(e) but not bar(f). At least three distinct nonmatching edges are incident with x; their distinct other endpoints cannot all lie in the two-element set bar(f). An edge avoiding bar(f) is therefore adjacent to e but not f. Switching e and f gives the reverse witness, so all old neighborhoods are incomparable as claimed.

For t=2 take the four vertices of a spherical K4, choose a perfect matching and subdivide the four other edges once with old sites as above. The four resulting two-bit contact words are all four binary assignments, the projection is K4, and the width is four. This endpoint is handled separately since the above minimum-degree-four argument does not apply to a tetrahedron.

## Controls

Standalone independent JS reconstructs the explicit spherical face lists, checks every directed edge side and each vertex link, builds actual signed reachability by BFS, compares all ordered old projection entries with the one-transition criterion, and checks both noncontainments for all pairs. Paid budgets 2 through 32: 31 spherical banks, 10,850 directed side checks, 255,471 signed projection comparisons, 253,022 ordered strict noncontainments. This is not a bound for the convention with direct old wires. Relative to the general R19FP first-contact count (1+16t), the antichain hypothesis changes the invariant and permits an exact leading coefficient and additive constant. No literature priority asserted.