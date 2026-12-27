# 1814　三正号移后协方差相等时，任意维的五变量高斯检验精确化为标量

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [固定检验](1808_unique_endpoint_weights_and_one_five_variable_test_for_all_four_positions.md#main) · [标量精度](1809_a_geometric_mean_reduction_for_the_full_four_position_gaussian.md#main) · [标量阈值](1810_the_exact_threshold_for_the_five_variable_scalar_gaussian_test.md#main) · [有理核验](../experiments/handbook_20261223/vector_gaussian_with_equal_shifted_covariances.py) · [English proof](#english)

<a id="main"></a>

取 $X=(X_0,X_1,X_2,X_3)$ 及平移 $U$，五个槽都是 $n$ 维向量，联合高斯非退化。用 1809 的 $J_\beta$，$F=X_1+X_2+X_3-X_0$。以下只要求
$$
      \operatorname{Cov}(X_1-U)=\operatorname{Cov}(X_2-U)
                               =\operatorname{Cov}(X_3-U).            \tag{1}
$$
允许各槽原位协方差不同，所有交叉协方差任意，不要求同时对角化。

**定理。** 在 (1) 下，$3/2\le\beta\le\beta_{\rm full}$ 时 $\sup J_\beta=0$，开区间内每个非退化律都严格为负。这里 $1.96514165485732755198<\beta_{\rm full}<1.96514165485732755199$。在临界点取等的协方差恰好是 1810 的标量协方差与任一正定矩阵的张量积。$\beta_{\rm full}<\beta\le2$ 时存在正值。特别地，此类向量律不能通过 1808 降低 $\beta_G$。

## 1　先让三个原位精度相同

写 $L(D)=\ln\det D$，$l=\beta/3,\ r=1-l,\ d=r/l,\ a=1-d,\ e=2d-1$。先设 $3/2<\beta<2$。沿 [1798](1798_the_gaussian_threshold_is_unchanged_for_arbitrary_vector_blocks.md#main) 和 1809，用正定精度 $A_i,B_i$ 配给原位和移后位。记
$$
 M[x,u]=\sum_i\big[x_i^\top A_i x_i+(x_i-u)^\top B_i(x_i-u)\big]
$$
$M_1,M_4$ 依次限制在 $F=0$ 和 $X=0$，前者用 $(x_1,x_2,x_3,u)$ 为自由变量。把 1809 的标量对偶换成矩阵，$2J_\beta/l$ 至多为
$$
 n\ln(27K)+\sum_i[\alpha_i L(A_i)+\omega_i L(B_i)]
       +L(M_1)-(1+d)L(M)-(3-d)L(M_4),                              \tag{2}
$$
其中 $K$ 同 1809，$(\alpha_0,\omega_0)=(a,2d)$，其余为 $(d,1)$。这里先对给定律取负项权乘逆协方差作精度，再最大化带线性费用的正项。固定精度的最优律由 1798 第 1 节的逆序配方唯一确定协方差。由 (1)，$B_1=B_2=B_3$，用共同可逆合同令其等于 $I$。

令 $H_i=A_i+B_i$，$R_i=H_i^{-1}$，
$$
 T=\sum_i(B_i-B_iR_i B_i),\qquad D=\sum_i \sigma_i R_i B_i,\qquad
                       \sigma=(-1,1,1,1).
$$
直接配方得
$$
 L(M)=\sum L(H_i)+L(T),\qquad
 L(M_1)-L(M)=L\left(\sum R_i+D T^{-1}D^\top\right).
$$
把 $i>0$ 的 $R_i$ 全换成其算术平均 $R$，即 $A_i$ 换成 $G=R^{-1}-I>0$，上述 $T,D,\sum R_i$ 不变。(2) 唯一变化的是 $d\sum_{i>0}L(I-R_i)$，由严格凹性只增不减，取等要求这三个 $R_i$ 原来就相同。

## 2　保留交叉项消元

写 $A=A_0,\ N=B_0,\ S=3I+N,\ P=3A,\ C=4NS^{-1}$，则 $0<C<4I$。两次计算给出
$$
 \begin{aligned}
 \det M&=\det A\det N\det G\det(I+G)^2
                      \det(9P^{-1}+G^{-1}+4C^{-1}),\\
 \det M_1&=\det S\det(I+G)^2\det(P+G+C).
 \end{aligned}                                                       \tag{3}
$$
第一式用 $T=(A^{-1}+N^{-1})^{-1}+3(G^{-1}+I)^{-1}$ 及行列式乘法。第二式在 $F=0$ 时先消去 $u$，交叉项由 $(I+N)(x_1+x_2+x_3)$ 给出。三个正号方向中两个差分方向各得 $I+G$，单位和方向得
$$
 I+G+3(A+N)-3(I+N)S^{-1}(I+N)=P+G+C .
$$
尤其不能把最后的负项直接舍掉。

将 $N=3C(4I-C)^{-1}$ 代回，略去只依赖 $n,\beta$ 的加数，(2) 正好为
$$
 \begin{aligned}
 &L(P+G+C)-(1+d)L(9P^{-1}+G^{-1}+4C^{-1})\\
 &\quad-2d L(P)+eL(G)-2dL(I+G)-aL(C)+(3-2d)L(4I-C).                \tag{4}
 \end{aligned}
$$

## 3　两次独立的反序配对

用一个基本事实，两个正定矩阵谱固定时，它们之和的行列式最小于大特征值配大特征值。在正交轨道的极值处，对 $Y$ 沿 $[K',Y]$ 求导，任意反对称 $K'$ 均给零，故 $Y$ 与 $(X+Y)^{-1}$ 交换。剩下只是标量配对，用 $(a+b)(c+d)\le(a+d)(c+b)$ 对 $a\ge c,b\ge d$ 即可。

取 $C=VV^\top,\ G=V Z V^\top$，其中 $Z>0$ 对角。写 $P=V(I+Z)^{1/2}H(I+Z)^{1/2}V^\top$。在 (4) 中第一项只用 $L(C)+L(I+Z)+L(I+H)$。第二项的对数为
$$
     -L(C)-L(I+Z)+L\left(9H^{-1}+(I+Z)(4I+Z^{-1})\right).
$$
先保持 $H$ 的谱，令 $9H^{-1}$ 与后一个对角项同序排列。第二项的负系数使 (4) 只增不减，其余项不变。现在 $H,Z$ 均对角。

再固定 $H,Z$ 及 $C$ 的谱。唯一尚依赖于 $V$ 的方向的项为
$$
             -2d L(I+G)=-2d[L(Z)+L(Z^{-1}+V^\top V)] .
$$
再用同一事实，使 $V^\top V$ 的特征值与 $Z^{-1}$ 同序。可取 $V$ 为正对角矩阵。两个步骤都保持正定和 $C<4I$。故 (2) 至多是 $n$ 份标量对偶值的和，恰保留全部加数，由 (2) 在共同对角时直接分解即可。

在 1810 的临界点，标量取等精度按 $B_i=1$（$i>0$）归一后唯一。若原式也取等，两次配对后每个对角分量都得这一组。因此 $C,Z,H$ 的谱各只有一个值，它们在配对前便各为单位阵的倍数。结合第 1 节和最优协方差唯一性即得取等断言。反向直接用相同标量律的独立副本再施共同线性变换。上确界为零的下逼近及两端点 $3/2,2$ 按 1810 的独立退化族、仿射性与临界取等律得到，所用各族均满足 (1)。$\square$

---

<a id="english"></a>

# 1814. Exact scalar reduction with equal positive shifted covariances

Use the functional of [1809](1809_a_geometric_mean_reduction_for_the_full_four_position_gaussian.md#english) with five jointly nondegenerate Gaussian vectors of dimension $n$. Assume only $\operatorname{Cov}(X_i-U)$ is the same for $i=1,2,3$. The original covariances may differ and the cross covariances are unrestricted.

**Theorem.** All threshold and sign conclusions of [1810](1810_the_exact_threshold_for_the_five_variable_scalar_gaussian_test.md#english) hold under this assumption, including the same threshold $1.96514165485732755198<\beta_{\rm full}<1.96514165485732755199$. At equality there the covariance is exactly a tensor product of the scalar optimizer and an arbitrary positive definite matrix.

**Proof.** Put $L=\ln\det$ and use $l,r,d,a,e,K$ from 1809. First let $3/2<\beta<2$. The matrix precision identity in [1798](1798_the_gaussian_threshold_is_unchanged_for_arbitrary_vector_blocks.md#english) gives the following upper bound on $2J_\beta/l$,
$$
 n\ln(27K)+\sum_i[\alpha_i L(A_i)+\omega_i L(B_i)]
       +L(M_1)-(1+d)L(M)-(3-d)L(M_4).
$$
Here $(\alpha_0,\omega_0)=(a,2d)$, the other pairs are $(d,1)$, and $M$ is the form with original and shifted precisions $A_i,B_i$. Its restrictions to $F=0$ and $X=0$ are $M_1,M_4$, using $x_1,x_2,x_3,u$ as free variables in the first. Choose precisions equal to the negative weights times the inverse covariances, then maximize the conditional entropy terms minus the linear costs by reverse block elimination. This last step has a unique optimizing covariance. By hypothesis a common congruence makes $B_1=B_2=B_3=I$.

Let $H_i=A_i+B_i$, $R_i=H_i^{-1}$, $T=\sum(B_i-B_iR_iB_i)$ and $D=\sum\sigma_i R_iB_i$ with signs $(-1,1,1,1)$. Completing squares gives
$$
 L(M)=\sum L(H_i)+L(T),\quad L(M_1)-L(M)=L(\sum R_i+D T^{-1}D^\top).
$$
Replacing the last three $R_i$ by their mean $R$ preserves $T,D,\sum R_i$. Only $d\sum_{i>0}L(I-R_i)$ changes, increasing strictly unless all three matrices agree.

Set $A=A_0$, $N=B_0$, $G=R^{-1}-I$, $P=3A$, $S=3I+N$ and $C=4NS^{-1}$. The first determinant in (3) follows from $T=(A^{-1}+N^{-1})^{-1}+3(G^{-1}+I)^{-1}$. For the second, eliminate $u$ on $F=0$. The two contrast directions have block $I+G$ and the normalized sum has $I+G+3(A+N)-3(I+N)S^{-1}(I+N)=P+G+C$. Substitution gives, up to an additive constant,
$$
 L(P+G+C)-(1+d)L(9P^{-1}+G^{-1}+4C^{-1})
 -2dL(P)+eL(G)-2dL(I+G)-aL(C)+(3-2d)L(4I-C).
$$

For two fixed positive spectra the determinant of the sum is minimized by matching in the same order. Indeed stationarity on the orthogonal orbit of the second matrix gives its commutation with the inverse of the sum. Pairwise swaps then prove the claim.

Write $C=VV^\top$, $G=V Z V^\top$ with $Z$ diagonal, and $P=V(I+Z)^{1/2}H(I+Z)^{1/2}V^\top$. The first log determinant is $L(C)+L(I+Z)+L(I+H)$. The second is
$$
     -L(C)-L(I+Z)+L(9H^{-1}+(I+Z)(4I+Z^{-1})).
$$
At fixed spectrum of $H$ align $9H^{-1}$ with the second summand in the same order. The objective can only increase. Now fix $H,Z$ and the spectrum of $C$. Only $-2d L(I+G)=-2d[L(Z)+L(Z^{-1}+V^\top V)]$ depends on the remaining orientation. Align $V^\top V$ with $Z^{-1}$, taking $V$ diagonal. Both steps preserve $0<C<4I$. The original bound splits exactly into scalar summands.

At the threshold every scalar summand must attain equality, hence all have the unique normalized precisions of 1810. Each of $C,Z,H$ already had constant spectrum before the alignments. The mean step and uniqueness in the covariance optimization give the stated equality case upon undoing the congruence. Conversely take independent identical scalar optimizers and a common invertible transformation. The independent degenerating family, endpoint interpolation and positive examples of 1810 all obey the shifted covariance constraint. $\square$
