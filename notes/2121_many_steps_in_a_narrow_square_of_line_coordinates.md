# 2121　很窄的方向格中，从少数行出发仍能让很多行收到足够多的不同交点

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md) · [1916](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md) · [1948](1948_group_generation_and_two_inputs_in_either_orientation.md) · [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md) · [1950](1950_short_polynomial_tests_with_private_parameters_in_each_box.md) · [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md) · [有限核验](../experiments/handbook_20261223/thin_direction_blocks_and_stationary_elimination.py)

<a id="main"></a>

假设平面一般凸集弱网的上极限主幂为 $3/2$。图和短预算用 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md)、[2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md#s1)。以下直接给行分格。同一格内的行数和点数可以很不平衡。

<a id="s1"></a>

## 1　格子可以取得多窄

取任意固定 $0<a_0<1$。对有限个固定的 $a\in[a_0,1]$，写 $B=m^a$，在行平面 $(s,b)$ 上按边长 $\asymp B/m$ 分正方格。可用同一套二进格向上取整，最大层并为全图一格。每条行在每层只属于一格。给定 $m^{4-o(1)}$ 面旗，保留同幂旗集，能使每层每个非空格中

$$
 \begin{array}{c|ccc}
    &\text{行数 }n&\text{点数 }v&\text{旗数}\\ \hline
    \text{量级}&mB^2&m^2 B&m^2 B^2
 \end{array}
 \qquad
     \deg(i)=m^{1+o(1)},\qquad \deg(p)=Bm^{o(1)}.                   \tag{1}
$$

表中数字容许一致的 $m^{o(1)}$ 因子。点按格作副本。任何一层点副本合计至多 $m^{4+o(1)}/B$。

事实上，同点斜率间距给出点度上界，过该点的行坐标在 $b=y_p-sx_p$ 的 $O(\tau)$ 邻域，故每个斜率区间只用常数格。由 [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#main) 的球估计，行数至多 $m^{1+o(1)} B^2$。各层同时剥去度低于相应标称度除以充分大次幂因子 $K=m^{o(1)}$ 的副本，由副本总数可使损失不足一半。在每个非空格用遗传关联界。若有 $e$ 面旗，则
$$
     e\le m^{o(1)}\big((e^2/(mB))^{2/3}+ e/m+e/B\big).
$$
所以 $e\ge m^{2-o(1)} B^2$。其余各项由度数界得出。这里对 $a_0$ 只要求固定且为正。

以下也用两个局部排除结论。

* 每格给至多 $(m B^2)^{2/3}m^{-\gamma}$ 组参数，$\gamma>0$ 固定，每组固定维。能从其中一组短读行的两坐标至可忽略误差的旗不能有满幂。
* 有 $\zeta=\zeta(a_0)>0$，每格给至多 $m^\zeta$ 组固定维参数，每旗另选一组，代入后 $(x_p,s_i,b_i)$ 仍避开短方程。可换成 $(x_p,y_p,s_i)$ 或取其中任意子组。短函数在合格半径上的真值、解析性与有界输出的导数控制也可用。

核对 [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#read)、[1950](1950_short_polynomial_tests_with_private_parameters_in_each_box.md#main) 的适用性。第一项以行为目标侧，在 [1948](1948_group_generation_and_two_inputs_in_either_orientation.md) 取两度数为 $B,m$；第二项在相应方向使用同篇的两输入插值。该篇对指数在 $[a_0,1]$ 上一致。把 [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#grow) 的起始亏损改成 $a_0/32$，层间指数步长至多 $a_0/200$。若已知任一侧比例至少 $m^{-z}$，$z\le a_0/8$，从已知侧发出的旗，落到仅有一位已知邻居处的至多为对侧标号数，在这个范围内可略。其余按关联界使对侧比例至少为 $m^{-z/2-o(1)}$。升层另付至多 $2a_0/200$ 的指数亏损，故能恢复到根。用 [1948](1948_group_generation_and_two_inputs_in_either_orientation.md) 的目标亏损 $a_0/64$，设第二种更新每个输出最多用 $K_0$ 个组，取 $\zeta K_0<a_0/128$ 即可。额外层可在剥度前插入。随后 [1950](1950_short_polynomial_tests_with_private_parameters_in_each_box.md#one) 的行上插值、对偶及读根证明逐项适用，两侧最小度都超过任意短次数的固定幂。导数界用 [1956](1956_stable_inverse_branches_from_two_approximate_readings.md) 引理 1 的同一论证，每份公式只用所在格的一组参数。特别是**单独 $(s_i,b_i)$**、**单独 $(x_p,y_p)$** 都有第二项的结论。各项从满幂反例重新剥度，故允许先作任意满幂限制。

<a id="s2"></a>

## 2　多走几步，去掉小特征值的影响

在 (1) 的格内用零一矩阵 $A$，行在前。置 $d=mB$。对所有正整数 $l$ 满足
$$
                2l\ge 2+1/a_0
$$
且 $l$ 固定，有
$$
                   \operatorname{tr}((AA^*)^{2l})\le d^{2l}m^{o(1)}.      \tag{2}
$$
事实上在 [1916](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md#main) 第一式，点度比例取 $B/m$，旗数至多 $m^{2+o(1)}B^2$。斜率、横距和共同邻居满足其条件。乘回 $m^2$，得第 $k$ 大特征值
$$
                 \lambda_k(AA^*)\le m^{o(1)}(m+d k^{-1/3}).
$$
因 $2l>3$，第二项求和足够，第一项用 $n\le B^{2l}m^{o(1)}$。所有上界对后续子图保持。

可以再要求每条行 $i$ 都满足
$$
                \sum_j ((AA^*)^l)_{ij}^2
                         \le \frac{d^{2l}}{m B^2}\,m^{o(1)}.             \tag{3}
$$
先按 (2) 在每格删去大于标称均值乘充分大次幂因子的行，所有层同时删。按最大行长损失可小于所给余旗的一半。随后重做第 1 节剥度，(3) 只会改善。也可以在新给定的满幂旗集上重做这两步。

<a id="s3"></a>

## 3　按交点数更新

固定 $0<\eta<1$。称若干行已知。若一条尚未知的行在至少 $m^{1-\eta}$ 个不同邻点处各遇到一条已知行，下一轮将它也列为已知。假设初始至少有
$$
                           (m B^2)m^{-\eta/2}
$$
条已知行。在满足 (1)、(3) 的格内，至多 $l$ 轮后已知行至少 $(m B^2)m^{-o(1)}$ 条。

由全部初始行走 $l$ 次“行、点、行”，只用相邻两行不同的步。每次有 $d m^{-o(1)}$ 种选择。第一次没有到达该轮已知行的那一步，终行任意，但交点不足 $m^{1-\eta}$ 种，每点倒推上条行至多 $B m^{o(1)}$ 种。前后其余各步至多 $d m^{o(1)}$ 种。故坏路合计至多
$$
                  l(mB^2)d^l m^{-\eta+o(1)} .
$$
这一步按交点数，不能把同一交点上的许多已知行当作许多次独立试验。存在一条初始行送出 $d^l m^{-o(1)}$ 条成功路。由 (3) 及 Cauchy 得所称不同终行数。这个论证沿用 [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#paths) 的第一次失败计数。

<a id="s4"></a>

## 4　把初始比例再换成固定个起点

假设每条行上，从任意至少 $m^{1-\eta}$ 个不同邻点中可选至多 $r$ 个作一次更新的见证。还要求选点时能贪心进行，每一步可取的点至少有本行邻点数减 $m^{1-\eta}$ 个，或已选完。每个见证只要另有一条已知行经过即可。

若 $a r<\eta/2$，可只用 $r$ 条初始行，经一次这样的见证更新及第 3 节的 $l$ 次更新，得到 $(m B^2)m^{-o(1)}$ 条行。确实在该格独立均匀地抽 $r$ 条行。对给定目标行，每一步都有 $m^{1-o(1)}$ 个点可用，分别给出 $B m^{-o(1)}$ 条不同的相交行，且两行至多共一点。故完成见证的概率至少 $B^{-r}m^{-o(1)}$。按期望可固定起点使第一轮达到第 3 节门槛。若 $r=0$，第一轮就能得到全部行。

若从 $B$ 到 $B'$，只要 $a'-a<\eta/4$，一个非空子格中取得的 $(mB^2)m^{-o(1)}$ 条已知行已足以在父格用第 3 节。这时起点仍可共用原来的固定个数。
