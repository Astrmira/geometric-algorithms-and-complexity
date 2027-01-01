# Complete sharp torsion spectrum of critical ordinary-ball nerve cofibers

Status: proof complete, independently audited before archival. Ordinary closed Euclidean ball geometry, connected compact positive-reach realization. This closes the exact torsion-degree/group spectrum for the nerve COFIBER at the sharp center-dependent reach threshold, not the absolute homology of arbitrary U or N, nor unrestricted C5 H(16,3).

## Theorems

**Full-rank hemisphere version.** For a finite positively spanning vector list in R^k, let D be its ordinary non-positive-spanning complex, equivalently its actual critical restricted hemisphere nerve on the round S^{k−1}. Torsion in integral homology is impossible for k<=4. For k>=5, the allowable torsion degrees are exactly
  k+1 <= j <= 2k−4.
For every such j and every finite abelian group G, there is a finite rational positively spanning normal list in R^k whose D has torsion subgroup exactly G in degree j and no other torsion (free homology may additionally occur). The vectors correspond to ordinary rational-centered balls of rational squared radii at the exact center-dependent reach threshold on S^{k−1}.

**Global center-resolved cofiber version.** For any finite ordinary closed ball cover of a closed A⊂R^d with reach>=tau>0 at the sharp center-dependent radii
 R_i^2<=tau^2+(tau−dist(c_i,A))^2,
the homotopy cofiber of the blowup-to-restricted-nerve map has torsion-free integral homology when d<=4, and otherwise may have torsion ONLY in degrees
  6 <= j <= 2d−4.
Conversely for every d>=5 and every assignment of finite abelian groups G_j to these finitely many degrees, there exists ONE connected compact full-dimensional A⊂R^d of reach at least 1 and one finite family of actual ordinary balls satisfying the radius thresholds such that the union of their restricted sections is connected, and the torsion subgroup in the global nerve-map homotopy cofiber is exactly G_j in each degree j, with no torsion in other degrees. The prescribed torsion groups can all be realized simultaneously; no prescribed free-rank or absolute homology assertion is made.

In particular ambient dimension FIVE is exactly minimal for this cofiber torsion, and already in that ambient dimension every finite abelian torsion group can occur in the sole possible degree 6. The proof distinguishes lower-dimensional contact ranks embedded in the ambient, so the global lower degree is 6, not d+1.

## Proof of the full-rank range and sharp realization

The restrictions are the independently proved positive-flat theorem
 T15615 (positive-flat lattice topology):
nonspanning D≃Σ^k B_dep, and torsion in its bad dependence subcomplex B_dep can occur only in degrees 1..k−4. This gives the stated allowable range and the exclusion for k<=4.

We first produce any finite torsion group G in the LOWEST possible degree r+1 for every full normal rank r>=5. Choose a connected finite pure two-dimensional simplicial complex B whose integral H_1 has torsion subgroup G; its higher-dimensional homology is torsion-free (top H_2 embeds in the free group of 2-chains). Existence: use finite simplicial Moore models of the cyclic factors of G, wedge them, and attach collapsible triangles along any lower-dimensional maximal faces to make a pure two-dimensional model. Modify B if needed by q-simplex attachments along vertices so its maximal facets have empty total intersection, without changing homotopy.

For r=5, the fixed-dimensional positive-flat universality theorem
 T15680 (fixed-dimensional positive-flat universality)
gives an actual rational normal list in R5 with D≃Σ^5 B∨ a finite wedge of S^6. Its torsion is exactly G in degree6.

For r>=6, take generic rational g_v∈R^r for the vertices of B, every subset of at most r independent (ordinary Vandermonde vectors suffice), and let H_F=span of the three vertex vectors of facet F, L_F=H_F^perp. Even two DISJOINT facets have union of only six labels, <=r, so H_F∩H_G is exactly the span of their common vertices (zero if disjoint). Inductively all subfamily intersections are exactly common vertex spans. Since the total facet intersection is empty, the L_F sum to all R^r. The general rational positive-simplex block lemma in the fixed-dimensional universality packet realizes their exact subspace sum lattice as a positive-flat lattice, using r−3 dimensional positive blocks. The proper order complex is the crosscut complex of proper subspace sums, equivalently the nerve of the original facet subcomplexes of B, precisely B up to homotopy (no extra edges). The exact dependence suspension then gives D≃Σ^r B. Its torsion is exactly G in degree r+1, and no other torsion.

Now increase rank by adjoining an orthogonal one-dimensional pair of opposite vectors. For two positively spanning lists U,V supported in complementary subspaces, a subset fails to positively span the direct sum iff its U part fails in the first span or its V part fails in the second. Therefore
  D_{U⊕V}=(D_U*Δ_V) ∪ (Δ_U*D_V).
These two subcomplexes are contractible (join with simplex), their intersection is D_U*D_V, and the finite subcomplex pushout gives
  |D_{U⊕V}| ≃ Σ(|D_U|*|D_V|).
For an opposite pair in rank one, D_V=S^0, hence this operation shifts ALL reduced homology by exactly two suspensions, without creating or killing torsion.

Given k and j with k+1<=j<=2k−4, put r=2k+1−j. This lies in [5,k]. Start with the rank-r list above, with torsion G only in degree r+1, and adjoin k−r mutually orthogonal independent opposite pairs. The final degree is
  r+1+2(k−r)=j.
All normal vectors remain rational and the full list positively spans R^k. Actual ordinary ball realization on the unit sphere uses c_i=−b_i u_i, R_i²=1+b_i²||u_i||² with small positive rational b_i and b_i||u_i||<1. This lies exactly at the sharp center-dependent threshold and its sections are precisely the desired hemispheres. This proves the full-rank theorem.

The construction includes some proper linear positive span (the original positive-simplex block of a facet), so 0 is an exceptional center on the sphere and its local cofiber term is S^k∨D. This additional sphere is torsion-free.

## Global upper bound

Use the earlier exact center-resolved nerve-map cofiber theorem
 T15575 (center-resolved nerve-map cofiber).
It identifies the cofiber with a wedge over actual exceptional centers z of S^{t_z+1}∨N_z, where the complete contact set is a full sphere of dimension t_z. A local nerve N_z is either contractible or the non-positive-spanning complex of a full positively spanning list in the linear span of that contact sphere, of rank k=t_z+1<=d. Thus all its torsion is subject to the above full-rank range. The center spheres have torsion-free integral homology. Taking the union of intervals [k+1,2k−4] over 5<=k<=d gives exactly [6,2d−4] for d>=5; the intervals touch or overlap in order, starting at k=5 with [6,6]. For d<=4 there are no allowable ranks. This proves the asserted restriction.

## Global simultaneous realization in one connected compact reach-one solid

Fix d>=5 and one finite abelian group G_j for each degree j in [6,2d−4]. For each nontrivial G_j choose a rank k_j∈[5,d] with k_j+1<=j<=2k_j−4. One explicit choice is k_j=min(d,j−1): if it equals j−1, the upper inequality follows from j>=6; otherwise the given global upper bound gives it. Use the full-rank construction to select the rational normal list spanning a k_j-dimensional linear subspace N_j⊂R^d with torsion G_j only in local nerve degree j (choose coordinate subspaces). Let T_j=N_j^perp, of dimension d−k_j, and choose far-separated centers z_j in R^d with rational coordinates. Choose the compact convex core
 C_j=z_j+{t∈T_j:|t|<=10};
when T_j has dimension zero this is a single point. Remove from a sufficiently large closed outer ball the open unit tubular holes
 O_j={x:dist(x,C_j)<1}.
Choose the centers separated by more than, say, 100 and the outer boundary farther than 100 from all the cores. Then the holes are disjoint and strictly internal, and define
 A=outer closed ball \ ⋃_j O_j.
If there is no nontrivial group, simply use an unpunctured ball and one small ordinary cover ball instead. Otherwise A is compact, full dimensional, and connected: any segment between two points can be detoured along the connected boundaries of the finitely many convex holes it crosses. These boundaries lie within the outer ball and are disjoint from other holes. (Each tube is a full-dimensional convex body, hence has a connected sphere-like boundary in d>=2.)

We verify reach(A)>=1 exactly, including singular tube ends. For x inside a removed tube but not in its core, let p be the unique nearest projection to the convex compact core C_j and δ=dist(x,C_j)∈(0,1). By the convex nearest-point inequality, the projection onto C_j remains p on the ray from p through x. Therefore y=p+(x−p)/δ lies on the unit tube boundary, belongs to A, and |x−y|=1−δ. Any candidate y'∈A must have dist(y',C_j)>=1, so by the distance Lipschitz inequality |x−y'|>=1−δ. Equality would imply
 1 <= |y'−p| <= |y'−x|+|x−p|=1,
forcing y' to be the same ray point y by equality in the triangle inequality. Thus nearest projection is unique with residual 1−δ<1. For x∈C_j, dist(x,A)>=1, and a unit vector normal to its affine span produces a boundary point at distance exactly1 by the Pythagorean identity (normal space has positive dimension). So distance there is exactly1, not less. For outside the outer ball the unique nearest point of the outer ball lies on its boundary, untouched by any holes, and is consequently the unique nearest A point. Points in A project to themselves. These cases prove reach(A)>=1.

### Local cavity covers really are the required nerves

For each normal list u_i in the normal space N_j use actual ordinary c_i=z_j−b_i u_i, R_i²=1+b_i²||u_i||² with positive rational b_i||u_i||<1. The centers lie inside their designated cavity and their orthogonal projection to the core is z_j. The proved distance formula gives dist(c_i,A)=1−b_i||u_i||, so the exact center-dependent threshold holds.

Every such ball is contained in B(z_j,1+sqrt(2)), with no other hole or outer boundary nearby. In this neighborhood the tangential coordinate relative to T_j has norm <3, so its projection into T_j lies inside the radius-10 core disk. Thus for p=z_j+t+v, t∈T_j and v∈N_j, the condition p∈A in this neighborhood is EXACTLY |v|>=1. The ball inequality is the actual ordinary power inequality
  |t|²+|v|²−1+2b_i<u_i,v><=0.                    (3)
A subfamily with positively spanning normals has no common restricted point: (3) forces all <u_i,v><=0, hence v=0, contradicting |v|>=1. All other subfamilies have a nonzero polar direction and hence a genuine common point with t=0 and |v|=1. Therefore the local restricted nerve equals the intended hemisphere D exactly, independent of all outside cavities.

A positive simplex block whose normals span a proper linear subspace L of N_j has exact full spherical intersection: (3) implies all dots vanish on this linear cone, forcing |t|²+|v|²−1<=0, hence t=0, |v|=1, v∈L^perp∩N_j. Thus z_j is an exceptional center. Its full contact set at distance1 is the full normal sphere S^{k_j−1}: a point of the ambient sphere centered at z_j lies near the middle of the core, hence in A only if its normal length is >=1, forcing zero tangential part. Each local ball includes a whole contact hemisphere, so z_j belongs to its section's convex hull.

There are no other exceptional centers arising from these balls. Indeed any bad hull point z' (distance1 from A) in a local ball's convex hull is in its bounded neighborhood, hence must lie in its own core, by the reach/distance proof above. The exact equality conditions of the sharp threshold theorem require |z'−c_i|=1−dist(c_i,A)=b_i||u_i||. But z'−z_j is tangential and c_i−z_j normal; squaring gives |z'−z_j|²+b_i²||u_i||²=b_i²||u_i||², hence z'=z_j. The balls near distinct cavities are disjoint due to separation. Thus the active indices at z_j are precisely its own local ball family, and its local nerve is the intended D_j.

The local section UNION is already path connected: for a point p=z_j+t+v in any local section, let q=z_j+v/|v| on the contact sphere. By (3), <u_i,v><=0, so q is in that same ball. The straight segment to q stays in the ball by convexity and in A since its normal coordinate remains a positive multiple of v of length >=1, while tangential coordinates stay within the core region. No other hole is nearby. This radially deforms the local union into the contact sphere, and the whole sphere belongs to it because its normals positively span. In particular every local union is path connected.

### Connecting all restricted sections without new exceptions

To connect the local unions to one another, choose paths in A between selected contact points of their spheres, possible by the connectedness/path construction for A. Along each compact path choose a finite sequence of centers in A with consecutive distances less than 1/4, starting and ending at the selected points. Add actual closed balls of radius 1/4 at these centers. They meet the sharp threshold strictly (center on A gives threshold sqrt(2)), and their own sections are absolute retracts by the closed threshold theorem. Adjacent restricted sections share a center (or another actual point) and each endpoint intersects its designated local union. Thus the entire union U of restricted sections is connected.

Any intersection involving a new bridge ball has a strict-below-threshold radius, so is an absolute retract, not exceptional. Moreover the convex hull of a new section lies within its radius-1/4 ball centered at a point in A, hence cannot contain a distance-one center. Thus all original exceptional centers, active index sets and local nerves remain exactly the ones proved above. No new centers or local correction terms are introduced by the bridges.

The center-resolved cofiber theorem now gives
  Cone(Y→N) ≃ ∨_j (S^{k_j}∨D_j).
Each D_j contributes exactly the requested torsion G_j in the chosen degree j and no other torsion. The center spheres contribute none. This realizes the entire prescribed multigraded torsion distribution in ONE connected compact full-dimensional reach-one A with connected U. The construction may use many balls, but it is finite and entirely ordinary Euclidean geometry.

## Scope

This is the exact allowable spectrum of integral torsion in (i) full-rank hemispherical nonspanning complexes and (ii) the global sharp-threshold restricted-nerve map homotopy cofiber. In the latter, local contact spans may have smaller rank than the ambient, which is why the lower degree is always 6. Free homology and the absolute map from U to N are not classified by this statement. In particular a global cofiber free of torsion does not imply that arbitrary U or N is itself torsion-free. The explicit R5 RP^2 finite bank remains the independent concrete minimal-rank certificate. No H(16,3) closure or priority claim is made.
