# A4: sharp K3 gap 2 for lower-hull support in an inversion/projective chart

## Statement and model
Consider the strict actual Euclidean R³ single-source cover problem with source 0. A nonzero candidate u covers t iff 2u·t>|u|². Let x be a feasible fractional cover of total W, let S be its positive support, and assume the inverted support b_u=u/|u|² all lies in a common open hemisphere: in some orthonormal coordinates b=(X,Y,Z), X>0. Chart each support site to p=(Y/X,Z/X,1/X)=(y_1,y_2,h).

Suppose each chart support point is a vertex on the lower hull of conv(chart S): it lies at the minimum height over its projected y and is a convex hull vertex. Equivalently none projects above a lower face and none is a nonvertex within a lower face. No assumption on the full target stock or other candidate roles is made. Then integer cover optimum K≥3 implies W≥3/2. For K=3 the ratio K/W≤2, and the supremum 2 is attained asymptotically in this class by the modified rational three-cluster family below. In the upper statement the support may come from any feasible fractional cover, not just an optimum.

This is strictly narrower than arbitrary convex-boundary support (the main R17B theorem compares a more general support class); the stronger main G23 K3 construction of ratio tending to 33/14 does not contradict it.

## 1. Downward halfspaces and Helly
For a target t=(t_X,t_Y,t_Z), original strict coverage is equivalent to 2b·t>1, and after division by X>0 the support row is the downward open halfspace
H_t={ (y,h): f_t(y,h)=2(t_X+t_Y y_1+t_Z y_2)−h>0 }.
Suppose W<3/2. Each omitted weight is ≤W−1<W/3. Thus any three such rows have a common positive support site (if fewer rows, same conclusion). Every four downward halfspaces alone intersect: fix y and take h sufficiently negative. Every three downward halfspaces plus the convex hull F of chart support intersect by the previous support fact. Finite Helly in R³ for convex sets (open sets allowed) yields a point common to F and every row. Descend at fixed projection y to the graph of the minimum height of F; all strict tests remain satisfied.

If the projection of F has affine dimension at most one, its lower graph is either a point or a polygonal chain, and the chosen point lies on a segment of at most two support vertices. Any test missing both endpoints misses their convex combination, contradiction. Hence K≤2 directly in that case.

For two-dimensional projection, triangulate each polygonal lower face of F using its support vertices. The lower boundary chosen point lies in one of these triangles (if all points lie in a single graph plane, triangulate that polygon). Every such face has a nonvertical supporting plane h=ℓ(y) below F globally. If the chosen point is on any triangle edge or a vertex, its two endpoints already cover every row by affine convexity. Because K≥3, it must be a strict-interior point of a triangle with support vertices p_1,p_2,p_3. Let its positive barycentric vector be λ.

## 2. Inverse-positive matrix forces a support projection into a forbidden interior
For each i=1,2,3, K≥3 guarantees some actual target row H_i missed by the two support vertices p_j, j≠i. Denote its affine score f_i. Since it strictly contains the common point with positive λ, f_i(p_i)>0. The 3×3 matrix M with entries M_ij=f_i(p_j) has positive diagonal, nonpositive off-diagonal, and Mλ strictly positive componentwise.

M has nonnegative inverse with strictly positive diagonal: multiply on the right by D=diag(λ). MD has positive diagonal, nonpositive off-diagonal and strictly positive row sums, so is strictly diagonally dominant by rows. Factor MD=T(I−A), T positive diagonal, A≥0 with zero diagonal and every row sum<1. The convergent inverse series (I−A)^−1=∑_{k≥0}A^k is nonnegative and has diagonal≥1. Multiplying through yields the asserted property for M^−1.

By the three-row weight argument some actual positive support chart point p lies in all H_i. Vertically project it downward to the plane h=ℓ(y) supporting the chosen triangle, obtaining p^0 with the same y. Every support point is on or above this plane; hence f_i(p^0)≥f_i(p)>0. Write p^0 in affine barycentric coordinates r for the triangle plane, with ∑r_j=1 (the coordinates exist uniquely since the face is nonvertical). Then M r=(f_i(p^0))_i strictly positive and the inverse property gives r_j>0 for all j. Thus y lies in the strict interior of the projected triangle.

Over that projected interior, F's minimum height is exactly ℓ(y) (the face is a supporting plane and contains the barycentric interpolation). By the support hypothesis, p must lie at that height. Then p belongs to the triangle's strict relative interior in F, not a vertex, contradiction. So W≥3/2. The proof handles weak ties in omitted rows, because off-diagonal entries were only assumed ≤0.

## 3. Sharpness within literal shared-site geometry
Take the rational A4 three-cluster family with centers c_i, base q_i, chain spacing s=1/(100m), t_j=js, p_ij=c_i+t_j e_i+t_j²q_i and test normal n_ij=q_i−2t_j e_i, threshold β_ij=n_ij·c_i−|q_i|²t_j²+|q_i|²s²/2. This family (separate proof package) omits the previous group and the one indexed own-group point; all signs have margin at least s² for tests on own group and >0.85 for other groups. Its original physical core U=2(1,y)/(1+|y|²), y=p/100, and outer V=((2−β)/2,50n_x,50n_y). Replace just core sites by
H(y)=2+s²|y|², U'=H(y)(1,y)/(1+|y|²).
Then inversion gives b=(1,y)/H(y), exactly chart height H(y) over y. This is a strictly convex quadratic graph. For each other y'≠y, H(y')−[H(y)+2s²y·(y'−y)]=s²|y'−y|²>0. Thus every core chart site is a strictly exposed lower hull vertex; all are in open hemisphere.

All critical signs are maintained uniformly in m. Core-to-outer score after multiplying by the positive factor corresponding to inversion has the sign of
2(1,y)·V−H(y) = n·p−β−s²|y|².
Since |p|<2, |y|²<0.0004, the change magnitude is <0.0004s², smaller than the strict affine sign margin. Modified cores still lie within 0.05 of (2,0,0) by the same elementary bounds (height increases by <4*10^−8, since s≤0.01), so mutually cover and no outer covers a core (outer norms≥50√2). Outer-to-outer unchanged. Hence the entire original three-cluster literal coverage matrix, integer K=3 and both uniform primal and dual certificates stay valid. The feasible optimal primal has exactly the core support. Its W=3m/(2m−1), ratio 2−1/m→2. No hidden targets or candidate restrictions occur.

## 4. Independent exact controls
The replay constructs every modified original core and outer site as rational coordinates, classifies all literal physical cover scores via independent integer numerators, checks all affine traces, all possible candidate-pair failures, a covering triple and full primal/dual loads. Independently inverts the actual modified core site, computes the chart coordinates and verifies each other core lies strictly above its tangent exposing plane. For m=1,2,3,4,5,8,16,32,64,100: 10 banks, 1410 sites, 138750 strict lower-hull exposure pair checks, 139455 affine signs, 557820 actual score signs, 279615 exact pair failures and 1410 primal/dual each. All are exact rational or BigInt.

## 5. Structural consequence
If some K3 stock with W<3/2 has optimal inverted support in an open hemisphere, then in **every** projective chart chosen from that hemisphere, its support cannot consist exclusively of lower-hull vertices: some positive support is above the lower graph or is a nonvertex on it. The four-cluster and stronger main G23 configurations must evade this particular structural upper bound. The statement does not establish any unconstrained K3 extremum.
