# A5 two adverse four-point groups: first-order radius-order classification

## Statement

Take the same eight-label strict shared-site sign table as the companion interleaved-radii theorem: within each of two four-label groups \(A,B\) every pair is neither; across groups every pair is middle. Prescribe
\[
 r_i=1+\epsilon x_i,\qquad \epsilon>0,
\]
where the eight real slopes \(x_i\) are pairwise distinct and fixed. For sufficiently small \(\epsilon\) all radii are positive and distinct. For each partition \(P_1,P_2\) of the \(A\)-slopes into two pairs, and each partition \(Q_1,Q_2\) of the \(B\)-slopes into two pairs, write
\[
 I(P,Q)=\tfrac14\sum_{x\in P,y\in Q}|x-y|.
\]
Define
\[
 D(P,Q)=
 \min\{I(P_1,Q_1)+I(P_2,Q_2),\ I(P_1,Q_2)+I(P_2,Q_1)\}
       -I(P_1,P_2)-I(Q_1,Q_2),
 \qquad D_*=\max_{P,Q}D(P,Q).
\]
There are only three unordered pair partitions of each group.

* If \(D_*>0\), the prescribed strict minimum dimension is exactly five for all sufficiently small \(\epsilon>0\).
* If \(D_*<0\), it is exactly six for all sufficiently small \(\epsilon>0\).
* If \(D_*=0\), no classification is claimed here. Second-order conditions are not determined by this first-order criterion.

The minimum is always in \(\{5,6\}\) for sufficiently small \(\epsilon\): the companion free-radius theorem proves the uniform lower five, and the companion prescribed-radii theorem gives the six-dimensional construction for every \(1<R<8/7\).

There is a direct one-dimensional integral formula for this decision quantity. Write the sorted members of \(A\) as \(a_0<a_1<a_2<a_3\) and \(B\) as \(b_0<b_1<b_2<b_3\). Let
\[
 A_L=(a_0,a_1),\quad A_R=(a_2,a_3),\quad B_L=(b_0,b_1),\quad B_R=(b_2,b_3).
\]
Let \(F_A,F_B\) be the empirical CDFs of the four slopes in each group, each slope having weight \(1/4\). Put \(\Lambda=|A_L|+|A_R|+|B_L|+|B_R|\), and let
\[
 H_{ij}=|A_i\cap B_j|\quad(i,j\in\{L,R\}),\qquad
 Z=\min_{\sigma_{ij}\in\{-1,1\}}\left|\sum_{ij}\sigma_{ij}H_{ij}\right|.
\]
Then the exact gap is
\[
 \boxed{D_*=2\int_{\mathbb R}(F_A-F_B)^2\,dx-\frac{\Lambda+2Z}{8}.}
\]
If the two four-point slope intervals are disjoint, the positive criterion is immediately satisfied (a strict gap separates their means); if the two groups have identical slope profiles in a limiting family, the CDF separation term vanishes and the overlap penalty can dominate. This formula explains the role of the actual relative radii, rather than the unordered sign graph alone.

## Necessary first-order inequalities at rank five

Suppose there is a sequence \(\epsilon\downarrow0\) of realizations in dimension at most five. The companion fixed-four theorem proves the neutral rank-five limit is rigid: each group must split into two pairs whose half-differences have limiting squared norm \(1/2\); the four difference axes are pairwise orthogonal, and all four pair means share a pole of squared norm \(1/2\).

Number the four pairs \(1,2\) (group \(A\)) and \(3,4\) (group \(B\)). The same proof controls the pair means without differentiability: write actual mean \(w_l=y_l+a_l n\) using the span of the four contrast vectors, with \(n\) a coherently oriented unit normal. Since every middle dot is \(1/2+O(\epsilon)\), the positive within-neither mean deficits satisfy \(s_A+s_B=O(\epsilon)\), and hence
\[
 y_l=O(\epsilon),\qquad a_l=1/\sqrt2+O(\epsilon).
\]
This estimate uses only strict middle and neither signs and the near-equal ratio, not the special interleaved radii. Pass to a further subsequence so \(\alpha_l=(a_l-1/\sqrt2)/(\sqrt2\epsilon)\) converges. Pair means have off-diagonal dot \(1/2+\epsilon(\alpha_l+\alpha_m)+o(\epsilon)\).

The exact individual lower and upper middle thresholds expand as
\[
 \frac{\min(r_i,r_j)}{2\max(r_i,r_j)}=\frac12-\frac{|x_i-x_j|}{2}\epsilon+O(\epsilon^2),
\quad
 \frac{\max(r_i,r_j)}{2\min(r_i,r_j)}=\frac12+\frac{|x_i-x_j|}{2}\epsilon+O(\epsilon^2).
\]
The group means average four such individual dot comparisons. Let \(I_A=I(P_1,P_2)\), \(I_B=I(Q_1,Q_2)\), and \(C_{lm}=I(P_l,Q_{m-2})\) for \(l=1,2\), \(m=3,4\). Necessarily
\[
 \alpha_1+\alpha_2\le-I_A/2,\quad
 \alpha_3+\alpha_4\le-I_B/2,\qquad
 |\alpha_l+\alpha_m|\le C_{lm}/2\quad(l\le2<m).
\]
Sum the two inside upper bounds and either cross matching's lower bounds. Their common sum is \(\sum\alpha_l\), so \(D(P,Q)\ge0\). If every pairing has strictly negative gap, there can be no such rank-five sequence. This proves the negative branch.

## Sufficient strict inequalities and actual rank-five perturbations

Fix pair partitions with \(D(P,Q)>0\). Choose a total \(S\) strictly between \(-\min(C_{13}+C_{24},C_{14}+C_{23})/2\) and \(-(I_A+I_B)/2\). Choose cross values \(z_{13},z_{24}\) strictly inside their intervals \((-C_{lm}/2,C_{lm}/2)\) summing to \(S\); separately choose \(z_{14},z_{23}\) with the same properties and total \(S\). Thus the two-by-two cross matrix has \(z_{13}+z_{24}=z_{14}+z_{23}\) and can be written \(z_{lm}=\alpha_l+\alpha_m\). The freedom to add one constant to both \(A\) values and subtract it from both \(B\) values preserves all cross values and the total. Use it so both strict within bounds \(\alpha_1+\alpha_2<-I_A/2\) and \(\alpha_3+\alpha_4<-I_B/2\) hold. This is possible exactly because \(S<-(I_A+I_B)/2\).

Take a neutral direction matrix \(X\) of size \(5\times8\) with columns \((e_0\pm e_l)/\sqrt2\) on pair \(l\). Its Gram \(G_0=X^TX\) has rank five. For each pair \(l\) let \(z_l=(e_i+e_j)/2\) on the two label coordinates in that pair. Its kernel is precisely
\[
 K=\bigl\{\sum_l \beta_l z_l:\sum_l\beta_l=0\bigr\}.
\]

Construct a symmetric prospective first-order Gram perturbation \(E\) with zero diagonal. Inside an actual limiting pair \(l\), give its off-diagonal entry \(4\alpha_l\); the mean diagonal derivative is then \(2\alpha_l\). Between two different pairs in the same adverse group, all four entries are set to \(-|x_i-x_j|/2-b\), with a single \(b>0\) chosen to give average \(\alpha_l+\alpha_m\). Between two pairs across groups, take entries \(\rho |x_i-x_j|/2\) where \(\rho=2(\alpha_l+\alpha_m)/C_{lm}\in(-1,1)\); this also gives the desired average. The slopes are pairwise distinct, so every cross-pair derivative is strictly between its two middle thresholds. The within-group cross-pair derivatives are strictly below the neither threshold.

The resulting mean derivative entries are \(z_l^TEz_m=\alpha_l+\alpha_m\) for all \(l,m\), including diagonal. Hence \(E\) vanishes as a bilinear form on \(K\times K\). This is exactly the tangent condition to the rank-five Gram representation: decompose the label space as \(K^\perp\oplus K\), so \(X=[X_0,0]\) with invertible \(X_0\), while \(E=\begin{pmatrix}A&B\\B^T&0\end{pmatrix}\). Set
\[
 Y=[\tfrac12 X_0^{-T}A,\ X_0^{-T}B]
\]
in these coordinates. Then \(X^TY+Y^TX=E\). Since its diagonal is zero, each original column \(u_i\) is perpendicular to the corresponding perturbation column \(y_i\). The actual unit vectors
\[
 u_i(\epsilon)=\frac{u_i+\epsilon y_i}{\sqrt{1+\epsilon^2\|y_i\|^2}}
\]
have Gram \(G_0+\epsilon E+O(\epsilon^2)\) and span at most five dimensions. Inside the limiting pairs the neutral dot was zero, with a fixed strict neither margin; outside them all strict first-order inequalities hold with nonzero margins, hence actual radius comparisons hold for sufficiently small \(\epsilon>0\). This proves the positive branch. This construction does not depend on a differentiable presumed solution, but explicitly builds one from a strict feasible tangent matrix.

## Evaluating the best pairing by one-dimensional CDFs

For empirical distributions with CDFs \(p,q\), the expected absolute difference of independent samples equals
\[
 \int_{\mathbb R}[p(1-q)+q(1-p)]\,dx.
\]
This follows by writing absolute difference as the integral of the indicator that exactly one sample is below the integration point.

For the two pair partitions let \(p_1,p_2,q_1,q_2\) denote their two-point empirical CDFs. Write \(F_A=(p_1+p_2)/2\), \(F_B=(q_1+q_2)/2\), \(\Delta=(p_1-p_2)/2\), \(\Gamma=(q_1-q_2)/2\). These first two CDFs are independent of the partitions. Algebra in the absolute-difference identity gives the two matching gaps:
\[
 2\int[(F_A-F_B)^2-(\Delta+\Gamma)^2]\,dx,\qquad
 2\int[(F_A-F_B)^2-(\Delta-\Gamma)^2]\,dx.
\]
Taking their minimum yields
\[
 D(P,Q)=2\int(F_A-F_B)^2-2\bigl(\|\Delta\|_2^2+\|\Gamma\|_2^2+2|\langle\Delta,\Gamma\rangle|\bigr).
\]

For a four-point sorted group there are three pair partitions. Label them contiguous \(01|23\), alternating \(02|13\), nested \(03|12\). Up to a global sign, the contiguous \(\Delta\) equals \(1/4\) on the two outer intervals and \(1/2\) on the center interval. The alternating one retains the two \(1/4\) outer intervals but vanishes in the center. The nested one has opposite signs on the two outer intervals and vanishes in the center. Call the latter two balanced.

An optimal choice can use two balanced partitions. If one is contiguous and the other balanced, removing the former's center interval by changing it to alternating decreases its squared norm by \(1/4\) times the center length. The absolute cross-inner-product term can increase by at most twice the inner product of the removed center function of magnitude \(1/2\) with a balanced function of magnitude at most \(1/4\), i.e. by at most the same \(1/4\) times center length. Thus removal does not worsen the objective. If both are contiguous, choose global signs so both are everywhere nonnegative; removing both center intervals decreases both norms and the nonnegative inner product. This proves a balanced optimum exists.

For balanced partitions, the sum of the two norm squares is \(\Lambda/16\). The sign on each of the two outer intervals of either group can be chosen arbitrarily: same-sign corresponds to alternating, opposite-sign to nested, and global reversal merely swaps pairs. Thus \(\langle\Delta,\Gamma\rangle\) is a signed sum of the four overlap lengths divided by sixteen, with edge signs products of signs on the two intervals.

There cannot be positive overlap simultaneously between \(A_L,B_R\) and \(A_R,B_L\), because each left interval precedes its own right interval. Consequently at most three of the four possible overlaps are positive, and their bipartite incidence graph is a forest (a cycle would use all four edges). Every prescribed sign pattern on its edges therefore equals products of signs on vertices: start with one arbitrarily signed root in each tree and propagate. Thus the minimum absolute cross inner product is exactly \(Z/16\). Substitution proves the boxed CDF formula.

For integer sorted slopes, one can verify the formula directly on the seven spacings: if \(a,b\) labels of the corresponding groups lie below a spacing of length \(\ell\), then it contributes \((a-b)^2\ell/16\) to the CDF integral, and \(([a\text{ odd}]+[b\text{ odd}])\ell\) to \(\Lambda\). The overlap lengths are sums of spacings in the appropriate pair of outer intervals.

## Scope

The conjectural equality branch is intentionally not replaced by a genericity assertion. A first-order gap can vanish under specific slope patterns; the associated second-order perturbation problem is separate. This theorem concerns two four-point adverse blocks at distinct fixed slopes, not arbitrary incidence tables or general graph sphericity.

## Independent exact controls

The companion standalone replay enumerates all 70 possible group-order words (four A and four B labels) with 15 positive integer spacing profiles each, giving 1,050 distinct slope-bank cases. All 9,450 pairing arithmetic checks agree with the closed CDF formula: 498 cases have positive gap, 421 negative, and 131 equality cases. For every positive-gap case the code explicitly solves the rational five-dimensional tangent equations, independently checks all 31,872 entries of the first-order matrix identity across these cases, and normalizes the resulting real directions using exact squared comparisons. The first chosen rational ε passes in every case, with verified actual rank five. For every negative or equality case the replay supplies the separate rank-six upper construction (equality does not imply a lower six). All 58,800 ordered literal signs pass. The compact JSON records exact D, ε and rank of the checked upper construction per case; slope coordinates follow from the mask/trial rule. All lower claims derive from the proofs, not a sampled finite cutoff.

