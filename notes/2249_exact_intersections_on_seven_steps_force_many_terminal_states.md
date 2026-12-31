# 2249　在每条边上精确求交，走七步以后回不到少数指定值

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1881](1881_comparing_real_drawings_using_only_relative_orders_on_individual_lines.md) · [1892](1892_power_loss_for_exact_incidences_of_moved_early_points_and_arbitrary_complex_lines.md) · [2248](2248_a_middle_edge_estimate_for_paths_with_prescribed_states.md) · [有限核验](../experiments/handbook_20261223/specified_states_closed_sums_and_denominators.py)

<a id="main"></a>

<a id="s1"></a>

## 1　允许沿路每次重选位置

假设平面凸集弱网的上极限主幂达到 $3/2$。取 [1895](1895_few_common_real_parameters_cannot_recover_superquadratically_many_early_labels.md) 的早图，按 [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md) 再选一次。两侧各有 $m^{3+o(1)}$ 个标号，度数 $m^{1+o(1)}$，每个起点的六步闭游走数至多 $m^{3+o(1)}$。早段的双向割线表示给出 [2248](2248_a_middle_edge_estimate_for_paths_with_prescribed_states.md#s1) 的矩形上界。仍用实际坐标 $(x_p,y_p),(s_i,b_i)$，同行横距和共点斜率差至少 $1/m$，旗上 $|y_p-s_i x_p-b_i|\le C\tau$。

每个点标号给一组状态，每一状态指定一个实点。每个行标号也给一组状态，每一状态指定一条非竖直实线。每条边上的部分双射都须满足

* 配对成功的两个状态给出精确关联的点和线。

它可以只允许一部分精确关联。不同状态可指定同一对象。下述两项要求只用于每标号选一个状态以后，在该选法的相配边上检查。须对所有选法成立。固定 $0<\eta<1/2$。

1. 每行以原来的 $x_p$ 排序后，新的横坐标可以分成至多 $m^{1/2-\eta}$ 个交错的单调子序列，或者至多 $m^{1-\eta}$ 个连续单调段。允许平局。也可对整张图交换两侧，改用共点斜率的次序。
2. 每行新的同横坐标重数、每点新的同斜率重数均至多 $m^\zeta$。

**定理。** 有 $\zeta,\delta>0$，只须按 $\eta$ 和固定早图序列选取。在上述条件下任一赋值至多相配 $m^{4-\delta}$ 面旗。固定 $l\ge7$，给定任意两个标号和各自的起末状态，合格游走至多
$$
                          m^{l-3-\delta/4+o(1)} .                   \tag{1}
$$
特别地，固定每个起点自己的初态，长度八且返回同一状态的游走合计至多 $m^{8-\delta/4+o(1)}$。中途回到已访问过的标号时，不要求重用上次的状态。

<a id="s2"></a>

## 2　重合标号和真实次序

若不存在这样的常数，可沿子列取 $\zeta\downarrow0$，有一份赋值使 $m^{4-o(1)}$ 面旗相配。按新位置给点分类，按新直线给行分类。取两边类大小分别在 $[u,2u),[v,2v)$ 的一档，仍有 $m^{4-o(1)}$ 面旗。固定一对类，因每个标号至多遇到 $m^{o(1)}$ 个该对侧类中的邻居，两类间的旗数至多 $2m^{o(1)}\min(u,v)$。对不同几何对象使用实点线关联界，故
$$
 m^{4-o(1)}\le m^{o(1)}\min(u,v)
       \left(\frac{m^4}{(uv)^{2/3}}+\frac{m^3}u+\frac{m^3}v\right).
$$
后两项合计至多 $m^{3+o(1)}$，第一项迫使 $\max(u,v)=m^{o(1)}$。各类均匀独立抽一个代表，按期望保留 $m^{4-o(1)}$ 面旗。现在画法在两侧均单射，相配行内横坐标互异，原有的单调分法限制到子序列后仍能用。

说明这里用 [1892 第三节](1892_power_loss_for_exact_incidences_of_moved_early_points_and_arbitrary_complex_lines.md#orders) 的整图版本。直接在上述旗上取临界子图，[1891](1891_subpower_complex_drawing_counts_field_degrees_and_approximate_covers_at_all_critical_densities.md) 给出四点标架下的域次数 $m^{o(1)}$。此时不需要从小块向母图生成。[1863](1863_separate_lists_on_each_early_line_for_actual_and_low_degree_real_drawings.md) 对实际早段和低次数精确实画法的分别取参证明给出二者的行内联合熵下界，再用 [1881 第二节](1881_comparing_real_drawings_using_only_relative_orders_on_individual_lines.md) 就排除了所给的两种单调分法。若先换标架，射影圆序的反向和改起点至多把段数翻倍，可将 $\eta$ 换成 $\eta/2$。对偶次序用同一联合熵论证。矛盾。

故有统一的 $\zeta,\delta$，可令 $\delta\le1$。代入 [2248 式 (4)](2248_a_middle_edge_estimate_for_paths_with_prescribed_states.md#s4) 得 (1)。

<a id="s3"></a>

## 3　沿真实位置的短线段求交

给每个点标号一小段
$$
                 (x_p(t),y_p(t))=(x_p,y_p)+t(a_p,c_p),
$$
每个行标号在斜率截距平面给一小段
$$
                 (s_i(u),b_i(u))=(s_i,b_i)+u(d_i,e_i).
$$
方向分量模至多一，任给固定 $K\ge1$。只走同时满足
$$
                 |c_p-s_i a_p|,\quad |d_i x_p+e_i|\ \ge m^{-K}    \tag{2}
$$
的边。两侧参数取 $[-m^{-K-3},m^{-K-3}]$，精确关联等价于
$$
    u=\frac{y_p-s_ix_p-b_i+(c_p-s_i a_p)t}
            {d_i x_p+e_i+d_i a_p t}.                                \tag{3}
$$
在两侧区间内正反求解的分母模至少 $m^{-K}/2$，因而是部分双射。任意赋值都保持两种实际次序且无平局。若从任一点或行的零参数出发，在固定步数内每步新参数模至多 $C_1 m^K$ 乘旧参数模加 $C_1 m^K\tau$。所以经过至多 $l$ 步，所有值都在
$$
                        [-\tau m^{O_K(l)},\tau m^{O_K(l)}]
$$
内，始终有定义。这里用 $\tau\le\exp(-m^{1-o(1)})$。

若可走的边数为 $m^{4-o(1)}$，任意固定偶数 $l\ge8$，起点在点侧的闭游走数为 $m^{l+o(1)}$，由 [2248 第四节](2248_a_middle_edge_estimate_for_paths_with_prescribed_states.md#s4) 的奇异值下界及原图上界。每个起点分别给至多 $m^{\delta/8}$ 个任意目标，合计至多 $m^{l-\delta/8+o(1)}$ 条路到达这些目标。于是即使每步都用精确求交，绕一圈后的偏差仍要在上述极短区间内取许多不同的值。这里检验的是相等，未给出不同偏差之间的统一最小距离。
