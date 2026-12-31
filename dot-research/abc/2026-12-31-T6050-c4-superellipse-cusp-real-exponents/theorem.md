# Superellipse thin law for every real exponent p≥1, including the diamond cusp

Continue the same-area all-translate/all-rotation superellipse family |T/K|^p+|N|^p≤b^p and normalized density δ_{m,p}(K), where physical area is V_p K b² and normalized s=K b². The previous packet handled p≥2 (including exact real algebraic optimized coefficients for rational p≥2). This extension shows the correction order and existence for **all real p≥1**, with no integer-exponent assumption. The finite-p correction is structurally different from the flat-faced rectangle plateau.

**Theorem.** For every fixed m≥1 and real p≥1, there exists a finite a_{m,p}>0 such that
                       δ_{m,p}(K)/K=c_m+a_{m,p} K^(-p)+o(K^(-p)).
For rational p≥1 this exact optimized coefficient is real algebraic and the optimum has an eventual Puiseux expansion in K^(-p). For irrational p we claim existence of a real limit, not algebraicity, computable elimination, or power-series structure. For p≥1 the same fixed-stock two-row variational expression from the previous theorem holds (with b in [−1,1] when p=1, as explained below).

In the new range 1≤p≤2 we also have, uniformly for K≥4932m²,
    mδ_{m,p}(K)/K−m c_m ≤ (4/p)2^(2/p−1)8^(2−p)1233^p (m²/K)^p,
and for K≥m its positive lower is
    mδ_{m,p}(K)/K−m c_m ≥ (2/p)20^(1−p)/(2^(2−p)6^p) · K^(−p).     (1)
The flat rectangular p=∞ case remains the separate exact plateau theorem.

## 1. Convex power conversion for 1≤p≤2

The preceding actual row upper and maximum-strip-midline lower hold unchanged for every p≥1:
    R_{p,K}^p≤(G/2)^p +D^p/K^p,
    R_{p,K}^p≥(G/2)^p +(l/(6mK))^p    (K≥m).
The constant D=1233m is valid at an actual strip-minimizing stock, with 1/(4m)<G/2<8/m. For 1≤p≤2 the function x^(2/p) is convex. On the upper estimate if K≥4932m², the increment D^p/K^p≤(G/2)^p, and the derivative is bounded by (2/p)2^(2/p−1)(G/2)^(2−p). Multiplying the converted radius-square increment by m²/h with h>1/2 yields the displayed uniform upper.

For the lower use the tangent inequality for the same convex function at (G/2)^p. For any reduced h≤20 and G≥h/m, l≥1, this gives
  (m²/h)[R_{p,K}²−(G/2)²]
    ≥ (m²/h)(2/p)(h/(2m))^(2−p)(1/(6mK))^p
    ≥ (2/p)20^(1−p)/(2^(2−p)6^p) · K^(−p).
For h>20 the strip excess is already bigger than one (m c(P)≥h/4>5>m c_m+1), exceeding this lower. This proves (1) and the genuine positive correction order, including p=1.

For every p>1 all local and uniform finite-window proofs of the preceding packet work verbatim: their only use of the exponent in coercivity was that |t|^p dominates a linear error, and their normal lower used convexity of |N|^p (valid for p≥1). Combined with the new bounds, they give the exact fixed-stock variational limit and a uniform finite window for the true max for each fixed m,p>1, including 1<p<2. At p=1, however, linear tangential magnitude cannot dominate an arbitrary linear angle-induced error. We address this actual cusp rather than extrapolating that step.

## 2. Uniform winning-site boundedness for p=1 (diamond)

Restrict to compact reduced stocks h≤20, G>1/(2m), as before; for large K the uniform upper puts every better-than-trivial optimum inside this family. Set a=G/2. The direct maximum-strip phase lower now gives
                      R_{1,K}(P)≥a+1/(6mK)               (K≥m).
This positive uniform gap supplies the additional angular bound needed at the cusp.

Use the same Dirichlet approximating period, bound Q=1024m, 1≤l≤L=22Q, |sinθ|l<G/16, cosθ>3/4, nearest actual projected row absolute distance d₀≤a. The longer sign-directed witness (tangent displacement of favorable sign of magnitude between l and 2l) is within D₀=50000m. Its true diamond gauge |N|+|T|/K is at most a+D₀/K, and if d₀≤a/2 it is <a for uniformly large K. Otherwise its normal magnitude is ≤a−s, where s=a−d₀+l|sinθ|, so any query whose minimum over a finite window containing it is≥a+1/(6mK) satisfies
                    d₀≥a−D₀/K,   |sinθ|≤D₀/K.          (2)

Now choose instead the **nearer** actual sign-compatible point on that same row, with 0≤|t|≤l. It too is in the window. Since d₀>a/2 and l|sinθ|<G/16, the angular term does not flip the normal sign. Its diamond gauge is bounded by
 |N|+|T|/K ≤ d₀ cosθ−|t| |sinθ| + (|t|cosθ+d₀|sinθ|)/K
            ≤ a + l max(0,1/K−|sinθ|) + a|sinθ|/K.
For a window query at the threshold, multiply the excess by K:
        1/(6m) ≤ l max(0,1−K|sinθ|)+a|sinθ|.
Since a≤10 and (2) holds, at uniformly large K the final term is ≤1/(12m). Therefore
                    K|sinθ| ≤1−η,    η=1/(12mL)>0.      (3)
This excludes scaled angular slopes at which a site's linear tangential cost could be exactly canceled. Only genuine row sites were used.

Every actual site capable of winning the true query has gauge≤a+D₀/K≤11, hence actual normal≤11 and tangent≤11K, total displacement≤16K. In approximating period coordinates (t,y), its original |y|≥d₀ and |y|≤36 from (3), cosθ>3/4, and initial O(K) displacement. At sufficiently large K we have cosθ≥1−η/2. Direct triangle lower inequalities give
 K(|N|+|T|/K−a)
  ≥ K(|y|cosθ−a) −|y||sinθ| + |t|(cosθ−K|sinθ|)
  ≥ −D₀−72 + (η/2)|t|.
Here K(1−cosθ)≤K sin²θ≤1/K, and |y|≤36. Since winners have left side≤D₀, their |t| are bounded by (4D₀+144)/η, independent of K and of all compact stock/motif choices. Thus there is one finite literal period window uniformly containing all possible true winners at any such threshold query, as well as the two directed witnesses. Its global maximum is at least the true R_{1,K}≥a+1/(6mK); applying the bound to that maximizing query makes the finite-window and infinite-stock minimum identical there. Therefore the true global worst radius equals this finite window maximum. No uniform finite oracle for low-value queries is asserted.

This proves the missing p=1 finite-window argument even when rows coalesce, using the physical two-sided correction margin rather than p>1 coercivity.

## 3. Fixed-stock diamond local coefficient

Let a=G/2. For each actual maximal strip's boundary phase sets P_+,P_- and primitive period l, define
  Λ_1(P)=max over maximal strip gaps, x mod l, |b|≤1 of
     1/2 [min_{r∈P_++lZ} (|r−x|−b(r−x))
           +min_{r∈P_-+lZ} (|r−x|+b(r−x))].            (4)
For |b|<1 each row function is coercive, and at b=±1 each minimum is exactly zero (a half-line of favorable phases gives zero). The function extends continuously to these endpoints: near either endpoint each row has a favorable point of |t|≤l, so its minimum is nonnegative and≤l(1−|b|). At b=0 and x outside both phase sets it is strictly positive, so a maximizing b is strictly within (−1,1).

As in the fixed-stock proof, any sequence of true maximizing queries tends after subsequence to a critical strip-midline pair, because every other limit admits a strictly closer actual normal projection. In local coordinates of that **actual critical direction**, the sign-directed arguments of Section 2 apply with this fixed l and its adjacent actual row(s); the positive baseline correction yields both δ,θ=O(1/K) and K|sinθ|≤1−η' for some fixed η'>0. This proof uses the neighboring actual row at the current local gap, not a possibly different approximate direction. The final linear bound in Section 2 makes all possible true winners have bounded tangent and normal coordinates; only the two boundary rows remain since every other fixed row has a positive base normal margin. The actual gauge expansion, for bounded t,A=Kδ,b=Kθ, is then
             K(|N|+|T|/K−a)= |t|−σ(A+b t)+o(1)
uniformly over the finitely many possible sites. Here σ=±1 for the two rows, and no absolute-value derivative issue occurs at the signed normal height ±a≠0.

Conversely for any chosen finite A,b,x at a critical gap with |b|<1, take actual center δ=A/K and actual angle θ=b/K. Their nearest projected-row distance is ≥a−O(1/K), and K|sinθ| stays strictly below one. Exactly the same linear coercivity bound gives bounded winners for this particular query, and then the same actual row expansion. Taking the maximum over A balances the two row minima, producing (4). Upper and lower subsequence arguments therefore give
                      R_{1,K}=G/2+Λ_1(P)/K+o_P(1/K).
This is the p=1 case of the previous fixed-stock formula. It is not obtained by assuming arbitrary scaled angle b yields a coercive functional.

## 4. Exact optimized coefficient for every real p

For all p>1 the previous uniform finite-window proof (using |t|^p coercivity) and for p=1 Section 2 prove that with m,p fixed the true large-K worst radius is exactly the maximum of a finite minimum over literal actual period-window sites on a compact stock domain. For rational p the power and nonnegative root expressions are semialgebraic; the previous quantifier elimination and Puiseux reasoning thus applies to every rational p≥1.

For any real p, the function |x|^p is definable, with p as a real parameter, in the real exponential field R_exp: away from zero use exp(p log|x|), with the value zero at zero and log the definable inverse of exp. All finitely many stock/center/angle formulae and root conversions are therefore definable in that structure. This is where uniform geometric finite truncation is essential; no unbounded integer-indexed site set is presumed definable. By Wilkie's o-minimality theorem for the real exponential field, every one-variable definable function is eventually monotone on a sufficiently small positive interval. See A. J. Wilkie, “O-minimal structures,” Séminaire Bourbaki 982, Astérisque 326 (2009), 131–142, [author's survey](https://www.numdam.org/item/AST_2009__326__131_0/), and the original 1996 JAMS theorem cited there.

Put ζ=K^(-p). The optimum quotient [δ_{m,p}(K)/K−c_m]/ζ is definable and, by the two-sided geometric bounds, uniformly bounded away from zero and infinity for small ζ. Thus it has a finite positive real limit a_{m,p} for every real p≥1. This yields the theorem. For irrational p, the definability argument requires no assertion about the general decision problem for R_exp; existence of the limit is all that is claimed. For rational p, semialgebraic definability over the rationals gives its real algebraicity and the earlier Puiseux refinement.

## 5. Exact controls

The replay checks actual rational p=1 power inequalities including the near-row angular slope cap, exact minimization of the linear absolute-value gauge over literal periodic rows, and the original maximum-gap phase lower. It also includes direct rational 3/2-power interval controls and rectangle comparisons. The actual body/row geometry rather than numerical model-theoretic approximation supplies the finite-window and tightness results.
