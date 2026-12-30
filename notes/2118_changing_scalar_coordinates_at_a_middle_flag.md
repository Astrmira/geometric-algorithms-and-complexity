# 2118　从两端各两项的预测得到能更换参照的标量传递

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1937](1937_a_matching_criterion_for_coordinate_choices_on_rooted_trees.md) · [1956](1956_stable_inverse_branches_from_two_approximate_readings.md) · [2116](2116_replacing_two_unbounded_private_reals_by_observed_path_coordinates.md) · [2117](2117_two_marked_coordinates_and_five_inputs_at_distance_two.md) · [有限核验](../experiments/handbook_20261223/changes_of_scalar_coordinates_and_two_private_reals.py)

<a id="main"></a>

沿用 [2116](2116_replacing_two_unbounded_private_reals_by_observed_path_coordinates.md#main) 的反设、八个有界输入及满幂关系。以下只在这份关系上用路径 $p,i,q,j$。改看**中间旗** $q,i$，把 $p$ 看成行 $i$ 选的参照，把 $j$ 看成点 $q$ 选的参照。定义
$$
 \begin{aligned}
   X&=(x,y)=(x_q,y_q),\qquad L=(s,b)=(s_i,b_i),\qquad Z=(x,s,b),\\
   z&=(s_j,V_{j,2}),&u&=V_{j,1}  &&\text{在点 }q,\\
   w&=(x_p,U_{p,2}),&v&=U_{p,1}  &&\text{在行 }i .
 \end{aligned}                                                       \tag{1}
$$
以下 $L$ 作行坐标，精度上限仍取 $\log(1/\tau)$。每端的 $(z,u)$ 或 $(w,v)$ 称为一份参照数据。固定端点和参照标号以后数据固定。

<a id="s1"></a>

## 1　要从反设中取得哪些函数

可以在 $m^{4-o(1)}$ 面中间旗上，给每个用到的点和行各固定一份参照数据，使每旗有短式
$$
          u\simeq F(Z,z,w,v),\qquad v\simeq G(Z,z,w,u).              \tag{2}
$$
固定 $Z,z,w$ 时局部互逆，前三阶导数、邻域半径倒数、标量方向导数的倒数均有温和上界。定义点端的换算
$$
                            u'=H_q(X,z,z',u) .                     \tag{3}
$$
每个点可固定一份备用参照 $(z',u')$ 和一份短式 $H_q$，**在它的每面余旗上使用同一份**。行端也有 $(w',v')$ 和 $K_i(L,w,w',v)$。它们在真值处的误差可忽略，满足相同的局部导数与半径要求。备用参照的两项中哪一项作标量可以预先另选，第一坐标 $s_{j'}$ 或 $x_{p'}$ 总是留在二元向量里。

固定 $z'$ 时，把点端改成备用参照，存在**不使用 $z$** 的新传递式 $F^{q}$，在当前旗上满足
$$
 H_q\big((x,sx+b),z,z',F(Z,z,w,v)\big)
                     \simeq F^{q}(Z,z',w,v).                        \tag{4}
$$
式 (4) 包括真值处对 $(Z,z,w,v)$ 的全部一、二阶偏导。换行端时用
$$
             F(Z,z,w,v)\simeq F^{i}\big(Z,z,w',K_i(L,w,w',v)\big).  \tag{5}
$$
$F^i$ 不使用 $w$，也有同样的二阶结论。两式的反向传递也成立。只要求一次改一端。

还有一个计数条件。每面余旗都另有 $m^{1-o(1)}$ 个点端备用参照可用于这面旗，各有自己的 $H$ 和 (4)。在全部原始点与邻行参照上，$(X,z',u')$ 避开短方程，按 $m^{4+o(1)}$ 计。后一检验在所用的满幂子族上保持。对偶也成立。

<a id="s2"></a>

## 2　单面中间旗

由 [2116](2116_replacing_two_unbounded_private_reals_by_observed_path_coordinates.md#main) 第 3 项，在
$$
                         (Z,z,w,u,v)                               \tag{6}
$$
去掉任意一项标记分量，即 $u,v,z_2,w_2$ 中任一项，其余八项都避开短方程。这里只改变了五个几何坐标。确实从 $P,J,s_i$ 到 $s_i,b_i,x_q,x_p,s_j$ 用
$$
                   b_i=y_p-s_i x_p,\qquad x_q=(b_i-b_j)/(s_j-s_i).
$$
误差为 $O(m\tau)$，反向为多项式。该变换在一个固定开集上有有理逆。将检验式代入并清分母后，系数范数至多放大 $\exp(D^{O(1)})$，且至多缩小同样的倍数。在正逆式分母离零有固定距离的固定小盒上作逐变量插值即得下界，见 [1937](1937_a_matching_criterion_for_coordinate_choices_on_rooted_trees.md) 第 3 节。剩下的 $m^{O(D)}$ 精度费用也可吸收。

九项合在一起有短关系。可用 [2116](2116_replacing_two_unbounded_private_reals_by_observed_path_coordinates.md#s4) 第二点的读取和 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2) 的投影，或直接换元。由 [1956](1956_stable_inverse_branches_from_two_approximate_readings.md) 读出标量的双向局部逆，得到 (2)。四种选取标量的方式可在同一满幂族上使用，因为各投影的排除性质同时成立。固定各式供后面使用。

<a id="s3"></a>

## 3　同一行换一个参照

考虑 $p,i,q,j$ 和 $p',i,q,j$ 同时存在的记录。只讨论有 $m^{7-o(1)}$ 份的族，后面可以按第 4 节选择。令 $w',v'$ 来自 $p'$。先在
$$
                            (L,w,v,x_{p'},U_{p'})                    \tag{7}
$$
中取前一个参照的两项标记，并尝试依次加入后一份的两项标记。根 $L$ 和两个参照横坐标都保留。按 [2117](2117_two_marked_coordinates_and_five_inputs_at_distance_two.md#s3) 至少能加一项，把能加的那一项放入 $w'$。此处若第一次尝试失败，按 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2) 保留一份能从已有项读出它的满幂子族，再试另一项。总能先剥到每个用到的 (7) 有 $m^{2-o(1)}$ 个补法，选完补回。

**不能加完两项。** 否则八项全独立。添入 $x_q,s_j$ 仍独立，得到十项。十二项总表中若可再添 $V_{j,2}$，则用两份 (2) 从 $V_j$ 反过来读 $v,v'$ 就会有矛盾。具体地，给六个几何量
$$
                       L,\ x_q,\ x_p,\ x_{p'},\ s_j
$$
及 $V_j,w_2,w'_2$ 共十项，能重算全部十二项。用 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2) 的输入数限制即可。如果不能再加 $V_{j,2}$，同节给从前十项读取它的短式，再用 (2) 补 $V_{j,1}$。这违反 [2117](2117_two_marked_coordinates_and_five_inputs_at_distance_two.md#s3) 的五项下界。

所以在 (7) 留下七项，$v'$ 有读数 $K_i(L,w,w',v)$。这个函数可按 $(i,p,p')$ 单独固定，不依赖 $q,j$。七项添 $x_q,s_j$ 后，还必须能添 $V_{j,2}$，否则又可读出整个 $V_j$，与五项下界矛盾。于是
$$
                             (Z,z,w,w',v)                          \tag{8}
$$
十项避开短方程。

在 (8) 上，(5) 两边相差可忽略。各项均有温和前三阶界，对 $K_i$ 用 [1956](1956_stable_inverse_branches_from_two_approximate_readings.md) 引理 1。将两侧差的绝对值至多 $e^{-R}$ 作短真值检验，取合格 $R\gg_*T\gg_*S$。按 (8) 使该界在半径 $e^{-T}$ 的球内保持。以步长 $e^{-T}/4$ 作一阶及二阶差分，误差为 $O(e^{-R+2T}+\exp(MD^{O(1)}-T))$，可忽略。于是 (5) 的二阶结论成立。对 $v$ 求导还得到 $K_{i,v}$ 的温和下界。要反过来写，用两边的局部逆求导。标量一阶逆只除一次一阶导数，二阶逆也只除一阶导数的固定幂。两个真值处的位置误差可用三阶界吸收。此处不需要把换算的逆当作输入公式。对 (4) 在点端同理。

<a id="s4"></a>

## 4　各顶点先固定两份参照

按 $(q,i)$ 把原三步路分组。在每组将 $p,j$ 连边，跨所有组有 $m^{6-o(1)}$ 条。每组两侧至多 $O(m)$ 个。一起剥去在组内度过小的项，可留满幂且所有非空局部度都至少 $m^{1-o(1)}$。对每条余边另选 $p'$ 与 $j$ 相连，另选 $j'$ 与 $p$ 相连。共有 $m^{8-o(1)}$ 份选择。没有要求 $p',j'$ 也相连。

先将第 3 节用于去掉 $j'$ 的投影。一个投影最多补 $O(m)$ 次，先留有 $m^{1-o(1)}$ 个补法的投影，处理后再补回。然后对去掉 $p'$ 的投影用对偶版本。两次都只用满幂限制，已固定的 (2) 不动。每次 (7) 的换算从对应一侧的三标号选定，故同一顶点的同一对参照不必在不同旗上改用不同的换算。若需选择哪一项作备用标量，按固定有限种位置先限制到满幂即可。

最后略去补法少的 $(q,i,p,j)$，使每个余下的四元组都有 $m^{2-o(1)}$ 种 $(p',j')$ 可补。每个点 $q$ 独立均匀选两个相邻行，每条行 $i$ 独立均匀选两个相邻点，作为本端的原参照及备用参照。每份保留选择被选中的概率至少 $m^{-4-o(1)}$。可固定一次使 $m^{4-o(1)}$ 面旗合格。这里在一面旗上同时固定两端各两份参照，故不同选择不重计同一面合格旗。

每面合格旗在固定原参照后仍有 $m^{1-o(1)}$ 个不同的点端备用参照可替代。最后的五项检验只需对原来用于预测的点端参照行 $j'$ 计数。$(J',V_{j'})$ 避开短方程，添一面旗的 $x_q$ 由 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) 仍独立，代入 $y_q=s_{j'}x_q+b_{j'}+O(\tau)$ 即得 $(X,z',u')$ 的结论。
