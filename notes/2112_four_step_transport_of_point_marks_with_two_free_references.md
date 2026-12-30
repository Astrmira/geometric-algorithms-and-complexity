# 2112　走四步，用两个中间坐标和两次参照的驻值读出末点标记

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1944](1944_controlled_charts_and_values_at_small_gradients.md) · [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md) · [1950](1950_short_polynomial_tests_with_private_parameters_in_each_box.md) · [1953](1953_reading_the_opposite_mark_along_a_three_step_path.md) · [1954](1954_reading_reversible_marks_from_the_endpoint_coordinates_alone.md) · [2052](2052_fresh_parameters_on_each_ordered_piece_of_a_critical_table.md) · [2110](2110_two_scalar_marks_on_a_row_and_their_directional_derivatives.md) · [2111](2111_compatible_derivatives_with_a_changing_reference_point.md) · [有限核验](../experiments/handbook_20261223/variable_references_and_independent_leaf_counts.py)

<a id="main"></a>

完成 [2110](2110_two_scalar_marks_on_a_row_and_their_directional_derivatives.md#main) 的证明。现在只用点上的标记，不要求从行坐标直接读出一份标记。每走两步可以变更参照。

<a id="s1"></a>

## 1　一次放大所需的条件

在 [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md) 的平衡块中取 $t=m^a,\ 3/8\le a\le1$。在 $m^{5-o(1)}$ 个 $(p,i,c)$ 上有 [2110](2110_two_scalar_marks_on_a_row_and_their_directional_derivatives.md#s1) 的短式 $F_p,G_p$，参照为 $c$，$z=x_c$。当 $p,r$ 在同块、同一行且共用参照时，写
$$
      W_{p\leftarrow r}=F_p(x_p,s_i,b_i,G_r(x_r,s_i,b_i,u_r,z),z).
$$
它总是可忽略地接近 $u_p$。局部前三阶界仍温和。要求每块每点有一个矩阵 $U_p$，使除少量例外外有
$$
        \partial_z W_{p\leftarrow r}\simeq0,\qquad
        dW_{p\leftarrow r}\simeq U_p\,dp
                      \quad\text{当 }du_r=U_r\,dr.                 \tag{1}
$$
第二式在 $z$ 固定、$p,r$ 位于同一条线的四个自由变量 $x_p,x_r,s_i,b_i$ 上比较系数。允许矩阵及导数上界为 $e^S$、误差 $e^{-R}$，$R\gg_* S$ 合格。例外数须相对于 $m^5t$ 有固定幂节省，或是下文所用满幂族的小量。初层由 [2111](2111_compatible_derivatives_with_a_changing_reference_point.md#s4) 及 [2110](2110_two_scalar_marks_on_a_row_and_their_directional_derivatives.md#s2) 给出。初层 $z$ 导数的坏对可先按每个固定温和下界作计数，再在已经确定的满幂三元组上选慢增门槛。

<a id="s2"></a>

## 2　哪些点能从同一个起点到达

先保留各有至少 $m^{1-o(1)}$ 个可用参照的旗，按 [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md) 引理 1 在这一层取块。每块点、行各 $t^3m^{o(1)}$ 个，旗数 $t^4m^{o(1)}$，两侧度 $tm^{o(1)}$。所有次幂误差可取一致。对固定块的一条行，逐参照计可用邻点数 $n_c$，有
$$
       \sum_c n_c\ge mt m^{-o(1)},\qquad
       \sum_c n_c(n_c-1)\ge mt^2 m^{-o(1)}.
$$
用的是参照池至多 $O(m)$。按无序点对计，要求 (1) 在两种方向上都好。丢弃例外过多的整块后仍有满幂的旗，每块都有 $t^5m^{-o(1)}$ 个可走的有向两步段 $r,i,p$，各至少有一个参照可使两向都好。确实块数为 $(m/t)^4m^{o(1)}$，全部带参照的有向段数为 $m^5t m^{o(1)}$，每段最多还原 $O(m)$ 种参照。

以点为端点连接两段，二次均值给出至少 $t^7m^{-o(1)}$ 条四步路。对块的行点矩阵 $A$，由 [1953](1953_reading_the_opposite_mark_along_a_three_step_path.md) 第 2 节归一化后的六步估计和度数界，
$$
          \operatorname{tr}\big((A^\top A)^4\big)
                    \le\|A\|_{\rm op}^2\operatorname{tr}\big((A^\top A)^3\big)
                    \le t^8 m^{o(1)} .
$$
左边计完整块内四步路按有序端点分组的平方和。因此可走的不同端点对至少有 $t^6m^{-o(1)}$ 对。每块可选一个 $p_0$ 通到 $t^3m^{-o(1)}$ 个末点。每个末点还带 $tm^{-o(1)}$ 面旗，每面旗仍能带回 $m^{1-o(1)}$ 个参照。于是只保留末点上的原三元组，仍有满幂。

<a id="s3"></a>

## 3　消去四个中间实数

固定起点 $p_0$ 及 $u_0$，对某个末点 $p$ 选一条可走的路
$$
                         p_0,\ j,\ q,\ i,\ p .
$$
把 $q$ 的两坐标及两段各自参照的横坐标 $z_1,z_2$ 当作四个变量。每条行由相邻两点取割线。两段共有的中间点记为 $q$，两次读数复合得
$$
                     f=W_{p\leftarrow q}
                            \big(W_{q\leftarrow p_0}(u_0)\big).
$$
式中只突出标记输入。每段的横距至少 $1/m$，重建行及其导数至二阶都只需多项式因子，行坐标替换误差为 $O(m\tau)$。故真实输入处 $f\simeq u_p$。对 $q$ 的任一坐标求导，第一段给出 $U_q\,dq$，第二段把它传成 $U_p\,dp=0$。两个 $z$ 的偏导也可忽略，由 (1) 第一式和链式法则即可。所有误差只乘固定次的 $e^S$ 及 $m^{O(1)}$。

四变量都在固定有界盒中。按 [1944](1944_controlled_charts_and_values_at_small_gradients.md) 引理 2，从 $p$ 的两坐标、本块 $p_0,u_0$、原公共参数及固定个统一门槛，可短读 $u_p$ 至可忽略误差。具体可在 $f$ 局部可微且四个偏导绝对值都小的集合上，先对值域作柱状分解，选择包含实际值的点格或区间端点。短选择曲线在四个有界坐标上的总变差为 $D^{O(1)}$，故误差仍可忽略。这里无需选择一份新的真实参照。每个末点在本块只固定一份读数
$$
                            u_p\simeq h_p(x_p,y_p).                \tag{2}
$$

<a id="s4"></a>

## 4　下一层恢复 (1)

由 $t=m^a$ 到 $t'=m^{a'}$，$a'-a>0$ 固定且足够小。大块与至多 $O((t'/t)^4)$ 个小块相交，见 [1954](1954_reading_reversible_marks_from_the_endpoint_coordinates_alone.md) 第 2 节。对大块内每个保留点任选一份 (2)，也用于该点在本大块的其余保留旗。两份读数所需的参数组对至多 $O((t'/t)^8)$ 种。增长步长使它小于 [1950](1950_short_polynomial_tests_with_private_parameters_in_each_box.md) 的组数上限，并小于 $m^{1/16}$。每一层重新取参照起点，旧层的组不用层层并入。

在大块的同一行取共用参照的不同点 $p,r$。向量
$$
                           (s_i,b_i,x_p,x_r,z)                     \tag{3}
$$
在上述分块参数下避开短方程，以 $m^5 t'$ 为计数尺度。前面三项由 [1950](1950_short_polynomial_tests_with_private_parameters_in_each_box.md)。添 $x_r$ 时对每行每横段固定最有利的 $p$，把该段所需组对放在段内地址。固定一行、一段，斜率格只有一个，第三格只有 $O(1)$ 个，因为割线残差 $O(\tau)$。于是 [2052](2052_fresh_parameters_on_each_ordered_piece_of_a_critical_table.md) 第 1 项可取 $\lambda=1/3$ 及例如 $\delta=1/12$。最后添 $z$，每行可固定最有利的 $(p,r)$ 及所选组对，再按 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) 计数。每次用最大系数展开，正如 [2110](2110_two_scalar_marks_on_a_row_and_their_directional_derivatives.md#s2)。可将每个所用点自身的仿射坐标 $(x,y)$ 换成 $(x,sx+b)$，误差为 $O(\tau)$。注意这里参数来自旧层的读数，允许在看过图以后选择。

用 (3) 检验
$$
 \left|h_p(x_p,s_ix_p+b_i)-
        W_{p\leftarrow r}\big(h_r(x_r,s_ix_r+b_i)\big)\right|
                                                \le e^{-R}.       \tag{4}
$$
先按 [1956](1956_stable_inverse_branches_from_two_approximate_readings.md) 引理 1 的证明控制两个 $h$。需要的只是有界测试的短真值在一个小球内不变、单值分支解析以及由有界值得到导数界。把短条件作柱状分解，使用 (3) 检验全部非零投影式，每个失败记录只用一式。于是除有固定幂节省的例外外，(2) 在真实输入处可作上述 $O(\tau)$ 的替换，读数在邻域有温和的一、二阶界。也可先对每面单旗用 [1950](1950_short_polynomial_tests_with_private_parameters_in_each_box.md) 第 4 节和 [1954](1954_reading_reversible_marks_from_the_endpoint_coordinates_alone.md) 第 3 节的同号积分。$h$ 本身在中心有界，故可把界加一后作为短真值条件。

固定合格的 $R$ 使 (4) 在中心成立。用同样的真值测试使 (4) 在半径 $e^{-T}$ 球上成立，$R\gg_*T$ 合格。沿五个坐标差分，用二阶界，五个偏导之差均可忽略。取 $U_p=Dh_p(x_p,y_p)$，就得到 (1)，包括 $z$ 方向。这一步不再使用初层的混合微分计算。

<a id="s5"></a>

## 5　回到根

固定次放大到 $t=m$。每次第 3 节的新公式只以当前两个点的坐标、起点标记及公共参数为输入，加上有限个统一门槛。每次均可先用第 2 节恢复满幂的点对，再作下一次选择。故到根仍有 $m^{4-o(1)}$ 面旗上，$u_p$ 可由 $(x_p,y_p)$ 和固定维公共参数短读。按 [1956](1956_stable_inverse_branches_from_two_approximate_readings.md) 引理 1 对 $(x_p,y_p,u_p)$ 检验这个读数的误差上界，真值应在比误差大得多的球上保持。只移动最后一项就矛盾。由此 (1) 所需的初层反设不成立，证明了 [2110](2110_two_scalar_marks_on_a_row_and_their_directional_derivatives.md#main) 的六元组结论。
