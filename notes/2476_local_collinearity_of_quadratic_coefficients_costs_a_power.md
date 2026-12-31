# 2476　抛物线系数在每点排成一条直线，任何可传回母图的块都要损失幂次

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1872](1872_exact_incidences_of_complex_perturbations_of_the_early_points_with_arbitrary_complex_lines.md) · [1873](1873_absolute_heights_for_balanced_complex_incidence_graphs_without_secant_orders.md) · [1882](1882_superpolynomial_realization_degree_from_orders_in_one_subpower_block.md) · [1891](1891_subpower_complex_drawing_counts_field_degrees_and_approximate_covers_at_all_critical_densities.md) · [2472](2472_three_internal_height_bands_for_a_quadratic_drawing.md) · [有限核验](../experiments/handbook_20261223/seven_motions_of_quadratic_incidence_drawings.py)

<a id="main"></a>

<a id="s1"></a>

## 1　所用的块

沿用 [2472 第 1 节](2472_three_internal_height_bands_for_a_quadratic_drawing.md#s1) 的原坐标、归一化和普通点。这里的 $\tau_0$ 是**原**早段最大原宽度。记原后段最小、最大宽度为 $h_0,H_0$，于是
$$
             \tau_0/h_0,\quad H_0 \le \exp(-m^{1-o(1)}) .
$$
按 [1872](1872_exact_incidences_of_complex_perturbations_of_the_early_points_with_arbitrary_complex_lines.md) 取原早段点的两两间距大于 $m^{-2}$。令 $T\to\infty,\ T\le m^{1+o(1)}$。取普通点及原早行组成的一块，两侧至多 $T^{3+o(1)}$ 个标号。要求从块中任意 $T^{3-o(1)}$ 个点出发，只用原早图的两邻居生成，经 $o(\log m)$ 轮能得到 $m^{3-o(1)}$ 个点。具体可以只用 [2477](2477_rational_recovery_of_quadratic_drawings_without_root_choices.md) 的那一列块，或取 $T=m$ 并且点数已够，直接用零轮。

把 $q_i$ 看成三维空间中的系数点。在每个普通点 $p$ 上任选一条仿射直线，数邻行的 $q_i$ 落在该直线上时的旗。**结论。** 这些旗的总数至多为 $T^{4-\delta}$，其中 $\delta>0$ 可按给定块序列选取。对 [2477](2477_rational_recovery_of_quadratic_drawings_without_root_choices.md) 同一列链中各层可以统一。以下反设有 $T^{4-o(1)}$ 面。

<a id="s2"></a>

## 2　共线先迫使一个二次项很小

在 [2472 第 1 节](2472_three_internal_height_bands_for_a_quadratic_drawing.md#s1) 的 $F_0$ 中扣掉纯 $X$ 项并缩放，写成
$$
            F=Y(u+vX+wY),\qquad u^2+v^2+w^2=1 .
$$
同步变换所有 $q_i$，不改变它们的共线性。每个 $q_i$ 和 $F(X,s_iX+b_i)$ 的系数差至多 $B\tau_0$。在普通点 $p$ 上，用以下两个仿射读数投影系数点，
$$
           \left(q_i'(x_p),\ [X^2]q_i\right)
                  =\left(F_X(x_p,y_p)+A(x_p,y_p)s_i,\
                                    v s_i+w s_i^2\right)+O(B\tau_0).
$$
若三条不同邻行的系数点共线，右侧三点的面积行列式模至多 $B\tau_0$。主项模为
$$
                     |A(x_p,y_p)w|\prod_{a<b}|s_a-s_b| .
$$
有一组三条，因为总数超过两倍点数。由普通性和斜率间距得 $|w|\le B\tau_0$。本篇仍以 $B$ 代表 $\exp(m^{o(1)})$。

现在将二元参数 $(s,b)$ 线性嵌入系数空间，取 $(u+vX)(sX+b)$。它有范数一致有界的线性左逆，由 $u^2+v^2\ge1/2$ 及紧性即可。用同一左逆投影全部 $q_i$，所得 $(s_i',b_i')$ 与 $(s_i,b_i)$ 之差至多 $B\tau_0$。每个点的所选共线组仍共线。删去组长小于二的点，对留下的每个点，由所选组中两条行的斜率差确定唯一的 $(x_p',y_p')$，使
$$
        y_p'=s_i'x_p'+b_i',\qquad
                   |x_p'-x_p|+|y_p'-y_p|\le B\tau_0               \tag{1}
$$
对整组成立。不同点仍互异。若不同标号投到了同一直线，可合成一条，每点所用的同组行不会因此合并，因为同点斜率相隔至少 $1/m$。故仍有 $T^{4-o(1)}$ 面不同精确旗。

<a id="s3"></a>

## 3　用块尺度控制域和高度，再到原尺度取七点

在这些实际精确旗上用 [1873](1873_absolute_heights_for_balanced_complex_incidence_graphs_without_secant_orders.md)、[1891](1891_subpower_complex_drawing_counts_field_degrees_and_approximate_covers_at_all_critical_densities.md) 的临界子图、绝对高度和域次数结论。它们适用于实点线的指定关联子图。取同一张临界子图，两侧都有 $T^{3+o(1)}$ 个标号，在某四点标架归一后有共同数域次数及最大绝对对数射影高度
$$
                                T^{o(1)}=m^{o(1)} .
$$
如果两侧原规模有次幂因子，可先把尺度取成两侧规模立方根的较大者，实点线关联界保证它是 $T^{1+o(1)}$。

从这批点出发按第 1 节生成。照 [1882 第 2 节](1882_superpolynomial_realization_degree_from_orders_in_one_subpower_block.md#propagate)，在实际坐标中从 (1) 的位置按原图连线求交，同时在归一坐标中作相同叉积。每步实际误差至多扩大 $m^{O(1)}$ 倍并加入 $m^{O(1)}\tau_0$。故全程误差至多 $B\tau_0<h_0/m^3$，每次所需的叉积都非零。绝对对数高度加一每轮只扩大固定倍，结束后仍为 $m^{o(1)}$，域不变。已不要求新位置满足其余关联。

在生成的 $m^{3-o(1)}$ 个点上用 [1872 第 1 节](1872_exact_incidences_of_complex_perturbations_of_the_early_points_with_arbitrary_complex_lines.md)，另选四点标架归一后得到三个点的非零行列式，模至多 $\exp(-m^{1-o(1)})$。它能在同时生成的数域坐标中由这七个点作固定次有理运算得到。取倒数计绝对高度，给定实嵌入下的负对数至多 $m^{o(1)}$，矛盾。因为反证允许逐表选择层号，所以对同时满足第 1 节生成要求的各层可统一。
