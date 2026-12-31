# A4: common tangency normals are forced by arbitrary single-copy microcluster geometry

## Theorem (generic-base single-tail replication equivalence)

Let p_1,...,p_n be a fixed finite planar base stock with positive limiting cluster masses w_i, sum one. Assume the following genericity of the base geometry: distinct points; no three collinear, no four cocircular; and for each tail i the projective angle events

    v perpendicular to d_j=p_j−p_i,
    v perpendicular to ||d_j||² d_k−||d_k||² d_j  (j,k≠i,j≠k)

are all distinct (unoriented normal lines). This is satisfied by the actual integer X28 stock: each i has the full 378 distinct events, verified exactly.

Consider any sequence of actual planar microcluster stocks C_i^{(N)} of distinct points with C_i contained in a ball about p_i of radius tending to zero, |C_i|→∞ for every i. Cluster masses tend to w_i; individual copy weights may be arbitrary nonnegative values. No assumption of collinearity, uniform spacing, common microcluster diameter, or comparable scales is imposed.

Use the following explicit disk template: an admissible covering disk contains/excludes whole clusters, except that it may contain exactly one point from one designated partial (tail) cluster and none of that tail's other copies. Thus at most one partial cluster, and that partial is exactly one isolated point. All other clusters are whole or disjoint. Suppose, for every pair of points from **different** clusters, there is such a disk of total weight ≤H+o(1) along the sequence (uniform over pairs at each N).

Then there is a coherent limiting whole-cluster certificate in the **same ordinary-pair / common-normal tangent template** of the prior X28 bank, of mass cap H: each base pair can be handled by an ordinary disk (both whole) or by a directed tangent disk omitting its tail's whole mass, where all directed disks from a given tail share one common **generic normal line direction**. Its ordinary and tangent masks are the open-cell rational masks of the preceding exact bank. In particular it is *not* enough to combine the two open-cell masks on opposite sides of a critical angular event independently at that event.

Conversely any finite such base certificate yields true sufficiently small straight clusters with many equal-weight copies, covering all different-cluster copy pairs with mass H+o(1), by the previously proved tangent translation with positive slack. If same-cluster pairs are also needed, an additional affordable disk containing each cluster wholly suffices; this theorem's necessity concerns the different-cluster pairs.

We use closed covering disks (therefore a disjoint point has strict exterior sign). For finite open disks satisfying the same coverage, first shrink their radius slightly while retaining all their included points, making every excluded point strictly exterior; the theorem is unchanged.

Thus arbitrary noncollinear or arbitrarily hierarchically scaled microclusters **cannot beat the common-normal optimum** in this single-isolated-tail template, at this generic base geometry. This is a stronger geometric necessity than merely requiring the straight-line replication used originally.

Applications: at the actual X28 base the all-normal unique critical orientation and 7-lightest-weight resistance theorem extends to this arbitrary microcluster template; for the specific positive weight vector /1228, the relaxed independent-pair 247/1228 remains unrealizable, and the coherent optimum 357/1228 is a true lower bound even allowing arbitrary tiny cluster shapes in this template (and upper via straight clusters). The theorem does **not** address disks with more than one partial cluster, partial clusters containing several points, or arbitrary base geometry/general A4. Those are genuinely different mechanisms left open.

## 1. Ordinary pairs can be decided at the base

Fix distinct base labels i,j. If along any subsequence there is an affordable template disk containing both clusters C_i,C_j wholly, an ordinary affordable base pair-circle mask exists. To see this, shrink that disk to a nested disk through chosen representatives p∈C_i,q∈C_j (concentric shrink to one boundary point, then homothetic shrink around it until the other is also on the circle). This retains strict exclusion of all previously disjoint clusters. Take a subsequential limit of its circle pencil along the converging representatives. The centers either converge finitely, giving a circle through p_i,p_j, or escape to infinity, giving a limiting halfplane bounded by the line through p_i,p_j. Every base point strictly inside the finite circle or limiting halfplane then has its full cluster inside the shrunk disk for large N, so belonged to a whole included cluster in the original disk. The possible exceptional one-point partial cluster cannot occur as such a strictly inside base point because its cardinality grows.

At a finite limit circle at most one other base point is tied on the boundary by genericity. A sufficiently small shift to the corresponding adjacent open pair-pencil interval can exclude that tied label, retaining all strict interior/exterior signs. At the infinite limit no other base point lies on the bounding line, by noncollinearity, and a large finite pencil parameter realizes the same strict signs. Enlarge the selected generic circle infinitesimally to include its pair strictly without altering other base signs. Its whole mask is a subset of the whole-included labels of the original limiting template disks, hence has mass ≤H.

This shows that if a pair has no affordable ordinary base mask in the exact open pencil list, then for all sufficiently large N no affordable covering template disk can include both clusters wholly. (Otherwise the above subsequence and finitely many whole masks would contradict the absence.) Even a singleton partial of a third cluster would be covered by this argument if both endpoint clusters were whole.

## 2. Each remaining pair has a universal tail

Consider such a base pair i,j with no ordinary affordable mask. Any disk in the supplied coverage of copies p∈C_i,q∈C_j must isolate the copy on exactly one of these two clusters, with the other cluster wholly included. Call p an available tail copy for head j if some such affordable disk isolates p in C_i and includes C_j wholly (then it serves every p-q pair with q∈C_j). Define availability symmetrically on C_j.

If i had any unavailable copy p and j any unavailable copy q, their pair could not be covered by an available template disk: neither a whole-whole disk nor a disk isolating one of the two copies is possible. Contradiction. Therefore at least one endpoint has **every copy available as the tail** for the other cluster. Orient the pair that way (if both work, choose either). Since the number of base pairs is finite, pass to a subsequence where these orientations all stabilize. For each cluster i we now have a fixed finite set of required heads J_i, and for every copy p of C_i and every j∈J_i choose an actual affordable disk D_{p,j} isolating p and containing C_j wholly.

We show that these universal-tail disks force an affordable common generic normal at i. This is the only substantive new geometric step.

## 3. Approximate support normals and angular packing

Let C=C_i, diameter δ_N→0. The centers of all D_{p,j} are bounded away from their isolated tail point p by a positive base-dependent constant. Indeed choose another tail copy q and a head copy h. If center c and radius R, since p,h are inside and q is outside,

    |h−p| ≤ |h−c|+|c−p| ≤ R+|c−p|
           < 2|c−p|+|q−p|.

Base tail/head separation has a positive finite minimum; hence |c−p|≥c0>0 uniformly for large N. For the oriented inward disk direction v=(c−p)/|c−p| and every other tail copy q,

    v·(q−p) < |q−p|²/(2|c−p|) ≤ K |q−p|²,

because ||q−c||²>R²≥||p−c||². K is a fixed finite constant for this base stock. This is an **approximate support inequality**, preserving an error quadratic in the actual distance of the two copies, not merely the macrocluster diameter. It remains useful even when individual spacings are arbitrarily tiny.

Use the usual angular projective distance on line directions, between 0 and π/2. For a fixed γ∈(0,π/2), call p dispersed if two of its chosen head-disk directions are projectively separated by at least γ. Their actual oriented angle then lies in [γ,π−γ]. Every normalized positive combination along their shorter circular arc obeys a common relaxed support inequality with K'=K/sin(γ/2): the norm of a convex combination of two unit vectors of angle ≤π−γ is at least sin(γ/2). The arc has length ≥γ. Choose a centered subarc of length exactly γ for p, all satisfying this inequality.

For two distinct dispersed copies p,q, every oriented direction v in the intersection of their chosen subarcs satisfies both

    v·(q−p)≤K'|q−p|²,  −v·(q−p)≤K'|q−p|²,

so |v·(q−p)/|q−p||≤K'δ_N. On the oriented unit circle this constraint occupies at most 4 arcsin(K'δ_N) angular length (two narrow antipodal bands). For sufficiently small δ_N it is less than γ/2. Thus two chosen γ-arcs cannot have centers at angular distance <γ/2, because then their overlap would be >γ/2. Circle packing bounds the number of dispersed copies by at most 1+4π/γ, independently of the number of actual copies and all their microscopic spacings.

Since |C_i|→∞, for every fixed γ all but boundedly many copies are nondispersed when N is large. By taking a diagonal subsequence γ→0 slowly and using compactness of the projective circle, select **two distinct actual copies p,q at each step** whose chosen disk normal lines for all required heads approach one same limiting unoriented line v_i. More explicitly, at tolerance γ partition the reference-line circle into O(1/γ) intervals; eventually there are more nondispersed copies than intervals, so two lie in the same interval, and all their chosen head normals are within γ of their respective reference. Extract their common limit. This works simultaneously for finitely many tails by subsequences. For a tail with one head dispersion is vacuous; for no heads any generic direction works.

This argument did not force the actual cluster itself to be a line, nor assume that its scaled limit has full dimension. It proves the common projective direction emerges from **universal single-copy isolation** even with hierarchical spacings/near-collinearity.

## 4. A limiting common direction yields a generic affordable normal, except for one possible boundary conflict

For a required head j, along the two chosen tail-copy disks pass to subsequences of their whole-included label masks and center radial distances (finite or infinity). The radius differs from |c−p| by at most the tail diameter because a distinct tail point is excluded. If the center radial distance has a finite limit, the disk is tangent at the base tail p_i in the limit. If it goes to infinity, divide power-distance comparisons by the radial distance to obtain the limiting halfplane through p_i.

First suppose common limiting v_i is a generic normal event cell direction. For j, v_i·d_j≠0, and choose its oriented ray towards j. Any limiting disk containing head j has center in that ray and radius entry parameter at least

    |d_j|²/(2 v_i·d_j)

if finite, or is on that ray's infinite halfplane side. The cheapest generic tangent mask occurs just beyond this entry. Every other base label in its mask is strictly inside at the entry (no coincident entry events in a generic cell) and remains inside along the nested ray. Hence those clusters must be wholly included in the actual disks for large N. Thus the generic mask (counting head and other whole clusters but not tail) has mass ≤H. This holds for all required heads with the same v_i.

If v_i is exactly a base angle event, by genericity there is just one of the following types:

- **A denominator zero for one head j.** The available limiting oriented center direction is perpendicular to d_j, with radial distance tending to infinity if head inclusion is possible. All other base labels have nonzero projection along this direction (no three collinear involving tail/head). Any base point on the positive limiting halfplane side is strictly inside the large disks; choosing the adjacent generic normal cell with the matching oriented ray approaching the perpendicular limit yields the same affordable tangent mask for j. No other head's tangent mask changes across this boundary, by distinct events, and its strict minimum inside labels are already affordable. Thus one adjacent generic cell works for all heads.

- **Equal finite entry parameter for two distinct possible heads j,k.** Their signed entry parameter lies on the same oriented ray, with v_i·d_j>0,v_i·d_k>0 after choosing its sign. All other head masks are constant across that event. For j or k, the two adjacent-cell masks differ only in whether the other tied head is fully included; all strictly earlier base labels belong to every actual limiting disk. If a chosen universal-tail disk for head j includes k wholly, both adjacent-cell j masks are subsets of its limiting whole mask and hence affordable. Likewise for k. If its actual disk excludes k, the adjacent generic cell where j enters earlier than k gives an affordable mask. Hence each individual required head has at least one affordable generic adjacent cell.

The only way there could be **no one adjacent generic cell working simultaneously for all required heads** is if j,k are both required, the affordable mask for j necessarily excludes k, and the affordable mask for k necessarily excludes j (opposite sides of the event). In that case every chosen universal-tail disk for head j on either selected copy must exclude entire cluster k, and every such disk for k must exclude entire cluster j, by the previous subset argument. We next show this boundary conflict is geometrically impossible.

## 5. Strict crossing-empty-disk obstruction eliminates the boundary loophole

Take the selected p,q copies at tail i and any actual representatives J∈C_j, K∈C_k. In the conflicting boundary case of section 4, the four actual disks D_{p,j},D_{p,k},D_{q,j},D_{q,k} each include its named pair and exclude the other two representatives: the other tail copy is excluded by single-copy isolation, and the opposite head cluster is excluded entirely.

We claim p,q,J,K form a strictly convex quadrilateral with p,q adjacent and J,K adjacent for all sufficiently large elements of the chosen subsequence (pass to another subsequence of normalized p-q directions if needed). Indeed the actual inward directions at p and q for head j both converge to the **same oriented** v_i, not opposite signs: their limiting head dot must be nonnegative, and at this finite same-ray event v_i·d_j>0, fixing the sign. The approximate-support inequalities applied to p,q in both directions imply

    v_{p,j}·(q−p)/|q−p| ≤ K|q−p|,
    v_{q,j}·(q−p)/|q−p| ≥ −K|q−p|.

Consequently any subsequential limit of the normalized tail difference is perpendicular to v_i. Since both base heads lie strictly on the positive v_i side of the tail, actual J,K lie strictly on the same side of the line pq for large N. Thus p,q are adjacent hull vertices (pq is a strict supporting side). Furthermore J and K are separate extreme vertices because p_i,p_j,p_k are a nondegenerate base triangle: p,q are both close to p_i, while each head stays close to its respective distinct triangle vertex at positive distance from the line joining the other two base vertices. This also excludes every three-point collinearity in the quadruple. Hence it is strict convex with the stated adjacent grouping.

Two of the four named pairs p-J,p-K,q-J,q-K are then the crossing diagonals of this quadrilateral. Their actual covering disks each exclude both other endpoints strictly. Shrink each such disk to a disk through its diagonal endpoints, preserving the two strict exclusions.

It is impossible that both crossing diagonals of four planar points have these strict-empty disks. Here is a direct proof in the actual Euclidean metric, avoiding any triangulation general-position assumption. Lift a planar point x to (x,||x||²). A circle-through-diagonal disk with both opposite points strictly outside gives an affine plane through the lifted diagonal endpoints strictly below the two opposite lifts. At the planar intersection o of the diagonals, affine interpolation along the first diagonal equals its plane height, and interpolation along the opposite diagonal is strictly above. The other empty disk yields the reverse strict inequality at the same o. Contradiction.

Therefore the two-head boundary conflict cannot occur in any universal-tail microcluster sequence. At each limiting event an actual adjacent open normal cell covers every required head; genericity ensures no other changing heads remain. Selecting that cell at each tail proves a coherent generic common-normal certificate of cap H.

## 6. Sufficiency in the stated template and applications

For every finite set of selected ordinary generic disk masks, take disks with strict base inclusion/exclusion. For selected tangent masks choose normal in its generic cell and center just beyond the required head entry on its ray; all non-tail base signs are strict. Replace each base site with L copies along the line perpendicular to its common normal, in a short enough segment to preserve all these finite strict signs. To serve a specified tail copy, translate the appropriate tangent disk along that line to be tangent at the copy; then enlarge its squared radius by less than the squared minimum adjacent spacing. Every other same-line copy remains outside, while all designated other clusters remain wholly included/excluded by the strict margins and sufficiently small diameter. Equal mass w_i/L per copy incurs at most max_i w_i/L additional to whole-mass H. This is precisely the earlier physical replication construction, and proves the limiting upper in this template for different-cluster pairs. Ordinary whole-cluster disks for same-cluster pairs can be added separately when available.

The necessity part is new: arbitrary microcluster shape, count-dependent curvature, multiple infinitesimal scales, and normals emerging only in the limit cannot exploit the closure of adjacent angular masks to bypass the common-normal single-tail condition. This is why one must not merely replace open normal domains by unions of neighboring masks: at a tied head boundary their simultaneous opposite exclusions are forbidden by actual Euclidean disk geometry.

The existing exact integer X28 bank meets the required genericity; its 54 critical orientations and balanced six-mask dual therefore force the previous weight resistance region for this arbitrary-microcluster single-tail template, rather than only straight-line replication. The explicit positive weight bank's independent-pair optimum 247/1228 versus coherent common-normal optimum 357/1228 likewise gives a true limiting separation for all such microcluster shapes. Neither result rules out multi-copy partial tails or disks with multiple partial clusters; the full geometric A4 remains larger.

## 7. Native exact geometric controls

The replay verifies the generic base event counts on actual integer X28 coordinates. It independently constructs strict physical near-boundary quadrilaterals with two tail points and two heads, checks their adjacency and the complete pair-circle pencil strict-empty mask classifications, and compares both possible crossing diagonals' feasibility to exact lifted interpolation heights at their true intersection. Additional controls check the approximate-support and arc-combination inequalities on genuine disk/copy geometry with finite rational parameters. The limiting angular packing, coherent direction extraction and boundary case theorem are analytical, not empirical. The native replay checks 28×378 distinct angular events, 3,276 noncollinear triples, 20,475 noncocircular base quadruples, and 1,200 strict actual near-boundary quadrilaterals at five micro-to-macro scales. Exactly 471 and 489 of the two labelled diagonals have strict-empty disks respectively, with neither feasible in the other 240 (cocircular). It checks 3,284 actual disk support cases and 19,005 positive arc combinations, totaling 84,986 exact assertions. No claim of general A4 optimality is made.
