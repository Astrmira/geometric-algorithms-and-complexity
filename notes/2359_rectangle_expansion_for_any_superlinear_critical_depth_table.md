# 2359　临界深度表的每个矩形都扩张，任意超线性主幂都适用

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md) · [1929](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md) · [2357](2357_all_edge_components_with_approximate_low_rank_at_both_ends.md) · [有限核验](../experiments/handbook_20261223/critical_rectangles_weights_and_vertical_prefixes.py)

<a id="main"></a>

<a id="s1"></a>

## 1　把两侧的损失写成同一个指数

令 $a>1$ 固定，$q=a/(a-1)$。取平面上的 $m^{a+o(1)}$ 个标号和同量级的行，每个点的行度、每行的点数至多 $m^{1+o(1)}$，闭半平面深度之和处处至多 $m^{1+o(1)}$。假设对任意点子集 $U$ 和整数 $k\le|U|$，命中 $U$ 的所有 $k$ 元子集的凸包只需
$$
                         m^{o(1)}(|U|/k)^q                          \tag{1}
$$
个点，误差一致。

* 若一般平面上极限主幂为 $q>1$，用 [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) 的第 4 项取表，(1) 由上极限定义成立。若参数 $|U|/k$ 有界，所需数也有界。
* 短横坐标的 $5/4$ 临界假设下，取 $a=5$ 和 [1929](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#main) 的表，(1) 正是该文第 3 节所用的子集上界。以下的估计也适用于 [2252](2252_batch_activation_of_early_rows_requires_cubically_many_batches.md#s1) 的早图。

有 $m^{a-x+o(1)}$ 个点的子集和 $m^{a-y+o(1)}$ 条行的子集，其间的旗数满足
$$
                 I\le m^{a+1-\max\{x,y,\kappa(x+y)\}+o(1)},
                              \qquad \kappa=\frac{a}{2a-1}.          \tag{2}
$$
这里 $0\le x,y\le a$。可以按子列取极限理解所有指数，因而对事后选取的矩形也有效。

**证明。** 前两项来自度数上界。令 $j$ 条行都至少含有 $k$ 个给定子集的点，在每条上只取 $k$ 点，深度和只会变小。用 [1816](1816_a_two_sided_depth_packing_test_for_planar_weak_nets.md#main) 的深度下界及 (1)，有
$$
                            jk\le m^{1+o(1)} (|U|/k)^q .
$$
这里用 (1) 时将门槛改为 $\lceil k/2\rceil$，只差常数。记 $k=m^{1-z+o(1)}$。将所选各行按相交人数的二次幂分档，每档贡献至多为
$$
                  m^{a+1+o(1)}\min(m^{-y-z},m^{-qx+qz}).
$$
两项分别取权 $q/(q+1)$ 和 $1/(q+1)$ 的几何平均，恰得 $m^{-\kappa(x+y)}$。档数只需 $O(\ln m)$，结论成立。

<a id="s2"></a>

## 2　切出一块后保住的规模

今后只假设两侧至多 $m^{a+o(1)}$ 个顶点、最大度 $m^{1+o(1)}$ 和 (2)。若某非空子图两侧最小度分别至少 $m^{1-\alpha-o(1)},m^{1-\beta-o(1)}$，则它的点、行、旗数至少为
$$
 \begin{split}
       n&\ge m^{a-(a-1)\alpha-a\beta-o(1)},\\
       l&\ge m^{a-a\alpha-(a-1)\beta-o(1)},\\
       I&\ge m^{a+1-a(\alpha+\beta)-o(1)} .                         \tag{3}
 \end{split}
$$
确实写 $n=m^{a-x+o(1)}, l=m^{a-y+o(1)}$，则
$$
                      \kappa(x+y)\le\min(x+\alpha,y+\beta).
$$
相加得 $x+y\le (2a-1)(\alpha+\beta)$。再用 $x\le(1-1/a)y+\beta/\kappa$ 及其对偶，解出 (3)。尤其两侧最小度都是 $m^{1-o(1)}$ 就要求两侧均有 $m^{a-o(1)}$ 个顶点。

<a id="s3"></a>

## 3　在边向量上看大小相同的成分

给任意满足 (2) 的子图，旗数至多 $m^{a+1-L+o(1)}$。每边向量满足 [2357](2357_all_edge_components_with_approximate_low_rank_at_both_ends.md#s1) 的近似低秩条件。取固定 $\eta>0$，先令每个顶点至多遇见 $m^\eta$ 类，再在各类内剥至左、右最小度 $m^{1-\alpha},m^{1-\beta}$。每个非空余类保持 [2357](2357_all_edge_components_with_approximate_low_rank_at_both_ends.md#s1) 的精度及固定维上界，由 (3) 这类总共至多
$$
                         m^{a(\alpha+\beta)-L+o(1)}                \tag{4}
$$
个。删旗数至多为 $m^\eta$ 乘两侧各自顶点数与该侧剥离门槛的乘积之和。特别在完整的临界规模上取 $\alpha=\beta=2\eta$，可只损失 $m^{-\eta+o(1)}$ 比例的旗，余下只须 $m^{4a\eta+o(1)}$ 份固定维空间。

使用 (2) 无须对原点作任何横向间距假设。下面若把这个估计用于一组具体的微分方程，局部逆矩阵的大小仍要核对。
