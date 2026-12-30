# Quantitative three-face obstruction for Pak's almost-disjoint triangles

This strengthens the earlier five-face common-lift obstruction, using only three designated triangles, four explicit strict inequalities, and the modern quantitative corners theorem. Definitions of the Pak homogeneous geometry and strict common-lift/ordinary Delaunay distinction are as in prior-proof.md.

## Theorem
For Pak parameters M>=1, m>=3, q=4(M+m), in any one positive affine projective chart and for any common real height assignment, the designated strict lower triangular-face subfamily E has size
O(m^2 exp(-c (log m)^(1/600)))
for an absolute c>0, uniformly in M, the chart, and the heights. This bound applies in particular to strict ordinary Delaunay triangular faces, because their common height is squared Euclidean norm. The same holds for the trimmed arrays, where n=2m+r0 with r0 in {m-1,m,m+1}. This is a model-specific theorem about exact Pak coordinates, not a universal result for all almost-disjoint triangles or all Delaunay triangulations. It does not follow merely from pairwise disjointness; in fact Pak's almost-disjoint geometric array has quadratic size.

## Three actual faces cannot coexist
For any j,k,d positive integers with j+2d<=m and k+d<=m, the three triangles with indices
(j,k), (j+d,k), (j+2d,k+d)
cannot all be simultaneous strict lower faces.

Apply the invertible homogeneous map from the earlier proof with base (j,k) and increment d, putting r=q^(2d), b=(2M+j+k)/d. The seven relevant positively rescaled homogeneous vectors, in order, are
A0=(0,0,1,q), A+=(0,0,1,qr),
B0=(1,0,0,1), B1=(1,-1,0,r), B2=(1,-2,0,r^2),
C0=(1,b,1,0), C1=(1,b+1,r,0).
These correspond to A_(j-k), A_(j-k+d), B_j,B_(j+d),B_(j+2d), C_k,C_(k+d), and all seven labels occur in the three faces. Thus this local argument also applies to a trimmed Pak stock. The homogeneous map preserves common-lift existence by positive chart transfer. The bounds are q>=16, r>=q^2, bq>32, b<q/2; indeed d<=(m-1)/2, 2M+j+k>=4, and 2M+j+k<=2M+2m-3d=q/2-3d.

Abbreviate z=b(r-1), a=qz-q-1, h=-z+qr-2r+3, g=qz+qr-2q-r, f=qz+qr-2q-1. For each line of the following table, the first three labels are contacts of one of the three proposed faces, the last two are outsiders; the displayed row of five coefficients is a homogeneous dependence on those actual vectors:
1. (A0,B0,C0;A+,C1): (-qzr+qr+1, q(r-1), -q(b+1)(r-1), a, qz).
2. (A0,B0,C0;B1,C1): (-(r-1)(z-2), -qz-qr+2q+r, -z+qr-r+2, a, z-q-1).
3. (A+,B1,C0;B2,C1): (-(r-1)(z+r-3), -qz-2qr+3q+r, h, f, z-q+r-2).
4. (A+,B2,C1;A0,B1): (-r(-z+q-2r+3), -q(b+2)(r-1), -q(r-1), rh, q(b+3)(r-1)).

The four rows R_i, extended by zero on the other seven-column labels, annihilate each of four homogeneous coordinate columns (16 identities). Also the explicit strictly positive weight vector
lambda=(h g, q(r-1)h, q(b+2)(r-1)a, a f)
satisfies lambda dot R=0 on every one of the seven columns (seven polynomial identities). These are direct additions/multiplications; exact symbolic replay verifies each resulting polynomial is identically zero.

All outsider coefficients and all weights are strictly positive. Indeed z > (32/q)(r-1) >= 32q-32/q > q+1 for q>=16. Thus a>0, z-q-1>0, z-q+r-2>0. Also h=(q-2-b)r+b+3>0 from b<q/2 and q>=16, while g=qz+(q-1)r-2q>0 and f=qz+qr-2q-1>0. The remaining factors q,b,r-1 etc are positive. If the three proposed faces all had a common lift H with distinct strict below supporting linear forms, each relation would imply R_i dot H>0, since it annihilates its supporting linear form, contact residuals are zero, and both outsider residuals and coefficients are positive. Positive weights then yield 0>0. This proves the three-face obstruction with no asymptotic approximation or unverified solver.

## Shear and positive-corner symmetrization
Map index set E injectively by the unimodular integer shear (j,k) -> (j-2k,k), yielding A inside a rectangle of width <=3m and height <=m. The forbidden pattern becomes (x,y),(x+d,y),(x,y+d) with d>0. So A has no positive integer corner; do not automatically claim it is free of negative corners.

For t in A+A, define B_t=A intersect (t-A). Ordered-pair counting gives sum_t |B_t|=|A|^2. The number of possible t is <=(6m+1)(2m+1)<=21m^2 for m>=1. Thus for some t, B=B_t has |B|>=|A|^2/(21m^2). It is centrally symmetric (t-B=B) and contained in A; hence B contains no corner of either sign. A negative corner in B would reflect into a positive corner in B. This symmetry step is essential.

Embed the coordinate rectangle into the cyclic group G=Z/(10m Z), separately in both coordinates. If a group corner with step d!=0 existed in B, its two integer-coordinate differences would lie in [-3m,3m] and [-m,m], respectively, and be congruent modulo 10m. Their difference has absolute value <10m, so the differences are equal integers, nonzero. Thus it would be a forbidden integer corner. Theorem 1.1 in M. Jaber, Y. P. Liu, S. Lovett, A. Ostuni, M. Sawhney, *Quasipolynomial bounds for the corners theorem*, primary arXiv:2504.07006 (https://arxiv.org/pdf/2504.07006), gives a constant c0>0 and |B|<=|G|^2 exp(-c0 (log |G|)^(1/600)) for such a corner-free subset of GxG. Combining with reflection averaging,
|E|=|A| <= sqrt(21)*10 m^2 exp(-(c0/2)(log(10m))^(1/600)).
Absorbing absolute constants proves the stated quantitative theorem. This uses a published/researched external additive-combinatorial result, not an assumption about Delaunay geometry or any general NP-complexity claim.

## Exact independent replay
The symbolic checker constructs the four rows and positive weights using pure integer sparse polynomials and verifies all 23 identities coefficient-by-coefficient. The numerical verifier independently constructs each four-row relation by homogeneous 4x4 cofactors, finds a positive left-nullvector by the 3-column cofactor formula, and checks all seven dependence coordinates for six exact parameter controls. These include k+d=m and j+2d=m cases (the missing unused C0 issue is avoided by using the base C0 that is actually present), d=40 and r of 694 bits. Each control has eight strict outsiders and 23 coordinate identities. As an independent finite control of the combinatorial reflection bridge, enumerate all 65,536 subsets of [4]^2 (17,126 positive-corner-free sets). For each verify the reflection pair-count identity, choose a maximum-overlap reflection, verify central symmetry and both-sign corner-freeness, and test all nonzero modular steps in Z_16. 65,462 symmetry incidences and 981,930 actual group corner tests pass. These finite checks do not replace the uniform algebraic proof or external corners theorem. The prior packet supplies a 2x2 ordinary-Delaunay positive control with four genuine empty spheres through the designated triples; this new result only forbids the 3-point oblique index pattern and does not require any unchosen indices.
