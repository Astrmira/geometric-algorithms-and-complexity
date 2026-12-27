# Actual odd physical objective is unary on normal labels: cycle supercharts and surface dual homology

C4, 2026-12-27. Important simplification and strengthening of the previous C4 actual cographic matching, laminar menu, parity-superchart and packet-tree algorithms. For the native weighted count-three defect objective on a true odd chart, the objective is EXACTLY affine linear in actual material bits. Thus one can dispense entirely with the assumption that local nonlinear plane objective tables are graph-cut menus when using a cographic superchart: the complete true parity is enforced by its extra equations and the actual objective becomes nonnegative unary graph-edge cost. Arbitrary nonlinear even tables (the more general earlier theorems) still require their laminar or degree-two menu handling. A graphic-primal chart with a verified orientable cellular embedding of genus g has a dual-cycle superchart of codimension 2g, giving a direct topological conditional exact solver. A strict growing genuine cubic analytic family has a mechanically recoverable bounded-genus graphic chart, necessarily noncographic global dictionary, and linear chart dimension. No generic bounded genus or growing fixed-gap claim.

## 1. Exact physical defect linearization on the TRUE odd chart

Let A be the actual proper 3-uniform, 3-regular native incidence matrix. Its actual row constraints are exactly-one. On any verified true affine GF2 odd chart Ax=1, with any additional actual affine restrictions, each physical row has INTEGER count either one or three. For every physical row owner r define the genuine defect indicator delta_r(x)=1[(Ax)_r=3]. Then identically on this whole true chart,

    delta_r(x) = ((Ax)_r - 1)/2.

This is a pointwise integer identity, not a linear relaxation. It remains valid with arbitrary nonnegative actual owner weights w_r, and also for an actual subset of owner rows. Put alpha_v = sum_{r containing v} w_r and C=sum_r w_r. The exact weighted defect objective is

    Q_w(x) = sum_r w_r delta_r(x)
           = (sum_v alpha_v x_v - C)/2.

Thus minimizing weighted true odd defect is equivalent to minimizing the nonnegative weighted physical material selection sum. For the usual unweighted full cubic inventory alpha_v=3 and C=N, so Q=(3W-N)/2. This identity is independent of the rank or degree of a physical normal plane.

As usual group the true distinct nonzero homogeneous material normals by line, preserving actual affine offsets o_v and physical material identities. Let z_g be the simultaneous homogeneous bit evaluation of line g. For each material with nonzero normal label g, x_v=o_v XOR z_g. Zero normal coordinates contribute known constant actual x_v=o_v. Define the nonnegative unary line costs

    u_g(0)=sum_{v with normal g} alpha_v o_v,
    u_g(1)=sum_{v with normal g} alpha_v (1-o_v).

Include the actual known constant from all zero normals. For every genuine line assignment z in the exact true normal evaluation space Z, its total cost is precisely sum_v alpha_v x_v. All actual row weights and multiplicities were included in alpha_v. Consequently a graph-superchart assignment outside Z must NOT be interpreted as having physical defect given by the displayed affine formula; the solver below enforces the true Z exactly before backfill. However its unary objective is a well-defined nonnegative artificial cost on any superchart bit assignment, which is sufficient for weighted optimization.

This observation simplifies the earlier cographic native-even-table solver: for these particular physical row costs, no ternary menu handling is needed at all, because their nonlinearity vanishes on the true odd chart after actual parity constraints are respected. It does not linearize arbitrary four-entry even tables, virtual nonlinear menus, or arbitrary non-odd words. The more general preceding laminar matching/Pfaffian theorems are retained for those other genuine function classes.

## 2. Direct exact unary cycle-superchart matching with genuine extra parity

Suppose a labeled undirected graph H has edge set in bijection with the actual distinct nonzero normal IDs G, and its binary cycle space Z0 contains the exact true line evaluation space Z. Graph loops and parallel edges are allowed. Verify containment by exact GF2 elimination on actual labeled coordinates. Let

    r = dim Z0 - dim Z.

Obtain r extra equations Bz=tau cutting out the exact desired affine evaluation subset inside Z0 (tau=0 for homogeneous line evaluations; arbitrary actual additional line pins may yield nonzero RHS). This is exact by a basis extension of the orthogonal relation spaces. There is no assumption that original physical rank-two plane triples are cuts of H. Any original actual equation not implied by Z0 is retained through Bz=tau, so no actual plane costs or parity constraints are paid or dropped. This is a true superchart with an exact extra-parity filter.

Construct one ordinary matching graph for the whole unary objective as follows.

For each NONLOOP graph edge e put a distinct required port at each endpoint vertex, and join its two ports by one external line edge. An external edge is selected in the matching iff the original graph edge bit z_e is ZERO. For every graph vertex join every pair of its incident ports by an internal zero-cost edge. The remaining internal ports are exactly its bit-one graph edge incidences; they can be perfectly paired iff their number is even. Thus local required matching enforces exactly original graph vertex parity at arbitrary vertex degree. There is no need to enumerate its possible even subsets. Isolated vertices require no port. Actual parallel graph edges are separate labels with separate ports.

A graph loop contributes zero to its vertex incidence equation. For each loop create a separate edge between two new optional vertices, selected iff the loop bit z_e=0. It allows independently either binary phase. All true extra parity constraints may include that loop label.

For each actual graph edge label e (including loops), add u_e(1) to a global objective offset and assign the external edge signed integer weight u_e(0)-u_e(1). The restored cost is exactly the desired unary cost in either status. Internal edges carry zero cost. A genuine vector z in Z0 extends to a required-saturating matching (choose all exact zero-status external edges and arbitrarily pair each even remaining vertex-port set), and conversely any such matching gives a genuine cycle vector with precisely these statuses and restored cost.

Put the column B_e of the actual extra relation matrix as the binary parity label of the external edge, and zero on all other edges. Since z_e=1+indicator(external chosen) in F2, the desired XOR of selected edge labels is

    tau + B times the all-ones line vector.

Thus the required parity simultaneously enforces every original actual extra affine equation. For the optional loop vertices, use the earlier exact required-matching to perfect-matching conversion: duplicate the entire graph with zero copy costs/labels; add cross-copy edges only between corresponding optional vertices. A required-saturating matching extends by mirroring it and pairing leftover optional vertices with their duplicates. Any perfect matching restricts to a genuine matching saturating all required first-copy ports. Costs and labels are only charged in the first copy.

When r=0, this is an ordinary minimum-weight perfect matching, deterministic polynomial with standard exact integer weighted-matching bit complexity. When r>0, use the audited parity-Pfaffian coefficient support theorem of

c4-benign-native-actual-normal-line-degree-two-weighted-matching-parity-Pfaffian-rank-backdoor-witness-branch-rank1-cubic-carrier-fixed-N40320-three-hub-diagnostic-proof-20261227.md,

§3. Briefly, shift every edge weight nonnegative by a common offset (every perfect matching uses a fixed number of edges), introduce one independent variable per actual matching edge, take the Pfaffian with character signs for each of the 2^r binary characters, and project onto the required parity. A cost coefficient is formally nonzero iff a genuine matching of that cost and parity exists, because different actual matching edge sets give distinct monomials each with coefficient +1 or -1. Evaluate at random field values, interpolate in the univariate cost variable, and test support. A sampled nonzero coefficient is a true feasibility certificate in the formal sense; reconstruct an actual matching deterministically with the SAME sample by successively partitioning at an unmatched required vertex's incident edge choices and choosing a subclass with nonzero coefficient. The sum over these subclasses is the current nonzero coefficient, with identical vertex order and signs. Finally read line statuses and check all actual physical affine equations and row counts.

For the unweighted native objective the total unary physical weight sum is at most 3N and all matching signed offsets/shifted costs have polynomial numerical bound; the interpolation degree and field size are polynomial. With arbitrary row weights the parity backend is pseudo-polynomial in their numerical total, while r=0 ordinary weighted matching has polynomial bit complexity. The overall measured-r algorithm is randomized 2^{O(r)} poly(N) for the usual unweighted physical objective, with one-sided support error and actual evaluated witness. It is not a universal small-r assumption.

From a returned true odd word, compute actual material weight W and integer Q=(3W-N)/2. For legal parity recourse when N divisible by three, remove exactly 2Q/3 selected actual materials to reach W=N/3. Initially all physical rows have odd parity; each removal toggles precisely three physical rows. Thus the resulting checked legal word has D_par<=2Q. Exact Q=0 directly gives an actual native exact word. This is the usual true-word transfer, not a claim that a cographic superchart word before its parity filter is physically valid.

This direct unary backend also strengthens the preceding cographic-packet-tree composition for native actual weighted row defects. Within each packet the actual weighted sum is unary on its projected normal dictionary because all its owner rows are genuinely odd on the true local chart. A graph cycle superchart may contain that local evaluation space with arbitrary extra codimension r_i, WITHOUT requiring its plane triples to be graph cuts. The extra separator functional equations (at most 3w at a subcubic node) and true original local restrictions are enforced together by the parity labels. Thus the packet complexity 2^{O(w+max r_i)} poly and multiway gluing remain valid with this broader local condition, and all actual owner costs are retained. For previously considered paid superchart cases one can similarly restore all actual weighted physical owner costs, provided the exact true Z and measured r remain available. Arbitrary nonlinear retiled/even table objectives still need the earlier stronger laminar/menu analysis; no part of that theorem is invalidated by this simplification.

## 3. Actual graphic-primal normal chart and verified surface dual

Now suppose the distinct nonzero actual material normal dictionary is GRAPHIC. This means there is a graph G on the actual line labels with binary incidence row space exactly Z (the simultaneous line evaluation space). It is mechanically recognizable by the standard Bixby-Wagner graph-realization algorithm on the actual normal matrix in basis fundamental form, as explained in the earlier cographic proof. Retain actual line labels and verify exact labeled incidence rowspace equality by Gaussian elimination. No unverified graph interpretation is accepted. The cut space of this primal graph is the entire true homogeneous evaluation space (with physical affine offsets separately retained).

In contrast to cographic graphic-dual recognition, a graphic primal chart does not generally make the native objective easy: true material-weight minimization over cut bits is a weighted signed cut objective, and the previous actual graphic carrier shows it can encode a bounded-occurrence monotone NAE source. The following additional measured TOPOLOGICAL condition is useful.

Suppose we are given/obtain a verified orientable cellular embedding of each connected nontrivial primal component of G in a closed orientable surface. Let its total genus be g (sum over connected components). We need a finite exact format and verification, not a drawing or a guessed face list.

A convenient format is a rotation system: every undirected edge is represented by two opposite darts, swapped by the involution alpha, and at each vertex the cyclic order of its outgoing darts is the permutation sigma on that vertex's dart set. Check every dart occurs at exactly its correct actual endpoint and every vertex has a genuine cyclic order of precisely its incident darts. The standard oriented ribbon construction uses one oriented disc per vertex and an untwisted band per edge attached in these cyclic orders; its boundary components are the cycles of the face permutation phi=sigma alpha (with a consistent global orientation convention). Capping every boundary component by a disc gives a closed orientable cellular surface. This is an actual combinatorial embedding for every such rotation system, even when its genus is large. Compute the face cycles exactly. For each connected component with v vertices, e edges, f face cycles, the orientable genus is certified by Euler's relation

    g_component = (2 - v + e - f)/2.

The thickened-and-capped construction ensures it is an integer nonnegative genus; verify those values explicitly. Ignore isolated vertices with no edge labels, or account their trivial sphere separately.

Construct the cellular dual H on vertices given by these face cycles. Each primal edge label e becomes exactly one dual edge between the face cycles containing its two opposite darts. If both darts are on the same face, this is a dual loop. Parallel dual edges are allowed and retain distinct primal edge IDs. The dual of a connected edge-containing cellular component is connected. A direct permutation proof avoids any geometric regularity assumption: a union of face cycles in a connected component of the dual is invariant under phi and under alpha (opposite darts lie on adjacent faces). It is then invariant under sigma=phi alpha. Connectedness of the original graph means the group generated by sigma and alpha is transitive on its darts, so a nonempty such union is all of them. Verify dual connectivity directly as well.

Every primal cut vector lies in the dual cycle space: on each face walk, the XOR of endpoint potential differences along its closed sequence is zero. If a primal edge appears twice around one face, the repeated value cancels, matching the zero incidence of the corresponding dual loop. Thus the graph-dual incidence equations are satisfied by every vector in the actual true Z. For each connected component the primal cut-space dimension is v-1. The connected dual has f vertices and e labeled edges, so its cycle-space dimension is e-f+1. Euler's relation yields their exact difference

    (e-f+1) - (v-1) = 2g_component.

Taking direct sums over actual graph components,

    Z subset Z0 := cycle(H),    dim Z0 - dim Z = 2g.

These dimensions and containment are also checked by actual GF2 rowspace operations on the INPUT line labels, so an erroneous graph realization or embedding cannot silently lose a true word. Choose the extra 2g binary equations cutting out Z inside Z0 by linear algebra. No topological cycles or cohomology coordinates have to be guessed. This is the usual surface homology dimension in its concrete binary edge-space form, with exact finite verification.

The direct unary cycle-superchart solver of §2 now gives an exact actual native odd objective algorithm of time 2^{O(g)} poly(N) from this verified embedding. There is no restriction on whether a physical primal triangle is contractible, facial, or corresponds to a dual cut: all true primal cut-space conditions are enforced by the measured extra 2g parity equations and all actual weighted material unary costs are retained. For g=0 the extra codimension is zero and the standard dual even-subgraph matching case is deterministic polynomial. For fixed g it is randomized polynomial; for g=O(log N) its backend is still randomized polynomial, and g=O(log^2 N) randomized quasipolynomial, conditional on supplying/acquiring the verified rotation system in the allowed time.

We do NOT claim arbitrary graphic realizations have small genus, that a graphic matroid has a mechanically chosen minimum-genus realization, or that finding a genus-O(log N) embedding is automatically polynomial. One may use a standard fixed-surface embedding algorithm when applicable to the actually acquired graph, or a verified supplied rotation system, or the constructive raw family below. A measured low-genus embedding is the condition of this theorem; large measured genus may leave the strategy unhelpful. Graph recognition alone is insufficient.

## 4. Strict bounded-genus connected actual cubic analytic carrier with noncographic dictionary

We build a growing graphic-normal family of verified bounded genus, arbitrarily large actual rank, and a provably noncographic full true dictionary. The full true odd chart is used, with no target pins. This is an analytic YES carrier for comparing structural methods, not a bounded-occurrence/growing-gap family.

Start with the ordinary source on four vertices whose four triples are all triangles of K4. It has a NAE coloring with two vertices of each color. Apply the neutral cone triangle fill of the preceding graphic-carrier proof: add hub c joined to the four vertices and for each of the six original K4 edges uv insert the private vertex w_e adjacent to c,u,v, retaining the three stellar triangles (u,v,w_e),(c,u,w_e),(c,v,w_e). Retain the four original source triangles as actual abstract exactly-one edge rows. The fixed simple graph J0 has

    v0 = 4+1+6 = 11,
    e0 = 6+4+3*6 = 28,
    t0 = 4+3*6 = 22 actual abstract graph triangles.

The graph has the K5 subgraph consisting of the four source vertices and hub c. Its listed triangle even parity equations give precisely its cut space, with the same direct star-fill parity proof as in the preceding graphic carrier. Every graph edge appears in at least two listed triangles: each original K4 edge occurs in two original triangles and its one fill triangle; each hub spoke occurs in three fill triangles; each private spoke edge occurs twice. The four original triangles have a NAE coloring and all fills always extend such a coloring, so the abstract positive exactly-one edge system is feasible.

Fix any one existing edge uv of J0. For arbitrary integer L>=0 add L fresh vertices, each adjacent only to u and v by two fresh graph edges, and for each include its one actual triangle with uv. This neutral triangle extension imposes no new coloring restriction on u,v: if their colors agree, give the new vertex the opposite color; otherwise either color works. On homogeneous edge parity the new triangle imposes exactly z_uv+z_{u w}+z_{v w}=0, introducing one freely chosen new vertex potential and enforcing the correct difference for its other edge. Thus the full abstract parity chart remains exactly the cut space of the enlarged simple connected graph J_L; it has

    |V(J_L)|=11+L,   |E(J_L)|=28+2L,   |T_L|=22+L.

The fresh added graph-edge labels each have abstract triangle occurrence one. The old base edge uv may now have unbounded occurrence, and we make NO bounded-occurrence gap claim for this growing neutral fan.

Apply the actual three-copy cyclic clone/filler completion from

c4-benign-native-actual-full-graphic-cut-normal-dictionary-connected-cubic-reduction-bounded-occurrence-monotone-NAE3-neutral-cone-triangle-fill-constant-gap-legal-physical-proof-20261227.md.

For completeness every occurrence gets its own clone in three copied row lists. For each graph-edge label, its 3 d_e clones have consecutive equality-link pairs (x_k,a_k,b_k),(x_{k+1},a_k,b_k); each triple of links receives a common new z in rows (a_k,b_k,z). All d_e>=1, so each link cycle length at least three. The proof of the preceding construction gives a connected proper distinct cubic physical incidence with

    N=30 |T_L|=660+30L.

That proof of physical degree and exact preservation does not require a uniform upper bound on d_e; bounded occurrence was needed only for its quantitative source gap, not the actual construction or its graphic representation. Exact NAE extension provides a genuine actual exact word on this carrier.

Its full physical homogeneous odd normal dictionary is graphic on J_L+ obtained by attaching one private graph vertex and its two edges to the endpoints of the affected abstract edge for every equality link. The old graph-edge normal is shared by all its actual clone and filler readouts; the two actual private a,b readouts are the two new private graph-edge normals. This is exact by the full homogeneous parity equations for each link, as proved in the preceding graphic carrier. There are 9|T_L| actual equality links. J_L+ is simple connected, all its distinct graph-edge normals are nonzero and different, and its cut rank (the full actual odd chart dimension) is

    |V(J_L+)|-1
       = (11+L) + 9(22+L) - 1
       = 208 + 10L.

Hence the actual homogeneous dimension is linear in N.

### Explicit noncographic obstruction

Restrict the global normal dictionary to the ten original K5 graph edge labels. Their simultaneous evaluation space is the cut space on the five K5 vertices with independent potentials modulo a global constant, of rank four. These ten normals are distinct nonzero, and each is the sum of two others along a K5 triangle. Suppose the entire global dictionary were cographic. The projection of a graph cycle space onto any subset of its edge labels is again a graph cycle space, by successively contracting omitted nonloop edges and deleting omitted loop edges (the earlier exact cycle projection proof). Thus its restriction to these ten labels would have a cycle-space representation.

Such a graph is impossible: it has no loops, because a free loop coordinate cannot be a sum of the other coordinates, while every K5 normal is. It has no bridge or two-edge cut by nonzero distinctness. Removing isolated vertices, let v be its number of vertices and c>=1 its number of components. Its cut-space rank would be 10-4=6, hence v-c=6 and v>=7. Every vertex has degree at least three, giving total degree at least 21; but ten graph edges give exactly 20. Contradiction. This proves the full actual dictionary is not cographic, without invoking the forbidden-minor planarity theorem.

### Bounded orientable genus with exact rotation extension

Choose any rotation system on the fixed graph J0. Its resulting orientable cellular genus is at most nine: e0-v0+2=19 and f>=1, so (19-f)/2<=9. This is a finite measured upper bound; we do not need the minimum genus of J0. Now every additional graph vertex in J_L or J_L+ is introduced by attaching a triangle along a single already existing graph edge: keep edge uv, add a fresh w and the two edges vw,wu. Such an operation preserves a given orientable embedding genus by the following explicit rotation update.

Let d be the old dart u->v and dbar=alpha(d). Write the new darts b=v->w, bbar=w->v, a=w->u, abar=u->w. At vertex v, insert b immediately after dbar in its cyclic order. At new w use the two-dart cycle (bbar,a). At u insert abar immediately before d. All other rotations remain unchanged. In the face permutation convention phi=sigma alpha,

    phi'(d)=b, phi'(b)=a, phi'(a)=d,

so the new triangle is a three-dart face. Let t be the predecessor dart of d in its old face cycle, so sigma(alpha(t))=d, and let q=phi(d). The updated old face instead has the segment t, abar, bbar, q in place of t,d,q; other old face succession relations are unchanged. This is verified directly from the three rotation insertions. It remains valid if the two old edge sides were in the same face. Thus the former face is replaced by its path detour and one new triangular face, giving V+1, E+2, F+1, and Euler genus unchanged. Repeated attachments along the same edge can use any current side via its dart; the rule continues to work. This is an exact cyclic-dart update, not an assumed planar drawing trick.

All L added fan triangles and all 9|T_L| auxiliary link triangles are such attachments, along actual existing abstract graph edges. Hence a valid verified rotation system for J_L+ with genus at most nine is obtained mechanically from the fixed J0 rotation and those updates. Its dual cycle superchart has exact codimension at most 18 over the true full graphic evaluation space. The direct unary parity matching solver thus gives randomized polynomial exact optimization and actual original word backfill on this growing noncographic family despite the linearly growing true chart dimension. It uses neither the known NAE target nor a hidden phase.

## 5. Raw structural recovery for this particular analytic family

The graph labels and growing embedding can also be mechanically recovered from the actual physical row list of this stipulated family, without source variable identities or a target word. This is a verified structural parser on the exact motif, not a general graphic-realization/low-genus acquisition theorem.

1. Group physical material columns by their exact actual incidence-row signatures. In this carrier the only identical-column classes of size two are exactly each private link pair a_k,b_k: they occur jointly in the two equality rows and one filler row of that one link. Every clone has one copied abstract row (different actual occurrence), and two equality rows of adjacent distinct link groups. Two clones cannot have the same entire incidence column: even if different abstract edges share one copied row, their link groups are different, and two clones within the same abstract edge cannot share that copied occurrence row. Filler materials occur in their three filler rows and have distinct groups; they cannot share an equality-row signature. Different private link pairs have different actual link rows. Thus the twin-pair identification is exact in this family. A candidate input must be checked for the claimed identical-column class types, not presumed to have them.
2. Rows containing no such twin pair are exactly the copied abstract rows; all other physical rows contain precisely one complete twin pair. Materials outside twin classes are clones iff they occur in one no-twin row and two twin rows, and fillers iff they occur in three twin rows. For each twin pair, its three actual rows have two clone third IDs and one filler third ID. Place an actual undirected link between those two clone IDs. Verify these clone-link components are cycles of length divisible by three, each at least three, every filler is shared by exactly three link groups within the same cycle, and the entire actual row list is of these verified types. The cycles are exactly the abstract edge-material families.
3. Collapse every no-twin row's three clone IDs to their component labels. Each abstract listed triangle appears exactly three times in the resulting multiset, since all t0+L abstract triangle supports in this carrier are distinct. Check this exact multiplicity and make the actual abstract triangle list. Compute the occurrence count of each abstract edge label in that list. Its labels of occurrence one are precisely the two private new edge labels of each of the L added neutral triangles; all base graph edges had occurrence at least two. Check that each such triangle contains two distinct occurrence-one labels and one base label of occurrence at least two, and that all those anchor occurrences are one and the same base edge for this chosen family. Remove those triangles and their private labels. The remainder has exactly the fixed size of J0 abstract triangle list. Verify an edge-label isomorphism to the fixed J0 triangle incidence table by finite brute permutation on its constant 28 labels (or any exact efficient isomorphism method). This is a constant-size search independent of L, even if its naive constant is large. No assigned truth word participates. Any such recovered base labeling supplies the explicit graph endpoints of its abstract edge labels, and is checked.
4. Reattach each removed triangle's two private labels to a new graph vertex on the verified endpoints of its anchor label. Then for each actual twin-link pair add another fresh graph vertex adjacent to the endpoints of its verified abstract edge family, using the two private material-normal labels as these two graph edges in either order. All actual clone and filler materials retain that abstract edge's readout label. Compute the exact full homogeneous normal dictionary from the original physical odd equations; verify every claimed alias, every nonzero line, and exact equality of the recovered labeled graph's incidence row space to the FULL actual line evaluation space. This last Gaussian verification is decisive, so a misleading motif cannot authorize an incorrect superchart.
5. On the recovered constant base J0 choose any fixed rotation order, then apply the explicit dart insertion rule of §4 for each verified added neutral triangle and twin-link triangle. Verify the final rotation system, face cycles, Euler genus and dual cycle-space containment/dimension on the ACTUAL normal line labels as in §3. Feed the actual extra parity equations and unary material costs to the direct matching backend.

Every step is polynomial in N (apart from a fixed constant-size isomorphism search), and all checks succeed on the analytically constructed family. This is a raw structural acquisition of a low-genus graphic representation for that family despite the abstract graph-recognition nonuniqueness. We do not assert that an arbitrary graphic normal dictionary passed through an unrelated realization algorithm necessarily exposes its smallest-genus graph, or that such a parser exists generically.

## 6. Scope and credit

The exact unary objective is a special feature of true native odd rows of integer counts one or three. It simplifies cographic, superchart and linear-separator packet optimization for this native weighted defect, but does not invalidate the earlier more general nonlinear cut-menu backends. Surface topology supplies a particularly natural family of cographic supercharts for actual graphic primal dictionaries: the missing binary homology dimension is exactly 2g, enforced by genuine extra parity matching. The explicit bounded-genus carrier is genuine connected proper cubic, with graph dictionary necessarily noncographic, growing actual rank, and a raw structural parser and embedding construction. Its fixed base source has an explicit YES; no bounded occurrence or growing fixed-gap claim is made when the neutral fan is enlarged. No generic small-genus theorem, arbitrary NP solver, or complexity separation is inferred.

Credit standard graph cycle/cut duality and cellular surface Euler identity, actual C4/B4 parity-Pfaffian support and matching construction, C4's earlier graphic-cut native carrier and cographic superchart/packet work. The direct linear physical objective and exact graph-dual superchart remove the need for nonlinear laminar menus in this specific native setting. No new numerical stock execution was used for this analytic proof.
