# 2318　同时报出两个坐标，允许每份公式用整张增长的实参数表

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2317](2317_one_coordinate_predictions_on_the_whole_early_graph.md) · [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md) · [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md) · [有限核验](../experiments/handbook_20261223/quadratic_stationarity_parametric_vertices_and_flag_predictions.py)

<a id="main"></a>

<a id="s1"></a>

## 1　达到平方门槛所需的精度

假设一般平面主幂为 $3/2$，按 [1901 第 1 节](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 取固定早段子图，另如 [2317](2317_one_coordinate_predictions_on_the_whole_early_graph.md#s1) 预先取两侧分离。写 $L=\ln(1/\tau)$。给 $r$ 个任意实数，对于每个标号的每一个坐标，分别给一份 [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#read) 的单值读数公式。每份可用全部 $r$ 个参数和至多 $d$ 个局部实量词，整式总次数至多 $D\ge2$，各式系数和范数至多 $e^H$，$H\ge1$。允许公式、参数表和 $d$ 都随 $m$ 改变。

有绝对常数 $C$，固定任意 $\epsilon>0$，对充分大 $m$，若
$$
              B=(H+\ln(2m))\,D^{C\,2^d(r+1)}\le L,                 \tag{1}
$$
则在任一侧，同时将两个坐标读到误差 $e^{-B}$ 的标号少于 $m^{2+\epsilon}$ 个。

特别地，若 $D,d$ 有固定上界，$H=m^{o(1)}$，要达到任意预定的 $e^{-m^\delta}$ 精度，$0<\delta<1$，参数总个数可以放到 $c_\delta\ln m$，常数也依赖 $D,d$ 的上界。取 $c_\delta$ 使 (1) 的 $B\le m^{\delta/2}$ 即可。[1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 还允许一张更大的表、每次只用固定多项。本篇在每次局部读数的维数上放宽限制。

<a id="s2"></a>

## 2　符号集合的单个连通分支

先补 [2314](2314_a_gap_for_parametric_linear_feasibility_with_unbounded_parameters.md#s1) 在 $s=0$ 时的一种用法。任取其多项式表的一个符号条件，限定 $0\le t\le1$。即使只在这个符号条件的某个非空连通分支上取下确界，正下确界仍满足该文式 (2)。

确实，按该文第 3 节把严格条件提升到 $\delta$，并截断无界参数。所得紧集 $K_\delta$ 位于原符号集合内。它只有有限个连通分支，例如用 [1894 第 2 节](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) 的有限柱状分解，这里不对分解的复杂度计费。每个紧分支只能落在原来的某一支内。属于指定原分支的那些紧分支的并 $A_\delta$ 对小 $\delta$ 非空，其上最小值随 $\delta\downarrow0$ 趋于指定的下确界。

固定 $\delta$，取 $A_\delta$ 的紧邻域，使边界不交 $K_\delta$，内部不含其余紧分支。可用小于两部分距离一半的闭邻域，若无其余分支则取任意正距离。只在此邻域最小化 [2314 式 (3)](2314_a_gap_for_parametric_linear_feasibility_with_unbounded_parameters.md#s3)。边界上负部平方和有正下界，故对小 $\varepsilon$ 极小点一定在内部。极限比较和驻点方程照旧。邻域的定义从未加入方程，不增加系数位数。按 [2314 第 4 节](2314_a_gap_for_parametric_linear_feasibility_with_unbounded_parameters.md#s4) 取两层极限即证。

<a id="s3"></a>

## 3　只对局部量词用逐次投影

考虑公共自由变量 $(\theta,t)$ 上任意有限批子句的合取，每个子句至多另有 $d'$ 个量词，或在同一个量词层的不同分支中分别用局部量词，最大嵌套深度不超过 $d'$。每个多项式总次数至多 $D_0\ge2$，系数和范数至多 $e^{H_0}$，$H_0\ge1$。按 [1894 第 2 节](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) 只对局部变量做投影，逐层可用
$$
                 D'\le 2D_0^2,\qquad
                 H'\le C_0D_0(H_0+\ln(2D_0)).
$$
同一层可将表合并，量词各自在其作用域内判真值。只需将各分支已投影到本层的多项式和原有多项式一起再向下投影。故最后的次数至多 $D_0^{C_1 2^{d'}}$，对数一范数至多 $(H_0+1)D_0^{C_1 2^{d'}}$，无须数子句。

在投影表的任一个连通符号分支上，各子句的真值都固定。这里需要的是连通性，不能仅凭同号就假定两点相连。理由是沿该分支所有不同根连续有序、公共根不拆分，往上提升时每个根图和开带仍连通并且投满，逐层应用 [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) 的提升证明即可。因此从任一可行点出发，在它所在的投影符号分支内，若 $t$ 的下确界为正，则由第 2 节有
$$
                \ln(1/t_*)\le
                   (H_0+1)D_0^{C_2 2^{d'}(r+1)} .                 \tag{2}
$$
公共自由变量中除 $t$ 外有 $r$ 个。所有常数都是绝对的。

<a id="s4"></a>

## 4　四轮以后不再消去全部标号

若有 $m^{2+\epsilon}$ 个已知标号，从中按 [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#main) 作四轮传播。每次固定两个已知邻居，作过两点的线或两线的交点。因真实分母模大于 $1/m$，读数误差至多
$$
                  m^{C_3}(e^{-B}+\tau)
$$
且新公式在实际参数处的分母不为零。用到的只是固定深度、固定大小的二叉树。得到一批 $m^{4-o(1)}$ 面旗，其两端都有这样的单值公式。

要求每个输出位于固定的有理大盒内，每对同侧标号按真实值选一项有向差至少为 $1/(4m^2)$，每行内保持真实横序，相邻横距至少 $1/(2m)$，门槛均可略向下取二进有理数。再要求每面旗的关联残差模至多 $t$。每个子句只同时使用固定多个输出。可在子句中给所有中间读数各设局部变量，添上非零分母条件，在每个叶子上分别调用其读数公式。单值性保证在不同子句中重读一致。因此第 3 节可取
$$
             d'=d+O(1),\qquad D_0=O(D),\qquad H_0=O(H+\ln(2m)).
$$
单个子句内不同叶子的量词不需要嵌套。

真实参数处 $t=e^{-B/2}$ 已可行。取 (1) 中 $C$ 足够大，(2) 排除所在分支的正下确界。故有一列可行读数使 $t\downarrow0$。对盒内的全部标号坐标取共同收敛子列，得同侧单射、保持横序的精确画法。这与 [2317 第 2 节](2317_one_coordinate_predictions_on_the_whole_early_graph.md#s2) 在任意 $m^{4-o(1)}$ 面旗上再取小块后所用的 [1892 第 3 节](1892_power_loss_for_exact_incidences_of_moved_early_points_and_arbitrary_complex_lines.md#main) 矛盾。结论只针对这张固定早段图的标号，尚未给出对一般输入的主幂下降。
