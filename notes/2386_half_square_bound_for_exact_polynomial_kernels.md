# 2386　逐行真核达到四分之一平方以上，就会逼出同横坐标的直线画法

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2249](2249_exact_intersections_on_seven_steps_force_many_terminal_states.md) · [2374](2374_a_triangular_spectral_count_at_every_sublinear_power.md) · [2376](2376_the_last_small_singular_value_at_every_degree.md) · [有限核验](../experiments/handbook_20261223/directional_jets_curve_recovery_and_plane_models.py)

<a id="main"></a>

<a id="s1"></a>

## 1　真核与小奇异空间的缺口

取 [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md#s1) 的一般平面临界早图，沿用 [2374](2374_a_triangular_spectral_count_at_every_sublinear_power.md#s1) 的 $A_d$。记
$$
 W_d=\ker A_d=
  \{w:\text{每条行 }i\text{ 都有 }\deg q_i\le d
                 \text{ 使邻点上 }w_p=q_i(x_p)\}.
$$
这里只用真实横坐标，所有等式要求精确。置
$$
   n_d=\binom{d+2}2,\qquad
   b_d=\#\{(a,b)\in\mathbb Z_{\ge0}^2:a+2b\le d\}
                           =\left\lfloor (d+2)^2/4\right\rfloor .
$$

**定理。** 存在常数 $\gamma>0$，对充分大的 $m$ 以及所有整数 $1\le d\le m^\gamma$，有
$$
       \boxed{\qquad d+1\le\dim W_d\le b_d,\qquad
           \#\{j:0<\sigma_j(A_d)\le e^{-\sqrt m}\}
                 \ge n_d-b_d=\left\lfloor(d+1)^2/4\right\rfloor .
               \qquad}                                            \tag{1}
$$
$\gamma$ 允许依赖这列临界早图。没有给出其最佳值。表中后两列给出保证值，等号是否能取到还需分别判断。

| 行内次数 $d$ | 小值总数 $n_d$ | 真核至多 $b_d$ | 其中严格正的至少 |
|---:|---:|---:|---:|
| 1 | 3 | 2 | 1 |
| 2 | 6 | 4 | 2 |
| 3 | 10 | 6 | 4 |
| 4 | 15 | 9 | 6 |
| 5 | 21 | 12 | 9 |
| 10 | 66 | 36 | 30 |

[2376](2376_the_last_small_singular_value_at_every_degree.md#s3) 证明了最后一个小值必须为正，且量级跟随一次残差。这里大幅增加正值个数，不需要添加后段行。[2380](2380_nearly_d_singular_values_on_each_of_nearly_m_over_d_scales.md#s1) 中的各批下界和本篇的计数可以同时使用，尚未得到 (1) 中所有正值的同阶下界。

<a id="s2"></a>

## 2　过大真核会产生什么

只需处理 $d=m^{o(1)}$。若对任意固定正幂范围都不能成立，依次用指数 $1/j$ 选越来越大的违例就得到这样的子列。核的下界由纯横坐标多项式给出。上界一旦证明，缩小 $\gamma$ 使之小于 $1/2$，再用 [2374](2374_a_triangular_spectral_count_at_every_sublinear_power.md#s2) 就得到小值计数和 (1)。

下面的反证只在最后一步用到禁止精确画法。取 $r=\dim W_d>b_d$，选一组基，包含 $1,x,\ldots,x^d$。各点按基的取值提升。每行的各个基读数共同给一条多项式曲线，参数就是原横坐标。论证依次如下。

* [2387](2387_tangent_slopes_as_a_third_free_coordinate.md#s1) 给出一个额外坐标 $u$，使点、行的绝大部分指定旗在 $(x,u,\text{曲线斜率})$ 中避开任意一份次数为 $m^{o(1)}$ 的非零方程。
* [2388](2388_recovering_lifted_columns_from_one_surface.md#s1) 利用全部乘积的秩界，找一个三维空间中的不可约曲面，所有提升坐标都是其上的低次有理式。
* [2389](2389_weighted_directional_jets_force_full_curve_equations.md#s1) 固定一个点和一条切线，横向算一次，偏离切线算两次。因为 $r>b_d$，有一份非零函数在给定方向上消失到超过 $d$ 阶，沿实际曲线便恒零。
* [2390](2390_a_simple_root_recovers_a_covering_family.md#s1) 从一份简单根恢复整条曲线。只用固定五个变量就能使实际曲线在代数族中出现。即使 $d$ 增长，也不依赖高维参数空间中不可约分支数的粗上界。
* [2391](2391_restricting_sections_on_the_moving_rational_curves.md#s1) 在曲面上限制线性系。自交数至少二时维数至多 $b_d$，自交数为一时有一张平面上的直线模型。[2392](2392_returning_the_plane_model_to_actual_flags.md#s1) 将模型送回原标号，在 $m^{4-o(1)}$ 面指定旗上得到横坐标完全不动、同点斜率各异的精确实画法，与 [2249](2249_exact_intersections_on_seven_steps_force_many_terminal_states.md#s1) 矛盾。

这里 $\mathbb R$ 上的真核可以先复化，维数不变。曲面与有理函数均在 $\mathbb C$ 上处理。式 (1) 是一般平面弱网主幂若达 $3/2$ 的必要条件。
