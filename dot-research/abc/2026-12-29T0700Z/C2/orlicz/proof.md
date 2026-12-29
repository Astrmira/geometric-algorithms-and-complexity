# C2: an endpoint Orlicz refinement and a sharp obstruction to residual-layer allocation

**Scope.** This note uses the existing uniform pointwise scale theorems in `11-uniform.tex`, `11-seven.tex`, the separated margin model on \(S^3\), and the ordinary fixed-VC bound. It strengthens their residual-mean consequences without altering either pointwise theorem. It does not claim to have answered the bare first-moment open questions for seven or ten moving equations.

Let \(N\) be the number of labels, \(R=N/k\ge1\) the initial inverse depth, \(\gamma\) the separating margin, and \(\delta_i\) the maximum absolute residual of the orthonormal moving equations at site \(i\). In the ten-equation case put
\[
 t=\gamma,\qquad A(R)=1;
\]
in the seven-equation case, for the inverse-Ackermann transition, put
\[
 t=\gamma^{3/2},\qquad A(R)=1+\alpha(R).
\]
Define \(e_i=\max(1,\delta_i/t)\). For \(\beta\ge0\), consider the dimensionless Orlicz budget
\[
                 M_\beta=\frac1N\sum_i e_i(1+\ln e_i)^\beta .
\]
For every fixed \(C\ge1,\beta\ge0\), under the budget \(M_\beta\le C\),
\[
 \boxed{\quad\tau\lesssim_{C,\beta}
 R A(R)\begin{cases}
 (1+\ln\ln(2+R))^{1-\beta},&0\le\beta<1,\\
 1+\ln(1+\ln\ln(2+R)),&\beta=1,\\
 1,&\beta>1 .
 \end{cases}\quad}
\]
In particular a first moment enriched by \((1+\ln_+(\delta_i/t))^{1+\epsilon}\) is sufficient at every \(\epsilon>0\) to retain the respective linear or inverse-Ackermann pointwise endpoint. This is weaker than assuming a fixed \(q>1\) moment. For seven equations, the bare first moment already gives the explicit \(O(R[1+\alpha(R)]\ln\ln R)\) refinement. For ten equations the bare first-moment case is the known double-log upper bound; the new content is its continuous logarithmic-tail tradeoff, including the log-enriched threshold and its application to the seven-equation middle row.

## Proof with the actual residual profile

Let \(f_0\) be the fraction with \(e_i=1\), and \(f_j\), \(j\ge1\), the fraction with \(2^{j-1}<e_i\le2^j\). Put \(a_j=2^j f_j\) for \(j\ge0\), \(B_J=\sum_{j=0}^J\sqrt{a_j}\), and \(F_J=\sum_{j>J}f_j\). The actual profile yields the stronger parameterized bounds
\[
\begin{aligned}
 \tau_{10}&\lesssim R\,[B_J^2+F_J\ln(2R)],\\
 \tau_7&\lesssim R\,[B_J^2(1+\alpha(\max(2,CRB_J)))+F_J\ln(2R)] .
\end{aligned}
\]
These hold for every cutoff \(J\ge0\), with universal constants inside the scale estimates. As always one may take their minimum with \(N\) and a whole-sample VC net. Empty heads/tails are skipped. We use an absolute share of half the required depth for the entire head and half for the pooled tail. Every heavy trace must meet at least one assigned share; parts whose total population is smaller than their share can be omitted.

For ten equations the existing scale-cost estimate on the \(j\)-th layer is \(O(2^j n_j/k_j)\). Choose its absolute threshold \(k_j=(N/(2R))\sqrt{a_j}/B_J\). Their sum is half the original threshold. Summing layer costs gives \(O(RB_J^2)\).

For seven equations use the uniform **variable** \(K_1\) part theorem: the \(j\)-th layer has at most \(C 2^j\) nonempty parts, each admitting cost \(O(r[1+\alpha(\max(2,r))])\) at every inverse fraction \(r\ge1\). The number of parts is independent of the chosen absolute threshold. If their population fractions in the entire sample are \(p_l\), put \(B'=\sum_l\sqrt{p_l}\). By Cauchy--Schwarz within each layer, \(B'\le\sqrt C B_J\). Assign absolute thresholds \((N/(2R))\sqrt{p_l}/B'\). The resulting inverse fractions \(2RB'\sqrt{p_l}\) sum to \(2R(B')^2\) and each is at most \(2RB'\). This gives the stated head estimate. The pooled tail has inverse fraction \(2RF_J\), if it can meet its half-depth threshold. Its ordinary VC net costs \(O(RF_J\ln(2R))\) uniformly; no tail geometry is assumed.

For every \(j\ge1\), \(2^j\le2e_i\) on that layer and \(1+j\lesssim 1+\ln e_i\). Hence
\[
                  \sum_{j\ge0}(1+j)^\beta a_j\le C_\beta M_\beta .
\]
It follows that
\[
 B_J^2\le C_\beta M_\beta\sum_{j=0}^J(1+j)^{-\beta},
 \qquad F_J\le C_\beta M_\beta\,2^{-J}(1+J)^{-\beta}.
\]
Take \(J=\lceil\log_2(2+\ln(2R))\rceil\). The tail costs \(O(R)\) under fixed \(M_\beta\) while the head has the three listed partial-sum laws. In the seven-equation case \(RB_J\lesssim_C R\sqrt{1+\ln\ln(2+R)}\), so the usual inverse-Ackermann function here is \(O(1+\alpha(R))\) by the harmless polynomial rescaling of its argument. Alternatively the claim can be read with \(1+\alpha(C'R^2)\) everywhere to avoid any convention about the inverse. This proves the bounds. If a series has directly bounded \(\sum_j\sqrt{2^j f_j}\), the endpoint order also follows with no enriched moment assumption.

## Exact lower bound on the numerical threshold-allocation method

It is tempting to seek the missing bare-first-moment endpoint simply by choosing more ingenious absolute-depth shares between layers. The following obstruction shows why the existing separated-layer sum, as a *numerical estimate*, cannot do this. This is **not** a lower bound on the geometric transversal number.

For fixed \(J\) let
\[
       H=\sum_{j=1}^J(1+j)^{-\beta},\qquad
       f_j=\frac{c}{H}\frac{(1+j)^{-2\beta}}{2^j},\quad
       j=1,\ldots,J,
\]
with \(c=1/4\), and assign all remaining population to \(e=1\); on positive layers use \(e=2^j\). The enriched dyadic mass on the positive layers satisfies
\[
            \sum_{j=1}^J (1+j)^\beta 2^j f_j=c.
\]
Thus the true Orlicz mean remains bounded (the dyadic weight \(1+j\) differs from \(1+\ln 2^j\) by absolute constants). But for *every* choice of nonnegative absolute-depth fractions \(\theta_j\) with \(\sum\theta_j\le1\), the normalized separated numerical payment must satisfy
\[
     \sum_{j=1}^J\frac{2^j f_j}{\theta_j}
       \ge\left(\sum_{j=1}^J\sqrt{2^j f_j}\right)^2
       =cH .
\]
Equality for these positive layers alone is attained at \(\theta_j=(1+j)^{-\beta}/H\). This is an exact weighted Cauchy--Schwarz identity, so no different sharing within this numerical objective can improve it. Including the base layer can only increase the required estimate. Even if a pooled-tail fallback is allowed in this method, take \(\ln R\) sufficiently large of order \(4^J\): any cutoff below \(J\) has tail fraction at least \(f_J\) and numerical VC term \(R f_J\ln(2Rf_J)\gg R H\), since \(f_J\) decays only as \(2^{-J}\) times powers of \(J\). The same argument makes the separate VC fallback on each positive layer larger than its own scale term. This statement concerns the cost bounds that such a method pays, not necessary costs of arbitrary range families.

For rational powers \(\beta=0,1,2\), all these fractions are rational. The dependency-free BigInt replay clears denominators and checks exact positive integer multiplicities, the bounded moments, the explicit optimal shares, and equality of the cost with \(H/4\). There are 18 controls, six depths for each beta, through \(J=32\). At beta zero the optimized positive-layer payment grows from \(1/2\) to 8, at beta one it grows harmonically, and at beta two it remains bounded. Arbitrarily increasing multiplicities realizes these abstract histograms at finite integer sample sizes.

**Remaining geometry.** The histogram controls are abstract residual distributions; they do not assert realizability by orthonormal spherical quadratic systems, and even realizability of the residual distribution would not establish a geometric hitting-number lower bound. The two open bare-mean endpoints demand a new cross-layer geometric argument, or true physical separated-test counterexamples. The obstruction identifies why the current per-layer uniform estimates and threshold-allocation pooling alone cannot establish them.