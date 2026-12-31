# 2429　末行上逐点预测第一步，成功的三步路数主幂至多为 $8/3$

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1899](1899_a_sixth_singular_moment_bound_for_strip_incidences_with_spaced_stars.md) · [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md) · [1902](1902_slicing_neighborhoods_of_low_degree_zero_sets.md) · [1916](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md) · [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md) · [有限核验](../experiments/handbook_20261223/moving_minors_implicit_flows_and_three_step_boxes.py)

<a id="main"></a>

<a id="s1"></a>

## 1　只需末行上的许多次局部检验

用 [2368 第 2 节](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2) 的实图。这里假定坐标有固定界，同行横距、共点斜率差至少 $1/m$，$\tau\le m^{-2}$，矩形关联上界有亚幂损失。不用矩形比例界，也不给任何额外读数。可允许长度 $1/m$ 区间内有 $m^{o(1)}$ 个参数，但以下仍要求不同邻行在共点处斜率差至少 $1/m$，且任意两条不同行共点至多 $m^{o(1)}$ 个。后一条在 $\tau=o(m^{-2})$ 且两端均有间距时自动成立。

固定一个点 $p$。对每个点 $r$，任给非零二元实低次式 $G_r$。数三步路
$$
                  p\longrightarrow i\longrightarrow q
                                    \longrightarrow j .
$$
把第一步斜率记为 $t=s_i$。若在末行 $j$ 上至少有 $m^{1-o(1)}$ 个点 $r$ 满足
$$
                  (s_j,t)\in N_{m^{-2}}Z(G_r),                        \tag{1}
$$
就计入这条路。点 $r$ 不必在早先的路径中出现。门槛中的亚幂损失须统一，检验曲线可以依赖起点。

记 $n_{pj}$ 为从 $p$ 到 $j$ 的全部三步路数，包括回退。要求 $\sum_j n_{pj}^2\le m^{3+o(1)}$，或所计路径对每条末行的重数至多 $m^{o(1)}$。前一条件在 [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md) 的子图上成立。

**定理。** 这样的三步路至多有
$$
                              m^{8/3+o(1)}                            \tag{2}
$$
条。计算的是路，允许同一末行出现多次。没有要求 $G_r$ 对给定斜率只有一个根。

<a id="s2"></a>

## 2　分格用实际经过的三个数

先去掉 $i=j$ 的至多 $m^{2+o(1)}$ 条路，以及 $q=p$ 的至多 $m^{2+o(1)}$ 条路。现在 $|t-s_j|\ge1/m$。

固定分辨率 $R$，$1\le R\le m$，在
$$
                          (t,x_q,s_j)
$$
的有界盒中按边长 $1/R$ 分格。每格至多有 $m^{o(1)}(m/R)^3$ 条路径，按三次实际选择逐项使用间距即可。对每个 $r$，只把 (1) 命中的路径格报给它。由旗误差，
$$
        (t-s_j)x_q=y_r-y_p+x_p t-x_r s_j+O(m^{-2}).
$$
将 $(s_j,t)$ 移到邻近零点 $(S,T)$，有 $|T-S|\ge 1/(2m)$。把 $x_q$ 移到
$$
                    \frac{y_r-y_p+x_pT-x_rS}{T-S}
$$
只移动 $O(1/m)$，因为可以先把原 $x_q$ 留在左边估计等式误差。所得三元组在固定维、亚幂复杂度的一维实半代数集上。它只遇 $m^{o(1)}R$ 个格子。沿原零集按三份坐标与网格面的大小比较分段，用 [1902 第 4 节](1902_slicing_neighborhoods_of_low_degree_zero_sets.md#signs)，切点及整段重合亦可把各网格平移少许或分别数，最后给相邻格留常数倍余量。故一个 $r$ 至多报 $m^{o(1)}R$ 个格。

<a id="s3"></a>

## 3　先处理同一末行的重复

若路径表本身对每条末行重数至多 $m^{o(1)}$，直接进入第 4 节。否则用平方和假设。对每个 $r$，将 $Z(G_r)$ 在固定稍大盒内分成亚幂个点、竖直段及关于第一坐标的单调光滑图。在每张图上再按导数的模是否大于 $m$ 分段，复杂度仍为亚幂。可用 [1902 第 2 节](1902_slicing_neighborhoods_of_low_degree_zero_sets.md#cad) 的固定维分解，亦可按各个不可约因子的一阶偏导符号和比例切分。竖直因子单列，其他因子的奇点和竖切点共亚幂个。

把点、竖直段和导数模大于 $m$ 的各段投向第一坐标，并向两端各扩大 $m^{-2}$。这些投影共亚幂个区间，每个长 $O(1/m)$，因为陡段单调且值域有界。每个 $r$ 因而只有亚幂个相接的 $j$ 落在例外区。对其余 $rj$，在每一光滑段内，$s_j$ 两侧 $m^{-2}$ 以内的纵坐标跨度至多 $2/m$。由起点处的斜率间距，(1) 只准许亚幂个 $i$。给定 $i\ne j$，$q$ 也只有亚幂个选法。

例外旗总数至多 $m^{3+o(1)}$，因此有至少原门槛一半例外见证的末行至多 $m^{2+o(1)}$ 条。由平方和假设及 Cauchy，抵达它们的路至多 $m^{5/2+o(1)}$ 条。这些路另计。其余路径都保有 $m^{1-o(1)}$ 个非例外见证。取一个固定的 $j$，每个非例外见证至多支持亚幂条路，见证至多 $m^{1+o(1)}$ 个。故这条末行被计入的次数至多为亚幂。

<a id="s4"></a>

## 4　把路径总数留在不等式两边

令 $L$ 为还在计数的路径数。对每格，令 $v$ 为该格中的路径数，$u$ 为给出至少一次见证的点数。重复末行只损失亚幂倍数。于是
$$
   \sum v=L,\qquad \max v\le m^{o(1)}(m/R)^3,\qquad
   \sum u\le m^{3+o(1)}R .
$$
用见证下界及矩形界，再对 $(uv)^{2/3}=u^{2/3}v^{1/3}v^{1/3}$ 用 Hölder，
$$
 \begin{aligned}
     m L&\le m^{o(1)}
           \left((m^3R)^{2/3}L^{1/3}\frac mR +m^3R+L\right),\\
       L&\le m^{o(1)}
           \left(m^3 R^{-1/2}+m^2 R\right).
 \end{aligned}
$$
取 $R=m^{2/3}$ 即得 (2)。$\square$

只要求全图 $\sum_{p,j} n_{pj}^2\le m^{6+o(1)}$ 时，逐起点取自己的曲线，总成功路数至多 $m^{17/3+o(1)}$。确实，第 3 节例外末行与起点的对数至多 $m^{5+o(1)}$，对全部对同时用 Cauchy 只得 $m^{11/2+o(1)}$ 条路，其余逐起点沿用第 4 节。全图平方和条件由 [1899](1899_a_sixth_singular_moment_bound_for_strip_incidences_with_spaced_stars.md) 的六次矩给出，或直接用 [1916](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md)。
