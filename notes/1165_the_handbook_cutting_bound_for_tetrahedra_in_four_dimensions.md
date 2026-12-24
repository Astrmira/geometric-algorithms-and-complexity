# 1165　手册第 7 问的四维情形

2026-12-24 UTC · [手册原题](https://arxiv.org/pdf/1702.03676#page=22) · [三维](1154_the_handbook_cutting_bound_for_triangles_in_three_dimensions.md#main) · [未切截面](1159_it_suffices_to_control_sections_that_avoid_all_new_facets.md#main) · [同一次填充](1164_pay_extra_filling_cost_only_for_large_cells_whose_vertices_all_lie_on_old_facets.md#main) · [English proof](#english)

<a id="main"></a>

## 1　四维上界

**定理 1。** 给 $\mathbb R^4$ 内 $n$ 张有标号的闭三维单形，令 $m$ 为具有公共点的无序四元组数。对每个实数 $1\le r\le n$，存在闭四维单形划分，外部允许标准无界单形，开内部两两不交，每只开内部至多遇到 $n/r$ 个标号，规模
$$
                       \boxed{O\big(r^3+m(r/n)^4\big).}          \tag{1}
$$
允许相邻单形对公共边界采用不同剖分。允许任意退化位置。在 $r=n$ 时可进一步做到开内部完全避开输入，规模 $O(n^3+m)$。

以下直接使用 1164 的**合计**估计，无须求出 1158 的逐室近线性填充。只有 1161–1163 的内部不交划分用于 (1)，不把 1160 的覆盖当成划分。

<a id="state"></a>

## 2　归纳中的三个数

在紧大单形中工作。固定旧划分 $\mathcal D$，有 $F$ 只四维单形。当前输入对它相对一般，顶点坐标代数独立。设每只旧开格至多碰 $1/q$ 个标号，$u=nq\ge1$。另记
$$
 \begin{aligned}
   U_1&=q\sum_{P\in\mathcal D}\#\{E:\operatorname{aff}E
                                                  \cap P^\circ\ne\varnothing\},\\
   U_2&=q^2\sum_{P\in\mathcal D}
         \#\{(E,l):l\ne i(E),\
                 \operatorname{aff} E\cap H_l\cap P^\circ\ne\varnothing\}.
 \end{aligned}
$$
$E$ 遍历输入四面体上带母标号 $i(E)$ 的三角形面，$H_l$ 是另一张输入的支撑超平面。这里特意计算完整仿射平面和整条直线。若在后者再交另一位支撑，至多得一个点，因此 1159 的 $\bar X_3$ 至多 $4u^3$。

令 $s$ 为待固定的充分大倍率，$p=sq$，$r=np$，$N=r^3+mp^4$。取 $p\le p_0$，$p_0$ 足够小。第一轮按 1156 改变旧分界，第二轮用 1157 的实际名单补抽。按 1164 取室内划分，令内框回到原框，得 $F'$ 只单形。输入在各开单形上有 $1/(2p)$ 的配额。由 1164，
$$
            \mathbb E F'\le a_0(s) F+B_s(U_1+U_2+N),
                             \qquad a_0(s)=o(s^3).                \tag{2}
$$

<a id="flags"></a>

## 3　同一个结果上的截面到访

在看过抽样后，下一份输入按 1159 式 (2) 取充分近的一般位置，以 $p$ 计权得 $U_1^+,U_2^+$。按 1159 第 3–4 节的测试方法，第二轮切穿截面须用定义之外的另一位标号，故费用转入高一项。若第二轮完全不切，整个截面仍在一只排列室，穿越次数用 1164 式 (3)。因此
$$
 \begin{aligned}
       \mathbb E U_1^+&\le C s^{3-\xi} U_1+B_s(U_2+r^3),\\
       \mathbb E U_2^+&\le C s^{3-\xi} U_2+B_s r^3 .              \tag{3}
 \end{aligned}
$$
具体地，$U_1$ 的权重乘 $s$ 而平面至多进入 $Cs^{2-\xi}$ 只新单形。$U_2$ 的权重乘 $s^2$ 而直线至多进入 $Cs^{1-\xi}$ 只。直线的两端确实位于旧面，因为使用的是**整条**直线，且所有新支撑均避开它在该开 $Q$ 内的部分。取任何严格内框时，端点仍不遇新支撑。经过一张新支撑的到访则一律用高一项，即使只切过一次。每只 $Q$ 涉及的全部单形数对固定 $s$ 有上界。

这里 (3) 表示对每次抽样都有适用于所有充分小测试的同一份上界，再对它取期望。其共同指示量列在 1155 式 (4) 和 1158 式 (3)。同一份新划分不随被测平面或直线改变。

<a id="close"></a>

## 4　常数选择与还原

取 $s$ 使 (2)、(3) 的三项自身系数都不超过 $s^3/8$。以同一个 $B_s$ 放大非自身项的常数。取
$$
       \lambda_1\ge\max(1,8B_s/s^3),\qquad
       \lambda_2\ge\max(1,8(1+\lambda_1)B_s/s^3).
$$
令 $Z=F+\lambda_1 U_1+\lambda_2 U_2$。把三条估计相加并按共同上界选抽样结果，得到对充分近的下一份一般输入
$$
                     Z^+\le \tfrac12 s^3 Z+A_s N .              \tag{4}
$$
取 $p_0$ 使 $c_4 p_0\log s\le1$ 且 $20\le1/(2p_0)$。按 1158 第 4 节，任意一只新四维单形至多有二十个原标号只接触闭部。所以下一份输入的配额仍为 $1/p$。

从 $1\le r_0<s$ 出发，用 1157 的一次常参数抽样，在大框内得到常数规模和半配额，再取测试输入。开始时 $U_j\le 4F r_0^j$。按 1158 第 5 节在目标输入的任意小邻域内逐级做完有限次放大，各次 $m$ 不超过目标值。由于
$$
                s^3((r/s)^3+m(p/s)^4)\le r^3+mp^4,
$$
由 (4) 得 $Z\le C(r^3+mp^4)$。令邻域缩到目标输入，保留最后的单形划分。151 的开内部极限给出任意输入的结果。

若 $p>p_0$，在 $p_0n$ 的切割上用每格常数张支撑超平面直接作精确划分。若 $p_0n<1$ 就在大框内直接切全部支撑。框外添固定数目无界单形。这证明 (1) 和零冲突端。$\square$

<a id="scope"></a>

## 5　证明边界

| 环节 | 结论 |
|---|---|
| [1156](1156_erasing_old_seams_and_counting_actual_line_segments_in_every_fixed_dimension.md)、[1157](1157_paying_for_all_local_arrangement_vertices_before_the_final_simplicial_fill.md) | 所有固定维数的合并与两轮抽样，配额对任意后续单形有效 |
| [1155](1155_one_rim_and_several_supports_in_arbitrary_dimension.md)、[1158](1158_a_sufficient_sublinear_flat_crossing_condition_for_the_full_cutting_problem.md)、[1159](1159_it_suffices_to_control_sections_that_avoid_all_new_facets.md) | 测试截面、升到下一编号的计价和加权归纳 |
| [1161](1161_inside_and_outside_hierarchies_for_the_join_of_two_three_dimensional_bodies.md)、[1162](1162_a_polynomial_partition_for_all_chords_between_designated_facets_in_dimension_four.md) | 四维旧面间的直弦，使用三维面向内及向外两种分层 |
| [1163](1163_counting_early_cut_edges_in_three_dimensions_gives_a_power_saving_for_plane_stabbing_in_four.md) | 平面在四维中穿越严格次二次只单形 |
| [1164](1164_pay_extra_filling_cost_only_for_large_cells_whose_vertices_all_lie_on_old_facets.md) | 同时实现穿越界，用旧面内的平方和支付大室 |

第 7 问要求所有固定 $d\ge3$。本篇与 1154 分别给出 $d=4$、$d=3$，没有在本篇推出五维及以上。

<a id="english"></a>

## English proof

For tetrahedra in four dimensions, use the number of simplices and two weighted open visit counts. The probes are the full planes of the triangular boundary faces and their lines of intersection with other input supports. One more independent support gives a point and the last count is at most $4u^3$.

The aggregate filling estimate of Note 1164 gives (2), with a half quota. For a test flag cut by a second-round support the extra label raises the flag index. An uncut line runs between old facets. Thus the simultaneous plane and line estimates of that note give (3). The two powers of the probe weights are respectively $s$ and $s^2$. Choosing the two weights in order gives (4). Use a sufficiently small probability cap to preserve the quota after testing, and run the finite induction inside arbitrarily small neighborhoods of the target. Above the cap use exact local arrangements of bounded size. Compactness and the exterior cells give the result for arbitrary input. This proves the requested bound in dimension four.
