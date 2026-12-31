# C2: an effective, deliberately weak quantitative form of the precision-free incidence theorem

This is a quantitative supplement to c2_global_precision_free_relative_row_overlap and c2_global_precision_free_low_codegree_incidence. It is not a stronger qualitative claim about strong nets. It makes explicit how badly the current proof trades the overlap constant against the desired incidence exponent.

## 1. Statement

There is a universal sufficiently large absolute A such that for \(0<\epsilon\le1/4\) one can take
\[
 D_\epsilon=\exp\!\big(\exp(A\epsilon^{-12})\big),\qquad
           k_\epsilon=\lceil D_\epsilon\rceil,\qquad
           \zeta_\epsilon=D_\epsilon^{-1}.
\tag{1}
\]
For N distinct arbitrary real three-space labels and arbitrary ordinary balls with at least \(k\ge k_\epsilon\) true hits, the relative-overlap condition \(|H_i\cap H_j|\le\zeta_\epsilon k\) for all distinct indexed rows then gives
\[
                              M\le D_\epsilon (N/k) N^\epsilon .
\tag{2}
\]
With physical label-pair codegree at most λ rather than the relative overlap premise, the same form holds with the extra factor λ, after increasing the same universal A if necessary. These choices are intentionally generous upper bounds for thresholds and constants, and a conservative permitted overlap constant; no sharp quantitative optimization is claimed.

In particular for \(k\to\infty\), uniformly in \(k\le N\), the low-codegree bound has the effective near-linear form
\[
                   M\le\lambda(N/k)\,
                         N^{O((\ln\ln k)^{-1/12})}.
\tag{3}
\]
For relative overlap, (3) without λ also holds if its fraction is at most \(e^{-\sqrt{\ln k}}\). These very slow rates are compatible with the earlier fixed-exponent statements.

## 2. Raw proof parameters can all be bounded effectively

Run the relative-overlap proof with raw target exponent \(\epsilon_0=\epsilon/4\). Each absolute multiplier below can be increased without affecting the powers, and all counts refer to fixed real physical stock labels, canonical rank memberships, and auxiliary center-code choices.

### Entropy and sampling

Choose \(\eta=c\epsilon^3\) for a sufficiently small fixed c>0. Take \(m_0=\lceil8/\eta\rceil+O(1)\), and \(m_c=\lceil C\eta^{-2}\ln(2/\eta)\rceil\) with sufficiently large absolute C. This choice absorbs the constant lower thresholds (e.g. >100 and >5/η). In each paired-sample argument the combined pattern count is ≤\(C'(2m_c)^{C'}\) with absolute degree and coefficient: actual ball traces have a four-parameter halfspace arrangement, planar strips have fixed-dimensional affine threshold arrangements. The Markov/Hoeffding comparison therefore has error bound \(O(m_c^{O(1)}e^{-\eta^2m_c/8})<1\) with this absolute constant C. This follows by taking logs: the positive term is \(O(\log C+\ln(1/\eta)+\ln\ln(2/\eta))\), dominated by \(C\ln(2/\eta)/8\) for sufficiently large fixed C. The same bound handles uniform or stratified pools. In particular \(m_c=O(\epsilon^{-8})\), \(m_0=O(\epsilon^{-3})\).

The balanced order-only separator entropy has \( \beta\le 8/m_0+100(\eta+\eta_0)\) with \(\eta_0\le\eta\) (local rounded projection disks) or \(\eta_0=5/m_c\le\eta\) (radial convex colors). Thus \(\beta=O(c\epsilon^3)\), and \(h_2(\beta)\le\epsilon/100\) by choosing c sufficiently small once, since \(h_2(x)\le x\log_2(e/x)\). Fixed additive leaf entropy is \(O(\ln m_0)\), with no raw-height or coordinate dependence.

Choose local rank exponent \(\theta_l=\epsilon/1000\), apex membership exponent \(\theta_0=\epsilon/1000\), and radial rank exponent \(\theta_r=\epsilon/(1000m_c)\). The entropy exponents of both local and radial groups are then strictly below \(1+\epsilon_0\) by the formulas in that proof, including the 2m_c child-union endpoint code. These choices give \(\theta_r\ge c'\epsilon^9\).

### Local canonical and geometric constants

In the fixed-dimensional canonical rank-box library, take one-coordinate branching base \(b=\max(2,\lceil N^{\theta_l/C_0}\rceil)\) for a sufficiently large absolute constant \(C_0\) accommodating three sequential coordinates. Its depth is ≤\(\lceil C_0/\theta_l\rceil+1=O(\epsilon^{-1})\); each contiguous interval is a union of at most \(2\,\text{depth}+2\) canonical stocks. Taking three coordinates gives \(D_l=O(\epsilon^{-3})\) canonical pieces of each box. The per-label total list membership prefactor is polynomial in \(\epsilon^{-1}\), times \(N^{\theta_l}\) (at one rank level at most \(b(b+1)/2\) consecutive child intervals contain that label, with the same product count over three coordinates; choose \(C_0\) to absorb the power into the exponent). This gives the asserted effective bounds without relying on hidden rank-box constants.

Choose \(\mu=\eta/40\) and, say, \(\xi=\eta\mu/(1000 D_l)\), meeting the thin horizontal theorem's strict inequalities. Thus \(\xi\ge c'\epsilon^9\). Put \(\nu=\xi^2/64\) and take \(\rho\) between fixed positive multiples of \(a_{\rm rel}\xi^2\), small enough, where \(a_{\rm rel}=2^{-20}\). A palette of \(O(\xi^{-2})\) evenly spaced horizontal axes suffices for its collision test. Therefore \(\nu,\rho\ge c'\epsilon^{18}\) and the palette size is polynomial in \(\epsilon^{-1}\), with the fixed metric contraction factor absorbed in the absolute constants.

The two projection-dispersion strip widths are \(\delta_0=\rho^3/2^{16}\) and \(\delta_1=\rho^3/2^{12}\); both are at least \(c'\epsilon^{54}\). Choose shallow threshold \(\sigma=c''\rho^4\) for a small fixed \(c''>0\), so the common re-normalized shallow bound holds and the metric-to-horizontal argument also has \(\sigma/1000<a_{\rm rel}/100\). Then \(\sigma\ge c'\epsilon^{72}\). The constant common-center rounding mesh is a small fixed multiple of \(\min(\delta_0,\delta_1)\) and color list length m_c; the number of possible codes is at most \((C'/\epsilon)^{C' m_c}\) times a fixed factor, hence \(\le\exp(C''\epsilon^{-10})\).

For the conservative deep affine witness use a cube subpartition with side a sufficiently small fixed multiple of \(d\sqrt{\sigma}\), where d is the old cube halfside. It has \(O(\sigma^{-3/2})\) boxes. On each such box the quadratic deficit from replacing actual power by its linear term minus the uniform displacement bound is less than half \(\sigma d^2\), so preserves all qualifying deep marks. The subsequent canonical box decomposition has at most \(D_l\) pieces. Thus the fixed retention factor is polynomial in ε, and a fixed local mark threshold can be bounded by a polynomial in \(\epsilon^{-1}\) (use a generous absolute exponent such as 200), before accounting for the global shrink loss. We can demand any constant number of marks needed by the uniform sampling and actual-witness uniqueness conditions by increasing that polynomial. There is no original coordinate precision parameter in these choices.

### Global radial extraction

The size-band apex bound has \(D_A=O(\epsilon^{-1})\), the radial rank depth at most \(D_r=O(\epsilon^{-9})\). The required number of heavy radial intervals \((3m_c-1)^{D_r}+1\) is at most \(\exp(C\epsilon^{-10})\), as its logarithm is \(O(\epsilon^{-9}\ln(1/\epsilon))\). The number \(T_*\) of shrink steps (27 padded grid systems, D_A bands, alternate steps, chart/parity filtering) is at most \(\exp(C'\epsilon^{-10})\). Therefore the actual retained marked-mass fraction
\[
         c_* =\nu^{T_*}/20000^3\ge
                         \exp(-\exp(C''\epsilon^{-10})).
\]
All local marked pools and all captured heavy radial color pools are at least a fixed multiple of c_* times polynomial factors in ε, as in the explicit retention formulas of the relative-overlap proof. The small row intersection constant \(\zeta_0\) can be chosen as a sufficiently small absolute multiple of the minimum of these fractions times η and the deep witness retention fraction; hence
\[
       \zeta_0 \ge \exp(-\exp(C\epsilon^{-10})),\qquad
       k_* \le \exp(\exp(C\epsilon^{-10}))
\tag{4}
\]
after increasing the absolute C. Here \(k_*\) includes the inverse shrink-retention factor, polynomial local size thresholds and sufficient mark size for ceilings in the minimum-diameter selection.

For the raw incidence estimate \(M\le C_{\rm raw} k^2 N^{1+\epsilon_0}\), the fixed prefactors consist of the shallow halfspace count's absolute constant, polynomial factors from frame palette, canonical mass and fixed subboxes, local fixed center codes bounded above as discussed, and radial child-endpoint code factor at most \(2^{2m_c}\) from ceiling the branching arity, alongside bounded rank depth and the entropy leaf constant. Thus \(C_{\rm raw}\le\exp(\exp(C\epsilon^{-10}))\) is a safe common bound (many components actually have only single-exponential growth). This bound comes from the exact stock membership entropy proof, not a complexity of enumerating extremely deep physical dyadic grid nodes.

## 3. Finish with sampling and coloring

For the relative theorem, choose final \(\zeta\le\zeta_0/16\) as in the pair-tail argument. The large-k sampling constant \(D_1\) can be taken \(C'\max(k_*,1/\zeta_0)\) with absolute sufficiently large \(C'\): after sampling at \(p=D_1\ln(2+N)/k\), means are \(D_1\ln(2+N)\), and the relative intersection tail exponent is a fixed positive absolute multiple of \(\zeta_0 D_1\ln(2+N)\); the union involves at most a fixed polynomial number of distinct actual trace pairs. This also ensures the post-sample lower k threshold for all possible sufficiently large stock sizes. Both \(D_1\) and the resulting multiplicative sampling prefactors (fixed powers of D₁ and \(C_{\rm raw}\)) are bounded by the right side of (1) after increasing A. In the small-k branch, absorb \(k^3=O(D_1^3\ln^3(2+N))\) into the exponent slack. In either branch, for fixed absolute power P the uniform inequality \((\ln(2+N))^P\le (C/\epsilon)^P N^{\epsilon-\epsilon_0}\) follows by maximizing \(t^P e^{-(\epsilon-\epsilon_0)t}\); thus this polylog absorption contributes at most polynomial constants in the reciprocal exponent. Any finite initial range can likewise be absorbed, or is empty once k exceeds the fixed threshold. This proves (1)–(2) with A chosen larger than all the constants in (4). The exponent 12 rather than 10 deliberately leaves slack in all these elementary estimates.

For the λ form one may avoid re-estimating the older low-codegree proof: first trim to exactly k labels. Connect two indexed rows when their overlap exceeds the relative constant \(\zeta_0 k\) for the chosen raw exponent. For \(k\ge 2/\zeta_0\), each such overlap contributes \(\Omega(\zeta_0^2 k^2)\) actual physical label pairs. Summing over a row's \({k\choose2}\) pairs, each occurring in at most λ−1 additional rows, gives conflict maximum degree \(O(\lambda/\zeta_0^2)\). Greedy coloring then divides them into that many relative-small-overlap banks with the same k. Apply the finished relative theorem using its final overlap constant instead of \(\zeta_0\) if necessary. Its inverse overlap constant and incidence prefactor are both at most double exponentials of the form already obtained. Increasing A absorbs their fixed powers, and ensures \(k_\epsilon\) is above all thresholds including \(2/\zeta\). This proves the λ version directly, even for arbitrary indexed multiplicity.

Finally for sufficiently large k take
\[
            \epsilon(k)=(2A/\ln\ln k)^{1/12}\le1/4.
\]
Then \(D_{\epsilon(k)}=\exp(\sqrt{\ln k})<k\), and choosing the indicated relative-overlap fraction works. Since \(k\le N\), this prefactor is absorbed in \(N^{O(\epsilon(k))}\). This proves (3).

## 4. Why this does not settle the strong-net gap

In the expensive \(k\asymp\ln N\) regime these constants yield only a very slowly decaying incidence exponent, of order at best a reciprocal power of \(\ln\ln k\) in this crude estimate. It is not near the logarithmic accuracy required for full strong-net questions.

In particular the main 11-concentration overlap-tail law (when it applies) would let one greedily select a separated family of approximately \(N e^{\lambda_{\rm tail}\zeta k}/\operatorname{polylog}N\) members at any fixed relative overlap threshold ζ (up to rounding). The incidence contradiction would require a usable exponent smaller than the resulting \(\Theta(\zeta)\) exponent increment. Here the guaranteed allowed ζ in (1) is doubly exponentially smaller than ε. Thus no such contradiction follows by choosing ε after ζ without checking their dependence. Weighted-tail entropy or further geometric strengthening is needed. These explicit constants make that quantifier obstacle concrete rather than claiming away the original high-overlap C2 net frontier.
