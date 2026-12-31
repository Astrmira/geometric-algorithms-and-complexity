# C2: near-planarity inverse theorem from truncated actual power cells

This new inverse statement is deterministic, precision-free and works at arbitrary heavy threshold. It combines a refined positive-facet version of c2_sparse_power_adjacency_net_criterion with a fat-cell packing argument and an elementary robust-hull erosion lemma. The conclusion is relative to each **actual query radius**, not to an unrelated global stock scale.

## 1. Positive active facets and actual truncated cells

For a finite selected ball bank with genuine strict power-cell witnesses inside their own balls, write
\[
 P_i=\{x:F_i(x)\ge F_j(x)\ \forall j\},\qquad
 T_i=P_i\cap\overline B_i,                                      \tag{1}
\]
where F_i(x)=r_i^2-||x-c_i||² is the actual positive-inside power and \bar B_i is the actual closed radius-r_i ball. Each T_i is a compact full-dimensional convex body: a strict power winner point inside the open radius-r_i ball has an open neighborhood in both sets. Their interiors are pairwise disjoint because the interiors of the distinct full-dimensional P_i are disjoint.

Refine the earlier actual facet-neighbor graph to keep only **positive facets**: actual neighbors P_i,P_j share a genuine facet and some point on that facet has F_i=F_j>0. Its relative interior also has such a point by positivity and density, and we may choose it with strict dominance against all other scores (the exact unique neighbor argument from c2_sparse_power_adjacency_net_criterion). Such an edge persists after deleting any other rows. One may further retain only productive edges with an actual common physical hit on the stock; that property also persists.

The charge inequality still holds on just these positive and productive edges:
\[
                \sum_i s_i\le W+2\sum_{ij\in E_+}
                                        w(I_i\cap I_j).        \tag{2}
\]
Here rows may have variable weighted hit sizes s_i, total stock weight W, and E_+ denotes the positive facet graph (unproductive edges have zero overlap and may be omitted). To prove this let p in I_i be a hit not owned by i under any fixed tie-breaking of maximum true power. If p lies on the closed cell boundary, some actual active facet neighbor j has F_j(p)=F_i(p)>0, so the edge is positive and cohit. If p is outside P_i, start at a strict interior winner u_i lying in the true open ball B_i. Move along the segment from u_i to p. It stays entirely inside B_i by strict convex open-ball membership. At its first exit from P_i, there exists a facet-defining inequality against a genuine neighbor j which is positive at u_i, zero at that exit point and strictly negative at p. This follows from the exact irredundant facet halfspace representation of the full-dimensional polyhedron: an inequality first tight before the segment endpoint has negative value at that endpoint. Consequently F_j(p)>F_i(p)>0 and at the exit point both powers equal a strictly positive value. Even if the exit is a lower-dimensional face, the corresponding neighbor's facet contains it and has a nearby relative-interior point of positive common power. Thus the charge is to a positive, genuinely cohit facet. Owned labels charge only once, with physical label weight, giving (2).

Every positive edge in (1) is a touching pair of the compact bodies T_i,T_j: the common positive point is in both closed power cells and in both true balls. We do not count untruncated power-cell neighbors whose common facet lies entirely outside both balls.

## 2. Packing touch graphs of fat clipped cells

A compact full-dimensional convex body of diameter d is called Lambda-fat here when it contains a closed Euclidean ball of radius at least d/Lambda (thus Lambda>=2 is the relevant range). For any finite collection of pairwise interior-disjoint such bodies in R^3, their touching-pair graph has at most
\[
                             C_{\rm pack}\Lambda^3 m          \tag{3}
\]
edges, for an absolute constant.

For a self-contained proof orient each touching edge from the smaller-diameter body A to the larger B (break equal diameter ties). Put d=d_A>0 and take x in their nonempty intersection. Let B contain a ball with center c_B and radius r_B>=d_B/Lambda. Since B is convex, the homothetic ball
\[
 \{\,x+(d/d_B)(y-x):\|y-c_B\|\le r_B\,\}
\]
lies inside B. It has radius >=d/Lambda, and its center is within d of x, since ||c_B-x||<=d_B. Fix an anchor x_A in A; all such centers for outneighbors B lie within 2d of x_A. The interiors of the homothetic balls (or concentric smaller balls of radius d/Lambda) are pairwise disjoint, since they are interiors of subsets of the distinct interior-disjoint bodies B. They all lie in the ball of radius 3d about x_A. The ordinary volume ratio gives at most (3Lambda)^3 outneighbors of A. Summing proves (3), for example with C_pack=27. This includes arbitrary sizes, corner contacts, and zero contact area. No angle-separation or comparable-diameter assumption is needed.

Consequently the sparse-power-graph criterion can be used on subfamilies with uniformly fat truncated cells (1) even if their full, unbounded power diagrams have many facet adjacencies outside the actual balls. The crucial assumption is fatness of the clipped power regions, **not** fatness of the original query balls (which is automatic).

## 3. A fat-robust-core gate and its small net

Fix 0<rho<=1/4. Let W be total positive physical site weight and r>0 the weight threshold; R=W/r. The query repertoire can be arbitrary. For an actual heavy ball B of real radius r_B>0 and true hit set I of weight s>=r, use the robust hit hull
\[
 K(I)=\bigcap_{\substack{D\subseteq I\\w(D)\le\zeta s}}
                  \operatorname{conv}(I\setminus D),\qquad
 D_\rho=216\rho^{-3}+1,\qquad
                         \zeta=1/(8D_\rho).                    \tag{4}
\]
Here D is a finite physical-label deletion set, not a geometric disk. A row is a **fat-core row** if K(I) contains a closed Euclidean ball of radius rho r_B. The condition is for that actual query representation, including its actual radius. Helly as before makes K(I) nonempty since 4zeta<1 and any four removed subsets have union weight <=4zeta s<s.

All fat-core rows admit a common hitting set of size
\[
                         O\bigl(R\,\rho^{-3}\ln(2/\rho)\bigr). \tag{5}
\]
To prove it choose one actual fat-core witness for each distinct trace that has any fat-core representation in the allowed repertoire. This finite choice suffices to hit **every** original fat-core ball, including other geometric realizations of the same trace.

Greedily process these traces in nondecreasing true weight s, keeping a row iff it has overlap weight <=zeta times the smaller row weight with every previously kept row. Equivalently a skipped row has overlap >zeta times some earlier smaller representative's actual weight. For any kept subfamily, each comparison removes <=zeta s_i labels of row i in weight. Thus its robust hull K(I_i) in (4) lies in the strict actual cell against all those comparisons, and inside its own true open ball. In particular the clipped region T_i from (1) contains the given rho r_i inner ball and has diameter at most 2r_i. It is (2/rho)-fat. The same property holds in every induced subfamily of the kept bank: its cells enlarge upon deletion, and the original fixed fat robust core still lies inside its own true ball and its new strict cell.

By (3), any such induced actual positive facet graph has at most 27(2/rho)^3 times its number of cells, bounded by D_rho times that count. Edge persistence and the actual overlap charge (2) therefore give the same exact weighted layer-cake estimate as the sparse adjacency criterion:
\[
 \sum_i s_i\le W+2\zeta
             \sum_{ij\in E_+}\min(s_i,s_j)
       \le W+2\zeta D_\rho\sum_i s_i
       \le W+\tfrac14\sum_i s_i .
\tag{6}
\]
Hence the kept bank has total weight-sum <=4W/3 and at most 4R/3 rows. Repair each kept A by a generic weighted VC net on its own physical hit stock at **relative threshold zeta**. Such a net has size O(zeta^{-1} ln(2+1/zeta)), or all its labels if fewer. It hits every skipped row whose actual intersection with A has weight >zeta w(A), and also A itself. Sum over the kept representatives, obtaining (5). No query is shrunk or moved, and no equality of actual row sizes is assumed. Weighted generic VC nets follow by the usual finite rational-replication argument preserving the finite true traces, as in the earlier criterion.

This argument requires fat clipped cells only for the selected relatively separated pack; it does not assume a geometry-wide uniform fatness condition for arbitrary high-overlap subfamilies of fat-core rows.

## 4. Nonfat robust cores force almost all hit labels into a thin actual-scale slab

For a nonfat heavy row, the intersection K(I) in (4) contains no closed ball of radius rho r_B. For any closed convex set C, the erosion
\[
            C\ominus h\overline B_1
              =\{x:x+h\overline B_1\subseteq C\}
\]
is closed convex, possibly empty. Erosion commutes with finite intersections. Therefore the eroded convex hull family of (4) has empty intersection at h=rho r_B. Helly in dimension three gives <=4 deletion sets D_j of weight <=zeta s whose eroded hulls already have empty intersection. This includes the case one constituent erosion is empty.

Put U=union D_j. The remaining true hit stock has total weight at least (1-4zeta)s, positive, and its convex hull C is contained in the intersection of those at most four un-eroded hulls. If C contained a radius-rho r_B closed ball, its center would lie in all those erosions, contradiction. Thus the compact convex hull C has inradius <rho r_B. If C is lower-dimensional, it lies in a slab of zero width. Otherwise a self-contained width bound gives a slab of width <8rho r_B:
choose a maximal-volume tetrahedron T inside C (exists by compactness, positive volume). In its barycentric coordinates every x in C has |lambda_i(x)|<=1, since replacing vertex i by x multiplies the absolute tetrahedron volume by |lambda_i|. The largest triangular face of T has area at least one fourth of the total surface area S_T, so its corresponding altitude h_i=3 Vol(T)/area_i is at most 4 r_T, where r_T=3 Vol(T)/S_T is the tetrahedron inradius. The variation of lambda_i along the unit normal to that face is 1/h_i. Hence the width of C in that direction is at most 2h_i<=8r_T<=8 inradius(C)<8rho r_B. This proves the slab bound without a regularity or position assumption on the original labels.

Combining (5) and this geometric argument gives:

**Precision-free slab inverse theorem.** For each rho in (0,1/4], one can select O(R rho^{-3} ln(2/rho)) physical labels so that every remaining actual allowed heavy ball B, of true radius r_B, has all but at most O(rho³ s) of its actual hit weight in a single slab of width at most 8rho r_B, where s is its own actual total hit weight. This holds for all arbitrary real sites, variable heavy row sizes, arbitrary real radii and weighted stock. No numeric coordinate complexity appears.

For any fixed 0<a<1/3, take rho=(ln(2+R))^{-a} for sufficiently large R (cap it at 1/4 for bounded R). The net cost is
\[
       O(R(\ln R)^{3a}\ln\ln R)=o(R\ln R),
\]
while every remaining actual row has at most O(s/(\ln R)^{3a}) exceptional hit weight and slab width O(r_B/(\ln R)^a). Thus a full-logarithmic hard family necessarily has almost all hits near a row-dependent thin slab relative to that row's actual ball radius. The dependence on actual radius is essential; a huge ball may make this statement weak compared with the overall stock diameter. This is not automatically a common plane-support condition on the full stock.

## 5. Optional actual-circle consequence for the unweighted metric model

We can combine the slab theorem with the existing independent deep-hit lemma in main paper/geometric-transversals/chapters/11-contacts.tex, Proposition "outsiders" (only its deep-hit branch). That proposition gives a common net of size O((N/m)(1+ln(1/(eta gamma)))) for actual balls with at least m deep hits failing its radial test. In particular every hit at distance less than (1-eta)r_B from the actual center fails, for 0<eta<=gamma/4, gamma<=1/2.

For unweighted threshold k>=1 take m=ceil(rho³ k), eta=rho², gamma=1/2. These choices obey the stated range for rho<=1/4. Pick one actual deep representative for each distinct heavy row admitting such a query; the main proposition applies to this finite family. It yields O(R rho^{-3} ln(2/rho)) labels, and every remaining actual heavy ball has fewer than m deep hit labels, hence fewer than rho³ k (if m=1 there are zero such hits). Combine with the slab net of §4. Then all but O(rho³ s) real hit labels of each surviving ball are both in a slab of width <=8rho r_B and in the radial shell [(1-rho²)r_B,r_B) about its actual center.

These hit labels lie within O(sqrt(rho) r_B) of a circle **on the actual query sphere** (allowing a degenerate one-point circle). Indeed put the origin at the query center and let n be the slab normal, d the signed coordinate of its middle plane. Clamp d to d' in [-r_B,r_B]. Since a retained label exists in the slab and inside the ball, |d-d'|<=4rho r_B. For every remaining shallow hit, its axial coordinate z satisfies |z-d'|<=8rho r_B. Define the true-sphere circle by plane n dot x=d', radius b0=sqrt(r_B²-d'²). If b_p is the length of the hit's orthogonal projection to n-perp, then
\[
          |b_p^2-b_0^2|\le
             \big|\|p\|^2-r_B^2\big|+|z^2-d'^2|
                         \le(2\rho^2+16\rho)r_B^2 .
\]
Thus |b_p-b0|<=C sqrt(rho) r_B. A point of the actual circle in the same azimuth (or any if b_p=0) is within C' sqrt(rho) r_B of the hit, including the degenerate tangent point case. This is an actual sphere-section circle, not an arbitrary fitting circle unrelated to the query.

At rho=(ln R)^(-a), a<1/3, the combined net is still o(R ln R), and the exceptional hit fraction tends to zero. This optional corollary uses the existing unweighted deep lemma; the core/slab theorem itself is weighted and proved here independently. Neither assertion converts the various query-dependent slabs or true circles into a common support or a full strong-net bound.


The exact companion uses genuine mixed-radius integer ball banks and actual affine facet feasibility. Eight ball rows have 18 true full-diagram facets; 2,129 exact first-exit paths and 20 actual boundary ties charge only positive common-power facets with physical cohits. Eighteen mixed-radius grid cells have certified radius-two inner balls, 66 positive contacts, 561 exact scaled-inner-ball power-halfspace checks and 46 disjoint-neighbor inner-ball packing checks. A 20-hit thin 3D hull has two explicit eroded deletion constraints, 3,060 exact tetrahedron volume comparisons and 72 maximum-volume barycentric checks; a separate actual fat row checks all 64 central-cube corner/deletion memberships. Finally 510 rational true-shallow sphere-section distance checks include 188 true tangent-point clamps, testing the actual circle estimate by exact squared inequalities. These control the geometric proof interfaces, not a finite assertion about the existence of a hard-law sample.
