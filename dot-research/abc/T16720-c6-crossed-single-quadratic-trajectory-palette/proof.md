# C6: Complete crossed clique palettes on ONE quadratic normal trajectory

**Theorem.** For arbitrary m,k≥3 there are mk distinct real abscissae X_ab and quadratic polynomials H_ab(d) such that, along the single real parameter d, every pair in any fixed row and every pair in any fixed column is a strict lower-hull edge of the points (X_ab,H_ab(d)) for some d. All row-pair activations lie in a band disjoint from the band of all column-pair activations. The coefficients and suitable activation times can be rational. In particular the two pair palettes have independence at most m and k respectively. This is a genuine realization in the single quadratic trajectory model, not merely two arbitrary normal hemispheres. The coefficient stock (X_ab,A_ab,B_ab,C_ab) in R⁴, H=A d²+B d+C, has every prescribed pair strictly exposed by a normal (-s,d²,d,1). A small rational coefficient perturbation preserving every chosen parameter and its strict pair support gives affine general position if desired.

**Scope.** The free constant feature C_ab here is essential to the stated construction. We do not claim C_ab=X_ab² as in the particular Delaunay thin hierarchy of the main monograph, nor inscribability of this coefficient stock, nor small independent sets of its full tetrahedral facet hypergraph. The preceding independent actual inscribed two-layer tetrahedral construction is a different theorem. The new result removes an apparent two-activation scale obstruction specifically for a common quadratic trajectory.

## 1. A complete local pair palette with quadratic coefficient exactly x²

Fix k. Choose increasing positive dyadic x_b and positive decreasing dyadic R_b, indexed b=0,...,k−1, as follows:
    x_0=1, R_0=1/16;
    R_h=min(R_{h−1}/4,1/(64 x_{h−1}³));
    x_h=1024 x_{h−1}²/R_h².
All ratios x_h/x_{h−1} exceed two. Define
    h_b(t)=1/x_b+x_b² t(t−R_b).
For every a<h, set the rational time
    t_{a,h}=R_h−1/(R_h x_h x_a²).
Then R_h/2<t_{a,h}<R_h, by x_h R_h²=1024 x_{h−1}². The chord through (x_a,h_a(t)),(x_h,h_h(t)) is strictly below every other point at this time.

Proof: write xp=x_{h−1}, t=t_{a,h}. For any older b<h,
    |h_b(t)−1/x_b| ≤ xp² R_h(1+R_h) ≤1/(32 xp),
using R_b≤1. For distinct older a,b, the exact residual above the tangent line of x↦1/x at x_a is
    1/x_b−(1/x_a−(x_b−x_a)/x_a²) = (x_b−x_a)²/(x_a² x_b) ≥1/(4 xp),
since the ratio of distinct abscissae is at least two. In particular, the tangent of slope −1/x_a² translated to pass through the actual h_a still excludes all other older labels with gap at least 3/(16 xp).

Direct substitution gives
    h_h(t)=−x_h/x_a²+1/x_h+1/(R_h² x_a⁴).
It is strictly negative: the positive terms are less than x_h/(2x_a²) by x_h R_h²=1024 xp², x_a≥1 and x_h≫xp. The deviation of h_h from the translated tangent at x_h equals
    E=1/x_h+1/(R_h² x_a⁴)−h_a(t)−1/x_a.
Its absolute value is at most 1/R_h²+3 because 0<h_a(t)≤1/x_a≤1. Thus the exact chord's slope differs from −1/x_a² by at most
    (1/R_h²+3)/(x_h−x_a) ≤ 2(1/R_h²+3)/x_h <1/(128 xp²).
Here R_h≤1/16, so the final inequality follows directly from x_h=1024 xp²/R_h². The support shift at each other older abscissa is at most 1/(128 xp), smaller than its positive residual. The exact chord slope is still strictly negative. For every later b>h, R_b<R_h/4<t, so h_b(t)>0, whereas the chord at x_b>x_h has value strictly less than h_h(t)<0. This excludes every outsider. All chosen times and heights are rational. (The first pair has no other older labels; the same estimates and future exclusion apply.)

The construction is stable under independent positive scalings of abscissa and time: for x'_b=λx_b, t'=μt, take R'_b=μR_b and C'_b=λ² μ²/x_b. Then
    h'_b(t')=C'_b+(x'_b)² t'(t'−R'_b)=λ² μ² h_b(t'/μ).
Thus the new quadratic coefficient is still exactly the square of the new abscissa, and all pair activations persist after scaling. The explicit dyadic sequence is very high precision (exponential bit growth in k); this is not an O(log k)-bit theorem.

## 2. Shared quadratic trajectory by exact cross-leakage cancellation

Take independent copies of Section 1, with abscissae x_a and y_b, local time parameters S_a and R_b, constant features C^X_a and C^Y_b, and profiles
    h^X_a(s)=C^X_a+x_a² s(s−S_a),
    h^Y_b(t)=C^Y_b+y_b² t(t−R_b).
Scale their abscissae so that all sums X_ab=x_a+y_b are distinct. For example choose the entire y range smaller than the smallest positive x gap; the x and y orders themselves remain strict. Scale their local time variables independently so that every chosen pair activation t of the Y palette and s of the X palette is positive and less than one-third of both minimum abscissa gaps. This scaling is possible by Section 1 and leaves the precise quadratic coefficients unchanged.

Let L>0, and on the common trajectory parameter d put
    g(d)=−2L(d−L)d,
    H_ab(d)=h^Y_b(d−L−x_a)+h^X_a(d−y_b)−x_a² y_b²+g(d)x_a.
This expression is genuinely quadratic in d for every (a,b). The cross term −x_a²y_b² neutralizes the unwanted curvature of the second palette within every row AND of the first within every column. The shared gate g(d) is the nontrivial additional device: it lets the same linear-in-abscissa supporting slope switch which macro coordinate is activated in two distant d bands.

## 3. Every row pair survives all other rows

Fix a row a and a local pair b<c in its Y palette. Let t be its chosen activation and ℓ_R its strict local chord slope; take d=L+x_a+t. At this d, the H profile as a function of y_b within row a is h^Y_b(t) plus an affine function of y_b, because
    h^X_a(d−y_b)−x_a² y_b²
     = C^X_a+x_a²(d²−S_a d)+x_a²(−2d+S_a)y_b .
Consequently the actual row chord has slope
    s_R=ℓ_R+x_a²(−2d+S_a)
with respect to X_ab=x_a+y_b. The gate g(d)x_a is constant within a row. The local pair support is strict against every other label of that row, exactly and for every L.

For an outsider (i,j) with i≠a, compute the value of H_ij(d)−s_R X_ij minus the common value on the chosen pair. Divide by L² and take L→∞ while all scaled local data are fixed. The first profile h^Y_j(d−L−x_i) is independent of L, whereas h^X_i(d−y_j)/L²→x_i². The gate divided by L² tends to −2(x_a+t)x_i. The subtracted −s_R X_ij is only O(L). The limit of the full comparison is therefore
    x_i²−x_a²−2(x_a+t)(x_i−x_a)
       =(x_i−x_a)²−2t(x_i−x_a)>0,
because 0<t<min positive x gap/3. This is strictly positive also for i<a. Hence every other row lies strictly above this local chord for sufficiently large L.

## 4. Every column pair survives all other columns

Fix a column b and a local pair a<c in its X palette. Let s be its local activation and ℓ_C its strict local chord slope, and take d=y_b+s, independent of L. Within column b,
    h^Y_b(d−L−x_a)−x_a² y_b²
      = C^Y_b+y_b²((d−L)²−R_b(d−L))
             + y_b²(−2(d−L)+R_b)x_a .
The column chord therefore has slope
    s_C=ℓ_C+y_b²(−2(d−L)+R_b)+g(d).
The gate term is linear in X within that column. Every other label in the column is strictly above its local chord for every L.

For outsider (i,j) with j≠b, use H_ij(d)−s_C X_ij minus the common minimum value, divide by L², and send L→∞. The first profile contributes y_j² at leading order; the second is independent of L. The gate g(d)x_i is exactly canceled by the same gate contribution in −s_C(x_i+y_j), leaving −g(d)y_j/L²→−2(y_b+s)y_j. The other slope contributions are O(L). Therefore the limit is
    y_j²−y_b²−2(y_b+s)(y_j−y_b)
      =(y_j−y_b)²−2s(y_j−y_b)>0.
Thus all other columns are strictly excluded as well. Finiteness gives one sufficiently large rational L working simultaneously for every row and column pair. The row times are L+x_a+t, the column times y_b+s, in disjoint bands for large L. Every required pair is the unique two-label minimum of a linearly tilted height profile, with no ties at outsiders.

## 5. Actual four-dimensional coefficient stock and limitations

The resulting table of quadratic coefficients H=A d²+B d+C defines points (X,A,B,C) in real four-space. At each selected d, the strict lower pair is exactly the strict exposed edge of this stock under the linear functional (-s,d²,d,1), with s its actual chord slope. Because all X are distinct, the equality of a selected pair is automatically restored after small changes in the stock by recomputing s from that pair's chord; all outsider inequalities are strict and hence survive. Thus every label is an extreme vertex (slightly tilt a pair normal to distinguish its endpoints), and sufficiently small rational generic perturbations can ensure full affine dimension and affine GP, preserving every chosen row and column pair support at its old parameter value. This gives an actual coefficient geometry result in a common conic of normal directions. The normal curve lies in the ratio coordinates d²,d,1, although the slope coordinate s varies with the pair.

The pair palettes alone have independence at most m and k, with a common arbitrary full stock not needed for the combinatorial bound. This is NOT the original C6 facet-independence closure. In particular the four coordinate features include a free constant C, not necessarily the squared abscissa as required by some thin Delaunay cluster constructions. No sphere-preserving lift or full facet claim is asserted.

## 6. Exact finite controls

check.js uses BigInt dyadic representations (numerator, base-2 denominator exponent) without floating-point arithmetic. First it verifies the explicit local palette up through k=6, including all outsider determinants. Then it generates the scaled crossed coefficient stock and every row/column pair activation for five banks. Each support comparison, multiplied by its positive abscissa gap, is a polynomial of degree at most two in L. Evaluate at L=0,1,−1, recovering its exact coefficients; for local same-row/column outsiders its quadratic and linear coefficients must be zero with positive constant, and for every other group its quadratic coefficient must be positive. Derive an explicit positive dyadic L by an integer bit-length domination bound for all coefficients, then independently reevaluate every direct support inequality at that L. All displayed banks use L=16 after scaling the local abscissae to small ranges. This is finite exact verification of the formulas, not a general claim that L=16 always works. The included proof is valid for all m,k.

Replay: node check.js > actual.json ; cmp actual.json control.json
