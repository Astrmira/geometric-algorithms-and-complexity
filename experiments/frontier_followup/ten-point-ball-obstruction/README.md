# C7.5: The ten-label table has exact bounded-ball maximum 19

Let the ten sites carry labels v_0,...,v_4,a_0,...,a_4. The twenty desired traces are E_ij={a_i}∪{v_k:k≠i,j}, i≠j. No placement of the ten sites in R³ can realize all twenty using bounded balls, even if additional traces are allowed. The repository's [existing nineteen-trace witness](../../../notes/29_last_breath_alteration_and_s3_frontiers.md#32-原有五点和十点构型的实际球迹) therefore attains the maximum. This is a fixed-label result, not a classification of all ten-site range spaces.

## 1. The five core points are in convex position

Suppose all twenty traces occur. Make every incidence strict: for open balls shrink each radius by less than the minimum slack of its inside sites, and for closed balls enlarge by less than the minimum slack of its outside sites. We can then perturb the points slightly to place the five core points in ordinary affine general position and their inverse stereographic lifts in affine general position in R⁴. The excluded determinants are proper algebraic zero sets; for the latter this follows because any open patch of S³ has four-dimensional affine span. All traces survive these operations.

Fix i. The four convex hulls conv(a_i,{v_k:k≠i,j}), j≠i, cover conv(a_i,{v_k:k≠i}). In fact along any ray from a_i to its convex combinations with the opposite tetrahedron, extend to the ray's last point on that tetrahedron: that point lies in one of its triangular facets. Each of the four hulls is contained in the corresponding convex ball E_ij, which excludes v_i. Thus v_i is not in the hull of the remaining core points. This holds for every i.

## 2. Inverse projection fixes the Radon orientation

Now write V_i for the lifts of v_i to S³, A for the lift of a_0, and P=(0,0,0,1) for the pole. The inverse map is V=(2x,||x||²−1)/(1+||x||²). Since the five V_i are affinely independent in R⁴, let u_i be the unique barycentric coefficients of P. Define β_i=u_i(1−(V_i)_4). The barycentric equations give
`Σ β_i = 0,   Σ β_i v_i = 0,   Σ β_i ||v_i||² = 2.`
The first two are the unique affine dependence up to scale on the original five points; no coefficient is zero by general position there. Convex position excludes a singleton Radon side, so the sign split is 2 versus 3. If the positive side were the triple, some E_ij contains precisely that triple of core sites. The strict ball score 2c·x+(r²−||c||²)−||x||² then has the same sign as β_i on all five core sites, but its β-weighted sum is −2, a contradiction. Relabel so u_0,u_1>0 and u_2,u_3,u_4<0.

A bounded ball with center c and radius r corresponds to the affine function on S³
`f(V)=2c·V_xyz+(r²−||c||²)(1−V_4)−(1+V_4)`.
On the finite sites it is the above score multiplied by 1−V_4>0, and at the virtual pole f(P)=−2, strictly negative for every ball.

## 3. Four traces exclude the only remaining orientation

In barycentric coordinates A=Σ α_i V_i, Σ α_i=1, and set r_i=α_i/u_i. For any affine score f, put b_i=u_i f(V_i). Then f(P)=Σ b_i and f(A)=Σ r_i b_i.

- For E_01, every b_i<0 while f(A)>0, so min_i r_i<0.
- For each k∈{2,3,4}, the trace whose omitted core pair consists of the other two indices in {2,3,4} contains {v_0,v_1,v_k}, and its apex is not a_0. On the six sites used here it therefore excludes a_0. Its b_k<0 while all other b_i>0. If r_k were a minimum, f(A)=r_k f(P)+Σ_{i≠k}(r_i−r_k)b_i>0, since r_k<0 and f(P)<0. This is impossible.

Thus choose a minimizer j∈{0,1}. In the affine dependence
`A−r_j P−Σ_{i≠j}u_i(r_i−r_j)V_i=0`
the sum of coefficients is zero. Both A and P have strictly positive coefficients and the only possibly negative coefficient belongs to the other positive-core point. There must be a negative coefficient, so this expresses that point as a nontrivial convex combination of distinct other unit-sphere points, impossible by strict convexity of the Euclidean unit ball. Ties in the minimum cause no issue. This is an analytic proof, independent of the attached finite sign check.

## Replay

`python -B check.py` independently checks the strict sign cases and the frozen 19-ball witness using the standard library only. The rational coordinates and radii in lower19.json replay Note 29's construction; all 190 point memberships satisfy strict inequalities.
