# Exact finite pair-depth on two intersecting projection lines and the parallel/nonparallel unit gap

## Theorem

Fix any two distinct intersecting affine lines in the horizontal projection plane. Prescribe positive integer counts a,b of equally weighted labels partitioned between the two lines (actual projections within each group may repeat). Put N=a+b. The minimum possible maximum downward-cap pair cardinality is exactly
          D_cross(a,b)=max{ceil((N+2)/3), 1+ceil(a/2), 1+ceil(b/2)}.     (1)
For two fixed distinct parallel lines the preceding result is D_parallel(a,b)=1+max{ceil(N/3),ceil(a/2),ceil(b/2)}. Thus their exact finite values differ by one precisely when N=3m+1 and both a,b<=2m. They have the same already solved asymptotic prescribed-mass function.

## 1. Lower and all previously solved counts

The one-line inequality s_i+d_i>=n_i+1 and cross-group d>=s_A+s_B imply 3d>=N+2; d>=s_i+1 and d_i<=d imply 2d>=n_i+2. This proof did not assume parallel lines and gives (1)'s lower. The parallel result matches (1) unless N=3m+1 with a,b<=2m. In those matching cases, take the known actual finite strictly witnessed parallel stock, move the second projection line y=1 to y=1+eta x by a sufficiently small perturbation of its finite labels, and retain all strict cap comparisons. An invertible affine map of the horizontal plane sends the resulting intersecting lines to any prescribed pair and preserves downward cap tests. It suffices therefore to construct the exceptional count regime.

## 2. A four-macro construction for precisely the unit gap

Assume N=3m+1, m>=1, a,b<=2m (so both >=m+1). Put four macro labels on the coordinate axes, with heights scaled by 4 relative to an elementary chart:
 A=(-1,0,0), B=(1,0,0), C=(0,1,0), D=(0,2,8).
Give them respectively a-m,m,b-m,m equal-label copies. Each cluster is nonempty and has count <=m. The counts of A and C sum to m+1, exactly the desired maximum.

There is one ordinary full pair mask {A,C}, realized by plane z=-4x+2; it includes A,C strictly and excludes B,D strictly. The other five pair masks are paid-singleton tangent planes through their indicated pivots. The slope pair (alpha,beta) and the pivot determine the intercept; each has precisely the listed partner strictly below the plane and all other nonpivot macros strictly above.
|pivot|partner|alpha|beta|
|---|---|---:|---:|
|A|B|4|-8|
|B|C|4|5|
|C|D|0|12|
|D|A|-20|12|
|D|B|20|12|
All macro signs follow immediately by substitution. For D, its two tangent slopes agree along its y-axis direction (beta=12). A and B are tangential along their x-axis with alpha=4, and C along its y-axis with beta=12. Thus each macro admits a **single common microscopic projection direction**, despite D having two distinct tangent planes.

For same-cluster ordinary full masks that contain only their indicated macro use, respectively:
 A: z=-8x-4 ; B: z=8x-4 ; C: z=4y-2 ; D: z=12y-14.
All are strict at all four macros.

## 3. Physical microclone construction and exact count

Let v_A=v_B=(1,0) and v_C=v_D=(0,1), and r_A=r_B=4, r_C=r_D=12. Replace macro p_i by the indicated number of distinct labels
 x_{i,k}=x_i+t v_i, z_{i,k}=z_i+t r_i+t^2,
 where x_i denotes the two horizontal coordinates and t=k/L for L=1000N. These remain on the respective intersecting projection lines, with no repeated coordinate within either row.

For an ordinary full plane, retain its coefficients. For a tangent row with slope s=(alpha,beta) through pivot i, our r_i=s dot v_i. To isolate pivot copy t0, use slope s'=s+2t0 v_i and plane
       h(x)=z_i+s' dot (x-x_i)-t0^2+1/(2L^2).
At another copy of pivot i the residual z-h(x) is (t-t0)^2-1/(2L^2), so precisely the chosen copy lies strictly inside. Every other macro cluster retains its strict sign. Indeed all original full and tangent sign margins are at least one (integer coordinates and coefficients); all displacements t<1/1000. The largest absolute original slope component is 20, the clone derivative r is at most 12, and the macro projection diameter in the sum-of-absolute-coordinates norm is at most 3. The changes in ordinary residuals and tangent residuals are bounded by e.g. 0.1 (sum of the terms t r_i, t s dot v_i, t^2, 2t0 v_i dot (x_j-x_i), 2t t0 v_i dot v_j, t0^2, and 1/(2L^2)), strictly below the original margin. Thus the actual cap masks are exact: A/C ordinary pair costs m+1; each of the other five macro pairs costs one pivot copy plus one full cluster of at most m; same-cluster pairs cost at most m. Every pair is covered, giving d<=m+1 and hence equality by the lower bound.

This construction uses the common point of the two extended projection lines without placing any actual macro at that intersection. An affine transform of the horizontal plane sends its two coordinate axes to any prescribed intersecting lines and preserves all downward cap incidences. It therefore realizes (1) for every fixed pair of intersecting lines.

## 4. Independent real controls

A4-intersecting-lines-exact-finite-count-profile-replay.js computes all explicit integer-scaled physical witnesses for every m=1..25 and every admissible a=m+1..2m, plus three larger counts. On 328 actual stocks (up to N=301), it covers 570,465 actual pairs using 25,008 explicit planes and 1,626,888 BigInt strictly signed point comparisons, checking the exact intended masks. In particular N=4 with counts 2,2 realizes depth 2, N=7 with counts 3,4 realizes depth 3, and N=10 with counts 5,5 realizes depth 4; each is one smaller than the parallel-line optimum.

A separate complete strict-trace oracle for m<=4 enumerates every noncollinear projected triple parameter vertex. If more than three old labels are tied at a vertex, all strict tie sign subsets are precisely the planar affine halfplane traces on their projected coordinates. The code enumerates complete strict projection orders by normals perpendicular to every pair of tied projections, perturbing to either adjacent angular sector with exact bounded integer normals. It thereby handles collinear projections without assuming triple-position genericity. Every strict cap cell is pointed because the old projection normals span the plane, and has a parameter vertex, so these are complete traces. The independent oracle computes true maxima matching m+1, with 1,258 parameter vertices, 15,082 exact lifted residual signs and 45,288 exact tied-set planar order comparisons.

The result is an exact finite characterization of the parallel/intersecting distinction within this restricted two-line support class. It does not supply a new unrestricted lower or upper bound on the global delta_down.