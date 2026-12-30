# 2172　起点可存任意固定多个实数，总有一批旗使三步预测出现幂次损失

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2135](2135_seven_private_entries_on_one_end_of_a_three_step_walk.md) · [2169](2169_two_steps_preserve_arbitrarily_many_marks_after_a_common_flag_restriction.md) · [2170](2170_successive_terminal_references_on_a_single_set_of_initial_flags.md) · [2171](2171_full_power_rectangles_of_three_step_walks_avoiding_all_given_short_tests.md) · [有限核验](../experiments/handbook_20261223/marked_flags_minors_and_terminal_prefixes.py)

<a id="main"></a>

<a id="s1"></a>

## 1　取子图的次序

继续假设平面弱网上极限主幂为 $3/2$。给 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) 的早图中任意 $m^{4-o(1)}$ 面旗组成的 $G$。每个点 $p$ 另存一个任意向量 $A_p\in\mathbb R^a$，$a$ 为固定整数，可无界。

**定理。** 过子列可取 $H\subseteq G$，有 $m^{4-o(1)}$ 面旗。在
$$
                      p,i,q,j,\quad (p,i),(q,i)\in H
$$
上给起点坐标 $P,A_p$ 和末行坐标 $J$，再给每条末行任意固定维实数及固定维公共实参数。逐路另选 [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md#s1) 的短式，读 $s_i$ 至合格误差，命中数至多 $m^{6-\sigma}$，某个 $\sigma>0$ 固定。也可用代参后非零的一元式检验归一化小值，或把目标换成 $x_q$。允许第三面旗来自原早图。

取 $H$ 时无需知道末行的私数、个数和预测公式。取好后给每个末行 $m^{o(1)}$ 个可选实数、每次用任意固定项也成立，公共参数也可给 $m^{o(1)}$ 组。固定下标并逐个使用结论即可。只在起点要求预先给的是总数固定的一份存储。

<a id="s2"></a>

## 2　每次成功都在点上多留一个独立标记

从点向量 $Y_p=P$ 开始。归纳中已保留一批满幂旗，各点有 $b$ 个有界标记 $U_p$，满足

* $(P,U_p)$ 按余点避开短方程；
* 每项标记都能从 $P,A_p$ 和一批已固定的公共实数短读至可忽略误差。

对这些旗及标记取 [2169](2169_two_steps_preserve_arbitrarily_many_marks_after_a_common_flag_restriction.md) 的 $H$。若已有结论就停止。否则沿子列有一组固定预算和合格门槛的满幂预测。按 [2129](2129_three_private_entries_against_any_fixed_number_on_a_three_step_path.md#s1) 先把目标化成 $s_i$ 的短读，去掉回退路，每对端点留一条命中路，剥到两端均有 $m^{3-o(1)}$ 个邻居。这里 [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#paths) 的平方和界适用于完整早图，故第三面旗可以不在 $H$。

由 [2170](2170_successive_terminal_references_on_a_single_set_of_initial_flags.md#s1)，固定末行以后 $(P,U_p,s_i)$ 避开短方程。照 [2170](2170_successive_terminal_references_on_a_single_set_of_initial_flags.md#s2) 的逐行选取，存在一条末行 $j_*$，在其满幂邻点上把实际 $s_i$ 添入标记，仍按点避开短方程。新标记从 $P,A_p$ 及这条末行与此次预测的固定数据短读。只保留 $H$ 中点端是这些邻点的旗。预先可把 $H$ 剥到两侧最小度 $m^{1-o(1)}$，故仍有满幂旗。

如果一直能做满 $a+1$ 次，则从 $2+a$ 个输入及固定参数短读 $2+a+1$ 个按点避开短方程的坐标，违反 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2)。因此一定在有限步内停止。无需从标记反解 $A_p$。$\square$

<a id="s3"></a>

## 3　能排除的覆盖

全在 $H$ 内就有 $m^{6-o(1)}$ 条路。因此任意固定数目的起点私数都无法配合末行私数预测一张满幂子图的几乎全部三步路。可把预先给定的有限个起点方案合成一份向量。对偶以后也可交换两端。

[2135](2135_seven_private_entries_on_one_end_of_a_three_step_walk.md) 在一端只查七项时直接控制原图中任意成功子族。这里不对原图中的任意成功子族作这种断言。举例说，若一个候选预测只在起点属于某类、第二个点属于不交的另一类时成功，选子图可能会把它的全部成功路都去掉。
