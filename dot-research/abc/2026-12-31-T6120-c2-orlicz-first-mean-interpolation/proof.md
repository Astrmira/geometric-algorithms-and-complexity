# Logarithmic-moment interpolation at the global ten-equation mean endpoint

This short consequence of the archived global allocation theorem `c2_global_ten_first_mean_loglog` (T6045) requires considerably less than any fixed \(q>1\) moment. It is not a proof for the pure first-mean endpoint \(a=0\), and the allocation payments below are not claimed to be geometric lower bounds.

Keep the same moving ten-equation residual \(\delta_i\), original unit-normal margin \(\gamma\), absolute threshold \(b>0\), and \(R=n/b\ge1\). For fixed \(a\ge0\), suppose
\[
 \frac1n\sum_i \frac{\delta_i}{\gamma}
       [1+\ln(2+\delta_i/\gamma)]^a\le K .
\tag{1}
\]
Then the following uniform upper bounds hold, with constants depending only on \(K,a\) and the coefficient norm:
\[
 \tau_b\lesssim_{K,a}
 \begin{cases}
   R[1+\ln\ln(3+R)]^{1-a}, &0\le a<1,\\
   R[1+\ln(1+\ln\ln(3+R))], &a=1,\\
   R, &a>1.
 \end{cases}
\tag{2}
\]
The middle row is a triple-log bound with positive conventions at small R. In particular a first moment with a logarithmic correction of any exponent strictly above one suffices for linearity across all moving systems and all original separated queries, independently of precision. This condition is strictly weaker than a fixed \(q>1\) power-moment bound.

Indeed, split into the same dyadic residual bands with \(E_j=2^j\), populations \(p_j=n_j/n\). Equation (1) implies
\[
              \sum_j p_j E_j(1+j)^a\le C_{K,a}.
\tag{3}
\]
For \(j\ge1\) an actual point in that band has \(\delta_i/\gamma>2^{j-1}\) and therefore \(1+\ln(2+\delta_i/\gamma)\gtrsim1+j\); the baseline band contributes at most one. This proves (3) directly.

Put \(L=1+\lfloor\log_2 R\rfloor,\ c_j=\min(E_j,L),\
S=\sum_{p_j>0}\sqrt{p_j c_j}\) exactly as in T6045. This archived theorem used the literal common-scale bound \(O(E_j n_j/b_j)\) and ordinary VC \(O((n_j/b_j)\ln(2+n_j/b_j))\). Its threshold allocation \(b_j=b\sqrt{p_j c_j}/S\) applies unchanged, including all finite real share, empty, subunit and underpopulated cases; by (3) the original first-moment premise also holds. The resulting cost is \(O_K(R S^2)\). Now Cauchy–Schwarz gives the sharper estimate
\[
 S^2\le C_{K,a}\sum_{j\ge0}
       \frac{\min(1,L/2^j)}{(1+j)^a}.
\]
The tail after \(J=\lfloor\log_2 L\rfloor\) is at most two by a geometric series, even with a=0. The initial sum of \((1+j)^{-a}\) over \(0\le j\le J\) is \(O_a((1+J)^{1-a})\) for a<1, \(O(1+\ln(1+J))\) for a=1, and \(O_a(1)\) for a>1. This yields (2). More generally a dyadic weight sequence \(w_j\ge1\) with bounded \(\sum_j p_j E_j w_j\) gives the factor \(1+\sum_{j\le J}1/w_j\) in the same upper bound; any summable reciprocals therefore give linearity. For actual residual-dependent weights one must verify the dyadic implication analogous to (3), as done here, rather than assume it.

The limitation of this exact payment method persists at this scale. For \(J\) nonbaseline bands with cutoffs below the VC cap, let \(T=\sum_{j=1}^J 1/w_j\), assign \(p_j=1/(T E_j w_j^2)\) and put remaining mass at the zero anchor. Here \(\sum p_j\le1\) since \(E_jw_j\ge1\). The nonbaseline weighted budget is exactly one. Its contribution to \(S^2\) is at least \((\sum\sqrt{p_jE_j})^2=T\), and Cauchy–Schwarz gives exactly \(T\) as the optimized cost multiplier of those nonbaseline layers if paid alone. The same physical rational-circle mass mechanism as T6045 realizes these scales with \(E_j=4\cdot16^j\) and fixed norm-equivalence factors, choosing positive rational approximations of the masses if necessary. On those true same-circle sites actual strong nets are linear; only the allocation majorant is saturated. Thus this computation cannot prove that any logarithmic-moment correction is mathematically necessary.

The exact arithmetic replay uses 20 rational allocation banks (\(a=0,1,2,3\) and five J values), verifying normalization, the weighted moment, the optimal nonbaseline shares and payment \(T\) over 260 individual band checks. The analytic series estimate covers every real fixed \(a\ge0\), not just those finite controls.
