# Polynomial pencils attain stronger inscribed facet-transversal exponents in dimension eight and beyond

Fix integers s≥1 and d≥3s+2. Set D=(s+1)/2+(d−1)(d/s−1) and E=2D−s−1. For every sufficiently large N there are rational inscribed simplicial d-polytopes on N vertices, with O_(s,d)(log N)-bit coordinates, whose largest facet-free vertex set has size
```
 O_(s,d)( N^(1−1/D) (log N)^(E/D) ).
```
For d=8,s=2 this has D=45/2 instead of 50 in the original line method. For d=11,s=3 it has D=86/3. Taking s=floor((d−2)/3) gives D=Θ(d); take the better between this and the [graph-plane method](../c6-graph-plane-facets/README.md) at individual dimensions (for d=9 that earlier D=29 is slightly better than the pencil's 59/2). This is a construction-side bound, not a matching universal upper on the facet-transversal ratio. The argument does not close dimensions 4–7.

## 1. Univariate curves with anisotropic coefficient ranges

Use integer q→∞ and
```
 B=ceil(q^[d(d−1)/s−(s−1)/2] (log q)^[2d(d−1)/s]),
 B_i=B q^(s−i),   M=B q^s,   H=product_i B_i.
```
Grid points are (x,y)∈[q]×[M]. For each of H choices j_i∈[B_i] take the curves y=c+Σ_{i=1}^s j_i x^i. Their intercept classes partition the grid for a fixed coefficient vector, with ≤(s+1)M occupied intercepts and ≤q points each. Any d points on the same curve have distinct x, and their polynomial curve is unique (d>s).

For any retained V larger than a sufficiently large constant times M, group within each curve into groups of a=floor(|V|/[4(s+1)M]), losing at most |V|/4 in total per slope vector. Declare all d-subsets of each group to be edges. Average degree is Θ_(d,s)(H a^(d−1)), maximum O_(d,s)(H a^(d−1)). For k fixed sites in an edge with 2≤k≤s+1, after specifying the s−k+1 smallest coefficient ranges, the remaining k−1 coefficients and the intercept are uniquely determined, by generalized real Vandermonde on k distinct positive x values (Descartes' rule of signs bounds the number of positive roots of a nonzero sum of k distinct monomials by k−1). The number of choices of the free smallest ranges is at most H^((s−k+1)/s). For k≥s+1 there is at most one curve. Since each group membership is unique once its curve is fixed, the k-fold co-degree is at most a^(d−k) H^max((s+1−k)/s,0).

Apply the same [Balogh–Solymosi container theorem](https://arxiv.org/abs/1704.05089), parameter τ=C/[a H^(1/(d−1))], as in the companion graph-plane proof. The co-degree ratios are bounded by fixed multiples of C^−(k−1) H^[(k−1)/(d−1)−min(k−1,s)/s], and the exponent is nonpositive. Fixed edge retention 1/4 per container removes a constant fraction of its vertices by the degree bound. Repeatedly regroup the curves on each induced restriction. In O(log q) steps this reaches sets of size O(M) with terminal log count O(M H^−1/(d−1) log²q). All independent sets for the global curve edges are retained since every grouped edge is a designated curve edge. Constants depend on d,s only.

## 2. Draw, prune, and reach every size

Retain each grid point independently with p=c/(q H^(1/d)), small constant c>0. The expected sample size is c f(q), f(q)=M H^-1/d, and a terminal intersection has mean O(f(q)/q). The terminal log count is the same order because H^(1/[d(d−1)])≍q(log q)². Chernoff and union bound ensure all terminal intersections are O(f(q)/q). There are at most (s+1)HM q^(d+1) oversized (d+1)-subsets on graph curves, so the expected number sampled is O(c^(d+1)f(q)). Delete one point per oversized witness; with the usual Markov/lower-tail estimates and c small this leaves at least c0 f(q) points and no curve with more than d selected points. Every retained d-tuple on a curve then consists of its full retained contents. A facet-free subset cannot contain one of the d-edges certified below, so has size O(f(q)/q). The B choice gives f(q)≍q^D (log q)^E, monotone with adjacent ratio tending to one. For any large prescribed N take the least q with c0 f(q)≥N and prune surplus vertices; strict support is hereditary.

## 3. Squaring realizes genuine strictly empty spheres

Put z=√x, t=q^-3 and Y=y+t z. Use d−1 features
```
 U=(Y,x,x²,…,x^(2s),xY,…,x^sY, optional distinct powers of z above 4s).
```
On y=p(x)=c+Σj_ix^i the affine feature space is the span of distinct monomials with powers 0,2,…,4s and 1,3,…,2s+1, and the optional extra powers: subtract the known even polynomial from each x^iY to isolate t z^(2i+1). On each such curve, d distinct positive z give invertible evaluation of these d distinct powers by Descartes' rule. The intended score
```
 (Y−p(x))²−t² x = (y−p(x))²+2t z(y−p(x))
```
is zero on the curve and ≥1/2 off it (the raw graph residual is a nonzero integer). It is Y² minus an affine linear form in U. Scale all the other coordinates in U by small λ, and interpolate the extra square norm on the full-rank d rows as in the companion graph-plane packet. The new norm residual equals this score plus λ² times an explicitly linearly interpolated bounded error. It vanishes on all d selected curve sites and stays strictly positive off their curve, yielding a strict empty sphere. The same multiquadratic determinant norm argument bounds the inverse evaluation matrix by q^O_(d,s)(1), so a uniform inverse-polynomial λ suffices. Rational perturbation on a polynomial grid preserves these strict inequalities and full-rank witnesses while excluding larger degenerate facets; inverse stereographic projection produces the claimed rational inscribed simplicial supports. See the companion proof for the square norm interpolation and exact support identity; the univariate rank certificate above replaces its generic-position filter.

## 4. Scope of score dimensionality

The particular full numerical score matrix before scale/interpolation has exact rank 3s+3 when the x-grid has at least 2s+1 points, the y-grid at least three, and each coefficient j_i and c independently has at least three values. Its column functions Y², Yx^i (0≤i≤s), and x^k (0≤k≤2s) are independent by identifying polynomial coefficients in Y at each x, then in x. Their coefficients as functions of (c,j) are independent: constant Y² coefficient, separate linear j_i coefficients, and each square coefficient grouping uses a disjoint nonempty quadratic-monomial set, plus the constant adjustment at x^1. Evaluation on a three-value-per-axis coefficient grid is injective for these degree-at-most-two polynomials. Thus the rank is 3s+3, and for s=2 no Euclidean squared-sphere score matrix in R^6 (rank at most 8) has these full numeric scores, even after positive row and column rescaling. This only limits this numerical encoding, not sign-equivalent representations or other constructions in d=7.

Replay: python -B check.py | diff - CHECK.txt. The exact rational examples verify two supports each in d=8 and d=11; the asymptotic construction and rank assertions are analytically justified.
