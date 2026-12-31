# 2316　逐旗预报横坐标或斜率，少量共同参数仍不能覆盖一般临界小块

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1882](1882_superpolynomial_realization_degree_from_orders_in_one_subpower_block.md) · [1892](1892_power_loss_for_exact_incidences_of_moved_early_points_and_arbitrary_complex_lines.md) · [2314](2314_a_gap_for_parametric_linear_feasibility_with_unbounded_parameters.md) · [有限核验](../experiments/handbook_20261223/quadratic_stationarity_parametric_vertices_and_flag_predictions.py)

<a id="main"></a>

<a id="s1"></a>

## 1　可在每面旗上重新选一端

假设一般平面弱网的上极限主幂为 $3/2$。取 [1882 第 1 节](1882_superpolynomial_realization_degree_from_orders_in_one_subpower_block.md#main) 的小块，尺度 $T\to\infty$、$T=m^{o(1)}$，满足该文式 (1)。如 [2092 第 3 节](2092_cubic_moments_and_the_number_of_two_by_two_blocks_in_a_local_obstruction.md#s3) 预先采用 [1728](1728_all_near_incidences_at_inverse_square_resolution_and_global_separation.md#main) 的分离。块的两侧各有 $T^{3+o(1)}$ 个标号，共有 $T^{4+o(1)}$ 面旗。点和行的仿射坐标 $(x_p,y_p),(s_i,b_i)$ 有绝对界，同行横距大于 $1/m$，同侧不同标号相距至少 $m^{-2}$，旗上
$$
                         |y_p-s_i x_p-b_i|\le \exp(-m^{1-o(1)}).
$$
[1892 第 3 节](1892_power_loss_for_exact_incidences_of_moved_early_points_and_arbitrary_complex_lines.md#main) 排除了此块内任意 $T^{4-o(1)}$ 面旗的单射、保持同行横序的精确实画法。

固定 $0<\gamma<\delta\le1$。取任意 $r$ 个公共实参数 $\theta$，任意多份整系数有理式，次数至多 $D\ge1$，分子分母系数的位数至多 $m^{\delta-\gamma}$。各式只要求实际分母非零，不要求参数、分母或其倒数有界。记一面旗 $(p,i)$ 成功的条件是能在以下二者中任选一种做到
$$
           |x_p-f_{pi}(\theta)|\le e^{-m^\delta}
                  \qquad\text{或}\qquad
           |s_i-g_{pi}(\theta)|\le e^{-m^\delta}.                   \tag{1}
$$
所用公式可以逐旗变化，但共同参数的实际值须相同。

**定理。** 存在只依赖 $\gamma$ 的 $c>0$，当
$$
                       (r+1)\ln(2TD)\le c\ln m                    \tag{2}
$$
时，成功旗数至多 $T^{4-\sigma}$，某个固定 $\sigma>0$ 对这些选择一致。因而也不能用这样的参数表将整块绝大多数关联都化成线性式。与 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 比较，此处只数一个小块，并且允许每一份有理式都用上整张增长的参数表。

<a id="s2"></a>

## 2　误差变量保留到取下确界

若有 $T^{4-o(1)}$ 面成功旗，给每旗固定预报端和公式。将全部出现的点线坐标改成盒内未知数 $X_p,Y_p,S_i,B_i$，另给一个 $0\le t\le1$。原坐标有绝对界，统一取一个足够大的整数盒，换成单位盒只需常数位数。预报点横坐标的旗列两条绝对值要求
$$
                |X_p-f_{pi}(\theta)|\le t,\qquad
                |Y_p-S_i f_{pi}(\theta)-B_i|\le t.
$$
预报行斜率的旗列
$$
                |S_i-g_{pi}(\theta)|\le t,\qquad
                |Y_p-X_p g_{pi}(\theta)-B_i|\le t .
$$
保持每条行的真实横序，在相邻位置留 $1/(2m)$ 以上间距。每对同侧标号再按真实坐标选一个有向坐标差，令它至少为 $1/(4m^2)$。门槛可向下取相邻二进有理数，位长 $O(\ln m)$。这些要求只用线性不等式。

按每个分母的正负分支保留严格符号，并清分母。得到 [2314 式 (1)](2314_a_gap_for_parametric_linear_feasibility_with_unbounded_parameters.md#s1) 的有限并，非线性参数 $r$ 个，线性变量至多 $T^{3+o(1)}$ 个，次数至多 $D+1$，整系数位数 $O(m^{\delta-\gamma}+\ln m)$。在真实值处 $t=\exp(-m^{\delta-o(1)})$ 已可行，常数倍吸收在指数内。

如果下确界 $t_*>0$，由 [2314 式 (2)](2314_a_gap_for_parametric_linear_feasibility_with_unbounded_parameters.md#s1) 有
$$
              m^{\delta-o(1)}\le\ln(1/t_*)\le
                m^{\delta-\gamma+o(1)}
                       \exp\big(C_0(r+1)\ln(2TD)\big).
$$
取 $c<\gamma/(2C_0)$ 即矛盾。故 $t_*=0$。

取一列可行解让 $t$ 趋零，只对盒内的点线坐标取收敛子列。任一旗的真实双线性残差在这列解上均为 $O(t)$，因为相应预报与那个端点坐标相差至多 $t$，另一端坐标有界。极限就是被排除的精确画法。无需将参数取到极限，也不必在极限处重新计算任一有理式。反证沿任何趋于完整主幂的子列都适用，从而给出所述固定幂次损失。

<a id="s3"></a>

## 3　按顶点计和混合覆盖

任一端上有 $T^{3-o(1)}$ 个度数 $T^{1-o(1)}$ 的标号可由上述共同参数预报，则会给出 $T^{4-o(1)}$ 面成功旗，矛盾。给每个点和每条行各一份独立选择的有理式，允许只预报其中一部分时，(1) 还同时约束两端所覆盖的旗的并。

若在实际坐标上把两类预报误差改成不同的上界，用其中较大的误差和原旗残差一起取 $t$ 即可。能否排除端点都未被这类预报单独确定、但整个双线性乘积能被其他数据约束的情形，本篇没有覆盖。
