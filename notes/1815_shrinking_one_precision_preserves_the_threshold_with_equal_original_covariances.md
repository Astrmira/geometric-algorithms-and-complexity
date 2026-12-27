# 1815　三正号原位协方差相等时，收缩一块精度即可保持五变量临界值

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [移后相等的情形](1814_reducing_an_arbitrary_vector_gaussian_with_equal_shifted_covariances_to_scalars.md#main) · [临界值](1810_the_exact_threshold_for_the_five_variable_scalar_gaussian_test.md#main) · [核验](../experiments/handbook_20261223/negative_precision_shrinkage_and_original_covariances.py) · [English proof](#english)

<a id="main"></a>

**定理。** 在 1814 的向量高斯问题中，改为只要求
$$
                \operatorname{Cov} X_1=\operatorname{Cov} X_2
                                              =\operatorname{Cov} X_3 .
$$
三个移后协方差可以各不相同。阈值、符号和取等分类全部保持。特别地，此类律在 $\beta_G$ 的检验严格为负。

## 1　收缩引理

若 $0<Q'\preceq Q$ 且 $N>0$，存在 $0<N'\preceq N$ 使
$$
       \frac{\det N'}{\det N}=
       \frac{\det(N'+Q')}{\det(N+Q)}=\frac{\det Q'}{\det Q}.          \tag{1}
$$
先用合同化 $N$ 为单位阵。在 $Q'$ 的正交特征基上记其递增特征值为 $x_i$，$Q$ 的递增特征值为 $y_i$，则 $x_i\le y_i$。取 $N'$ 为该基下对角元 $x_i/y_i$ 的矩阵。因为 $x_i+x_i/y_i=(x_i/y_i)(1+y_i)$，得 (1)。撤掉合同即可。这里完全不要求 $Q,Q'$ 交换。

## 2　原位相等时的平均

用 1814 式 (2)，先设 $3/2<\beta<2$。对原位协方差取相应精度再做共同合同，得 $A_i=I$（$i>0$）。保留 $A_0>0,\ N=B_0>0$。以下求和限于 $i>0$。置
$$
 R_i=(I+B_i)^{-1},\qquad R=\tfrac13\sum R_i,\qquad
 Q=\sum B_i,\quad Q'=3(R^{-1}-I).
$$
以 $R$ 代替每个 $R_i$。因 $R_iB_i=B_i-B_iR_iB_i=I-R_i$，1814 第 1 节的 $T,D,\sum_{i=0}^3R_i$ 都不变。正号槽的三项原位和移后精度费用合并掉 $-d\sum L(I+B_i)$ 后，留下
$$
             \sum L(I-R_i)-(1-d)\sum L(R_i),\qquad L=\ln\det .
$$
第一项只增不减，三个 $R_i$ 不同时严格增加。设 $J=3L(R)-\sum L(R_i)$。第二项损失 $(1-d)J$。

逆矩阵的算子凸性给出 $0<Q'\preceq Q$，也可将正定矩阵与其逆组成的半正定二阶分块矩阵取平均来证明。又
$$
 \begin{aligned}
 L(Q)-L(Q')&\ge L(Q+3I)-L(Q'+3I)\\
 &=L\left(\tfrac13\sum R_i^{-1}\right)+L(R)\ \ge\ J/3 .           \tag{2}
 \end{aligned}
$$
第一步沿同时加 $tI$ 的路径求导，用逆序性，最后一步用对数行列式凹性。

余下要计 $M_4=N+Q$ 的变化。将 $Q$ 换成 $Q'$ 时同时把 $N$ 换成 (1) 的 $N'$。于是
$$
  2d L(N)-(3-d)L(N+Q)
$$
的增量恰好为 $(3-3d)[L(Q)-L(Q')]$，由 (2) 足以补回 $(1-d)J$。改动 $N$ 的其它影响只在
$$
                  L(M_1)-L(M)-dL(M).
$$
固定平均后的正号精度，缩小 $N$ 使 $M$ 缩小，$M^{-1}$ 增大，而前两项之差为 $M^{-1}$ 在和读数上的对数行列式，故这部分也只增不减。

现在三个移后精度全是 $R^{-1}-I$，可直接使用 1814 第 2、3 节的对偶比较。若在临界点取等，第一项的严格凹性已迫使所有 $R_i$ 相同，不必缩小 $N$。取等分类及端点同 1814，那里用于反向的各族也都满足本篇原位相等条件。$\square$

---

<a id="english"></a>

# 1815. Equal original covariances via a single precision contraction

**Theorem.** In [1814](1814_reducing_an_arbitrary_vector_gaussian_with_equal_shifted_covariances_to_scalars.md#english) replace the entire covariance assumption by $\operatorname{Cov} X_1=\operatorname{Cov} X_2=\operatorname{Cov} X_3$. The three shifted covariances can differ. All conclusions on the threshold, signs and equality cases still hold.

For $0<Q'\preceq Q$ and $N>0$ there exists $0<N'\preceq N$ such that
$$
 \det N'/\det N=\det(N'+Q')/\det(N+Q)=\det Q'/\det Q.
$$
Indeed normalize $N$ to the identity by congruence. In an eigenbasis of $Q'$ with increasing eigenvalues $x_i$, take $N'$ diagonal with entries $x_i/y_i$, using the increasing eigenvalues $y_i$ of $Q$. They satisfy $x_i\le y_i$. The result follows from $x_i+x_i/y_i=(x_i/y_i)(1+y_i)$ and undoing the congruence.

**Proof of the theorem.** In the precision bound (2) of 1814 normalize $A_i=I$ for $i>0$. Keep $A_0$ arbitrary and write $N=B_0$. With sums restricted to $i>0$ put
$$
 R_i=(I+B_i)^{-1},\quad R=\tfrac13\sum R_i,\quad Q=\sum B_i,\qquad Q'=3(R^{-1}-I).
$$
Replacing the three $R_i$ by $R$ preserves $T,D$ and the sum of all four inverse blocks in 1814 since $R_iB_i=B_i-B_iR_iB_i=I-R_i$. With $L=\ln\det$, the positive slots after including $-d\sum L(I+B_i)$ contribute
$$
                 \sum L(I-R_i)-(1-d)\sum L(R_i).
$$
The first term increases strictly unless the three matrices agree. The second loses $(1-d)J$ with $J=3L(R)-\sum L(R_i)$. Operator convexity of inversion gives $Q'\preceq Q$. Adding $tI$ to both matrices decreases their log determinant difference by differentiation, so
$$
 L(Q)-L(Q')\ge L(Q+3I)-L(Q'+3I)
        =L(\tfrac13\sum R_i^{-1})+L(R)\ge J/3.
$$
The last inequality uses concavity.

Account for $M_4=N+Q$ by simultaneously replacing $N$ by the contraction above. The increment of $2dL(N)-(3-d)L(N+Q)$ is exactly $(3-3d)[L(Q)-L(Q')]$, covering the loss. All other effects of shrinking $N$ after averaging are in $L(M_1)-L(M)-dL(M)$. The first difference is the log determinant of the sum block of $M^{-1}$, increasing as $M$ decreases. The last term also increases. We can now use the dual comparison in Sections 2 and 3 of 1814. Equality at the threshold forces identical $R_i$ before the contraction. The endpoint argument and converse families of 1814 apply without change. $\square$
