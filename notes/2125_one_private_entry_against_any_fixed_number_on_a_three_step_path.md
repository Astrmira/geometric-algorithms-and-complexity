# 2125　三步路一端查一项，另一端查任意固定项数仍猜不中

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1937](1937_a_matching_criterion_for_coordinate_choices_on_rooted_trees.md) · [2114](2114_doubling_the_number_of_independent_leaf_marks.md) · [2115](2115_one_private_real_against_four_on_a_three_step_path.md) · [2124](2124_a_point_mark_readable_along_each_line_needs_only_point_coordinates.md) · [有限核验](../experiments/handbook_20261223/thin_direction_blocks_and_stationary_elimination.py)

<a id="main"></a>

假设平面一般凸集弱网上极限主幂为 $3/2$。使用 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) 的早图。

**定理。** 给定固定整数 $d\ge1$。在 [2115](2115_one_private_real_against_four_on_a_three_step_path.md#main) 的结论中，把“两端一项和至多四项”换成“一项和至多 $d$ 项”，两个方向、两个目标和两种检验都仍然成立。

具体说，在路 $p,i,q,j$ 上，已知起点 $p$ 与末行 $j$ 各自的两坐标。两端另有任意实数表，一端至多查一项，另一端至多查 $d$ 项。固定公共参数组的维数和局部量词数上界。有 $C,\sigma>0$，若
$$
             D\ge2,\qquad H\ge1,\qquad
             B=D^C(H+\log(2m))\le \log(1/\tau),
$$
各端表长及可选公共组数均至多 $m^\sigma$，则短单值式读 $s_i$ 到误差 $e^{-B}$，或代参后非零一元式在 $s_i$ 的归一化小值至多 $e^{-B}$，分别至多命中 $m^{6-\sigma}$ 条路。整式原总次数至多 $D$，系数绝对值和至多 $e^H$。公式、下标和一组公共参数逐路任选。也能把 $s_i$ 换成 $x_q$。

<a id="s1"></a>

## 1　从一条末行取标记

反证，令 $C\to\infty,\sigma\downarrow0$，应用 [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md#s1) 的序列预算。反向、目标互换及一元式读根都用 [2115](2115_one_private_real_against_four_on_a_three_step_path.md#s2)。下标及公共组共 $m^{o(1)}$ 种，先固定。只看起点另给一个实数、末行另给向量 $V_j$ 的情形。按同节选一个固定参照末行，取起点通往该参照的首步斜率 $u_p$。在余下的 $m^{6-o(1)}$ 条路上，$(x_p,y_p,u_p)$ 按不同起点计避开短方程。

[2115](2115_one_private_real_against_four_on_a_three_step_path.md#s3) 的投影在固定 $j,V_j$ 后只计算起点的三个输入和四个输出，不限 $V_j$ 长度，只需固定。按 [1937](1937_a_matching_criterion_for_coordinate_choices_on_rooted_trees.md) 逐末行检验三个坐标，同节证明给出
$$
                      u_p\simeq f(x_p,s_i,x_q,s_j,b_j,V_j)
$$
在满幂路上成立。这里 $y_p$ 已用 $b_j+s_jx_q+s_i(x_p-x_q)$ 代掉。投影多项式在代入末行数据、代入起点数据之前归一化，故无界的 $V_j$ 不会放大这个几何误差。

对每个 $i$ 固定一种后续 $q,j$，使合格起点尽量多。最多损失 $m^{2+o(1)}$ 倍，仍有满幂旗。把 $x_q,s_j,b_j,V_j$ 都放进 $i$ 的私表，按 [2124](2124_a_point_mark_readable_along_each_line_needs_only_point_coordinates.md#main)，$u_p$ 就能只由 $x_p,y_p$ 和公共参数短读，涉及 $m^{3-o(1)}$ 个不同点。按 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2) 这与三项避开短方程矛盾。$\square$

<a id="s2"></a>

## 2　固定树上每个新位置都可加一个标记

给一棵固定树的顶点预定点、行两侧，沿边交替。每个位置可指定一个有界标记，数值只依赖该位置和实际标号，也可不指定。指定时，要求标记与本标号两坐标在可用标号上一起避开短方程，按 $m^{3+o(1)}$ 个标号计。根位置允许改成任意固定维有界向量，同样要求联合检验。

若树有 $l$ 条边，取 $m^{3+l-o(1)}$ 份保边映射，标号在相应位置可用，可有重复。则
$$
       \boxed{\ \text{根的两坐标，全部非根位置的第一坐标，全部指定标记}\ }
$$
一起避开短方程。点的第一坐标为横坐标，行的为斜率。特别是同行取任意固定个邻点，每个都带一个这样的标记时，可以全部保留。此前 [2114](2114_doubling_the_number_of_independent_leaf_marks.md) 对特定树只保证选出部分叶位。

**证明。** 从根起逐个加叶。限制到已有子树的记录数有对应满幂，因为每个位置最多有 $m^{1+o(1)}$ 种补法。根的结论由假设及 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) 给出。加叶时先添它的第一坐标，仍独立。按照 [2122](2122_replacing_private_line_inputs_by_bounded_point_samples.md#s1) 的最大系数法和 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 第二项，每个父标号取使坏延伸最多的一份旧数据作私数，再乘回至多 $m^{l'-1+o(1)}$，其中 $l'$ 是加叶后的边数。

若接着不能添标记，则在满幂延伸上可从旧数据和新第一坐标短读该标记。按父标号固定成功最多的一份旧记录，仍有 $m^{4-o(1)}$ 个父子对。全部旧数据作父标号的私数，按 [2124](2124_a_point_mark_readable_along_each_line_needs_only_point_coordinates.md#main) 或其对偶，标记能从新增标号的两坐标和公共参数短读，违反假设。所有位置处理完毕。

这个结论只在给定主幂假设的早图上使用。它没有排除两端都查任意固定多项的预测，也没有改变弱网上下界。
