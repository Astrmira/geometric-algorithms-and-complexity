# Exact generic fission increment at every fixed ball threshold

The ordinary three-dimensional two-site fission theorem for triples applies unchanged to every threshold 2≤k≤|P|. This results in an exact count identity which separates the new contribution into old local ball traces and planar halfplane sets of an inverted projection.

Let P∪{m} be distinct general-position sites (no four coplanar, no five cospherical) in R³; m is replaced by x=m+εu,y=m−εu. For each old (k−1)-subset T⊂P use the same pointed center polyhedron D_T(m) with weak comparisons d_t(c)≤d_m(c)≤d_v(c). As before D is nonempty if and only if both T excluding m and T∪{m} are old true ball traces, by interpolating their affine sphere powers to zero at m. Every finite weak center can be perturbed strictly in the relevant rows, and any nonzero homogeneous weak center gives a strict finite center by a large displacement plus a finite affine adjustment; this remains true for arbitrary cardinality of T because the boundary sphere has at most three old tied points including m as fourth, and the boundary plane at most two old tied points including m as third. The same exact generic directional catalogue proof (finite center limit or unit recession direction, strictly positive generator dot permits a true small split) holds without any use of the value k=3.

Define:
* b_k is the total number of exact k-site ordinary ball traces.
* c_k is the number of old k-traces containing m.
* a_{k−1} is the number of active (k−1)-subsets T, those with nonempty D_T.
* p_{k−1}(u) is the number of exact (k−1)-site open halfplane traces of the orthogonal projection onto u⊥ of the inverted old points (p−m)/||p−m||², with the projected origin included in the stock and required outside the trace.

Assume u is generic relative to the finite vertex-offset and ray normals of all these D. For sufficiently small ε the exact k-traces containing zero new labels are precisely the old k-traces excluding m, count b_k−c_k. Those containing both new labels are precisely the old (k−1)-traces containing m, count c_{k−1}. Those containing one new label arise from active T. Each active T has at least one oriented realization since its nonempty pointed polyhedron has a vertex and no directional dot product is zero. Both orientations are possible if and only if some strict center lies in the plane u·(c−m)=0: interpolate two strict D centers of opposite sign, or perturb a strict D center on that plane to either side. By inversion this is exactly the planar halfplane (k−1)-trace condition with origin excluded. The one-new contribution is therefore a_{k−1}+p_{k−1}(u).

Consequently the exact difference is
\[
 b_k(P_\varepsilon)-b_k(P\cup\{m\})
   =c_{k-1}-(c_k-a_{k-1})+p_{k-1}(u).
\]
All counts are labeled finite geometric trace counts. The parenthesized deficit is nonnegative: it counts old k-traces containing m whose (k−1)-subset excluding m cannot be separately realized. The identity is valid simultaneously for finitely many thresholds by choosing a common sufficiently small ε; it does not hold for arbitrary noninfinitesimal additions without this stability condition.

For k=2, c_1=1 and a_1=c_2 since every distinct old site has an exact singleton ball. Thus the increment is exactly 1+p_1(u). For generic projected inverse stock with no coincident labels, p_1(u) is the number of projected convex hull vertices excluding origin. If projections coincide, count only hull vertices carrying exactly one label; distinct coinciding labels cannot be separated by a halfplane. This gives a precise local edge increment in the ball pair graph.

For k=3, c_2 is the old pair-graph degree of m, at most |P|. One has the elementary planar bound p_2(u)≤2N−2 for N=|P|+1 projected labeled sites. Here is a short proof independent of any asymptotic k-set estimate. Perturb the projected sites into planar general position if necessary, preserving all existing strict halfplane traces (a finite set of inequalities); it suffices to bound the perturbed count. Every exact two-set contains at least one hull vertex. Two hull vertices form a two-set only if adjacent in the hull order. If the hull has h≥4 vertices and an interior point b forms a two-set with hull vertex a, b must lie outside the convex hull of all hull vertices other than a, hence in the open ear triangle of a. Ears of nonadjacent hull vertices have disjoint interiors: the other ear lies in the convex hull after removing a. Thus b belongs to at most two ears (three pairwise-adjacent vertices cannot occur in a cycle of length h≥4). There are at most h+2(N−h)=2N−h two-sets in this case.

If h=3, each interior b may pair with at most three hull vertices, and at most one interior point pairs with all three. Indeed the straight segments between disjoint exact pairs cannot cross, because each pair is strictly separated by a line from all other sites. Three spokes from b to the hull triangle partition its interior into three triangles; another interior point c lies strictly in one (general position) and a segment to the opposite hull vertex crosses the interior of a spoke with disjoint endpoints, impossible. Thus there are at most 3+2(N−3)+1=2N−2 exact two-sets. Samples with fewer than four projected sites also satisfy this bound directly. Requiring origin excluded can only reduce the count.

In particular
\[
 b_3(P_\varepsilon)-b_3(P\cup\{m\})
 \le \deg_G(m)+p_2(u)\le3|P|.
\]
This is an exact local-increment identity plus a coarse ordinary-linear upper bound for infinitesimal fission, not a universal bound on adding an arbitrary site, and not a resolution of the leading coefficient of b3 for all geometry.

## Independent finite controls
Three literal 14-core plus m stocks, each with four distinct integer directions u and actual finite rational ε=10^-9 (raw coordinate units). For thresholds 2,3,4,5 the checker independently reconstructs all D vertices/rays and active trace pairs and the entire limiting directional trace catalogue. Across 12 physical fissions, one complete actual ball catalogue through threshold five is generated by strict four-contact sphere signs; all four exact k-catalogues match, 48 catalogue comparisons and 349440 integer sphere power signs. The separate planar angular event enumeration of the inverted projection checks the 48 common-orientation k−1 trace catalogues, 453600 integer score classifications. It tests the increment identity, including nonzero deficits c_k−a_{k−1}, not only total counts.

To replay, copy the previously archived `abc-c5-fission-near-coalescence-replay.js` as `fission-replay.js` and put this package's replay.js and controls.json beside it. Run node replay.js fission-replay.js. Mathematical helper functions are reused verbatim, removing only the old CLI driver. No sampling argument substitutes for the theorem.
