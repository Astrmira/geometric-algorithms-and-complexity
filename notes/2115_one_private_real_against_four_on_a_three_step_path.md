# 2115　三步路逐条换公式，一端取一个实数、另一端取四个仍猜不中

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md) · [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md) · [1937](1937_a_matching_criterion_for_coordinate_choices_on_rooted_trees.md) · [1962](1962_one_private_real_per_end_and_a_new_formula_on_every_three_step_path.md) · [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md) · [2114](2114_doubling_the_number_of_independent_leaf_marks.md) · [有限核验](../experiments/handbook_20261223/variable_references_and_independent_leaf_counts.py)

<a id="main"></a>

假设平面弱网的上极限主幂为 $3/2$，取 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) 的早图。看全部
$$
                             p\;-\;i\;-\;q\;-\;j.
$$
已知两端的真实仿射坐标，要猜第一步斜率 $s_i$。各点、各行有自己的实数表，值任意。每次可在起点表取一个实数，在末行表取至多四个。也允许反过来。仍可另用固定个公共实参数。

**定理。** 固定公共参数个数及局部量词数上界。存在 $C,\sigma>0$，使每张表至多 $m^\sigma$ 项时，在
$$
       D\ge2,\qquad H\ge1,\qquad B=D^C(H+\log(2m))\le\log(1/\tau)
$$
下，以下读法各至多命中 $m^{6-\sigma}$ 条路。

* 用短单值公式把 $s_i$ 读到误差 $e^{-B}$。
* 代入实参数及两端输入后，得非零一元式 $P$，满足 $|P(s_i)|\le e^{-B}\|P\|_\infty$。

公式中使用的整式或所选整式，在代参前总次数至多 $D$，系数绝对值和至多 $e^H$。读取下标、选哪一个公式或哪一个多项式都可逐路决定。可给至多 $m^\sigma$ 组公共参数，每路取一组。目标也可换成 $x_q$。此前 [1962](1962_one_private_real_per_end_and_a_new_formula_on_every_three_step_path.md) 给出两端各取一项的结论。

<a id="s1"></a>

## 1　从一条路复制到一棵树

先记 [2114](2114_doubling_the_number_of_independent_leaf_marks.md) 的一个推论。给一侧 $m^{3+o(1)}$ 个标号各附有界标记 $U_p$，使两坐标加标记避开短方程。考虑以另一标号为根、终于这种标号的 $d$ 步路，按奇偶选择根的侧别。根各附 $b$ 个任意实数。若在 $m^{3+d-o(1)}$ 条路上，$U_p$ 可由根坐标、其附加实数、全部 $d$ 个非根第一坐标和固定维公共参数短读至可忽略误差，则
$$
                                b\ge1+2^{d-1}.                     \tag{1}
$$

事实上，把所给路按前缀排成树。取足够大的 $K=m^{o(1)}$，自底向上删去有效下一步少于 $m/K$ 的前缀。对长 $l$ 的前缀，最多 $m^{3+l+o(1)}$ 种，每个被删前缀付 $(m/K)m^{d-l-1+o(1)}$ 条路。可使所失不及一半。于是仍有 $m^{3-o(1)}$ 个根，从每个根逐边作 [2114](2114_doubling_the_number_of_independent_leaf_marks.md) 的 $T_d$，每条根叶路均合格，得到满幂的树映射。所有树叶共用根的 $b$ 个数，故 (1) 成立。没有对子树上重复出现的根坐标重复付费。

<a id="s2"></a>

## 2　把起点的一个任意实数换成有界标记

反设有反例列，$C\to\infty,\sigma\downarrow0$。于是可用 [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md#s1) 的短预算，$D=m^{o(1)}$，$B$ 合格。根检验先用 [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md) 取近邻复根的实部。在所有成功路上固定公共组和两端下标，各处的选择数合计 $m^{o(1)}$。于是每点只需一个固定数 $w_p$，每行一个至多四维的固定向量 $V_j$。

只需讨论点侧取一个、目标为 $s_i$。立即回退路只有 $O(m^{5+o(1)})$ 条。无回退时可用
$$
        x_q\simeq\frac{y_p-s_i x_p-b_j}{s_j-s_i},\qquad
        s_i\simeq\frac{s_jx_q+b_j-y_p}{x_q-x_p}
$$
在两个目标间转换，两处实际分母模至少 $1/m$。误差至多乘 $m^{O(1)}$。反向结合对偶变换即可交换两端的名额。

按 [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md) 的重数平方和及 Cauchy，成功路占 $m^{6-o(1)}$ 个不同端点对。每对固定一条，剥到两侧最小度 $m^{3-o(1)}$。选一条参照末行 $j_0$，给它的每个邻点 $p$ 附上对应代表路的第一步斜率
$$
                                U_p=s_{i(p,j_0)}.
$$
可使 $(x_p,y_p,U_p)$ 避开短方程。理由是由 $j_0$ 起步的反向三步路上，取最后点两坐标及与之相邻的行斜率，满足 [1937](1937_a_matching_criterion_for_coordinate_choices_on_rooted_trees.md) 的分配条件。具体地，头两边都交给第一步的点，末边交给第二步的行。这是逐根可给私有参数的检验。因此对每个固定预算，除有固定幂节省的根外，该根至多有 $m^{3-\delta}$ 条坏路，即使针对它单独选最坏的参数。对参数数目、预算放宽次数及门槛 $MD^k$ 用逐个固定预算的结论，所需门槛取超过相应固定幂的一项，照 [1958](1958_five_free_coordinates_of_a_seven_step_walk_with_fixed_ends.md) 第 2 节让所检验的前缀充分慢地增长。任一合格指数最终超过相应门槛。可在剥好的 $m^{3-o(1)}$ 条行中选 $j_0$ 同时满足这些要求。

只留 $j_0$ 的邻点发出的代表路，仍有 $m^{6-o(1)}$ 条。此后把 $j_0,V_{j_0}$ 放进公共参数。$w_p$ 和 $V_j$ 都无需有界。

<a id="s3"></a>

## 3　同一个私数产生两个输出

在任一保留路上写 $X=x_p,Y=y_p,S=s_i,T=U_p$。原来的两份读法分别以 $j$ 和 $j_0$ 为末行。给定 $j,V_j$ 及公共参数后，它们从 $(X,Y,w_p)$ 读到 $(S,T)$。把 $X,Y$ 也作为输出。按 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2) 第二点，用这三入四出的单值图，得到代参后非零的短式
$$
                      P(X,Y,S,T)=\sum_k P_k(X,Y,S) T^k
$$
在真实四元组上有归一化可忽略残差。这里代入的是 $j,V_j$ 及公共参数，$X,Y$ 仍然是变量。不同路经过消元可以使用不同的式子。

反向从 $j$ 起步时，$(X,Y,S)$ 恰好是第 2 节的三项。因此按 [1937](1937_a_matching_criterion_for_coordinate_choices_on_rooted_trees.md) 对每根的私表作检验，若 $R$ 为四元组误差指数，取合格 $R\gg_*T_0$，在满幂的余路上有
$$
                 \max_k|P_k(X,Y,S)|\ge e^{-T_0}\|P\|_\infty .
$$
否则对含最大系数的一项使用该检验。现在从 $j$ 起步依次给 $x_q,s_i,x_p$。算
$$
                       \widehat Y=b_j+s_jx_q+s_i(x_p-x_q).
$$
真实 $Y$ 的误差为 $O(\tau)$。在有界盒中以代参后范数归一化，梯度温和，所以换成 $\widehat Y$ 后系数下界至多减半，残差仍为可忽略量，且可取比 $T_0$ 大得多的合格指数。按 [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md) 单值读根，读出 $U_p$。

于是第 1 节适用 $d=3$，根 $j$ 的附加数据只有 $V_j$。式 (1) 需要至少五个实数，矛盾。$\square$

这里允许两个端点的私表都随全图选择。两端每次各取两个独立实数的情况仍不由此定理处理。也没有据此排除上极限主幂 $3/2$。
