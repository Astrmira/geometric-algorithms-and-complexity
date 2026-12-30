# A common-lift obstruction for Pak's almost-disjoint triangle array

## Statement
Pak's December 23, 2026 paper *Quadratically many almost disjoint triangles in three dimensions* (https://hexagonmath.org/pdf/2612.06757v2) gives a projective homogeneous array of nearly equilateral almost-disjoint triangles. This paper explicitly states AI authorship; we use its exact homogeneous vectors, not any inference that their triangles are Delaunay. For integer M>=1, m>=3, set q=4(M+m), p_j=M+j, and
A_i=(0,0,1,q^(2i)), B_j=(1,-p_j,0,q^(2j-1)), C_k=(1,p_k,q^(2k),0).
The designated array has triangle Delta(j,k) with labels (A_(j-k),B_j,C_k), 1<=j,k<=m. Pak's theorem concerns ordinary geometric almost-disjointness after a positive projective chart; our different result is:

For *any* positive projective affine chart on these points and *any* common real lift on the chart points, let E be the subset of designated triangles that are strict lower faces: for each triangle there is an affine function agreeing on its three heights and strictly below every other height. Then E contains no homothetic copy of the five-point index pattern
{(0,0),(0,1),(1,0),(1,1),(2,2)}.
In particular by the multidimensional Szemeredi theorem E has size o(m^2) uniformly in M, chart and heights. Thus this almost-disjoint geometric quadratic construction cannot directly give a quadratic family of edge-disjoint *strict regular triangular faces*, including ordinary Delaunay triangles (lift by squared Euclidean norms). The same obstruction applies to Pak's trimmed diagonal stock since all nine labels used by a forbidden five-pattern are present whenever the five designated triangles are present. This does not prove the general geometric/Delaunay packing conjecture, nor negate Pak's almost-disjointness theorem; it distinguishes general geometric compatibility from existence of one common convex lifting. It is not a claim about arbitrary independently chosen balls containing three points strictly inside without all three on a common empty sphere.

## Reduction to nine homogeneous points
Suppose the indexed five-pattern occurs at (j,k)+d times the pattern, where d is a positive integer, j,k>=1 and j+2d,k+2d<=m. Put r=q^(2d), b=(2M+j+k)/d. Apply the invertible linear coordinate map
(w,s,x,z) -> (w,(s+(M+j)w)/d,x/q^(2k),z/q^(2j-1)).
After positive row rescalings the nine relevant homogeneous vectors, in order, are
A-=(0,0,r,q), A0=(0,0,1,q), A+=(0,0,1,qr);
B0=(1,0,0,1), B1=(1,-1,0,r), B2=(1,-2,0,r^2);
C0=(1,b,1,0), C1=(1,b+1,r,0), C2=(1,b+2,r^2,0).
Here A- is A_(j-k-d), A0 A_(j-k), A+ A_(j-k+d). The other A indices ±2d are not used, which is why all nine labels occur already in the five forbidden triangles. In a positive chart L(P)>0, a common real height h at P/L(P) is equivalent to arbitrary homogeneous height H(P)=L(P)h; affine supporting functions correspond to linear forms on P, and inequalities are preserved. An invertible homogeneous linear map and positive rescaling of individual rows (with the same scaling on H) preserve this common-height feasibility. The bounds q>=16, r>=q^2, bq>32, b<q/2 follow because d<=(m-1)/2 and 2M+j+k>=4, while 2M+j+k<=2M+2m-4d=q/2-4d.

## Six contradictory strict necessary inequalities
For each listed tuple (three contact labels; two outsider labels), use the corresponding homogeneous linear relation R_i on its five vectors, with positive coefficients on both outsiders:
1 (A0,B0,C0;B1,C2);
2 (A-,B0,C1;B1,C2);
3 (A+,B1,C0;A-,B0);
4 (A+,B1,C0;B2,C1);
5 (A0,B1,C1;C0,C2);
6 (A0,B2,C2;A-,B1).
The strict support for the three contacts implies R_i dot H > 0: R_i annihilates every linear form on homogeneous coordinates, the contact residuals vanish, and the two outsiders have strictly positive residuals and coefficients. The first three contact rows plus row 4–6 use exactly the five designated triangles in the pattern (one triangle is used twice).

The nine-column rows are specified by the following table of entries in displayed tuple order. Write z=b(r-1), w=b(r^2-1), a=(r-1)(z+r-3), c=-qz-2qr+3q+r, e=-z+qr-2r+3, f=qz+qr-2q-1, g=z-q+r-2, h=-qw-qr^2+3q+2r.
1: -(r-1)(w-r-3), h, -z+qr^2-2r+3, qw-2q-2, z-q-1.
2: -a, c, e, f, g.
3: br(r-1)-q-r, -bq(r^2-1), -q(r^2-1), -z+qr+1, q(b+1)(r^2-1).
4: -a, c, e, f, g.
5: r(r-1)^2, -q(r-1)^2, h, r(qz+2qr-3q-1), qz+qr-2q-r.
6: r^2(z-q+3r-4), -q(b+3)(r-1), -q(r-1), r(-z+qr-3r+4), q(b+4)(r-1).

All six are polynomial identities R_i times the 9x4 homogeneous coordinate matrix =0. Independently generated determinant circuits on six arithmetic-square controls confirm the same kind of strict positive dependence. Let C be the 6x5 matrix of the first five columns of these rows. Put lambda_i=(-1)^(i+1) det(C without row i), using zero-based i. The identities annihilating the four homogeneous columns ensure rank(R)<=5 because A0,A+ span x,z and B0,B1 provide independent w,s modulo them. The cofactors are strictly positive, hence C has rank5. The standard alternating-cofactor left-nullvector equation gives lambda^T C=0; as these five columns span the full column space, lambda^T R=0. Thus a positive linear combination of the six required strict inequalities is identically zero, contradiction.

## Fully exact uniform polynomial positivity certificate
Instead of bounding enormous determinant expressions asymptotically, substitute
q=16+x, r=q^2+y, b=(64+q^2 u)/(2q(1+u)),
where x,y,u>=0; the required b interval is covered (solve u=(2qb-64)/(q^2-2qb)>=0). Multiply every row by the positive common b-denominator 2q(1+u). This preserves the required outsider signs and cofactor signs. Expand the twelve outsider coefficients and all six signed 5x5 cofactors as multivariate integer polynomials. Direct exact sparse polynomial arithmetic gives zero negative coefficients and every constant coefficient strictly positive. The outsider term counts are 30,12,18,14,16,33,18,14,33,18,30,18. The cofactor term counts are 1536,1572,1536,1524,1342,1524, all nonzero coefficients positive. The verifier directly generates these expressions rather than accepting a symbolic-algebra printout, also checking the 24 homogeneous polynomial identities before substitution. Its monomial encoding uses base256 exponents: after substitution each individual row entry has degree <=9 in x, <=3 in y, <=1 in u; each determinant term has degrees <=45,15,5, so the encoding cannot collide. This supplies an explicit exact certificate for the full real parameter range, not just integer evaluation.

## Density consequence
Furstenberg and Katznelson, *An ergodic Szemeredi theorem for commuting transformations*, J. Analyse Math. 34 (1978), 275–291, Theorem B (https://www.cs.umd.edu/~gasarch/TOPICS/vdw/ergodicsz.pdf), implies the finite-grid formulation: for each fixed finite pattern P in Z^2 and each epsilon>0, all sufficiently large m have the property that every subset of [m]^2 of cardinality at least epsilon m^2 contains a translate plus positive integral common scale of P. Apply it to the above five-point pattern (or the full 3x3 square). Hence any simultaneous strict lower-face subfamily of the designated m^2 array has o(m^2) members, independent of M and all chosen heights/charts. In Pak's trimmed construction n=2m+r0 with r0 in {m-1,m,m+1}, so o(m^2)=o(n^2). No general rate is claimed.

## Independent controls
Six parameter sets (including d=40, unequal j,k, small b and b near q/2) independently generate the six actual homogeneous circuits by integer 4x4 determinants, find positive integer cofactor weights, and check all 33 linear identities per control (24 coordinate +9 positive dependence), with all twelve outsider coefficients strictly positive. The largest r has 694 binary digits, and one weight has 4837 digits. The 2x2 subarray (m=2, M=1) is a positive ordinary Delaunay control: use positive chart L=w+(49/1000)s+2^-16 x+2^-11 z followed by coordinates (2^-4 s/L,2^-11 x/L,2^-10 z/L). Its seven exact rational Euclidean sites are rescaled to a common integer denominator. All four designated triangles have actual empty spheres through their three points with no other site on or inside them: compute the one-dimensional interval of centers equidistant from each triple and choose rational witnesses. All 28 exact ordinary sphere power checks match (zero on contact labels, strictly positive outside). Thus the obstruction is not a blanket statement that such arrays can never supply regular faces. This control is for ordinary spheres and does not claim a near-equilateral metric. The analytic theorem covers strict common-lift faces for all Pak parameters satisfying the stated conditions, and makes no claim about arbitrary perturbations destroying the exact homogeneous array.
