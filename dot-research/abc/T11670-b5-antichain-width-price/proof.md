# Maximum-antichain refinement of the sparse-demand price theorem

This is a separate strict improvement of the earlier fully proved t≤(7/2)m−n'/4 theorem for ordinary feasible fixed-circle B5. It keeps the same actual SCC gap-accounting theorem for extra physical pairs; only the base charge estimate is changed.

Let \(\mathcal P\) be the SCCs of a directed old-demand corridor in a saturated optimum. Write \(p_C=|A_C|,q_C=|B_C|\), and \(w\) for the width of the nonempty finite corridor poset. As previously proved: both label families are separately injective intervals containing fixed old roots; at most p labels have p_C=p, at most q labels have q_C=q; an antichain of k has EACH member's p_C,q_C≥k. Comparable states have p and q strictly monotone in opposite directions.

## 1. The maximum-antichain forcing inequality

Choose a maximum antichain M of w elements. If q_C<w, C cannot be above any member of M, since q strictly increases along reach and each M member has q≥w. Let k be the number of M elements comparable with C. They are all strictly above C (the orientation here is C reaches the element above, so p_C≥p_D, q_C≤q_D). The remaining w−k elements together with C are an antichain of size w−k+1. The local antichain cardinality lemma therefore gives q_C≥w−k+1, i.e. k≥w−q_C+1.

All k comparable M elements have A intervals contained in A_C. They are pairwise incomparable intervals, each of length ≥w. Ordering them by increasing left endpoint gives strictly increasing right endpoints. Their common fixed target ensures they overlap. The span of their union is at least the length of the first interval plus k−1, because the final right endpoint is at least k−1 positions after the first right endpoint. Consequently p_C≥w+k−1≥2w−q_C. By duality, p_C<w implies q_C≥2w−p_C. In particular the two low-size cases are disjoint. This proof concerns the actual interval cardinalities and does not require any rank convention at an old endpoint.

## 2. A sharper uniform corridor weight

The total weight of all states with q<w is at most \(\sum_{q=1}^{w-1}1/(2w-q)\): at a fixed q there are at most q elements, and each has denominator p_Cq_C≥q(2w−q). The corresponding low-p set has the same bound. Thus their combined weight is at most
\[
 2\sum_{r=w+1}^{2w-1}\frac1r .
\]
The middle set has p,q≥w and width≤w. Decompose it into at most w chains by Dilworth. In a chain of L elements sorted by directed reach, strict integer monotonicity implies its i-th element (i=0,...,L−1) has p≥w+L−1−i and q≥w+i. Hence its weight is bounded by
\[
 \sum_{i=0}^{L-1}\frac1{(w+i)(w+L-1-i)}
 =\frac{2(H_{w+L-1}-H_{w-1})}{2w+L-1}.
\]
For each positive integer r, convexity of 1/x gives \(1/r\le\int_{r-1/2}^{r+1/2}dx/x\). Let \(y=(w+L-1/2)/(w-1/2)\). Multiplying the last chain inequality by w and applying this integral estimate bounds it by
\[
 \frac{w}{w-1/2}\frac{2\ln y}{1+y}.
\]
The maximum over y≥1 of \(2\ln y/(1+y)\) is \(c=2W(e^{-1})\), with W the positive real Lambert W (the inverse of z↦ze^z). Indeed its derivative vanishes exactly at \(\ln y=1+1/y\), has positive sign before and negative after, and the optimal value is 2/y. Setting z=1/y gives ze^z=e^{-1}. We can also bound c<3/5 without numerical computation: \(0.3(y+1)-\ln y\) is minimized on y≥1 at y=10/3, with value 1.3−ln(10/3)>0 since \(e^{1.3}\ge1+1.3+1.3^2/2+1.3^3/6>10/3\).

Since there are at most w chains, their combined weight is at most \(c\,w/(w-1/2)=c+c/(2w-1)\). The low-size sum is at most
\[
 2\ln\frac{2w-1/2}{w+1/2}
 =2\ln2-2\ln\frac{2w+1}{2w-1/2},
\]
including w=1 when both sides of the original low-size estimate vanish. With t=1.5/(2w−0.5), \(\ln(1+t)\ge t/(1+t)\). Thus the last subtracted logarithm with its factor 2 is at least \(3/(2w+1)\), which is ≥\(1/(2w-1)>c/(2w-1)\) for every w≥1. It more than compensates the factor w/(w−1/2). Adding the low and middle contributions yields the sharpest currently proved uniform bound in this line:
\[
 \boxed{F_{ba}=\sum_{C\in\mathcal P}\frac1{|A_C||B_C|}\le 2\ln2+2W(e^{-1})<2.}
\]
The final strict inequality follows from c<0.6 and \(\ln2<0.7\); the latter from \(e^{0.7}>1+0.7+0.7^2/2+0.7^3/6>2\). The constant is approximately 1.9432; no optimal constant claim is made.

## 3. Improved all-graph price

Sum over the two orientations of all m required old edges; each oriented SCC contributes exactly one unit to the sum of F weights. Divide by two for mate orbits. The previous theorem's physical extra-pair argument gives at most m/2−n'/4 additional paid pairs, unchanged. Consequently
\[
 \boxed{\ t(H)\le(1/2+2\ln2+2W(e^{-1}))m-n'/4<(5/2)m-n'/4\ }
\]
for m>0, with empty graph price 0. This upper bound applies to actual matched pair price for all feasible fixed circular orders, not to an ordinary reachability minor or rectifier edge count.

The saturated minimum square-grid corridor example from the preceding packet gives base weights approaching 2 ln 2. So the gap for the supremum of the uniform base bound is now [2 ln 2,2 ln 2+2W(e^{-1})]. It remains natural to conjecture that the lower endpoint is sharp, but that conjecture is not required by this proof.

## 4. Native controls and an independently stated deeper conjecture

The extended standalone JS replay independently obtains a maximum corridor antichain by longest strictly increasing left/right interval endpoints, checks the two low-size forcing inequalities using actual M members, then partitions the middle into containment chains by greedy monotone interval ordering (the output is verified to use at most w chains). It checks every integer rank margin and both the actual rational weight and the finite discrete bound exactly as rational numbers, confirming the latter is <2. The previous actual gap and price checks remain intact.

Default native summary: 1,057 actual stocks and 27,846 exact corridor width refinements; largest width 12, 9,182 low-size forcing checks, 77,806 middle-state checks, 31,674 chains, maximum encountered exact-discrete bound ~1.7304353, all passed. As before the arbitrary normalized 500 controls are not asserted globally minimum, but satisfy the checked conditions. Proof is all-size and does not rely on experiments.

The same replay logs an additional discovery-only statistic not used to prove either bound: for each of the 6,772 actual nonisolated rooted cores, both \(\sum_{C:b\in B_C}1/|B_C|\le d(b)\) and the stronger \(\sum_{C:b\in B_C}h_C/|B_C|\le d(b)\) happened to hold; maximum ratio exactly 1, zero violations. This motivates the following natural but **unproved** statement, substantially stronger than the present uniform-corridor bound: in every saturated minimum B5 witness, the total actual paid charge assigned uniformly to its old origins is at most the origin's old demand degree. If true, globally t(H)≤m, sharp on noncrossing matchings. It combines planar root-sector structure with rank-weighted interval families; it is not merely a per-edge charge≤1 claim (the real grid disproves that claim). A valid counterexample needs to violate this marginal bound in an actual saturated minimum witness. There is no proof of the marginal statement here, nor a proof that its global sharp consequence t≤m follows from the current width estimate.
