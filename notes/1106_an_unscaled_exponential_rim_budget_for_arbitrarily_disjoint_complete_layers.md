# 1106　任取互不重叠的完整上层，原边负担有不带逆 Ackermann 因子的指数矩

2026-12-23 UTC · [宽层](1084_averaging_the_rim_cost_over_every_internal_wall_of_a_wide_rectangle.md#main) · [实际顶点](1103_discarding_input_vertices_in_disjoint_pieces_of_a_true_roof.md#main) · [实际竖侧](1104_all_vertical_sides_have_constant_trace_dimension_even_across_unboundedly_many_folds.md#main) · [上沿交点](1105_a_single_physical_roof_hit_pays_all_complete_rectangles_containing_it.md#moment) · [切割费用](1086_cutting_arbitrary_disjoint_wide_roof_layers_at_the_target_cost.md#sum) · [English proof](#english)

<a id="main"></a>

## 1　不乘层高的同时估计

采用 1105 的完整矩形 $K$，上端下端同时取，$Y_K=[V_K,U]$，$x_K$ 为遇到闭层的原边标签数乘 $p$。只取高度至少二。允许看完全部原资料再取有限族 $\mathcal K$，只须 $Y_K$ 的**开部在实际空间两两不交**。原小格不重复是一个充分条件。

**定理 1。** 有绝对常数 $c>0$ 使
$$
                 \boxed{\displaystyle
     \mathbb E\sup_{\mathcal K}
            \sum_{K\in\mathcal K} x_K e^{c x_K}\le C N,\qquad
                        N=r^2+mp^3 .}                           \tag{1}
$$
没有限制各块的宽度和高度，也没有要求来自某个预定次序。对每个固定 $s\ge1$，$\sum_K x_K^s$ 亦满足同一量级的期望界。注意 (1) 中的前因子 $x_K$，它不控制零负担矩形的数目。

<a id="exit"></a>

## 2　每条原边向一头走

将下端翻转。层在投影内部严格正厚。确实四角图在每个蓝端等于上沿，在两条红侧内部因上沿至少有一个严格折点而严格较低。在四角图的每个仿射三角形上，上沿减下图凹且非负，若有内点取零就恒等于零，与一条红侧上严格正相矛盾。在内对角线上若相等，则沿对角线从一头到另一头为同一仿射式，但它横过至少一道严格折线，亦矛盾。普通单位内部的任意真实点，在紧贴该点的本端都有开体积。因此同端两只所取矩形不能在同一只原单位上重叠。

记 $v_K$ 为在 $Y_K^\circ$ 内有原顶点的标签数乘 $p$，$u_K$ 为 1105 式 (4) 的上沿交点量。对两张红侧，记 $z_{K,1},z_{K,2}$ 为 1104 的横交点量。逐样本有
$$
                x_K\le v_K+u_K+z_{K,1}+z_{K,2}.                \tag{2}
$$
给一条遇层的原边。标记边已由闭层回避排除。一般位置下非标记边若遇闭层，可以取一次开命中，或已经有上沿、红侧横交。具体说，给定 $L$ 的所有有限候选，其他原边不碰其棱、不沿其面，原顶点也不碰其边界。这些条件可对所有可能的定义标签同时施加。由开命中出发，沿该原边选一向，使原边高度减去 $V_K$ 不降，这是直线上的凸函数。直到实际顶点、上沿或外围，差始终严格为正。蓝端两图相等，只剩 (2) 所列出口。遇四角图的内对角线不必改向。

<a id="sum"></a>

## 3　三处的费用分开取

上沿项直接用 1105 式 (4)，重数一。红侧处下图为两端连线，上图是连续取低者的真折线。两者之间没有真片，见 1071 引理 2 对真空隙的核对。实际标记原边也不能横入。相对开侧都在标记原边的竖平面中，在同一平面同一入内侧不能有开重叠。若有，取一处严格在上下之间的点，向内微移就使两只层的开部相交。即便整层不是凸体也成立。故 1104 的证明给
$$
         \mathbb E\sup\sum_{K,j} z_{K,j}e^{c_0 z_{K,j}}=O(r^2).
$$
对顶点项，1103 第 2 节的尾界给某个 $c_1>0$ 使 $\mathbb E e^{c_1 V}=O(1+r)$。确实把尾界与一取小，在充分大的 $C_0\log(2+r)$ 截断，再取 $c_1$ 足够小。因 $\sum_K v_K\le3r$，这些项的相同指数和亦为 $O(r^2)$。

按 (2) 及 $y\mapsto ye^{cy}$ 的凸增性，用四项各自的指数率的最小值除以四，即得 (1)。$\square$

<a id="consequence"></a>

## 4　代回任意高度的体积估计

设 $b_K\ge0$ 是随所选矩形给出的另一份费用，$s\ge0$ 固定。由 (1)，有
$$
   \mathbb E\sum_K b_K(1+x_K)^s
        \le C_s\left[N+\mathbb E\sum_K b_K
                       (1+\log(1+b_K))^s\right].                \tag{3}
$$
按 $x_K\le C_s'(1+\log(1+b_K))$ 及其补集分开，后者逐项用 $C_s x_K e^{c x_K}$。例如 1086 的整层费用中，可把 $(h_K+f_K)(1+x_K)^2$ 改为 $(h_K+f_K)(1+\log(1+h_K+f_K))^2$，另加全局 $O(N)$。它可与原来的宽度估计分别用于不同子族。

还有一个不必给层高加对数的情形。若同时要给互不重叠的常面数子体付原边平方费，每只层只产生有界只子体，则这部分费用本身已经是 $O(N)$。未处理的是同一只层在不同阶段的重复使用，以及真实贯穿对和非真面接触数。把一族嵌套的 $Y_K$ 直接当成开部不交会错误地省去这些项。

<a id="english"></a>

## English proof

Complete layers of height at least two have positive thickness in the open projection, by strict folds on the red sides, concavity on each lower triangle, and a fold across the inner diagonal. Interior-disjointness therefore prevents any repetition of an original unit on the same end.

From an interior edge hit follow the edge in a direction where its height minus the concave lower graph is nondecreasing. It reaches an input vertex, the actual roof, or an outer red side. Blue ends have zero thickness. Genericity for the finite candidate family handles closed contacts. This proves (2). Roof exits have a simultaneous exponential budget by Note 1105. Pay the two red sides in each wall plane using Note 1104, separating the two inward directions. For input vertices the maximum has an exponential tail above $C\log(2+r)$ by Note 1103 and the total scaled mass is at most $3r$. Convexity proves (1). The logarithmic threshold in (3) absorbs every larger load into (1). Only the unmultiplied rim moment is asserted.
