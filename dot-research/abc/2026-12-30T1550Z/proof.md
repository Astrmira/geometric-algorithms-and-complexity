# Strong-pair tetrahedron packing: a direct finite bound and simultaneous reverse flips
_C5 exact-three ball traces in arbitrary three-dimensional physical general position. No cyclic order restriction. This is a new geometric certificate of the 7/6 upper leading coefficient; it does not assert that coefficient is attained, nor that a universal O(n) excess holds._

## 1. Definitions and finite bound

Let P have n>=6 distinct points in physical R^3, no four coplanar, no five cospherical, h hull vertices. Let G be its actual true-pair graph, equivalently the Delaunay edge graph; e=|E(G)|; R=C(n,2)-e. Let T be a missing pair (not a true exact-two ball trace), and u(T) the number of old labels s outside T whose deletion makes T a true pair. Then u<=3, and strong means u=3. Write s for the number of strong pairs. Use the previously independently established exact general physical identity
\[
 b_3(P)=(n-2)^2+n-h+\sum_{T\notin E(G)}(u(T)-2).
\]
Thus if D=b3-(n-2)^2-(n-h), then D<=s<=R.

The preceding strong-pair deletion-stability proof supplies this essential global lemma, independent of any deleted set: every strong pair T={p,q} has three mandatory old blockers S={a,b,c}, and two true empty-sphere Delaunay tetrahedra S+p,S+q; no two distinct strong pairs share either of these entire tetrahedra. For completeness a summary proof is in Section 2 below.

Let t be the number of actual Delaunay tetrahedra. The physical triangulation fills the convex hull, a 3-ball; all boundary faces are triangles (GP), and the boundary simplicial 2-sphere has 2h-4 triangular faces. With f total triangular faces,
  4t=2f-(2h-4), n-e+f-t=1,
so t=e-n-h+3. By the nonsharing lemma, 2s<=t. Consequently
\[
 \boxed{b_3(P)\le (n-2)^2+n-h+
   \min\{R,\lfloor(e-n-h+3)/2\rfloor\}.}
\]
Since 3s<=R+t=C(n,2)-n-h+3, we also have the simpler universal finite bound
\[
 \boxed{b_3(P)\le (n-2)^2+n-h+
            \left\lfloor\frac{\binom n2-n-h+3}{3}\right\rfloor .}
\]
This is the leading (7/6)n^2+O(n) upper with the explicit h-dependent linear term, proved directly from physical Delaunay tetrahedra rather than abstract trace estimates. Since all traces are strictifiable, the latter bound extends to degenerate distinct stocks by sufficiently small generic perturbation preserving each old triple trace and each old extreme hull vertex (h can only increase, which makes the bound no larger). The first, graph-conditional bound is asserted as written for GP stocks.

## 2. Recalled strong-pair packing lemma, with its signs

Form homogeneous physical rows V_i=(1,p_i,||p_i||²), add north N=(0,0,0,0,1), and use a common positive affine chart, e.g. first-plus-last coordinate. All labels are extreme vertices: each physical point has a monic exposing sphere, and north is exposed by the first coordinate. A missing pair T means its two-vertex convex hull cannot be strictly separated from the outside labels including north. Its dependency-section polytope consists of equal convex combinations on the pair and on the outside. Pair coefficients cannot vanish by extremality. There are n+1 nonnegative coefficient variables and six equality constraints after separate pair normalization (rank-five dependence plus nonzero normalization); every vertex has exactly six nonzero entries by the augmented uniform rank-five condition and basic feasible support. On those six entries the normalization-augmented matrix is invertible, so the section is full dimensional n-5, simple, and every active outside inequality is a genuine facet (perturb the other zero entries positively while preserving the active one). An outside label is an unlocker iff its coefficient never vanishes. Strong means three old coefficients are mandatory; hence at most n-4 outside facets, exactly the minimum for a bounded positive-dimensional (n-5)-polytope. The section is a simplex, with every other outside label defining a facet.

Therefore for K=T union S, each j outside K including north has a dependence supported exactly on K union {j} of strict signs: negative on T, positive on the three blockers S and on j. In particular j=N gives the physical affine Radon partition T versus S (project onto the first four homogeneous physical coordinates), so segment pq meets the relative interior of triangle abc at a point strictly interior to segment pq. For old external j, expressing V_j in the basis of the five old rows K has strictly positive coefficients on T and strictly negative on S. This sign claim is unchanged by undoing positive chart rescaling. Functional F vanishing on S+p has the same nonzero sign on q and every other exterior label j including north, by the strict signed relation on K+j. Orient F(N)>0; then S+p is a genuine physical empty-sphere Delaunay tetrahedron. Likewise S+q.

Suppose two strong pairs share one actual tetrahedron A. The first footprint K_1=A union {q}, with T_1={p,q}, S_1=A minus {p}. The second K_2=A union {r}. If r=q, the unique dependence with north fixes the negative pair, so the pairs coincide. Otherwise r is external to K_1. Its basis coefficients relative K_1 are positive on p,q, negative on each of S_1. Solve this expression for q relative to K_2: positive at r, positive at all three S_1 labels, negative at p. This gives four positive and one negative coefficients, contradicting the required two positive and three negative coefficients for external q relative to the second strong basis. Therefore all strong pairs consume disjoint unordered two-tetrahedron inventories (not necessarily disjoint faces; they may be adjacent across triangular boundary faces).

## 3. Physical simultaneous flip: all bipyramids can be triangulated the other way at once

For every strong K=T union S, the strict 2-versus-3 affine Radon relation above means there exist strictly positive coefficients on p,q and on a,b,c, each side summing to one, giving the same point. Every four labels are affinely independent, and all five are extreme in their convex hull (the unique circuit has no singleton side). Put Q_K=conv(K). The two known Delaunay tetrahedra
  conv(p,a,b,c), conv(q,a,b,c)
tile Q_K: any convex combination of all five labels can use the Radon relation to eliminate at least one of p,q, preserving nonnegativity and total one. The two tetrahedra intersect exactly in triangle abc by the strict opposite-side relation across its plane.

The alternative triangulation consists of
  conv(p,q,a,b), conv(p,q,b,c), conv(p,q,c,a).
For any point of Q_K, use the inverse Radon relation to move some combination of all three blockers into the two endpoints until at least one of the three blocker coefficients is zero; this yields membership in one of these tetrahedra. Pairwise intersection of these three tetrahedra is exactly their common face: two different convex representations would differ by a scalar multiple of the unique affine dependence, but on the two distinct omitted blocker labels the differences have opposite weak signs, whereas the circuit has strictly equal sign on all blockers. Thus a nonzero dependence is impossible; the representations agree on common vertices. All three tetrahedra are nondegenerate by GP.

Both triangulations have precisely the same six boundary triangles: p or q together with any edge of abc. Indeed for a plane through p,a,b, the other two labels q,c have opposite coefficients in the unique circuit, so their signed plane evaluations have the same nonzero sign; this is a supporting boundary face. The other five are analogous. Triangle abc separates p and q and is internal, as are the triangular faces through p,q and one blocker in the alternative triangulation. Hence each Q_K is a genuine convex triangular bipyramid and the replacement changes neither its geometric domain nor any boundary simplex.

Now perform all such replacements simultaneously. By the nonsharing lemma the Q_K are unions of disjoint inventories of original top-dimensional tetrahedra, with disjoint interiors. Distinct bipyramids and unchanged original tetrahedra may meet along common boundary subcomplexes, including entire triangular faces. They cannot intersect in the interior of a bipyramid: an original tetrahedron has interior disjoint from the two consumed tetrahedra, and any point in the open interior of Q_K belonging to a positive-dimensional full-volume closed outside tetrahedron or other bipyramid would force a nearby interior intersection. The original tetrahedral decomposition is a simplicial complex, and each replacement leaves the full boundary complex unchanged, so the pieces still agree on every shared interface. More concretely, any two new or unchanged tetrahedra in distinct pieces can intersect only in the union of their shared boundary faces; the geometric intersection of two convex tetrahedra is convex, and a convex union of faces of a simplex is itself a face. Thus the global result is a genuine full geometric triangulation of conv(P), on exactly the same vertices, even when the replaced bipyramids have shared triangular faces. We do NOT assert the new triangulation is Delaunay or even regular.

For each replaced K the only new pair within it is T={p,q}: its old two-tetrahedron graph already contained all other nine pairs, the new three contain all ten pairs. No old edge is deleted. The relative interior of segment pq is contained in the interior of Q_K: the two segments from the apices to the strict interior crossing point on abc lie in the interiors of the corresponding tetrahedra except their endpoints, and the crossing point itself is internal to Q_K. Thus no original outside tetrahedron or different bipyramid can contain this new edge. It occurs in exactly the three new tetrahedra listed above, so is an actual degree-three interior edge (degree counts incident tetrahedra). Its three-tetrahedron star is disjoint as a top-dimensional inventory from each other newly added edge's star. In particular the new graph has e+s edges and t+s tetrahedra; all 3s marked-star tetrahedra are distinct. This supplies a geometric reduction of a high strong-pair count to a high packing of degree-three interior edge stars.

## 4. Exact gap identity and why it may be useful

Let M=C(n,2)-n-h+3. Define Delta=M-3s, which is nonnegative. The simultaneous-flip view identifies its two exact pieces:
\[
 \boxed{\Delta = (R-s) +(t-2s).}
\]
Here R-s is the number of still-missing edges in the new geometric triangulation; t-2s is the number of new-triangulation tetrahedra not in one of the distinct marked three-tet stars (all precisely the old unconsumed tetrahedra). Therefore any construction whose net exact-three excess D approaches the (1/6)n² upper leading term must have a reversed actual geometric triangulation that is asymptotically complete in edges and has all but o(n²) of its tetrahedra in pairwise tet-disjoint degree-three interior edge stars. In the event of equality in the integer universal bound, D=s=floor(M/3), Delta<=2, at most two missing edges and at most two unmarked tetrahedra remain, and all original nonstrong missing pairs have u=2 (otherwise D<s). This is a much more specific candidate structure, not an impossibility proof.

No claim is made of a converse: an arbitrary geometric triangulation with a packing of degree-three edges need not come from strong missing pairs in a physical Delaunay triangulation; only the necessary forward implication is proved.

## 5. Exact controls / replay
Use the same literal nineteen physical integer stocks already independently verified in the deletion-stability package (included again as input.json to make this replay self-contained). Exact Cramer sphere classification regenerates the actual old tetrahedron, true pair, unlocker, and true triple catalogues. For all 119 strong pairs the replay finds the exact physical null circuit on its five affine rows, verifies the strict partition signs and every coordinate equality, confirms that the alternative three tetrahedra are nondegenerate with exactly the same six boundary triangles and exactly equal sum of absolute determinant volumes. It then constructs each actual reversed triangulation as the old unconsumed tetrahedra plus the new three per strong pair; checks global boundary triangulation unchanged, all shared triangular faces' incident tets strictly on opposite sides, no tetrahedron collision, exact added edge set with no old deletion, all new edges exactly degree 3 with pairwise disjoint tetrahedron stars, and both exact finite bounds and the gap identity. These controls cover unchanged and shared-face-adjacent strong regions and no third-party solver or numerical claim is involved. The exact output counts are in results.json.

Run node replay.js input.json > results.json. The theorem concerns real Euclidean balls. The reverse triangulation is an auxiliary physical triangulation, not necessarily relative to empty spheres.
