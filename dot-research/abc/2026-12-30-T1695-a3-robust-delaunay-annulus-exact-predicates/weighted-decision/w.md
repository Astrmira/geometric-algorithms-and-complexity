# A3. Exact general weighted annulus predicate using rational hyperbolic strips

## Statement

Given distinct rational planar sites p_i, nonnegative rational weights w_i, and a proposed nonnegative rational movement scale delta, decide whether some finite circle center c and nonnegative radius R satisfy
```
| ||c-p_i||-R | <= delta w_i   for every i.
```
This is exactly the weighted four-site cocircular-perturbation predicate in the preceding robust exact-Delaunay radius theorem (within the stable order cell the adjusted points are automatically distinct and noncollinear, so a positive radius is forced). More generally it is weighted annulus feasibility for any finite stock. It is decidable by polynomially many univariate sign determinations of degree at most four over a real quadratic coefficient field; no multivariate CAD, general optimization or floating geometry is needed. The implementation and exact controls below include unequal and zero weights. This computes feasibility at a proposed scale, not the value of a general weighted infimum as a closed-form expression.

## 1. Eliminate the unknown circle radius

For any center c let d_i=||c-p_i||. The common radius intervals [d_i-delta w_i,d_i+delta w_i] have nonempty intersection if and only if
```
|d_i-d_j| <= K_ij :=delta(w_i+w_j)   for all unordered pairs i,j.
```
Their upper endpoints are nonnegative, so intersecting them with R>=0 does not change feasibility. This is just the pairwise equivalent form of max lower endpoint <= min upper endpoint; zero weights become exact radius constraints.

Let d=p_i-p_j, D2=||d||^2>0, m=(p_i+p_j)/2, X=d.(c-m), Y=perp(d).(c-m). If K>=sqrt(D2), the corresponding condition is automatic by triangle inequality. Otherwise it is exactly the following rational quadratic inequality:
```
4(D2-K^2)X^2 - 4 K^2 Y^2 <= K^2 (D2-K^2) D2.       (1)
```
At K=0 this is the bisector X=0, as expected.

For 0<K<sqrt(D2), use ordinary coordinates x=X/sqrt(D2), y=Y/sqrt(D2) centered at m with the foci at (+sqrt(D2)/2,0),(-sqrt(D2)/2,0). At fixed y, the absolute focal-distance difference is an even function of x, increasing with |x| (strictly for y!=0, and piecewise linear then constant for y=0). This follows by differentiating the difference at x>0, since t/sqrt(t^2+y^2) increases in t for y!=0. It starts at zero and tends to the focal separation. The equality to K is the usual hyperbola
```
x^2/(K^2/4) - y^2/((D2-K^2)/4)=1,
```
which follows by squaring the distance-difference equality; conversely the positive x location for each y satisfies the original positive difference (or check the strict monotonicity and equality solution). For y=0 the equality is simply |x|=K/2. Therefore difference <=K is exactly the region between the two hyperbola branches, yielding (1) after clearing denominators. This also makes the sign of the inequality, including its equality boundary, unambiguous.

Thus the admissible centers are an intersection of at most n(n-1)/2 closed rational quadratic strips. No unknown radius variable remains.

## 2. Reduce finite feasibility to a boundary

If all constraints are automatic, the center plane is unrestricted. Otherwise at least one of (1) is a genuine proper strip or a line. If the common intersection is nonempty, it contains a point on the equality boundary of at least one nontrivial constraint: from any feasible point move along a segment to a point outside that one proper strip, and take the first exit from the closed intersection. At that first exit the point is feasible and some constraint is tight. This argument handles unbounded intersections and singleton/one-dimensional intersections; it asserts a finite point (not an asymptotic direction).

Hence enumerate each nontrivial strip boundary, and test whether some actual point of it satisfies every strip. A K=0 boundary is an ordinary rational line, with rational linear parameter, giving polynomials of degree at most two after substitution.

For a K>0 boundary, write
```
A2=K^2 D2/4, B2=(D2-K^2)D2/4, A=sqrt(A2)>0.
```
In unnormalized coordinates X,Y the equality is X^2/A2-Y^2/B2=1. Its point (A,0) has coordinates in a degree-two real field; test it separately. Every other finite point can be parametrized by the line of slope t through (A,0). Solving the quadratic for its other intersection gives
```
H(t)=B2-A2 t^2,
X_N(t)=-A(B2+A2 t^2),
Y_N(t)=-2 A B2 t,
X=X_N/H, Y=Y_N/H.
```
Exclude the two roots H=0, which parametrize no finite point. Conversely for any boundary point other than (A,0), t=Y/(X-A) is finite and the formula recovers it; the only finite point with X=A is (A,0). Thus one rational parametrization covers both branches except the explicitly tested vertex. The center itself is
```
c=m + (d X + perp(d) Y)/D2.
```
Its numerator over H is a vector polynomial of degree at most two with coefficients in the real field Q(sqrt(D2)) (or rationals when D2 is a rational square). Substitute into every remaining rational quadratic strip and multiply by the positive H^2. Each constraint becomes a univariate polynomial inequality of degree at most four over that single quadratic field. The excluded denominator remains a separate nonzero condition. The tested boundary's own polynomial is identically zero.

## 3. Exact sign decisions and complexity

For such a finite univariate family, isolate the distinct real roots of all nonzero polynomials, including the denominator, and test every open cell between consecutive roots and every root itself. On each open cell all signs are constant, so a rational sample suffices. At a root, the polynomials sharing the root are zero and the signs of all others are given by a sample in its isolating neighborhood. All operations take place over a real quadratic field except for the single-variable roots, whose algebraic degrees over Q are at most eight when the polynomial is nonconstant of degree at most four.

The supplied implementation uses exact Sturm root counts, first making each polynomial squarefree by a gcd with its derivative. It isolates the union of distinct roots jointly via balanced rational subdivision in a Cauchy-bounded interval. If an interval has a single root of several polynomials, pairwise polynomial gcd Sturm counts certify whether these are actually the same root; otherwise subdivide. Endpoints are always chosen away from roots of the input polynomials. Once intervals each isolate one distinct root, the interval's right endpoint samples the adjacent open cell, and for the root itself signs are determined by the certified list of vanishing polynomials and signs of the others in the interval. This includes tangencies, common roots, constant and identically zero polynomials, as well as strictly excluded denominator roots. If no tested parameter cell or the separate vertex works, that boundary has no feasible point. Combined with the boundary argument this is an exact yes/no criterion.

There are O(n^2) boundaries and O(n^2) polynomials of constant degree per parametrization; signs, gcds and Sturm sequences over a fixed quadratic field use exact rational operations and sign-aware radical comparisons. Distinct roots of such constant-degree polynomials have separation bounded below by 2^{-poly(input bit length)}, so the balanced rational interval process has polynomial bit complexity. A conservative count without optimizing the sign arrangement is polynomial in n (O(n^6) root/sign tasks up to subdivision and algebraic arithmetic factors). For the robust-Delaunay local predicate n=4 is fixed. This supplies a fully exact weighted annulus decision rather than only a fixed-dimensional feasibility formulation.

## 4. Exact finite controls and independent comparison

The replay implements the quadratic-field arithmetic, rational strip coefficients, both hyperbola branches via the single-vertex line parametrization, the exceptional vertex and zero-K line, and exact joint Sturm isolation described above. For open parameter-cell or vertex witnesses it also substitutes the center back into the original focal-distance constraints and checks them by sign-aware squaring over the quadratic field, independently of the conic substitution. Root-only cases are certified by their isolating intervals and exact root membership/sign tests.

It tests 53 banks: three analytic unequally weighted diamond families below/at/above their exact threshold; two one-moving-endpoint families with three zero weights; square, noncyclic four, collinear zero-width and collinear positive-width endpoints; 12 random weighted stocks; and 22 independent uniform-weight random stocks compared to the separate nearest/farthest boundary-line rational minimization algorithm in the preceding uniform-annulus package. All exact comparisons agree. There are 163 boundary attempts, 161 univariate problems, 12,609 joint isolation nodes, 2,834 isolated distinct roots and 5,336 root/open-cell sign tests. Of the 32 feasible outcomes, 22 yield actual quadratic-parameter samples, two yield the separately tested hyperbola vertex, and eight are returned with exact root-interval certificates (including equality cases). The replay also tests 1,272 independent rational centers, comparing original weighted distance intervals to the quadratic strip inequalities directly. No numerical root finding or floating center fitting is used.

Files: A3-weighted-annulus-conic-Sturm-decision-replay.js, A3-weighted-annulus-conic-Sturm-decision-data.json. Dependencies: A3-robust-external-Delaunay-annulus-threshold.md (geometric local radius theorem), A3-uniform-annulus-width-exact-decision.md (independent uniform comparison).
