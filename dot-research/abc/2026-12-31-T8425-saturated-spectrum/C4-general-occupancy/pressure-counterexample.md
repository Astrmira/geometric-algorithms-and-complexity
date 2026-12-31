# Unsaturated pressure is not universal even among Frostman measures

**Theorem (counterexample).** There is a probability measure on the circle with a positive Frostman mass exponent, whose ordinary (and cyclic/smoothed-equivalent) unsaturated representation pressure exists and has unique zero \(q_*=1/3\), but whose actual iid pair-palette exponent is the binary Cantor value \(\alpha_A\approx1.684756955<2=6q_*\). Thus a direct extension of the unsaturated quasi-Bernoulli pressure-root formula to arbitrary Frostman, nonatomic or exact scale mixtures is false. The correct saturated geometric occupancy spectrum from proof.md does capture this example.

This counterexample does not contradict the proved full-support quasi-Bernoulli theorem: the mixture below is not quasi-Bernoulli. It identifies saturation and unequal local dimensions as the missing mechanism. More strongly, a family of such two-component Frostman mixtures has actual exponent tending to \(6/5\), while its unsaturated pressure zero continues to predict exponent 2.

## 1. A concrete two-component measure

Use base \(b=24\) angular coordinates in turns. Let component A have fixed first digit 0 and subsequent independent uniform digits from \(D_A=\{0,1\}\). Let component B have fixed first digit 6 and subsequent independent uniform digits from \(D_B=\{0,3,6,9\}\). Take the mixture \(\mu=(\mu_A+\mu_B)/2\). The support arcs are disjoint, near turn 0 and turn 1/4. There is no carry in any two-component digit sum: subsequent sums are at most 18, less than 23, and first digits add to 0, 6 or 12. Accordingly the prefix sum regions A+A, A+B, B+B have distinct first sum digits and do not intersect. They all fit in one turn, so cyclic sums have the same separated regions.

At bin depth \(k\ge1\) write \(\ell=k-1\). There are \(2^\ell\) A cells of mass \(\tfrac12 2^{-\ell}\), and \(4^\ell\) B cells of mass \(\tfrac12 4^{-\ell}\). The measure is Frostman with exponent \(\log_{24}2>0\): any interval of length comparable to \(24^{-k}\) meets a bounded number of standard level-k bins, each with mass \(O(2^{-k})\). It has no atoms. It is not full-support quasi-Bernoulli on its allowed digit words: for instance permissible initial component prefixes entail different subsequent alphabets; concatenating two individually positive cylinders need not remain positive, and long cross-component cylinder products do not reflect the true mass law.

## 2. Unsaturated pressure predicts the wrong exponent

For ordinary integer cyclic bins define, as in the former broad pressure conjecture,
\[
 W_k(s)=\sum_{i+j=s\bmod 24^k}(m_i(k)m_j(k))^3,\qquad
 Z_k(q)=\sum_{s:W_k(s)>0}W_k(s)^q.
\]
An A digit plus a B digit has unique representation between the two alphabets: \(0,1,3,4,6,7,9,10\). Thus for each \(\ell\) there are \(8^\ell\) distinct cross-component sum strings, each with exactly two ordered representations (one for each order of the components). Its unsaturated weight is \(2(\tfrac14 8^{-\ell})^3\). Consequently the cross-component contribution to \(Z_k(q)\) has pressure \((1-3q)\log8\) per subsequent level. The two self-component contributions have pressures
\[
 \log\!\left(m^{-6q}\sum_{s\in D+D} r_s^q\right)
 \quad(m=2,4 \text{ respectively}),
\]
by their independent digits with no carries; initial mixture constants disappear in the limiting logarithm. Since the three sum regions are disjoint, the full pressure limit exists and is the maximum of these three pressure functions. At \(q=1/3\) both self terms are strictly negative by the presence of a sum with multiple ordered representations and the strict l3-versus-l1 inequality. The cross term is zero there, positive below and negative above; the decreasing full pressure thus has unique zero \(1/3\). The cyclic and three-bin-smoothed versions have the same pressure since the finite-summand q-power comparisons apply universally. An unsaturated-root formula would predict \(E(P_n)=n^{2+o(1)}\).

## 3. Saturated occupancy gives a strictly smaller exact exponent

For the actual random problem use \(a_i=\min(1,(nm_i)^3)\), not the unsaturated cube \(n^3m_i^3\). Write \(N=n/2\). In the cross component the unique unordered complement for each sum yields the exact contribution to (1) of proof.md:
\[
 F_k^{AB}(n)=8^\ell\min(1,(N/2^\ell)^3)
                    \min(1,(N/4^\ell)^3).
\]
For \(\ell\le\log_4 N\) this is at most \(N^{3/2}\). For \(\log_4N<\ell\le\log_2N\) it is \(N^3 8^{-\ell}\), decreasing from at most a constant times \(N^{3/2}\). For larger \(\ell\) it is \(N^6 64^{-\ell}\), also decreasing. Thus the cross occupancy supremum is \(\Theta(n^{3/2})\), despite its unsaturated pressure predicting exponent 2. The reason is that at the scale where the larger alphabet has sparse active cells, the smaller alphabet's cells already saturate; the \(n^6\) unsaturated replacement is fundamentally inaccurate.

For the two self-components, the earlier weighted Cantor theorem's upper-bound argument (min of one and weighted representation count, followed by the component pressure root) bounds their \(F_k\) uniformly by \(O(n^{\alpha_A})\) and \(O(n^{\alpha_B})\), respectively, with
\[
 2^{\alpha_A}=2+2^{\alpha_A/6},\qquad
 4^{\alpha_B}=2+2\,2^{\alpha_B/6}+2\,3^{\alpha_B/6}+4^{\alpha_B/6}.
\]
These are the binary and four-digit arithmetic-progression pressure roots; spacing the latter's digits by three does not change their representation multiplicities. We have \(\alpha_A>3/2\) since \(2^{3/2}<3<2+2^{(3/2)/6}\). Also \(\alpha_A>\alpha_B\): at \(t=\alpha_A/6\in(0,1)\) the squared binary equation's right side exceeds the four-digit progression pressure sum,
\[
 (2+2^t)^2-(2+2\,2^t+2\,3^t+4^t)
 =2(1+2^t-3^t)>0
\]
by strict subadditivity of \(x^t\). Thus at \(\alpha_A\) the normalized B pressure is already below one, and its root is smaller. Numerically \(\alpha_A\approx1.684756955,\ \alpha_B\approx1.541139704\).

The three separated sum regions' contributions add, giving \(S_\mu(n)\le C n^{\alpha_A}\). The Frostman occupancy theorem upper now gives \(E(P_n)\le n^{\alpha_A+o(1)}\) with high probability and expectation. For the lower, the stock contains \(\Theta(n)\) iid A observations with high probability (binomial count). The established binary pressure theorem gives exponent \(\alpha_A\) for those alone, and adding B observations cannot decrease the pair palette. Thus the true full mixture exponent is \(\alpha_A\), as claimed.

## 4. Arbitrarily strong gap between simple pressure and actual geometric exponent

Instead of the explicit alphabets above, let A have uniform arithmetic progression digits \(0,1,\ldots,m-1\), and B have uniform arithmetic progression digits \(0,m,2m,\ldots,(M-1)m\) with \(M\ge m\). Choose a sufficiently large common base and two separated first-digit offsets such that subsequent two-digit sums never carry and the three first-sum regions are distinct (for example an integer base much larger than \(10mM\), offsets zero and roughly a quarter of the base). Each component is still Frostman, and all cross-component digit sums have unique unordered A/B representations. Their unsaturated pressure root remains \(q=1/3\): cross alphabet size is \(mM\), and per cross sum the weight is proportional to \((mM)^{-3\ell}\), while both self terms vanish exponentially at \(q=1/3\).

The actual cross saturated occupancy supremum is \(\Theta(n^{1+\log_M m})\): as prefix depth passes \(\log_M n\), B-cell activity becomes sparse first, and the contribution then decreases because the growth factor \(mM\) is dominated by \(M^3\); beyond \(\log_m n\), both are sparse. The self-component exponents are the earlier progression alphabet pressure roots \(\alpha_m,\alpha_M\); both tend to \(6/5\) when their alphabet sizes increase. The Frostman occupancy theorem shows full mixture upper exponent at most their maximum together with \(1+\log_M m\); the self-component lower gives at least the larger self exponent. Choose \(M\ge m^{10}\). Then the cross exponent is at most \(1.1<6/5\), while both self exponents tend to \(6/5\) as m increases. Thus these actual exponents approach the low boundary value \(6/5\), but the naive unsaturated pressure formula remains 2 throughout. The polynomial gap can be made arbitrarily close to \(n^{4/5}\) at the exponent level.

## Consequence for the conjecture program

The full-support quasi-Bernoulli theorem, including carries, remains correct: its mixing/concatenation structure permits a long-block entropy tilt that puts the two represented cell masses at the same asymptotic scale. Outside that class, even two regular symbolic components can have unequal saturation thresholds. A universal multifractal law should therefore use the saturated scale spectrum of actual sample masses, or a richer representation-type large-deviation object recording **both** cell-mass exponents, not only the unsaturated cubic convolution. The latter is now decisively excluded as a universal invariant by this explicit Frostman mixture.