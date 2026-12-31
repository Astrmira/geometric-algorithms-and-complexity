# A1 — A six-cohort 3D gap exceeding the planar small-cohort formula

Use the robust projection objective and relaxation of A1-sharp-small-cohort-fair-projection-gap. This is a scoped strict lower bound for G=6, not a complete general six-cohort upper bound.

Put φ=(1+sqrt(5))/2 and take the twelve vertices
 (0,±1,±φ), (±1,±φ,0), (±φ,0,±1).
They form six antipodal axes. Normalize by R=sqrt(1+φ²) and choose one unit u_g on each axis. Each of the six cohorts is a singleton u_g. For m=2, D=3, set C_g=u_g u_g^T. The mean of the six covariances is I/3: sign symmetry kills off-diagonal entries, cyclic coordinate symmetry equalizes diagonal entries, and trace equals one. For any fractional P with trace≤2, the mean residual trace is (3−tr P)/3≥1/3. Conversely P=(2/3)I gives every residual 1/3. Thus δ_*=1/3.

A rank-two orthogonal projector has a unit kernel vector x; its worst-group residual is max_g |u_g·x|². This is the squared support function of the centrally symmetric convex hull of the twelve normalized vertices in direction x. Its minimum over unit x equals the square of the radius of its origin-centered largest included ball (support-function characterization of containment).

Here are the exact facet and radius calculations, not a picture-based assertion. Every vertex has unnormalized squared norm R²=φ+2. The inner product between distinct vertices is at most φ. Triples of vertices whose mutual inner products are all φ are actual triangular faces: the sum n of such a triple has inner product R²+2φ with each member. Every other vertex has inner product at most 3φ with n, strictly less because R²>φ. There are precisely twenty such triples, as can be counted directly from the displayed sign list (or the replay's exhaustive 220 candidates). A convex polyhedron with twelve vertices has at most twenty facets, so these are all facets. Each face distance from the origin on the normalized unit stock has square
 (R²+2φ)/(3R²)=(5+2sqrt(5))/15.
Indeed its normal is the sum of the three radius-R vertices, whose squared norm is 3(R²+2φ), and normalize the three vertices by R. Therefore the optimal integer residual is this value. Allowing smaller rank cannot improve, because extending any subspace decreases all residuals.

Consequently the exact ratio on this real six-cohort stock is
 δ_int/δ_* = 1+2sqrt(5)/5 ≈1.894427190999916,
strictly exceeding the **planar** G=6 factor 1+cos(π/6)=1+sqrt(3)/2≈1.866025403784439. The strict comparison follows by squaring the positive excesses: (2sqrt(5)/5)²=4/5>3/4.

For every rank m≥2 the same ratio is attained in D=m+1 by adding an (m−2)-dimensional common orthonormal fixed subspace F. Each cohort has equal weight 1/(m−1) on its 3D direction u_g and on each of the m−2 common axes. Its covariance is I_F/(m−1) ⊕ u_g u_g^T/(m−1). Their mean has smallest eigenvalue 1/[3(m−1)], giving the relaxed lower bound using trace(I−P)≥1, and setting I−P=0 on F plus I/3 on the original 3D block attains it. For an integer kernel vector x with fixed-subspace squared norm t, worst error is at least [t+(1−t)(5+2sqrt(5))/15]/(m−1), with equality at t=0 and a face-normal direction. This is minimized at t=0 as required.

Rational raw-coordinate stocks approach the same value: replace φ by positive rational convergents. Sign and cyclic symmetry still give exactly the same equal isotropic mean for six normalized axes; convergence of support functions is uniform on the unit sphere and the inradius squared tends to the golden-ratio value. The replay also verifies these actual rational stock facets and true normal witnesses outright, not merely an asymptotic approximation.

Replay: exact Q(sqrt(5)) exhaustive 220 triples per bank, side tests and tight-frame Gram checks for the golden-ratio stock and 14 rational convergent stocks (3,300 candidate triples, 300 actual strict triangular facets, 39,600 side checks, 135 tight-frame checks, 15 actual minimizing kernel witnesses). Also checks the common-axis ratio for m=2..12. The statements concern real score certificate residual geometry, not a benchmark or the exact finite binary32 universe. The universal dimension-three isotropic upper is proved separately in the companion geometric note; general nonisotropic relaxation and unrestricted G=6 remain open here.
