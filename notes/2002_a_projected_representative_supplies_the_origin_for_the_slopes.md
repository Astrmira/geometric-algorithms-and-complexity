# 2002　由投影代表选斜率原点，不需将真实方向放入编码

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [单项偏导](2001_one_derivative_constraint_with_an_unknown_common_slope_offset.md#main) · [矩阵束](1992_pivot_rows_of_a_matrix_pencil_without_a_singular_value_bound.md#main) · [扣除锚点](1999_removing_code_coordinates_paid_for_by_anchor_values.md#subtract) · [有限核验](../experiments/handbook_20261223/slope_origins_and_physical_derivatives.py) · [English proof](#english)

<a id="main"></a>

## 1　递增、递减两种比例都可以

采用 [2001](2001_one_derivative_constraint_with_an_unknown_common_slope_offset.md#main)。假定有 $c$ 个公共参数 $\theta$，按预选公式可由本标号及 $\theta$ 得到
$$
                            y_1=L_1a+w,\qquad |w|\asymp G .
$$
在此把 (2) 甲的容差 $G/4$ 取到小于 $|w|/2$，只须缩小该篇直接估值时用的常数。$H/G$ 从组到组按充分大倍率递增，或按充分大倍率递减。$r$ 仍是未知的公共实数。

**定理。** 若已取得 [2001](2001_one_derivative_constraint_with_an_unknown_common_slope_offset.md#main) 的两种估计，锚点下标满足
$$
                              m-2q+q_0\ge 2c+3,                      \tag{1}
$$
则在 [1978](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#main) 的局部构造内可以读 $G$ 至共同正单位及固定倍数。需要的附加子表费用指数任取 $p>m-1$，各个上界常数如 [1999](1999_removing_code_coordinates_paid_for_by_anchor_values.md#main)。特别地 $m\ge9(2c+3)-4$ 充分。无需给出 $r$ 或 $w$ 的符号。

<a id="origin"></a>

## 2　用另一个组的有限值

按 [1999 第 2 节](1999_removing_code_coordinates_paid_for_by_anchor_values.md#subtract) 处理直接读数分支，下面保留全部使用 [2001 式 (2)](2001_one_derivative_constraint_with_an_unknown_common_slope_offset.md#main) 乙的长序列。将 $H/G$ 最小一端的一个组留作辅助组，原锚点不变。设该组上 $H/G$ 的最大值为 $u>0$，取一份有固定正比例标号使用的 $\sigma$ 公式，比例可依赖此前表长。对投影列检验此式有合格值 $\sigma_0$ 满足
$$
                               |\sigma_0-r|\le C u.                 \tag{2}
$$
$C$ 取 2001 的上界。此式仅用 $a,\theta,(v_i)$ 和预选数据。检验允许以 $r,u$ 作系数。按 [1986 第 2 节](1986_derivatives_at_the_first_endpoint_as_anchor_equations.md#representatives) 再用一批投影代表。若无部达门槛，至少一位代表通过检验。枚举所有代表、公式和有限输出，**每个枚举值只依赖已付的实参数**。在选择足够的初始倍率后，每个工作标号上的 $H/G$ 都比 $u$ 大充分多，故在其中一份枚举中，同时有
$$
                            |\sigma-\sigma_0|\asymp H/G .           \tag{3}
$$
即便 $r$ 比全部 $H/G$ 大任意多倍，(3) 的常数仍不变。

## 3　用平移后的矩阵束

按 [1999 式 (3)](1999_removing_code_coordinates_paid_for_by_anchor_values.md#subtract) 扣除 $T_0$ 上的插值，仍以 $m'=m-q_0$ 表示剩余维数。第一分量精确给出 $\bar y_1=\bar L_1\bar a+w$。用 $N=(-\sigma,1)$ 作仿射测试，因第二系数为一，对插值误差的放大倍数也是一。得到 [1999 式 (5)](1999_removing_code_coordinates_paid_for_by_anchor_values.md#basis) 的两个不等式，第二式右侧换成 $H$。那一节的取基不需要 $\sigma$ 自身的模界。

取 $\widetilde V=V-\sigma_0 W$。与 $W$ 叠起后列满秩，且
$$
                     \|\widetilde V\bar a-(\sigma-\sigma_0)W\bar a\|_\infty
                          \le H .
$$
同一行号的 $W,V$ 共用倍率 $h'_i$，所以平移后每行方向仍只用未缩放行和 $\sigma_0$。设 $b_*=c+q-q_0+1$。按 (1)，$m'\ge2b_*+1$。这已经足以用 [1992 第 2 节](1992_pivot_rows_of_a_matrix_pencil_without_a_singular_value_bound.md#proof) 的主元证明。两类中的较大类至少有 $\lceil m'/2\rceil\ge b_*+1$ 个，其余论证逐式不变。

用 (3) 去掉有界个例外组，再由 [1999 第 4 节](1999_removing_code_coordinates_paid_for_by_anchor_values.md#code) 的编码得到 $|w|$。具体地，对隐变量使用 $\tilde a$ 的核坐标和 $\sigma-\sigma_0$，微分界成为
$$
              |dZ|\lesssim\frac{\epsilon}{|\sigma-\sigma_0|}
                                  \|dE\|_\infty,\qquad
                \|E\|_\infty\le H/|\ell|,\qquad
                           |Z|\asymp G/|\ell| .
$$
因此乘子误差是 $O(\epsilon |Z|)$。$\pi\bar a=0$ 的分支同样换用 (3)。总维数仍为 $m'-b_*+c+q=m-1$。辅助组只用一次投影代表的转移费用，先取足够小的门槛常数，再取分辨率即可。$\square$

---

<a id="english"></a>

## A projected representative supplies the origin for the slopes

Use Note 2001 and suppose a label and $c$ common parameters $\theta$ give $y_1=L_1a+w$, $|w|\asymp G$. Take the direct approximation tolerance there below $|w|/2$ by reducing the constant in that case. Assume $H/G$ grows or decreases by sufficiently large factors between groups.

**Theorem.** Given the two estimates in Note 2001 with $m-2q+q_0\ge2c+3$, one can read $G$ in the local framework of Note 1978 up to common units and bounded factors with additional cost exponent $p>m-1$. In particular $m\ge9(2c+3)-4$ suffices. Neither $r$ nor the sign of $w$ needs to be supplied.

**Proof.** The direct branch is handled as in Note 1999. Retain a long sequence in the second case of Note 2001. Reserve one group at the end with smallest $H/G$, keeping the same anchors. Write $u$ for its maximum ratio. Take a formula for $\sigma$ used by a positive proportion of this group, allowing dependence on the earlier list size. Test on the projection whether this formula has an eligible value $\sigma_0$ satisfying $|\sigma_0-r|\le C u$ for the constant in Note 2001. The test may use $r,u$ as coefficients. Transfer to another projection representative as in Note 1986, Section 2. Enumerate representatives, formulas and finite outputs. Every enumerated value uses only already paid real parameters. With sufficient separation one choice gives $|\sigma-\sigma_0|\asymp H/G$ simultaneously on all working labels, with factors independent of $r$.

Subtract the interpolation over $T_0$ as in Note 1999, leaving $m'=m-q_0$ coordinates and $\bar y_1=\bar L_1\bar a+w$. In the affine test $N=(-\sigma,1)$ the second coefficient is one, so the interpolation error is unchanged. The basis argument there gives (5) of Note 1999 with $H$ on the right of its second bound. It needs no size bound on $\sigma$.

Set $\widetilde V=V-\sigma_0 W$. Its stack with $W$ has full column rank and $\|\widetilde V\bar a-(\sigma-\sigma_0)W\bar a\|_\infty\le H$. For every row index the two original rows have the same multiplier, which cancels from the direction of the shifted row. Put $b_*=c+q-q_0+1$. The assumption yields $m'\ge2b_*+1$, enough in the proof of Note 1992 because the larger type has at least $\lceil m'/2\rceil\ge b_*+1$ pivots.

Discard the bounded number of exceptional groups and use Note 1999 with hidden scalar $\sigma-\sigma_0$. We have $|dZ|\lesssim\epsilon\|dE\|_\infty/|\sigma-\sigma_0|$, $\|E\|_\infty\le H/|\ell|$ and $|Z|\asymp G/|\ell|$. Thus the multiplier cost is $O(\epsilon |Z|)$. The case $\pi\bar a=0$ uses the same ratio bound. The total dimension is again $m'-b_*+c+q=m-1$. The auxiliary group costs only another transfer to projection representatives with a sufficiently small threshold factor followed by a large resolution. $\square$
