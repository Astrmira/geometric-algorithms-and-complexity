# Unweighted physical Delaunay midpoint cavities in an orthogonal two-skew-line grid: only linear many independent grid holes

_C5 construction-method obstruction, not an upper bound on arbitrary real ball traces or the unrestricted b3 leading coefficient._

The regular-subdivision construction of Nevo, Santos and Wilson, *Many triangulated odd-spheres* (arXiv:1408.3501, Theorem 4.6 and Corollaries 4.8–4.9), uses a two-path join grid with independently treated holes, and achieves superlinear bipyramidal facets/degree-three edges in regular triangulations and 4-polytopes. Its weighted heights and independent cavity choices cannot automatically be interpreted as true unweighted Euclidean Delaunay insertions. Here is an exact physical restriction on one natural proposed transfer: choosing center points at the midpoints of coarse grid cells of an ordinary orthogonal skew-line Delaunay grid. A direct transplantation with pairwise disjoint original-grid conflict zones at all l_A l_B grid centers cannot work.

## 1. Actual unweighted skew-line tetrahedron grid
Let H>0, and let a_0<...<a_n and b_0<...<b_m be arbitrary strictly increasing real line coordinates. The physical sites are
\[
   A_i=(a_i,0,0),\qquad B_j=(0,b_j,H).
\]
The two lines are skew and orthogonal. The convex hull is the tetrahedron of the two pairs of extreme endpoints (the join of the two line segments). The join of their consecutive segment subdivisions is a geometric tetrahedral triangulation with tetrahedra
\[
  T_{ij}=\operatorname{conv}(A_i,A_{i+1},B_j,B_{j+1}).
\]
For example the z-coordinate of a point in the join determines its mixing fraction between the line segments; in the interior of the join the x and y coordinates independently determine the interval on each line. Thus the grid cells fill the tetrahedron, with disjoint interiors.

Each T_{ij} is nondegenerate and genuinely has a strict empty monic Euclidean circumsphere through its four sites. Write its monic power f(x,y,z)=x²+y²+z²−2c_x x−2c_y y−2c_z z+d. The four equations give
  2c_x=a_i+a_{i+1}, 2c_y=b_j+b_{j+1}, d=a_i a_{i+1},
  2H c_z=H²+a_i a_{i+1}−b_j b_{j+1}.
On the first and second line the power respectively reduces to the products (a−a_i)(a−a_{i+1}) and (b−b_j)(b−b_{j+1}). These are positive on every other old label since the two intervals are consecutive. Hence every grid tetrahedron is a literal actual Delaunay tetrahedron (the collinearity of subsets of old points causes no ambiguity in these four-contact spheres or in their strict powers). In particular their signs are independent of a fictitious free-weight choice.

## 2. Exact conflict disk of a proposed midpoint insertion
Use a=(a_i+a_{i+1})/2, b=(b_j+b_{j+1})/2, Δ_a=a_{i+1}−a_i and Δ_b=b_{j+1}−b_j for the midpoint and widths of grid tetrahedron T_{ij}. Choose a proposed grid midpoint center with coordinates (a0,b0) from the respective selected sets of old interval midpoints, i.e. a0=(a_r+a_{r+1})/2 and b0=(b_s+b_{s+1})/2. Insert the actual 3D point q=(a0/2,b0/2,H/2), the midpoint of the two corresponding line-segment midpoints. Its original Delaunay grid conflict cavity is the set of T_{ij} whose true circumspheres strictly contain q. Substituting q in the exact monic power equations above gives
\[
 \boxed{
 f_{ij}(q)=\frac12[(a-a0)^2+(b-b0)^2]
    -\frac14(a0^2+b0^2+H^2)
    -\frac18(\Delta_a^2+\Delta_b^2).}
\]
Equivalently twice the power is
\[
 (a_i-a0)(a_{i+1}-a0)+(b_j-b0)(b_{j+1}-b0)
      -\tfrac12(a0^2+b0^2+H^2).
\]
In particular the conflict cavity contains every existing grid tetrahedron whose midpoint in (a,b) parameter coordinates lies in the open disk centered at (a0,b0) of radius
\[
                 \rho(a0,b0)=\sqrt{(a0^2+b0^2+H^2)/2}.
\]
The per-grid widths only enlarge the conflict set; no assumption of uniform spacing is used. In particular the self-grid tetrahedron T_{rs} is always strictly conflicting.

## 3. At most 2(l_A+l_B) pairwise disjoint cavities, even with arbitrarily nonuniform spacing
Select any set of l_A first-line interval midpoint values and l_B second-line interval midpoint values; candidate centers are pairs of these values. Suppose a collection of the candidate centers has pairwise disjoint original-grid conflict cavities.

Classify each center as row-dominant if |a0|>=|b0|, and column-dominant otherwise. Among row-dominant centers with the same a0, there can be at most one with b0>0 and at most one with b0<0 (a center with b0=0 rules out any other center of this same row class). Indeed the distance between same-sign (or one zero) b1,b2 on the row is at most max(|b1|,|b2|). For a row-dominant center, its disk radius is STRICTLY larger than |b0| because H>0 and |a0|>=|b0|. Thus the center with the larger |b0| has the other center's own grid tetrahedron strictly in its conflict cavity. The other center's own cavity also contains its own grid tetrahedron, a contradiction to disjointness. This uses discrete inclusion of a specific original grid tetrahedron, not merely intersection of two continuous disks (which would not suffice on a sparse or nonuniform grid). The same argument for the column-dominant centers with each fixed b0 exchanges the coordinates. Therefore
\[
   \boxed{\#\{\text{pairwise disjoint proposed midpoint grid cavities}\}
                    \le 2(l_A+l_B).}
\]
The bound holds for arbitrary nonuniform or exponentially separated old coordinates and candidate subgrid midpoint sets, even when the remaining original-grid tetrahedra are not densely sampled. In particular an l by l proposed midpoint subgrid cannot support l² independent disjoint original-grid holes in the physical unweighted problem. The strict pair-conflict witnesses persist under sufficiently small generic perturbation of any fixed finite stock and its proposed centers: each grid tet still has a strict old-empty circumsphere and the relevant conflict power inequalities remain negative. This robustly obstructs this transfer even if the original lines are slightly perturbed to remove affine degeneracy.

The claim concerns disjoint cavities in the given background grid. It does not forbid overlapping cavities from being refined in some coordinated way, weighted regular subdivisions, more general locations of new points off the prescribed midpoint sites, or entirely different physical constructions.

## 4. The order bound is attained up to constants for square midpoint grids
Take H=1 and put on BOTH lines the coordinate pairs 10^k−1, 10^k+1 for k=1,...,s, with the intervening long consecutive bridge intervals. Thus each line has 2s−1 interval midpoint candidates. Select the actual proposed midpoint centers with a0=b0=A=10^k for alternate k=1,3,5,..., so there are ceil(s/2) centers. These original-grid conflict cavities are pairwise disjoint.

By the second power formula
  2f=(a_i−A)(a_{i+1}−A)+(b_j−A)(b_{j+1}−A)−A²−1/2.
On either line the only interval containing A is the width-two short interval A−1,A+1; therefore each of the two products is >=−1. If a grid tetrahedron is conflicting for the smaller center B=10^l, neither interval can have lower endpoint >=3B: that product would be >=4B², whereas the other is >=−1, giving sum >=4B²−1>B²+1/2. For the larger center A=10^k with k>=l+2, any conflicting grid tet must have at least one interval with upper endpoint >A/4. Otherwise both products are >=(3A/4)^2, whose sum (9/8)A²>A²+1/2. The previous scale ends at A/10+1<A/4. Thus in the given consecutive-interval list any interval with upper >A/4 has lower endpoint at least A/10+1>=10B+1>3B. That tet cannot conflict for the smaller center. This proves pairwise disjointness for every pair of selected alternate scales; each cavity is nonempty because it contains its own grid tet. All powers here are strict (the product sum is an integer and A²+1/2 is a strict half-integer threshold). Thus the O(l_A+l_B) order is sharp for square candidate grids in the literal two-line background. The constructive lower statement concerns those original-grid tetrahedra; after perturbation additional tetrahedra may appear outside that retained inventory, so we do not assert the entire new GP insertion cavities remain independently disjoint.

## 5. Exact physical controls
The input includes three ordinary uniform/nonuniform/exponential signed line-grid stocks (all grid midpoint candidates examined) and four exponentially separated short-scale families at s=4,8,12,20. Coordinates scaled by 4 are all literal integers in the controls. For each original grid tet the replay solves the monic true sphere by BigInt Cramer determinants, checks every strict outside old power and all contact residuals, and for every proposed insertion compares the genuine physical power to the displayed closed-form formula EXACTLY (not only its sign). It constructs the full discrete conflict cavity, confirms the self tet, and checks every relevant same-sign/dominant-row or column pair contains the other's self-tet in one conflict cavity. The exponential lower families have respectively 2,4,6,10 independent cavities in grids of size 7x7,15x15,23x23,39x39; all selected powers are nonzero and all pairwise grid-conflict inventories genuinely disjoint. Totals {"tets":2494,"contactZero":9976,"strictOutside":148030,"powerEqual":29466,"self":192,"dominantConflicts":173,"pairDisjoint":2909}.

Run node replay.js input.json > results.json. The method obstruction is precise: the ordinary unweighted orthogonal two-skew-line Delaunay midpoint/disjoint-cavity transfer cannot reproduce the l² independently placed regular-subdivision holes. It does not give a global upper bound on true strong missing pairs, or eliminate superlinear single-order b3 excess from other physical constructions.
