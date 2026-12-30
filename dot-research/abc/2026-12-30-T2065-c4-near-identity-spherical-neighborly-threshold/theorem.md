# Sharp asymptotic spherical k-trace threshold, with arbitrarily near-identity SPD forms

Fix d>=2. Restrict all sites to the unit sphere S^(d-1) in R^d, and allow ellipsoid centers and positive radii freely. Let

    D=binom(d+2,2)-1=d(d+3)/2,
    K=floor((D-1)/2).

For every N and every eta>0 there is a single stock of N distinct rational spherical sites such that ALL nonempty subsets of size k<=min(K,N) are strict exact traces of actual ellipsoids whose SPD form Q satisfies ||Q-I||_op<eta. Conversely if k>=K+1 and N>=k+D, no stock of N distinct spherical sites realizes all k-subsets even by unrestricted SPD ellipsoids. For example K=2,4,6,9 for d=2,3,4,5. The upper is a large-stock threshold, not a claim for arbitrary small N. For fixed d and fixed rational eta>0, the lower can be chosen with O_{d,eta}(log(2+N)) bits per rational site coordinate and per rational coefficient of each actual witnessing quadratic power (and thus per form, rational center and squared radius as well). The actual near-spherical form may vary with the target set. Neither part asserts the exact metric-palette cardinality for k>d.

## 1. Quadratic restriction and collision-free rational spherical curve

Real polynomials of total degree <=2 in d coordinates have dimension binom(d+2,2). Their restriction kernel on the unit sphere is exactly span(||x||^2-1). Indeed, if f=x^T A x+b dot x+c vanishes on the sphere, evaluating at plus/minus each e_i gives b_i=0 and A_ii=-c. Evaluating at (e_i+e_j)/sqrt(2) gives A_ij=0. Hence the spherical quadratic space has dimension D and contains the constant.

Use stereographic coordinates y in R^(d-1):

    H=1+||y||^2,   x=(2 y_1,...,2 y_(d-1),||y||^2-1)/H.

Substitute y_j=t^(5^(j-1)). Since every monomial in y of total degree <=4 has individual digits 0,...,4, its exponent under this substitution uniquely records the monomial (base-five expansion). Pulling back a degree-two f and multiplying by H^2 gives a polynomial of total degree <=4 in y, hence an injective univariate substitution on those pullbacks. The stereographic map covers the sphere except its north pole; a quadratic vanishing on its image vanishes over the sphere by continuity. Therefore the numerator polynomials from a basis of spherical quadratics remain a D-dimensional rational polynomial space after substitution. The associated curve produces distinct rational spherical points at distinct positive rational t (the first stereographic coordinate t distinguishes them).

## 2. An elementary local Chebyshev argument

By rational row elimination choose a basis P_1,...,P_D of the numerator polynomial space with distinct increasing lowest exponents m_1<...<m_D and nonzero corresponding coefficients c_i. For each prefix length j, its Wronskian is nonzero on some sufficiently small common interval (0,t0). Indeed the coefficient of t^(sum_{i<=j}m_i-j(j-1)/2) in the Wronskian is

    (product_i c_i) det[(m_i)_(h)]_(h=0,...,j-1; i=1,...,j)
      = (product_i c_i) product_{i<k}(m_k-m_i) !=0,

where (m)_h denotes a falling factorial and the latter determinant equals the Vandermonde because these are monic polynomials of successive degrees. Terms from any higher monomial exponent contribute only higher powers (or zero because a derivative vanishes). The displayed exponent is nonnegative since the m_i are distinct nonnegative integers. Each prefix Wronskian is therefore a polynomial with a nonzero leading term at zero; choose one common positive rational t0 so all are nonzero on (0,t0).

For completeness, nonvanishing of all prefix Wronskians gives the needed zero-count property directly by Rolle's theorem. If f_1,...,f_j have all prefix Wronskians nonzero on an interval, f_1 never vanishes. The j-1 functions (f_2/f_1)',...,(f_j/f_1)' again have every prefix Wronskian nonzero, because

    W((f_2/f_1)',...,(f_(h+1)/f_1)') = W(f_1,...,f_(h+1))/f_1^(h+1).

This identity follows by substituting f_i=f_1 g_i into the derivative rows successively (lower-triangular row elimination with diagonal f_1), then using g_1=1 and expanding the first column. Induction on j proves any nonzero linear combination of the first j functions has at most j-1 zeros counted with multiplicity: if a combination has j zeros on a finite subinterval, division by nonzero f_1 preserves them, and the derivative has at least j-1 by Rolle with the multiplicities, contradicting induction. The derivative-identically-zero case makes the normalized combination constant and has no zeros unless the combination is zero. This proves the local Chebyshev property without invoking a black-box interpolation theorem.

## 3. Interpolation gives each strict trace by an SPD form close to I

Choose N distinct rational parameters in (0,t0) once. For any target of k<=K of them, impose P(t)=P'(t)=0 at each selected parameter, using the first 2k+1 numerator basis polynomials. There are 2k homogeneous linear conditions on 2k+1 rational unknowns, so a nonzero rational linear combination exists. The zero-count property shows it has exactly those k double roots and no other zeros in the interval. Since the multiplicities are even, orient P so it is positive off the target. Divide by H^2 to recover the restriction of a rational quadratic f. It vanishes exactly at the selected parameters and is strictly positive at every outsider. Choose a positive rational delta smaller than every outsider value (if no outsiders, any positive delta suffices). Then the actual quadratic power

    F(x)=||x||^2-1 + epsilon (f(x)-delta)

is strictly negative at every selected site and strictly positive at every outsider, for any epsilon>0. Choose epsilon rational sufficiently small so the quadratic form Q=I+epsilon A_f has operator distance <eta from I and remains positive definite (e.g. via a rational maximum absolute row-sum bound). Completing the square gives center -Q^-1 B/2 and squared radius B^T Q^-1 B/4-D0 for power F=x^TQx+B dot x+D0. Since at least one selected power is strictly negative, that squared radius is strictly positive. Thus each witness is a genuine, not degenerate, ellipsoid.

This uses the same spherical stock for every target subset, not separate point placements. Because all of the finitely many witnesses have strict signed powers, if desired tiny rational perturbations of the sites give an off-sphere general-position trace construction, with the same genuine witnesses. The spherical upper below does not apply to those off-sphere perturbations.

### Fixed-d bit size

The preceding elimination basis and its Wronskian leading coefficients depend only on d. A positive rational t0 can be chosen by comparing each Wronskian's leading term with the sum of its higher-order coefficients on t sufficiently small; its denominator is a finite d-dependent constant. Pick t_i=t0 i/(N+1). Every coordinate is a quotient of fixed-degree rational polynomials at t_i, so has O_d(log(2+N)) bits. The double-root system has fixed size 2k x (2k+1) with rational polynomial entries of the same bit bound. Its rank is exactly 2k: if its nullspace had dimension >=2, a nonzero combination in it could impose an additional zero at any other interior parameter, contradicting the zero-count property. Clear denominators and use alternating maximal minors for a nonzero integer kernel vector; fixed matrix size bounds coefficient bits by O_d(log(2+N)). The finitely many outsider values are rational of that same bit order; choose delta as half their positive minimum (or 1 if no outsiders). Then normalize the full perturbation coefficient vector to integers by clearing denominators, and choose epsilon = min(1/2,eta/2)/(1+sum absolute integer coefficients). For fixed rational eta this still has O_{d,eta}(log(2+N)) bits, and the SPD row-sum margin is strict. Matrix inversion at fixed d also preserves the claimed bit order for the actual rational center and squared radius. If eta is not fixed, its required precision contributes separately.

## 4. Spherical upper by Radon dependence

For any distinct spherical stock, map each site to its evaluation vector under a fixed basis of the D-dimensional spherical quadratic space including the constant. These vectors lie in affine dimension <=D-1. Any D+1 of them have a nonzero affine dependence: partition its nonzero coefficients into disjoint nonempty positive and negative parts, normalize their positive sums to one, and obtain intersecting convex hulls. The smaller part has size <=floor((D+1)/2)=K+1. For any k>=K+1 and N>=k+D, choose a target containing the smaller part but none of its opposite part, filling the remaining required sites from unused stock (there are at least N-(D+1)>=k-1 unused sites). Their evaluation vector hulls intersect. A strict ellipsoid trace would be a strict affine separator by its quadratic-power coefficient functional, contradicting the intersecting hulls. This proof uses all quadratics, not only SPD matrices; the impossibility is therefore stronger than claimed. It holds for arbitrary spherical stock, unlike the special construction of the lower. No claim about off-sphere stocks follows.

## 5. Independent exact controls

The companion replay constructs the numerator space using literal polynomial integer dictionaries and a separate leading-exponent elimination, independently solves exact double-root systems on actual rational spherical sites, checks all strict physical power signs in original coordinates, and checks rational row-sum SPD bounds at each witness. Several dimensions and subset sizes are included; the finite banks need not be asserted to lie inside the tiny analytically chosen t0, since their signs are actually solved and tested independently. An upper Radon control explicitly obtains intersecting rational lifted hulls, fills the chosen target size, and checks the equal weighted evaluation vectors. The analytic proof, not a finite experiment, covers all fixed dimensions and arbitrary N.
