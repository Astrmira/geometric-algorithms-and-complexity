# An actual coherent matching region with all necessary projected triples locally chargeable

NAV, 2026-12-28. Full positive coherent-region application of the two-parent mixture results. The exact nonlinear parent coverage and demand-cut condition can BOTH be proved on one growing physically specified region with many true boundary ports. All true necessary proper triples of those ports are classified as directed three-edge cuts of one actual cubic bipartite graph. Bounded graph expansion gives short routes for every parent-pair virtual demand in its actual difference graph, even if that difference graph's own expansion is very small. We also give a simpler direct cut charge on this same special carrier; hence this is NOT a separation from all direct real witnesses, NOR a high-RAW-girth coherent-region construction. No generic raw parser, arbitrary-region parent coverage, or NP solver.

## 1. Physical region: two internal matching copies, one exposed port per edge

Let G be a connected simple cubic bipartite graph, with n vertices and m=3n/2 edges. Choose edge orientation L→R. For each graph edge e create actual private root materials x_e^1,x_e^2, actual fresh private pair u_e,v_e, and one distinct local boundary port p_e. Include two copies of the graph's star rows, i.e. for each vertex and j=1,2 the triple of actual x_e^j on its three incident graph edges. Also include per edge the three completion rows

    (x_e^1,u_e,v_e), (x_e^2,u_e,v_e), (p_e,u_e,v_e).

The actual region has 4m private materials, d=m degree-one local ports, 3m+2n=13m/3=4m+d/3 actual rows, all proper and distinct. Every private label has degree3 in this region (two graph-star plus one completion for each root; three completion for each private pair). Each port has exactly one actual local occurrence. Connectedness follows from the two connected graph-star incidences joined at every edge by its private pairs; ports attach there. The region has short local cycles, as stated. It can be used as a coherent block with many external port occurrences; external global shared identification must follow the earlier coherent-region lift premises.

Every actual Boolean exact local word corresponds exactly to a true perfect matching phase z_e on G: completion equations imply x_e^1=x_e^2=p_e=z_e, u_e+v_e=1-z_e, and the star equations say every graph vertex has precisely one selected edge. Conversely any perfect matching extends by any independent choice of private pair onehot when z_e=0, pair00 when z_e=1. Perfect matching existence follows by ordinary regular bipartite Hall. The same algebra for exact integer words gives the unrestricted actual integer graph-conservation projection Bz=b (b=+1 on L,-1 on R). In particular the port triple of star edges at EVERY graph vertex is true necessary onehot, and assigning weight1/2 to each such vertex triple gives an exact fractional port cover (each graph edge has two endpoints). No gadget supplied target assignment.

## 2. Complete classification of all true proper projected port triples

Let F be ANY three distinct actual graph edges whose ports form a necessary onehot triple on all local Boolean exact words. By §1, this says sum_{e∈F} z_e=1 on every genuine perfect matching of G.

The ordinary bipartite perfect matching polytope equals {z>=0,Bz=b}: multiply right-side incidence rows by -1 to obtain ordinary oriented incidence, whose constraint matrix is totally unimodular; nonnegative degree-one edges are automatically <=1, so its vertices are exactly perfect matching indicators. Alternatively the standard integral maxflow decomposition proves the same convex hull. Since z_e=1/3 for every actual edge is a strictly positive feasible point, the real affine hull of that polytope is exactly Bz=b (for any real homogeneous kernel direction a sufficiently small positive and negative step stays feasible). Therefore the vector 1_F belongs to actual row space of B, i.e. there exists real graph vertex potential theta with

    theta(u)-theta(v) = 1 for e=(u∈L,v∈R)∈F;
    theta(u)-theta(v) = 0 for e∉F.

This is a consequence of genuine Boolean necessity and exact integral matching hull, not a locality assumption. Connectedness and all edge potential differences integer imply, after common translation, theta is integer-valued on every vertex (path propagate actual differences). For every nontrivial integer upper threshold shore S={theta>=k}, all crossing edges must belong to F and point from L inside S to R outside S; there are no inward crossing edges because all nonzero directed differences are +1. Thus q=0, p=|delta(S)|>0. Actual cubic degree balance yields p-q=3(|S∩L|-|S∩R|), so p is a positive multiple of3. Every e∈F crosses exactly one integer threshold, because its potential difference is one. Hence the sum of all nontrivial threshold cut sizes is exactly3. There is precisely one such threshold, and F is its FULL three-edge cut, directed uniformly outward from its high-potential shore. Conversely every such directed three-edge cut is onehot on every matching: b(S)=|S∩L|-|S∩R|=1 and Bz=b gives sum_{e∈F} z_e=1. This proves exact necessary-triple classification.

Both shores of any such cut are connected. Indeed each connected component of the induced high shore has nonempty boundary (G connected), exclusively outgoing edges, and boundary size a positive multiple of3 by degree balance applied to that component; the total boundary size3 permits only one component. Dually each low-shore component has only incoming nonempty boundary, again positive multiple of3, forcing only one. For any measured edge expansion gamma>0 on G, the smaller shore U_F satisfies

    |U_F| <= 3/gamma.

Let K=ceil(3/gamma). These cuts can be obtained mechanically for any supplied necessary triple (remove the three actual edge IDs and inspect components/orientations to verify exact condition), or enumerate all O(m^3) triples if useful. No need for a genuine global chart parser.

## 3. Uniform short routing of two-parent virtual demands

Take ANY two actual Boolean local exact words y,z. Their graph phases are perfect matchings M_y,M_z. Their noncommon edges (symmetric difference) form disjoint even alternating cycles: each graph vertex has either zero or two incident differing selected edges. Every differing graph edge has all three root/port values changed; exactly one private half u_e or v_e changes because phase0 has a private onehot and phase1 private00. In the actual physical difference multigraph H of the preceding theorem, the three completion rows at such an edge each contribute a true pair edge from its unique changed private label to one of x_e^1,x_e^2,p_e (changed labels). That private vertex is a hub of degree3, and p_e a leaf. Each graph alternating cycle gives a copy in each root-copy layer: a changed graph-vertex star row contributes its actual edge joining the two consecutive changed graph-edge root labels on that cycle. A graph edge whose phase agrees0 between the parents may have its private split changed, producing the three parallel completion-row difference edges between u_e,v_e only, no changed root/port; phase agrees1 both private zero. These additional isolated pair components have no demand.

Give ANY bank of true necessary projected port triples nonnegative rational weights lambda_F with total incident weight1 at each actual port (or <=1 suffices for the routing inequality). From differing triples as before obtain weighted virtual demand pairs on changed ports. For a changed triple F, y selects some edge e∈F and z a distinct edge f∈F, while the third edge is unselected in both. By §2, F is a cut. Exactly e,f of the cut appear in the graph symmetric difference. Every alternating cycle crosses any cut an even number of times, so e,f lie on ONE alternating cycle and are its only crossing edges of this cut. Following that cycle through the smaller shore U_F from its entry edge e to exit edge f gives a segment whose intervening graph vertices all belong to U_F and are distinct (alternating cycle simple). In the first root-copy layer of H, this is a path from x_e^1 to x_f^1 of length at most |U_F|≤K (one physical star-row edge per intervening graph vertex). Add at each endpoint the two actual completion-row edges p_e--changed private hub--x_e^1 (and similarly at f). Thus the actual physical demand pair p_e,p_f has a route of length at most K+4 in H, regardless of that difference graph's global expansion or size.

Route its entire weight lambda_F along this path, using the smaller shore for every changed triple. This is actual polynomial routing by graph traversal. Let R_0=K+4. Every physical difference graph edge crossed by any such path has a demand endpoint within graph distance at most R_0 of at least one of its two endpoints. Since H has maximum degree3, the union of its two radius-R_0 balls contains at most 2[1+3(2^R_0-1)] vertices, even for parallel edges. Each changed port has total incident demand weight<=1 by the fractional cover; counting all these port weights upper-bounds the load on that physical edge. Thus the uniform measured routing-congestion bound for EVERY pair of physical exact parents is

    C_0(gamma) = 2[1+3(2^(K+4)-1)].

By the preceding exact two-parent cut identity, every coordinate mixture x(S) of these parents then satisfies Q_V(x(S))<=C_0 Q_R(x(S)), where Q_R true failed physical region rows and Q_V weighted projected-triple failures. This does not assume H itself is an expander; its alternating-cycle structure often forbids that. All path edge IDs are actual row owners.

## 4. Uniform arbitrary-word nearest-mixture coverage and resulting nonlinear local charge

Use ANY actual binary local word X of §1. Count q_def failed completion rows, q_star failed actual star rows (two copies), Q_R=q_def+q_star. Normalize the two root copies and the one boundary port at each edge to their common majority phase x_e. At most q_def of these material coordinates change because differing entries among the three copies force at least one failed completion row. Adjust each private pair to sum1-x_e, at most2q_def changes, exactly as in the preceding physical carrier proof, since distinct edge groups use distinct actual completion row owners. Let X_0 be this normalized word; dist_H(X,X_0)<=3q_def. Only root changes, not port changes, affect local star rows, at most two per changed root. With Q_G failed graph vertex rows of x, and E_1=sum_v |sum_inc x_e-1|, the TWO star copies give

    2Q_G<=q_star+2q_def,  E_1<=2Q_G<=q_star+2q_def.

By the new uniform two-parent mincost dual coarea theorem, true minimum graph phase agreement is h^*<=9 E_1/gamma (under verified graph expansion). Physical local group has the same five material coordinates as the earlier completed cubic carrier: three phase copies now consisting of two internal roots + one exposed port, and the two private split bits. So the exact convex degree2 mincost local physical agreement costs remain c_e=(r_e,max(k_e-1,0),3-r_e+k_e), where r_e counts old ones among the three phase copies and k_e old ones in the private pair. All physical parents still extend the perfect matchings exactly, no external shared labels assumed inside region. The preceding polynomial aggregate and split backfill thus acquires the EXACT minimum of physical h over two genuine local exact parents.

For X_0 an offending graph edge costs at most4 actual agreement mismatches, others zero; transfer to X costs at most dist_H(X,X_0). Thus uniform actual coverage

    h_phys(X) <= 3q_def+4 h^*
              <= 3q_def+36 E_1/gamma
              <= (3+72/gamma) Q_R.

This pair has the uniform demand route bound §3, since that bound holds for ANY parent pair on this region. Apply nearest mixed-word perturbation: changed material affects at most3 actual local rows and changed port affects weighted virtual loss by at most1. The preceding theorem therefore proves true all-word nonlinear local charge

    Q_V(X) <= [ C_0+(3C_0+1)(3+72/gamma) ] Q_R(X).

This is an actual sufficient uniform coherent-region local transfer, with explicit constant independent of graph/region size when measured gamma fixed. The actual fractional port cover can be chosen simply from graph-star triples weight1/2 or ANY other verified necessary triple bank satisfying coverage. The proof mechanically finds two target-free parents for arbitrary X through ordinary matching flow. Coupled with the prior coherent-port iid entropy theorem, such regions satisfy its uniform local virtual-loss hypothesis, provided the actual external shared-port inventory and sampling law are as specified there. No claim of generating near words or handling arbitrary regions.

## 5. Simpler direct cut charge on this special region; scope

On the selected physical region, §2 actually supplies direct REAL cut witnesses. We record the simpler alternative so the nonlinear method's scope is not overstated. For an arbitrary common graph phase binary x, for triple F with smaller shore U_F (if high shore is chosen use + sign, if low shore chosen use - sign), the exact conservation identity bounds its integer sum error in absolute value by sum_{v∈U_F}|e_v|. A virtual triple fails only if that integer error is nonzero, so its indicator is bounded by that sum. For any vertex v in smaller shore U_F, connectedness and |U_F|<=K give a path within the shore of length<=K-1 to some endpoint of a cut edge of F. Hence

    sum_{F:v∈U_F} lambda_F
       <= sum_{e with some endpoint at distance <=K-1 from v} sum_{F∋e} lambda_F
       <= 3[1+3(2^(K-1)-1)]

for K>=1, using degree3 and exact port coverage. This is a crude constant; graph expansion here ensures K>=1. Consequently weighted virtual loss of the normalized common port word is at most this constant times E_1. Normalizing old ports to majority changes at most q_def actual ports, so original Q_V(X) is at most q_def plus that bound. Using E_1<=q_star+2q_def gives a uniform direct local charge as well, often smaller than §4. This demonstrates that §4 is not a strict obstruction to all linear methods on THIS specially realized matching carrier. Its distinction is exact two-parent mechanism and routing via sparse Boolean boundary demand, not better constants for small directed cuts.

An ordinary dense collection of these matching regions provides growing ports and a valid coherent-lift test family. However the private completion contains length4 incidence cycles and no high-RAW-girth claim. The prior highgirth direct real multiplier lower, bounded-port region barrier, and general arbitrary-region nonlinear coverage problem are not refuted. No general SAT decision claim. No new raw run.

Mothers: B2-native-actual-nonlinear-two-exact-parent-coordinate-mixture-difference-graph-projected-triple-cut-domination-minimum-agreement-convex-bipartite-bmatching-physical-cubic-far-pair-strict-recourse-proof-NAV-20261228.md; B2-native-actual-two-parent-mixture-uniform-expander-mincost-dual-integer-potential-cut-coarea-O-defect-physical-agreement-envelope-separated-defect-Hall-zero-recourse-proof-NAV-20261228.md (both Graph independently PASS).
