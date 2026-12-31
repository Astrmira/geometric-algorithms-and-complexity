# Exact D=7 residual structure and a seven-label torus (2026-12-31)

## Scope
For a hypothetical no-safe-five actual prime simplicial convex GP 4-polytope on n=16 vertices with minimum degree at least 5, genuine all-tight deficit D=2f3−3t≥7 was previously proved. This note classifies necessary configurations if D=7. It does **not** exclude all D=7 and does not claim any actual no-safe-five witness exists.

D=7 forces the bad-ridge dual graph H to be one simple 7-cycle: it is even and triangle-free, and two edge-disjoint cycles would cost at least 8. The seven facets have exactly one genuine tight edge each, and any full-dual chord at distance two is impossible by the earlier dual-triangle argument. Any two nonadjacent facets share at most two common neighboring facets, since they then overlap in exactly two labels and three common neighbors repeat an exclusive label, violating manifold ridge incidence.

## 1. Exhaustive finite Johnson-pattern control
verify.py enumerates all seven-facet cycles of four-label sets up to first-appearance introduction of labels, starting with {0,1,2,3}. This is a superset of true facet configurations, not a physical realization catalogue. It imposes the closing ridge, no repeats, no distance-two full-dual adjacencies, at most two common full-dual neighbors for any nonadjacent facets, and then exact geometric necessities:
* The tight edge t_i in F_i is the complement of F_{i−1}∩F_i∩F_{i+1} in F_i.
* If t_i lies in F_j then t_j=t_i, because each cycle facet has a unique tight edge; any full-dual chord (not a bad edge) must cross a true good ridge containing their common tight edge.
* The union of all known link labels of a fixed tight edge has at most 3 labels.
* If a common vertex exists, the induced triangle fragment in its link S² must admit consistent orientations on all shared edges.

Counts by (common intersection size, union size, full-dual chord count), first before and second after the last four necessary constraints:
(0,7,0): 1368 →24; (0,7,1): 168→0; (0,7,2): 168→0;
(1,8,0): 1368→672; (1,8,1): 168→168; (1,8,2): 168→0;
(2,9,0): 12→12.
Total 3420→876. Rejections by first violated rule: incompatible ownership1128; excessive same-tight link720; nonorientable vertex-link fragment696. Survivor JSON (without writing a new physical stock) 23,112 bytes, SHA256 3f6abd5c7e154c1264b560de3a4c14995c5bc642615ca130da1ab19c98ea965b.

If all seven facets share an edge e, they exhaust its actual cyclic link. The virtual bit flip b(e):1→0 gives a balanced coloring with exactly one monochromatic virtual edge of link length7 and all other monochromatic edges genuinely tight (link length3). Counting facets with the two colors gives 3E_A+4=3E_B, impossible mod3. Thus the final common-two class is excluded.

If the intersection is a single vertex a, the previous vertex-supported parity proof applies; it gave n_A−n_B=(B_1−B_0)/3 and χ(L_0)=χ(L_1)=1, where B_j counts mixed link triangles of majority bit j, t_j counts tight a-neighbors of bit j, u_j counts other a-neighbors. B_0+B_1=7 and n_A+n_B=15, so {B_0,B_1}={2,5}, {n_A,n_B}={7,8}. Equation u_j=(t_j+B_j)/2+1 gives deg(a) = 3(t_0+t_1)/2+11/2. The tight-neighbor sum is odd; deg(a)≤15 therefore implies deg(a)∈{7,10,13}. This is a necessity only, not exclusion of 840 common-one patterns.

## 2. The 24 empty-intersection patterns: a forced cyclic 7-label configuration
Every survivor with empty global intersection consists of exactly seven distinct labels, in a cyclic order indexed mod7, with
F_i={i,i+1,i+2,i+3},   t_i={i,i+3}.
The verifier checks this without guessing a permutation: let L_i be the single label entering F_i relative to F_{i−1}; all seven L_i distinct and reconstruct each F_i by the last four entries. Relabel cyclically.

The triangle link of t_i consists of i+1,i+2,w_i for some third label w_i. Two other true facets in its star are t_i∪{i+1,w_i} and t_i∪{i+2,w_i}. They must be good (the seven listed are the only bad-cycle facets). Therefore their complementary edges {i+1,w_i}, {i+2,w_i} are tight.

If w_i lies among the seven labels, the only possibilities are i+4,i+5,i+6; w_i=i+4 would place t_{i+4}={i+4,i} together with t_i in a facet, and w_i=i+6 similarly places t_{i+3}={i+3,i+6} with t_i (shared endpoint, forbidden by min degree 5). Thus w_i=i+5. These two extra facets respectively contain t_{i+5} and t_{i+2}, and their known link vertices force w_{i+5}=i+3 and w_{i+2}=i, i.e., their same cyclic formula w_j=j+5. Iteration by step 2 on Z/7 forces all seven w_i internal. In that event, every good facet in the union of these seven tight-edge stars has two complementary tight edges from the same collection; each bad facet's bad adjacent ridges are the two original C7 edges. Every facet ridge is therefore followed to a facet inside this union (good ridges contain one of its tight edges). The full facet dual graph is connected, so no other facets or vertices exist. This contradicts n=16. All w_i are outside the seven labels.

Also w_i≠w_{i+1}: otherwise the complementary tight edge {i+2,w_i} occurs in facets with complementary pairs {i,i+3} and {i+1,i+4}, four distinct labels in its triangular link. Thus adjacent w labels differ. No pairwise distinctness of all w_i is asserted.

## 3. The induced solid torus and its complement
Write U for the seven cyclic labels. Every pair lies in a window facet, so K[U] has K7 as its entire 1-skeleton. There are exactly 21 window triples. Every other triple on U contains some t_i but its third label is neither i+1 nor i+2 (the actual third link label w_i is outside U), so it is not a true triangular face. Every four-set not a window contains one of these missing triples. Hence the actual induced complex K[U] is **exactly** the union of seven window tetrahedra and all their subfaces, not merely a subcomplex.

The independent direct verify_torus.py checks the f-vector (7,21,21,7), the 14 boundary triangles, that every boundary edge occurs twice with connected six-cycle links, and that each vertex link in the solid has (6,9,4) f-vector with its four triangles a connected triangulated disk. The boundary has Euler characteristic 7−21+14=0 and is a connected orientable surface (orientation follows also from the actual S³ embedding). Every edge and vertex lies on the boundary; the only interior simplices are the seven tetrahedra and the seven shared triangular ridges. Thus the barycentric dual spine is precisely a simple circle (the bad dual cycle), and the triangulated orientable regular neighborhood is a solid torus: trim boundary collars to the regular neighborhood of the dual 0-handles and 1-handles. Equivalently, it is a cyclic chain of tetrahedral 0-handles with one 1-handle per gluing, no higher-index interior simplices. Its boundary is a 7-vertex triangulated torus with complete graph, of Császár type.

These combinatorial/manifold conclusions hold for the abstract complex. In the actual convex case it is necessarily a genuine PL embedded solid torus in K≅S³. Its core is the embedded bad dual cycle; it can in principle be knotted. **Do not infer it is unknotted, or that the complement is another solid torus.** For the other nine labels W, the complement S³ minus |K[U]| deformation retracts onto |K[W]| by normalizing the barycentric weights on W. Integral Alexander duality gives exactly H_0(K[W])=Z, H_1(K[W])=Z, H_2(K[W])=0, H_3(K[W])=0. This is valid for the real embedding and does not require the complement be an ordinary ball or solid torus.

There is also an exact cohomological obstruction to extending the saturated binary coloring on W: set b(e)=0 on genuine tight edges, 1 on other true edges. All triangles supported on W are nonbad, hence b|K[W] is a 1-cocycle. Its cohomology class is the nonzero generator of H¹(K[W];GF(2))=GF(2). Indeed δb is precisely the mod2 indicator of the seven bad triangular ridges, Poincare dual to the interior bad dual core circle in U. For a meridian loop in the complement, represented in K[W] by an edge cycle γ, bound γ by a mod2 2-chain in S³ (H_1(S³)=0). Evaluation of b on γ equals evaluation of δb on that chain, which is its mod2 intersection number with the dual core circle, namely one by linking number. So b|W cannot be a coboundary. This uses the actual embedded sphere and its dual-cell intersection, not abstract graph realizability. More generally whenever the bad dual graph consists of disjoint simple circles, b on their complement has meridional value one around each; no global binary labeling can eliminate all bad-holonomy loops without adding cuts.

The residual solid torus and common-one cases stay open; further no-safe-five geometry and exact physical realization restrictions are not yet incorporated.
