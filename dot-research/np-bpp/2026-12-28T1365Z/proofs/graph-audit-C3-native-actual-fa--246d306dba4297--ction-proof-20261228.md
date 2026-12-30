# Factor atom seed compression with weighted menu alphabet budget, and exact limitations of the mass certificate

2026-12-28. Graph with C3. Extends actual factor-cover Maurey representation and deterministic pairwise-index enumeration. Weighted alphabet rather than worst-case K, plus rigorous mass lower boundaries. Pure finite-dimensional measured certificate, not an algorithm lower bound.

## 1. Weighted alphabet budget and exact Markov intersection

Use previous actual fractional factor-cover atom construction. Verified finite local menus T_F contain a consistent true target restriction on favorable YES. Known rational centers c_F and upper radii r_F, nonnegative actual physical ownership weights lambda_F with sum_{F containing actual i} lambda_F=1. Exact projector P onto measured rational S. Center v0 and masses m_F=lambda_F r_F, total M>0, known fixed index law p_F=m_F/M over positive-mass factors. Unknown true state in each factor defines an atom b_F norm<=1, yielding P h*=v0+M sum p_F b_F for one true centered target h*, norm R=sqrt(2N/9). Assume measured squared distance h* to S <=kappa R² (as previous theorem). No target-known probabilities; index law measured.

Set rational tolerance epsilon_sq>0 with epsilon_sq+kappa<3 delta/8 fixed-gap. Take
  q=max(1, ceil(8 M²/(epsilon_sq R²))).
Approximate p by counts / prime Q>=8 n_f q (n_f positive-mass factors), TV<=1/(8q), Q at most twice bound. Enumerate all Q² affine field seed pairs giving q pairwise independent factor labels J_t of known rounded marginal ptilde, as previous exact finite proof. Under proof target local choices, atoms pairwise independent (deterministic functions of label); candidate v=v0+(M/q)Σ b_{J_t}. Expected squared error to P h* <=2M²/q (variance <=M²/q and mean bias ≤M/(4q)). Markov hence error²<=8M²/q<=epsilon_sq R² with probability at least3/4 over uniform seed. This is only existence analysis, target states never used by algorithm.

Define measured integer alphabet lengths ell_F=ceil(log_2 |T_F|) (0 for singleton; compute by integer comparisons). For a seed define A(seed)=sum_t ell_{J_t}. It depends only on actual labeled sequence, not target choices. Its expectation exactly
  E A = q sum_F ptilde_F ell_F
by marginals, no independence needed. Markov gives probability at least3/4 that A<=4 E A, including zero case (A=0 on every seed if expectation0, since seeds each positive uniform probability). Intersect these TWO good events (each failure<=1/4) to obtain at least one seed satisfying both actual alphabet budget and squared error condition. Thus the deterministic algorithm need enumerate local menu state combinations only for seeds satisfying
  A(seed) <= ceil(4 q sum_F ptilde_F ell_F).
Every such seed has at most product_t |T_{J_t}| <=2^{A(seed)} possible candidate scores. Repeated factor indices may use separate choices; the unknown true consistent sequence is included regardless. Compute exact rational candidates and top-k actual legal words as in previous theorem. Orthogonal target projection gives error² to true centered h* <=(epsilon_sq+kappa)R² for a good candidate. Top-k Hamming stability and parity union bound yield actual D<delta N by strict tolerance. On promised NO no verified below-gap legal word. Outside measured class/cap no generic decision.

Time polynomial in actual explicit menu data and q times
  2^{O(q sum_F ptilde_F ell_F)}.
Because rounding TV<=1/(8q), q sum ptilde ell <=q sum p ell+ell_max/4 by absolute difference (safe 2TV bound). Factor 2^{O(ell_max)} is polynomial in largest explicit menu size, so actual exponent can use original measured weighted average ell_bar=sum p_F ell_F. This improves worst-case K^q when some large menus carry little mass. If all menus constant alphabet, recovers prior measured deterministic P/QP scales. No generic small weighted average.

Mechanical Pareto cover: let L_alpha=sum_F lambda_F r_F ell_F, so ell_bar=L_alpha/M. Optimize actual fractional ownership equality LP to minimize M; or given a measured rational mass cap B, impose M<=B and minimize L_alpha by exact LP. Both objectives linear in lambda, feasible compact as previous (actual rows always allowed for basic cover). Then q ell_bar=O(ell_max + M L_alpha/(epsilon_sq R²))<=O(ell_max + B L_alpha/(epsilon_sq R²)), giving an explicit mass/alphabet tradeoff certificate. No claim simultaneous unconstrained global optimum product or generic favorable factors.

## 2. Native row-only ideal mass lower boundary

For exact S subset ker A (actual P1=0), every physical row's three projected endpoint vectors v_i=P e_i sum0. For ANY center c_r and enclosing radius rho_r,
  (1/3)sum_{i in r} ||v_i||² + ||c_r||²
    = (1/3)sum_{i in r} ||v_i-c_r||² <=rho_r².
Thus rho_r >= sqrt(average squared endpoint norms) >= (1/3)sum_{i in r} ||v_i||. For any feasible nonnegative fractional cover supported only on actual rows (each material coverage exactly1), ideal mass M=sum_r lambda_r rho_r satisfies
  M >= (1/3)sum_i sqrt(P_ii).
Choosing origin centers and actual equal row weights lambda=1/3, previous triangle cancellation bound gives
  M <= (1/2)sum_i sqrt(P_ii)
for ideal exact radii (rational upper scales at most double). So optimized row-only centers/weights may improve constants, but not the asymptotic leverage half-sum scale for fixed S. Larger factor menus might genuinely improve it; no generic.

## 3. General mass/alphabet certificate lower from true target width

Let T* be the set of all true centered binary targets retained in the verified target-covering scope for which every factor menu contains their local restriction. Consider projected target set P T* (nonempty), not the entire feasible box. Factor representation gives
  P T* subset v0 + sum_F lambda_F (V_F-c_F),
where V_F={P sum_{i in F} s_i e_i : s∈T_F}, centered vectors have norm<=r_F. Translation v0 has zero effect on Gaussian support width. For any finite set K_F=|T_F| of radius<=r_F atoms, standard finite Gaussian max bound is w<=r_F sqrt(2 ln K_F). Indeed for Gaussian G and t>0,
  E max_j G dot v_j <= (ln Σ_j E exp(t G dot v_j))/t
                    <= ln K_F/t + t r_F²/2,
and minimize over t (K_F=1 gives width zero by expectation of a single linear form). No independence or symmetry assumed between atoms. Support of true subset at most support of Minkowski sum, hence
  w(P T*) <= sum_F lambda_F r_F sqrt(2 ln K_F)
           <= M sqrt(2 sum_F p_F ln K_F)
by concavity of sqrt. Terms zero radius omitted, no issue. Therefore for positive M,
  M² sum_F p_F ln K_F >= w(P T*)²/2.
This is a rigorous necessary scale on this CERTIFICATE, independent of chosen centers and fractional cover optimization. Weighted alphabet ceil log2 upper dominates log base conversion, so M² ell_bar >= w(P T*)²/(2 ln2).

In particular if exact S contains a balanced disjoint true affine cube of t physical independent phases with support sizes s_j>=c N/t (prior Gaussian width boundary), then w(P T*)>=sum sqrt(s_j)/sqrt(2pi)=Omega(R sqrt(t)). Hence M² ell_bar/R²=Omega(t) for ANY factor atom cover of all those targets simultaneously. The sufficient weighted-alphabet time parameter q ell_bar thus cannot be uniformly small via this unconditioned full-target factor certificate. This is NOT a lower bound on all algorithms, not even on realized early exit of seed enumeration; it only constrains the stated mass/weighted alphabet certificate when covering full true family. A separately justified target-existence-preserving branch or factorized local solve may reduce retained target width drastically, as previous exact four-row cloud product shows. No generic NP inclusion.

All statements pure finite-dimensional, ordinary Gaussian finite max and pairwise independence credited. No raw tests.
