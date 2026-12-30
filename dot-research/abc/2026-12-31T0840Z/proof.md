# A1: genuine global fixed-frame separation by near-resonant drift, already for three Euclidean sites

## 1. Statement

The preceding near-rational drift counterexample improved the best coherent phase of one specified limiting rational frame, but did not compare other fixed orientations. This note strengthens it to a strict separation from **every fixed orientation globally**, using the simplest right triangle of three literal Euclidean stations. No artificial feature grouping or extra facets are needed.

Let X~N(0,I₂), and topologically use the complete graph on the three sites
 P₀=(−1,−1), P₁=(1,−1), P₂=(1,1).
Use the actual nearest-terminal feature of strict Euclidean greedy descent, with ordinary nearest tie resolution. Let L(σ,R,τ) be its deterministic physical-query rounding loss. All three active nearest-terminal rays have equal positive Gaussian surface weight w=1/(2√(2π)). Normalize the first-order loss by wσ.

Then **every fixed frame**, even with an arbitrary spacing-dependent choice of its torus phase, has limiting inferior normalized loss at least 1/(2√2). This value is attained by some fixed phases in particular fixed frames. Yet the moving frame R_σ=Rot(σ/50), with the fixed phase τ=(1/2+1/50,1/2+1/50), has limiting normalized coefficient at most 0.333700192564, strictly below 1/(2√2)=0.353553390593… by at least 0.019853198029 (a simpler rational analytic lower improvement is >0.0116).

Equivalently, the infimum over all **fixed-frame leading optima** is strictly above the limiting superior of the actual globally optimized orientation-and-phase loss. This establishes that adding the O(σ) angular-drift parameter to the previous finite-frame global leading approximation is not merely technically convenient: one cannot generally replace it by optimization of all fixed-frame leading coefficients.

These are first-order deterministic quantization asymptotics for actual physical queries, not a stochastic dither model, and we do not claim to compute the exact optimum over all bounded drift values.

## 2. Actual nearest-terminal geometry

All three squared site norms equal 2. Their complete graph serves every ordered distinct database-target row directly, so every generic physical query terminates at the unique nearest site from any start. Equal norms mean nearest site maximizes p·q. The three active boundary rays from the origin are

| pair | primitive comparison normal | active ray direction |
| --- | --- | --- |
| 0,1 | m₁=(1,0) | (0,−1) |
| 1,2 | m₂=(0,1) | (1,0) |
| 0,2 | m₃=(1,1) | (−1,1) |

Each pair difference is exactly 2mᵢ; evaluate their dot products on the stated ray to see the pair tied strictly above the third site. The opposite supporting half-ray is inactive. All offsets are zero. All ordinary active tie kernels apply independently of which adjacent site is chosen on a ray; codimension-two center ties have only O(σ²) mass. Under standard Gaussian the three normalized surface samples have p=t times the corresponding unit ray direction with t>0 distributed as T=|Z|, Z~N(0,1).

## 3. Exact global optimum among fixed frame leading coefficients

For the planar ordinary phase formulas, an axis primitive normal has A_axis(ρ)=dist(ρ,1/2+Z). For a diagonal ±(1,1), writing u=ρ mod1 in [0,1),
 A_diag(ρ)= (u²−u+1/2)/√2.
Its minimum is 1/(4√2) at the half phase, its maximum is 1/(2√2) at the integer phase, and it is 1/√2-Lipschitz on the torus.

Every fixed orientation belongs to one of three cases.

**A leg direction is an axis.** Since the two leg comparison normals are perpendicular, both are axes and the third direction is diagonal. Up to square symmetry and harmless sign choices their normalized coherent phase objective is
 A_axis(x)+A_axis(y)+A_diag(x+y).
(Sign x−y instead of x+y has identical optimal value.) Moving each torus coordinate to 1/2 decreases its own axis cost by its torus displacement and can increase the third cost by at most 1/√2 times the sum of those displacements. Since 1/√2<1, the unique optimum modulo integer phases is x=y=1/2. Then the diagonal phase is an integer and the objective is exactly 1/(2√2).

**The diagonal direction is an axis.** Then both other directions are diagonal. Their minimum contributions are each 1/(4√2), while the axis term can be zero. These three individual minima are simultaneous: choose the axis as x and the other primitive normals as (1,−1),(1,1) (signs immaterial), take τ=(1/2,0). Thus the optimum again equals 1/(2√2).

**None is an axis.** A nonaxis rational normal m with primitive nonzero absolute components a≥b≥1 has individual best coefficient
 A_m(1/2) = a/(4||m||)+(b²−1)/(12a||m||) ≥ 1/(4√2),
because ||m||≤√2 a. An irrational normal has dither projection coefficient: if its largest absolute unit coordinate is a≥1/√2 and the other b, its moment is a/4+b²/(12a)≥1/(4√2). Hence in this case the *sum* of the three leading terms is at least 3/(4√2), strictly above the value in the preceding cases. This bound does not require that different rational facet phases can individually attain their minima simultaneously.

These cases exhaust every rotation and reflection (the latter can also be reduced by square symmetry). The fixed-frame phase theorem's uniformity over phases establishes the same limiting inferior lower bound for any phase sequence in that frame. Thus the static global leading optimum is exactly 1/(2√2), normalized by w.

## 4. Explicit drifting choice strictly beats every fixed frame

Take limiting frame identity, angle drift θ=γσ with γ=1/50, and torus phase τ=(1/2+γ,1/2+γ). The previous crossover law for ordinary features, with J=+90° rotation, gives each ray's leading contribution as w E A_{m_i}(m_i·τ−γ m_i·Jp). For our three actual rays
 m₁·Jp = T,   m₂·Jp = T,   m₃·Jp = −√2 T
in their respective normalized surface marginal laws. Applying the same expectation notation T to the different facets requires no joint equality assumption.

The first two phase arguments are 1/2+γ(1−T); the third is 1+γ(2+√2 T). For any real t, A_axis(1/2+t)≤|t|. Also for any u≥0 the periodic diagonal formula gives
 A_diag(1+u) ≤ 1/(2√2)+(u²−u)/√2.
This is exact for 0≤u≤1; for u≥1 the right side is ≥the periodic maximum and hence still an upper bound. Thus the unbounded half-normal tail causes no omitted remainder.

Let k=E T=√(2/π), E T²=1. Summing these three pointwise upper bounds and moments gives the drifting leading objective C_drift(γ) at most
 1/(2√2) + γ [2 E|1−T|−√2−k] + γ² [3√2+4k].                 (1)

This is a rigorous inequality, not a Taylor approximation. The coefficient of γ is strictly negative: Cauchy–Schwarz gives E|1−T|≤√(E(1−T)²)=√(2−2k), and π<22/7 implies k>3/4. Consequently 2E|1−T|<√2 and the linear coefficient is <−3/4. The quadratic coefficient is <17/2, since √2<3/2 and k<1 (the latter follows strictly by Cauchy–Schwarz, or π>2). Hence γ=1/50 gives a strict improvement over the static global minimum of more than
 (3/4)/50 − (17/2)/2500 = 29/2500 = 0.0116.
This already proves the global fixed-frame separation independently of any numerical integration.

For a sharper rigorous bound, E|1−T| can be evaluated as
 2 Pr(T≤1)−1−k+2k exp(−1/2),
 Pr(T≤1)=k ∫_0^1 exp(−t²/2) dt.
Both the integral and exponential have elementary alternating Taylor series with decreasing term bounds. The standalone rational replay gives intervals
 E|1−T| ∈ [0.535377321547, 0.535377321548],
 linear coefficient ∈ [−1.141343480081, −1.141343480080],
 quadratic coefficient ∈ [7.434178930330, 7.434178930331],
 and improvement from (1) ∈ [0.019853198029, 0.019853198030].
Therefore its upper bound on C_drift is in [0.333700192563, 0.333700192564], as stated. The actual drifting coefficient may be smaller, because we used pointwise periodic upper bounds. The interval concerns the proved **upper bound**, not an assertion of equality to the true global drift optimum.

For the actual probability, multiply the normalized coefficient and its improvement by the common w and then σ. The crossover theorem ensures the leading coefficient for this fixed γ,τ exists; thus the actual globally optimized K_σ (normalized by w if desired) has limsup at most the proved drifting upper bound. This is strictly below the infimum of all fixed-frame limiting optima from §3.

## 5. Independent exact control

The replay checks all six strict direct-navigation rows, nine exact nearest-ray comparisons, primitive normals, equal site norms, and active ray orthogonality. Two independent 100×100 rational torus phase banks (both axis-frame types, 20,000 comparisons) certify the static objective bounds using exact rational-square inequalities and exactly one optimum per bank. Additionally 3,044 nonaxis primitive directions through component size 100 verify the elementary unit-vector lower condition; 9,003 exact rational phase-envelope comparisons check the periodic unwrapped inequalities independently across many integer wraps. Exact Machin π and dyadic square-root intervals, plus alternating Taylor integration of exp(−t²/2), certify the Gaussian coefficients and strict improvement. The geometry and all rational/interval decisions are exact. No exploratory floating search or numerical finite-σ Gaussian simulation is used as proof.

Files: A1-undithered-global-drift-right-triangle-replay.js and -data.json. Dependencies: A1-undithered-grid-phase-law.md; A1-undithered-grid-diophantine-rate.md; A1-undithered-near-rational-rotation-crossover.md. Strengthens earlier A1-undithered-truncated-ray-drift-improvement.md from one limiting frame to global static-frame separation; clarifies necessity of the drift option in A1-undithered-general-drift-finite-reduction.md.
