# Safe gap triangulations give strict tropical and exact integer conic solutions of all K4-free negative-triple chamber constraints

**Status: proved constructive sufficient condition for the simultaneous chamber problem, not a claimed K4-free B5 closure.** For a K4-free fixed-circle H passing the necessary J+F tests, the separate local negative-triple theorem proves that every odd three-chord intersection imposes exactly one of the adjacent-pair K222 product inequalities. Here we give a deterministic polynomial construction of simultaneous strict parameters whenever a purely combinatorial "safe gap triangulation" exists. The construction solves the actual conic inequalities with integer coordinates of polynomial bit length (generic, exact, no triple concurrency), not only relaxed product inequalities with independent variables. It factors through a genuine positive rank-two tropical realization (ordinary plane binary tree distances with nonnegative splits). It does **not** yet prove that every K4-free J+F graph admits such a triangulation, or that even a correct metric chamber arrangement is always an exact global B5 witness. Those two global conjectures remain distinct in the preceding packet. The construction gives an explicit physical signed chord witness to audit; if its old reach is exact, that particular graph is feasible.

## 1. Chamber constraints and the gap polygon

Let old roots 0,…,n−1 have their specified boundary order. We use the previously proved local classification: for K4-free H satisfying J+F, every triple of pairwise crossing demanded chords with odd relative orientation parity induces, on its six old endpoints, the complete tripartite graph with three independent pairs that are successively adjacent in that six-root circular word. Conversely such a K222 on six roots with adjacent pair groups has the three opposite demand chords, with precisely the odd sign pattern requiring one geometric type. Thus the complete list of strict chamber constraints can be enumerated by testing every six-subset, and each of its two staggered adjacent-pair partitions, for that exact K222 induced support. There are at most (2\binom{n}{6}) constraints. Orient its cyclic selected six-root word W=(w_0,…,w_5) starting so that
\[
 P_N=\{w_0w_1,w_2w_3,w_4w_5\},\qquad
 P_E=\{w_1w_2,w_3w_4,w_5w_0\}
\]
are respectively the three nonedges and three alternate demanded old pairs. The required conic product condition for increasing real parameters t_i and their homogeneous Plücker pair differences is
\[
 \boxed{\prod_{ij\in P_N}|t_i-t_j|<\prod_{ij\in P_E}|t_i-t_j|.}\tag{1}
\]
This is the exact earlier three-chord crossing-order determinant identity; product comparison is well defined even if W wraps around the cut at old0, because all six roots occur once on each side and projective parameter scaling factors cancel.

Create an abstract convex n-gon whose vertices are the n original circular **gaps** (g_0,…,g_{n-1}), where g_i is between old i and i+1 mod n. Equivalently draw them alternating with the old roots on the same boundary. A gap diagonal g_i--g_j separates old roots into the two contiguous circular sets between the cut gaps; this is an ordinary split of the old leaf set. For a given constraint W its six pair arcs are the disjoint circular gap blocks from w_s to w_(s+1), consisting of gaps encountered clockwise starting at w_s and ending at the last gap before w_(s+1). Three of these arcs (s even) correspond to pair edges in P_N, and the three alternate arcs (s odd) to P_E. Each arc is nonempty because the selected roots distinct. They partition all original gaps.

For a gap chord e (also define for a boundary side) let (chi_e(uv)) be 1 iff its split separates u and v, else 0. Define its signed contribution for W by
\[
c_W(e)=\sum_{uv\in P_E}\chi_e(uv)-\sum_{uv\in P_N}\chi_e(uv).
\tag{2}
\]
If both cut gaps belong to the same selected pair arc, no selected-root pair is separated. If they are in distinct arcs, exactly those two adjacent pair edges of the selected six-cycle are separated: all other selected pair edges remain entirely one side. Consequently c_W(e)=−2 exactly when the endpoints lie in **different** nonedge arcs of W; c_W(e)=+2 when they lie in different demand arcs; otherwise 0. In particular any gap polygon boundary side (two consecutive original gaps, splitting off a single old root) has c_W=0: either the singleton is unselected or exactly one matching edge from each matching crosses its singleton cut. This gives an elementary exact arithmetic/combinatorial test without computing geometry.

A diagonal is **safe** iff c_W(e)≥0 for EVERY negative-triple constraint W. Thus to mark unsafe diagonals just forbid joins between distinct nonedge-arc blocks of each W. All boundary sides are automatically safe. A safe triangulation is any full triangulation of the gap polygon using only safe diagonals. Its existence is decidable by standard polygon interval DP: for i≤j record whether convex subpolygon g_i,…,g_j with edge g_i--g_j can be triangulated using only safe diagonals and its sides. For adjacent i,j true; for length≥2 require this closing chord safe and some internal k with both child intervals true; boundary (0,n−1) allowed. This recurrence characterizes triangulations by choosing the incident triangle of that closing side. Traceback gives the full set of triangles. With n<3 or no negative triples the simultaneous constraint task is vacuous (choose any generic ordered parameters), so assume n≥6 for the nontrivial construction.

## 2. Strict tree metric inequality from a safe triangulation

Use the planar dual of that triangulation inside the gap polygon. Put one node at each of its n−2 triangles; connect dual nodes for every internal diagonal shared by their two triangles. Since this is a triangulated disk with no interior vertices, its dual graph is a tree: it is connected through triangle adjacencies and has exactly n−3 internal diagonal edges. Attach a distinct old leaf i at the unique boundary side between g_(i−1) and g_i of the polygon, connected to its incident triangle's dual node. The complete plane tree T now has n leaves in the original old circular order, n−2 internal degree-three vertices, and every old vertex a degree-one leaf. The leaf edge for old i implements its singleton split, and each internal edge dual to gap diagonal g_i--g_j induces exactly that diagonal's circular split: cutting the original polygon along the diagonal separates its two sets of triangle interiors and boundary sides, whose dual connections cross it only by the deleted dual edge. Thus all tree splits have c_W≥0 by safety, including leaf edges with zero contribution.

Give every full tree edge length 1 and let d_T be its ordinary path metric. For any W,
\[
D_W=\sum_{uv\in P_E}d_T(u,v)-\sum_{uv\in P_N}d_T(u,v)
    =\sum_{e\text{ tree edge}} c_W(e)\ge0.
\tag{3}
\]
Here each path distance counts exactly once each separating edge, so the equality is exact. We need strict positivity, not merely tropical weak feasibility.

Restrict the full plane tree to the minimal connected subtree spanning the six selected old leaves of W; delete other leaf branches and suppress all resulting degree-two vertices. There are exactly six leaves, all internal vertices degree three (the original degree bound was three; no extra degree-one vertices in a minimal span, and degree-two vertices suppressed). The resulting tree is still embedded with its six leaves in their inherited circular order. It has a cherry, two leaves incident to the same degree-three vertex: for any unrooted binary tree with at least four leaves pick an internal vertex incident to a longest leaf-to-leaf path's end leaf; one of its two other branches must be a leaf (otherwise a longer path results by replacing that end), giving a cherry. Equivalently there are n−2 internal nodes for n leaves and at least two cherries. In a plane tree any such cherry leaves are consecutive among the selected circular leaves, because the third branch is the unique attached remaining subtree and leaf traversal visits those two pendant edges successively (or Jordan separates the empty sector). Thus the cherry is one adjacent selected pair, either in P_N or in P_E.

The edge of the six-leaf reduced tree connecting the cherry vertex to the rest separates exactly those two selected leaves from the other four. It corresponds to a nonempty path of original full-tree edges whose interior degree-two vertices were suppressed after removing outside branches. **Every** edge on that original path separates the same chosen two selected leaves from the chosen four (the attached deleted branches contain no selected leaves). Because two selected leaves on each side, it cannot be an original pendant edge; thus it is dual to a genuine gap diagonal, with the cut gaps in the two selected pair arcs immediately before and after the cherry pair. These bounding arcs are of the opposite matching type from the cherry's own edge on the selected six-cycle. If the cherry itself were a P_E demand pair, its cuts would be in two distinct P_N arcs, so each such full-tree split would have c_W=−2, contradicting safety. Hence the cherry is a P_N nonedge pair and at least one actual full-tree edge has c_W=+2. All other contributions nonnegative. Therefore
\[
\boxed{D_W\ge2\quad\text{for every constraint W}.}\tag{4}
\]
This step handles extra unselected roots anywhere inside the circular intervals: the reduced cherry does not assert they are absent, and its original path edges still give the same selected partition. It also handles a wraparound cherry because the cut-gap test is on the circle.

This proves strictly feasible tree metrics for the whole constraint family at once from the single safe triangulation. No graph-global critical nonedge equivalence relation is collapsed (that would be false in general overlapping K222 gadgets), and no need to choose independent metric chambers for each triple.

## 3. From plane tree to positive rank-two tropical parameters and exact conic inequalities

Root T at old leaf 0. Let depth h(v) be its distance from that root with each tree edge length 1, D=max depth. Old leaf order read linearly starting at 0. For any rooted node other than the root, its descendant leaves form an interval in the original cut old order: its parent edge is a planar circular split, and the side not containing old0 is a contiguous interval not wrapping around the cut. Rooting at leaf0 makes this hold for every descendant subtree, not just for an arbitrary interior root. Write (lambda(i,j)=h(\operatorname{lca}(i,j))). Then for every i<j,
\[
\lambda(i,j)=\min_{i\le k<j}\lambda(k,k+1).
\tag{5}
\]
Indeed every leaf between i and j belongs to their least common ancestor's subtree, giving all consecutive LCAs at least as deep. If i is that ancestor (only possible when i=0), the first consecutive pair already has that LCA. Otherwise i and j belong to different child subtrees of their LCA, which form contiguous ordered blocks; some adjacent leaves on the boundary between those two blocks inside [i,j] have the LCA itself. Thus equality. Also (d_T(i,j)=h(i)+h(j)-2\lambda(i,j)).

Choose integer Q>2(n−1)^3 (for example Q=2n³+1). Set initial integer parameters
\[
 t_0=0,\qquad
 t_{i+1}-t_i=Q^{D-\lambda(i,i+1)}>0.
\tag{6}
\]
From (5), the largest gap term in (t_j-t_i) has exponent (D-\lambda(i,j)); it occurs at least once and there are at most n−1 terms. Thus
\[
 Q^{D-\lambda(i,j)}\le t_j-t_i\le(n-1)Q^{D-\lambda(i,j)}.
\tag{7}
\]
This is precisely a strict positive rank-two tropical parameter realization: log_Q of the pair difference has leading exponent D−λ, and modulo leaf potentials this is half the plane tree metric. Indeed for any perfect matching P on the six selected roots its sum of exponents
\[
 E(P)=\sum_{ij\in P}(D-\lambda(i,j))
 =3D-\tfrac12\sum_{i\in W}h(i)+\tfrac12\sum_{ij\in P}d_T(i,j).
\tag{8}
\]
The first two terms are identical for P_N and P_E regardless of wraparound (absolute differences by increasing index). It follows from (4) that (E(P_E)-E(P_N)=D_W/2\ge1). Combining the numerator/denominator bounds in (7),
\[
 \frac{\prod_{ij\in P_E}|t_i-t_j|}{\prod_{ij\in P_N}|t_i-t_j|}
 \ge\frac{Q^{E(P_E)-E(P_N)}}{(n-1)^3}
 \ge\frac{Q}{(n-1)^3}>2.
\tag{9}
\]
Thus all strict conic product inequalities (1) hold as **actual integer inequalities** with an explicit factor-two margin, not only at an asymptotic formal leading exponent. Note the direction: larger tree distance sum gives **larger** conic product because the shared leaf-depth terms cancel, so positive c_W is exactly the desired smaller nonedge product.

D≤2n−3, and Q=O(n³), so initial ordered integer parameters have O(n log n) bits. This is a constructive polynomial-size positive conic input, not a proof by a huge implicit exponential coordinate bit length.

## 4. Deterministic generic perturbation with polynomial bits

The exact integer parameters may have a triple concurrence among other chords. Genericity is used in the chord split model, and we can remove all such coincidences while preserving every product inequality. Let N=n⁵+1, M=100(N+1). Replace t_i by
\[
 \hat t_i=M t_i+s_i,\qquad s_i\in\{0,1,\ldots,N\},
\]
choose s_i successively in increasing i. Since every t gap≥1 and N<M, parameters stay strictly increasing. At step i, for each choice of five earlier distinct indices consider the three opposite-pair chord lines on those five and the new i. With the five earlier parameters fixed, a concurrency has at most one possible distinct parameter of the new sixth point: the lines of the first two opposite pairs (in the six sorted order) are distinct and intersect in at most one point; their chord endpoints are four distinct conic points different from the fifth known root that must be paired with the new sixth. If they are parallel there is no finite concurrence; in this sorted alternating opposite chord setup they meet in the interior by convexity, and that interior point cannot equal the fifth boundary root. A line through this intersection and the fifth conic point meets the parabola in at most one further point. Equivalently the exact alternating-product polynomial of (1) in the previous packet is affine in the new parameter and not identically zero for five distinct increasing conic roots. Thus each earlier five-subset forbids at most one choice of s_i. There are ≤\(\binom{i}{5}<n^5\) such sets. Among N+1 choices some works. Compute the exact product determinant for each candidate and choose the first that is nonzero for all relevant six-subsets. By induction every six-root opposite-chord triple is generic. Any three original demand chords concurrently crossing properly must have six distinct endpoints (strict convexity excludes overlapping interior if a boundary endpoint shared) and be three pairwise crossing opposite chords on their selected six roots. Therefore this removes all triple interior concurrences in the entire initial arrangement, even without inspecting which triples are demanded.

Every pair difference is now M times its old positive length times a factor in [1−0.01,1+0.01], since |s_i−s_j|≤N and all old differences≥1. Any ratio in (9) decreases by at most the factor (((1-0.01)/(1+0.01))^3), which is >1/2; hence its new value remains strictly >1. Order and all desired chamber inequalities preserved. Both M,N and the number of candidate checks are polynomial, and the new bit length remains O(n log n). Arithmetic is ordinary exact integer evaluation of fixed-degree polynomials.

## 5. Algorithm, scope, and deeper open questions

Enumerate all O(n^6) negative-triple constraints by testing each six-root induced graph for the two required adjacent-pair K222 patterns. Mark forbidden gap diagonals by between-arc cartesian products in O(n²) per constraint if naive. Run O(n³) polygon triangulation DP, traceback dual tree, compute depths/LCAs (simple polynomial exact operations), use (6), and generic perturb of Section 4. All computations polynomial in n and the explicit input; no hidden assumption of constant constraint count. The direct naive marking is O(n⁸). Parameter construction plus complete exact rational chord intersections and literal reach audit are also polynomial in n (polynomial bit-length numbers, O(m²) intersections for m demands).

Therefore safe triangulation is a **sufficient, efficiently checkable combinatorial certificate of simultaneous negative-triple chamber solvability** with an exact finite rational/ integer geometry and strict tropical witness. It supplies actual signed switch network to verify, but the separate stronger conjecture that all local-correct triples imply global exact H remains open unless such an exact verification succeeds for a particular input. Also not proved: existence of safe triangulations for all K4-free J+F inputs; existence of a weighted tropical tree with some negative split contributions may be more general than all-safe triangulations, and real conic geometry may in turn be more general still. We do not identify these three possibilities without proof.

This construction differs from clustering all critical nonedge pairs as one equivalence class. Even for feasible K4-free J+F graphs, chains of those nonedge pairs can merge two vertex sets that are demanded neighbors in a further induced K222. The plane tree and its alternating-distance contrast depend on each entire six-root constraint, not on collapsing a transitive "nonedge equal" relation. Similarly one need not assume each triple is directly favored by some circular graph rank-one split. The safe diagonal condition here is specifically geometric on the six-root alternate arcs.

## 6. Independent native controls

The standalone native replay enumerates exact negative-triple constraints, checks actual safe polygon DP, constructs the full triangulation's dual degree-three tree with exactly one old leaf per gap boundary side, verifies all tree edge safety and closure counts for each six-root constraint, computes all selected leaf tree distances and confirms the strict sum gap ≥2 and presence of a positive actual full-tree split. It verifies every contiguous leaf LCA relation (5), constructs integer parameters (6), successively perturbs using exact nonzero six-root product determinant checks, and verifies all product inequalities (1) directly with BigInts after perturb. It also constructs the **actual physical matched-pole straight-switch rotation graph** on those parameters, checks twin darts, fixed rim and Euler, and independently checks every old literal BFS support and self. Such exact old reach is a bounded native control of the stronger global conjecture, not the proof of that global conjecture.

Stocks include all small dihedral K4-free J+F negative-triple cases, varied complete contiguous tripartite groups with rotations, and 11/15-old overlapping K222 gadget stocks where critical nonedge transitive classes merge true demand endpoints. The 15-old case even has two different groups in a negative triple connected by the transitive critical nonedge relation, yet admits this safe triangulation construction. Larger random safe-triangulation observations remain discovery, not proof of unconditional existence. 
