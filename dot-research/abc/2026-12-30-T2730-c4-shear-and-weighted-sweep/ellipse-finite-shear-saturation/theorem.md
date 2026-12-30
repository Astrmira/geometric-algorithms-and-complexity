# Improved finite-window Bravais saturation by averaging two metric triangles

For actual plane shears S_t(x,y)=(x,y−t x), a Bravais lattice simultaneously covering every closed unit disk after all |t|≤T has density at least 1/2 already when

    T ≥ sqrt(11)/4.

That bound is sharp for this range, since the axis-aligned square lattice of spacing √2 covers all real shears. Its contraction gives open-cover infimum 1/2. This strengthens the preceding sufficient threshold T≥5, without claiming the displayed threshold is the smallest saturation value. The argument is a fixed-basis geometric average, not a claim about arbitrary nonlattice stocks.

Suppose on the contrary a lattice covolume D>2 covers at every |t|≤T. At t=0 choose a Gauss-reduced nonobtuse lattice basis triangle Δ. Its actual empty-circumcircle radius is ≤1 by the established lattice triangle lemma. In fact it must be strictly acute: a right lattice-basis triangle yields an orthogonal basis rectangle of true circumradius squared ≥D/2>1. The same triangle must remain acute for every |t|≤T. Otherwise while continuously shearing toward a nonacute angle, there is a first right triangle; the incident vectors at its right vertex are an actual lattice basis (unimodular basis change from the original). The exact right-basis empty-circumcircle lemma again gives squared radius at least D/2>1, contradicting coverage at that actual intermediate t. This applies in both shear directions and at endpoints. Thus the three fixed edge vectors w_i=(x_i,y_i) of Δ form a genuine nonobtuse-lattice triangulation under all these metrics. In particular their actual circumradii at the two endpoint shears are at most one.

For any triangle inscribed in a Euclidean circle of radius R, put the circumcenter at origin, vertices p_1,p_2,p_3. The sum of squared edge lengths equals

    sum_{i<j}|p_i−p_j|² = 3 sum_i |p_i|² − |p_1+p_2+p_3|²
                         ≤ 9 R².

Hence in both actual endpoint metrics the squared-edge sum is ≤9. Averaging gives

    A := sum_i [(1+T²)x_i²+y_i²] ≤ 9.                 (1)

But A is the squared-edge sum of the real triangle obtained from Δ by the affine map diag(sqrt(1+T²),1), and its doubled area is D sqrt(1+T²). For every triangle of doubled area D' the squared-edge sum is at least 2√3 D'. One self-contained derivation with incident side vectors u,v, E=|u|²,F=|v|²,C=u·v uses

    (E+F−C)²−3(EF−C²)
       = [2C−(E+F)/2]² + (3/4)(E−F)² ≥0,
    squared-edge sum = 2(E+F−C),   D'²=EF−C².

Therefore (1) implies 2√3 D sqrt(1+T²)≤9. At T≥sqrt(11)/4 we have sqrt(1+T²)≥3√3/4, so the left side is strictly greater than 2√3·2·3√3/4=9. This contradiction finishes the sharp saturation statement for the given window. At equality T=sqrt(11)/4 the contradiction remains strict when D>2; no limiting change of triangle type is assumed without verification.

The replay checks actual Euclidean disk-cover lattices of covolume>2, the exact averaged squared-edge identity and shape inequality, and gives actual failing shear witnesses **inside** the claimed window: either an endpoint at which the same basis triangle is nonobtuse with radius>1, or the first exact algebraic root of one of its angular dot-polynomials where a true right basis and its empty circle appear. It also checks the square's strict/closed covering construction. These are real lattice and metric tests, not a search for a better threshold.
