# 2129　三步路两端可分别查三项和任意固定多项，仍有固定幂的损失

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1919](1919_one_extra_path_coordinate_per_edge_of_every_fixed_simple_bipartite_graph.md) · [2115](2115_one_private_real_against_four_on_a_three_step_path.md) · [2116](2116_replacing_two_unbounded_private_reals_by_observed_path_coordinates.md) · [2125](2125_one_private_entry_against_any_fixed_number_on_a_three_step_path.md) · [2128](2128_one_independent_terminal_mark_for_each_step_of_a_path.md) · [有限核验](../experiments/handbook_20261223/terminal_parameters_and_three_private_entries.py)

<a id="main"></a>

假设平面一般凸集弱网的上极限主幂为 $3/2$。在 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) 的早图上取路
$$
                              p,\ i,\ q,\ j .
$$
给出两端的真实两坐标，各端另有一张实数表，允许无界值。固定 $d\ge0$，一端至多查三项，另一端至多查 $d$ 项，可另取一组固定维公共参数。允许逐路另选全部下标和公式。

**定理。** 固定公共组维数及局部实量词数。存在 $C,\sigma>0$，各端表长、公共组数至多 $m^\sigma$ 时，在
$$
           D\ge2,\quad H\ge1,\quad
                B=D^C(H+\log(2m))\le \log(1/\tau)
$$
下，用短单值式读 $s_i$ 到误差 $e^{-B}$，至多命中 $m^{6-\sigma}$ 条路。用代参后非零的一元式，在 $s_i$ 检验归一化小值至多 $e^{-B}$ 也一样。整式原总次数至多 $D$，对数系数和至多 $H$。目标也可换成 $x_q$。这里的三项可以同时使用。

<a id="s1"></a>

## 1　固定末行后同时保留起点、标记及真斜率

沿反例列取 $C\to\infty,\sigma\downarrow0$，按 [2115](2115_one_private_real_against_four_on_a_three_step_path.md#s2) 转换目标、固定下标及公共组、删掉立即回退。按 [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#paths) 及 Cauchy，每对端点只留一条成功路，仍有满幂。两侧剥到最小度 $m^{3-o(1)}$，以后按这个简单端点关系计数。设在起点取三个数 $A_p$，在末行取 $V_j$。记 $P=(x_p,y_p),\ J=(s_j,b_j)$，选中的真实斜率记 $S(p,j)$。下文只用 [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md#s1) 的序列预算。

设已在起点上选出 $k$ 个有界标记 $U_p$，$0\le k\le3$，$(P,U_p)$ 按不同点计避开短方程。则
$$
                           (P,U_p,S(p,j))                          \tag{1}
$$
在固定 $j$ 后避开短方程，可逐 $j$ 给任意固定维私数。事实上由 $j$ 反向用 [2128](2128_one_independent_terminal_mark_for_each_step_of_a_path.md#main) 的 $l=3$，相应几何三项为 $x_q,s_i,x_p$。将它们换成 $P,s_i$ 时要留意系数归一化。代入
$$
                y_p=b_j+s_j x_q+s_i(x_p-x_q)
$$
时，误差 $O(\tau)$。这是代入 $J$ 后仍有有理逆的换元，分母为 $s_j-s_i$。在 $s_i$ 离 $s_j$ 有固定距离的固定大小盒上，逆式的输入与输出有统一常数界。逐变量插值使代入后系数范数至多缩小 $\exp(D^{O(1)})$ 倍。具体可在 $s_j$ 全部范围以外取一个固定 $s_i$ 区间，令 $x_p,y_p,U$ 分别在单位区间内变化，用逆式给 $x_q$，在有界盒上用代入后的系数控制原式值，再作插值。检验式在代入 $J$ 及其余参数后非零即可。因而 (1) 成立。

<a id="s2"></a>

## 2　逐次固定三条参照末行

从 $k=0$ 开始，起点两坐标的检验由 [2121](2121_many_steps_in_a_narrow_square_of_line_coordinates.md#s1) 根格给出。当 $k<3$，由 (1) 可以选一条固定的 $j_*$，在其 $m^{3-o(1)}$ 个邻点上把 $S(p,j_*)$ 添入 $U_p$，新向量仍与 $P$ 一起避开短方程。理由与 [2115](2115_one_private_real_against_four_on_a_three_step_path.md#s2) 相同。对每个固定预算和参数维数，逐末行选最坏参数。用 [2127](2127_selecting_records_against_arbitrary_shared_real_parameters.md#s1) 的对角论证把合格门槛先换成某个 $\exp(-MD^s)$，仍有固定幂节省。除有固定幂节省的末行，其余末行各自的坏记录数都有固定幂节省。让所要求的有限前缀增长充分慢，同一条参照可抵抗此后任意固定维的公共参数。

只保留这些邻点发出的路，按原最小度仍有 $m^{6-o(1)}$ 对。再剥度可保持两端最小度。如此取满三个标记。每个标记都可以从 $P,A_p$ 及固定参照末行的原始数据短读。此处不需要从近似标记反解无界的 $A_p$。

最后在 (1) 取 $k=3$，给 $j$ 的私数中包括 $J,V_j$。向量 (1) 有六项，却可由 $P,A_p$ 五项及上述已固定的数据和公共参数短读。用 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2) 的输出维数论证，先把末行私数固定后再投影，得到代入这些数后非零的短关系，与 (1) 矛盾。$\square$

<a id="s3"></a>

## 3　固定简单二部图，每次能找到度至多四的顶点

设 $G$ 是固定简单二部图，每个含边子图都有一个度数在一至四之间的顶点。给各顶点选早图的同侧标号。每条边在预定的端点对清单里选一条三步路，每对清单长至多 $m^{o(1)}$。各边可用不同的清单。考虑全部顶点两坐标及每边的一项内部坐标 $s_i$ 或 $x_q$。则对 [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md#s1) 的每个短预算和合格门槛，这整个向量的短方程命中数至多
$$
                           m^{3|V(G)|-\delta}
$$
某个 $\delta>0$ 固定。允许对每个记录另选式子。特别可用 $K_{4,t}$，$t$ 任意固定。[1919](1919_one_extra_path_coordinate_per_edge_of_every_fixed_simple_bipartite_graph.md#main) 的结论不限图的度数，但检验的是一份共同实多项式的零集邻域。

**证明。** 无边时用不同位置的笛卡尔积。否则取上述顶点及其一条相邻边，删边留点。按该边的内部读数展开短式。代入其他数据后，系数全小的记录由归纳排除，补回此边只乘 $m^{o(1)}$。若余记录仍有满幂，就能按 [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md) 从其余数据读出该边目标。固定其余所有顶点的标号，以及各边所用清单序号，仍留 $m^{6-o(1)}$ 对变化的端点。因 $G$ 简单，所有剩余边的读数只依赖其中一端，或已固定。低度一端至多三项，另一端至多 $|E(G)|-1$ 项，缺项可任意补值，不影响所留记录。与第 2 节矛盾。

这里的条件结论尚未改变平面弱网的通用主幂区间。
