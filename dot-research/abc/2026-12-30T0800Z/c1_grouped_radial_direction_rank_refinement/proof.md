
# Reducing the radial exception branching from seven to three

The grouped radial-gap theorem used all three magnitude spans of \(H_i=h\cdot d_i\). Only the largest span can be genuinely three-dimensional. The labels in all smaller spans (including zeros) occupy one plane through the current radial origin. When there are only boundedly many labels on each directional line, every actual ball trace consequently has a stronger exact decomposition with at most **three** exceptional radial groups, not seven. This is particularly natural for directional general position and improves every hierarchical threshold bound by replacing \(q=7\) with \(q=3\).

## 1. A directional rank observation

Keep the notation and gap hypothesis of the grouped radial-gap theorem. Fix an arbitrary ball, with trace \(H_i>g_i\). Put \(M=\max_i|H_i|\). If \(M=0\) the test reduces to the sign of \(g_i\) and the existing two monotone domains handle it without any magnitude-span exception.

If \(M>0\), define
\[
               \mathcal L=\{i:|H_i|<M/T\},\qquad \mathcal U=X\setminus\mathcal L .
\]
In particular \(\mathcal L\) includes every zero of \(H_i\). The magnitudes on \(\mathcal U\) have one span of ratio at most \(T\); let \(m=\min_{i\in\mathcal U}|H_i|\).

The span of all directional rows \(d_i\) from \(\mathcal L\) has rank at most two. Otherwise a row \(d_j\) attaining the magnitude \(M\) lies in the span of a linearly independent sublist of the low rows; the defining expansion bound of \(T\) gives
\[
 |H_j| \le \sum_{\ell}|c_\ell|\,|H_\ell|
                      < T(M/T)=M,
\]
a contradiction. More generally this proves the maximizing row is outside that span even if its rank is smaller. Because the rows have first coordinate one, the planar directions \(a_i\) of the low labels lie in a single affine line (or a point). All their real spatial sites \(P_i=s_i d_i\) consequently lie in a linear plane through the radial origin, or a lower-dimensional subspace.

This statement is about the actual query normal but makes no assumption about the scales of the low labels. The special case of directional general position, with no three labels' direction points collinear, gives \(|\mathcal L|\le2\).

## 2. Classification with only one magnitude span

Use the same two monotone group domains for \(g_i\), and the possible single middle group, as in the grouped-gap theorem. Mark a group exceptional if its closed magnitude range meets the **single** span \([m,M]\) of the upper labels. The strict group gap means this can occur for at most one group on each domain. Including the middle group gives at most three exceptional radial groups.

All nonexceptional group ranges lie in the two components below \(m\) or above \(M\), and visit these components monotonically on each group domain. As before an exceptional range cannot split a run within the same complement component. Therefore there are at most two group runs per domain. Replacing \(g_i\) by one signed constant from the run's component preserves exact test signs at every **upper** label in the run. This gives at most four planar halfplane windows, correct on all upper labels. Treat all exceptional-group hits literally and do not project them.

Now assume that every affine line in the planar direction space contains at most \(L\) labels, counting ray multiplicities among labels. Then \(|\mathcal L|\le L\). Delete the low labels outside exceptional groups from the four candidate windows by splitting a window's index interval whenever it passes such a label. This creates at most \(L\) additional windows in total, with all remaining signs correct. Reinsert each genuinely hit low label outside exceptional groups as an actual singleton window. There are at most \(L\) of these; a singleton is one planar halfplane restricted to that single index, with a halfplane chosen to contain the label. We now have an exact disjoint decomposition of the original literal trace into
\[
 \boxed{\text{at most }4+2L\text{ planar halfplane windows and
                 at most three exceptional-group literal ball subtraces.}} \tag{3}
\]
Low labels in exceptional groups are retained only by their original child trace, and hence are not counted twice. This does not discard any labels, even at a very low threshold.

If \(M=0\), all \(H_i=0\) and outside the possible middle group the sign of \(g_i\) is fixed on each domain. The trace there is the union of whole intervals of groups, at most two windows, and the one middle trace. Thus (3) also includes this case.

For directional general position \(L=2\), the window cap remains \(p=8\) while the exceptional child cap falls to \(q=3\). Direction general position is a genuine additional condition. An infinitesimal arbitrary perturbation could make newly independent direction rows severely ill-conditioned, increasing \(T\) past the stock's given radial gap. We therefore do not apply (3) to nongeneric direction stocks by perturbation.

## 3. Consequences for single level and hierarchy

With fixed \(L\), choose one window net at threshold \(k/(2(4+2L))\), and one ordinary free-ball net on each group of size at least \(k/6\), at threshold \(k/6\). If a ball has \(k\) hits, either the windows have at least \(k/2\) or one exceptional group has at least \(k/6\). The previous argument gives
\[
    \tau_k(P)\le O_L(R[1+\ln\ln(4R)])
                           +O\left(\frac1k\sum_{M_j\ge k/6}
                                           M_j\ln(2+M_j/k)\right).
\]
The integrated single-level estimate follows as before.

More significantly, at every node of a local-frame radial hierarchy satisfying the same bounded-direction-line condition, substitute \(q=3\), \(p=4+2L\) in the exact active-subtree and shared-window analyses. These analyses use only the number of terminal window pieces and exceptional children, so they apply unchanged. With maximum depth \(H\) and terminal size \(M_*\), the generic depth bound becomes
\[
 \tau_k(P)\le C_L 3^H R
   [1+\ln\ln(4C_L3^H R)+\ln(2+C_L3^H M_*/k)].
\]
For \(M_*\le N^a(\ln N)^C\) on a fixed polynomial window \([N^a,N^b]\), all-threshold normalized cost tends to zero whenever
\(H\le(1-\varepsilon)\ln\ln N/\ln3\). The independent and shared tree budget functionals can also use the strictly smaller active child capacity \(q=3\). This improves the earlier depth cut with denominator \(\ln7\). The theorem remains an obstruction for this class of radial constructions, not a theorem for arbitrary free three-dimensional stocks.

## 4. Exact actual-ball direction control

The companion exact replay uses 48 actual radial points in twelve bands, with direction rows \(d_i=(1,i,i^2)\), \(1\le i\le48\). Every triple determinant is checked nonzero. The integer direction expansion bound is \(T=220150628354\), a conservative Cramer estimate, and \(D_{\max}=5310721\). The group gap is \(2^{80}\), with arbitrary internal scales, verifying the actual gap hypothesis.

It generates physical balls whose directional score polynomial has two distinct roots at supplied label keys. Alternating exact zero and tiny positive perturbations exercise the strict magnitude threshold in the definition of \(\mathcal L\). The replay independently computes each physical signed squared power and every reconstructed hit after splitting at low labels and adding actual singleton windows. Of 462 physical balls, 432 have exactly two low labels. Total exact signed powers and reconstructed sign checks are 22,176. There are 17,296 nonzero direction triple determinants, 1,615 split window fragments, 304 actual low singleton windows, and 359 exceptional groups. In three additional exact tests, all three exceptional groups occur: the ball coefficients are chosen to equalize the literal \(g\) value at two separated bands, with a middle-band crossing. Closed magnitude coincidences are handled as exceptions.

The replay verifies the exact cover and the branching cap; its smaller observed window maximum does not replace the proved worst bound.
