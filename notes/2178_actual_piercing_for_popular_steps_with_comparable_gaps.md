# 2178　常见方向的等差行，实际横截只比分层装填多一个双重对数

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [295](295_speed_levels_without_a_common_step.md) · [1824](1824_projective_tangents_of_bounded_height_on_curves_in_arbitrary_dimension.md) · [1825](1825_direction_compression_by_entropy_with_holes_and_unrelated_row_clocks.md) · [1826](1826_the_sharp_depth_packing_limit_for_popular_directions_with_polynomial_clocks.md) · [2177](2177_selecting_one_label_between_two_inner_chord_endpoints.md) · [有限核验](../experiments/handbook_20261223/inner_chords_and_colors_for_rational_steps.py)

<a id="main"></a>

<a id="s1"></a>

## 1　允许大量同高度方向

在共同有界次有理映射的完整等差列上，[295](295_speed_levels_without_a_common_step.md) 已有以下对数量级。这里用逐点的一、二阶数据，允许各行另外画曲线和改变时差。

用 [1826](1826_the_sharp_depth_packing_limit_for_popular_directions_with_polynomial_clocks.md) 的点表。源空间任意维，有 $N$ 个不同标号和各自的平面像。取
$$
                  R=2N/q,\qquad s=1+\frac{\ln N}{\delta\ln q}.
$$
每行的源点为 $P_0+t v_i$，有 $q\ge2$ 项，这里 $v_i$ **包含速度大小**。要求每个 $v_i$ 有一批标号不交的行覆盖至少 $\delta N$ 个标号，$0<\delta\le1$。

先取完整等差行 $t=0,\ldots,q-1$。每行在整个参数区间内画一条经过这些像点的 $C^2$ 曲线 $(x(t),y(t))$。在各标号 $p$，速度和加速度为 $L_p v_i,Q_p(v_i)$，前者线性，后者齐次二次。各行的 $x'$ 和把像写成图像 $y=g(x)$ 后的 $g''$ 均处处非零，二者绝对值的最大最小比在本行均至多 $C$。这些条件正是 [1826 第一节](1826_the_sharp_depth_packing_limit_for_popular_directions_with_polynomial_clocks.md#main) 的逐点兼容和行内比较。

令 $\tau$ 是刺中每行**每个至少半行的子集的像凸包**所需的最少平面点数。则
$$
             \boxed{\quad \tau\ll_C R\min\{q,s^4\ln^2(2s q)\} .\quad} \tag{1}
$$
仍可逐行取整数时刻，允许相邻时差在 $[b_E,C_1 b_E]$，其中 $1\le b_E\le q^a$，$a\ge0$ 固定。此时常数还依赖 $a,C_1$。

特别地，取固定覆盖率下限和 $q\le R^A$，$A$ 固定，则
$$
                   \tau\ll R\,\frac{\ln^4(2R)}{\ln^2\ln(4R)} .       \tag{2}
$$
[1826](1826_the_sharp_depth_packing_limit_for_popular_directions_with_polynomial_clocks.md) 的深度装填紧阶分母为三次双重对数。式 (2) 允许实际选点时只多一次双重对数。

<a id="s2"></a>

## 2　横向间距和行列式分别分档

下面连同时差可变的版本证明。小的 $q$ 直接用全表。把起点移至行首，所有整数时刻均不超过 $M=\lceil C_1q^{1+a}\rceil$。由 [1825](1825_direction_compression_by_entropy_with_holes_and_unrelated_row_clocks.md) 定理 1，有矩阵 $U$，列数 $l\le 2s$，以及整数 $n_i,w_i$ 使
$$
              n_i v_i=U w_i,\qquad
              1\le|n_i|\le8M,\quad \|w_i\|_\infty\le8M .
$$
不要求 $U$ 的列线性无关。记
$$
        A_p(v)=(L_p v)_x,\qquad D_p(v)=\det(L_p v,Q_p(v)).
$$
固定标号 $p$，在经过它的各行上，以下两个读数所占的二进档数分别至多
$$
 \begin{array}{c|c}
        b_E |A_p(v_i)|       & O(s\ln(2s q))\\
        b_E^3 |D_p(v_i)|     & O(s^3\ln(2s q)).
 \end{array}                                                       \tag{3}
$$
这里和以下常数可依赖 $a,C_1$。事实上先代入 $U w_i$，读数是 $O(s)$ 或 $O(s^3)$ 个有界整数的实线性形式，整数大小为 $O(M^3)$。[1824 第三节](1824_projective_tangents_of_bounded_height_on_curves_in_arbitrary_dimension.md) 的互异和计数把非零绝对值放入 $O(s)$ 或 $O(s^3)$ 个对数长度 $O(\ln(2s q))$ 的区间。再乘 $(b_E/|n_i|)$ 或其三次幂只须把各区间加宽同阶长度。这个论证不把两份档数中各自的对数再乘一次。

<a id="s3"></a>

## 3　整个平面共用同一组竖线

在一行上，$g''(x_p)=D_p(v_i)/A_p(v_i)^3$。两次横距换回名次差，二阶插值给出 [2177 式 (1)](2177_selecting_one_label_between_two_inner_chord_endpoints.md#s1)，其中
$$
             e_p=(0,1),\qquad B_{pE}=b_E^2|D_p(v_i)/A_p(v_i)|.
$$
确切地说，弦的竖距等于某个中间横坐标处 $|g''|/2$ 乘两段横距的积。两段横距除以对应的名次差后，都在 $b_E|A_p(v_i)|[C^{-1},CC_1]$ 内。符号由 $g''$ 给出。

各行依本行最小相邻横距所在的二进档 $u$ 分类。同行所有横距增量的绝对值都在 $[2^u,2CC_1\,2^u]$ 中。第一行 (3) 说明每个标号仅涉及 $O_C(s\ln(2s q))$ 个类别。固定类别，$b_E|A_p(v_i)|$ 与 $2^u$ 相差有界倍数，由第二行 (3) 及
$$
                  B_{pE}=\frac{b_E^3|D_p(v_i)|}{b_E|A_p(v_i)|}
$$
可知每个标号仅需 $O_C(s^3\ln(2s q))$ 个高度档。按 [2177 第二节](2177_selecting_one_label_between_two_inner_chord_endpoints.md#s2) 在各类用平面横坐标作键，同一类的全部行共用平移过的等距竖线。该篇式 (4) 就给出 (1)。

对 (2)，$q\le\ln(2R)$ 时取全表，否则 $s\ll_{\delta,A}\ln(2R)/\ln q$，且 $\ln(2s q)=O_{\delta,A}(\ln q)$。证毕。

本篇用的是最大时差和最小时差相差常数倍。仅有时刻总跨度的多项式上界时，[1826](1826_the_sharp_depth_packing_limit_for_popular_directions_with_polynomial_clocks.md) 仍能控制装填，而这里逐行选中一个内弦位置的证明不再适用。
