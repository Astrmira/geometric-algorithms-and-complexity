# 2096　四列高斯检验中的混合协方差

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1808](1808_unique_endpoint_weights_and_one_five_variable_test_for_all_four_positions.md) · [1809](1809_a_geometric_mean_reduction_for_the_full_four_position_gaussian.md) · [1810](1810_the_exact_threshold_for_the_five_variable_scalar_gaussian_test.md) · [1814](1814_reducing_an_arbitrary_vector_gaussian_with_equal_shifted_covariances_to_scalars.md) · [1815](1815_shrinking_one_precision_preserves_the_threshold_with_equal_original_covariances.md) · [有限核验](../experiments/handbook_20261223/mixed_covariances_in_four_positions.py)

<a id="main"></a>

[研究档案](index/depth.md) 的 1808 给出四个普通位置的熵检验，1810 解出五变量标量高斯情形，1814、1815 分别处理正号三列的移后协方差都相同、原协方差都相同。这里允许两组三列都不同，并给出一个只用正号三列的矩阵判据。

<a id="s1"></a>

## 1　问题与结果

令 $X=(X_0,X_1,X_2,X_3)$，再加一个平移 $U$，五个槽是任意联合非退化高斯 $n$ 维向量。写 $Y_i=X_i-U$，
$F=X_1+X_2+X_3-X_0$。记 $\ell=\beta/3,\ r=1-\ell,\ d=r/\ell$，其中 $3/2<\beta<2$。取 $w_0=2r,\ w_1=w_2=w_3=\ell$。采用自然对数微分熵，约定 $h(X\mid F)=h(X)-h(F)$，即在给定 $F$ 后保留三个正号槽作坐标。考察
$$
 J_\beta=h(F)+r h(X\mid F)+\beta h(U\mid X)-
             \sum_{i=0}^3\big[(1-w_i)h(X_i)+w_i h(Y_i)\big].
$$
令 $S_i=\operatorname{Cov}(X_i)$，$T_i=\operatorname{Cov}(Y_i)$。

**定理。** 以下两项任一成立时，$J_\beta$ 不超过相同参数下标量高斯上确界的 $n$ 倍。

1. 有 $a,b\ge0$，不同时为零，使 $a S_i+b T_i$ 在 $i=1,2,3$ 相同。
2. $T_i S_i^{-1}$ 在 $i=1,2,3$ 相同，无须为标量矩阵。

还可以在共同可逆合同变换下把六个正号协方差同时化成同一分块的块对角阵，每个块独立选择以上条件之一，系数也可逐块变化。负号槽、平移槽和各槽间交叉协方差没有分块要求。

因此在这些类上标量判据的阈值保持，即
$$
       1.96514165485732755198<\beta_{\rm full}<
                                 1.96514165485732755199
$$
（沿用 1810 的标量结果）。这里说的阈值针对允许任意 $a,b$ 或共同矩阵的类，标量最优的同分布独立副本给出反向比较。特别在第二问关心的 $\beta=\beta_G$，每个这样的非退化律均严格为负。一般的非对称向量高斯和一般离散表尚未由此解决。

<a id="s2"></a>

## 2　用平行和写正号侧

写 $L(A)=\ln\det A$，原位及移后精度取
$A_i=(1-w_i)S_i^{-1}$，$B_i=w_i T_i^{-1}$。定义
$$
 C_i=B_i^{-1},\quad V_i=(A_i^{-1}+B_i^{-1})^{-1},\quad
 R_i=(A_i+B_i)^{-1}=C_i-C_i V_i C_i,\quad
 P_i=R_iB_i=I-C_iV_i .
$$
不交换因子。记 $V_{\rm tot}=\sum_{i=0}^3 V_i,\ D=P_1+P_2+P_3-P_0$ 及
$$
        \mathcal F=\sum_{i=0}^3 R_i+D V_{\rm tot}^{-1}D^\top .
$$
下文横线只对 $i=1,2,3$ 平均。

沿用 1814 的精度不等式。其二次型 $M$ 为
$\sum_i x_i^\top A_i x_i+\sum_i(x_i-u)^\top B_i(x_i-u)$。
将 $u$ 的补矩阵写成 $V_{\rm tot}$，得到
$L(M)=\sum_i L(A_i+B_i)+L(V_{\rm tot})$，$M^{-1}$ 在 $F$ 上的压缩为 $\mathcal F$。把 $M$ 限制于 $F=0$ 的对数行列式写作 $L(M)+L(\mathcal F)$。因此对 $2J_\beta/\ell$ 的上界，除去只依赖参数及维数的同一常数后，正好为
$$
 \begin{aligned}
 & (1-d)L(A_0)+2dL(B_0)-d L(A_0+B_0)
                 -(3-d)L(B_0+3\bar B)\\
 &\quad+\sum_{i=1}^3\big[(1-d)L(B_i)+d L(V_i)\big]
                   -d L(V_{\rm tot})+L(\mathcal F).                 \tag{1}
 \end{aligned}
$$
确实 $L(V_i)=L(A_i)+L(B_i)-L(A_i+B_i)$。对任意新精度，式 (1) 是取完协方差上确界后的对偶值，不能把新精度误认为原来高斯律的逆协方差。若能把三个正号精度对换成同一对且 (1) 不减，就能用 1814 第 2、3 节的反序配对，将新上界限制在 $n$ 个标量对偶值之和内。该处使用的比较保留相同的加法常数。

取正定矩阵 $C$，满足
$$
       (\bar B)^{-1}\preceq C\prec(\bar V)^{-1}.
$$
把每个正号对的参数换为 $C,\bar V$，即 $B'=C^{-1}$，$A'=(\bar V^{-1}-C)^{-1}$。写
$R'=C-C\bar V C,\ P'=I-C\bar V$，先固定负号端计算新 $\mathcal F'$。记
$$
 J_B=3L(\bar B)-\sum_{i>0}L(B_i),\qquad
 J_V=3L(\bar V)-\sum_{i>0}L(V_i).
$$

**比较引理。** 若
$$
              L(\mathcal F)-L(\mathcal F')
                  \le (1-d)J_B+dJ_V,                               \tag{2}
$$
则可同时缩小 $B_0$ 使 (1) 不减。

**证明。** 令 $Q=3\bar B,\ Q'=3B'$。由 1815 第 1 节的收缩引理，存在 $0<B_0'\preceq B_0$ 使
$$
 \frac{\det B_0'}{\det B_0}
 =\frac{\det(B_0'+Q')}{\det(B_0+Q)}
 =\frac{\det Q'}{\det Q}.
$$
为方便核对，将 $B_0$ 合同化为单位阵。按 $Q'$ 的特征基，取新矩阵的特征值为 $Q'$ 和 $Q$ 各自递增排列的特征值之比。由正定序比值至多一，行列式的两式逐因子成立。再撤回合同变换。

这样 $2dL(B_0)-(3-d)L(B_0+Q)$ 增加 $3(1-d)[L(\bar B)-L(B')]$，恰抵消正号 $L(B_i)$ 换成 $L(B')$ 时相对于算术平均的损失。$V_{\rm tot}$ 在换正号时不变，缩小 $B_0$ 后只减不增，$A_0+B_0$ 同理。最后 $M$ 随 $B_0$ 缩小而缩小，所以其逆的压缩只增不减。这证明比较引理。

<a id="s3"></a>

## 3　两个可直接检验的情形

**共同加权和。** 若 $a=0$，$C_i$ 都相同，取 $C=C_i$ 即有 $\bar R=R',\ \bar P=P'$。若 $a>0$，由
$V_i^{-1}=S_i/r+T_i/\ell,\ C_i=T_i/\ell$，存在 $\theta\ge-1$ 使
$$
                      V_i^{-1}+\theta C_i=G>0
$$
在三列相同。具体取 $\theta=b\ell/(ar)-1$。作共同合同使 $G=I$，精度按逆合同变化，$P_i$ 则按相似变化。全部比较可在此基下作出。

若 $\theta=0$，取 $C=\bar C$。此时 $\bar V=I$，$C\ge\bar B^{-1}$ 由取逆的算子凸性给出，$C<I$，$\bar P=P'$，且
$R'-\bar R=\frac13\sum (C_i-\bar C)^2\succeq0$。

若 $\theta\ne0$，用 $C=(I-\bar V^{-1})/\theta$。在 $V=V_i$ 上逐个有
$$
 \begin{aligned}
 C_i&=(I-V^{-1})/\theta,\qquad B_i=\theta\big[I+(V-I)^{-1}\big],\\
 P_i&=((1+\theta)I-V)/\theta,\qquad
 R_i=\frac{(2+\theta)I-V-(1+\theta)V^{-1}}{\theta^2}.              \tag{3}
 \end{aligned}
$$
$\theta>0$ 时 $I\prec V_i\prec (1+\theta)I$，$-1\le\theta<0$ 时 $(1+\theta)I\prec V_i\prec I$。平均后保留，所以 $0<C<\bar V^{-1}$。$B_i$ 的表达式在这两个区间各自算子凸，第二个区间把逆写成 $-(I-V)^{-1}$ 即可。$R_i$ 的表达式算子凹，因为 $1+\theta\ge0$。取逆凸性也可由正定块矩阵 $\left(\begin{smallmatrix}D&I\\I&D^{-1}\end{smallmatrix}\right)$ 的平均和 Schur 补直接得到。用 $\bar V$ 代入 (3)，因此 $B'\preceq\bar B,\ P'=\bar P,\ R'\succeq\bar R$。无需不同的 $V_i$ 互相交换。比较引理的 (2) 成立，右端非负。

**共同矩阵比值。** 条件 2 等价于 $C_iV_i$ 在三个正号槽都为一个矩阵 $D_0$，可按下面的次序直接计算
$$
       (C_iV_i)^{-1}=V_i^{-1}C_i^{-1}=I+(\ell/r)S_iT_i^{-1}.
$$
将 $\bar B$ 合同化为单位阵。此时 $V_i=B_iD_0$，故 $D_0=\bar V$ 是对称正定阵，且小于单位阵。由 $V_i$ 的对称性，每个 $B_i$ 与 $D_0$ 交换，但不同 $B_i$ 可以不交换。取 $C=I$，则
$$
 P'=\bar P,\quad R'=I-D_0,\quad
 \bar R=(I-D_0)\overline{B_i^{-1}}\succeq R',\qquad J_V=J_B .
$$
$L(\mathcal F)-L(\mathcal F')$ 至多为 $L(\bar R)-L(R')$，因为在一对有序正定矩阵上同时加同一个半正定矩阵只会缩小对数行列式之差。这给出上界 $L(\overline{B_i^{-1}})$。

取 $W=(I,I,I)^\top/\sqrt3$ 为块列，$W_\perp$ 为其正交补的一组标准正交基。令 $\mathcal B=\operatorname{diag}(B_1,B_2,B_3)$。Schur 补给出
$$
 L(\overline{B_i^{-1}})+\sum_{i>0}L(B_i)
                    = L(W_\perp^\top\mathcal B W_\perp)\le0.
$$
最后一步是因为右侧所取的 $2n$ 阶矩阵迹为 $2n$，特征值的几何平均至多一。故 $L(\overline{B_i^{-1}})\le J_B$，再次得到 (2)。

**不同块可以使用不同条件。** 在每个符合条件的块独立选 $C$，再拼成块对角阵。此时 $\bar P=P'$。尽管负号端可能混合各块，仍有
$$
 L(\mathcal F)-L(\mathcal F')\le
       \sum_\nu\ln\max(1,\lambda_\nu(\bar R,R')) ,                 \tag{4}
$$
其中 $\lambda_\nu$ 是广义特征值。把 $R'$ 合同化到单位阵，将 $\bar R$ 的特征值低于一的部分升到一，再对两者加同一个半正定矩阵即可。第一类分块右端贡献零，第二类至多贡献本块的 $J_B$。故 (2) 仍成立。

如果要在标量临界点取等，正号精度对必须全同。第一类块由正系数的两个严格凹性差额 $J_B,J_V$ 得到。第二类块由对比空间压缩的迹不等式取等得到。后一情形中 $W_\perp^\top\mathcal B W_\perp=I$，用仅在两槽取 $(z,-z)$ 的向量便知 $B_i+B_j=2I$，从而全部 $B_i=I$。其后直接用 1814 第 3 节的取等结论。对 $\beta_G$ 的严格性同样由 1810 的逐个标量严格比较给出，即使上确界可以由退化序列逼近。定理证毕。

<a id="s4"></a>

## 4　不要求精确关系的有限判据

还有一种检查不用假定 $\bar P=P'$。任取第二节允许的 $C$，写 $\Delta=\bar P-P'$，并取
$$
 H=\begin{pmatrix}
 \bar R+\Delta\bar V^{-1}\Delta^\top & \Delta\bar V^{-1/2}\\
 \bar V^{-1/2}\Delta^\top & I
 \end{pmatrix},\qquad
 H'=\begin{pmatrix}R'&0\\0&I\end{pmatrix}.
$$
**命题。** 若
$$
     \sum_\nu\ln\max(1,\lambda_\nu(H,H'))\le (1-d)J_B+dJ_V,          \tag{5}
$$
则同样有标量上界。若严格小于，则原对偶值严格低于改动后的对偶值。

**证明。** 令 $W=\bar V+V_0/3$，$z=W^{-1/2}(P'-P_0/3)^\top x$，$Q=\bar V^{1/2} W^{-1/2}$。有 $Q^\top Q\preceq I$。把 $x$ 线性送到
$$
  \big(x,\ Qz,\ (I-Q^\top Q)^{1/2}z,\ (R_0/3)^{1/2}x\big).
$$
在前两块用 $H$，其余块用单位阵，该二次型的拉回为 $\mathcal F/3$。事实上中间的模方项之和变为 $\|z+W^{-1/2}\Delta^\top x\|^2$。换成 $H'$ 时拉回恰为 $\mathcal F'/3$。因此 (2) 的左端至多为 (5) 的左端。可先将 $H'$ 化成单位阵，把另一边的特征值低于一的部分提升到一。再对同一子空间作正交压缩，压缩后的第 $j$ 大特征值至多为压缩前的第 $j$ 大值。结合第二节的引理即得结论。

此判据只看正号精度，允许负号端和交叉协方差任意。它是充分条件，未证明每组三对正定阵都能找到满足 (5) 的 $C$。

**严格范围中的有理例子。** 取
$$
 C_1=\frac1{20}\begin{pmatrix}4&1\\1&3\end{pmatrix},\quad
 C_2=\frac1{20}\begin{pmatrix}3&-1\\-1&5\end{pmatrix},\quad
 C_3=\frac1{20}\begin{pmatrix}5&0\\0&2\end{pmatrix}.
$$
先置 $V_i^*=(I-C_i)^{-1}$，$C=I-(\overline{V^*})^{-1}$。仅把 $V_1^*$ 加上
$10^{-4}\left(\begin{smallmatrix}1&1\\1&0\end{smallmatrix}\right)$，所得三列记为 $V_i$，保持 $C$ 不变。对 $\epsilon=10^{-3}$，有
$$
 \bar R+(1+\epsilon^{-1})\Delta\bar V^{-1}\Delta^\top
       \prec(1+\epsilon)R',\qquad
 (1+\epsilon)^4<\min\{\exp J_B,\exp J_V\}.
$$
第一式用 Schur 补给 $H\prec(1+\epsilon)H'$，第二式给 (5) 严格成立。两式只涉及有理数，随稿脚本逐主子式检验。此时 $S_1-S_2$ 和 $T_1-T_2$ 线性无关，且 $C_1 V_1\ne C_2 V_2$，所以前两种相等条件均失效。这是精度比较本身的例子，无须假定给定的六个边缘都能由一个共同平移实现。
