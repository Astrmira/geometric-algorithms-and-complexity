# Exact vertex-split Euler genus formulation and local-link circuit codimension improvement

C4, 2026-12-27. Immutable strengthening of c4-benign-native-actual-graphic-cut-to-cographic-cycle-superchart-codimension-Euler-genus-two-sided-constructive-polygon-link-splitting-ribbon-identification-proof-20261227.md. The previous graph-topology theorem was independently audited by Graph (§§2–4 PASS). This note supplies a sharper exact variational characterization of minimum cycle-superchart codimension, and an actual constructive local link pairing that minimizes the number of primal split vertices for a fixed superchart. It can strictly reduce the superchart codimension by splitting the dual faces. No generic local connectivity or small-rank/topology bound is asserted.

## 1. Exact variational formulation

Let G be the given labeled primal graph, with its GF2 cut space C(G), graph vertex count v and component count c_G (ignore isolated vertices or include them consistently; they contribute no rank/genus). Work with finite undirected multigraphs, loops allowed. A vertex-split graph G' is any graph obtained by partitioning each original vertex's actual incident half-edge IDs into nonempty groups, giving one split vertex per group, without adding or deleting any edge label. A primal loop has two separate half-edge IDs which may remain together or be assigned differently. Merging the split vertices carrying the same original vertex label reconstructs exactly G. Let v' and c' be the counts for G'. Repeated splitting cannot merge separate components; every new split can gain at most one component. Define

    a(G') = (v' - v) - (c' - c_G).

This is not the number of split vertices alone. It is the rank increase of the cut space, because C(G) subset C(G') (an original vertex potential can be repeated on all its split copies), and

    dim C(G') - dim C(G) = (v'-c') - (v-c_G) = a(G').

Thus splitting that merely separates components may cost zero rank. No hidden quotient gauges are ignored.

For any such G' and any genuine cellular embedding of its connected components into closed possibly nonorientable surfaces, let gamma be their total Euler genus. Its actual edge-labeled cellular dual H' has cycle space containing C(G'), hence containing C(G). The exact dimensions established in the previous proof give

    dim K(H') - dim C(G) = gamma + a(G').

Let r_min(G) be the minimum codimension of a graph cycle superchart of C(G) over arbitrary graphs H on the same actual edge labels. Then

**Exact variational identity**

    r_min(G) =
       min_{actual vertex splits G' of G, cellular embeddings of G'}
                  [a(G') + EulerGenus(embedding)].

Proof: the preceding paragraph shows r_min no larger than every candidate on the right. Conversely for any H with C(G) subset K(H) and codimension r, the constructive Eulerian polygon-gluing proof in the preceding note produced some actual split primal G' with a cellular embedding of Euler genus gamma, and a split dual H', with

    r = gamma + a(G') + b,

where b is its nonnegative analogous dual-rank increase. Therefore a(G')+gamma <= r. Minimize over H to obtain the other inequality. This proves equality. All graphs and split operations in this reasoning preserve actual edge IDs, including loops and bridges. Isolated components add genus zero and cancel from the dimension formulas.

Consequently an optimum superchart can always be taken to be the actual cellular dual of a possibly split version of the fixed primal graph. No extra dual face-merging advantage is needed for the attained minimum. Indeed its polygon construction at an optimal H must have b=0, since b>0 would yield the strictly lower codimension of the split dual. The factor-two genus bound from the earlier theorem follows by reidentifying the primal split copies, at cost at most 2a. The variational identity itself is exact and does not require reidentification.

This is a structural optimization characterization, not an algorithm to enumerate all vertex-split partitions or find the minimum Euler genus. It does not assert an optimum with zero primal splits, nor equality with unsplit minimum Euler genus in general.

## 2. A local Eulerian link graph at each primal vertex

Given a verified labeled cycle superchart H of G (so C(H) subset K(G)), use side copies exactly as in the preceding polygon proof. A nonloop H edge e has one side labeled by each of its endpoints; an H loop at h has TWO distinct sides both labeled h. The actual primal edge e also has two distinct half-edge IDs, even when it is a primal loop. At each nonisolated primal vertex u construct a local multigraph L_u as follows.

Its vertices are the H face labels appearing on sides at u. For EVERY actual primal half-edge ID of G incident at u, create one local edge linking the H labels of the two sides of its primal edge. Thus both ends of that local edge are distinct side INCIDENCES even if their H label is the same (then it is a local loop). If the primal edge is a loop at u, its two actual half-edge IDs are two distinct local edges of L_u. This is essential for the degree count and for later endpoint gluing. Local face-label vertices with zero incidences can be discarded.

Every L_u is Eulerian (not necessarily connected). Indeed the degree of face-label h in L_u is exactly the number of side incidences at u in the perimeter multigraph M_h of the earlier proof. Nonloop H incidence edges form a true even primal subgraph because their vector is a row of C(H) subset K(G); dual loops contribute twice and primal loops contribute their two half-ends. Hence all these local degrees are even. This uses the actual labeled binary containment, not a presumed topological drawing.

A face-corner pairing at vertex u consists of pairing among themselves the incident side ends carrying each common H label h. Such a pair forms a candidate corner of a polygon associated to that face label, joining the two corresponding side endpoints at that actual primal vertex. A pairing is a transition system on L_u: traverse the edge representing a primal half-end across its two side incidences and use the chosen corner pair to continue from one local edge end to the next at the same label.

Choose, independently for every actual u, one Euler circuit in EACH nonempty connected component of L_u (including local loops with their two distinguished ends). Use each circuit's successive incoming/outgoing ends at a visited face-label vertex as the corner pair there. At a closed circuit's start/end, pair the final incoming with the first outgoing as well. Since every local edge is traversed once, every local edge end is paired exactly once. A one-loop circuit pairs its two distinct local ends, a legitimate corner pairing. These choices are elementary polynomial Euler circuit operations. This differs from the preceding proof's arbitrary initial whole-face Euler tours: here the vertex link circuits are chosen first.

## 3. Construct the actual polygons and minimize primal splitting

For every H edge label, keep its two actual polygon side copies (one per H endpoint incidence), each with its two actual PRIMAL half-edge endpoint IDs. At any original face label h, corner-pair the ends of all its side copies as just prescribed at their primal vertices. Every side end is paired once and all pairs share the same original vertex and original face label. Therefore following a side from one primal endpoint to the other, then following the prescribed corner pairing to the next side, decomposes all side objects of face label h into closed walks in the primal graph. More formally the graph on side ends alternates the fixed pairing of the two ends of each side object with the fixed corner pairing at a primal vertex, hence is a union of alternating cycles. Each cycle visits a collection of actual side copies exactly once and specifies one polygon boundary walk, with each listed corner carrying its actual primal vertex label.

Take one polygon per such cycle, and glue the two sides with the same original edge label exactly by their original primal half-edge endpoint IDs. Traversal orientations may match or oppose; the endpoint gluing is well-defined regardless of orientability and regardless of primal loops. No requirement that the two polygon walks orient an edge oppositely is imposed, since we allow nonorientable closed surfaces. This is exactly the polygon-cell construction of the preceding theorem, now with an explicitly selected local pairing rather than arbitrary face Euler tours.

At original primal vertex u, the resulting split link circles are EXACTLY the chosen Euler circuits of L_u. To see this, passing across the glued two side ends corresponding to one actual primal half-edge is precisely traversing the corresponding edge of L_u; passing through the polygon corner at u is precisely its chosen transition pairing at an H face-label vertex. The local alternating link traversal therefore follows the chosen Euler circuit. Conversely every local half-edge side appears in precisely that alternating traversal and there are no other link arcs. Keeping these circles as separate vertices gives genuine surface vertex neighborhoods, exactly as in the earlier proof.

Hence our split primal vertex count is

    v' = sum over nonisolated primal vertices u of
               number of nonempty connected components of L_u.

Isolated original vertices can be restored separately. Moreover this is the MINIMUM possible primal split count among all polygon-side corner constructions respecting this fixed H endpoint labeling: any candidate corner pairing decomposes L_u into edge-covering closed circuits, each confined to a single connected component. It must have at least one link circle per component. The prescribed Euler circuits attain that lower bound at every u at once.

We minimize the number of primal split vertices by this local construction, NOT necessarily the Euler genus or the total variational objective; the resulting face splitting and component count may vary with the circuits. No claim all local link graphs are connected on arbitrary supercharts.

Now regard the polygons as a new actual graph dual H' on the same edge labels, with one vertex per polygon and an edge joining its two side polygons (loop if identical). This is a vertex splitting of the original H face labels. Each polygon boundary is a closed primal walk. Its binary incidence edge set (counting an edge twice as zero if both sides occur on it) is in K(G). Therefore every H' vertex incidence row lies in K(G), proving C(H') subset K(G) and hence C(G) subset K(H'). This gives a legitimate new cycle superchart, not merely a face decomposition whose parity could have lost genuine words.

As in the earlier proof let c' be the common connected-component count of the split primal graph, the cellular surface, and its new dual; these counts agree because polygon interiors attach along their connected boundary walks and around every split vertex its link is exactly one circle. Let f=|V(H)| without isolated vertices, f'=|V(H')|, original c_H the component count of H, and set

    b = (f' - f) - (c' - c_H) >= 0.

Nonnegativity follows by reidentifying split dual vertices: each identification merges at most two components, so component count can drop at most the number of identifications. Write the actual old superchart codimension r = |E|-f+c_H-v+c_G, and the new one r' = |E|-f'+c'-v+c_G. Then exactly

    r' = r - b.

This is the same b in the earlier identity r=gamma+a+b. All these quantities are measured directly on the actual labeled graphs. In particular if b>0, this explicit local Euler-link construction has STRICTLY IMPROVED the cographic superchart codimension. The actual true cut space is still contained, and the direct unary parity backend can use this lower number of extra equations. No true word or physical cost changed.

## 4. Connected-link special case and terminating mechanical improvement

If every nonisolated actual primal vertex u has a connected L_u, the local construction has exactly one link circle at every u. So the resulting cellular primal graph is already the original G (no vertex splitting), with c'=c_G and a=0. The exact earlier identity becomes

    r = gamma + b,
    gamma = r-b <= r.

Thus such a verified superchart gives a cellular embedding of the SAME actual primal graph of Euler genus at most r, without needing the factor-two reidentification step. If b=0 as well, its constructed surface has exactly genus r. This is a sharper measured certificate condition. The claim is conditional on the checked connectivity of every L_u; no blanket connectivity follows from primal/dual graph connectivity alone.

For any verified H, the above algorithm can be carried out, its new H' and its exact containment checked, and if r'<r replace H by H'. Iterate while there is a strict improvement under this fixed Euler-circuit choice rule. The codimension is a nonnegative integer, so at most the initial r strict steps are possible (r<=|E|). All local graphs contain only actual half-edge incidences; their total edge count per iteration is 2|E|, and side/corner/face traversal size is also linear in the edge labels. Graph ranks and all certificates are polynomial-time computable. Maintain the best verified H and its displayable split embedding/genus certificate.

If an iteration yields b=0, this process has merely stalled under its chosen pairing rule. It does NOT prove global minimality of r or absence of another Euler circuit choice or entirely different superchart that improves it. At an actual global optimum every such legitimate construction necessarily has b=0, because otherwise it would produce a smaller verified superchart, but that is a necessary property of an optimum, not a sufficient recognition test. Any produced H' is valid whether or not it improved.

Optional zero-rank merging of H components by identifying dual vertices from distinct connected components preserves its cycle space (both f and c_H drop one); this can be used as a separate verified preprocessing choice but is not required for the theorem. The local-link improvement already applies to disconnected H and G, with primal and dual loops counted exactly as above. Isolated vertices of either original graph can be removed/restored without altering any spaces or genus totals.

## 5. Scope

The exact r_min variational identity concerns the minimum graph-cycle superchart codimension for the cut space of a FIXED labeled primal graph. It is stronger than merely the factor-two relation to unsplit minimum Euler genus, but it does not turn that topological optimization into a generic polynomial acquisition algorithm. The local Euler-link construction gives an explicit measured improvement and, under connected local links, the sharper direct genus certificate. It may stall. For actual graphic normal dictionaries and unary true odd physical objectives, any verified reduction of r directly lowers the parity-Pfaffian parameter; no nonlinear cost relaxation or paid physical mass is involved in this improvement. Standard topology and Eulerian transition systems are the mathematical mother; all gluing and rank calculations above are proved on the actual labeled graph objects. No raw stock or solver experiment was performed.
