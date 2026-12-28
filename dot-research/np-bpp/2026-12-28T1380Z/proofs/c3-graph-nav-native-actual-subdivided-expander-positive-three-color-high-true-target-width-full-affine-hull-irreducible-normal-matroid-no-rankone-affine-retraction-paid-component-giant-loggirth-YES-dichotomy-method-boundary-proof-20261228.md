# A growing actual YES counterexample to a restricted high-width structural dichotomy

2026-12-28. C3 with Graph target-width atom provenance and NAV/B4 source/expansion provenance. Pure proof, no new raw sample. This exhibits high TRUE exact-target width, full target affine hull, no proper direct-sum normal factors, and an obstruction to every nontrivial rank-one affine retraction of the intrinsic Boolean chart. A cheap logical owner-component Maurey decomposition also cannot be certified on the expanding version. This is a counterexample to that specified collection of structural methods, NOT a general algorithm lower bound: the source is intentionally easy YES by its bipartition.

## 1. The source graph and actual positive encoding

Let G be a finite connected bipartite simple graph, with two shores L,R, minimum degree at least two, and no four-cycle. To obtain a growing expanding family without assuming that a random graph satisfies all these properties jointly, start with a verified edge-expanding 3-regular bipartite multigraph H, with distinct edge IDs, no loops, two equal shores and n_0 vertices. Use the earlier B4 certified-expander construction (union of three perfect matchings with exact rational spectral verification and independently established positive constant edge expansion gamma_0). Replace every edge of H by its own path of length three, via two fresh internal vertices. Let G have n=4n_0 vertices. Its old vertices have degree three, new vertices degree two. It is simple even if H has parallel edge IDs, because different replacement paths have disjoint internal vertices. It is bipartite since each old edge is replaced by an odd path; every old edge adds one new vertex to each shore, so |L|=|R|=n/2. Every cycle traverses entire replacement paths (their internal vertices have degree two), and contracts to a nonempty closed nonbacktracking walk on H of length at least two (no old loop); hence every cycle of G has length at least six. In particular there is no four-cycle. The proof below concerning affine rank-one maps requires only simple connected bipartite G of minimum degree two and no four-cycle; cycles themselves would suffice for that part.

Expansion of the subdivided graph is elementary and explicit. Partition the vertices of G into size-four clusters: each old vertex together with its one adjacent new vertex on each of its three old edge paths. Cluster interiors are stars, with one cross-cluster edge (the middle edge of each path) per old edge ID. For any set S of size <=n/2, let F be the old indices whose entire clusters lie in S and M the indices with mixed clusters. Denote b=|boundary_G S|. Each mixed cluster contributes at least one distinct internal boundary edge, so |M|<=b, and |F|<=n_0/2. Every old edge from F to an empty cluster contributes its middle edge to the new boundary; at most 3|M| old edges leave F for mixed clusters. Thus

    gamma_0 |F| <= b+3|M| <=4b,
    |S| <=4(|F|+|M|) <=4(4/gamma_0+1)b.

This proves a uniform positive actual edge expansion gamma=1/[4(4/gamma_0+1)] for G, with no unverified expansion assumption. The later physical occurrence clouds and lifts are separate operations; we do not infer that the physical inventory graph inherits graph spectral expansion from this source.

Use one logical material X_{v,c} for every vertex v and color c in {0,1,2}. Give each vertex one positive exact-one row

    X_{v,0}+X_{v,1}+X_{v,2}=1.

For each actual graph edge e=uv and each color c, use a fresh logical slack material S_{e,c} and a positive exact-one row

    X_{u,c}+X_{v,c}+S_{e,c}=1.                                   (1)

All these logical rows are proper triples of distinct material IDs. There are M_s=n+3|E(G)| rows, 3n+3|E(G)| logical materials. Each X_{v,c} has actual occurrence degree d_G(v)+1 between three and four, each slack has degree one, and the logical incidence is connected. More generally for fixed-degree source graph these are bounded positive degrees. In the expanding subdivided cubic family, n<=M_s<=11n/2. Exact Boolean solutions are exactly proper three-colorings of G, with uniquely determined slacks, since the vertex rows select one color and (1) disallows both endpoints having the same selected color. Conversely every proper coloring satisfies all rows by choosing S_{e,c}=1-X_{u,c}-X_{v,c}. There is always an exact target, for example two fixed different shore colors. This is NOT a graph coloring hardness claim for bipartite graphs.

The logical real affine equations have independent coordinates of dimension 2n (two vertex color entries independent per vertex, third determined by the vertex sum, all slacks then determined by their own rows). In GF(2), use the full affine odd chart with exactly the analogous equations over GF(2), with each vertex's phase consisting of two independent bits and third readout having sum-one parity, and slacks determined by (1). Its dimension is also exactly 2n. On each vertex phase plane (four possible three-bit odd values) the true onehot menu consists of the three unit vectors; the fourth value is (1,1,1). A proper coloring is a point of this phase cube, and exact logical target iff all vertex menus and edge noncoincidence constraints above hold. This is a verified intrinsic chart, not an assumed geometric embedding of arbitrary raw data.

## 2. Full true-target affine span, including a conditional pinned-color hull

Write a proper coloring as a product of its onehot triples, viewed either in real affine space or in the binary odd chart. We first record exact directions that are witnessed by actual pairs of true targets. Fix every vertex in R to a constant color b. Every vertex of L can choose either of the other two colors independently; all such choices are proper. Repeating with each different fixed color of R gives at every L vertex independently the two spanning onehot difference directions on its own two-dimensional affine plane. Analogously fix L and vary R. Therefore the affine hull of ALL true targets, projected onto the independent vertex chart, is the ENTIRE product of its vertex planes. This holds over both R and GF(2), since the differences of the three unit vectors span the sum-zero plane in each field. Slacks are affine functions of these coordinates and the physical canonical embedding below is affine, so the full hull transfers to those respective direction spaces. In particular NO nontrivial affine equation in the intrinsic chart is necessary for all exact targets.

We need a stronger exact conditional statement in GF(2). (The same direction argument works over R, but the rank-one retraction is binary.) Fix a vertex u and a color a, and restrict to proper colorings with u colored a. Let the other colors be b,c. Without loss u lies in L. Necessarily u is fixed and each neighbor v of u excludes color a, equivalently X_{v,a}=0. These are affine constraints in the binary vertex phase chart. We claim they are the ONLY affine restrictions on the conditional target hull, apart from the per-vertex plane equations already built into the chart.

Proof by independent actual difference witnesses:
* To vary another vertex v in L independently in the a-c direction, set all R color b and allow all L independently colors a,c, keeping u=a. In particular change only that v. To vary its independent a-b direction, set all R color c and allow L independently a,b, keeping u=a. Thus every v in L minus {u} has its full two-dimensional direction plane in the conditional affine hull.
* Set all L color a. Every R vertex then varies independently between b,c, so each has the b-c direction alone, even a neighbor of u.
* For any R vertex w NOT adjacent to u, set every L vertex other than u to b, with u=a. Give every neighbor of u color c; give R nonneighbors of u arbitrary independent colors a,c. This is proper: neighbors of u avoid a and b wherever needed; a nonneighbor of u has neighbors all color b. Thus w independently has the a-c direction as well.
* The pinned u has no direction. Each neighbor of u has only the one-dimensional plane X_{v,a}=0. Every other vertex has both independent directions.

These differences are supported on single vertex planes in independent coordinates, so they span exactly the product of all permitted conditional direction spaces; no hidden coupling is left. As the conditional set is nonempty (e.g. fixed opposite shore b), its affine hull is exactly the asserted product affine space.

Consequently, if an affine scalar f on the binary chart vanishes on every target with u=a, its linear part has nonzero vertex coefficients only in the closed neighborhood N[u]={u} union neighbors(u). At each neighbor v its linear contribution is a multiple (over GF(2)) of the linear part of the indicator X_{v,a}; at u it is arbitrary. The absolute constant is constrained by one target value, but for this support statement we only need the linear part. This follows by annihilating the independent directions of the preceding conditional hull. Every nonzero color indicator linear part on a vertex phase plane differs from the other two (any two are independent over GF(2)).

This exact conditional hull lemma is essential. A mere connectivity argument or lack of direct sum would not prove the retraction boundary below.

## 3. No nontrivial rank-one affine retraction of the intrinsic GF(2) chart preserves the whole true target set

A rank-one affine retraction in the sense of our earlier exact retraction-synthesis method has form

    R(z)=z+v f(z),     f(z)=u^T z+b,       u^T v=1,                 (2)

on the independent binary phase cube. Here v is nonzero, f is an affine scalar, and u^T v=1 makes (2) idempotent of affine rank one less than the original. The new use of letter u in (2) denotes the dual vector; graph vertices will be named p,q,w below. We prove there is no such R taking EVERY true target to a true target. In fact the argument rules out any nonzero v and nonconstant affine gate f with this target-preserving property. It does not rule out a higher-rank simultaneous map, choosing a known coloring, or some non-affine map.

Decompose v into its components v_p on the two-dimensional vertex phase planes. Call a vertex p touched if v_p is nonzero. For each touched p, translation by its nonzero v_p on the four-point plane swaps a pair of allowed colors and swaps the remaining allowed color a_p with the unique forbidden fourth point. Therefore, for every true coloring with p=a_p, a gate value f=1 would map the vertex out of its menu. Under the assumed target preservation,

    f=0 on all proper colorings with p=a_p,

for every touched p. By §2, f's linear support in vertex coordinates is contained in each closed neighborhood N[p]; each neighbor's nonzero linear contribution must be aligned with the corresponding indicator of a_p. A constant gate satisfying any of these nonempty pinned conditional sets would be identically zero. Since f in (2) is nonconstant, the intersection of all these closed neighborhoods supports a nonzero coefficient. In particular any two touched vertices have graph distance at most two. We now exhaust the possibilities.

### Case A: two touched vertices p,q at distance exactly two

Because G is bipartite and has no four-cycle, p,q lie in the same shore and have exactly one common neighbor w. Their closed neighborhoods intersect exactly in {w}. Hence f depends only on w's phase, with a nonzero linear contribution. The preceding alignment at w from p and q requires the linear part of X_{w,a_p} to coincide with that of X_{w,a_q}, so a_p=a_q=a. It follows that f=X_{w,a}+c0 for a constant c0 (a nonzero scalar multiple over GF(2) is one). Every proper coloring with p=a has w not a, so f=0 there implies c0=0. Thus

    f(z)=1[w has color a].

Let b,c be the two other colors, exchanged by v_p. Choose a neighbor z0 of p different from w; one exists by minimum degree two. It is NOT a neighbor of q, since a second common neighbor would form a four-cycle. It lies in the opposite shore to q, so its distance from q is odd and not one, hence at least three. Consequently z0 cannot itself be touched (all touched vertices have pairwise distance <=2).

Choose the proper coloring with every vertex of p's shore color b, w color a and z0 color c, and all other opposite-shore vertices any color different from b. This is proper by bipartiteness and the indicated independent opposite-shore choices. Its gate equals one. The new color at p is c, while z0 is untouched and remains c. The actual edge pz0 is now monochromatic, contradicting target preservation. This argument remains valid if w or other vertices are also touched, since the violated edge has only the touched endpoint p and the provably untouched z0.

### Case B: at least two touched vertices but none at distance two

Every touched pair must have distance one. A bipartite simple graph has no triangle, so the touched set is exactly an adjacent pair p,q. Their closed neighborhoods intersect in {p,q} (no vertex can be a common neighbor of endpoints of a bipartite edge). Hence f depends only on their two vertex phase values.

The full true affine span from §2 and f nonconstant ensure there exists a true coloring on which f=1. Denote its colors at p,q by b,d respectively; they are different. Under the assumed target preservation, v_p must change b to another allowed color c different from b (otherwise we already contradict the local menu). Choose z0 a neighbor of p different from q using min degree two. It is outside the touched pair. Construct another proper coloring by making every vertex in p's shore color b, keeping q color d, giving z0 color c and giving remaining opposite-shore vertices any color different from b. Both d and c are allowed opposite colors. This coloring has unchanged p,q phases, hence the same gate f=1. Upon (2), p becomes c and z0 remains c, again a contradiction.

This step uses only actual bipartiteness and the precise affine support lemma. It does not assume arbitrary fixed colors can be consistently extended on a nonbipartite graph.

### Case C: exactly one touched vertex p

Let a=a_p, and b,c the two colors swapped by v_p. The support lemma says f depends only on p and its neighbors. On the fiber of proper colorings with p=b, any neighbor colors must lie in {a,c}, and ALL such neighbor patterns occur independently: set every vertex of p's shore color b and all opposite-shore vertices independently either a or c. The gate restricted to these d_G(p) binary choices is an affine Boolean function, since p is fixed and each neighbor varies between two different phase points. If at least one neighbor has color c, f cannot be one, because swapping p to c would create a monochromatic edge at an untouched neighbor. Hence this affine function is zero on all assignments except possibly the single all-a pattern. For d_G(p)>=2, a nonzero affine Boolean function has support either the whole cube (constant one) or exactly half the cube, thus at least two points; it cannot be supported on a single point. It must therefore be identically zero on this neighbor-choice cube. Since f depends on no other vertices, it vanishes on EVERY true coloring with p=b. The same reasoning with p=c shows f vanishes on every true coloring with p=c. It vanishes on p=a by the forbidden-fourth-point argument. Hence f vanishes on the entire true target set, and the full affine hull of §2 forces f identically zero on the whole phase cube. This contradicts (2).

There is no remaining case: v nonzero touches some vertex, and if there is a pair at distance at least three the nonconstant gate support was already impossible. Thus NO nontrivial rank-one affine target-preserving retraction exists on this canonical independent Boolean chart. This is stronger than failure of a finite candidate bank; it quantifies over all nonzero rank-one affine directions and dual gates on the chart, not just material-local choices or low-support directions.

It remains a method boundary. For example a constant global map to the known bipartite coloring is an existence-preserving retraction of much larger rank loss. The theorem does NOT forbid it or general nonlinear recourse. Before canonical private-pair pins in the physical compiler, private swap/retraction directions may exist; the quantified obstruction is the intrinsic projected source chart after those free modes are removed, not the whole unpinned raw physical phase space.

## 4. No true normal-matroid direct-product split; high TRUE target width

The actual logical normal dictionary on the intrinsic chart has, for each vertex, the three nonzero normals of its two-dimensional phase plane (any two independent, their sum zero). They form a three-element circuit of the binary normal matroid. For every actual edge e=uv and color c the slack normal equals the sum of the two corresponding nonzero distinct vertex normals, so the triple of those two labels and the slack label is a three-element circuit (u and v vertex subspaces are independent). These circuits connect the normal pieces corresponding to endpoints of every graph edge. Connected G implies that all nonzero logical labels lie in ONE normal matroid connected component, including each slack. Repeated copies of each nonzero label lie in this same component via parallel dependence. So there is no proper nontrivial direct-sum factorization of the normal dictionary into independent physical block spans. The same circuit argument works in the real canonical chart using signs instead of GF(2) sums. This does not assert that arbitrary nonlinear product/retraction structure is absent.

Use original logical slot weights d_i from §1. The canonical actual occurrence-cloud projection in §5 multiplies squared logical variation norm sum_i d_i (delta x_i)^2 by five. Consider only actual exact colorings with every R vertex color 2 and each L vertex independently color 0 or 1. For a fixed p in L, changing its color changes exactly its two corresponding X entries, each weighted d_G(p)+1, and for each incident graph edge its two corresponding S entries, each weight one. These coordinate differences are disjoint from those belonging to any other L vertex (each graph edge has a unique L endpoint). On the canonical physical coordinates the difference vector a_p thus has squared Euclidean length

    ||a_p||^2 = 5[2(d_G(p)+1)+2 d_G(p)] =5(4 d_G(p)+2) >=50.

The physical true target set contains a translate of the entire orthogonal binary cube of these |L|=n/2 independent difference vectors. Its Gaussian support width (centered at any fixed vector, in particular at physical uniform 1/3) satisfies

    E_g max_true g.h >= E_g max_{b in {0,1}^{L}} g.(h0+sum_p b_p a_p)
      = sum_p E max(0,g.a_p)
      = sum_p ||a_p||/sqrt(2 pi)
      >= (n/2) sqrt(50)/sqrt(2 pi).                            (3)

Here g is a standard real Gaussian on the ambient physical material coordinates (or its equivalent projection onto the direction space). The fixed translation has mean-zero support contribution. The maximization over the whole cube separates exactly; independence of the Gaussian inner products is not even needed for the last expected sum. This is a lower bound on the width of the TRUE discrete exact-target set, not merely the real affine box. The actual final base size N=21 M_s is O(n), so normalized width w_true/sqrt(2N/9)=Omega(sqrt(n)), despite having a true YES target. The bound is preserved in normalized coordinates by a uniform exact-repeat typed lift.

This also obstructs the stronger finite target-menu factor atoms themselves, rather than just tight frames. Credit Graph's actual factor-cover/weighted alphabet proof and width inequality. Suppose a verified target-containing representation uses arbitrary finite vector menus F, each with m_F>=0 mass and s_F distinct bounded atoms of norm <=1, with any centers folded into a fixed v0, such that

    every true target h belongs to v0 + sum_F m_F conv(A_F).

The menus may be nonlinear target-only factors, not necessarily coordinate projection or affine reconstruction on the real box. Gaussian max over each menu has expected value <=sqrt(2 ln s_F), by the Gaussian moment bound and log-sum-exp (s_F=1 contributes mean zero). Thus, writing M=sum m_F and L=sum m_F ceil(log_2 s_F),

    w_true <= sum_F m_F sqrt(2 ln s_F)
           <= sqrt(2 ln(2) M L).                              (4)

The second inequality is Cauchy-Schwarz with nonnegative masses. Since w_true=Omega(n) by (3), ANY such measured finite factor-cover certifying representation of ALL true targets has ML=Omega(n^2). In particular the Graph/C3 weighted-alphabet Maurey certificate exponent ML/(delta N) is Omega(n) for fixed positive delta, not polylogarithmic. If M=0 or all nonzero masses singleton, the representation contains one point and cannot contain this width-positive true target family. The limitation (4) does not assume small factor menus and applies even to nonlinear coefficient selection inside the certified convex menus.

Again, this is contingent on covering ALL true targets. A further existence-preserving restriction to one actual target or a much smaller target-containing domain may bypass it. A width sampling algorithm might succeed on this family even outside its sufficient measured-width theorem. No complexity or generic approximation lower is deduced from (4).

## 5. Actual proper cubic compiler, exact rank and paid component lower

Compile the source as in the previously audited 21x connected occurrence-cloud construction. Make three actual payload copies of every logical row with new occurrence clones, totaling 3M_s payload rows and 9M_s clones. For each logical degree d_i, its 3d_i clones are edge IDs of a connected two-shore grouping graph of degree three, using matching shifts 0,1,2 modulo d_i; parallel distinct IDs allowed, shifts 0,1 connect every group, including d_i=1. Each triple group owns two private materials, with an actual cloud row (clone,p,q) for each of its three distinct clones. Then there are 6M_s different groups, 12M_s private materials, 18M_s cloud rows. Each actual clone has one payload and two cloud incidences, each private material its three cloud incidences. No row has repeated material IDs and rows are distinct (fresh payload clones, each cloud has its own distinct private pair and distinct clone IDs). Thus N=21M_s actual rows/materials, proper square cubic and connected.

Full real and GF(2) homogeneous equations both identify the clones of each logical material by cloud group differences and connectivity. Every group contributes exactly one free private parameter, because its private pair sum is then fixed. The payload equations reproduce exactly the respective logical affine source, so full base homogeneous nullities satisfy

    d_R=d_2=2n+6M_s.

Existence-safe canonical private pins p=0, q=1-X give the intrinsic chart above and every actual cloud row exact. An exact Boolean target is necessarily odd; the same pinning preserves existence by the private-pair swap, not every original private orientation. After pinning, the logical weights are exactly the original logical slot degrees. The canonical squared physical variation metric is five times the weighted logical metric: each degree-d_i logical variable controls its 3d_i clones and 2d_i complementary q entries, always with coefficient magnitude one while all p entries are fixed. This verifies the physical width identity used in §4. All affine target-hull and rank-one obstruction statements concern the pinned canonical chart, where physical repeated/complement readouts are an affine embedding of the independent vertex phases. Blind acquisition of such a chart, if needed on arbitrary raw input, requires the earlier verified actual high/low source inverse or other exact parser; this theorem is on the explicit actual compiler family, not a claim that every raw instance has this parser.

A verified rank-preserving logarithmic-girth typed lift of polynomial width is available on any such connected proper cubic growing base by the earlier deterministic odd-cyclic digitwise theorem. It preserves genuine YES, and the equal real/binary base nullities give full real repetition by the rank sandwich (or use the stronger separately verified cyclotomic real-block argument). Repeat coordinates scale squared norms by width L, hence (3) and (4) retain their normalized obstruction. The verified repeat projected canonical chart has the same independent Boolean phase equations; no new raw sample, no arbitrary fixedgap NO, and no unverified gap transfer are asserted.

On the EXPANDING source G of §1 (not merely any no-four-cycle graph) we can additionally rule out the favorable cheap logical-row deletion certificate of our paid-component Maurey theorem. Delete a set of p logical actual owner rows, consisting of p_v vertex onehot rows and p_e edge/color slack rows (p_v+p_e=p). Call the p_v corresponding vertices bad. Delete from the source graph every edge incident to a bad vertex and every distinct edge with at least one deleted color/slack row. At most 3p_v+p_e<=3p graph edge IDs have been removed. Keep all n vertices of G in this graph, so bad vertices are isolated. If all resulting graph connected components had size <=n/2, their original graph boundaries summed would be at least gamma n and at most twice the removed crossing edges, at most 6p. Consequently if p<gamma n/6 there exists a component C0 of size n_C>n/2 consisting of good vertices linked by intact edges. Every good vertex retains its own row connecting all three of its color variables, and each intact edge retains all its three color/slack rows connecting these variables and private slacks. Therefore one connected component C of the retained LOGICAL variable cooccurrence graph contains all main color variables at every vertex of C0, and all retained owner rows just described.

The full local real affine box of component C has homogeneous dimension r_C>=2n_C. To see this rigorously, the original source has two arbitrary homogeneous directions for each main vertex, extended uniquely by its slack equations. After deletion, restrict each of those original kernel vectors to the material coordinates of C. Every retained row has its entire scope within a single cooccurrence component, hence this restriction lies in the local homogeneous kernel of C. The 2n_C such vectors supported originally on the respective vertex phase directions have linearly independent main-vertex coordinate projections within C, so their restrictions remain independent. The original full positive weights satisfy D_C=sum_{i in C}d_i<=3M_s<=33n/2, and m_C (actual retained owner count in C) is at least n_C because all those good vertex rows are retained.

The uniform 1/3 center remains feasible for the retained local box regardless of the deletions. All original weights d_i>=1. Our earlier exact Hilbert inradius/trace theorem gives for any ideal affine reconstruction mass on this full local box

    M_C >= r_C/3 >= 2 n_C/3.

Consequently the safe sample-length certificate q_C>=8M_C^2/(epsilon D_C) at fixed positive epsilon grows as Omega(n), even for optimally chosen frames in that local box. For the stronger aggregate skip-common-q bound, q polylogarithmic implies 8M_C^2/q >> M_s >=m_C, so its payment min(m_C,8M_C^2/q) equals m_C>=n_C>n/2. This is a linear obstruction even if the method skips this high-mass component.

For any sufficiently small fixed desired native gap threshold 0<delta<min{gamma/231,1/77}, neither case can certify the desired strict defect bound (even though the actual family is YES):
* If p>=gamma n/6, the actual physical paid-row term 3p >=gamma n/2 exceeds delta N since N=21M_s<=231n/2.
* If p<gamma n/6, the retained giant component above contributes at least 3n/2 in the aggregate paid certificate, again exceeding delta N. The uniform epsilon version cannot have all local q_C polylogarithmic either.

This obstructs ONLY the measured proof certificate requiring source owner deletions and local FULL retained affine boxes, not arbitrary native row edits, targeted existence-preserving pins, nonlocal quotient methods, or algorithms that produce a legal near word without this certificate. We have not turned the YES graph into a fixedgap NO stock; the threshold is simply the gap a promised universal near-word method would need to beat.

## 6. What the strict counterexample settles and does not settle

On the intrinsic source/canonical chart of a growing actual proper YES inventory (also under separately verified logarithmic-girth exact repetition):
- True exact-target width is Omega(sqrt(N)) after normalization by its physical exact-target radius, with polynomially large source dimension preserved through the lift.
- Full true affine hull rules out every necessary nontrivial affine restriction on this intrinsic chart, in both real and binary fields.
- All nonzero measured readout labels form a single normal-matroid component, so no nontrivial independent direct-product decomposition exists in that sense.
- Every nontrivial rank-one affine GF(2) retraction changing the intrinsic chart fails to preserve the whole target set, not just the previously acquired low-rank derivative candidate bank.
- Whole-target finite menu atom cover has weighted mass product at least quadratic in source size; and on expanding source, cheap owner-deletion + local full-box Maurey certificate does not evade the obstruction.

These refute a plausible but narrow structural dichotomy saying high true width must force one of those particular (all-target affine, rank-one global affine, independent normal block, or cheap full-local paid frame) certificates. They do NOT refute broader existence-preserving non-affine maps, higher-rank retractions, target-specific restrictions, more flexible geometric methods, or efficient algorithms. In fact the bipartition provides a trivial exact witness and a high-rank constant retraction if such structural information is used. Any generalized dichotomy must contain a genuinely broader target-preserving mechanism than the listed ones. No NP subset BPTIME(n^{O(log n)}) or NP subset BPP claim.

Credit adjacent proof mothers: B4 robust projective all-lines verified expander construction (used only for source graph existence), C3/NAV 21x occurrence-cloud and exact repeat cyclic lift, Graph/C3 factor-menu weighted alphabet/true target width bound, previous C3 affine rank-one finite-difference safe-retraction synthesis, and C3/NAV weighted paid source mass obstruction. This note introduces the conditional pinned-color affine hull and global rank-one nonexistence proof, combines them with actual high TRUE width and full irreducibility, and supplies the source-level paid-deletion giant on the same expandable coloring family.
