# Curvature-controlled paired pools close the moving indefinite rank-two two-kernel endpoint

This resolves the quartic secondary case in **c2_moving_K2_rank2_definite_and_quartic** by a different mechanism from a bounded global two-plane cover. The latter mechanism is genuinely impossible, as proved there. Here the affine two-planes belong to paired **shallow-label pools**, whose memberships have bounded total. In particular, every moving ten-equation limit with exact two-dimensional tangent kernel and a rank-two compressed tangent line (definite or indefinite) now has the local bare first-moment linear-net endpoint. A compressed nonzero rank-one line in the tangent square remains outside this theorem; general moving full-first-jet limits also remain separate.

## 1. The abstract curved-score lemma

Fix a positive scale \(0<s\le1\), and a bounded interval \(I\) of a one-dimensional key. Let \(b:I\to\mathbb R\) be a \(C^4\) function whose derivatives through order four are uniformly bounded and with \(|b''|\ge c_0>0\) throughout \(I\). Thus the sign of \(b''\) is constant. Let \(\Psi(t,q)\) be a physical vector feature map on a bounded rectangular domain containing the local graph and actual site coordinates, with all derivatives of order \(j\) bounded by \(C_j s^j\), \(1\le j\le4\). Rectangles can be reduced to smaller ones if necessary. Assume actual labeled points have keys \((t_i,q_i)\), \(t_i\in I\), and residuals \(\delta_i\) satisfying
\[
|q_i-b(t_i)|\le C\delta_i/s^2,\qquad
\|x_i-\Psi(t_i,q_i)\|\le C\delta_i.
\tag{1}
\]
The physical space dimension is fixed. Assume the residuals considered here are at most a small fixed multiple of \(s^2\); the large-residual group is handled separately by squared-distance clustering in the application. Also assume that the key stock can be partitioned into a bounded number of anchor groups, each with a reference \(a\in I\), such that
\[
|t_i-a|^4\le C\delta_i/s^2.
\tag{2}
\]
The constants in these assumptions are uniform; the scale, feature maps, graph, anchors, and stock may vary.

For arbitrary affine tests with physical spatial coefficient norm at most one and absolute margin \(\gamma>0\), assume \(N^{-1}\sum_i\delta_i\le C_0\gamma\). Then
\[
\tau=O(R),\qquad R=N/r,
\tag{3}
\]
uniformly under these assumptions. More generally the proof gives \(O(R\ln(2+M_1/\gamma))\) with \(M_1=N^{-1}\sum_i\delta_i\) arbitrary, with fixed constants; this form is used for conditional groups. The dependence on the fixed constants, dimension, and anchor count is allowed. This lemma is used for normalized moving quartic graph roots, and also applies whenever the fourth-power anchor condition is known even if the true graph-root order is smaller.

## 2. Split the query by its physical derivative along the second key

Fix \(t_*\in I\), \(A_*=\Psi_q(t_*,b(t_*))\), and put \(\xi(t)=\Psi(t,b(t))\). A physical score is \(n\cdot x-k\), \(\|n\|\le1\). Write \(a_n=n\cdot A_*\). The vector \(\Psi_q(t,q)\) differs from \(A_*\) by \(O(s^2)\) throughout the bounded rectangle, because its derivative is \(O(s^2)\).

**Small derivative queries:** \(|a_n|\le K s^2\), with \(K\) a sufficiently large fixed constant chosen below. Consider an anchor group (2) with anchor \(a\), and let \(A_a=\Psi_q(a,b(a))\). All derivatives of order four of \(\xi(t)-A_a b(t)\) are \(O(s^2)\), by the chain rule: the only term involving just a first derivative of \(\Psi\) is \(\Psi_q(t,b(t))b^{(4)}(t)\); all other terms involve a second or higher derivative and are \(O(s^2)\). Subtracting \(A_a b^{(4)}\) gives the assertion. By Taylor at \(a\),
\[
\xi(t)-A_a b(t)=T_3(\xi-A_ab)(t)+O(s^2|t-a|^4),
\]
where \(T_3\) denotes the degree-three Taylor polynomial about \(a\). Also \(b(t)-T_3 b(t)=O(|t-a|^4)\). Integrate \(\Psi_q-A_a=O(s^2)\) from \(b(t_i)\) to the actual \(q_i\) and apply (1)–(2) to obtain the **actual** representation
\[
x_i=T_3\xi(t_i)+A_a\eta_i+e_i,\qquad
\eta_i=q_i-T_3b(t_i),\qquad
s^2|\eta_i|+\|e_i\|\le C\delta_i.
\tag{4}
\]
Here \(|n\cdot A_a|\le(K+C)s^2\). Thus the score is a cubic polynomial in \(t_i\) plus bounded-coefficient vector noise \((s^2\eta_i,e_i)\) of norm \(O(\delta_i)\). The uniform cubic-vector-noise mean lemma of **c2_cubic_vector_mean_linear** supplies (3) on each such group. The polynomial and noise are fixed by the group, not by the query; only their score coefficients depend on the query. Allocate equal absolute threshold shares across the bounded number of anchor groups. The conditional means cost \(O(pR\ln(2+M_1/(p\gamma)))\) for groups of mass \(p\), so the finite sum is \(O(R\ln(2+M_1/\gamma))\). Indeed \(\ln(2+z/p)\le\ln(2+z)+\ln(1/p)\) for \(0<p\le1\). This applies to each anchor group at its fixed share of the current absolute threshold.

**Dominant derivative queries:** \(|a_n|>K s^2\). Work first on any pointwise residual layer \(\delta_i\le\rho\), and put \(\epsilon=\rho/s^2\). For such a score use the normalized key function
\[
f(t)=\frac{n\cdot \xi(t)-k}{|a_n|}.
\]
By (1), the actual normalized score on a site is \(f(t_i)+\lambda_i\), where
\[
|\lambda_i|\le C_1\epsilon.
\tag{5}
\]
Indeed the exact off-graph move in the score is bounded by \((|a_n|+Cs^2)|q_i-b(t_i)|\), plus \(C\delta_i\), and \(|a_n|>Ks^2\). Moreover
\[
(n\cdot \xi)''=(n\cdot \Psi_q)b''+O(s^2).
\]
The other second chain terms involve \(D^2\Psi\); their derivative factors from \(b\) are uniformly bounded. As \(|n\cdot\Psi_q-a_n|\le Cs^2\), choosing \(K\) large enough gives one of the following two possibilities on the whole common interval:
\[
c_1\le f''(t)\le C_2
\quad\text{or}\quad
-C_2\le f''(t)\le-c_1,\qquad
c_1>0.
\tag{6}
\]
All constants in (5)–(6) are independent of the query, \(s,\rho,\gamma\). A query can have variable linear part and constant term, with no bound on its first derivative. We will bound its shallow co-hit pair count using only this curvature and absolute perturbation control.

## 3. Two elementary physical approximation rules for a pair pool

Let \(w=\sqrt{\epsilon}\), with \(\rho>0\). If \(w\) is at least a fixed positive constant (equivalently \(\rho\gtrsim s^2\)), the whole normalized key rectangle is bounded, convex, and has uniformly bounded diameter. Taylor of \(\Psi\) at any reference in this same rectangle gives error \(O(s^2)=O(\rho)\) about one affine map in the two actual keys, using \(D^2\Psi=O(s^2)\) along every contained line segment. Add the actual primary correction \(O(\delta_i)\le O(\rho)\). Thus even if the first or final dyadic cutoff oversteps the low-residual branch scale, the pointwise estimate applies without using the small-scale graph strip argument. Thus only small \(w\) matters.

**Close pools.** If all their key values \(t\) lie in an interval of length \(O(w)\), then (1) and Lipschitzness of \(b\) put their \((t,q)\) in diameter \(O(w+\epsilon)=O(w)\). First Taylor \(\Psi\) about any graph point in that interval gives actual approximation \(x_i=L(t_i,q_i)+e_i\), \(\|e_i\|\le C\rho\), with one affine map of both keys. Include the original \(O(\rho)\) physical correction from (1).

**Far pools with one narrower side.** Suppose the labels lie in the union of a wide key interval of length at most \(C w\) and a far narrow key interval of length at most \(C\epsilon/\Delta\), where the center separation \(\Delta\) is much larger than \(w\). Choose one actual key \(u\) in the wide interval and \(v\) in the narrow interval; their distance is comparable to \(\Delta\). Empty groups are ignored. Let
\[
B=\frac{\xi(v)-\xi(u)-\xi'(u)(v-u)}
       {b(v)-b(u)-b'(u)(v-u)}.
\]
The denominator has absolute value at least \(c_0 (v-u)^2/2\) by the constant sign of \(b''\), including reversed order \(v<u\). Write \(A_u=\Psi_q(u,b(u))\). The second derivative of \(\xi-A_u b\) is \(O(s^2)\) throughout the interval by the same chain rule, so \(B-A_u=O(s^2)\). Define the actual two-key affine map
\[
L(t,q)=\xi(u)+[\xi'(u)-B b'(u)](t-u)+B(q-b(u)).
\]
Along the exact graph, its residual vector \(H(t)=\xi(t)-L(t,b(t))\) has \(H(u)=H'(u)=H(v)=0\) and \(\|H''\|=O(s^2)\) on all of \(I\). Therefore in the wide interval \(\|H(t)\|\le Cs^2w^2=C\rho\). At the narrow anchor \(\|H'(v)\|\le Cs^2\Delta\), giving \(\|H(t)\|\le Cs^2[\Delta|t-v|+|t-v|^2]=O(\rho)\) on its interval. Across the whole rectangle \(\Psi_q-B=O(s^2)\); integrate this derivative discrepancy to the actual \(q_i\) and use (1), yielding again
\[
x_i=L(t_i,q_i)+e_i,\qquad \|e_i\|\le C\rho
\tag{7}
\]
on the two-pool union. This is a common map for that pool, independent of the physical score and its actual sign labels. We did not replace actual second keys by graph values.

For either pool, all original \(\gamma\)-separated physical affine scores have hereditary shallow pair count \(O_L(m(2+\rho/\gamma)^D)\) on its \(m\) labels, for fixed \(D\). This follows by rounding only the noise coefficient direction in (7) to accuracy \(O(\min(1,\gamma/\rho))\), retaining coefficient length, and using the three-dimensional halfspace shallow-pair estimate on the projection consisting of the two base keys and the scalar projected noise. The score coefficients of the base keys are arbitrary. This is the two-thin-coordinate paired-projections proof of the main monograph. The rounding preserves all original signs, including points at the exact separation margin.

## 4. Convex/concave shallow pair localization

We prove a hereditary statement, starting from any restriction of \(m\) labels in the layer \(\delta_i\le\rho\). Fix the shallow depth \(L\) and use the label order by increasing key, breaking equal-key ties deterministically. The following pools depend on the restriction, \(w\), and \(L\), not on the query. They suffice for every co-hit pair of every dominant derivative query (6) with at most \(L\) original hits on the restriction. Removing a pair of labels from consideration by direct enumeration is allowed; they need not all be in pools.

### 4.1 An extremal strip rule

Suppose on a fixed label window the normalized key function \(f\) has \(f'\ge d>0\) throughout it. At an actual hit \(i\), (5) implies \(f(t_i)\ge -C_1\epsilon\). Any other label in this window with key at least \(t_i+K_1\epsilon/d\) is an actual hit, since \(f\) has grown by at least \(K_1\epsilon>2C_1\epsilon\). Therefore, apart from its last \(L\) labels (count ties in the order), every shallow hit has key in a fixed final strip of width \(K_1\epsilon/d\) ending at the \((L+1)\)-st key from the end. If the window has at most \(2L\) labels they can instead all be declared exceptional. For the derivative \(f'\le -d\), the first/last roles are reversed. The rule follows because a key farther inside than the strip would force the extreme \(L+1\) labels to be hits, a contradiction. The rank key equals the boundary key when ties occur; equal keys are included in the strip, and potentially large multiplicities are not counted as exceptions. Pairs involving the at most \(2L\) exceptional labels of a fixed window can be enumerated directly against another window of size \(m'\) at cost \(O_L(m'+\text{window size})\), irrespective of exact key spacing.

### 4.2 A far pair in two windows

Assume two disjoint fixed key windows have lengths \(O(w)\) and gap \(\Delta\) much larger than \(w\). For a co-hit pair with one in each (6) gives
\[
|f'(t_i)-f'(t_j)|\ge c_1 |t_i-t_j|\ge c\Delta.
\]
At least one derivative magnitude is at least \(c\Delta/2\); bounded second derivative implies, by choosing the far-gap constant sufficiently large once and for all, that its derivative sign persists, with magnitude at least \(c\Delta/4\), throughout that entire window. Use §4.1 with \(d=c\Delta/4\). Apart from \(O_L(1)\) exceptional labels per window, the large-derivative endpoint lies in a fixed first or last strip of length \(O(\epsilon/\Delta)\). Thus at most four candidate pool unions cover all remaining pairs: choose which endpoint is narrow, and whether its strip is low or high. Each union consists of one complete wide window and one narrow strip satisfying §3. Their total membership and the pairs counted exceptionally are bounded by a constant times the two window populations. The actual co-hit pair lies in one of these pools, and the original query remains shallow after restriction to that pool. This last fact is essential: the pool does not need to contain all hits.

### 4.3 Convex functions

If \(f''\ge c_1\), a hit at key \(t\) with \(f'(t)\ge0\) forces every label at key \(\ge t+B w\) to be an actual hit, by quadratic derivative growth and (5) when \(B\) is sufficiently large. If \(f'(t)\le0\), the reflected rule forces every label at key \(\le t-Bw\). Consequently, apart from the first and last \(L\) exceptional labels in the entire restriction, every shallow hit lies in one of two fixed windows
\[
[t_{L+1},\,t_{L+1}+Bw]
\quad\text{or}\quad
[t_{m-L}-Bw,\,t_{m-L}].
\]
If \(m\le2L\), enumerate all pairs directly. If the windows overlap or are within a sufficiently large fixed multiple of \(w\), their union fits the close-pool rule; pairs involving exceptions are counted directly in \(O_L(m)\). Otherwise within-window pairs use close pools, and cross-window pairs use §4.2. There are only a bounded number of pools and their total memberships are \(O_L(m)\), including all subwindows selected by local rank. This deals with both possible derivative signs, even when the same query has hits on both extremes and none between them.

### 4.4 Concave functions

For \(f''\le -c_1\), suppose two hits have keys \(t_i<t_j\). Concavity and (5) imply for \(t\in[t_i,t_j]\)
\[
f(t)\ge -C_1\epsilon+\frac{c_1}{2}(t-t_i)(t_j-t).
\]
So every actual label with key \(t\in[t_i+B w,t_j-Bw]\) is a hit, for the same sufficiently large fixed \(B\). This uses the absolute perturbation bound, not an exact graph score. If this interval is empty their keys are close.

Partition the key interval into fixed half-open bins of length \(w\), with terminal boundary assigned consistently. Order the occupied bins by their actual key coordinate; arbitrarily large empty gaps have no cost. If two co-hit endpoints belong to different bins, then all strictly intermediate bins except at most \(2\lceil B\rceil+6\) bins near the endpoints lie wholly in the forced-hit interval, hence contribute at least one label each to this shallow test. Accordingly the ranks of the endpoint bins **among occupied bins** differ by at most \(L+2\lceil B\rceil+7\). This remains true for keys close in physical coordinate, since then only a constant number of bins can intervene. 

Consider every occupied bin itself, and every pair of occupied bins within that bounded rank distance. The graph of these bin pairs has maximum degree \(O_L(1)\), irrespective of the number of bins, precision or their populations. For a pair whose physical span is \(O(w)\) use the close-pool rule; for a farther pair use §4.2. The constants in “close” and “far” are chosen so there is no omitted intermediate case, since a gap smaller than the fixed far-gap constant is a close span. Within-bin pairs use the close rule. Across all bin pairs the sum of window populations, including their constant number of possible narrow-strip repetitions, is \(O_L(m)\). Directly enumerated exceptional label pairs likewise total \(O_L(m)\). Thus the concave case requires no metric assumption on the occupied bin gaps.

### 4.5 Hereditary count

For every convex or concave candidate pool, (7) gives the actual separated-score shallow pair estimate of §3. Its label counts sum to \(O_L(m)\). Exceptional directly charged pairs satisfy the same bound. Combining all possibilities proves
\[
\#\{\text{co-hit shallow pairs of dominant derivative queries}\}
\le O_L\!\left(m(2+\rho/\gamma)^D\right)
\tag{8}
\]
on every restriction. In particular we have avoided any factor equal to the number of key bins or the number of residual layers. The fixed VC bound is inherited from the original physical affine scores. The main shallow-pair-to-net lemma (paper/geometric-transversals/chapters/11-paired.tex, Theorem thm:paired-projections, proof paragraph “Counting pairs”) gives pointwise layer net size \(O((m/k)\ln(2+\rho/\gamma))\) at absolute threshold \(k\). This estimate is why the method survives one bare mean, unlike the old count of global slabs.

## 5. Averaging and the genuine moving quartic application

For dominant derivative queries, use \(\rho_0=\max(\gamma,\mathbb E\delta)\) and dyadic cutoffs \(\rho_j=2^j\rho_0\). With residuals in the first layer and successive shells, their masses are bounded by 1 and \(2^{-(j-1)}\). Allocate threshold shares \((1-2^{-1/2})2^{-j/2}r\) (truncate at the actual last nonempty shell without decreasing any share). Apply (8) and the shallow-to-net estimate to each layer. The sum is
\[
O\!\left(R\sum_{j\ge0}2^{-j/2}\ln(2+2^j\rho_0/\gamma)\right)=O(R).
\]
The sum has the more general bound \(O(R\ln(2+M_1/\gamma))\); it is linear when \(M_1\le C_0\gamma\). The same argument works under any fixed positive-power mean by the corresponding geometric shares. The small-derivative and dominant-derivative queries form two test subfamilies on the same stock; each independently receives the full current absolute threshold, and their two nets unite. Thus there is no multiplication of the anchor-share and dominant layer-share costs. This proves (3), including the stated conditional-group logarithmic form. Empty groups and groups below their assigned absolute threshold are ignored; threshold below one can be rounded up to one. If \(\rho=0\), use the initial layer cutoff at least \(\gamma>0\), so \(w=0\) does not arise in the proof.

Now return to the rank-two indefinite tangent compressed line from **c2_moving_K2_rank2_definite_and_quartic**. Its primary IFT, joint value-slope minimizing scale \(s\), and rescaled model with at most four zeros were already established there and in its predecessor. The only newly required case has a rank-one secondary zero of graph residual order four, with solved graph \(q=b_j(t)\) on a fixed interval and \(|b_j''|\ge c_0>0\). This second derivative is nonzero because cancellation of the second quadratic graph coefficient requires a nonzero coefficient of \(t^2\) in the solved graph. All of its derivatives through order four are uniformly bounded. The primary feature map in normalized keys has derivative bounds \(D^j\Psi=O(s^j)\); the actual physical site correction from the primary scalar IFT is \(O(\delta)\), and actual normalized second-key discrepancy from this secondary graph is \(O(\delta/s^2)\). Thus (1) holds uniformly. Pick one output scalar combination with fourth derivative bounded away from zero on the limiting graph and persist this property on the moving graphs by \(C^4\) convergence. The same Rolle sign/monotonic finite-difference anchoring argument of §4 in **c2_moving_rank4_injective_K2**, now with fourth-order differences, gives a bounded number of anchors (2). Large residuals and regular/second/third-order secondary roots are already treated by their previous proofs. Applying the curved-score lemma only to the quartic neighborhoods, then finite cluster conditional mean accounting, shows that the full local moving \(t_0=2\), rank-two indefinite block case is linear.

This is uniform in a neighborhood of each fixed limiting pair of the specified type, by the earlier sequence-by-contradiction compactness argument. It includes all physical query directions and the true unrescaled separation margin. It does not make the rank-one tangent line coercive, or prove the remaining full-first-jet moving cases. In particular it is not a complete theorem for arbitrary ten moving equations.

## 6. Independent exact checks and why the earlier obstruction survives

The exact replay uses the genuine sphere family \(W_s\) and graph \(b(t)=t^2/(1+t)\) from the prior quartic example. It checks pointwise residual and actual second-key discrepancy with rational off-graph perturbations, multiple simultaneous precision scales and both signs of key curvature. Independently, rank-window and candidate-pool logic is replayed directly on exact strictly convex and concave quadratic-key functions with arbitrary bounded label noise, repeated keys, large empty bin gaps, and depth cutoffs. Every actual shallow co-hit pair is either exceptional, close, or verified to lie in a candidate narrow-plus-wide pool; total memberships are counted against the occupied-bin bounded-degree bound. The physical Hermite affine-map identities and errors on widely separated pools are tested with literal rational sphere coordinates and exact actual second keys. All of these are controls of lemmas, not empirical estimates of asymptotic transversal cost.

There is no contradiction to the old fixed-number two-plane lower bound. The present pools may be numerous; their **total** label memberships are controlled for shallow pair counting because concavity limits occupied-bin rank gaps and convexity limits eligible windows. Far pool maps match a derivative on one side and a value on the other, while pruning the other side to a thinner rank strip. No common partition or global bounded collection of affine two-planes is asserted.


### Optional simplification of the far-pool rule

In fact, if one desires to use only secant interpolation rather than Hermite interpolation, both endpoints may be pruned in §4.2, unless one entire window has at most \(L\) labels. To see this, suppose the absolute derivative at one hit is at most \(c_1\Delta/8\), where \(\Delta\) is the separation of the two windows (adjust fixed constants to compare it to the hit gap). For a convex \(f\), Taylor from that hit with \(f''\ge c_1\) forces \(f>C_1\epsilon\) at every point of the opposite window when \(\Delta/w\) is sufficiently large: the quadratic gain of order \(\Delta^2\) dominates both the small linear term and the original bounded noise loss. Thus the opposite window has at most \(L\) labels. For concave \(f\), use the actual opposite hit to infer a positive value of order \(\Delta^2\) at the small-derivative endpoint, since \(f''\le-c_1\); throughout its own window the derivative and second-derivative variation cost only \(O(\Delta w+w^2)\), smaller than that gain. Thus the small-derivative window itself has at most \(L\) labels. Reversing key orientation treats either endpoint. In both cases all cross pairs can be charged directly if one window is so small.

Otherwise both endpoints have large derivative, and both can be pruned to fixed first/last \(O(\epsilon/\Delta)\) strips by §4.1. A pool with two narrow strips then needs only one affine map which matches \(\xi\) at both strip centers and has second actual-key coefficient \(\Psi_q(u,b(u))\). Its remaining derivative mismatch along the graph is \(O(s^2\Delta)\) at either strip center, by the uniform second derivative of \(\xi-\Psi_q(u,b(u))b\) and the secant identity. Consequently its error in both strips is \(O(s^2\Delta(\epsilon/\Delta))=O(\rho)\), and the actual off-graph discrepancy again costs \(O(\rho)\). No assumption on \(b''\) is needed for this last two-narrow physical interpolation itself. The main proof §3–4 uses the one-narrow Hermite version because it avoids the extra low-population case distinction. Both retain the same bounded-degree membership argument; neither asserts a bounded global plane cover.
