# Abstract integer gradient path with binary bounds: exact weighted covering-subset identity for unit-window defects

This is a formal scope boundary for the preceding bit-polynomial gauge-convex/concave optimization theorem. Even a path of potential differences can encode arbitrary numerical covering-subset choices if its two-valued Boolean windows have flat nonconvex tails. We give exact reduction identities, not a broad complexity lower bound or external application.

## 1. Exact interval path reduction

Take n integer increments d_i=φ_i−φ_{i−1}, fixed endpoints φ_0=0, φ_n=T. For each i hard integral interval I_i=[L_i,U_i], and desired good window J_i⊂I_i a nonempty integral subinterval (Boolean window may be J_i=I_i∩[a_i,a_i+1]). Pay nonnegative w_i exactly when d_i lies outside J_i. No additional internal potential bounds beyond those implied by endpoints/increment intervals (any explicitly added redundant wide bounds harmless).

For any PAID set S, allow d_i∈I_i for i∈S and d_i∈J_i for i∉S. It is permissible that a paid edge ultimately chooses a good increment; paid cost then an upper bound on actual cost. Such assignment exists iff target T lies in the full integer interval of sums
[Σ_{i∉S} lower(J_i)+Σ_{i∈S} L_i,
 Σ_{i∉S} upper(J_i)+Σ_{i∈S} U_i].
To prove interval exactness, start all increments at lower endpoints and distribute any nonnegative integer excess up to the sum of available widths greedily; every integer within interval attainable, reconstruct integer potentials by cumulative sums.

Hence true minimum defect cost equals minimum Σ_{i∈S}w_i over S meeting this interval condition. One direction: any actual increments supply their true defect set S and pay exact cost. Other direction: any feasible paid set S provides an actual increment word with cost at most Σ_S w_i. Taking minima proves equality.

Write baseline bounds L_0=Σ lower(J_i), U_0=Σ upper(J_i). If T∈[L_0,U_0], optimum0. If T>U_0, every paid set lower sum ≤L_0≤U_0<T, so only upper expansion matters:
min Σ_{S}w_i such that Σ_{i∈S}(U_i−upper(J_i)) ≥ T−U_0.
If T<L_0 analogous lower expansion cover with widths lower(J_i)−L_i. Edges with empty J_i always defective, charge fixed w_i and use I_i as their baseline; remaining problem as above. This is exact potential-path optimization by a weighted covering subset problem. It permits pseudo-polynomial DP in total integral expansion or weights, not an automatic bit-polynomial solution. Extra nonredundant intermediate potential bounds may destroy this simple formula and are excluded.

## 2. Explicit binary-data subset-sum identity with unit Boolean windows

Given positive integers a_1,...,a_n, binary-encoded nonnegative weights w_i, and positive integer B, choose scale M=2n+1. Let path increments
0≤d_i≤1+M a_i,   d_i integer,
endpoints φ_0=0, φ_n=T=n+M B.
These are ordinary exact difference constraints, variables may be constrained to finite bounds 0≤φ_i≤T (automatically by nonnegative increments and endpoint). Actual coordinate for objective x_i=d_i. Unit Boolean-defect penalty w_i 1[x_i∉{0,1}], i.e. good window [0,1].

Baseline U_0=n, upper expansion M a_i, so by §1
min actual weighted Boolean defects = min {Σ_{i∈S} w_i : Σ_{i∈S} a_i ≥ B}.
For clarity, direct proof with EXACT defect set also works: any actual set S of increments≥2 gives T≤n+MΣ_{S}a_i. Conversely for a covering S, choose these increments in [2,1+M a_i] and others in[0,1]. Their attainable integer sum interval is [2|S|, n+MΣ_{S}a_i]. Upper endpoint≥T by covering, lower endpoint≤2n<T since B≥1 and M=2n+1. Hence exact S feasible, each chosen edge genuinely defective. If no covering set exists, even all hard bounds cannot attain endpoint (exact infeasible). 

Taking w_i=a_i, cost≤B iff some subset sums EXACTLY B: cover requires ≥B and weight threshold ≤B then equality. This is a direct formal identity with the usual subset sum question on binary integer data, no claim about every nonconvex instance or arbitrary algorithms. It explains why a bit-polynomial optimization theorem cannot casually extend from verified convex/concave aggregate pair costs to arbitrary nonconvex tails even on a path.

## 3. Relation to gauge solver scope

For x_i=d_i with wide hard interval, defect values on 0,1,2,3,... are 0,0,w_i,w_i,..., slopes 0,+w_i,0,... . If attainable interval contains all of 0..3, this is neither convex nor concave. Thus that pair is outside proved gauge mixed convex/concave aggregate scheme (some special numerical instances may have narrower attained ranges, still not generic). Hard path graph itself acyclic and simple; graph sparsity alone does not remove binary numerical covering choice. All arithmetic and examples purely abstract. Related positive exact solver and its gauge/finite label hypotheses in abstract_integer_gradient_separable_Boolean_defect_aggregate_curvature_gauge_difference_LP_submodular_slope_interval_bitpolynomial_optimization_proof-20261227.md. No external application.