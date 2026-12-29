# A3 | Canonical sweep conflicts localize to one forced edge; explicit insufficient-family obstruction

Followup to A3-first-contact-angular-visibility and A3-nearest-patch-proximity. Three useful results: (i) all proper crossings among canonical visible replacement edges are localized to the **same forced side and halfplane, opposite sweep directions**, so there is no conflict between distinct sides in this family; (ii) one may convexify the repair territory per individual forced side while retaining bounded-diameter connected support components O(B); (iii) nevertheless even one side can produce an unsatisfiable canonical family for specified unpaid rows. The final arbitrary-interior plane repair is not closed.

## 1. Empty wedges force side-locality of canonical crossings

For marked original helper guide xy with first F contact p on edge ab, fix w=a or b and let v be the angular-first real station as in the previous theorem. Let q be the intersection of extended ray xv with the subsegment [p,w], and define the **empty wedge** W=conv{x,p,q}. The actual segment xv is on its boundary. No actual station other than x,v lies in W: interior/earlier angle excluded by construction, additional station on xp or xv line excluded by no-three-collinear, and q=w actual only when v=w. 

The interior of W is completely free of F. Indeed a distinct F segment cannot cross guide xp (first contact) or the base p q (forced edge planarity). To enter/exit W it would need to use side xq twice, impossible for a noncollinear straight segment, or have an actual endpoint inside W, which is impossible. Endpoints x or v on that side cannot create a segment entering the interior then crossing same side again; boundary contacts p or q are either nonactual or the already covered case w=v.

Now let any F-visible actual edge f cross xv properly. Its endpoints are not x,v and hence outside W. It must enter/exit W; cannot cross the forced base p q or use the same side xq twice, so necessarily crosses the original guide xp properly. In particular an unblocked original H edge cannot cross a canonical sweep edge because H is plane.

If f itself is a canonical sweep, the same argument in its wedge shows xv crosses f's original truncated guide u p'. That guide's actual source u is outside W. It does not cross xp (both original guides in plane H); it stops at its first F contact and cannot have a contact in W interior (no F there). Therefore after crossing side xq it must terminate on base p q of W, which proves that its contacted F edge is the very same ab, approaching from the same halfplane. Contact is strictly between p and q: different proper contacts at same nonactual p impossible for a plane H with no-three-collinear, and meeting q after crossing xq would require collinearity with xq. Reversing roles shows p lies strictly in the other's swept base interval. Thus their contacts are strictly ordered along ab and their sweep directions opposite (one toward a, one toward b).

Consequences:
- Canonical candidate conflicts are wholly within an individual forced side and its chosen halfplane. All right-vs-right or left-vs-left candidates, and candidates from different forced sides/halfplanes, are pairwise noncrossing.
- If one wanted to select exactly one direction per marked guide, crossing constraints r_i versus l_j (i<j in contact order) would be forward implications r_i -> r_j. This observation by itself does not prove satisfiability or suffice for rows needing both directions.

## 2. Convexify each side's individual territory, not entire connected components

In previous notation, initial residual-endpoint/helper clusters K_i have diameters D_i and sum D_i<=B. Group all marked sources attached by first contacts to one forced edge g. Fix orientation b_g->a_g. For a short g define V_g as convex hull of its entire marked source set and actual endpoints a_g,b_g. For a long attachment g use convex hull of sources, its parent a_g and the proper contact points (artificial only geometric). Let D_g be largest D_i among incident source-clusters, choose an actual representative source in a cluster attaining it. Short V_g lies in D_g-neighborhood of its nearest edge, and its parent is within D_g of representative source. Long V_g lies in the radius-D_g ball about its parent (because parent/source and parent/contact lengths are <=D_i). Every individual canonical triangle of group g and every straight chord between its real group vertices are contained in V_g.

Enlarge the support family to all K_i plus these convex side group hulls V_g. Use the original cluster associated with the representative source as anchor for a group. If two short group hulls meet, select their nearest-edge points within their D_g respectively of intersection; the nearest-edge proximity theorem gives parent distance <=7(D_g+D_h) when unrelated, and nearest chains have parent distance <=one D by the previous argument (the second group's source is distinct from its parent and lies within D of it). Hence representative source distance <=8(D_g+D_h). If a group hull meets original K_j or a long group hull, use an actual vertex of K_j within D_j or the long representative source within 2D_h of the intersection, then the nearest-tail inequality bounds the short-edge parent distance to its nearby nearest-edge point by D_g+D_j (or D_g+2D_h). This gives at most 3D_g+2D_j or 3D_g+4D_h source separation. Two long hulls meeting, or long hull meeting K, follows by their ball-containing description. If the selected vertex happens to be the short edge's tail, its nearest distance <=the relevant original cluster diameter, same bound. After adding anchor-to-source distances, all these overlap links cost <=9(D_i+D_j) between their associated original-cluster anchors. Moreover each group shares its parent neighborhood with all its incident clusters, so the representative cluster and any incident cluster i have anchor separation <=2(D_g+D_i).

Build a graph only on the original cluster indices, with overlap and incidence links as above. There is no multiplicity charge for one cluster incident to many sides or guides. Along any simple anchor path the same 18 sum-of-D bound holds. Every V_g point lies within B+2D_g of its representative-cluster anchor, since all short-edge tails length<=B and the long hull is small. Thus **each connected component of the enlarged supports still has diameter <=20B**, as in the previous support theorem. This permits treating one entire same-side group geometrically together, not only its individual narrow patches.

This does not give disjoint convex hulls of whole connected support components, nor prove that arbitrary new edges within a group hull preserve compatibility with other groups. The earlier actual convex-hull obstruction continues to apply, so this is another intermediate, stronger geometric localization.

## 3. Explicit hard counterexample to canonical-candidate sufficiency

The much larger generic searches all found feasible plane selections; carefully conditioned near-empty-disk geometry instead yields a literal obstruction. Integer coordinates at scale 1/1000000:
\[
\begin{array}{r|rr}
0&0&0\\
1&100000000&0\\
2&-1000&1000000\\
3&3000&-1000000\\
4&-1000&2000000\\
5&10000&-2000000\\
6&-6000&1001000\\
7&4000&2001000\\
8&1000000000&1600000\\
9&-1000000000&-3000000
\end{array}
\]
Their unique nearest forest oriented parent,tail is {(2,0),(0,1),(6,2),(0,3),(7,4),(3,5),(1,8),(6,9)}. No three collinear; guides H={(2,3),(4,5)} are disjoint and both have first contact at midpoints on the forced edge (0,1) with 0 nearest 1. Source 2's target8 is F-unpaid and guide 2->3 improves it; exact squared distances to t8 are
- at 2: 1000002360001000000
- at 3: 1000000760009000000
- at 0: 1000002560000000000 (fails)
- at 1: 810002560000000000 (improves).
Source 4's target9 likewise is F-unpaid and guide 4->5 strictly improves; squared distances at 4,5,0,1 are 1000023000001000000, 1000021000100000000, 1000009000000000000 (improves), 1210009000000000000 (fails). Both guides' canonical angular candidates are exactly endpoints 0 and 1. Therefore these two specified rows require exactly candidate edges (1,2) and (0,4), which properly cross. Independent finite row-selection enumeration gives no solution, not simply a bad greedy choice.

This is **not** an all-ordered residual lower-bound family: H here does not cover every F-unpaid row. It disproves unconditional local-candidate sufficiency for fixed helper assignments or arbitrary partial H-row inventories, and shows a repair lemma must add further candidates (e.g. source-source chords) or use global all-rows assumptions. In this example a direct supplementary source-source edge (2,4) is a natural resolution for the second row, but the general simultaneous completion remains open.

## Independent replay

A3-angular-crossing-localization-replay.js and -data.json. Default replay 2,980 generic noncollinear unique-nearest banks: 10,020 angular endpoint visibility checks, 42,569 F-unpaid rows served by the selected helper stock, 61 candidate crossing pairs and 530 actual origin-pair checks of same F base/opposite sweep. Group hull independent checks: 495 banks, 454 side group hulls, 128 actual overlaps satisfying the 8(D_g+D_h) bound, 2,204 exact candidate-in-hull checks. The explicit 10-point unsatisfiable case is replayed via exact distance/orientation and exhaustive candidate selection.

Extended same script with --long: original direction-origin checking loop ran 99,239 banks, 329,592 endpoint visibility sweeps, 1,411,438 rows, 2,105 crossing candidates, 23,074 origin-pair checks, no generic unsatisfiable cases. Separate earlier sparse loop had 99,239 banks/219,652 endpoint sweeps/934,160 rows/835 crossing pairs/319,947 selection states; a denser loop had 49,611 banks, some rows all of whose candidates cross others (thus simply retain all conflict-free candidates fails) but no unsat. Results summarized in data; these samples miss the near-tangent adversarial explicit configuration and are emphatically not a theorem of sufficiency.
