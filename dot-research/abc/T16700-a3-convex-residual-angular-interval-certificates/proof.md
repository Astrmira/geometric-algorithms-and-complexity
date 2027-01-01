# A3 — convex-position forced residual interval structure and sharp restricted support certificates

This packet addresses ordinary strict Euclidean site navigation on a strictly convex finite planar stock P whose distinct unordered pair distances are all different (in particular each nearest neighbor is unique). Edges may cross. A full actual undirected navigating graph G has, at every source s and distinct target t, some neighbor a of s with ||a−t||<||s−t||. A directed source row has the same local predicate. Let F be the union of all undirected nearest-neighbor edges; these are forced in every strict navigator by the row whose target is the source's unique nearest neighbor. No price-specific complexity claim is made, and the new geometric statements are not an approximation guarantee for Euclidean total length.

## 1. Residual structure and its exact local cardinality

Fix source s and translate it to zero. Order all other vertices in their cyclic hull order starting immediately after s and ending immediately before s. Their rays about s lie in an angular interval of width strictly less than π and are strictly ordered by that hull order. For convex position, the short segment from s to any target is inside its hull; the sequence along the opposite boundary is strictly angularly monotone (otherwise a ray would have two different extreme points in the same outward direction). Equivalently every oriented triple with first vertex s has the same strict cyclic orientation.

For every candidate neighbor a, its covered targets are those satisfying

    2a·t > ||a||².

They are precisely the hull vertices lying in the corresponding open halfplane. Because s is strictly outside that halfplane, the covered vertex set is an ordinary contiguous interval in the **linear** target order after removing s. It contains a itself. This standard convex interval fact follows also from the perpendicular bisector cutting the convex polygon in one line segment, so at most two boundary transitions occur on the full cycle, and the vertex s is in the complementary arc.

Call a target residual if it is not covered by any forced incident neighbor of s. Every residual direction differs by strictly more than π/3 from **every** forced incident direction. For the outgoing nearest neighbor v, uniqueness gives ||t||>||v||, while residual status gives 2v·t≤||v||², yielding cos(angle)<1/2. For an incoming nearest neighbor w (s is its unique nearest neighbor), t≠w and

    ||w−t||²>||w||²,        ||w−t||²≥||t||².

Hence 2w·t<||t||² and 2w·t≤||w||². Divide by ||w||||t||: the smaller of the two resulting bounds is ≤1, with strictness also when the radii tie. Thus cos(angle)<1/2 again. This covers every type of mandatory edge and does not assume the mandatory forest navigates.

Each connected covered run of the linear target sequence (using F) contains an actual forced neighbor direction, because it is the union of intervals each containing its own forced neighbor. Consider any alternating sequence of residual vertices and covered runs, choosing a forced neighbor from each covered run. Consecutive choices are angularly ordered and each residual-to-neighbor angular gap exceeds π/3. Four alternating choices would consume angle >π, impossible. It follows that:

- There are at most two nonempty residual runs.
- If there are two, they are exactly the two **end** runs of the linear target sequence: any preceding or following covered run would give four alternating choices.
- Thus the residual rows form one contiguous cyclic interval if wrapping across the deleted source label is allowed.
- One internal residual run has angular width <π/3, by subtracting the two flanking mandatory angular gaps from the full <π cone. For two end runs the sum of their widths is <π/3 by the same calculation with a mandatory direction in their intervening covered component. A single end run may be wider, but has width <2π/3 since it has at least one flanking mandatory direction.

A set of target directions all lying in an arc of width at most π/3 can be covered by its nearest-to-s target chosen as a neighbor: if a is that target, each t in the arc satisfies ||t||≥||a|| and a·t≥||a||||t||/2. With all unordered distances distinct this is strict for a≠t even at a possible angle equality, and a covers itself. In the above residual arcs the widths are strict or may be split into strict subarcs, so no equality is needed. If the residual is a single end run of width between π/3 and 2π/3, split it into two angular subruns of width ≤π/3. If there are two runs or one internal run, each individual run is already within that threshold. Consequently **every source can cover every residual row using at most two additional incident edges** chosen among actual residual targets, if all candidate edges are available. This is a unit-cardinality statement, not a length bound on these replacement edges.

The bound two is genuinely necessary, even with just one residual end run. An integer strictly convex six-vertex stock, in hull order, is

    (-39,67), (-81,-67), (-37,-71), (43,-58), (42,-55), (-8,73).

At source 2 (zero-based), the only forced neighbor is 1, the residual target set is {3,4,5,0}, which is one end run. No single candidate covers all four residual rows; the actual two edges to 3 and 0 suffice. The companion exact verifier certifies convexity, absence of distance ties, forced edges, row masks, the all-candidate lower and a true navigating graph with this source support. The claim is existence of a sharp six-point witness, not a proof that six is the smallest possible number of vertices.

## 2. Exact side independence relative to the nearest outgoing edge

Write v for the nearest outgoing neighbor and divide the angular cone about s into the two sides of the direction of v. Every residual target is strictly on one side. If any candidate a covers a residual target t, its direction must be on the same side as t. Otherwise, within the angular cone of width <π, angle(a,t)≥angle(v,t), and ||a||≥||v||. The strict coverage inequality 2||t|| cos(angle(a,t))>||a|| then implies

    2||t|| cos(angle(v,t))>||v||,

contradicting that v does not cover t. This argument includes a candidate lying on v's own direction if such a direction were present; in strict convex position only v has that ray. Therefore optional edges cannot cover residual targets on both sides. The source's ordinary local residual optimization is the sum of two independent one-sided covering problems, even though its incident edges may be shared by other sources in the undirected global problem.

This side independence is useful for witness enumeration and prevents a spurious option that appears to jointly satisfy two end residual runs. In particular if both sides have residuals, at least two additional edges are required (and sufficient by §1). For one nonempty side, the unrestricted local minimum is one or two.

## 3. Short angular sectors compress ANY selected support

The next elementary chord lemma applies to arbitrary selected neighbors, not only forced or minimum-cardinality ones. If neighbors a,b have angular separation at most π/2, every target t strictly between their directions in the hull order is covered by at least one of them.

Indeed the ray through t from s intersects chord ab at a point p=αa+(1−α)b with 0<α<1. Convex position gives t=ρ p with ρ strictly greater than one: otherwise t is in the triangle with vertices s,a,b, or lies on chord ab, contrary to strict vertex extremality. Since a·b≥0, if α≥1/2 then a·p≥||a||²/2 and a·t>||a||²/2; if α≤1/2 the analogous statement holds for b. The endpoint targets themselves are of course covered.

Consequently for any group of selected neighbors whose angular directions span at most π/2, the union of their individual coverage intervals is a single contiguous target interval. In fact choose an actual candidate with earliest left endpoint and one with latest right endpoint among that group. They themselves span angle at most π/2; the chord lemma covers every target between their own indices, and their respective intervals cover the remaining ends of that union. Thus two actual candidates preserve the union of the entire selected group. This remains true if those two candidates are identical (then only one is needed).

Now partition an arbitrary selected neighbor set at s into two angular sectors of width at most π/2, using the strictly smaller than π full cone. Apply the preceding argument separately in each sector. We obtain a subset of at most four **original selected neighbors** whose combined row coverage equals the full row coverage of the original selected set. We do not add hypothetical neighbors and do not assume the full row was covered; if G is navigating, it remains so locally. This proves:

- Any feasible prescribed neighbor support has a full source certificate of at most four selected neighbors.
- Any inclusion-minimal full source certificate in convex position has at most four neighbors. A search may therefore enumerate h≤4 distinct selected points, with interval endpoints providing exact feasibility.
- Any undirected strict navigator G on a convex stock contains a true strict navigating subgraph with at most 4n edges, obtained by retaining the union of those local certificates. Any inclusion-minimal G therefore has at most 4n edges. This is a subgraph result, unlike replacing G by some unrelated triangulation. The same conclusion holds for a directed graph with at most 4n arcs. Nonnegative edge prices cannot increase under this deletion; exact Euclidean cost approximation is not claimed.

The four-certificate bound is **sharp**, even when every forced edge must remain available. The following eight distinct integer points, in strict hull order, give the true example:

    (14597,5449), (12969,27254), (12078,33131), (4813,55212),
    (-10063,42507), (-10487,40847), (-13371,23968), (-13714,20665).

At source 5 the available neighbor support is S={0,3,4,7}; the unique forced neighbor at that source is 4. In hull target order (6,7,0,1,2,3,4), the exact covered target sets are

    neighbor 7 : {6,7,0},
    neighbor 0 : {0,1},
    neighbor 3 : {2,3},
    neighbor 4 : {3,4}.

Each of the four has a private target; all four together cover the entire row. Thus three optional edges from this **prescribed available support** are necessary after the forced neighbor. This does not contradict the full-candidate upper two, since the support deliberately excludes other candidate edges. The actual full graph has every other-source pair joined (a clique on all vertices except s), and s joined exactly to S. All rows not having s as source or target are direct. Every vertex other than s that is not adjacent to s can improve toward s via its unique nearest-to-s vertex v, which is adjacent to s and connected to that vertex in the other-source clique. Hence the support is realized inside an actual strict navigating graph, not a merely abstract interval-cover instance. The verifier checks all 56 actual ordered rows and all geometric strictness.

## 4. Refined selected-support one-side bound

After forced edges are considered, any feasible selected neighbor support also has a residual subcertificate of at most **three selected optional edges on each nonempty side** of v independently. If the whole candidate cone on one side of v has width ≤π/2, at most one selected optional edge on that side is needed. These bounds concern available support, not hypothetical insertions.

To prove this, orient a side so all its residual targets precede v in the linear angular direction (reverse order if needed). Every optional neighbor helping them is on this side by §2. Suppose an optional neighbor a is within angle π/2 of v. By the chord lemma, its coverage interval together with v's interval is a single interval containing a and v. If a covers a residual target t, this union contains every later target up to v, so a together with the already present forced v covers every later residual target on that side. Thus in a minimum-cardinality local residual cover chosen from a fixed available support, at most one such near-angle candidate is needed, and if used it can be the last in the conventional interval-cover order (cover earliest uncovered residual then extend furthest right). This follows directly by deleting any later candidates once it is selected; one may use the usual greedy interval cover, which remains optimal after restricting the ordered target list to residual targets.

All other candidates that could be needed in this cover have angle >π/2 from v toward the same side. They lie in an angular interval of width <π/2, since the full cone width is <π. By §3 the union of their entire coverage intervals is realized by at most two of them, and these two plus the single near-angle endpoint candidate cover everything that their original set covered. Hence the bound is three. If the entire side has width ≤π/2, the single near-angle argument covers all its residual rows, by choosing any available candidate covering the first residual target. If both sides contain residuals, at least one side has width ≤π/2; in particular the global residual subcertificate remains at most four. For only one residual side, at most three are required, and the eight-point stock supplies sharpness (all its displayed residuals lie on one side of v). The exact question whether four selected optional edges can ever be necessary when **both** sides have residuals remains open here; no stronger claim is made.

## 5. Scope and controls

The native standard-library verifier checks strictly convex rational ellipse stocks and the two independent integer witness stocks. All orientation, squared-distance, strict angular (dot and squared cross) tests and local interval covers are exact. It verifies the mandatory angular lemma, side independence, chord interval lemma, unrestricted two-edge selections, and arbitrary restricted source supports. It also checks the actual full graphs for the witnesses and the four-neighbor lower by explicit subset enumeration. This provides a clean local geometric mechanism for A3 joint edge optimization; it is not a claim to solve arbitrary joint undirected pricing or the original best Euclidean total-length coefficient.
