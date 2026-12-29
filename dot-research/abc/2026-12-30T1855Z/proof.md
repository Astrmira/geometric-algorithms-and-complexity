# Corrected-cubic C2 endpoint: coarsen key tiles instead of binning residuals

This removes the \(O(E)\) residual bins in the corrected-cubic terminal model of the main seven-equation proof, where \(E\) is a pointwise multiple of \(h^3=\gamma^{3/2}\). It handles the original nonzero \(d\) and nontrivial \(C^3\) correction \(G\), not only \(G=0\). Increasing the minimum key gaps by order \(E\) preserves both divided-difference obstructions for the original unbinned residual; larger tiles cost only logarithmically in \(E\) by the actual physical diameter net.

## 1. Hypotheses and theorem

Use the bounded true physical chart of the corrected-cubic paragraph in main chapter 11 (11-seven.tex): key \(t\), transverse coordinates \(Y=(y,z)\), lift coordinate \(L=t^2+\|Y\|^2\), and a chart-to-physical map of uniformly bounded Lipschitz constant. Assume the real stock obeys
\[
\begin{aligned}
     \|Y_i\|&\le\epsilon h,\quad h=\sqrt\gamma,\qquad
     |G'|\le\epsilon h^2,\quad |G'''|\le\epsilon,\\
     |A_2(t_i)+dt_i^3+P(t_i)\cdot Y_i+G(t_i)|
                &\le C_0 e_i h^3+\epsilon h^2\|P(t_i)\|.
\end{aligned}                                                     \tag{1}
\]
Here \(A_2\) is quadratic, \(P\) affine two-vector not identically zero, \(|d|\ge c_0>0\), coefficients bounded, \(\epsilon>0\) a sufficiently small fixed constant as in the main proof, and \(e_i\ge1\) of bounded first mean. The same main omitted-term sign argument drops the transverse-squared lift term with error \(O(\epsilon^2 h^2)\), leaving fixed literal separated margin \(c h^2\) for the scores
\[
                         S_i=a_i+b_it+c_it^2+v_i\cdot Y .
\]

**Theorem.** For one such common model the bare first moment in (1) gives \(O(R[1+\alpha(R)])\) strong nets for every original separated direction. Under a pointwise multiple \(e_i\le E\) the bound is
\[
                          O((1+\ln E)R[1+\alpha(R)]) .         \tag{2}
\]
A fixed finite number of such model pieces may be combined by fixed threshold division. This does not cover the other variable projection/ruled/near-slab pieces of the original general seven-equation first-order cover.

## 2. Coarsened tiles of true physical diameter \(O(Eh)\)

Take one pointwise layer \(e_i\le E\). Partition its keys into half-open tiles of length
\[
                                  \ell=K E h,                 \tag{3}
\]
where \(K\) is sufficiently large and fixed. Split even/odd tile parities as in the main proof, so distinct occupied tiles on one parity have key gaps at least \(\ell\). Each tile's actual physical chord diameter is \(O(\ell+h)=O(Eh)\) by the bounded true chart and \(\|Y\|\le\epsilon h\). Its original separated traces therefore have the established paired-projection diameter-net payment \(O((n/k')[1+\ln E])\) at every local threshold \(k'\). If the tile length exceeds the entire key range, one tile suffices and this already proves (2). Duplicate copies are allowed as in the main ordered counting theorem.

The main seven-equation ordered counting argument marks heavy columns inside bounded colors/intervals, excludes five private alternating marks on distinct increasing tiles, and uses tile nets in its outer and inner repairs. If such tile nets have payment \(O(B n/k')\) rather than unit linear cost, the same argument gives \(O(BR[1+\alpha(R)])\), \(B\ge1\). The reason is that every use of tile nets in its pair-count and repeated-count contradiction requires only the property that a still-missed column has fewer than the assigned local threshold hits on each tile. Their cost does not enter those geometric and incidence contradictions. The guards, trimming, pair-count bounds and choices of \(\xi=\Theta(1/[1+\alpha(R)])\) are unchanged. Multiply the payment of every tile subcall by at most \(B\), and bound every other payment by \(B\) times its old cost as well, retaining all local threshold ratios; the original recursion's summed cost then gains only this common factor. In particular an inner repair may now cost \(B\) times its old bound, but its contradiction on repeated counted hits uses the per-tile number of hits and remains identical. This is a cost variant of the exact original counting proof, not a new claim for arbitrary thickened ruled families. The next section verifies its actual forbidden alternation property without residual bins.

## 3. True five-private-mark obstruction with the unbinned residual

Use the original main proof's perturbed nonparallel test-vector witnesses, bounded determinant-sign colors, marked intervals, guards and endpoint guard substitutions. Arbitrarily small coefficient perturbations preserve the finite true strict signs and positive margin. The determinant of \(v_i,P(t)\) is affine, so at most one determinant sign change and the same guard trimming apply. As in the main proof an endpoint of an alleged alternating private sequence may be replaced by its flanking guard if the other color's determinant sign is wrong there. The ordered replacement preserves the separation gap at least \(\ell\) on its parity (it further extends the endpoint), and the original determinant/sign argument continues to apply. A piece entirely at a zero of \(P\) is a single key tile.

For an alleged alternating five-private sequence (after any replacements) let \(t_1<\cdots<t_5\) be the chosen keys, all consecutive gaps at least \(\ell\). Write the affine vector \(P=R_i v_i+R_j v_j\) with two affine scalar functions, and set
\[
 M(t)=|R_i(t)|+|R_j(t)|,\quad V=-R_iS_i-R_jS_j,\qquad
 D(t)=A_2+dt^3-\sum_{l=i,j}R_l(a_l+b_lt+c_lt^2).
\]
The main proof's private signs and same-color/guard argument gives alternating signs of \(V(t_\nu)\), with \(|V(t_\nu)|\ge c h^2 M(t_\nu)\) and \(M(t_\nu)>0\). From (1),
\[
            |D(t_\nu)+G(t_\nu)-V(t_\nu)|
                      \le C_0 E h^3+C'\epsilon h^2M(t_\nu).    \tag{5}
\]
In contrast to the main residual-bin proof this retains the entire original first residual term.

### 3.1 Small affine slopes

Put \(U=|R_i'|+|R_j'|\) and fix sufficiently small \(\theta>0\) such that \(U<\theta\) implies \(|[t^3]D-d|\le c_0/4\), by the bounded score coefficients. With small \(\epsilon\), \((D+G)'''\) has the sign of \(d\) and fixed magnitude lower bound, so its appropriately signed third divided difference on any four increasing keys is at least \(c_0/2\).

Of the two consecutive four-node windows choose the one whose third-divided-difference weight signs, times \(\operatorname{sign}(d)\), oppose the alternating \(V\) signs. Absorb the \(C'\epsilon h^2 M\) part of (5) into each negative signed \(V\) contribution using small \(\epsilon\). The surviving positive signed third divided difference is at most
\[
                         4C_0 E h^3/\ell^3
                                  =4C_0/(K^3 E^2).
\]
Each third divided-difference weight has absolute value at most \(\ell^{-3}\), also for unequal gaps. Choose fixed \(K\) so the latter upper bound is less than \(c_0/2\) for every \(E\ge1\). Contradiction.

### 3.2 Large affine slopes

If \(U\ge\theta\), choose \(R_l\) with slope magnitude at least \(\theta/2\). Project its root to the closed key span, obtaining \(t_0\). The true bound \(|G'|\le\epsilon h^2\) gives
\[
                       |G(t_\nu)-G(t_0)|
                           \le (2\epsilon/\theta)h^2|R_l(t_\nu)|,
\]
since projecting the affine root can only reduce distances to the node keys. Replace \(G\) by this constant, absorbing the additional error into a small \(\epsilon h^2 M\) term in (5). The fourth divided difference of the resulting cubic \(D+G(t_0)\) is identically zero. Its signed weights alternate on the five keys; align them with the \(V\)-signs and write \(w_\nu>0\) for their absolute values, \(W=\sum w_\nu\). Absorption using the literal margin of \(V\) now gives
\[
                              \sum_\nu w_\nu M(t_\nu)
                                              \le C_5 E h W.  \tag{6}
\]
Take a node minimizing \(M\). At every other node, affinity and the triangle inequality imply \(2M(t_\nu)\ge U|t_\nu-t_*|\ge U\ell\). Each weight is at most \(W/2\) because the signed weights sum to zero. Therefore the other nodes have at least half the total weight, giving
\[
                   \sum w_\nu M(t_\nu)\ge U\ell W/4
                                            \ge\theta K E h W/4.
\]
Taking \(K>4C_5/\theta\) yields contradiction to (6). Here too the larger gap compensates for the original residual multiple without shrinking it by binning.

Thus the exact main five-private-mark obstruction holds on separated coarsened tiles for the original literal scores, with its same color and guard rules. Section 2 and (4), \(B=O(1+\ln E)\), prove (2). All constants are from the fixed chart, coefficient and correction bounds.

## 4. First-moment summation

Divide actual errors into dyadic layers \(2^{j-1}\le e_i<2^j\), upper \(E_j=2^j\), mass \(p_j=n_j/N\). Use the pointwise bound (2) at each layer's assigned threshold. For global threshold \(k=N/R\), choose proportions
\[
                     \sqrt{p_j(1+j)}/
                              \sum_\ell\sqrt{p_\ell(1+\ell)} .
\]
Skip empty layers (thresholds above their populations need no hits). Since \(\sum_j p_j2^j=O(1)\), weighted Cauchy--Schwarz gives
\[
             \left(\sum_j\sqrt{p_j(1+j)}\right)^2
                   \le \left(\sum_j p_j2^j\right)
                               \left(\sum_j(1+j)2^{-j}\right)
                   =O(1).
\]
The local inverse fractions under the allocation are at most a fixed multiple of \(R\), so their \(1+\alpha\) factors are at most \(O(1+\alpha(R))\). The summed cost is therefore \(O(R[1+\alpha(R)])\) and any global heavy original trace meets at least one local threshold. This is the bare first-moment guarantee.

The important gap scale is \(E h\), not the smaller \(E^{1/3}h\) suggested by the low-slope cubic bound alone; the large-slope fourth-divided-difference branch requires the linear multiple. The physical diameter net makes even that linear scale enlargement cost only \(1+\ln E\).

## 5. Independent exact divided-difference and physical trace controls

The replay uses exact rational unequally spaced five-node keys with gaps \(K E h\), \(K=256\), on error multiples \(E=2^{10},2^{20},2^{40}\). It verifies both four-node-window third-divided-difference constant-error upper bounds are tiny at these scales, and the exact fourth-division weight/affine-slope lower bound exceeds the required error scale (the theoretical lower ratio \(L U/(4 E h)\) equals 32 in these controls). These are direct arithmetic tests of the coarsened-gap inequality, not a replacement of the alternating-set contradiction.

Two additional actual rational \(S^3\) banks use bounded stereographic coordinates with nonzero \(d\), nonconstant affine \(P=(1,t)\), a nonzero \(G\) correction satisfying the derivative bounds, and variable **unbinned** original residuals of order \(E h^3\), for \(h=2^{-40},2^{-80}\), respectively \(E=2^{10},2^{20}\). Each has 27 true labels in nine separated coarse tiles of length \(256 E h\). The replay verifies the actual physical unit-sphere identity, exact model residual and transverse bounds. It constructs all sampled test scores as genuine affine physical sphere queries, checks their original margin and sign after dropping the small transverse-squared component, and compares their literal private label traces across distinct coarse tiles. Sampled test pairs have the common determinant sign throughout the interval (so endpoint substitution is unnecessary in this independent control).

There are 20,104 actual candidate physical test witnesses, 542,808 exact physical margin/sign comparisons, and 610,176 distinct slope-pair private alternation checks, with maximum sampled alternating private run length three rather than five. These sample pairs exercise the explicit large-affine-slope case; the low-slope inequality is independently checked by the exact divided-difference controls. The true tile physical diameter bounds in both banks are verified. These finite tests are controls of the algebra and physical score model, not claims to exhaust all separated tests. The main ordered proof and the coarsened-gap contradiction above give the theorem.