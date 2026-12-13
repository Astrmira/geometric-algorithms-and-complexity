# No-label planted triples: a TV-zero region and strongly informative fits at density four

## Exact model and conclusions

In the fixed-count **with-replacement** model of `experiments/noisy_detection_p052/README.md`, draw hidden high labels independently at \(p=13/25\), conditional on nonempty; draw \(m\) unordered triples of distinct vertices, independently given the labels. Rescale the in-repository acceptance weights to have population mean 1:
\[
 f=(0,25/13,25/169,3925/2197),\quad
 Q_j={3\choose j}p^j(1-p)^{3-j},\quad P_j=Q_jf_j=(0,432/625,36/625,157/625)_j .
\]
The null draws the same \(m\) independent uniform triples. Observations carry neither labels nor draw order; repeated triples have their original multiplicities.

1. When \(m\le \lfloor1.192 n\rfloor\), planted and uniform input laws have total variation tending to **zero**, even when draw order is revealed. No estimator can achieve a nonvanishing normalized centered correlation with the hidden labels in probability bounded away from zero. The statement applies to unbounded compute.
2. Density \(m/n\to c\ge1.42\) admits strong detection by exhaustive joint edge-type fitting. At \(m=4n\), **every** such fitting label assignment, with probability tending to 1, has positive empirical Pearson overlap \(>.954\) and Hamming error fraction at most \(.0229632+o(1)\) from the original labels. No finite-time polynomial search guarantee. The previous witness using scalar parity alone is different, and is not claimed to obey this strong overlap guarantee.

No detection/recovery result at density 4 is claimed for polynomial time. Neither degree-preserving swaps, simple no-replacement, nor independent-Bernoulli hypergraphs are needed or covered here. This tightens a statistical bracket for the specified model; it does not identify its exact information-theoretic or computational thresholds. Conditioned second moments are standard in community detection, e.g. [Banks–Moore–Neeman–Netrapalli, COLT 2016](https://proceedings.mlr.press/v49/banks16.html); the point here is a certified application to the exact weights/model and a quantitative same-distribution posterior consequence, not a new general method.

## Conditioning and two-label correlation

Write \(q=1-p\), \(a=pq\), \(B=(q/p)^3\), and \(x_\sigma(i)=(\sigma_i-p)/\sqrt a\). Then \(f(e)=1+\sqrt B\prod_{i\in e}x_\sigma(i)\); its finite-array normalization \(Z_\sigma\) is the uniform-distinct-triple average of \(f\). Restrict the prior to \(\left|\bar\sigma-p\right|\le n^{-2/5}\); this changes the joint original model by \(o(1)\) in TV. For two such labels use their empirical Pearson correlation \(r\), centered at their respective empirical means. At limiting margins \(p,p\), the four pair probabilities in order \(00,01,10,11\) are
\[
 u(r)=(q^2+ar,a(1-r),a(1-r),p^2+ar).
\]
For actual margins the joint empirical probabilities are \(u(r)+o(1)\) uniformly. Conditional on their sizes the independent prior overlap has hypergeometric probabilities bounded by \(\operatorname{poly}(n)e^{-n I_n(r)}\), where \(I_n\) is the joint pair-type KL to the product of actual margins. The entropy estimate follows from multinomial/conditional-binomial type counts. Uniformly \(I_n(r)=I(r)+o(1)\) on the nonnegative range, where \(I(r)=D(u(r)\|u(0))\); here use \(0\log0=0\) and continuity on compact probability simplices. Uniform Pinsker gives \(I_n(r)\ge (8a^2-o(1))r^2\) for all feasible \(r\), since the four cell deviations from the product of actual margins are \(\pm r\sqrt{\bar\sigma(1-\bar\sigma)\bar\tau(1-\bar\tau)}\).

Also truncate each label's contribution to the likelihood at the event \(T_\sigma\) that the observed fraction of triples of type 2 for that label differs from \(\eta=P_2=36/625\) by at most \(n^{-1/10}\). Under its own planted law, conditional on typical labels, \(T_\sigma\) holds with probability \(1-o(1)\) uniformly, by concentration of the iid draws (take \(m=\lfloor1.192n\rfloor\) first). The truncated mixture likelihood \(L_*\) is nonnegative and has null mean \(1-o(1)\). Its associated planted sub-probability differs from the actual typical-label mixture (and joint model) by \(o(1)\) in total mass.

### A finite, exact conditioned overlap certificate

For \(r\ge1/8\), let \(J_{jk}(r)\) be the probability that three iid draws from \(u(r)\) yield counts \(j\) and \(k\) of high labels. For rational tilt \(t\ge1\), let
\[
 A_t(r)=\sum_{j,k}J_{jk}(r)f_j f_k t^{1[j=2]+1[k=2]}.
\]
This is a polynomial of degree at most three, directly computed from the 20 unordered triple multisets of the four pair states. On \(T_\sigma\cap T_\tau\), the total two-label count is at most \(2m(\eta+n^{-1/10})\). Therefore the null cross moment of the two truncated likelihood summands is at most
\[
 \left(A_t(r)t^{-2\eta}\right)^m \exp(o(n)).
\]
Indeed insert \(t\) to the total count and use the displayed deterministic bound; replacing ordered draws of three distinct vertices by iid coordinates changes a per-triple expectation by \(O(1/n)\), and finite margins and \(Z_\sigma,Z_\tau\) cause uniform \(o(1)\) changes. On \(r\ge1/8\), \(A_t(r)\ge A_1(r)=1+B r^3\ge1\), so converting this error to log scale is safe. All tilts used in the certificate are bounded (at most \(150/40\)).

The independent checker covers \([1/8,1]\) by 419 dyadic intervals. In each \([u,v]\), it proves
\[
 I(u)-\frac{149}{125}\max(0,\log\max_{r\in[u,v]}A_t(r)-2\eta\log t)>0 .
\]
\(I\) increases for nonnegative \(r\), by strict convexity and its minimum at zero. The maximum of the cubic is safely bounded by the maximum of its four Bernstein coefficients reconstructed exactly at trisection abscissae. The logarithms are enclosed by a rational atanh series with a positive geometric remainder, and all accepted inequalities are exact. Floating point is used solely to propose a tilt from a finite rational roster; there is no floating acceptance criterion. As a result the total far-positive-overlap term in the second moment goes to zero exponentially. The corresponding unconditioned limit \(\log(1+Br^3)\) alone cannot certify this density; the new positive contribution comes from conditioning on the actual positive noise frequency.

### Small and negative overlap, including no hidden normalization loss

The untruncated two-label null cross moment is \((1+K)^m\), where
\[
 K=B({\overline{U_\sigma U_\tau}}-\overline{U_\sigma}\,\overline{U_\tau})/(Z_\sigma Z_\tau),
 \quad U_\sigma(e)=\prod_{i\in e}x_\sigma(i).
\]
Here bars are exact averages over distinct-vertex triples. For a bounded coordinate array \(z_i\) with mean \(\mu\), the triple mean is \(\mu^3+O(|\mu|/n+1/n^2)\), directly from the Newton expansion of \(\sum_{i<j<k}z_iz_jz_k\). The means of \(x_\sigma,x_\tau\) are \(O(n^{-2/5})\), and the mean of the coordinate product is \((1+o(1))r+O(n^{-4/5})\). It follows uniformly for \(|r|\le n^{-2/5}\) that \(m|K|=o(1)\). For \(n^{-2/5}<|r|\le1/8\), the same calculation gives
\[
 m\log(1+K)\le (149/125)(B+o(1))\,n|r|^3 + O(1).
\]
The \(O(1)\) covers the finite diagonal terms and the margin mean-product terms; equivalently all are \(o(nr^2)\) on the stated shell. This exponent is dominated by the negative hypergeometric overlap exponent because \(8a^2>(149/125)B/8\). A polynomial type count times \(e^{-\Omega(n^{1/5})}\) tends to zero. For \(r<-1/8\), \(K=Br^3+o(1)\) uniformly, so \((1+K)^m\le1\) for large \(n\), and overlap probability is exponentially small. These bounds apply to the truncated summands as well, by monotonicity of positive terms.

Combining the three regions gives \(\mathbb E_0 L_*^2\le1+o(1)\) and \(\mathbb E_0 L_*=1-o(1)\), proving the claimed TV result. Forgetting draw order or dropping an arbitrary deterministic suffix is data processing.

### From constrained replica moments to non-recovery

The same estimates give \(\mathbb E_0[L_*^2 \pi_*^{\otimes2}(|r|\ge\epsilon)]\to0\) for every fixed \(\epsilon>0\), where \(\pi_*\) is the posterior in the normalized truncated joint model. Under that model's observation law, split at \(L_*<1/2\) (vanishing mass because \(L_*\to1\) in null \(L^2\)) and bound \(L_*\le2L_*^2\) on its complement. Then \(\mathbb E_*\pi_*^{\otimes2}r^2\to0\) by boundedness. Let \(v_\sigma\) be the empirical mean-centered unit vector of the labels. For every measurable unit-vector estimator \(u(X)\), centered or otherwise,
\[
 \mathbb E_{\pi_*}|\langle u,v_\sigma\rangle|^2
 \le \|M(X)\|_{\rm op}\le\|M(X)\|_{\rm HS}
 =\sqrt{\mathbb E_{\pi_*^{\otimes2}}r^2},\quad M=\mathbb E_{\pi_*}v_\sigma v_\sigma^\top .
\]
Thus vanishing correlation follows also under the original joint model by TV, for any estimator, including using independent random bits. To obtain the result for every smaller count, ignore the extra observations when applying a smaller-count estimator to the larger experiment. Likewise for any unordered observations. As usual a raw proportion of labels guessed correctly, e.g. all high giving roughly .52, is not the normalized recovery metric.

## Full-type fits: density 4 forces overlap, not only detection

Accept if some candidate label vector has empirical high frequency within \(n^{-2/5}\) of \(p\), and **all four** triple-type frequencies within \(n^{-1/10}\) of \(P\). The true labels fit with probability tending to 1. For a candidate of typical size and empirical overlap \(r\) with the true labels, the limiting conditional triple-type law is
\[
 V_j(r)=Q_j\{1+r^3(f_j-1)\}.
\]
Indeed at limiting margins the conditional standardized planted spin mean given a candidate spin \(x\) is \(rx\); applying to the three iid joint coordinates yields the formula. Finite distinct coordinates and typical-margin errors vanish uniformly. On the closed overlap range \(r\le .954\), all \(V_j(r)>0\) at the limiting feasible negative endpoint \(r=-q/p\) and throughout the interval (as \(r^3>-1\), directly check using the listed \(f\)). Thus all type-rate errors vanish uniformly. At fixed conditional overlap, the candidate count is at most \(\operatorname{poly}(n)\exp(n[H(p)-I(r)+o(1)])\), by conditional type counts with \(H\) binary entropy. For negative \(r\), \(D(P\|V(r))\ge D(P\|Q)\), since KL along the affine argument with coordinate \(y=r^3\) is convex and minimized at \(y=1\). This also proves its decrease for nonnegative \(r\). Combining with the increase of \(I\), the exact verifier then covers \([0,477/500]\) using the endpoint bound
\[
   4D(P\|V(v))+I(u)-H(p)>0.
\]
It verifies 15 intervals. A union bound over all overlaps shows no fitting candidate has \(r\le477/500\) with high probability. The implied symmetric Hamming rate is \(2pq(1-r)+o(1)\le.0229632+o(1)\). This is a global identifiable witness class, not the old parity witness or its bounded search output. For the uniform null use the same multinomial rate with \(V=Q\) and \(\exp(n[H(p)+o(1)])\) total candidates; \(1.42D(P\|Q)>H(p)\) exactly verified. At density 1.42 or higher, strictness also excludes correlations in some fixed neighborhood of zero on the planted side by continuity, but not the quantitative .954 figure proven at density 4.

## Replay

Run `python check.py` (Python standard library only). It verifies the exact f and profile, the central Pinsker comparison, every dyadic conditional-second-moment tile, every planted full-profile correlation guard, and the null detection threshold. See CONTROL.txt for the original replay. Selection of a proposed tilt, if duplicated in a different math library, cannot invalidate a passing exact certificate; an inadequate choice must merely cause further subdivision or explicit failure.
