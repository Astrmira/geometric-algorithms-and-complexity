# C6: the known logarithmic-rate inscribed family can have every vertex exposed in one fixed two-dimensional orthogonal projection

This is a support-geometry strengthening of the construction in main, paper/geometric-transversals/chapters/13-facets.tex, Theorem 13 (label thm:tetra). It does **not** improve that theorem's independence rate. It answers a separate potential structural hypothesis: requiring strict convex position after one common planar orthogonal projection does not force a linear-size facet-independent set, even in the inscribed simplicial four-dimensional case.

## 1. Statement

For every sufficiently large n there are integer sites P in general position in R^3, each coordinate having O(log n) bits, such that:

* Their orthogonal projection to the xy-plane consists of distinct points, every one a strictly exposed vertex of the lower convex chain.
* Their Delaunay tetrahedron independence number is at most
\[
(1+o(1))n\sqrt{\frac{\ln\ln n}{2\ln n}}.
\]

There are likewise n rational vertices of an inscribed simplicial four-polytope Q, with O(log n) bits per coordinate, having the same independence upper bound and whose orthogonal projection to a two-dimensional coordinate plane has the same strict convex position property. In particular its every vertex remains a vertex under this projection, and the weak chromatic number is unbounded in this restricted class.

The proof only adds exact separation/precision conditions and an isometric copying and small global scaling step to the already proved construction. For completeness these additions are detailed below.

## 2. The source leaf centers already have a strict convex planar projection

Use precisely the tree labels, spacings, parameters and centers (x_i,Y_i,V_i) of Theorem thm:tetra in 13-facets.tex. Denote the first components of Y_i,V_i by y_i,v_i. For any distinct leaves i,j, the source estimate at their first differing digits u,v and parameter T>0 gives
\[
 T\,\frac{y_j-y_i-(x_j-x_i)v_i}{(x_j-x_i)^2}
 =2(2u+v)/3+O(M^{-150}).
\]
The digits u,v are positive and at least one; the right side is uniformly positive for sufficiently large k (hence sufficiently large M). Also x_i!=x_j by the same source estimate. Thus **all** leaf centers have distinct planar abscissas, and the straight line through (x_i,y_i) of slope v_i strictly supports every other projected leaf center from below. No ordering of the macro centers beyond distinct abscissas is needed for this claim.

For fixed k,m the local split offsets in the source construction have first component
\[
b_j=B_{j,1}=16k^2/Q_j,\qquad Q_j=M^{12(k-j)},\quad j=1,\dots,k.
\]
They form a strictly convex geometric progression in j, with successive first differences strictly increasing. Choose a rational slope s_b strictly between the consecutive differences at each interior b; at the endpoints choose s_1 less than the first difference and s_k greater than the last. Then for all j!=b,
\[
 b_j-b_b-s_b(j-b)>0.
\]
Indeed summing successive differences proves this for either j<b or j>b. One may use midpoint slopes and the endpoint differences minus/plus one, all of polynomial rational encoding size in the original input scale.

The source actual sites are
\[
P_{ib}=(x_i+\lambda b,\ \lambda^2(y_i+\lambda b v_i+\lambda^2 b_b),\
\lambda^2(Y_{i,2}+\lambda b V_{i,2}+\lambda^2 B_{b,2})).
\]
For their planar projections p_{ib} choose supporting slopes
\[
s_{ib}^*=\lambda^2(v_i+\lambda s_b).
\]
At any other label j of the same leaf, the projection difference from this supporting line equals exactly
\(\lambda^4(b_j-b_b-s_b(j-b))>0\).
At a site of another leaf, divide the projection difference from this line by \(\lambda^2\). As \(\lambda\downarrow0\), its limit is the previously proved strict positive macro gap
\(y_l-y_i-(x_l-x_i)v_i\).
After fixing the finite tree instance, every such comparison is therefore strict for all sufficiently small positive \(\lambda\). The new projected abscissas are distinct for small \(\lambda\): within a leaf they differ exactly by \(\lambda (b-j)\), and across leaves they approach distinct centers.

The source strict Delaunay contacts survive by choosing the same \(\lambda\) sufficiently small as already proved there. This is a conjunction of finite strict conditions, not a perturbation of the target spheres alone.

## 3. One polynomial bit bound also enforces the extra projection comparisons

The source proof supplies one common denominator of size \(N_k^{O(1)}\) for all x_i,Y_i,V_i,B_b, with polynomially bounded magnitudes. The extra slope s_b is formed from a difference or average of two such B components and adding/subtracting one, so it has the same type of bound. After division by \(\lambda^2\), every cross-leaf projection residual is a polynomial in \(\lambda\) of uniformly bounded degree with coefficients which, after clearing a common polynomial denominator, are integers of magnitude \(N_k^{O(1)}\). Its constant coefficient is strictly positive. This is encompassed in the original argument using \(\lambda=n^{-C}\) with a sufficiently large absolute integer C, where n is the finally requested size and \(N_k\le n\).

Include also the distinct-abscissa signs and the original Delaunay determinant comparisons in the same choice. We may demand
\[
|s_{ib}^*|<1/(44n)
\]
as every v_i,s_b has polynomial magnitude and s^* has a factor \(\lambda^2\). Thus the one common \(\lambda=n^{-C}\) for a larger fixed C suffices for all desired strict signs and slope bounds. The original bound on circumradii and centers remains polynomial in n by Cramer's rule, as do all coordinate magnitudes.

This establishes the strengthening for the full original banks and preserves their designated facets and independence bound.

## 4. Arbitrary sample size: isometric copies on a rational shallow circle

The original proof takes the largest k with kN_k<=n and uses J=ceil(n/N_k) complete separated copies, possibly deleting sites of the last. Ordinary translation along a common axis is not sufficient to preserve lower-convex projection across the whole union. Instead use the following rational planar circular placement, and rotate each copy accordingly before shrinking and translating. All three-dimensional operations here are true Euclidean similarities, so preserve the specified spheres within each complete copy exactly.

For copy h=0,...,J−1 choose t_h=h/(10n), and write
\[
c_h=\frac{1-t_h^2}{1+t_h^2},\qquad s_h=\frac{2t_h}{1+t_h^2},\qquad
C_h=(s_h,1-c_h,0).
\]
Let the planar rotation R_h have columns (c_h,s_h),(-s_h,c_h), and fix the third axis. Set its physical sites to \(C_h+\sigma R_h P_{ib}\), for a common small positive rational \(\sigma=n^{-C'}\) to be fixed. Every center has rational coordinates of O(log n) bits, its rotation rational too. All center angles \(\theta_h=2\arctan t_h\) are between zero and 0.2. For two distinct centers h,l, put \(d=\tan((\theta_l-\theta_h)/2)\). The difference formula gives
\[
|d|=|t_l-t_h|/(1+t_l t_h)\ge1/(11n),\qquad |d|\le1/10.
\]
Thus \(1-\cos(\theta_l-\theta_h)=2d^2/(1+d^2)>1/(100n^2)\), while
\(|\sin(\theta_l-\theta_h)|/(1-\cos(\theta_l-\theta_h))=1/|d|\le11n\).

For a site of copy h use the rotated inward planar support normal
\[
N_{h,ib}=R_h(-s_{ib}^*,1,0).
\]
It still has strictly positive y-component, because the slopes have magnitude <1/(44n) and the angles are <0.2. Its inner product with \(C_l-C_h\) is
\[
1-\cos(\theta_l-\theta_h)-s_{ib}^*\sin(\theta_l-\theta_h)
\ge\tfrac34(1-\cos(\theta_l-\theta_h))>3/(400n^2).
\]
The rotations preserve the strict comparisons between sites in the same copy. Across copies, subtracting the two shrunken site displacements from the center comparison changes this inner product by at most
\(2\sigma\|N_{h,ib}\| \max_{j}\|P_j\|\).
The old sites have polynomial magnitude. Choose the common exponent C' so this error is <1/(400n²), simultaneously for all comparisons. The projected positions now all have strict positive margins from every other's lower supporting line. In particular they are distinct projected points with distinct x-coordinates: if two shared x, the larger y could not be a strict lower support (and equal y would also contradict strictness).

The minimum distance of distinct centers is >1/(10n). Each prescribed Delaunay sphere has original center and radius bounded by a polynomial in n. Increase C' so every shrunk translated contact sphere lies in a ball of radius less than 1/(40n) about its copy center and all sites of other copies lie within 1/(40n) of their own centers. Hence no other-copy site lies in or on any prescribed sphere. Retain exactly n sites, taking the requisite subset from the last copy. Deletion preserves all prescribed contacts that survive. The independence number is bounded by the same sum of upper bounds for the complete copies as in the source proof, giving the stated asymptotic constant.

## 5. Common-grid integer sites and general position

Before perturbation, each site coordinate, each chosen support normal component, and each relevant determinant row has O(log n) rational bits, even though different rotation denominators need not share a common polynomial denominator. Every nonzero support difference (a fixed-size rational dot product) and nonzero determinant of fixed size therefore has absolute magnitude at least \(n^{-C_3}\) for some absolute C_3. The bound follows by multiplying the finitely many entry denominators used in that one expression, not by taking the lcm over the entire point set. All coordinates, normals, and derivatives of the fixed-degree determinant tests have polynomial magnitude.

Choose a sufficiently fine common rational grid and move each site by at most \(n^{-C_4}\) with C_4 large, preserving every strict planar support and Delaunay determinant sign simultaneously. As in the source proof, choose sites successively on the grid, avoiding equality to earlier points, lines through earlier pairs, planes through earlier triples, and spheres through earlier quadruples. Each forbidden set occupies only O(L²) choices in an L-by-L-by-L grid box (slice in an appropriate direction); there are O(n^4) such sets. A polynomial L larger than their total slicing bound suffices, and a common grid step of polynomial reciprocal size fits within the allowed perturbation. Perturbed coordinates thus have a common polynomial denominator. Uniform dilation clears that denominator to give integer sites of O(log n) bits without affecting Delaunay contacts or strict planar exposure.

This is the same generic grid perturbation as in the original construction; we only additionally retain the strict planar support margins.

## 6. Inscribed 4D realization with an actual orthogonal 2D projection

Let the final integer sites be P_i=(x_i,y_i,z_i), with strict planar support normals of polynomially bounded rational bit size as above. First apply a sufficiently small common positive rational scaling a=n^{-C_5} to all three-dimensional sites; this preserves their Delaunay tetrahedra. Then use the source inverse stereographic map
\[
U_i=\Phi(aP_i)=\frac{(2aP_i,a^2\|P_i\|^2-1)}{1+a^2\|P_i\|^2}\in S^3.
\]
The source affine row identity implies that every prescribed Delaunay tetrahedron becomes a strict facet; noncoplanarity and noncosphericity ensure the four-dimensional hull is simplicial for n sufficiently large. All U_i are distinct actual vertices by strict convexity of the sphere.

The orthogonal projection of U_i to its first two coordinates, divided by the common positive scale 2a, is
\[
\widetilde p_i=\frac{(x_i,y_i)}{1+a^2\|P_i\|^2}.
\]
Its difference from (x_i,y_i) is O(a² max||P||³). Since all original chosen planar support comparisons have positive polynomial margins and their normals have polynomial magnitude, a sufficiently large fixed C_5 preserves every strict sign under this new change. Hence the true orthogonal projection of U_i, not merely a perspective projection, is in strict lower-convex position. Its rational coordinates retain O(log n) bits. The facet independence bound has not changed.

## 7. Scope

The original O(n sqrt(log log n / log n)) bound is not improved. What is new is that its weak chromatic obstruction can be confined to 3D sites whose one planar projection is strictly convex, and even to 4D inscribed simplicial polytopes whose actual planar orthogonal projection retains all vertices in that order. In particular, any proposed proof of a universal linear independence lower bound based solely on existence of an injective convex planar projection is false. A restriction to a fixed low-degree curve, an already prescribed curve independent of n, or a uniformly bounded geometric margin is not established or claimed here.

The accompanying replay constructs small actual source-tree banks, verifies strict macro tangent support, all projected supporting inequalities, all specified Delaunay tetrahedra, small rational isometric-copy placements including partial last copies, and exact inscribed stereographic instances. It is an independent finite arithmetic control of the additions, not a replacement for the asymptotic proof in 13-facets.tex.
