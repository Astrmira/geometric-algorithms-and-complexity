# Explicit polynomial gap at every rational strict phase and global Lipschitz geometry of E

This quantitative supplement strengthens rational-depth-three-plus-global-strict-gain-euclidean-tree-potentials.md. It gives a uniform explicit denominator lower bound, rather than purely existential perturbation size, and a useful continuity estimate for the uniform Euclidean energy. The exponent is deliberately conservative; it is not claimed to be sharp.

## 1. Uniform denominator gap

Let a=P/T∈(0,1) in lowest terms of canonical continued-fraction depth≥3. For every integer q≥1,

    D(q+a)−E(q+a) ≥ 1/(800 T⁸).

The same residual rational certificate works for all integer q.

Use the actual rational Euclidean tree and singleton-high perturbation scheme of the converse theorem. Every positive edge weight is an integer multiple of 1/T: recursively the subproblem weights are integer multiples of 1/P, multiplied by P/T, and the attached leaves also have this denominator. Thus each distinct positive edge weight differs by at least 1/T. The leaves with identical energy and different column potentials can be chosen with potential gap Δℓ≥2/T, by the core b-vs-smaller-edge relation. The exact selected-column derivative on any tree edge is bounded by one in absolute value: cut the edge and sum column derivatives on one side (row derivatives zero); these are one +1 and all others −1/(T−1).

Choose probability bias ε=1/(4T), transferring from the low-potential leaf to high-potential leaf. The minimum probability remains at least 3/(4T), and the derivative of expected total energy per T is

    g1=ε Δℓ/(T−1)≥1/[2 T²(T−1)]≥1/(2 T³).

For each selected column define polynomials S_C(x),B_C(x) as in the converse (selected raw energy and total energy per T). At x=0, derivative absolute values satisfy |S'_C(0)|≤2a≤2 and |B'_C(0)|≤2a≤2 because each edge derivative≤1 and appropriate total masses a or P. Their quadratic coefficients satisfy S2≤T (at most P incident edges) and B2≤2 (total P+T−1 edges). Hence f_C(x)=S_C(x)−B_C(x) obeys

    |f_C(x)−f_C(0)|≤4x+(T+2)x²≤5x
for 0≤x≤1/(T+2).

Choose the fairness-repair columns I,J to have distinct base energies. Each energy is an integer multiple of 1/T², so |f_I(0)−f_J(0)|≥1/T². For x≤1/(20T²), this difference at x remains at least 1/(2T²), by the preceding variation bound. The exact rational fairness-weight correction

    θ(x)=−Σ_C w_C f_C(x)/(f_I(x)−f_J(x))

therefore obeys |θ(x)|≤10T² x, because Σ w_C f_C(0)=0. Its energy effect is θ(x)[B_I(x)−B_J(x)]. Since the two B's agree at zero and their derivative difference≤4, quadratic-coefficient difference≤2, one has |B_I(x)−B_J(x)|≤5x for x≤1/2. The absolute total energy correction is consequently at most 50T² x². The uncorrected mixture's quadratic coefficient is nonnegative, since it is a mixture of sums of squared actual edge weights.

Take the explicit rational step

    x=1/(200T⁵).

All original positive edges remain positive since x<1/(2T). The exact probability correction has magnitude ≤1/(20 T³)<1/(4T), so all mixture probabilities remain positive. All denominator and derivative bounds above apply. Thus the common repaired energy satisfies

    e(x)−E(a) ≥ g1 x−50T² x²
               ≥ (g1/2)x
               ≥1/(800 T⁸).

The selected-high singleton covariance argument from the converse is exact for this x>0 and all integer translations q; no small spectral slack assumption needed. This proves the asserted denominator lower bound for the unrestricted true invariant.

## 2. Uniform Euclidean E is globally Lipschitz (constant 3 suffices)

For rational residual means 0<a'<a≤1 use the exact uniform Euclidean transport optimum at a, after repeating its finite table enough that M rows, T=M/a columns and T'=M/a' columns are all integer. Scale EVERY original entry by s=a'/a; each original column now has margin a', and each row has mass s. Add T'−T new columns of margin a' by an arbitrary nonnegative transportation filling the missing row mass 1−s. This is possible because

    (T'−T)a'=M(1−s).

The resulting actual row-one table with all column margins a' has square energy at least s² times the original total, divided by the larger column count T'=(1/s)T. Therefore the true uniform scalar Euclidean optimum obeys

    E(a')≥s³ E(a).

Monotonicity in a follows by repeating a uniform a' table to match column count and adding (a−a')T new rows whose column contributions sum exactly a−a' each; this preserves all original squares or increases them. Thus

    0≤E(a)−E(a')≤E(a)(1−s³)≤a·3(1−s)=3(a−a'),

using the row mass square cap E(a)≤a. For arbitrary irrational endpoints use continuity of E proved directly via the Euclidean finite-prefix tail bound in the irrational converse (or the displayed rational Lipschitz bound itself yields the unique continuous extension). Integer translation E(q+a)=q+E(a), E(0)=0,E(1)=1 therefore makes E globally 3-Lipschitz on its full mean domain.

## 3. Consequence for transfer from deeper rational phase points

Combine with the already established unconditional D Hölder modulus on any compact 1<µ≤B (dominated-fair-defect-weighted-continuity.md). There exists C_B such that

    |(D−E)(µ)−(D−E)(ν)| ≤ (C_B+3)|µ−ν|+C_B√(B|µ−ν|).

Thus a rational depth≥3 point q+P/T has an explicit open interval of strict gain around it; for example, choose distance δ>0 such that the right side is ≤1/(1600 T⁸). Then throughout that interval the gap is ≥1/(1600 T⁸). This can give a universal numerical lower bound near rational prefix boundaries without relying on deep Euclidean remainders being uniformly away from zero.

The denominator exponent 8 is a rigorous uniform lower estimate only. It does not describe the actual optimum gap or actual asymptotic phase-boundary cusp. A sharper quantitative classification remains a distinct research direction.