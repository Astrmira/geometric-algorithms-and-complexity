# Cofacial rigidity attribution and its rank-one parabolic analogue

## 1. Literature attribution: the abstract clique concentration is known

The combinatorial clique structure underlying our earlier complete weak Euclidean Delaunay classification is not a claim of new graph-theoretic priority. It follows directly from Chen, Grigni and Papadimitriou, *Planar Map Graphs*, STOC 1998, author PDF https://www.cs.emory.edu/~mic/papers/13.pdf, Section 2.2, Theorem 3 (PDF page 4); full paper *Map Graphs*, J. ACM 49 (2002), 127–138, https://doi.org/10.1145/506147.506148, Theorem 3.1. They classify clique representations in a planar bipartite incidence witness into the one-witness case, one-witness-with-one-exception case, three-witness case where every clique vertex is incident to at least two of the three, and the small planar case (size at most four). Their names are pizza, pizza-with-crust, hamantasch, and rice-ball. This is a summary of the published structural theorem, not a claimed proof of it or of any cyclic-coloring conjecture.

To connect it precisely, take any planar straight-line convex subdivision of a stock in affine GP (no three collinear), with every site a subdivision vertex. Place one witness point in each bounded face and connect it within that face to all its boundary vertices. These radial segments form a planar bipartite graph, so the graph whose vertices are the stock and whose edges are cofacial pairs is a map graph by the half-square characterization in the same paper. Restricting to any clique retains this planar witness. Any two convex faces share at most two vertices (a shared edge; GP excludes subdivided collinear boundaries). In the three-witness representation above every clique vertex belongs to at least two of the three face sets, so there can be at most six such vertices in total, because the sum of the three pairwise intersections is at most six. Consequently any cofacial clique of size at least seven (or of size five, for which the three-witness case is excluded) has at least all but one of its vertices on one face.

In particular if D is the largest bounded face size, the exact maximum possible cofacial clique size is D+1 for D>=5, 6 for D=4, and 4 for D=3. The upper bounds are immediate from the preceding published classification and planarity in the triangular case; examples of all three cases are the previously constructed D circle sites plus exterior apex, the three-quad six-site annulus, and a planar K4 triangulation. This is a direct geometric specialization of existing map-graph structure, not a new abstract clique theorem. The independent Euler-budget proof in our earlier weak-Delaunay packet remains mathematically valid and additionally makes the exact physical annular cell structure and near-conformal applications transparent.

This attribution does NOT close the cyclic chromatic numbers conjectured by Borodin or Plummer–Toft: the clique bound is not a coloring upper bound. Any conjecture on chromatic number must be stated separately. The direct primary related reference for Plummer–Toft is *Cyclic coloration of 3-polytopes*, J. Graph Theory 11 (1987), 507–515, https://doi.org/10.1002/jgt.3190110407.

## 2. The same physical rigidity for the rank-one quadratic lift

Consider a stock in the plane with coordinates (t,y), satisfying no three collinear and with pairwise distinct t coordinates. Fix the singular positive semidefinite quadratic part Q_0=diag(1,0), so a weak support through a pair is

    f(t,y)=t²+a t+b y+c >=0

at every site, with the two designated endpoints zero. This is a weak rank-one support model, not a literal positive-radius SPD ellipse at the limiting metric.

Lift each stock site to (t,y,t²). Every site is a lower vertex: the tangent support (t-t_i)² is zero at precisely that site's t coordinate, strictly positive at all other sites. The lower convex hull therefore projects to a convex subdivision of the complete planar hull with all sites as vertices. A weak pair lies on some common bounded cell of this subdivision, by the same supporting-plane reasoning as for Delaunay circles. Conversely cofacial vertices have a common weak support. Every bounded maximal cell with at least three vertices has b!=0: a form t²+a t+c has at most two distinct zeros in t. Its boundary sites thus lie on a nondegenerate parabola y=-(t²+a t+c)/b, all sharing the same vertical parabolic axis. Distinct support parabolas intersect at most twice (their quadratic polynomial difference has at most two distinct roots); cells have the same geometric intersection property as before.

Consequently the complete-weak classification carries over: for n>=7 (and n=5), every weak pair exists iff either all sites are on one support parabola, or n-1 are on one such parabola with one other apex on its strict positive side and seeing every vertex of their convex polygon. For the necessity use the clique concentration above, or apply the preceding self-contained subdivision budget argument: it only needs convex subdivision, GP, all vertices included, and cofacial completeness. If hull size>=4, every convex quadruple has two crossing weak segments; crossing implies same cell (or directly use affine cancellation with common t²), so all hull vertices are in the same parabolic face. An interior site would have strictly negative f by convexity in t on a nontrivial convex combination of hull vertices with distinct t. Thus the physical geometry is the same. The possible n=6 extra configuration is a ring of three four-vertex parabolic cells plus one triangle.

For the converse of the apex case, let F denote the empty support parabola cell and f_F its weak support. Let A outside with f_F(A)>0 and all polygon vertices visible. For each visible boundary edge uv, the plane through lifted A,u,v gives a support f with quadratic t² and affine part determined uniquely (three planar sites noncollinear). The affine difference f-f_F vanishes on uv and equals -f_F(A)<0 at A. All other F sites are on the opposite side of uv from A, so their differences are strictly positive, giving an empty fan triangle. Thus all A pairs are weak, and all F pairs share the same parabolic support. This gives an exact parabolic analogue, including genuine rational apex examples.

## 3. A physical rank-one annulus exception and collinear near-conformal degeneration

The exceptional six-site pattern also really exists for the rank-one model. Take three rays from the origin in directions v_1=(1,0), v_2=(-1,1), v_3=(-1,-1). On each choose inner and outer positive distances r_j<R_j (the directions need not be unit), so their first-coordinate endpoint product is a common positive constant k. Here all first components have magnitude one; choose k=1, for instance radii (1/2,2), (1/3,3), (1/4,4), respectively. The six literal stock points are

    (1/2,0), (2,0),
    (-1/3,1/3), (-3,3),
    (-1/4,-1/4), (-4,-4).

Their first coordinates are all distinct and no three are collinear (checked independently). For each pair of rays j,k, choose the linear form l satisfying

    l(v_j)=-(r_j+R_j),  l(v_k)=-(r_k+R_k).

Then f(t,y)=t²+l(t,y)+1 vanishes at both radial sites on each selected ray, since along a ray it is the monic quadratic in its radial parameter with roots r_j,R_j. The remaining ray has l(v_l)>0 because a strictly positive linear combination of v_1,v_2,v_3 equals zero and both selected values are negative. Hence both remaining stock sites are strictly positive under f. These three four-point support cells are genuine empty parabolic trapezoid-like quadrilaterals. The central triangle fills the hole; the exact lower-facet replay gives cell sizes 4,4,4,3. Every pair appears in one of them. No five sites lie in one support parabola, as independently witnessed by the largest cell being only four.

Importantly this rank-one pattern can be realized as an exact **collinear degeneration with two ordinary SPD metrics tending to one Euclidean metric**. Apply A_s=diag(1,s²) to the six sites, and use the two actual physical metrics

    Q_+(s)=[[1,s],[s,1]],  Q_-(s)=[[1,-s],[-s,1]], 0<s<1.

They are SPD and all converge to I as s→0. Their pullbacks to the original nondegenerate stock are

    A_s^T Q_± A_s = [[1,±s³],[±s³,s^4]],

which both converge to Q_0=diag(1,0).

For each rank-one cyclic-parabolic quadrilateral, its unique affine Radon circuit weights annihilate 1,t,y and hence t² because y is a quadratic function of t with nonzero leading coefficient on that cell. They cannot annihilate t³ as well: four distinct t values make the Vandermonde system for 1,t,t²,t³ nonsingular. The signed off-diagonal second-moment circuit entry is proportional to sum w_i t_i y_i, which equals the parabola's nonzero leading coefficient times sum w_i t_i³, hence is nonzero. The rank-one circuit value for t² vanishes, and therefore its sign under the two pullback metrics is governed by opposite ±s³ off-diagonal terms, dominating the O(s^4) last-coordinate term for all sufficiently small s. The two metrics pick opposite diagonal triangulations of each quad.

All other stock sites remain strictly outside the small-metric perturbations of the original support triangles, by continuous affine interpolation on noncollinear triples and finite strict margins. As before each edge of a triangle with one remaining boundary vertex can be made into a strict pair by an affine correction keeping its endpoints at zero and raising the third site slightly. The union of the two metrics consequently covers all 15 ordinary strict pairs, for sufficiently small s. This construction is an actual SPD result even though the limiting rank-one subdivision itself is singular.

The example is a scoped illustration of a parabolic blow-up mechanism; it does not improve the already known near-Euclidean six-site two-metric infimum, and does not evade the original seven-/eight-site bounds. It shows why degenerate limit arguments must allow a rank-one parabolic subdivision, rather than only finite Euclidean circles.

## 4. Exact controls

The checker enumerates all supporting affine planes of triples for the literal rank-one quadratic height t² and independently tests all weak pairs by the affine-coefficient feasibility inequalities, requiring the same pair graph. It checks GP and distinct t, all-parabola stocks, parabola-plus-visible-apex stocks through n=17, and the six-site exceptional pattern. For the latter it additionally checks every literal strict pair in both physical near-I metrics at s=1/10,1/100,1/10000, verifying complete union each time. These are exact rational tests.

This note adds the rank-one physical geometry and collinear degeneration application, and records the required prior map-graph attribution for the abstract clique concentration. Run `python3 check.py`.
