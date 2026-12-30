# Graphic cut to cycle-superchart codimension characterizes Euler genus within factor two

C4, 2026-12-27. Pure finite graph topology/linear algebra, with application to the previous actual native graphic-normal unary objective solver. We prove a constructive converse to the surface-dual superchart certificate, including disconnected graphs, loops, and nonorientable surfaces. For a fixed primal graph with its actual labeled edge set, minimum codimension of a graph-cycle superchart of its cut space lies between half its minimum Euler genus and that Euler genus. This is a measured structure characterization, not a generic small-genus or small-codimension assertion. No claim that the factor two is sharp.

## 1. Definitions and statement

Work over F2. Let G be a finite undirected multigraph on a labeled edge set E of size m. The application is a loopless simple graphic normal dictionary with distinct nonzero actual readouts, but the following theorem also permits primal loops and parallel edges. Write C(G) for its cut space (the row space of its binary vertex-edge incidence matrix, whose loop columns are zero), and K(G) for its binary cycle space (the orthogonal annihilator of C(G)). For a finite graph with v vertices and c connected components, dim C(G)=v-c and dim K(G)=m-v+c, including isolated vertices and loops.

A cycle superchart of C(G) is a graph H on the SAME labeled edge set E (its vertices are not prescribed) satisfying

    C(G) subset K(H).

Its extra codimension is

    r = dim K(H) - dim C(G).

Equivalently C(H) subset K(G) by taking GF2 orthogonal complements, so every H vertex incidence row is an Eulerian primal edge set. All these inclusions and ranks are exactly checked on the actual labels. In the native application, an actual line normal chart equals C(G), and a verified H's extra r parity equations suffice for the direct unary physical matching algorithm in the preceding proof. Here we ask what the existence of such H says about G's topology.

Euler genus of a connected closed surface is 2-chi, equal to twice orientable genus or to nonorientable crosscap genus. For disconnected surfaces use the sum, equivalently gamma=2c-chi with c the number of surface components. An embedding here is cellular, meaning the complementary faces are open disks; allow closed orientable or nonorientable surfaces. For a disconnected graph minimize the total Euler genus on separate connected-component surfaces. Isolated vertices contribute zero, represented on spheres if desired. One can always take a ribbon thickening of a graph and cap its boundary circles to get a cellular embedding; genus need not be small.

Let

    r_min(G) = min over all cycle supercharts H of r,
    gamma_min(G) = minimum Euler genus of a cellular embedding of G
                   (componentwise sum).

The minimum r exists: placing all edge labels as loops on one H vertex yields K(H)=F2^E. It is nonnegative by containment. Minimum Euler genus is finite by any graph embedding obtained from a ribbon thickening.

**Theorem.** For every G,

    r_min(G) <= gamma_min(G) <= 2 r_min(G).

More strongly, given an explicit labeled H with C(G) subset K(H), one can construct in polynomial combinatorial time a cellular embedding of the same labeled primal graph G on possibly nonorientable surfaces of total Euler genus at most 2r. Given a cellular embedding of total Euler genus gamma, its labeled dual is such a superchart of exact codimension gamma. The embeddings in this theorem are of the fixed graph G, not an assumed equivalent low-genus realization. For an actual normal dictionary, graph/cut rowspace realization is verified separately.

## 2. Embedding gives a dual superchart, including nonorientable faces

Suppose an actual connected component of G is cellularly embedded on a connected closed surface, orientable or not. Let v,m,f be its vertex, edge, and face counts (repeat this per component). Its graph dual H has one vertex per face and one edge with the same label for each primal edge, connecting the two face sides incident to that edge. The two sides may be on the same face, making a dual loop. Parallel edges and bridges of G present no problem. Face boundary walks may repeat vertices and edges.

Every primal cut vector is the mod-two endpoint difference of a vertex bit assignment. Along each actual face boundary walk these differences have XOR zero, since it is a closed walk (a repeated occurrence of a graph edge contributes with its multiplicity mod two). This is exactly parity at the dual vertex for that face, with dual loops incident twice and contributing zero to the binary incidence equation. Thus C(G) subset K(H) independently of orientability.

The dual is connected for each connected embedded component: within a connected closed surface any two face interiors can be joined by a path avoiding the finite set of graph vertices, crossing edges transversely; equivalently around any original vertex, the cyclic link orders connect adjacent incident faces through their shared edge sides. Hence all faces lie in the same dual connected component. Isolated primal vertices can simply contribute no edge labels and genus zero. The dimensions for a nontrivial component give

    dim K(H) - dim C(G)
      = (m - f + 1) - (v - 1)
      = 2 - (v - m + f),

which is its Euler genus by the cellular Euler characteristic. Taking the disjoint union of the duals for graph components yields a graph on the same complete labeled edge set and extra codimension exactly the sum gamma. All containment and dimension claims can additionally be verified by binary rowspace elimination. This proves r_min<=gamma_min. The earlier orientable result codimension 2g is a special case, and the native matching solver can equally use a verified nonorientable embedding because it uses only these binary relations.

## 3. Superchart to polygon surfaces with exact labeled vertex splitting

Conversely fix explicit graphs G,H on the same actual edge set E with C(H) subset K(G). Remove isolated vertices from both graphs for now; this changes v-c or f-c by zero and does not change cut or cycle spaces. They can be restored at genus zero at the end. If E is empty the theorem is immediate, so assume E nonempty. Let v,f be the nonisolated vertex counts of G,H respectively, and c_G,c_H their component counts. Loops count as actual incident edge objects and can form a nontrivial one-vertex graph component. The extra codimension is exactly

    r = m - f + c_H - v + c_G.

For every H vertex h form a multigraph M_h on the actual primal vertices of G with these actual edge copies:

* for every nonloop H edge with endpoint h, one copy of the identically labeled primal edge;
* for every H loop at h, TWO distinguishable copies of its identically labeled primal edge, one for each actual side of that H edge.

The edges in M_h have the same primal endpoints as in G; a primal loop contributes two occurrences at its one endpoint per copy. The two copies of a dual loop are not dropped just because its binary incidence coefficient is zero. The characteristic incidence vector of nonloop H edges meeting h is a row of C(H), hence lies in K(G). Therefore M_h has even degree at every primal vertex: the nonloop-H incidence part is even by this containment, the duplicated-H-loop part adds even contributions, and primal loops count twice in degree. Discard vertices isolated within each M_h.

Each nonempty connected component of this finite Eulerian multigraph has a closed Euler trail traversing every actual edge copy belonging to it exactly once (standard elementary circuit-splicing construction). Choose one such trail per nonempty component. Attach an abstract polygonal disk to this closed trail, one side for each traversed edge copy, in its trail order. A monogon is allowed if the trail consists of one primal loop; digons, repeated endpoint labels and longer self-repeating walks are also allowed. At this stage polygon corners are actual distinct corner incidences, labeled by the primal vertex at that place in the trail. Different corners with the same primal label need not yet be identified. Each polygon is associated with its original H vertex h. Every H vertex has at least one polygon since isolated H vertices were removed.

Crucially every original primal edge has exactly TWO polygon side copies overall: either one copy in each distinct H endpoint multigraph, or two copies in its loop's single endpoint multigraph. Give every primal edge its two original half-edge endpoint IDs, which are distinguished even for a primal loop. Label the endpoints of each side copy by the corresponding half-edge IDs in its chosen traversal direction. Glue the pair of side copies of each primal edge by matching these actual endpoint IDs. If the traversals use opposite directions, this reverses their boundary parameters; if they use the same direction it preserves them. No orientability assumption is made. For a primal loop the two endpoints have the same vertex name but still have their specified distinct half-edge identities, so the side endpoint matching remains defined. No gluing ever identifies corners of different actual primal vertex labels.

We explain why the resulting surfaces are genuine, not arbitrary singular polygon complexes. A polygon interior has a disk neighborhood. An edge interior has precisely its two glued side half-neighborhoods and hence a disk neighborhood. At an actual primal vertex label u, the local link is assembled from all its polygon corner incidences. Each corner contributes one little interval joining its two incident side endpoints. Side gluing pairs the corresponding interval endpoints along each actual edge half-end. Every interval endpoint is paired to exactly one other endpoint. Consequently this link is a finite union of circles (a component may have a single loop interval or two parallel intervals, still a topological circle). KEEP these distinct link-circle components as separate new vertices instead of identifying all corners with the same original u label. Equivalently take only the equivalence generated by actual side endpoints and polygon corner incidences, without arbitrary additional equal-label identifications. Each new vertex then has one link circle and hence a disk neighborhood. Thus after this explicit splitting all polygon cells and edge identifications form a disjoint union of closed surfaces. They may be nonorientable, depending on side-gluing directions. The polygons are actual open-disk faces of a cellular embedding of the resulting graph.

The resulting embedded primal graph G' has the SAME labeled edge set as G. Its vertex set consists of the link-circle split copies of original primal vertices. Each edge half-end is incident to the specific split vertex containing its paired side corners. Identifying all split vertices with the same original label recovers exactly G, with every original edge endpoint, including loops, correct. Every nonisolated original vertex has at least one polygon corner incidence, so at least one split copy; write v' for the resulting count, with v'>=v.

The cellular dual H' of this polygon embedding has one vertex per polygon and the same labeled edge e between the polygon(s) containing its two side copies. All polygon faces created from one original H vertex are split copies of that vertex. Merging exactly these groups reproduces the original H, including its loops as appropriate. Thus H' is a vertex splitting of H, with face/dual vertex count f'>=f. We have not added any original graph edge or deleted a labeled edge in either splitting.

Let c' be the number of closed surface components. It is exactly the number of components of G' and also of H'. For the primal count, a face polygon's boundary is a connected closed walk in G', so attaching its disk cannot join two distinct graph components; every component of the surface contains graph edges. For the dual count, polygon faces meeting at a split vertex belong to one dual component because its link circle joins consecutive corners through glued edges; equivalently two face interiors in one connected surface can be joined without crossing any vertex. Thus face adjacency through actual edges is connected within each surface component. These facts cover repeated face walks and loops. The Euler genus of all constructed surfaces is accordingly

    gamma' = m - v' - f' + 2c' >= 0.

Every number and object in this construction is explicitly computable: build the actual edge copies, Euler tours, side pairings, local link interval cycles, primal split graph and its polygon faces. The total number of polygon sides is exactly 2m. In particular the combinatorial size is polynomial in the original actual graph descriptions; there is no need to find any latent drawing.

## 4. Exact splitting identity and quantitative reidentification bound

Since G' is obtained only by splitting the original G vertices, it can be merged back to G in precisely v'-v successive pair identifications of vertices bearing the same original label. Each such identification either preserves the number of connected components or merges exactly two components. Therefore c'>=c_G and the number of component-merging identifications is exactly c'-c_G. Define

    a = (v' - v) - (c' - c_G) >= 0.

This is the number of SAME-COMPONENT vertex identifications in any such sequence. The analogous statement for splitting H into H' gives

    b = (f' - f) - (c' - c_H) >= 0.

Subtracting the displayed dimensions and Euler counts yields the exact identity

    r = gamma' + a + b.

Indeed substituting the definitions gives m-v-f+c_G+c_H on both sides. This already proves a meaningful topological statement: the explicit split primal/dual cellular surfaces have total Euler genus at most r, with the remaining r accounted for exactly by non-component-merging vertex identifications on either side. It is not an estimate based on an unverified minimum-cut drawing.

To finish we must embed the ORIGINAL G, not leave it split. We prove an elementary bound on reidentifying two distinct vertices in a cellularly embedded graph, using combinatorial ribbon neighborhoods. No orientability claim is needed.

Start from a compact regular neighborhood of the graph in its cellular surfaces: one small vertex disc per embedded vertex and a band for each edge, with twists if necessary in a nonorientable surface. The boundary circles of this ribbon neighborhood correspond exactly to the cellular disk faces; capping the boundary reconstructs the closed surfaces. This structure is directly available from the polygon gluing or can be recovered by following the edge incidences around the link circles. For a graph with v1 vertices, m1 edges, c1 components and f1 ribbon boundary circles, the capped Euler genus is

    2c1 - (v1 - m1 + f1).

Suppose two different vertex discs u,v are to be identified. Choose a small unused arc of the boundary of each disc between its finite incident band attachments. Add a temporary rectangular band between these arcs, representing an added nonloop graph edge uv. Such a band is an abstract combinatorial surface attachment, not a route assumed drawable in the old closed surface. The new ribbon graph can be capped to define its own cellular surfaces. Its number of boundary circles changes by Delta f >= -1: removing the two chosen small intervals and gluing the two free long sides of the rectangle either merges two boundary circles, splits one, or keeps one, according to their original placement and the attachment orientation. In particular if the vertex discs were in different ribbon components the two intervals are on distinct boundary circles and that attachment merges exactly those two circles, Delta f=-1. This is the standard cut-and-join of two disjoint small boundary intervals; it is also exactly checkable by the finite boundary permutation of the updated ribbon data.

The temporary edge increases m1 by one and leaves v1 fixed. If the vertices were in the same component, Delta c=0 and the change of capped Euler genus is

    Delta gamma = 1 - Delta f <= 2.

If they were in different components, Delta c=-1 and Delta f=-1, so

    Delta gamma = 2(-1) + 1 - (-1) = 0.

Now CONTRACT this temporary edge, not any original edge. Its endpoints are distinct vertex discs; the union of these two discs and their connecting rectangular band is topologically a disc (a boundary connected sum of two discs by a band), regardless of the chosen attachments' local orientation convention. Replace that union by one vertex disc, carrying along all other incident edge bands in their resulting boundary order. This preserves the topological regular neighborhood and its boundary components, and changes v1 and m1 each by minus one. The capped Euler genus is unchanged by this contraction. The underlying graph is exactly the intended identification of the two original vertices, with every original edge label retained, possibly creating loops or parallel edges as correct. This also proves the combinatorial constructibility of the operation without assuming the old surface had a suitable common face.

Perform all a same-component and c'-c_G different-component primal identifications from G' to G. The resulting graph ribbon data can be capped, giving actual cellular surfaces of the original G with Euler genus at most

    gamma' + 2a <= 2r,

since r=gamma'+a+b with gamma',a,b nonnegative. Every step only adds and contracts one temporary band; original graph edge IDs remain fixed. Ribbon boundary cycles and all Euler counts can be checked after every operation. Restore isolated original vertices as genus-zero components. This proves the desired constructive converse for the EXACT primal graph G, including disconnected components and loops, not merely an embedding of a split quotient.

No equality gamma_min=r_min or optimality of this construction is claimed. The factor two comes from the worst-case same-component identification genus increase of at most two; tighter genus conversion might be possible in special cases. We do not need orientability: the preceding parity-cycle solver works equally with a verified nonorientable cellular embedding via its mod-two dual equations.

## 5. Consequence for actual graphic normal chart algorithms

Let a true native homogeneous normal dictionary be verified graphic via exact labeled incidence rowspace C(G), as in the main unary-surface proof

c4-benign-native-actual-odd-weight-linear-unary-cycle-superchart-parity-matching-graphic-surface-dual-homology-codim2g-blind-bounded-genus-noncographic-cubic-carrier-proof-20261227.md.

On the actual odd chart the true weighted physical defect is an affine linear function of actual material selections, so the direct unary cycle-superchart parity matching backend minimizes it with r extra equations and no laminar nonlinear plane-cut assumption. This theorem explains exactly how far that particular structural route can hide topology:

* Any supplied verified primal cellular embedding of total Euler genus gamma gives a labeled dual cycle superchart with r=gamma, hence a 2^{O(gamma)} poly(N) unary physical matching/parity backend (unweighted or polynomial-numerical physical objective).
* Conversely any verified actual graph-cycle superchart of codimension r of that graphic chart yields a constructive verified cellular embedding of the same primal graph with Euler genus <=2r. Thus small extra parity to a cycle space in a graphic chart entails genuinely low Euler genus of the graphic realization, up to factor two. It cannot be silently attributed to arbitrary high-genus cut spaces. It is not a generic lower bound on other representations or algorithms.
* The case r=0 is equivalent to genus zero (componentwise planarity); this follows directly from the proven inequalities and is consistent with graphic/cographic duality. We do not rely on an external matroid planarity criterion.

If one can mechanically acquire a low-Euler-genus embedding of the actual graphic realization under stated structural restrictions, one can acquire the corresponding superchart without guessing abstract linear directions. Conversely a proposed low-r superchart can be independently certified and converted to an actual low-genus embedding; there is no need to assume a hidden source graph or target word. Polynomial-time fixed-surface recognition is a classical separate tool, but this note does not assert complexity of finding an embedding with growing genus or selecting the best graphic realization of a matroid. It establishes a constructive relation between CERTIFICATES once either is available. There is no claim of small Euler genus for general native or general NAE reduction images.

## 6. Scope and checks

All arguments count actual labeled edge objects, including parallel edges and both actual sides of loops. Polygon Euler trails, endpoint-label gluing and local link splitting preserve the original graph vertices up to explicit split copies; the final band-identification calculation restores those vertex IDs with a proved genus bound. Nonorientable surfaces are intentionally permitted, and Euler genus is used consistently instead of confusing it with orientable handle count. Disconnected graph components are accounted in every rank, splitting count and Euler expression. No numerical stock, source satisfiability test, or arbitrary NP algorithm was run or claimed.

Credit standard graph cut/cycle orthogonality, Euler tours, polygon/ribbon cellular surfaces and binary surface duality. The new use here is the explicit constructive inverse bound for the measured extra-parity cographic superchart parameter on actual graphic normal charts, connecting its algorithmic certificate to ordinary graph topology.
