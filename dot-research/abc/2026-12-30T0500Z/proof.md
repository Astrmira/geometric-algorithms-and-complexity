# A5 prescribed radii versus free radii: a strict dimension split for two adverse four-point groups

## Statement

Take eight non-source physical sites, divided into two neither-groups \(A,B\) of four labels each. Every pair within a group is neither; every cross-group pair is middle (only the smaller-radius candidate improves the larger-radius target). All comparisons are strict. For freely chosen distinct radii in sufficiently narrow windows the minimum achievable dimension is five, by the companion multi-neither-clique free-radius theorem with \(q=0,k=2,m_1=m_2=4\).

Now prescribe the following interleaved radii, for \(i=0,1,2,3\):
\[
 r_{A_i}=1+i\epsilon,\qquad r_{B_i}=1+i\epsilon+\epsilon^2,\qquad 0<\epsilon<1.
\]
For all sufficiently small positive \(\epsilon\), the exact minimum dimension of this prescribed strict table is **six**, even though its radius spread tends to one. This establishes a real difference between an arbitrary prescribed narrow radius window and a radius window in which the radii/order can freely be chosen. The lower assertion is asymptotic (no explicit finite cutoff is claimed). The six-dimensional upper construction works for every distinct set of radii with ratio \(1<R<8/7\), not just the interleaved family.

## Six-dimensional upper construction

Put \(e=(R-1)/2\) and \(t=1/2-e=1-R/2\). Give the four unit directions of group \(A\) Gram matrix \(H=(1-t)I+tJ\), positive definite in dimension four. Since \(R>1\),
\[
 t=1-R/2<1/(2R)
\]
by \((R-1)^2>0\); thus every \(A\)-pair is strictly neither. Want cross dots exactly \(1/2\). They are realized by a common projection \(w\) with squared norm
\[
 \tau=\tfrac14\mathbf1^TH^{-1}\mathbf1=\frac1{1+3t}=\frac1{4-3R/2}.
\]
In a new orthogonal two-dimensional plane take the four signed coordinate vectors \(v_1,v_2,v_3,v_4\). Give group \(B\) the directions \(w+\sqrt{1-\tau}\,v_i\). They are unit directions, with cross dots \(1/2\) and within-\(B\) dots at most \(\tau\). For \(R<8/7\), \(\tau<1/(2R)\) by direct rearrangement. Therefore every \(B\)-pair is strictly neither; all cross dots \(1/2\) realize the required strict middle orientation at distinct radii. This gives dimension at most six. Physical vectors are distinct since their radii are distinct.

## Five-dimensional limit is rigid

Suppose a sequence \(\epsilon\downarrow0\) admits realizations in dimension at most five. Embed all directions in \(\mathbb R^5\), take convergent subsequences for these eight unit vectors, and write \(G\) for the limiting Gram.

As in the companion multi-clique proof,
\[
 G=J/2+\operatorname{diag}(S_A,S_B),
\]
where each four-by-four \(S\) block has diagonal \(1/2\) and off-diagonal \(\le0\). The rank of \(G\) is at most five. If one block is non-PSD, the other is positive definite: a nonnegative singular kernel vector in the other block could be used to cancel the sum of a negative vector, contradicting positivity of \(G\). (Two negative blocks are similarly impossible.) Projecting onto the four-dimensional span of the positive definite outside Gram, the other four vectors would have nonzero normalized residuals in at most one dimension, each pair dot at most \(1/(4+2)=1/6\) by the same Schur-Cauchy calculation. This is impossible, because among four unit vectors in dimension one at least two agree.

Hence both \(S\) blocks are PSD. Each has rank at least two by the PSD nonpositive-off-diagonal block lemma. A singular block has a nonzero-sum kernel vector, and \(J/2\) restores one rank; if neither block is singular then the rank is already eight. Thus rank at most five forces both blocks to have rank exactly two and \(G\) rank five. The block lemma proof gives more: each \(S\) has two singular connected components of size two, since the nullity is two, each nontrivial singular component uses at least two labels, and each has nullity at most one. Diagonal \(1/2\) and a negative off-diagonal force each component to be
\[
 \begin{pmatrix}1/2&-1/2\\-1/2&1/2\end{pmatrix}.
\]
Consequently each group has a limiting partition of its four labels into two pairs. In the limiting physical Gram, dot within each such pair is zero, dot between two different pairs of the same group is \(1/2\), and dot across the two groups is \(1/2\). Along the subsequence fix these pair labels.

For each of the four index pairs \(P_l\), let its actual two unit directions be \(w_l+v_l,w_l-v_l\), where \(w_l\) is the pair mean and \(v_l\) the half-difference. Number the two \(A\)-pairs \(1,2\) and the two \(B\)-pairs \(3,4\). At the limit the \(v_l\) are pairwise orthogonal, all with squared norm \(1/2\); all the \(w_l\) coincide with a pole of squared norm \(1/2\) orthogonal to the four \(v_l\). These assertions follow by taking sums and differences of the limiting entries. In every actual configuration \(w_l\cdot v_l=0\) because the two directions have unit norm.

## Quantitative control without assuming a differentiable sequence

We need show every two means differ by \(O(\epsilon)\), not merely \(o(1)\). Put
\[
 s_A=1/2-w_1\cdot w_2,\quad s_B=1/2-w_3\cdot w_4,\quad s=s_A+s_B.
\]
All four within-group comparisons between the two distinct pairs are neither, hence their direction dots are strictly below \(1/2\). Averaging shows \(s_A,s_B>0\), and the limiting Gram shows \(s\to0\).

For the two pairs \(l,m\) of a fixed group \(g\), expand the four inequalities as
\[
 \sigma(v_l\cdot w_m)+\rho(w_l\cdot v_m)+\sigma\rho(v_l\cdot v_m)<s_g,
 \qquad \sigma,\rho\in\{-1,1\}.
\]
Average over either sign, or over the two choices with fixed product, to deduce that each of the three absolute mixed coefficients is at most \(s_g\).

Every cross-group actual direction dot differs from \(1/2\) by \(O(\epsilon)\), uniformly over the eight fixed radii. Taking means/differences gives \(w_l\cdot w_m=1/2+O(\epsilon)\), \(w_l\cdot v_m=O(\epsilon)\), and \(v_l\cdot v_m=O(\epsilon)\) across groups.

For small enough \(\epsilon\), the four contrast vectors are independent, with Gram inverse norm bounded uniformly along the sequence because their limiting Gram is \(I/2\). Decompose \(w_l=y_l+a_l n\), where \(y_l\) is its orthogonal projection into the contrast span and \(n\) is its unit normal, chosen with positive pole orientation. Then \(a_l\to1/\sqrt2\) for all \(l\). By the Gram inverse formula for the projection and the previous coefficient bounds,
\[
 \|y_l\|=O(s_g+\epsilon)\quad\text{for } l\text{ in group }g.
\]
For a cross-group pair of means this yields
\[
 a_l a_m=w_l\cdot w_m-y_l\cdot y_m=1/2+O(\epsilon+s^2).
\]
Within groups,
\[
 a_1a_2=1/2-s_A+O(s^2+\epsilon^2),\qquad
 a_3a_4=1/2-s_B+O(s^2+\epsilon^2).
\]
Multiplying and using \((a_1a_2)(a_3a_4)=(a_1a_3)(a_2a_4)\) gives \(s/2=O(\epsilon+s^2)\). Since \(s\to0\), absorb the quadratic term for all sufficiently small \(\epsilon\) along this sequence, and conclude \(s=O(\epsilon)\).

Thus every \(y_l=O(\epsilon)\), and every cross scalar product \(a_l a_m=1/2+O(\epsilon)\). Comparing two products with a common scalar bounded away from zero gives \(a_1-a_2=O(\epsilon)\), \(a_3-a_4=O(\epsilon)\). The within-group products are also \(1/2+O(\epsilon)\); hence every \(a_l=1/\sqrt2+O(\epsilon)\). Consequently
\[
 \|w_l-w_m\|=O(\epsilon)\quad\text{for every pair }l,m.
\]
The exact four-vector identity now forces
\[
 w_1\cdot w_2+w_3\cdot w_4-w_1\cdot w_3-w_2\cdot w_4
 =(w_1-w_4)\cdot(w_2-w_3)=O(\epsilon^2),
\]
and the analogous equality for the other cross matching. This is a consequence of rank five and strict comparisons, without any smoothness or prescribed convergence rate assumption.

## Interleaving forces a first-order contradiction

For the prescribed radii,
\[
 \frac{\min(r_{g_i},r_{h_j})}{2\max(r_{g_i},r_{h_j})}
     =\frac12-\frac{|i-j|}{2}\epsilon+O(\epsilon^2)
\]
uniformly for all distinct physical labels. This remains true for equal indices across groups, where the first-order term is zero.

For two index-pairs \(P,Q\subset\{0,1,2,3\}\), each of size two, set \(I(P,Q)=\frac14\sum_{i\in P,j\in Q}|i-j|\). If the limiting pair partitions are \(P_1,P_2\) for \(A\), \(Q_1,Q_2\) for \(B\), the within-group comparisons imply
\[
 w_1\cdot w_2+w_3\cdot w_4
 <1-\tfrac{\epsilon}{2}[I(P_1,P_2)+I(Q_1,Q_2)]+O(\epsilon^2).
\]
Because cross-group dots are strictly above the lower middle threshold, either cross matching of means gives
\[
 w_1\cdot w_3+w_2\cdot w_4
 >1-\tfrac{\epsilon}{2}[I(P_1,Q_1)+I(P_2,Q_2)]+O(\epsilon^2)
\]
with the analogous other matching available.

Up to swapping pairs there are only three partitions, namely \(01|23\), \(02|13\), \(03|12\). Direct integer summation gives their within values \(2,3/2,3/2\). For each two partitions, take the cheaper of the two cross matchings; the gap between the summed within values and that cheaper cross value is the following symmetric matrix:
\[
 \begin{pmatrix}
 3&3/2&1\\
 3/2&1&1/2\\
 1&1/2&1
 \end{pmatrix}.
\]
It is at least \(1/2\) in every case. Hence for that cross matching the difference of inside and cross sums is at most \(-\epsilon/4+O(\epsilon^2)\), incompatible with the rank-five identity's \(O(\epsilon^2)\). This contradiction applies to any alleged sequence \(\epsilon\to0\) of dimension at most five. Therefore sufficiently small \(\epsilon>0\) force dimension at least six, completing the theorem.

## Significance and open boundary

For small adverse groups of size two or three, a separate uniform formula works for every narrowly spread prescribed radius vector. The four-point example shows that no indiscriminate extension from this case, or from the freely chosen radius-band formula, can work. The obstruction uses the rigidity of the rank-five neutral limit, the first-order constraints of the physical radius ratios, and an exhaustive three-partition arithmetic inequality. It does not require a general graph-sphericity assertion or any complexity conclusion.

## Exact arithmetic replay

The standalone Node replay enumerates all nine pair-partition combinations with exact rational distance means, reproducing the gap matrix. It also verifies 72 interleaved radius scales (down to 10^-52), side by side with a freely banded radius realization of the same unordered table. Those 144 direction Grams have exact PSD/rank six and five respectively and pass all 8,064 literal ordered physical comparisons. For every interleaved scale all nine actual threshold-sum inequalities have cross-minus-within gap at least ε/8 (648 exact checks). This finite check concerns the thresholds themselves, not the unspecified asymptotic rank-five cutoff. All rank lower arguments are in the proof above. The JSON gives the case inventory; the script reconstructs every exact comparison independently. For a direct uniform bound on the finite threshold gaps, when ε≤1 the absolute error of each threshold from its first-order expression is at most 13ε²/2, using |r_i-r_j|=|i-j|ε+O(ε²) with error≤ε² and max r≤1+4ε. Four averaged terms give gap≥ε/4−26ε²≥ε/8 for ε≤1/208.

