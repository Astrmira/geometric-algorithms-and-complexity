# C6: facet counting on common-origin rays, without radial-scale separation

## Statement
Let X be n distinct sites in R³, lying on q nonempty open rays from some common origin O, with O also allowed as one additional site. Radial distances on every ray and the ray directions are completely arbitrary. Assume the following convex hull is full-dimensional in R⁴: inverse-stereographically map the physical sites to S³, in a chart omitting pole P, and optionally include P as one more vertex. Write N for its number of labels (N=n or n+1). Every label is a vertex since it lies on the strictly convex sphere. Then the total number F of actual facets, including nonsimplicial facets and (if present) those through P, satisfies
\[
               F\le16qn.
\]
In particular its largest facet-independent vertex set has
\[
               \alpha \ge {3N\over16q^{1/3}}.
\]
Thus no such architecture with q=N^{o(1)} can achieve a polynomial saving in alpha. Even for polynomially many rays this improves the elementary approach of selecting alternating labels on one large ray: the factor is q^{1/3} rather than q. This is a scoped C6 method obstruction; arbitrary free 4D polytopes may require q=N. Neither a common direction curve nor any radial lexicographic spacing is assumed.

The chart's Euclidean physical origin O need not be its stereographic origin. Translate physical coordinates to make O=0; this translation induces an invertible projective map of the sphere, preserving its face supports. Equivalently apply the argument in any given chart by changing the center and scalar power variable to coordinates relative to O.

## 1. The activation stock at one power value
A sphere of center c and radius r has monic power
\[
               f(x)=\|x\|^2-2c\cdot x+S,\qquad S=\|c\|^2-r^2.
\]
Its interior is empty of the physical sites exactly when f(x)≥0 for all x. On a ray of unit direction u, with 0<t_1<...<t_a, the inequalities read
\[
               2c\cdot u\le t_i+S/t_i.
\]
For S>0, the minimum right side is attained at exactly one label unless S equals an adjacent product; label i is a minimizer exactly on its closed activation interval
\[
           [L_i,U_i]=[t_{i-1}t_i,t_it_{i+1}]
\]
with L_1=0 and U_a=∞. This follows by comparing any two terms: the difference at j minus i is (t_j−t_i)(1−S/(t_it_j)). The only ties are between adjacent indices, and the successive finite breakpoints on one ray are strictly increasing. For S≤0 only the first label minimizes. If O is a site, additionally f(O)=S≥0, and O is a contact only for S=0. Give O a formal entry time 0 and include its constraint in every snapshot.

For any nonnegative s, the snapshot consists of every label whose closed interval contains s, plus O if present. Each snapshot has at most 2q+1 sites. Every contact of a genuinely empty interior sphere at power S≥0 has its activation interval containing S (including O when appropriate). When S<0, there is no O label and every contact is a first label.

## 2. Charge each physical interior-empty facet
For completeness, write homogeneous inverse stereographic coordinates as
\[
        (2x_1,2x_2,2x_3,\|x\|^2-1,\|x\|^2+1).
\]
An affine supporting hyperplane in R⁴ with all labels on its nonnegative side pulls back to \(a\|x\|^2+b\cdot x+d\ge0\); the constant a is its evaluation at the homogeneous pole (0,0,0,1,1). Positive homogeneity denominators do not alter signs. For a>0 this is an interior-empty sphere after dividing by a, with c=−b/(2a), S=d/a. A true facet has contact homogeneous rank four. For a nonzero a, on its contacts the squared norm is an affine function of the physical coordinates, so rank four is exactly affine rank four of the physical contact rows (x,1). In particular four affinely independent physical contacts give four independent linear equations in (c,S), and the actual sphere corresponds to a vertex of the polyhedron of feasible powers
\[
           K=\{(c,S)\in\mathbb R^4:
                 2x\cdot c-S\le\|x\|^2 \text{ for every site }x\}.
\]
Its radius is strictly positive since the facet has four distinct contacts.

For each such sphere facet, choose a contact i whose entry time L_i is maximal among all its contacts, resolving ties arbitrarily; if O is charged use its formal entry time. Write s=L_i. If S≥0 then every contact's closed interval contains s: its lower endpoint is at most s, and its upper endpoint is at least S≥s. If S<0 all contacts have entry time zero, and the snapshot at zero contains all of them. Thus no actual contact is lost by keeping only the snapshot at s. In particular the charged contact and four independent equalities remain, and the actual (c,S) satisfies all kept inequalities because it satisfies *every original inequality*. Consequently (c,S) is a vertex of the four-dimensional polyhedron K_s defined by just the snapshot, on the face determined by equality for charged label i. We do NOT require the sphere to have its power in the slab around s or assume that the whole feasible region is unchanged. This charge works also at simultaneous cross-ray breakpoints, since the snapshot explicitly keeps both tied labels on every such ray.

Fix i. Every sphere charged to i is a distinct vertex of that one snapshot face. There are no duplicate charges from different spheres with the same (c,S): the normalized power fixes exactly one supporting hyperplane and hence one facet. The face is in a 3D affine hyperplane, with at most 2q other inequalities. If it is nonempty, its number of vertices is at most 4q+4. Here is an elementary finite-dimensional argument also covering unboundedness and degeneracy. Vertices of an intersection of finitely many halfspaces are finite; take a sufficiently large tetrahedron in its affine hull containing every vertex strictly inside (use an interval or triangle in smaller dimension), and intersect. The original vertices remain vertices. If the face dimension is three, the bounded polytope has at most 2q+4 facets. For a bounded 3D polytope, every vertex has degree at least three, so Euler implies v≤2f−4, yielding v≤4q+4. In dimension two there are at most 2q+3 edges/vertices, and in dimensions one or zero at most two or one. This is true even if some of the snapshot rows are redundant. Summing over the n possible charged labels gives
\[
                  F_{\mathrm{int}}\le (4q+4)n.
\]

## 3. Exterior-empty spheres and supporting planes
If the pole is included, the supporting side's evaluation at it is nonnegative, so a<0 cannot occur. If the pole is absent, an a<0 sphere facet requires all physical sites to be in its closed ball, with contacts on its boundary. A non-endpoint point on any ray is strictly interior whenever the first and last sites on that ray are in the closed ball: its squared distance to the center is strictly convex along the segment. Thus exterior contacts can occur only among first/last labels on every ray, or O. There are at most M=2q+1 such sites.

Every full-dimensional-facet hyperplane of this exterior type remains a supporting hyperplane of a facet of the endpoint substock's 4D convex hull, provided that substock has dimension four: its complete original contact set is retained and spans dimension three. If that hull has dimension exactly three, all retained contacts of any original exterior facet span the unique affine 3-flat of the substock; there is at most one such facet (the original hull is full-dimensional). If the substock has dimension smaller than three there are no such facets.

For a 4D convex polytope with M vertices the number of facets is at most M²/2. Indeed pull-triangulate its boundary using only its vertices. The resulting triangulated 3-sphere has T tetrahedra and 2T triangles (each triangle has exactly two tetrahedra). Euler gives T=E−M≤binom(M,2)−M, and each original facet contains at least one tetrahedron. This justifies the count irrespective of nonsimplicial faces. A pulling triangulation is obtained by one fixed total vertex order, recursively triangulating every face by coning its first vertex to the triangulated boundary faces not containing it; this is compatible on shared faces. It follows also in the lower-dimensional endpoint cases that
\[
      F_{\mathrm{ext}}\le (2q+1)^2/2+1\le (2q+4)n
\]
since n≥q≥1.

For a=0, the supporting inequality is a physical affine halfspace. Its contact set includes pole P if present. If physical sites on the supporting plane span affine dimension at most one, their inverse-stereographic homogeneous rows span rank at most three (parameter along the line and its square), and adjoining the pole cannot increase this above three: the pole is the common quadratic coefficient vector of the line-parameter expression (for a singleton, rank at most two with the pole). They cannot span a facet of dimension three. Hence a plane facet requires a genuine 2D face of the physical 3D convex hull. The physical stock must affinely span R³ because a physical affine plane lifts to a hyperplane containing its whole image and the pole. The physical hull therefore has at most 2n−4 faces by Euler and minimum face size three. Distinct physical supporting planes correspond to distinct lifted hyperplanes. Thus F_plane≤2n.

Combining all three counts,
\[
          F\le (6q+10)n\le16qn.
\]
Every actual facet has at least four vertices. Select each label independently with probability p=(64q)^{-1/3}; the expected selected size is pN and the expected number of wholly selected facets is at most Fp⁴≤16qNp⁴=pN/4. Deleting one selected vertex per such facet leaves a genuinely facet-independent set of expected size at least 3pN/4, so some set has size at least 3N/(16q^{1/3}). There are no assumptions of generic simpliciality, spacing, direction distinctness beyond nonempty rays, or common radial laws.

## 4. Independent exact control
The accompanying native Python replay constructs physical sites on rational ray directions, allowing simultaneous adjacent-product breakpoints, O contact, high-order cospherical degeneracy, all three facet types, and optional pole. It independently enumerates all actual S³ facets from literal homogeneous four-row cofactors and full supporting-side signs. For each interior-empty facet it computes its exact sphere power and independently enumerates the vertices of the charged snapshot via rational four-equation solving against every snapshot inequality. It checks that the actual sphere occurs, includes its four independent supports, and each charged row face obeys the three-dimensional vertex bound. It also verifies the exterior endpoint/plane claims and the total bound. No empirical result is used in the proof.
