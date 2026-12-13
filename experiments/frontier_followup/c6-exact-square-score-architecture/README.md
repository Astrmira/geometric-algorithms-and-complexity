# Rank limits of the exact square-score architecture in C6

This applies to the exact squared-residual parametrization used in
[polynomial pencils](../c6-polynomial-pencil-facets/README.md), not
sign-only realization of equivalent trace families.

Let V be an m-dimensional function space on the sample X, and consider
scores indexed by a product parameter grid (at least three distinct
values per coordinate),

    S_a(x,y) = (y − Σ a_i φ_i(x))² − g(x),

with at least three distinct y at each x. Its exact score matrix rank is
(1+m+\dim(VV)), where VV is the span of products. Indeed the parameter
evaluation matrix interpolates all monomial coefficients of total degree
at most two, so the score span equals the coefficient span. The coefficient
of y² is isolated by the three y evaluations at each x. Removing that
coefficient leaves the independent y-linear block V and the remaining
constant block VV. A fixed g does not change this decomposition.

For any m linearly independent real analytic functions on a connected
interval, choose a basis with strictly increasing valuations at an
interior point by elimination of lowest nonzero Taylor terms. Valuations
of φ1φj for 1≤j≤m and φiφm for 2≤i≤m are 2m−1 strictly distinct in
increasing order, hence dim(VV)≥2m−1. For sufficiently many generic
sample sites, the exact rank is therefore at least 3m. Euclidean ball
scores in R^(d−1) lie in the span of [||P||²,P,1], of rank ≤d+1.
Thus d≥3m−1. In particular no analytic nonlinear basis with an
intercept and two independent slopes fits the d7 exact-score budget.
For m=3, equality dim(VV)=5 means one quadratic relation among the
three projective coordinates. On a patch where φ1≠0 this is an
irreducible real affine conic in (φ2/φ1,φ3/φ1): a factorization would
force a linear identity by analytic continuation. If there is no
such relation, rank is 10, requiring d≥9.

## Even arbitrary discrete features force a large independent stratum

Take V=span(1,φ,ψ) of rank three on the sample. The d7 exact budget
gives b=dim(VV)≤4. If b=4 there are at least two independent quadratic
equations in the planar image (φ,ψ). Two such quadratics either have
at most four common points, or share a line: an irreducible common
degree-two component makes them proportional, and a nonreal common
line requires its conjugate in real polynomials, again making them
proportional. In the common-line case the residual linear factors
leave at most one additional point. The result is at most four
point strata or one line and one point. If b=3, V contains the
constant and is closed under multiplication, so it consists of
functions on at most three distinct feature points (polynomial
interpolation separates any finite subset of distinct feature points).

For an exact d7 score factorization (even up to fixed positive row
and column scale factors) let Q have rows [||P||²,P,1]. If b=4 the
global score span and the scaled Q span both have rank 8 and therefore
coincide. A line stratum has score rank ≤1+2+3=6, and a point stratum
has rank ≤3. If b=3 the global score rank is 7, so the Q space can
have at most one extra dimension, also after restriction; a point
stratum then has Q rank ≤4. In all cases affine span dimension in a
single stratum is at most Q rank−1, too small for seven affinely
independent points. Accordingly any designated seven-contact facet
hypergraph in this architecture has an independent set of at least
N/4 (N/2 in line-plus-point), since each stratum contains none of those
hyperedges. This is neither a bound on an arbitrary point configuration
nor an obstruction to changing all score values while preserving signs.

Exact Fraction controls verify conic, nonconic, four-point,
line-plus-point and three-point ranks. Replay: python -B check.py.
