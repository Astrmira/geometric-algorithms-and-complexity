# A5 a genuine double-equality slope bank resolved at third order

## Statement

For the strict two-neither-four-group shared-site comparison table, prescribe \(r_i=1+\epsilon x_i\) at the slopes
\[
 A=(0,3,5,6),\qquad B=(2,4,7,8),
\]
with \(\epsilon>0\). Both the first-order and second-order margins in the companion slope-classification theorems are exactly zero. Nevertheless for every sufficiently small positive \(\epsilon\) the exact minimum dimension is **six**. The six-dimensional upper construction from the interleaved-radii note applies whenever \(1<R<8/7\). This proof shows why the remaining equality case is a real geometric obstruction, rather than a missing numerical tolerance setting.

All assertions are asymptotic (no explicit final cutoff is claimed). We use labels \(0,1,2,3\) in \(A\) and \(4,5,6,7\) in \(B\).

## Unique surviving first-order partition and second-order allocation

The first-order pairing computation gives only four zero-gap pair partitions, all shown below. All other partitions have strictly negative first-order gap. Their second-order optimal margins, using the classification in the companion second-order note, are:
\[
\begin{array}{c|c|c}
A\text{ pairs}&B\text{ pairs}&\text{second-order margin}\\\hline
02|13&46|57&0\\
02|13&47|56&-3/4\\
03|12&46|57&-2\\
03|12&47|56&-9/4.
\end{array}
\]
Thus any hypothetical sequence of rank-five realizations must have the limiting pair partition
\[
 P_1=02,\quad P_2=13,\quad P_3=46,\quad P_4=57.
\]
The binding cross matching is \(13,24\) in pair-index notation (not label-index notation). The other matching is nonbinding.

In the eight-entry nonbinding box/sum problem of the companion note, the exact minimization data are
\[
\begin{array}{c|r|r|r}
\text{label pair}&\text{lower bound}&\text{objective coefficient}&
  \text{optimal derivative}\\\hline
05&-2&1/4&-2\\
07&-4&0&-4\\
25&-1/2&0&-1/2\\
27&-3/2&-1/4&-3/2\\
14&-1/2&1/4&-1/2\\
16&-2&-3/4&-1\\
34&-2&3/4&-2\\
36&-1/2&-1/4&-1/2 .
\end{array}
\]
The upper bounds are the negatives of the lower bounds. Only one entry (16) is increased from its lower bound; its coefficient is strictly smallest and its optimal value is strictly interior. Consequently this box optimum is unique. Denote the resulting full first-order Gram tangent by \(E_*\), including the four within-pair entries fixed by additive mean sums and the zero diagonal. The exact minimum identity coefficient is \(B^{(1)}(E_*)=-1=T^{(1)}\), explaining the double equality.

The companion exact arithmetic replay reconstructs these values from the original eight slopes and the pair partitions, not from precomputed numerical Gram entries.

## Quantitative necessity at the next order

Suppose contrary to the theorem that a sequence \(\epsilon\downarrow0\) admits rank-five realizations. Along a subsequence the neutral limit has the above unique pair partition, as follows from the preceding first- and second-order negative alternatives. Let \(G_\epsilon\) be its actual direction Gram and \(G_0\) the neutral rank-five Gram. Write the normalized first-order differences
\[
 E_\epsilon=(G_\epsilon-G_0)/\epsilon.
\]
They are uniformly bounded, as proved in the second-order note using the pair mean estimates. Let \(w_l,v_l\) be its pair means and contrasts; the four means have differences \(O(\epsilon)\), and the contrast Gram tends to \(I/2\).

For the two inside interpair blocks and the two binding cross blocks, compare the actual dots with their lower-threshold values. Every inside slack (threshold minus actual) and every binding cross slack (actual minus threshold) is positive. Their sum, divided by four, equals
\[
 \text{threshold inside-minus-binding sum}
 -(w_1-w_4)\cdot(w_2-w_3).
\]
The first term is \(O(\epsilon^2)\) by first-order equality, the second is \(O(\epsilon^2)\) by the mean estimates. Thus every one of the sixteen individual slacks is \(O(\epsilon^2)\). In particular each binding or inside interpair entry of \(E_\epsilon\) differs from its prescribed first-order saturation by \(O(\epsilon)\). The same order of the four-mean identity for the nonbinding matching implies that the sum of the eight nonbinding entries of \(E_\epsilon\) differs by \(O(\epsilon)\) from its exact box/sum constraint, and the actual middle thresholds imply every such entry obeys its box up to \(O(\epsilon)\).

The binding identity divided by \(\epsilon^2\) is
\[
 \frac{(w_1-w_4)\cdot(w_2-w_3)}{\epsilon^2}=B^{(1)}(E_\epsilon)+O(\epsilon),
\]
where the displayed bilinear-coordinate formula from the second-order theorem is used as a polynomial expression on \(E_\epsilon\). To see the uniform remainder, the four contrast Gram matrices have inverse \(2I+O(\epsilon)\). The cross coordinates of \((w_l-w_m)/\epsilon\) against the contrasts are exactly \((z_l-z_m)^TE_\epsilon t_j\), which are uniformly bounded. The remaining scalar normal components satisfy
\[
 w_l\cdot w_m=\tfrac12+\epsilon(\alpha_l+\alpha_m)+O(\epsilon^2),
 \qquad \alpha_l=(a_l-1/\sqrt2)/(\sqrt2\epsilon)=O(1)
\]
by the earlier projection bound. Hence the pole differences divided by \(\epsilon\) equal \(\sqrt2(e_{12}-e_{24})+O(\epsilon)\) and \(\sqrt2(e_{12}-e_{13})+O(\epsilon)\). This gives precisely the displayed expression, with bounded errors. The threshold sum has second-order coefficient \(T^{(1)}=-1\) and a bounded third-order remainder, so \(B^{(1)}(E_\epsilon)\le-1+O(\epsilon)\).

Restore the sixteen saturated entries of \(E_\epsilon\) to their exact first-order values. Clamp the eight nonbinding entries to their boxes and adjust their sum to its exact prescribed total. Each step changes entries by \(O(\epsilon)\): after clamping, the total error is \(O(\epsilon)\); there is sufficient remaining upward/downward capacity because the desired total is strictly between the sums of the eight lower/upper bounds (the matching is nonbinding). This gives an exact feasible box allocation with \(B^{(1)}\le -1+O(\epsilon)\); changing bounded entries by \(O(\epsilon)\) changes this polynomial by \(O(\epsilon)\). On the feasible polytope the objective is affine as proved earlier.

The unique optimum in the table has strict cost separation: subtract the coefficient of entry 16 from each of the other seven coefficients, obtaining strictly positive gaps. Because their allocations are at lower bounds in the optimum, the excess objective is exactly the sum of these positive gaps times the corresponding excess allocations above lower bounds; the interior entry's deviation is determined by the fixed total. Hence \(O(\epsilon)\) excess objective forces every one of these eight entries to differ from its optimum by \(O(\epsilon)\). The actual normalized entries do also, by the restoration bound. For the remaining within-pair entries, the actual mean derivatives differ by \(O(\epsilon)\) from additive values \(\alpha_l+\alpha_m\); the six interpair mean derivatives already agree with the optimum up to \(O(\epsilon)\). The additive map on four variables, restricted to six interpair values, is injective: for example solve from three pair sums of \(1,2,3\) and a sum involving \(4\). Thus the four \(\alpha_l\) agree with their optimal values to \(O(\epsilon)\). The mean diagonal derivative equals \(2\alpha_l+O(\epsilon)\), and is half of the within-pair entry of \(E_\epsilon\), so these remaining entries agree with \(E_*\) to \(O(\epsilon)\) as well.

We have proved the stronger rate
\[
 E_\epsilon=E_*+O(\epsilon).
\]
Therefore \(F_\epsilon=(G_\epsilon-G_0-\epsilon E_*)/\epsilon^2\) is bounded, and has a convergent subsequence to \(F\). Further, the binding four-mean identity is \(\epsilon^2 B^{(1)}(E_*)+O(\epsilon^3)=\epsilon^2 T^{(1)}+O(\epsilon^3)\). The sum of the sixteen positive slacks is consequently \(O(\epsilon^3)\), so their limiting second-order derivatives are forced to equal the individual second-order threshold values. The other seven nonbinding entries which saturated their lower middle threshold at first order must have second-order derivative at least that threshold; write it as threshold plus \(\delta_j\ge0\). The remaining nonbinding entry (16) was strictly interior at first order, so its second-order derivative is unrestricted by its own comparison.

## The possible second-order tangents and third-order identity

Let \(X\) be the neutral direction matrix with columns \((e_0\pm e_l)/\sqrt2\) in each pair, and let \(Y\) satisfy \(X^TY+Y^TX=E_*\). This tangent exists by the previous proof. Let \(K=\ker X\).

For any subsequential limiting second-order matrix \(F\) above, the rank-five condition forces
\[
 (F-Y^TY)|_{K\times K}=0.
\]
Indeed in the orthogonal label-space decomposition \(K^\perp\oplus K\), the top-left neutral block \(A_0\) is positive definite, the neutral off-diagonal and bottom blocks are zero, and the bottom block of \(E_*\) is zero. The exact rank-five Gram Schur complement vanishes. Divide its bottom block identity by \(\epsilon^2\) and let \(\epsilon\to0\): the bottom block of \(F\) equals \(E_{*,12}^TA_0^{-1}E_{*,12}=Y_K^TY_K\), where the last equality follows from \(X^TY+Y^TX=E_*\) on the cross block.

Thus the second-order mean matrix minus the first-order mean-dot matrix \(V=(Yz_l\cdot Yz_m)\) is additive, of the form \(\beta_l+\beta_m\). The two inside and two binding mean sums are fixed at second-order threshold values minus \(V\), and their totals agree by the second-order equality. The total of the eight nonbinding entries is therefore fixed by the same additive identity. Once the seven entries specified by \(\delta_j\ge0\) are chosen, the one remaining nonbinding entry is uniquely determined. The additive \(\beta\) variables are uniquely determined by the six interpair mean values; the four within-pair entries of \(F\) are then fixed by the mean diagonals (and full Gram diagonal zero). Thus every possible limiting \(F\) is exactly in this seven-parameter family.

For completeness the exact construction used to evaluate it is:
* choose the seven nonbinding lower-saturated second-order values as \(|x_i-x_j|\max(x_i,x_j)/2+\delta_j\);
* fix all sixteen inside and binding second-order values to \(|x_i-x_j|\max(x_i,x_j)/2\);
* choose remaining nonbinding value so \((z_1^TFz_4-V_{14})+(z_2^TFz_3-V_{23})=(z_1^TFz_2-V_{12})+(z_3^TFz_4-V_{34})\);
* choose additive \(\beta\) from the interpair means, set the within-pair entries from its diagonal means, and set the full diagonal to zero.

The tangent solvability then gives a matrix \(Z\) with \(X^TZ+Z^TX=F-Y^TY\). Choose it by a fixed linear tangent solve on any independent five neutral columns. Both \(F\) and \(Z\) are affine in the seven \(\delta\)'s.

We justify evaluating the actual third-order identity without postulating a third-order Gram limit. On a neighborhood of \(G_0\), fix a neutral independent five-label principal block, and take its Cholesky factor \(A=LL^T\) with positive diagonal. The direction reconstruction
\[
 {\cal R}(G)=L^{-1}G_{I,:}
\]
is analytic there and satisfies \({\cal R}(G)^T{\cal R}(G)=G\) whenever \(G\) is PSD of rank five. Apply this to the actual \(G_\epsilon=G_0+\epsilon E_*+\epsilon^2 F+o(\epsilon^2)\) and to \(\widetilde G_\epsilon=(X+\epsilon Y+\epsilon^2 Z)^T(X+\epsilon Y+\epsilon^2 Z)\), which has rank five for sufficiently small \(\epsilon\). Their difference is \(o(\epsilon^2)\); the reconstructed direction matrices also differ by \(o(\epsilon^2)\). In either reconstruction the two mean differences in the binding identity are \(O(\epsilon)\). Hence their dot-product difference is \(o(\epsilon^3)\). The binding identity of the polynomial direction matrix \(X+\epsilon Y+\epsilon^2 Z\) therefore gives the actual coefficient through order three:
\[
 B_3=(Y(z_1-z_4))\cdot(Z(z_2-z_3))
      +(Z(z_1-z_4))\cdot(Y(z_2-z_3)).
\]
This permits a rigorous third-order necessary inequality even though the hypothetical actual vector sequence need not be differentiable or admit a bounded third normalized Gram difference.

## Exact third-order contradiction

Order the seven \(\delta\)'s by their label pairs
\[
 (05,07,25,27,14,34,36).
\]
Solving the two exact tangent systems using the neutral columns \((e_0\pm e_l)/\sqrt2\) gives
\[
 B_3(\delta)=\frac{159}{8}+\delta_1+\frac34\delta_2
          +\frac34\delta_3+\frac12\delta_4+\delta_5
          +\frac32\delta_6+\frac12\delta_7.
\]
The replay establishes this affine expression by reconstructing \(E_*,Y,F,Z\) for \(\delta=0\) and each unit-coordinate choice, checking every entry of the corresponding two exact tangent identities. Since \(F,Z\) are affine in \(\delta\), eight evaluations determine the expression for every possible parameter vector.

On the other hand, the third-order coefficient of an individual lower physical threshold is
\[
 -|x_i-x_j|\max(x_i,x_j)^2/2.
\]
Averaging over the four binding/inside blocks and taking inside sum minus binding sum yields the threshold-identity coefficient exactly \(13\). The strict inside/binding signs require the actual identity's third-order coefficient to be at most this value (the lower orders are equal). But \(B_3(\delta)\ge159/8>13\) for every \(\delta_j\ge0\). This contradiction eliminates any hypothetical rank-five sequence. The minimum is six for all sufficiently small positive \(\epsilon\), as claimed.

The exact proof resolves this specific double-equality instance; it does not claim a general third-order classification for every equality locus.

## Replay controls

The standalone replay reconstructs the four equality pairings and margins, the unique optimal first-order allocation with strict cost gaps, and ten third-order probes (the eight basis evaluations plus two nontrivial combined parameter vectors). It checks 1,280 exact first/second tangent identities, and ten independent rank-six PSD direction Gram realizations at ε from 10^-3 to 10^-60, with all 560 literal ordered signs. The companion JSON records all exact allocation values, affine-coefficient probes and radius scales. These controls establish the exact constants; the asymptotic sequence-exclusion proof establishes the lower dimension.

