# 1799　三正号列平移目标在高斯附近的最优二阶常数

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [连续目标和最优高斯](1798_the_gaussian_threshold_is_unchanged_for_arbitrary_vector_blocks.md#main) · [共用映射](1699_a_common_linear_map_for_two_original_columns_and_their_translates.md#main) · [有理区间核验](../experiments/handbook_20261223/hermite_gap_and_commuting_gaussian_channels.py) · [English proof](#english)

<a id="main"></a>

在 [1798](1798_the_gaussian_threshold_is_unchanged_for_arbitrary_vector_blocks.md#main) 的整个参数区间 $1.94007\le\beta\le1.94008$，采用该篇 $r,l,c,k,\rho,\alpha,z$ 和目标 $\mathcal J_\beta$。以下在最优高斯坐标中给出所有维数一致的非高斯邻域，另见 [1800](1800_global_optimality_for_commuting_gaussian_observation_channels.md#main) 的大扰动结论。

## 1　正交坐标与精确差额

四个标准化的向量槽记作 $Y\in\mathbb R^4\otimes\mathbb R^m$。记 $e$ 和 $e'$ 为首末基向量，取中间二维平面上成 $120^\circ$ 的三个单位向量 $b_i$。令
$$
 a=(1+2\rho)/3,\quad x_i=\sqrt a\, e+\sqrt{1-a}\,b_i,\quad
 u=3\alpha\sqrt a\,e+\sqrt z\,e'.
$$
用行向量作用于槽指标，$X_i=x_i^\top Y,\ U=u^\top Y$。当 $Y$ 服从标准高斯 $\gamma$ 时，这就是 1798 式 (1) 的 $S_0=I$。置 $P_F=ee^\top,\ P_X=I-e'e'^\top$。把 $x_i,\ x_i-u,\ u$ 依次单位化得七个 $v_j$，令 $P_j=v_jv_j^\top$，对应的权 $w_j$ 依次为三个 $r$、三个 $l$、一个 $2r$。各投影作用于向量槽时都隐含与 $I_m$ 作张量积。则
$$
     \sum_j w_j P_j = H=\beta I-(\beta-c)P_X+kP_F
                  =\operatorname{diag}(1,c,c,\beta).                  \tag{1}
$$
事实上在标量高斯最优处对 $Y$ 的协方差作任意对称方向的一阶变分，两倍熵导数就是与各相应投影的迹配对。最优点在正定锥内部，故有 (1)。

记 $D_P$ 为 $PY$ 在投影像空间相对标准高斯的相对熵，$D=D_I$。当 $D<\infty$ 时二阶矩有限，这由相对熵变分式测试小正倍数的截断平方范数得到。所有投影的相对熵有限。对微分熵逐项减去高斯基准，尺度常数消去，二次矩由 (1) 消去，得到
$$
 \mathcal J_\beta(\gamma)-\mathcal J_\beta(Y)
 = D_{P_F}+c(D_{P_X}-D_{P_F})+\beta(D-D_{P_X})-\sum_j w_jD_{P_j}.       \tag{2}
$$
$\mathcal J_\beta(Y)$ 指用上述线性读数计算。在 $\beta=\beta_G$ 时 $\mathcal J_\beta(\gamma)=0$。

## 2　定理

设 $d\mu_Y=f\,d\gamma,\ g=f-1\in L^2(\gamma)$。对投影 $P$ 写 $g_P=\mathbb E_\gamma[g\mid PY]$。平移及公共线性变换是目标的对称性。为去掉这些方向，要求
$$
 \mathbb E Y=0,\qquad \sum_{i=1}^4 H_{ii}\,\mathbb E[Y_iY_i^\top]
                                    =(\mathrm{tr}\,H)I_m .          \tag{3}
$$
均值和二阶矩在 $\mu_Y$ 下计算。可先平移再对四块用同一可逆矩阵作此归一化，以下密度条件在归一化后检查。记
$$
     A(g)=\|g_{P_F}\|_2^2+c\|g_{P_X}-g_{P_F}\|_2^2
                            +\beta\|g-g_{P_X}\|_2^2 .
$$

**定理。** 对每个 $m\ge1$ 有最优不等式
$$
             \sum_j w_j\|g_{P_j}\|_2^2\le (r/c) A(g).               \tag{4}
$$
因而当 $0<L\le f\le M<\infty$ 时
$$
       \mathcal J_\beta(\gamma)-\mathcal J_\beta(Y)
                 \ \ge\ \tfrac12(1/M-r/(cL)) A(g).                \tag{5}
$$
特别地，只要 $M/L<c/r$，所有非恒定密度的目标都严格下降。整个参数区间 $c/r>1.08$。结论允许任意槽间及跨坐标依赖。

为得 (5)，对嵌套投影 $P\le Q$，两密度 $1+g_Q,1+g_P$ 都在 $[L,M]$。对 $t\ln t$ 作二阶展开，一次项积分为零，故 $D_Q-D_P$ 在 $\|g_Q-g_P\|_2^2/(2M)$ 与 $\|g_Q-g_P\|_2^2/(2L)$ 之间。代入 (2) 即可。

## 3　把任意维问题化为七阶矩阵

标准高斯的 $n$ 阶 Hermite 空间等距于对称 $n$ 次张量幂，条件期望对应 $P^{\otimes n}$。可直接用生成函数 $\exp(\langle t,Y\rangle-\|t\|^2/2)$ 看出。两生成函数的内积为 $\exp\langle t,s\rangle$，条件期望把 $t$ 换成 $Pt$。比较齐次项并极化即可。完备性由对所有生成函数正交时 $g\,d\gamma$ 的 Laplace 变换恒零得到，解析延拓后用 Fourier 变换唯一性。

把槽指标和块内指标分开，原张量空间嵌入 $(\mathbb R^4)^{\otimes n}\otimes(\mathbb R^m)^{\otimes n}$。所有算子在后因子上都是恒等。前因子上 $A$ 对应
$$
   T_n=\beta I-(\beta-c)P_X^{\otimes n}+kP_F^{\otimes n}.
$$
左端算子为七个向量 $\sqrt{w_j}\,v_j^{\otimes n}$ 的外积之和。用 $T_n^{-1/2}$ 作合同变换，则这七个变换后向量的 Gram 矩阵为
$$
 G_n(i,j)=\sqrt{w_iw_j}\,[V_{ij}^n/\beta+(1/c-1/\beta)B_{ij}^n
                                                  -(k/c)C_{ij}^n], \tag{6}
$$
其中 $V_{ij}=v_i^\top v_j,\ B_{ij}=v_i^\top P_Xv_j,\ C_{ij}=v_i^\top P_Fv_j$，幂是逐项幂。只需验证最大特征值不超过 $\lambda=r/c$，二阶要先限制方向。

零阶和一阶由归一化消失。二阶令 $E=\sum_{i=1}^4 e_i\otimes e_i$。由 (1)，$T_2 E=\sum_j w_jv_j^{\otimes2}$，故变换后 $T_2^{1/2}E$ 是特征值一的方向，范数平方为 $\sum_jw_j$。式 (3) 意味着变换后系数与这方向张量任意块内二阶张量正交，因其内积是用 $H$ 收缩的中心二阶矩差。对称性自动消掉块内反对称部分。将七向量投到此方向的正交补，Gram 矩阵变为
$$
              G_2-\frac{ss^\top}{\sum_j w_j},\qquad s_j=\sqrt{w_j}.  \tag{7}
$$

## 4　对阶数一致的估计

[有理核验](../experiments/handbook_20261223/hermite_gap_and_commuting_gaussian_channels.py)在 $\beta$ 的整个给定区间和 [1766](1766_the_optimal_gaussian_for_the_three_positive_columns.md#main) 的根区间 $[0.5414,0.5415]$ 上作外包。$\lambda I$ 分别减去 (7)、$G_3$ 和 $G_4$，按所给顺序的对称消元主元各自都大于 $0.30,0.15,0.09$。

设 $n\ge5$。前三行列组成的块恰为
$$
       \lambda[(1-\rho^n)I+(\rho^n-k a^n)\mathbf1\mathbf1^\top]
                         \ \preceq\ \lambda(1-\rho^n) I,
$$
这里 $a>\rho>0.54,\ ka^3>\rho^3$。右下四阶块去掉 (6) 的负半定项，再取前两项的绝对值行和，在五阶都小于 $0.60$，以后不会增大。交叉块 $R$ 的前三列每项绝对值至多
$$
    1.26(0.423)^n+0.78(0.159)^n<1.27(0.423)^n
$$
因为此处 $V_{ij}=B_{ij}$。末列 $V_{ij}=B_{ij}=C_{ij}$，每项绝对值小于 $0.501(0.438)^n$。由平方和界
$$
 \|R\|_{\rm op}^2<16(0.192)^n<0.92(0.54)^n\cdot0.32
                          <\lambda\rho^n(\lambda-0.60).
$$
中间的不等式五阶成立且比值递减。故 $\lambda I-G_n$ 的 Schur 补正定。所有阶相加给出 (4)。

最后取 $n\ge3$ 的标量方向 $x_1^{\otimes n}$，对应仅依赖一维读数的归一化 Hermite 多项式。左端趋于 $r$，右端的 $A$ 趋于 $c$，因为其他读数与 $x_1$ 的夹角余弦绝对值都小于一。对每个固定 $n$ 可以在保持 (3) 和积分为零的条件下用有界函数在 $L^2$ 中逼近。确实，约束由有限组线性无关多项式给出，固定一组其截断函数使配对矩阵可逆，再校正截断逼近的矩误差。把有界函数乘充分小的系数加到一，就得到满足条件的密度。因此 (4) 的常数对任意小的有界扰动也是最优的。$\square$

---

<a id="english"></a>

# A sharp dimension-free Hermite gap for the translation functional

Throughout the interval in [1798](1798_the_gaussian_threshold_is_unchanged_for_arbitrary_vector_blocks.md#main), use its notation for the objective and the optimal scalar parameters. Write $Y$ for the four standardized vector slots. Take the first and last unit vectors $e,e'$ in slot space and three unit vectors $b_i$ at mutual angles of $120^\circ$ in the middle plane. Put
$$
 a=(1+2\rho)/3,\quad x_i=\sqrt a\,e+\sqrt{1-a}\,b_i,\quad
 u=3\alpha\sqrt a\,e+\sqrt z\,e'.
$$
The readouts $X_i=x_i^\top Y,U=u^\top Y$ of a standard Gaussian give the optimizer with common covariance $I_m$. Write $P_F=ee^\top,P_X=I-e'e'^\top$, and let $P_j=v_jv_j^\top$ project onto the normalized vectors along $x_i,x_i-u,u$, in this order with weights $r,r,r,l,l,l,2r$. Tensor the projections implicitly with $I_m$. Stationarity in every scalar Gaussian covariance direction gives
$$
 \sum_j w_jP_j=H=\beta I-(\beta-c)P_X+kP_F=\operatorname{diag}(1,c,c,\beta).
$$
Indeed twice the corresponding entropy derivative is the trace pairing with the projection. Denote by $D_P$ the relative entropy of $PY$ against standard Gaussian measure on its image, $D=D_I<\infty$. Finiteness implies finite second moments by testing the entropy variational formula on small multiples of truncated squared norms. Subtracting Gaussian reference entropies cancels the scales and, by stationarity, the quadratic moments. Thus
$$
 \mathcal J_\beta(\gamma)-\mathcal J_\beta(Y)
 =D_{P_F}+c(D_{P_X}-D_{P_F})+\beta(D-D_{P_X})-\sum_j w_jD_{P_j}.
$$

**Theorem.** Suppose $f=d\mu_Y/d\gamma$, $g=f-1\in L^2(\gamma)$ and normalize by translation and a common invertible linear map so that
$$
 \mathbb EY=0,\qquad \sum_i H_{ii}\mathbb E Y_iY_i^\top=(\mathrm{tr}\,H)I_m .
$$
Test density assumptions in these coordinates. Write $g_P=\mathbb E_\gamma[g\mid PY]$. Then
$$
   \sum_j w_j\|g_{P_j}\|^2\le (r/c)A(g),\qquad
   A(g)=\|g_{P_F}\|^2+c\|g_{P_X}-g_{P_F}\|^2+\beta\|g-g_{P_X}\|^2 .
$$
The constant is sharp for each $m$. For $0<L\le f\le M<\infty$ the objective drops by at least $(1/M-r/(cL))A(g)/2$. In particular the drop is strict for every nonconstant density with $M/L<c/r$, where $c/r>1.08$. Indeed the relative entropy increment between nested projections is between $1/(2M)$ and $1/(2L)$ times the squared distance of the conditional densities by Taylor expansion of $t\ln t$ and conditional centering.

**Proof of the quadratic bound.** The degree $n$ Hermite space is isometric to symmetric tensors of order $n$, and conditioning acts by $P^{\otimes n}$. This follows by comparing homogeneous terms in the Gaussian exponential generating functions $\exp(\langle t,Y\rangle-\|t\|^2/2)$, whose inner products are $\exp\langle t,s\rangle$. Conditioning replaces $t$ by $Pt$. Completeness follows by analytic continuation of the Laplace transform and Fourier uniqueness.

Regroup the slot and within-slot tensor indices. The operators act trivially on the latter. On slot indices the quadratic form $A$ corresponds to $T_n=\beta I-(\beta-c)P_X^{\otimes n}+kP_F^{\otimes n}$. The competing form is a sum of outer products of $\sqrt{w_j}\,v_j^{\otimes n}$. After applying $T_n^{-1/2}$ to these vectors their Gram matrix is
$$
 G_n(i,j)=\sqrt{w_iw_j}\,[V_{ij}^n/\beta+(1/c-1/\beta)B_{ij}^n-(k/c)C_{ij}^n],
$$
where $V,B,C$ are their underlying unit-vector inner products through $I,P_X,P_F$ respectively. The powers are entrywise. The zeroth and first degrees vanish. In degree two let $E=\sum_i e_i\otimes e_i$. Then $T_2 E=\sum_j w_j v_j^{\otimes2}$. After the change of metric the coefficient is orthogonal to $T_2^{1/2}E$ tensored with arbitrary internal tensors, by the weighted covariance constraint and symmetry. Projecting the transformed vectors off this direction subtracts $ss^\top/\sum w_j$ from $G_2$, with $s_j=\sqrt{w_j}$.

Set $\lambda=r/c$. For degrees two through four the [interval calculation](../experiments/handbook_20261223/hermite_gap_and_commuting_gaussian_channels.py) gives successive elimination pivots above $0.30,0.15,0.09$ respectively for $\lambda I$ minus the appropriate Gram matrix, including the correction in degree two. It covers the entire parameter box, with the auxiliary root in $[0.5414,0.5415]$.

For $n\ge5$ the leading three by three block is
$$
 \lambda[(1-\rho^n)I+(\rho^n-ka^n)\mathbf1\mathbf1^\top]
            \preceq\lambda(1-\rho^n)I
$$
since $a>\rho>0.54$ and $ka^3>\rho^3$. On the last four indices drop the negative semidefinite term. The absolute row sum bound from the first two terms is below $0.60$ at degree five and decreases thereafter. In the cross block $R$, entries in its first three columns have modulus at most $1.26(0.423)^n+0.78(0.159)^n<1.27(0.423)^n$ since $V=B$ there. In its last column $V=B=C$, giving the bound $0.501(0.438)^n$. Hence
$$
 \|R\|_{\rm op}^2<16(0.192)^n<0.92(0.54)^n\cdot0.32<\lambda\rho^n(\lambda-0.60).
$$
The Schur complement gives the claim. Summing the degrees proves the estimate.

Finally take $x_1^{\otimes n}$ in one coordinate as $n\to\infty$. The two forms tend to $r$ and $c$ since all other inner products have modulus below one. Bounded functions satisfying the same finite moment constraints approximate these Hermite functions in $L^2$. To correct the moments after truncation, use a fixed family of truncated constraint polynomials with invertible pairing matrix, removing redundant constraints first. Adding small multiples to one gives admissible densities, proving sharpness. $\square$
