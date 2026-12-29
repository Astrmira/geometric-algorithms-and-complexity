# C5 — Sharp bound on clique triple traces with two hull vertices in a tetrahedral-hull stock

This is a genuine low-hull structural theorem about actual Euclidean configurations, independent of the near-cyclic curve condition. It gives a sharp face count, not a full solution of H(16,3).

## Statement

Let P have physical convex hull a tetrahedron with its four actual hull vertices H={h_0,h_1,h_2,h_3}, and k≥1 distinct sites strictly in its interior. Assume generic spatial four-volume and lifted five-volume signs. Let F_2 be the number of original Delaunay triangles consisting of **two hull vertices and one interior site**. Equivalently these are exact three-point ball traces of that form all three of whose pairs are themselves exact (the known strict clique/contact equivalence).

Then
```
F_2 ≤ 4k+2,
```
and this holds with equality for explicit actual rational generic stocks for **every k≥1**. In particular for sixteen sites with tetrahedral hull (k=12), the sharp count is 50. The contact/clique count upper bound also extends to nongeneric positions with all other sites strictly interior by a sufficiently small generic perturbation preserving all original strict triple and pair traces. No analogous full count for path (nonclique) traces is asserted.

## 1. Pairwise radial triangle intersection table via barycentric ratios

For two distinct interior sites x,y, let λ_i(x),λ_i(y)>0 be their barycentric coordinates with respect to H, and set r_i=λ_i(y)/λ_i(x). These four ratios are pairwise distinct in general position: equality of r_i and r_j makes the determinant of x,y and the two complementary hull vertices vanish. In homogeneous barycentric coordinates it is exactly the corresponding 2×2 cross ratio minor, up to a nonzero factor. Hence we can order the four hull labels by increasing r.

For an unordered hull edge e write T_x(e)=conv({x}∪e), its radial triangle. Two actual Delaunay triangles can intersect only in their common face. For disjoint or neighboring hull edges e,f, the following barycentric calculation characterizes precisely when T_x(e),T_y(f) have a forbidden larger intersection.

### Opposite hull edges

Let e={a,b}, f={c,d} be complementary pairs. Any intersection has representations
```
α x + γ a + δ b = β y + η c + θ d,
```
where all coefficients nonnegative with each side sum one. Necessarily α,β>0: otherwise a point lies on one hull edge, which cannot lie on the other edge or on a convex combination having a strictly interior site. In barycentric coordinates, writing q=α/β, the a,b coordinates give qλ_a(x)≤λ_a(y), qλ_b(x)≤λ_b(y), whereas c,d give qλ_c(x)≥λ_c(y), qλ_d(x)≥λ_d(y). Thus
```
max_{i in f} r_i ≤ q ≤ min_{i in e} r_i.
```
Conversely if such q exists, choose positive α,β in that ratio and solve the four nonnegative residual coefficients by those coordinate differences. The equality of the two barycentric sums then permits a common positive normalization to make both sides convex combinations. Explicitly, fix β=1 initially and α=q, set γ=λ_a(y)−qλ_a(x), δ likewise, η=qλ_c(x)−λ_c(y), θ likewise; both sides have equal positive total mass. Hence intersection holds iff max_f r < min_e r in the generic case.

So for each x,y there is exactly one opposite-edge conflict: e is the pair of two largest ratios, f the two smallest.

### Hull edges sharing a vertex

Let e={a,b}, f={a,c}, leaving the fourth hull label d. An intersection other than the common label a has positive coefficients on both interior x,y; if either were zero, its missing fourth barycentric coordinates force the other to be zero, and only a can be common. Write the same equality of barycentric combinations. The d coordinate forces α/β=r_d. At b, c the residual nonnegative coefficient conditions are respectively r_d≤r_b and r_d≥r_c. Conversely if r_c≤r_d≤r_b, choose β>0 sufficiently small, α=r_d β, and solve the nonnegative b and c coefficients by these differences. The remaining coefficients of a in the two combinations can be made nonnegative because β is small, and their affine relations follow from coordinate sums. This gives a common point other than a. Thus the forbidden larger intersection is precisely
```
r_c < r_d < r_b.
```
If the hull edges are the same, the two triangles meet exactly along their shared edge (their four vertices are noncoplanar).

These formulae are actual spatial convex-hull intersection conditions, not an abstraction of score-pattern correlations.

## 2. Sharp pairwise clique support bound and global sum

Relabel the hull vertices for a fixed x,y so r_0<r_1<r_2<r_3. Among the six hull edges, the complete forbidden ordered radial edge-pair list is exactly
```
T_x(03) versus T_y(01),
T_x(13) versus T_y(01),
T_x(23) versus T_y(01),
T_x(23) versus T_y(02),
T_x(23) versus T_y(03).
```
This follows from the opposite-edge rule (the middle pair 23 versus 01) and the shared-vertex rule (the four other pairs). There are no additional forbidden intersections of two distinct radial triangles, by the exact characterizations above.

Let E_x be the subset of hull edges e for which T_x(e) is an actual Delaunay triangle, and let E_y similarly. No forbidden pair may occur between E_x and E_y. In the displayed bipartite conflict graph, x-edge23 has three neighbors y01,y02,y03; y-edge01 has three neighbors x03,x13,x23. Hence omitting edge23 from E_x and edge01 from E_y covers all five conflicts, and at least two omissions are required. Furthermore it is the **only** two-omission solution: retaining x23 would force at least three omissions on the y side, and retaining y01 forces three on the x side. Thus
```
|E_x|+|E_y| ≤ 10,
```
with equality iff E_x contains every edge except the high pair 23, and E_y every edge except the complementary low pair 01. If E_x is full (size 6), then E_y cannot use any of 01,02,03, so it has at most three edges. The symmetric full case agrees.

There can be at most two interior labels with |E|=5: for any pair of them the equality case says their missing hull edges are complementary. Three rows cannot have pairwise complementary missing edges (a fixed edge has only one complementary edge).

If any row has six, the total is at most 6+3(k−1)=3k+3≤4k+2. Otherwise at most two rows have size five, all others at most four, giving F_2=Σ_x|E_x|≤4k+2 (also for k=1). This proves the upper bound.

For arbitrary degeneracies but the same strict tetrahedral hull, if an original exact three-point trace has all its pairs exact, all those finitely many strict traces persist under sufficiently small generic perturbation while retaining hull labels and interiority. The generic upper bound therefore also applies to the number of such original clique traces. (One must not arbitrarily add diagonals of non-simplicial cells and call them true exact traces.)

## 3. Actual sharp construction for every k

Choose real r,L>0 and hull vertices on two opposite skew perpendicular edges:
```
a=(−r,0,−L), b=(r,0,−L),
c=(0,−r,L), d=(0,r,L).
```
Place k points x_i=(0,0,z_i) on the open axis, −L<z_1<⋯<z_k<L. Each is strictly inside the hull tetrahedron (equal positive halves on each skew edge with interpolating positive edge weights).

Although the axis stock has collinear points, we give explicit strict empty circumspheres through all the following nondegenerate tetrahedra:
* lower cap: {a,b,c,x_1} and {a,b,d,x_1};
* upper cap: {c,d,a,x_k} and {c,d,b,x_k};
* for each consecutive axis pair x_i,x_{i+1}, the four tetrahedra consisting of that pair and one vertex from {a,b} and one from {c,d}.

For a middle tetra, write w=(z_i+z_{i+1})/2, h=(z_{i+1}−z_i)/2. Its sphere center's z-coordinate is w from equidistance to the two axis points. If the lower-edge chosen endpoint has x-coordinate σ r and upper-edge endpoint has y-coordinate τ r, the other center coordinates u,v satisfy
```
σ u = (r²+(L+w)²−h²)/(2r) >0,
τ v = (r²+(L−w)²−h²)/(2r) >0.
```
These merely set their squared distances equal to that of the axis contacts, whose radius squared is u²+v²+h². The strict inequalities follow from the whole axis pair being interior to (−L,L), so L+w>h and L−w>h. The opposite hull endpoints are strictly farther (power difference 4r|u| or 4r|v|), and every other axis label has |z−w|>h. Thus the sphere is strictly empty except its four contacts.

For a lower cap tetra, equidistance to a,b gives u=0. Equating their squared distance with that to x_1 gives
```
w = (z_1−L)/2 − r²/(2(L+z_1)),
```
which is strictly negative and strictly below z_1. Thus all further axis labels are strictly farther in the z direction. Solving the selected upper endpoint tie gives signed center coordinate τ v=[r²+(L−w)²−(z_1−w)²]/(2r)>0 because L>z_1>w. Hence the opposite upper endpoint is strictly farther. Upper caps follow by reflection of the z-axis and interchanging the hull edges. All listed tetrahedra have nonzero volume: the axial pair and independent x/y endpoint displacements in the middle case, or one lower edge, one upper endpoint and one interior axis point in the cap case. All spheres have positive radius.

A sufficiently small arbitrary generic rational perturbation of the entire finite stock keeps every listed tetrahedron's circumsphere strictly empty (its four-row matrix stays invertible, center and power differences continuous with strict margin). Hull labels and strict interiority also persist. Every three-face of a strict empty tetra has its own strict empty-contact sphere by a small affine score perturbation at the four contacts that keeps the three chosen scores tied and puts the fourth negative. Thus these are genuine clique triple traces.

For k≥2, each x_i participates in all four crossed hull edge triangles (a,c),(a,d),(b,c),(b,d) via a neighboring-axis tetra, and x_1 additionally in edge ab, x_k additionally in cd via the caps. This yields 4k+2 distinct radial clique traces. For k=1 the four cap tetrahedra give all six hull edges with its unique interior point, again 4k+2. The upper bound shows exact sharpness after the small generic perturbation.

## 4. Additional nonclique low-hull consequences

For actual ordinary exact triples T consisting of one interior x and two hull vertices, let M_x be the set of the corresponding hull edges. Opposite-edge intersection from Section 1 prohibits two such disjoint actual triples simultaneously, without either requiring all three pairs exact. Thus for any x≠y at least the high-pair completion at x or the low-pair completion at y is missing; at most one row M_x is full. Consequently the total of **all** two-hull exact triples (clique plus path) is at most 5k+1. This is a necessary bound only and is not claimed sharp.

A missing exact pair between a hull vertex v and interior x can have at most two of the other three hull vertices as triple completions. Indeed three completions would saturate the known C5 missing-pair lemma and require the open segment vx to pierce the triangle of those other three vertices. That triangle is the opposite physical face with barycentric coordinate at v equal zero, whereas the whole segment vx has that coordinate strictly positive, contradiction. Every nonclique exact triple with two hull vertices is an induced two-edge path whose unique missing pair is hull-inner (the two hull labels are always an exact hull edge). Therefore if q is the number of missing hull-inner exact pairs,
```
# all two-hull exact triples ≤ min(5k+1, 4k+2+2q).
```
These bounds preserve the distinction between unrestricted path traces and Delaunay clique triangles.

If some interior point has all six possible two-hull **clique** triangles, these six radial faces split the physical tetrahedron into four tetrahedral cells with apex x and base one hull face. Every other interior point y lies strictly in one cell (no-four-coplanar). All existing radial faces are part of the Delaunay subdivision, hence a Delaunay edge from y to the hull vertex opposite that cell cannot cross its boundary; such a pair is missing. More generally any subset of radial faces of one x removes the corresponding adjacency edges of the K4 dual of its four tetrahedral star cells. The connected components form geometric regions; any actual Delaunay simplex with a vertex strictly in one region must stay in that region (relative intersections with prescribed faces are only shared faces), so its accessible hull-edge triangles use only hull edges belonging to that region. This is another structural necessary condition, not an ordinary path-trace statement.

## 5. Exact independent controls

input.json includes integer-scaled small generic perturbations of the explicit axis construction for k=1,2,3,4,6,8,12, with all target strict tetrahedra and complete real exact pair/triple inventories. The underlying integer hull uses r=3, L=k+2, z_i=2i−k−1; strictly positive scaling by 10^30 and bounded deterministic integer jitters produced generic physical points. The independent checker audit.js validates every target sphere already on the unperturbed degenerate axis stock by direct rational Cramer comparison, then enumerates all four-contact spheres of the generic sample, checks strict pair/triple witnesses including radius positivity, compares all actual Delaunay tetrahedra and counts all real two-hull triangle faces. It also enumerates the entire 6×6 geometric conflict matrix and the 4,096 possible support-mask pairs, verifying unique maximum sum 10 and full-row opposite bound three.

The real sharp counts for the seven stocks are 6,10,14,18,26,34,50 respectively (exact F_2=4k+2). Delaunay tetra counts are 4k in these stocks; the full coordinate and trace inventories are preserved. Across stocks the independent audit gives 1,672 unperturbed target-sphere strict power checks, 38,080 generic raw power comparisons and 7,091 strict pair/triple witness signs. At k=12 (sixteen points) the true clique-hull-edge count 50 is attained; no claim that this construction hits every five-set is made.

**Scope:** this is a sharp geometric low-hull count of actual two-hull Delaunay/clique triple faces, with explicit sphere-realizable configurations and independent exact controls. The secondary bounds for all ordinary two-hull triples are necessary only. The unrestricted H(16,3) question remains open.
