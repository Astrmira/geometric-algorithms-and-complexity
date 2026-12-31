# 2197　把两份共点行记录拼在同一条末行上

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) · [1916](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md) · [有限核验](../experiments/handbook_20261223/an_order_cut_and_two_records_with_the_same_terminal_line.py)

<a id="main"></a>

<a id="s1"></a>

## 1　固定一条行后还剩多少旗

在 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的早图取 $m^{5-o(1)}$ 份记录
$$
                       (i,p,j),\qquad i\ne j ,
$$
其中两行都过点 $p$，过点均指图中的指定旗。允许先任意重排两个位置并去重，至多损失因子二。以下只认排好后的顺序。

**引理。** 有固定的一条行 $i$，使 $m^{4-o(1)}$ 面不同的旗 $(q,k)$ 都能找到 $p\ne q$ 和行 $j$，有以下两份记录同时在表中，
$$
                           (i,p,j),\qquad(k,q,j).                   \tag{1}
$$
两侧交换也成立。这里不要求记录表由某张旗子图诱导。

**证明。** 以第二个行位置 $j$ 分组，组内有序配对。由 Cauchy 一共有至少 $m^{7-o(1)}$ 对。固定第一份后，第二份沿用同一个点的可能性至多 $m^{1+o(1)}$ 种，故要求 $p\ne q$ 仍有同一主幂。

写 $d(i,q,k)$ 为这样的配对数。对固定的 $i,q$，记 $n_{iq}$ 为三步游走数。给定 $k$ 后有 $d(i,q,k)\le n_{iq}$。所以
$$
        \sum_{i,q,k}d(i,q,k)^2\le m^{1+o(1)}\sum_{i,q} n_{iq}^2
                              \le m^{7+o(1)}
$$
最后用 [1916](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md) 的六步闭游走界。再用 Cauchy，有 $m^{7-o(1)}$ 个不同的 $(i,q,k)$，固定第一个位置即可。

<a id="s2"></a>

## 2　多出来的标记可以跟着末行走

若每个 $j$ 还带至多 $m^{o(1)}$ 个颜色，每份记录在该处选一个颜色，只配相同颜色也成立。按 $(j,\text{颜色})$ 分组，组数仍是 $m^{3+o(1)}$。只要每份有序记录的颜色固定，上述游走数的上界不变。

同一计数还允许第一、第二份记录来自不同表。此时直接要求共有至少 $m^{7-o(1)}$ 对在 $j$ 及颜色上匹配，两表各自至多给一份有序记录指定一个颜色。
