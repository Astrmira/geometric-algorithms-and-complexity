# Abstract bounded gradient defects: optimal uniform convex/concave minorants, gauge-frustration paid approximation, and exact additive certificates

Complements the exact signable mixed convex/concave integer gradient solver. This gives conditional additive-error approximations when actual pair aggregate functions do not all have compatible curvature. Uses standard hull constructions and known correlation SDP/random hyperplane rounding; the new application is actual weighted Boolean defect minorants with hard-domain gauge compatibility and exact bit-polynomial retained objective. No generic small frustration/error claim.

## 1. Actual aggregate costs and hard-compatible gauges

As in abstract_integer_gradient_separable_Boolean_defect_aggregate_curvature_gauge_difference_LP_submodular_slope_interval_bitpolynomial_optimization_proof-20261227.md, finite bounded integer potentials with hard difference constraints form nonempty feasible domain S. Compute sharp coordinate bounds [L_v,U_v] and attainable integer differences using exact shortest path closure. Fixed vertices become unary/constant. Group all actual weighted Boolean defect terms (or finite piecewise-affine costs) on each unordered pair u,v into one aggregate f_e(d), d=φ_v−φ_u in its sharp attainable interval I_e. Actual Boolean windows are two consecutive integer states per coordinate, so aggregate breakpoints finite polynomial in actual term count.

A sign gauge reverses selected potential orders. For every hard difference inequality φ_v−φ_u≤c not redundant over independent tight bounds (U_v−L_u>c), impose same gauge on endpoints. Contract all such required-equal components. Remaining cross-component hard inequalities redundant whichever gauge chosen (exact sharp bound check); transformed hard domain consists of same-gauge difference bounds and unary ranges, hence sublattice. Cross-gauge pair has full independent difference range. This hard condition is never relaxed or charged as a soft defect. Any sign assignment to the contracted components is hard-compatible. Unary costs retained exactly by previous solver.

## 2. Conservative paid approximation by exact variations

For each actual aggregate pair on its attained integer interval, obtain min m_e and max M_e, variation w_e=M_e−m_e≥0. Subtract m_e as global constant; deviation nonnegative bounded by w_e, better than using entire raw owner mass. If f_e convex on attainable interval, retaining requires same sign; if concave, opposite sign allowed; if both, no sign restriction. If neither, this conservative version omits its deviation entirely, paying exact safe charge w_e. A concave-only pair within hard-equal component likewise forced omitted. Same/opp constrained pairs between components can conflict. Let forced charge B0 sum of mandatory omitted variations; let sign graph of remaining curvature-constrained soft pairs have weights w_e and desired product s_e∈{+1,−1}. Constant zero-variation cases harmless.

For any hard-compatible gauge, omit just pair deviations whose sign requirement it violates in addition to forced ones, retain all others exactly. The preceding bit-polynomial solver applies to retained pairs and exact unary/hard terms. For returned actual feasible x, using true optimum x* as comparator in retained objective,
F(x)−F(x*) ≤ B0 + total weight of violated desired signs.
Proof: dropped deviations nonnegative and bounded by their charged variations, and retained minimizer has no greater retained cost than x*. No approximation of hard constraints, no false physical reward.

## 3. Optimal uniform one-sided curvature minorants (stronger than dropping)

On each sharp attained integer interval I_e, linearly interpolate the aggregate cost f_e between consecutive integer states. Compute lower convex hull g_e^+ (greatest convex minorant), and upper concave hull h_e^− (least concave majorant). For weighted Boolean windows all slope changes at finite endpoint-neighbor breakpoints; for arbitrary supplied finite piecewise-affine integer cost include its finitely many segment endpoints (intermediate collinear points unnecessary). Thus exact hull construction polynomial in finite breakpoints and rational bit sizes, not numerical interval length.

Convex option same gauge:
Δ_e^+ = max_{d in I_e integer}(f_e(d)−g_e^+(d)) ≥0.
This is optimum possible uniform one-sided error among convex functions g≤f_e on integer states. Indeed any such discrete convex function linearly interpolated on integer states is convex and ≤interpolated f, hence ≤greatest convex minorant; cannot have smaller sup gap. Values between integer breakpoints piecewise linear, extrema computed at finitely many breakpoints of envelope and f; h/g breakpoints chosen among f breakpoints, integer. 

Concave option opposite gauge:
Δ_e^− = max_{d in I_e integer}(h_e^−(d)−f_e(d)),
g_e^− = h_e^−−Δ_e^−.
Then g_e^− concave, g_e^−≤f_e, and f_e−g_e^−≤Δ_e^−. This is OPTIMAL uniform one-sided error among concave minorants on integer states, even though a greatest concave minorant need not generally exist. If concave g≤f and f−g≤ε on integer states, linearly interpolate: g+ε is concave majorant of f and so ≥least concave majorant h. At a maximizing integer state for h−f, h≤g+ε≤f+ε, hence ε≥Δ_e^−. Shifted h attains the bound. Constant cost/minorant option shows both optimal errors ≤ variation w_e (for convex hull directly constant m_e below; for concave by optimality). A singleton interval costs exactly, affine both gauges exact.

These constructions known one-dimensional convex/concave envelopes; application here is optimal uniform curvature minorants of ACTUAL gradient pair aggregate defect costs. They do not replace actual objective when claiming physical result.

For each pair choose minorant corresponding to gauge sign product: same→g^+, opposite→g^−. Since hard gauge compatibility as above, all same-gauge surrogate pair terms convex on actual interval, all cross terms concave on full independent range. Thus exact mixed solver applies ALWAYS for any hard-compatible gauge after choosing its minorants. Keep arbitrary unary functions and hard constraints exactly. Let \widetilde F_g denote resulting surrogate. For every actual feasible x:
\widetilde F_g(x)≤F(x)≤\widetilde F_g(x)+Σ_e Δ_e^{gauge}.
Solve surrogate exactly by previous bit-polynomial solver, obtain actual integer x_g. Then 
\widetilde F_g(x_g)≤OPT≤F(x_g)≤OPT+Σ_e Δ_e^{gauge}.
In particular [\widetilde F_g optimum, actual evaluated F(x_g)] is a rigorous A POSTERIORI interval certifying additive optimality gap in this actual feasible domain. It may be tighter than sum error. Exact if endpoints equal. No evaluation of pseudo word. This improves dropping terms while maintaining explicit measured guarantee (if errors large, may still be weak).

## 4. Choosing gauge by weighted frustration and standard SDP

Hard-equal components fixed equality; for any pair within same component only same gauge possible, its approximation error Δ^+ mandatory baseline. Between different components, both gauge products allowed. Preferred sign is same if Δ^+≤Δ^−, otherwise opposite. Set excess weight w_e=|Δ^+−Δ^−| and add min(Δ^+,Δ^−) to baseline B_min. Then total uniform error for any hard-compatible gauge is EXACTLY
B_min + Σ_{e violated preferred sign} w_e.
Zero-excess pairs irrelevant. In conservative paid version §2 baseline and sign weights instead the forced omitted variations and curvature-constrained pair variations. Both reduce to weighted signed frustration on contracted abstract graph. No generic small optimum q; can also simply try any gauge (e.g. all same) and compute exact actual gap.

Let W=Σ_e w_e over sign edges. If W=0 trivial. Let q=min attainable violated weight over all sign gauges (possibly unknown). Standard correlation SDP minimize
v(X)=Σ_e w_e (1−s_e X_{uv})/2,
subject X PSD and diagonal1 at contracted vertices. Any actual sign gauge gives rank-one feasible X and same weight, hence SDP optimum≤q. Use exact rational PSD witness X with value v; e.g. standard additive-precision SDP optimizer, verify positivity/diagonal/objective. One can approximate optimal correlation to any desired additive η: mix it by small τ with identity to make strict positive definite margin τ, approximate off-diagonals rationally within τ/(2n), preserving diagonal1 and PSD because operator perturbation≤n·entry error. Objective variation bounded by O(Wτ), so rational witnesses of desired precision exist and standard polynomial weak SDP optimization yields them at binary precision (weights finite rational). The probabilistic inequality below conditional on a verified witness, not trusting an unverified approximate solution.

Take unit vectors z_u with Gram X. Draw standard isotropic Gaussian r; sign assignment σ_u=sign⟨z_u,r⟩. For required product s_e, angle θ_e between z_u and s_e z_v in [0,π], violated-sign probability θ_e/π by rotational symmetry in their two-dimensional span (collinear endpoints understood). Put p_e=(1−s_e X_uv)/2=sin²(θ_e/2). Concavity of sin on [0,π/2] gives sin(θ/2)≥θ/π. Therefore
Pr(edge violated)≤√p_e.
Weighted Cauchy-Schwarz:
E[paid weight]≤Σ w_e√p_e ≤√[(Σ w_e)(Σ w_e p_e)] = √(W v).
Markov, if RHS positive, probability at least1/2 paid≤2√(Wv). Best of independent repeats gives amplified success, always evaluating actual violated edge weight exactly. If v=0 all positive-weight preferred signs consistent (edge endpoints collinear appropriately); deterministic sign propagation suffices. No hidden assumption q small. For near-optimal v≤q+η this is ≤2√(W(q+η)) with probability≥1/2. This is standard hyperplane SDP approximation bound (not claimed novel rounding).

For finite precision implementation one can replace ideal Gaussian/factors by rational approximations at arbitrarily small additive expected paid error ζ>0. To see rigorously, truncate Gaussian coordinates at T with total tail probability≤ζ/(4W) (normal tail bound, T polynomial in logarithm of desired precision and dimension's square root as usual). Approximate sampled Gaussian vector in Euclidean norm and a factor of verified rational PSD X (e.g. LDL with approximated square roots) so on truncated event each dot-product error≤a for chosen a>0. Each exact unit-vector Gaussian dot has N(0,1) law, hence probability |dot|≤a≤sqrt(2/π)a. Union bound over n signs gives sign-vector mismatch probability ≤ tail + O(n a) plus arbitrarily small sampling discretization error. Set a≪ζ/(Wn). Gaussian samples can be generated to that precision by finite-bit uniform quantiles with truncation (standard numeric approximation, binary precision polynomial in logs of these quantities); on central truncated interval quantile derivative bounded by reciprocal Gaussian density, finite exponential of T² giving polynomial precision bits. Thus choose cumulative mismatch probability≤ζ/W, since total weight bounded W, extra expectation≤ζ. Use conservative threshold 2(√(Wv)+ζ), exact actual sign/paid check, same Markov. This asserts additive precision control, not exact machine sampling of continuous values. All final actual optimization and cost evaluation exact rational/integer.

For resulting gauge, solve exact surrogate or retained objective. With probability≥1/2 the uniform additive guarantee is:
- paid version OPT+B0+2(√(Wv)+ζ);
- minorant version OPT+B_min+2(√(Wv)+ζ).
Every returned word feasible regardless low-frustration event; bound is additive, not multiplicative. Use best actual objective among repeats and exact lower/upper certificates per chosen minorant. No generic guarantee B0, B_min, q or actual interval variation small.

## 5. Scope

All pair hulls use ACTUAL sharp attainable integer intervals, and all gauge choices obey hard nonredundant difference constraints before sign optimization. No unsafe reversal of nonredundant hard sums, no penalty for violating physical hard constraints, no hidden bit-width enumeration. Known convex hull construction and SDP hyperplane rounding explicitly credited as primitives; new composition is weighted Boolean gradient-defect shape errors with exact mixed signable solver and actual certified objective bracket. Formal abstract mathematics, no generic signed-exact-one representation promise or complexity inclusion.