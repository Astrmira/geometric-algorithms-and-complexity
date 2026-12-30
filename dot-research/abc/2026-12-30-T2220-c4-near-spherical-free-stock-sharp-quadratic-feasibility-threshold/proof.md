# C4: sharp all-subsets feasibility beyond the unit sphere

Let d>=2 and M=binom(d+2,2), the dimension of all real quadratic polynomials in d variables including constants. Put K=floor((M-1)/2). For every N and positive eta,rho there is a rational N-site stock in R^d of norms within rho of 1, in affine general position, such that every nonempty subset of size at most K is a strict exact trace of some physical ellipsoid with positive definite matrix Q satisfying ||Q-I||_op<eta. Conversely if k>K and N>=k+M, no stock of N points realizes all k-subsets by strict quadratic separators, hence not by ellipsoids.

This is feasibility on a nearly cospherical stock, not a metric-palette cardinality result. Relative to the sharp sphere feasibility threshold floor((M-2)/2) of T2065, it gains one precisely for d=0 or 1 mod 4.

## 1. Upper bound

Lift each site into R^(M-1) by its linear and quadratic monomials. Radon's theorem on M+1 sites gives disjoint nonempty subsets with intersecting lifted convex hulls. The smaller side has size at most floor((M+1)/2)=K+1. If k>K, extend this smaller side to k sites by adding sites outside both Radon sides; N>=k+M suffices, including the case where the smaller side has one site. The larger side remains entirely outside. A strict quadratic separator would separate intersecting convex hulls by an affine functional, impossible.

## 2. Rational spherical Chebyshev curve

Use y_j(t)=t^(5^(j-1)) for j=1,...,d-1, H=1+sum y_j^2, and the rational unit sphere parametrization u(t)=(2y_1,...,2y_(d-1),sum y_j^2-1)/H. Choose a rational basis G_1,...,G_(M-1) of quadratics modulo ||x||^2-1 (e.g. all monomials except x_d^2). The polynomials H^2 G_i(u(t)) are independent. Indeed in formal y variables they have degree at most 4. Substitution by successive powers of t with radix 5 sends distinct monomials of those degrees to distinct exponents. If a linear combination vanishes, the corresponding quadratic vanishes on the sphere except its stereographic pole, hence on the whole sphere by continuity. Testing at ±e_i and (e_i+e_j)/sqrt(2) shows it is a scalar multiple of ||x||^2-1. This is zero in the quotient.

Echelon the numerator polys in increasing lowest exponents and flip each sign if necessary, so the lowest exponents are strictly increasing and leading coefficients positive. Their prefix Wronskians have positive leading terms: differentiating monomials gives a determinant of falling factorials in the exponents, the ordinary positive Vandermonde, times a positive monomial coefficient and t power. Therefore on one common interval (0,t0) every prefix Wronskian is positive. The same remains true if we append 2t^E H^2 for any integer E>4*5^(d-2), whose lowest exponent exceeds every preceding numerator degree. Such an oriented extended complete Chebyshev system has the usual bound of at most r-1 zeros counted with multiplicity for a nonzero combination of its first r functions (successive Rolle using nonvanishing prefix Wronskians).

For clarity about sign: at any increasing ordered evaluation nodes the corresponding full determinant is nonzero by that zero bound, has constant sign on the connected ordered domain, and as nodes coalesce its sign is the positive Wronskian times the positive Vandermonde factors. Repeated double interpolation nodes use positive divided difference limits and retain a nonzero confluent determinant by the same zero bound. Consequently if r is odd, a function given by the last basis function plus a linear combination of the preceding r-1 functions, vanishing at (r-1)/2 specified distinct double nodes, is positive to the right of all nodes: its value is the ratio of positive ordered confluent determinants (with the extra test row last). The zero-count bound means those are all its zeros, exactly double, hence it stays positive at every other point of the interval.

## 3. Physical ellipsoids, including the extra radial mode

Choose distinct rational stock parameters in (0,t0). For a target of size j<=K, fill the required double interpolation nodes with K-j additional distinct rational dummy nodes in that interval not among the stock parameters. These impose no extra actual hits. If no outsider stock labels exist we may choose any small positive shift instead of a minimum outsider value.

If M is even, the first M-1 spherical numerators have odd size 2K+1. The preceding positive interpolant gives a physical quadratic G(x) vanishing at the specified nodes and positive on every outsider stock parameter. For that target choose rational s strictly between zero and the minimum outsider power. The physical ellipsoid power ||x||^2-1+epsilon(G(x)-s), epsilon rational and sufficiently small positive, has exactly the desired strict signs on u(t) and Q arbitrarily close to I. This case already follows from T2065.

If M is odd, use the appended positive radial numerator and M=2K+1. For every target solve the square confluent system uniquely for a rational coefficient vector c so that
    f(t)=2 t^E + sum_i c_i G_i(u(t))
has K double zeros. Invertibility is the zero-count bound for the first M-1 functions; the final coefficient +1 and the ordered confluent determinant ratio give strict positivity at every outsider. Fix rational s between zero and the minimum outsider evaluation. Now set the common physical stock p_delta(t)=(1+delta t^E)u(t) with a single sufficiently small rational positive delta. The actual power
    F(x)=||x||^2-1+delta(sum_i c_i G_i(x)-s)
has on that stock
    F(p_delta(t))/delta → 2t^E+sum_i c_i G_i(u(t))-s.
The limiting signs are strictly negative on the target and positive on all others. There are finitely many target subsets, so one sufficiently small delta preserves all their signs and makes all Q=I+delta A positive definite with ||Q-I||_op<eta, and equally ensures norm closeness. Completing the square gives a strictly positive squared radius for any of these polynomials because at least one selected stock point has negative power. All coordinates and coefficients can be rational. A further sufficiently small rational generic perturbation of sites preserves the entire finite set of strict signs, while making all standard generic affine determinants nonzero.

Thus there is a sharp one-point feasibility gain off the sphere when M is odd. No quantitative coordinate bit bound, no stronger universal palette lower bound and no general arbitrary-axis-ratio claim is made.

## 4. Independent actual physical rational control

Use actual 22 sites in R^4 with t=i/64, i=1,...,22; E=101, delta=10^-20. This is not assumed to lie inside the theoretical common Wronskian interval. A direct exact check refits the actual physical powers: fix radial coefficient +1, solve 14 simultaneous exact value/derivative equations in 14 remaining quadratic coefficients by denominator-cleared integer matrix solve, for eight specified seven-subsets. Verify all outsider physical powers strictly positive before shifting, every double zero, and the strict negative/positive actual signs after shifting by half the smallest outsider power. Gershgorin row sums on the quadratic perturbation are <1/100. All 176 strict site signs and 112 value/derivative zeros pass. This numerical bank is a finite control only; the analytic argument above establishes every subset on suitable rational stock. Run `python replay.py` with SymPy to reproduce `native.jsonl`.

Independent idea: radial Chebyshev mode and determinant orientation were suggested by a separate mathematical review; root proof audit above and independent native replay use a separate denominator-cleared solve rather than alternating minors.
