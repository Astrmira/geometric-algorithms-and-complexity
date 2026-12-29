# Linear excess upper bound for exact three-ball traces in cyclic affine order type
_C5 single-exact-k result. P has the affine order type of the ordinary 3D moment curve, but is otherwise unrestricted, and geometrically all balls are true Euclidean balls. No assertion for arbitrary noncyclic order types._

## Statement

Let P be n>=5 distinct points of R³ in affine general position (no four coplanar, no five cospherical). Suppose there is an ordering 1,...,n in which every ordered increasing four-label affine determinant has the same sign. This is the cyclic 3-dimensional affine order type; reflect the ambient space if needed so that the determinant signs are all positive. Every point is a convex-hull vertex. Let b3(P) count its distinct exact three-site ball traces. Then
\[
 \boxed{b_3(P)\le (n-2)^2+n-4.}                         \tag{1}
\]
Together with the previously constructed actual integer family with this affine type,
\[
 (n-2)^2+\left\lfloor (n-3)/2\right\rfloor
 \ \le\ \max_{\mathrm{cyclic\ affine\ GP}\ P} b_3(P)
 \ \le\ (n-2)^2+n-4 .
\]
In particular the positive excess over the ordinary Euclidean moment-curve baseline is of exact order n within this entire affine order type, including every generic weighted-cubic-moment stock that we can physically realize. The leading coefficient of the maximal exact-three trace count is one in this subclass. The unrestricted n-point 3D ball count and H(16,3) remain open.

## 1. Net excess identity and strong missing pairs

We use the exact physical identity proved in the preceding note:
\[
 b_3=(n-2)^2+n-h+\sum_{T\ {\rm actual\ nonedge}}(u(T)-2), \tag{2}
\]
where actual nonedge means a pair that is not an exact size-two ball trace, h is the physical convex hull vertex count, and u(T) counts old labels s not in T such that deletion of s makes T a true pair. Equivalently u(T) counts actual three-ball traces consisting of T plus one label. In our affine cyclic class h=n.

For completeness, u(T)<=3: require an empty sphere through the two sites, with strict inequalities excluding all other labels. Its center lies in their perpendicular-bisector plane and every exclusion gives an affine open halfplane. Infeasibility implies an infeasible subsystem of at most three by Helly. Every deletion restoring feasibility must remove an element of that subsystem. Here an exact pair trace is equivalent to an exposed edge of the augmented convex paraboloid lift W=(1,p,||p||²) plus north N=(0,0,0,0,1), with north not in the edge, hence to such an empty sphere through both. To see the exposed-edge assertion, a strict separating functional of the pair can be interpolated in a common positive affine chart with an exposing functional for whichever pair vertex initially has smaller score in the chosen inside orientation, until the two scores tie; that vertex stays ahead of every outside label, including north. Equivalently use the face-edge property for size-two strict sets of convex vertices. Normalize the resulting zero-at-pair positive-outside functional by its positive north coefficient. This is a true monic sphere. Conversely its two contacts give an exact pair (make strict by a small expansion). Therefore the graph of true pairs is precisely the geometric Delaunay triangulation's edge graph.

Call T strong if it is an actual nonedge and u(T)=3. All positive contributions in (2) are +1 from strong pairs. Missing pairs with u=2 contribute zero and u<=1 contribute at most -1.

Assume first n>=6. Let W be the uniform rank5 augmented physical lift. The dependency-section simple polytope for a missing pair T has dimension n−5 and at most n−1 outside inequalities. Each outside label s is an unlocker iff its inequality never becomes equality on the polytope: deleting s eliminates all nonnegative outside dependencies precisely when the corresponding equality face is empty. Because the polytope is simple and full-dimensional, all nonredundant inequalities are facets. A strong pair has three such outside labels, all old. There can be at most three outside unlockers total when n−5>=1, since every bounded polytope of positive dimension D has at least D+1 facets. Thus north is not an extra unlocker, T remains missing in the signed old lift, and the section is a simplex with exactly n−4 facets. Write S for its three old mandatory blocker labels.

At every vertex of a D-simplex exactly D of its D+1 facet coordinates vanish. Therefore the nonzero dependency support is T∪S∪{j}, for every possible remaining outside label j, including north. The signs of this dependency are negative on T, positive on S and j. In particular at j=north, restricting to the first four homogeneous physical coordinates gives the unique affine circuit on the five old labels K=T∪S. In cyclic affine order the Radon sign pattern on five increasing labels alternates +,-,+,-,+, with the smaller side occupying the second and fourth positions (zero-based positions 1,3). Hence write
\[
 K=(x,v,y,w,z),\quad x<v<y<w<z,\quad T=\{v,w\},\quad S=\{x,y,z\}.
\]
The third label y is the **middle blocker** of this strong pair. The signs show segment vw crosses triangle xyz in their relative interiors. The lifted determinant of K in increasing order is negative: expanding on the last column gives the sum of physical squared norms times the alternating signed four-minors (+ at positions 0,2,4); the positive coefficient of north is exactly minus this sum up to a positive scale. For any other five old labels in increasing order, the same calculation says a negative lifted determinant is a strict obstruction to the pair at positions 1,3 by the three other labels. Indeed the lifted dependency with positive north coefficient contradicts a functional positive on north and the three blockers and strictly negative on the pair. This is the actual monic-ball obstruction, not an arbitrary hyperplane one.

We also need two true tetrahedra for a strong pair. Let F be the linear functional on W vanishing on S∪{v}. For each external j including N, the dependence above implies \(\lambda_w F(w)+\lambda_j F(j)=0\) with opposite strict signs. Thus all F(j) have the same sign as F(w), and since W is uniform, all are nonzero. Choosing F(N)>0 makes all outside labels positive. Hence S∪{v} is a true empty-sphere Delaunay tetrahedron. The same holds for S∪{w}. Their triangular faces used below are therefore actual faces of a common geometric triangulation.

### Replacement-minor rule

For external old label j not in K, consider its lifted affine-basis coefficients with respect to the five basis rows K. Their signs are + on T, − on S, since \(\beta_i=-\lambda_i/\lambda_j\). Number the K positions r=0,...,4, and let ell be the number of K labels smaller than j (the gap number between 0 and 5). Replacing row r by j changes the unreordered determinant by the factor beta_r. Reordering into increasing label order takes ell−1−r swaps if j is above the removed label, or r−ell swaps if it is below. Since det K is negative and sign beta_r=(-1)^(r+1), the sign of the sorted replacement determinant is exactly
\[
 \operatorname{sgn}\det(K-r+j)=
 \begin{cases}
 (-1)^{\ell-1},& K_r<j,\\
 (-1)^\ell,& j<K_r.
 \end{cases}                                           \tag{3}
\]
In particular every negative replacement circuit in what follows is an explicit actual obstruction triangle for its alternating pair. No appeal to arbitrary realizability of a sign pattern is needed.

For n=5 the same final bound (1) follows directly from b3<=C(5,3)=10=(5−2)²+1. The remainder works for n>=6.

## 2. X-property in the actual physical triangulation; direct geometric proof

The true-pair graph G is the edge graph of the geometric Delaunay triangulation of P (positive north oriented empty spheres, as above), not the graph of arbitrary order-two sign patterns without that orientation. Under the cyclic affine order type, the convex hull has the combinatorics of C(n,3), and every increasing five labels have the alternating Radon partition of two vs three. The following X-property of the edge graph holds for every true geometric triangulation:
\[
 \{a,c\},\,\{b,d\}\in E(G),\quad a<b<c<d
       \quad\Longrightarrow\quad\{a,d\}\in E(G).      \tag{4}
\]
This is precisely the persistent-graph property in Froese–Renken, *Persistent Graphs and Cyclic Polytope Triangulations*, Combinatorica 41 (2021), DOI 10.1007/s00493-020-4369-5, arXiv:1911.05012v2, Lemmas 1.4 and 2.2. We give the direct argument in the actual physical geometry, which shows that no exact moment-curve metric is required.

The hull of any subsequence with the cyclic affine order type has every edge incident with its first/last vertex, and has all consecutive edges (e.g. from the alternating signs of the sorted four-point determinants, or Gale evenness). For an internal triangulation edge v,x (neither a consecutive boundary edge nor meeting an outer endpoint), some incident tetrahedron has a third label a<v. Otherwise among the vertices of all tetrahedra incident to v,x, v would be the first; its pair with x would be a hull edge in that subconfiguration, so a supporting plane through v,x contains the entire star on one side. But the star covers a full small neighborhood of an interior point of an internal edge, contradiction. The triangle {a,v,x} is thus a triangulation face.

Suppose (4) fails and choose a lexicographically minimal quadruple u<v<w<x with edges u,w and v,x but missing u,x. Endpoints of the full order are universal, so v,x is an internal edge. Choose a<v with triangle {a,v,x} in the triangulation as just established. If u<a<v, then (u,a,w,x) is an earlier counterexample because edge a,x is present. Hence a<=u. If a=u, the triangle gives edge u,x, impossible. If a<u, the alternating tuple a<u<v<w<x forces the relative interiors of triangle {a,v,x} and edge {u,w} to intersect by the cyclic physical Radon partition. Both are faces of the geometric triangulation, disjoint in labels, also impossible. This proves (4) directly, for any realization with the stated affine determinant signs.

In particular a missing pair p<q has at most one common neighbor in the index interval (p,q): if y1<y2 are two, edges p,y2 and y1,q are the crossing edges in (4). This is crucial for injectivity of the charge below.

## 3. Order and uniqueness within a middle-blocker group

For a strong pair (v,w), K=(x,v,y,w,z) as above, both v and w are graph neighbors of y by the true tetrahedra. Also x is the last neighbor of y below v. Indeed x itself is adjacent to y. If x<r<v, r external in gap ell=1, replace w (an upper K label) by r in (3). The determinant for {x,r,v,y,z} is negative; its alternating pair (r,y) is blocked. So there is no closer predecessor neighbor of y. Symmetrically z is the first neighbor of y above w: if w<r<z (gap 4), replace v (a lower K label), giving the negative five-set {x,y,w,r,z}, which blocks (y,r).

Fix y, and consider the strong pairs with this middle blocker. Write two as T_1=(v_1,w_1), K_1=(x_1,v_1,y,w_1,z_1), and T_2=(v_2,w_2), K_2=(x_2,v_2,y,w_2,z_2).

**Distinct left endpoints.** If v_1=v_2 and w_1<w_2, insert external w_1 into gap 3 of K_2, between y and w_2. Replace in turn the upper labels w_2 and z_2. Both replacements have negative determinant by (3), yielding blocking triples {x_2,y,z_2} and {x_2,y,w_2} for (v_2,w_1)=T_1. These triangles have different right blockers; an unlocker of T_1 must hit both, so T_1 has at most two unlockers. Contradiction.

**Distinct right endpoints.** If w_1=w_2 and v_1<v_2, insert v_2 in gap 2 of K_1, between v_1 and y. Replacing the lower labels x_1 and v_1 gives two negative five-tuples for (v_2,w_1)=T_2, with different left blocker. Again at most two common unlockers. Thus no shared endpoints among the pairs with a fixed y.

**Same monotone ordering at both ends.** Suppose v_1<v_2, but w_2<w_1. Since v_1 is a graph neighbor of y below v_2, the predecessor property for K_2 implies x_2>=v_1. If x_2>v_1, the actual edge {x_2,w_2} (from the tetrahedron S_2+w_2) alternates with the actual triangle {v_1,y,z_1} (from S_1+v_1), in the order v_1<x_2<y<w_2<z_1. Their relative interiors intersect by the physical cyclic Radon property, impossible in a triangulation. If x_2=v_1, the edge {v_1,w_2} similarly alternates with the triangle {x_1,y,w_1}, ordered x_1<v_1<y<w_2<w_1, contradiction again. Consequently v_1<v_2 implies w_1<w_2.

Thus a group at y with t_y strong pairs has strictly increasing lists of left and right endpoints. This argument handles adjacent/nonadjacent blockers and arbitrary gap lengths. It is not the false claim that all strong pairs are globally noncrossing or that each group has a single member.

## 4. An injective charge to nonstrong deficits

Take consecutive pairs in a fixed group's monotone list, as T_1,T_2 with
\[
 v_1<v_2<y<w_1<w_2.
\]
Define the cross pair T*=(v_2,w_1). Insert v_2 into gap 2 of K_1 and replace x_1 or v_1. By (3), the following two real blocking triangles for T* exist:
\[
 \{x_1,y,z_1\},\quad \{v_1,y,z_1\}.
\]
Insert w_1 into gap 3 of K_2 and replace w_2 or z_2, giving two further real blocker triangles for T*:
\[
 \{x_2,y,z_2\},\quad \{x_2,y,w_2\}.
\]
Within the first pair of triangles the left blockers differ and the middle/right are fixed. Within the second pair the right blockers differ and the left/middle fixed. Thus the intersection of all four blocker sets is contained in {y}: their only possible common label is y, since all x/v left blockers are <v_2, all z/w right blockers are >w_1, and the middle label is y. It is immaterial if one triangle from the first pair equals one from the second pair. Every unlocker must belong to all these real obstruction triangles. Therefore T* is missing and u(T*)<=1. By (2) it has deficit at least one.

**No double charge.** Within this fixed group, different consecutive pairs produce distinct cross pairs, because both monotone lists are strictly increasing. Across different y groups a cross pair T* cannot repeat: both its endpoints are graph neighbors of its group's y (from the two strong tetrahedra), and a missing pair has at most one common middle neighbor by (4). The charged pairs are not strong themselves, since u<=1. The entire charge is therefore injective and disjoint from positive contributions.

For each nonempty group with t_y strong pairs, we charge t_y-1 distinct nonstrong deficits of size at least one. All other nonstrong terms in (2) are nonpositive. Hence
\[
 \sum_{T\ {\rm nonedge}}(u(T)-2)
  \le \sum_y \left[t_y-(t_y-1)\right]
  = \#\{y\text{ with a nonempty strong group}\}
  \le n-4 .
\]
The last inequality follows from x<v<y<w<z, which makes y one of labels 3,...,n−2 in one-based notation. As h=n in this affine order type, (2) proves (1) for every n>=6 and the small n case was handled above.

This proves an O(n) upper excess in an entire nontrivial geometric realization class. It does not follow just from a local Delaunay matching count; the extra cyclic affine ordering is essential to the alternating Radon circuit, sign-replacement, persistent-X and unique charge mechanism. General 3D affine order types need not satisfy (4) in any given ordering, and the proof is not asserted for them.

## 5. Independent exact physical controls

Here the proof is analytic; controls are for nonconsecutive windows, overlapping choices, and actual physical metrics, not a finite proof of the theorem. Eleven actual integer stocks with cyclic affine order type were built independently by:
* Six nonperiodic weighted cubic banks (n=16,24, three each), originally found by single weight-coordinate event sweeps, rounded to exact integer weights and then explicitly physicalized as above. The physical coordinates, weight vectors and generator parameters are frozen; only their true physical sign inventories are used for the results.
* Five separate direct physical swaps from near ordinary moment curves n=12,16,20,24,28, obtained by moving points just across real circumsphere flip boundaries, then converting coordinates to exact 10^12-scaled integers and verifying their physical affine orientation. They are not produced by the weight formula.

For each the replay independently:
1. Tests every actual physical 4-minor positive (cyclic assumption), every actual lifted 5-minor nonzero, including comparison to weighted 5-minors for the first six stocks; negative 5-minor gives its alternating physical blocker triad. For every missing pair count the intersection of all its blocker triangles.
2. Solves every actual four-contact monic sphere by exact integer Cramer's coefficients and independently computes all sphere-power signs; compare to signed determinant classification, true pair graph, exact triple count and unlocker sets (from one-inside sphere contacts). The common-triangle intersection agrees with these actual unlockers. Tests all graph crossing pairs for the X-property and each strong pair's actual two empty tetrahedra.
3. Checks every one of the 5 replacement determinants for every external label of each strong pair, both monotonicity of endpoints within each middle group and injectivity of the adjacent-pair cross charges. Checks all four explicit negative obstruction support triangles of each charge and its exact u<=1. Compares exact b3 to (2) and the claimed upper bound.

Totals: 75,599 physical affine minors, 302,064 physical lifted minors (with 140,616 additionally compared to independently computed weighted minors), 302,396 contact residuals, 1,510,320 strict Cramer sphere powers matching determinant signs, 117 missing-pair blocker-intersection checks, 93 strong pairs (186 actual Delaunay tetrahedra), 7,595 replacement determinants, 72,931 actual X-configurations, 6 distinct nonstrong charges / 24 explicitly verified blocking triangles. The exact excesses in the eleven stocks are 6,6,6,10,9,8,4,6,8,10,12. The nonperiodic examples include a group of three strong pairs sharing y and both of their distinct deficit charges, and show why neither globally noncrossing strong pairs nor one pair per y can be assumed. The separate alternating explicit family already gives all-n linear lower bound and has its own independent strict ball witnesses.

Historical attribution: Froese–Renken's persistent X-property and the cyclic affine circuits are established; the proof uses them on actual Euclidean Delaunay tetrahedra. The sign-replacement group/charge proof of the linear triple-ball excess upper bound is the present result; no priority claim for the graph correspondence. The independent finite search for maxima is not substituted for the all-n proof. Unrestricted affine order types and H(16,3) remain open.
