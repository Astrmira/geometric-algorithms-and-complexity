# 1262　由 $d-1$ 个标号直接指定一点，正比例的指定点落在同一小凸包内

2026-12-24 UTC · 手册第 2 问 · [窄档](1260_reading_each_adjacent_ratio_by_a_fixed_line_with_two_proportional_blocks.md#bins) · [双向抵消](1261_alternating_sides_and_monotone_gap_slopes_give_two_sided_cancellation.md#main) · [English proof](#english)

<a id="main"></a>

## 1　指定点只读标记和预给矩阵

沿用 [1261](1261_alternating_sides_and_monotone_gap_slopes_give_two_sided_cancellation.md#main)。另设 $A_i$ 子表的第 $i$ 个比值变化不超过 $1+1/H$ 倍，对其余比值无需窄档。对标记 $a=(a_1,\ldots,a_t)$ 定义
$$
            \alpha_i(a)=
            \frac{\prod_{l<i} r_l(a_l)}{u_{i-1}(a_i)},\qquad
            F_T(a)=\frac{\sum_{i=1}^t\alpha_i(a) a_i}
                          {\sum_{i=1}^t\alpha_i(a)} .                \tag{1}
$$
这里 $a_i$ 在 (1) 中是原仿射点，$u=Tv$ 也由原齐次列计算。

**定理 1。** 子表足够大时，有一个由间隔点与辅助点组成的 $O_d(1)$ 项集合 $W$，使至少一半的标记元组满足 $F_T(a)\in\operatorname{conv} W$。这些元组可取与 $W$ 无公共标号。$W$、间隔点、实际分组和窄档都不进入 (1)。

<a id="proof"></a>

## 2　每个间隔点只需很小的系数

由 1261 固定样本并考虑一个成功元组。投影行 $l$ 乘以
$$
                        D_l=\left(\prod_{j=1}^l r_j(a_j)\right)^{-1}
                             \quad (D_0=1).
$$
接着每一整列包括末坐标都乘以正数，令 $A_i$ 子表各列在第 $i-1$ 行等于一，$b_j$ 在第 $j$ 行等于一。标记的列乘数恰为 $\alpha_i(a)$。记投影后的标记列为 $x_i$。按相邻比值分离和窄档，使用最大坐标范数有

* $x_i$ 距 $e_{i-1}+e_i$ 至多 $1/H$。在这两行恰等于一。
* 第 $i$ 份辅助列的投影距 $e_{i-1}+e_i$ 至多 $2/H$。第 $i$ 行在 $[(1+1/H)^{-1},1+1/H]$ 内，其余非峰值行向外逐步至少缩小 $H$ 倍。
* 间隔列 $b_j$ 的投影距 $e_j$ 至多 $1/H$。

令 $A$ 为各 $x_i$ 的前 $t$ 行形成的方阵。理想阵是对角和次对角全一的下双对角阵，其逆及逆转置最大行和至多 $t$。扰动的最大行和与最大列和均至多 $t/H$，故实际逆及逆转置的最大行和至多 $2t$。

在这些坐标中把 $Y$ 的最后一个系数定为 $(-1)^t$。这是可行的，因为 $A$ 可逆。令 $Y_*=(1,-1,\ldots,(-1)^t)$。由 $Y_*$ 在标记列上的残差至多 $d/H$ 和逆转置估计，
$$
              \|Y-Y_*\|_\infty\le 2td/H,\qquad \|Y\|_\infty\le 2 .
$$
故间隔列的 $|Y|$ 至少 $1/2$。辅助列与相应标记投影距离至多 $3/H$，所以其 $|Y|$ 至多 $6d/H$。

将辅助列与间隔列以凸组合消去 $Y$，间隔列系数至多 $12d/H$。所得投影与 $x_i$ 相距至多 $30d/H$。由 1261 可选两份这样的凸组合，使 $Z$ 分别严格正、负。再凸组合到 $Z=0$。记所得齐次列为 $w_i$，它是归一辅助列和间隔列的非负组合，同时在归一标记列张成的线性空间中，投影仍距 $x_i$ 至多 $30d/H$。

<a id="sum"></a>

## 3　同时还原确定的系数

将 $w_i$ 在标记列基下的系数写成矩阵 $Q$ 的第 $i$ 列。用前 $t$ 行求解得
$$
                     \|Q-I\|_\infty
                     \le 2t\cdot t\cdot 30d/H<1/4 ,
$$
矩阵范数为最大行和。因此 $Q^{-1}{\bf1}$ 各项正。归一标记列之和恰为这些 $w_i$ 的正组合。还原公共行变换，得到
$$
                  \sum_i \alpha_i(a)\widehat a_i
                        \ \in\ \operatorname{cone}\{\widehat p:p\in W\}.
$$
原齐次列的首坐标为一，除以首坐标即得 (1) 在所述凸包内。$\square$

本证明没有把辅助列的末坐标当作小扰动。即使这一行极大，也先精确消去两个余坐标，然后只用投影行恢复系数。单独知道有某个交点，尚不足以指定 (1)。

<a id="english"></a>

## English proof

Use the setup of [1261](1261_alternating_sides_and_monotone_gap_slopes_give_two_sided_cancellation.md#main). For each sublist of $A_i$ assume only its own ratio $r_i$ varies by a factor at most $1+1/H$. For marks $a_i$ define (1) using the original affine points and $u=Tv$ computed on their original homogeneous columns. For sufficiently large sublists there is a set $W$ of $O_d(1)$ gaps and auxiliary labels such that at least half the mark tuples, disjoint from $W$, satisfy $F_T(a)\in\operatorname{conv} W$. Formula (1) needs only the marks and the prescribed matrix.

Fix the samples and a successful tuple of 1261. In projected coordinates multiply row $l$ by $D_l=(\prod_{j=1}^l r_j(a_j))^{-1}$ with $D_0=1$. Rescale entire columns including the last coordinate positively to make row $i-1$ equal one in group $A_i$ and row $j$ equal one on $b_j$. The column multiplier of mark $i$ is exactly $\alpha_i(a)$. Its projected column $x_i$ is within $1/H$ of $e_{i-1}+e_i$ in maximum norm, equal to one on both rows. Its auxiliary columns are within $2/H$ of that same ideal column. Their entry in row $i$ lies between $(1+1/H)^{-1}$ and $1+1/H$ and entries decrease outwards by factors of at least $H$. The projected gap columns are within $1/H$ of $e_j$.

Let $A$ be the first $t$ rows of the marked projected matrix. The ideal unit lower bidiagonal matrix has inverse and inverse transpose of maximum row sum at most $t$. Perturbations have maximum row and column sums at most $t/H$, so both actual inverse norms are at most $2t$. Normalize the last coefficient of $Y$ to $(-1)^t$, possible by invertibility. For $Y_*=(1,-1,\ldots,(-1)^t)$, residuals on the marks are at most $d/H$. Thus $\|Y-Y_*\|_\infty\le 2td/H$, $\|Y\|_\infty\le 2$. On each gap $|Y|\ge1/2$. Auxiliary columns differ in projection from the corresponding mark by at most $3/H$, so $|Y|\le6d/H$ there.

A convex combination killing $Y$ between an auxiliary column and a gap uses gap coefficient at most $12d/H$. Its projection is within $30d/H$ of $x_i$. By 1261 two such combinations have opposite strict signs of $Z$. Combine again to kill $Z$. The resulting column $w_i$ belongs both to the cone of the normalized auxiliary and gap columns and to the span of the normalized marks. Its projection is still within $30d/H$ of $x_i$.

Write the coefficients of the $w_i$ in the marked basis as the columns of $Q$. Solving with the first $t$ rows gives $\|Q-I\|_\infty\le 2t\cdot t\cdot 30d/H<1/4$ in maximum row sum. Hence $Q^{-1}{\bf1}$ is positive. The sum of normalized marked columns is a positive combination of the $w_i$. Undo the common row transformation to get $\sum_i\alpha_i(a)\widehat a_i$ in the cone of the original homogeneous columns of $W$. Dividing by its first coordinate proves (1) lies in the claimed hull. No bound on the last coordinate was used. $\square$
