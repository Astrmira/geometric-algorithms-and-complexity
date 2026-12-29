# 2027　消元参数变化时的线性恒等式，独立坐标与矩曲线的解空间不同

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [两端消元](1975_eliminating_free_variables_along_a_flat_with_degree_independent_of_depth.md#translate) · [一阶变化](2012_large_independent_variations_after_fixing_one_row_of_the_elimination_matrix.md#main) · [同点乘积](2025_homogeneous_resultant_counterexamples_and_hyperbolic_cross_decoupling_at_one_endpoint.md#family) · [有限核验](../experiments/handbook_20261223/codimension_two_single_log_and_dimension_twenty_six.py) · [English proof](#english)

<a id="main"></a>

## 1　一列参数与两个端点

取 $m\ge3$，$U=U_m,\ T=U_{m-1}$，$U_i$ 为独立投影坐标。给两个已知线性式 $s,c$ 和偏移 $r$。将 [2025](2025_homogeneous_resultant_counterexamples_and_hyperbolic_cross_decoupling_at_one_endpoint.md#main) 的消元写成
$$
             A=U+uT,\qquad C=(1+w)T,\qquad
             F=A(Y_2-rY_1-c)-C(Y_1-s).
$$
这里 $b_1=1+u,\ b_2=r(1+u)+1+w$ 是消元矩阵中一列，可由 $T(y_1-s-z)+Uz,\ y_2-r y_1-c$ 对 $z$ 消元得到。设 $|u|,|w|<1/4$。参考参数 $u=w=0$，$L_1a=s,\ L_2a=rs+c$。取 $U,T>0,\ G>0,\ H=GT/U,\ z=-H,\ y_1=s+G-H,\ y_2=r y_1+c$。对所有 $u,w$，在标号端 $Y=y-Bz$ 有
$$
                 Y_1-s=G+uH,\qquad Y_2-rY_1-c=(1+w)H .
$$
由 $UH=TG$ 知 $F$ 恒为零。此处研究相同端点值的代数约束，不要求两端异号。

<a id="identity"></a>

## 2　独立坐标上的全部线性解

设 $X=L'_1a-s,\ Z=L'_2a-rL'_1a-c$ 为两个线性式。零端值不变的条件是
$$
                              AZ=CX .                               \tag{1}
$$
在独立变量的多项式环上，(1) 的全部解恰为
$$
                               X=\lambda A,\qquad Z=\lambda C         \tag{2}
$$
其中 $\lambda$ 为标量。因为 $A,C$ 是独立的线性式，互素，由 $A\mid CX$ 即得 $A\mid X$，次数给出 (2)。特别地，指定 $X=\lambda T$ 且 $\lambda\ne0$ 时，不存在这样的线性 $Z$。

记 $v=(a,z)^\top,\ \Lambda=[L\ B]$。在 (2) 上，参考斜率为 $\rho=r+T/U$，故
$$
  \begin{split}
    \Delta\Lambda_1 v&=\lambda(U+uT)-uH,\\
    (\Delta\Lambda_2-\rho\Delta\Lambda_1)v
                    &=(w-uT/U)(\lambda T-H).                       \tag{3}
  \end{split}
$$
这是保持两端测试值的一个实际参数族。例如固定 $u=0$，取非零且小的 $w,\lambda$，该法向位移除以 $H$ 的绝对值随 $U/G$ 无界增长。固定 $u,w$ 时，零端的线性解只有一个标量自由度。大位移本身不能推出许多独立方向。

<a id="curve"></a>

## 3　限制到矩曲线后如何多出方向

令 $U_i=t^{i-1}$，$1\le i\le m$。此时 $A=t^{m-2}(t+u)$，$C=(1+w)t^{m-2}$。在正 $t$ 的任一开区间上，(1) 等价于多项式恒等式
$$
                           (t+u) Z(t)=(1+w) X(t).
$$
两个未知多项式次数至多 $m-1$。其全部解为
$$
                 X(t)=(t+u)R(t),\qquad Z(t)=(1+w)R(t),
                                 \qquad \deg R\le m-2 .             \tag{4}
$$
相应解空间维数为 $m-1$。该结论在至少 $m+1$ 个不同正参数处取值时也成立，因为相减后次数至多 $m$。共用任意非零齐次因子不影响这个计算。

独立变量上 $U_{m-2}U_m-U_{m-1}^2$ 不是零多项式，在曲线上它为零。一般微扰不保留这种等式。事实上，在至少 $2m-1$ 个一般位置的投影标号处，固定 $u,w$ 后 (1) 已经只剩 (2)。取线性坐标使 $A,C$ 为前两坐标。全部 $AZ-CX$ 张成所有至少含一个前两坐标的二次单项式，维数为 $2m-1$。这些单项式在任一非空开集上独立，逐次选取评价点直至评价行张满，得一个非零的极大子式。故在任意给定的非空开乘积中均能找到满秩组，包括各标号任意小的独立微扰。

因此由 (4) 推到微扰邻域需要定量误差估计。即使有了 (4)，也还需证明所有新增对数微分约束、跨组幅度和相应预算条件。以上等式没有给出 [2026](2026_a_general_dimension_minus_three_upper_exponent_from_dimension_twenty_six.md#main) 的最优性，也没有证明必须给出消元矩阵的全部参数。$\square$

---

<a id="english"></a>

# Linear identities with a moving elimination column on independent coordinates and on a moment curve

Use the notation of Section 1 with $U=U_m,T=U_{m-1}$. The column $b_1=1+u,\ b_2=r(1+u)+1+w$ gives $A=U+uT,\ C=(1+w)T$ by eliminating $z$ from the indicated pair of physical tests. For $H=GT/U$ the terminal value stays zero since $Y_1-s=G+uH$ and $Y_2-rY_1-c=(1+w)H$. We study preservation of values here without a sign-change assumption.

For linear forms $X=L'_1a-s$ and $Z=L'_2a-rL'_1a-c$ the initial condition is $AZ=CX$. In a polynomial ring with independent coordinates, $A,C$ are relatively prime linear forms. Hence all solutions have $X=\lambda A,\ Z=\lambda C$ for a scalar $\lambda$. In particular a prescribed nonzero multiple of $T$ for $X$ is impossible. Substitution gives (3). At $u=0$ with small fixed nonzero $w,\lambda$, the absolute normal displacement divided by $H$ is unbounded as $U/G$ grows. The solution space at fixed $u,w$ still has dimension one.

With $U_i=t^{i-1}$ on the moment curve, cancellation of $t^{m-2}$ leaves $(t+u)Z=(1+w)X$ in one variable. The degree bounds give exactly (4), of dimension $m-1$. The same conclusion follows from $m+1$ distinct positive parameters since the difference has degree at most $m$.

In contrast, $2m-1$ generic independent evaluation points already give the one-dimensional solution space at fixed $u,w$. Taking $A,C$ as the first two coordinates, the image of $(X,Z)\mapsto AZ-CX$ is spanned by the $2m-1$ quadratic monomials involving at least one of these coordinates. They are linearly independent on every open set. A maximal evaluation minor is therefore a nonzero polynomial and cannot vanish on any nonempty open product. In particular the identities of the curve need not survive arbitrarily small independent perturbations. Quantitative control under perturbations and the additional logarithmic constraints are separate issues. These identities give no lower bound on the full parameter budget or optimality of the dimension threshold in [2026](2026_a_general_dimension_minus_three_upper_exponent_from_dimension_twenty_six.md#english). $\square$
