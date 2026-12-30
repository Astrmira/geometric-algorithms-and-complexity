# Exact submodular base-polytope dual gives a combined coordinate/parity target budget

2026-12-28 C7. Addendum to actual signed gauge-submodular surrogate dominance and strongest-bound proofs. Uses standard Edmonds submodular min–max/base polytope and rational optimization/separation, with short self-contained reduction. New scoped integration: actual omitted physical residual preference costs and exact dual coordinate penalties share one necessary gap budget, enabling target-safe affine rechart before tightness. Prior B4 weighted parity budget/circuit pins credited, not reproven as a new generic method.

## 1. Actual chart and submodular lower objective

Use verified target-preserving actual affine odd chart on independent bits b, giving original physical material weight W. Original N material/row IDs proper square cubic, N divisible3; every chart word odd, so W≥N/3 and exact iff W=N/3. A measured gauge b=b'+g and verified fractional dominance surrogate f(b')=W_θ(b'+g) from previous proofs is submodular. Actual exact objective difference

    W(b'+g) = f(b') + sum_a h_a r_a(b'+g),
    h_a≥0, r_a actual affine parity bit in {0,1},

where each h_a is omitted nonnegative residual physical material multiplicity (possibly rational fraction), and r_a is its nonpreferred evaluation bit. This is exact pointwise; no original physical constraint removed. Gauge bijective. Any other independently verified submodular lower f with an exact nonnegative affine preference difference also works. Let m=min_{b'} f(b') acquired exactly by rational SFM (or chosen by optimized strongest-bound LP in preceding note). If m>N/3 this chart contains no exact target; otherwise define Δ=N/3−m≥0.

## 2. Exact Edmonds dual and polynomial rational acquisition

Write set S={i:b'_i=1}, ground set V=[d], F(S)=f(S)−f(empty). Define normalized submodular base polytope

    B(F) = { s∈R^d : s(T)≤F(T) for all T⊆V, s(V)=F(V) },

with s(T)=sum_{i∈T}s_i. Nonempty: for any permutation π and its prefixes A_j, greedy vector s_{π_j}=F(A_j)−F(A_{j−1}). For any T, sum these increments along positions in T; submodular diminishing returns bounds each by the increment adding that same element to its earlier T-prefix (a subset of full earlier prefix); telescope to ≤F(T). Total equality obvious. Bounds for every base vector

    F(V)−F(V\{i})≤s_i≤F({i})

by total equality and inequalities. Thus compact rational polytope with coefficient bit bounds from exact f data.

For y∈[0,1]^d sorted decreasing by π, any base vector satisfies

    s·y = sum_{j<d} (y_{π_j}−y_{π_{j+1}}) s(A_j) + y_{π_d} s(V)
        ≤ sum_{j<d} (y_{π_j}−y_{π_{j+1}}) F(A_j) + y_{π_d} F(V),

with equality for corresponding greedy vector. Therefore f(empty)+max_{s∈B(F)} s·y equals standard Lovász extension, convex combination of actual chain-set f values (weight 1−y_max on empty, consecutive differences on proper prefixes, y_min on full). Minimum over cube equals m. Bilinear minimax for compact convex cube and base polytope (ordinary LP strong duality; equivalently Edmonds submodular min–max theorem) gives

    m = f(empty) + max_{s∈B(F)} min_{y∈[0,1]^d} s·y
      = f(empty) + max_{s∈B(F)} sum_i min(0,s_i).                (1)

This does not assume strict interior of B or generic unique minimizer. It supplies an EXACT dual to submodular minimization of the chosen surrogate, not automatically a tight lower bound on original W.

Acquire optimal rational base s by explicit LP with auxiliary t_i≤0, t_i≤s_i, maximize sum_i t_i over B(F). Add safe finite coordinate/t bounds from above (e.g. absolute range M_f bounding all differences). Strong separation for base membership: check total equality and coordinate bounds, then compute exact min_T [F(T)−s(T)] by SFM (subtracting modular s preserves submodularity). If negative return violated linear base inequality for this actual T. Else all hold. f rational value oracle given explicitly, query rational linear term preserves polynomial bit lengths. All base constraints have coefficients 0/1, rational RHS F(T) with polynomial bit length uniformly from f's explicit rational coefficients/common denominator. Bounded rational LP optimization via exact separation (GLS) gives polynomial bit complexity and exact s,t, including lower-dimensional degeneracies. At optimum t_i=min(0,s_i) (else could increase t_i). Verify (1) against separately acquired m by exact comparison. No numerical approximate gradient asserted.

## 3. Combined weighted preferred-phase necessary inequality

For every gauge set S, base inequality gives f(S)≥f(empty)+s(S). Using exact dual equality (1), for every binary b',

    f(b')−m ≥ sum_{i:s_i>0} s_i b'_i
              + sum_{i:s_i<0} (−s_i)(1−b'_i).                  (2)

Indeed subtract f(empty)+sum negative s_i, collect coefficients, zero s_i terms irrelevant. Both sums nonnegative. This is true on EVERY chart word, not just minimizers or legal targets.

For any exact physical target in chart, W=N/3 and actual difference formula in §1 gives combined budget

    sum_{i:s_i>0} s_i b'_i
    + sum_{i:s_i<0} (−s_i)(1−b'_i)
    + sum_a h_a r_a(b'+g)
       ≤ N/3−m = Δ.                                            (3)

Every term is a nonnegative rational weight times an AFFINE GF2 evaluation bit on actual independent chart parameters. Dual coordinate terms prefer b'_i=0 for positive s_i and b'_i=1 for negative. Residual terms prefer their actual r_a=0, all signs after gauge accounted. This combines real submodular lower structure with actual omitted physical parity labels in one target-safe weighted inequality, not independent double-counted budgets. Even if every residual h_a≤Δ, some |s_i|>Δ may force a coordinate phase.

In particular any weight strictly greater than Δ forces that preference for every true exact target. Equality does not force. Aggregate identical affine evaluation bits by adding their weights first; constant-one terms pay known unavoidable mass (subtract from budget, negative remaining ⇒ no target), constant-zero terms ignore; complementary evaluations may simplify safe constant plus residual costs as in standard weighted objective grouping. All exact GF2 pin equations acquired from strict inequality checked for consistency. They may be on actual parameter bits rather than single physical material readouts; they are nevertheless valid affine chart conditions. Do not interpret as physical component editing or arbitrary existence-only pins.

Because (3) is exactly a necessary weighted affine preference budget, earlier B4 weighted basis peeling / circuit-capacity pin acquisition can also apply with its verified hypotheses, co-credit. One may use any target-safe consequences of this budget, but not replace them by arbitrary preferred phases. No generic large weights or small surviving rank promised.

## 4. Optimize dual pins if useful, and safe rechart iteration

Dual base s need not unique. To maximize chance of obtaining single-coordinate consequences, restrict its LP to optimal face sum_i t_i=m−f(empty) (same exact base separation). For any i solve exact linear min/max s_i over that face. Every selected optimum base vector obeys (1) and thus its own joint budget (3): since t_i≤min(0,s_i), equality of sum with global optimum forces sum min equality (and each t_i equality). If max s_i>Δ, a dual witness gives necessary b'_i=0; if min s_i<−Δ gives necessary b'_i=1. This takes at most 2d further polynomial LP optimizations. If contradictory target-safe pins, no exact target on covered chart. Do not sum weighted budgets from DIFFERENT dual certificates without accounting their separate bounds; each is individually valid, and each necessary pin can be imposed jointly.

Apply acquired independent affine parity pins to actual original parameter space by Gaussian solve and reparameterization (undo gauge to actual original coordinate formulas as needed). If consistency fails, no exact target. Otherwise original exact-target coverage preserved; all new chart words still odd on every actual physical row. Recompute actual readout constants/normals/net weighted groups and verify a new surrogate/gauge if useful. Every independent new parity equation decreases affine dimension, so ≤d rounds in rank-reducing use; if no new independent pin, this mechanism stalls, not a native NO. No generic lower-bound improvement after rechart, no generic small dual rank.

When m=N/3, Δ=0, every positive coordinate/residual preference in (3) forced. Previous tight-minimizer-lattice plus actual parity method gives complete exact characterization; dual coordinate pins alone need not characterize all minimizers. When m<N/3, only budget consequences are safe (targets need not minimize f). This is a scoped additional acquisition mechanism before tightness; full all-one-origin high-degree sign obstruction, conservative dominance conditions and generic gauge/pay limitations all remain.

No new raw stock, numerical test or general solver claim.
