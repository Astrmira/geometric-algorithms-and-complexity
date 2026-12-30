# Verified isolated class-4 local contrast minimizer and strict nearby upper witness

This establishes a **local** exact critical point of the ordinary eight-site two-metric C4 geometry. It does not prove the global critical ratio equals this number and does not improve the global lower bound. It does supply a slightly tighter strict physical global upper witness.

Work in the basis of the two common principal axes. Normalize translation and independent positive rescaling of the coordinates by fixing x_2=0,x_1=1,y_0=0,y_7=1; the remaining 12 coordinates and positive endpoint ratios r,s are the 14 shape variables. Independent axis rescaling changes both endpoint coefficients by the same positive multiplicative number, so s/r and the C4 axis-ratio contrast sqrt(s/r) are unchanged. This is a continuous valid gauge in a neighborhood of the constructed stock. Use the pinned chart-4 triangle orientation code 30328992650626643.

For a four-label set q, let I_q(t) be its signed row-order determinant of columns x,y,x²+t y²,1. In the strict complete pair cover the two crossing owner inequalities have signs determined by the rank-one limits, as in the previously derived exact crossing-product criterion. Around our stationary stock, the orientation code and all rank-one signs stay fixed and all crossing inequalities except the following eight are strictly inactive. Write F_i≥0 for the eight signed endpoint-power owner inequalities, at r for the four sources and s for the four sinks of the unique flip DAG:

    low:  {2,4,6,7}, {0,1,5,7}, {0,3,4,6}, {3,5,6,7};
    high: {2,4,5,6}, {0,1,2,3}, {1,3,4,5}, {1,5,6,7}.

The order and orientation-dependent signs are independently regenerated from the actual crossing graph in `check-v2.py`. The analytic candidate is a solution of the 22 polynomial equations in the 14 shape variables and eight scaled KKT multipliers μ:

    F_i=0 (i=1,...,8),
    J_F^T μ = (0,...,0,−s,r).

The right side is r² times the gradient of objective f=s/r. These equations are polynomial with rational/integer coefficients (explicit determinants and their derivatives in `system.py`). The numerical pilot `solve.py` found a nearby root and an approximate inverse Jacobian; these are proposals only. The literal rational center, approximate inverse, and cube radius 10^−35 reside in `stationary-candidate.json`.

## Exact proof of existence, isolation and local minimum

`check-v2.py` evaluates the polynomial system, its Jacobian etc. with exact Fraction interval arithmetic (SymPy is used solely to differentiate the exact polynomials). With the supplied rational inverse proposal A, it checks that the interval infinity row norm of `I−A J` on the cube is <10^−20 and the map `z↦z−A K(z)` carries the cube strictly into the cube with image radius <half the original radius. The exact derivative bound implies a contraction, and A is invertible (I−AJ has norm <1 at the root; hence AJ, and therefore A, is invertible). Thus there is exactly one real root of the stated KKT system in this tiny cube. No numerical root solver is trusted. The checker proves

    39.8014705967588398852416461277 < sqrt(s/r)
      < 39.8014705967588398852416461278

by exact rational squared comparisons (endpoints enclose the root; the literal interval arithmetic is non-strict but the displayed decimal outer rounding has strictly positive margin). It independently verifies all 56 nonzero triangle signs, all 60 crossed rank-one determinant signs and all 52 inactive endpoint owner inequalities, and the eight exact active masks. In particular the root is in the intended strict orientation class, and the local nonstrict feasible constraints are precisely the eight F_i≥0, plus nonactive strict inequalities.

All eight μ_i are positive. Exact interval row elimination proves the active Jacobian J_F in the 14 shape variables has rank 8. Let P denote an invertible eight-column submatrix, Q its six complementary columns. The checker interval-encloses a basis T for the true six-dimensional tangent nullspace via the block [-P^{-1} Q; I] (reordered according to the selected variables). For the true Lagrangian f−∑λ_i F_i with λ_i=μ_i/r², the scaled Hessian is

    H = r² ∇² f − ∑ μ_i ∇² F_i,

where the only nonzero entries of r²∇²f are H_rr=2s/r and H_rs=H_sr=−1. Exact interval matrix multiplication and six-step LDL elimination certify every positive pivot of `T^T H T`. The last pivot is about 0.000178304, so positivity is nontrivial but strict. To bound denominator growth, the verifier outward-rounds every interval operation in this stage on a rational 10^−70 grid; all inclusions remain exact and no floating values are used in the proof of the six positive pivots.

For completeness, these verified conditions imply a strict local minimum without invoking a numerical optimization result. If there were a sequence of distinct nearby feasible shapes with f≤f_* and tending to the root, normalize their displacement vectors and pass to a convergent unit direction d. First-order feasibility gives ∇F_i·d≥0 for all active i. Stationarity and positive multipliers imply ∇f·d≥0, whereas the non-increasing objective gives ∇f·d≤0. All active directional derivatives are therefore zero. The limiting direction d belongs to the certified tangent nullspace. The exact second-order Taylor expansion of L=f−∑λ_i F_i at the root gives L−L_*>0 along the sequence, since gradient L=0 and its Hessian is positive on d. But f=L+∑λ_i F_i≥L and f_*=L_*, contradiction. This is a strict local minimum of the closed endpoint inequalities in the normalized variables; the continuous gauge extends that local result to equivalent nearby ungauged shapes. As the active crossings are equalities, the root itself is not a strict complete cover at precisely these endpoint coefficients. Increasing the metric span outward makes all crossed owner signs strict, and the crossing-product/physical center argument gives strict actual covers approaching this local infimum.

## Strict rational nearby global upper witness

Use the first 12 coordinates of the rational center as the actual stock (not an interval or numerical root), reconstruct its true exact crossing thresholds and choose the two metric coefficients just outside their extrema, with padding 1±10^−35. `stationary-nearby-witness.json` contains this literal rational stock, its two rational coefficients and claimed rational upper `39.8014705967588398852416461278`. `nearby-replay.py` is the independent standard-library-only physical center/strict radius replay, not the stationary system checker. It verifies all 28 pairs by two metrics, all 56 orientation determinants, 30 literal segment crossing thresholds, 204 outsider squared powers, exact strict radius expansions, and the strict squared rational contrast bound. This gives the improved **global upper bound** `<39.8014705967588398852416461278` irrespective of the local-minimum proof. It improves `<39.80147061`, but no matching global lower bound follows from it.

Reproduction: run `python check-v2.py` from this directory (requires SymPy), then `python nearby-replay.py` (stdlib only). `check-v2.log` and `nearby-replay.txt` are the successful literal exact outputs. `solve.py` is optional numerical discovery; it is not a trusted component. The earlier exact checker attempt `check.py` was stopped after confirming contraction and strict signs because unrounded rational interval inverse denominators grew too large; v2 is the complete rigorously verified calculation. The isolated local result and the strict nearby upper are separate from the still ongoing global lower proofs.
