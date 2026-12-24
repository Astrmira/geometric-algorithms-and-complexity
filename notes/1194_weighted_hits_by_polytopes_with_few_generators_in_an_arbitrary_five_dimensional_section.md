# 1194　五维加权穿越可以直接测试少量点的凸包

2026-12-24 UTC · [按顶点数的规模](1186_a_near_linear_size_filling_with_sublinear_line_cost_in_the_number_of_facets_in_dimension_five.md#main) · [平面权重](1187_a_weighted_core_for_plane_sections_and_a_finite_distribution_of_fillings_in_dimension_five.md#weights) · [English proof](#english)

<a id="main"></a>

## 1　测试对象换成小凸包

给定有 $v$ 个顶点、$h$ 张面的满维有界简单五维多胞体 $B$。一份填充对闭凸集 $S\subseteq B$ 的开穿越数，是内部遇到 $S$ 的满维单形数。称 $S$ 是 $b$ 点测试，如果它是至多 $b$ 个点的凸包。允许低维、单点、边界接触。记 $\theta=1/100$。

**定理 1。** 给定 $0<\eta<\theta/8$。有一个有限分布，逐份满足 [式 (1)](1187_a_weighted_core_for_plane_sections_and_a_finite_distribution_of_fillings_in_dimension_five.md#main) 的规模和任意直线界，同时对每个 $b\ge1$、每个 $b$ 点测试有
$$
           \boxed{\mathbb E b_{\mathcal D}(S)
                         \le C_\eta b h^{2-\theta/2}.}            \tag{1}
$$
分布可以不预先固定 $b$。

<a id="proof"></a>

## 2　把测试的权重除以它的点数

若 $v\le h^{3/2}$，所有测试由总数控制。否则用 1187 第 2–4 节的有限候选表。考察任意有限组带标号的测试 $(S_i,b_i)$ 和概率权重 $w_i$。目标改为控制
$$
                         \sum_i (w_i/b_i)b_{\mathcal D}(S_i).
$$
用原顶点中的至多 $6b_i$ 个代表点覆盖 $S_i$ 的生成点，即使每个生成点都在代表点的凸包中。仍将 $w_i$ 平均分给这些代表点，得到概率 $\nu$。对任一开半空间 $A$，
$$
                      \sum_{S_i\cap A\ne\varnothing} w_i/b_i
                                            \le 6\nu(A).
$$
于是取漏掉样本的开正侧，每只外层单形所能产生的总权重至多 $6 h^{-\theta}$。1187 的中心和外层总量原样适用，得到目标和至多 $C_\eta h^{2-\theta/2}$。使用同一有限候选表是因为每个样本依然取自 $B$ 的原顶点，所有中心可以预先列出。

最后取有限极小极大。虽然分母可任意大，但未归一化的整数穿越向量只有有限种。对同一向量只保留实现它的最小正整数 $b_i$，这一行逐坐标支配其他行。因而仍只需有限矩阵。$\square$

<a id="english"></a>

## English proof

The distribution of Note 1187 can be chosen to bound hits by every hull of at most $b$ points, with right side $C_\eta b h^{2-\theta/2}$. Normalize the row of such a test by $b$. Spread its original mass uniformly over at most $6b$ original vertices whose hull contains the test. The normalized mass meeting an open halfspace is at most six times the resulting vertex mass there. The same net and shell construction applies. Across the finite candidate list keep only the smallest denominator realizing each integer visit vector. These finitely many normalized rows suffice for minimax.
