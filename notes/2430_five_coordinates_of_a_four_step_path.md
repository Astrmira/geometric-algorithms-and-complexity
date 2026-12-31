# 2430　带着额外读数走到第四步，起点自选的五元式至多命中 $m^{20/3+o(1)}$ 条路

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md) · [1899](1899_a_sixth_singular_moment_bound_for_strip_incidences_with_spaced_stars.md) · [2423](2423_a_single_excess_direction_is_a_fourth_independent_coordinate.md) · [2427](2427_one_tangent_adds_a_fifth_independent_coordinate.md) · [2429](2429_three_step_paths_detected_at_the_last_line.md) · [有限核验](../experiments/handbook_20261223/moving_minors_implicit_flows_and_three_step_boxes.py)

<a id="main"></a>

<a id="s1"></a>

## 1　把第一步也交给检验

在 [2427](2427_one_tangent_adds_a_fifth_independent_coordinate.md#s1) 的额外读数假设上，再要求 [2429](2429_three_step_paths_detected_at_the_last_line.md#s1) 的固定坐标界、两端 $1/m$ 间距及全图六步闭游走数至多 $m^{6+o(1)}$。后者在这些间距和原有指数精度下已由 [1899](1899_a_sixth_singular_moment_bound_for_strip_incidences_with_spaced_stars.md) 给出。

取固定 $\theta<\beta<\rho$。每个起点 $p$ 自选最大系数模为一的非零复五元式 $H_p$，次数统一为 $m^{o(1)}$。对四步路
$$
                 p\longrightarrow i\longrightarrow q
                    \longrightarrow j\longrightarrow r
$$
检验
$$
               |H_p(x_r,y_r,s_j,w_{rj},s_i)|\le e^{-m^\beta}.        \tag{1}
$$
**结论。** 计入重数，至多有 $m^{20/3+o(1)}$ 条路命中。全图路径有 $m^{7+o(1)}$ 条。若固定起点本身满足 [2429](2429_three_step_paths_detected_at_the_last_line.md#s1) 的三步平方和条件，则该起点至多有 $m^{11/3+o(1)}$ 条路命中。也有交换两端的版本。

<a id="s2"></a>

## 2　先把最后一次命中扩到整行

取 $\theta<\lambda<\mu<\beta$。记统一次数上限为 $n$。固定三步路，若命中的 $r$ 不超过 $n(1+d)$ 个，则这种路合计只给出 $m^{6+o(1)}$ 次四步命中。否则令 $t=s_i$，对
$$
               H_p(X,s_jX+b_j,s_j,D_j(X),t)
$$
插值。由横距和两类误差，系数模至多 $e^{-m^\beta/2}$。因此对 $j$ 上全部 $r$ 都有
$$
                    |H_p(x_r,y_r,s_j,A_r(s_j),t)|\le e^{-m^\mu}.    \tag{2}
$$

固定 $p$，把 $H_p$ 按最后一项的幂展开，取一个最大系数模为一的四元系数 $F_p$。称 $rj$ 对该起点为例外，若
$$
                   |F_p(x_r,y_r,s_j,A_r(s_j))|<e^{-m^\lambda}.
$$
由 [2423](2423_a_single_excess_direction_is_a_fourth_independent_coordinate.md#s1) 用稍小的固定指数，这样的末旗至多 $m^{3+o(1)}$ 面。故有一半或更多邻居例外的 $j$ 至多 $m^{2+o(1)}$ 条。用三步平方和，这些末行对固定合格起点至多给出 $m^{5/2+o(1)}$ 条三步路。只给全图平方和时，对全部起点与例外末行的对用 Cauchy，至多 $m^{11/2+o(1)}$ 条三步路。再乘最后一步的 $m^{1+o(1)}$ 种选择都够。

<a id="s3"></a>

## 3　每个末点一条曲线

对剩下的三步路，至少半条末行的 $r$ 都非例外。对这些位置，代入
$$
                      (S,T)\longmapsto H_p(x_r,y_r,S,A_r(S),T).
$$
当 $S=s_j$ 时，此式关于 $T$ 至少有一个系数模不小于 $e^{-m^\lambda}$，而在 $t$ 处有 (2)。按 [1896 第 2 节](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md)，$t$ 距某复根的实部至多 $m^{-2}$。把代入后恒零的纤维去掉，所有复根实部随 $S$ 给出有限值半代数图，落在一条非零二元实低次方程上。该方程只按 $p,r$ 选取。没有非例外命中时可取常数一。

由 [2429](2429_three_step_paths_detected_at_the_last_line.md#s4)，固定合格起点的成功三步路至多 $m^{8/3+o(1)}$ 条，只给全图平方和时各起点合计至多 $m^{17/3+o(1)}$ 条。乘最后一步的度数即得结论。对偶用 $-b=sx-y+O(\tau)$ 作代换即可。$\square$

因此若要从沿路径外推的公式排除额外读数，只需在 $m^{20/3+\epsilon}$ 条四步路上得到 (1)，其中 $\epsilon>0$ 固定。这个结论仍以额外读数存在为假设。
