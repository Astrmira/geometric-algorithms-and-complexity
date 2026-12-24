# 1189　五维四单形的切割界，去掉支撑方向限制

2026-12-24 UTC · [手册原问，§47.6 第 7 问](https://arxiv.org/pdf/1702.03676#page=22) · [约定和极限](151_handbook47_cuttings_and_exact_subdivisions.md) · [原先的分组情形](1182_the_sharp_cutting_bound_for_five_dimensional_inputs_with_grouped_support_normals.md#main) · [English proof](#english)

<a id="main"></a>

## 1　五维结论

**定理 1。** 给定 $\mathbb R^5$ 中 $n$ 个有标号的闭四维单形。令 $m$ 为其中有公共点的无序五元组数。对任意实数 $1\le r\le n$，存在一份开部两两不交、闭包盖住空间的五维单形切割，每只开内部至多遇到 $n/r$ 个原标号，单形数至多
$$
                    \boxed{C\left(r^4+m(r/n)^5\right).}           \tag{1}
$$
常数与方向、相对位置、形状和 $r$ 均无关。这里允许增加顶点，公共墙两侧不必共形，外框以外用固定数目无界单形。真实五元交只计一次，不计未在原片上实现的支撑交。

<a id="local"></a>

## 2　在一只简单室中核对三个维数

在 [第一次合并](1156_erasing_old_seams_and_counting_actual_line_segments_in_every_fixed_dimension.md#main) 和 [局部补抽](1157_paying_for_all_local_arrangement_vertices_before_the_final_simplicial_fill.md#main) 后，考虑严格内框中的一只简单室。记 $v,h,g$ 为其顶点数、全部面数和旧面数。取 $\theta=1/100$，固定 $0<\eta<\theta/8$。

若 $v\le s^{1/2}$，直接按旗标填充，大小和各维开穿越至多 $C v$。若 $v>s^{1/2}$，用 [定理 1](1187_a_weighted_core_for_plane_sections_and_a_finite_distribution_of_fillings_in_dimension_five.md#main) 的同一分布。每份成品的单形数至多
$$
                         C_\eta v h^\eta\le C_\eta v^{1+\eta}.
$$
第二步因为简单多胞体的顶点每个关联五张面，每张面至少有五个顶点，故 $h\le v$。特别地，满足 [大室](1173_an_almost_quadratic_size_allowance_for_the_large_chambers_in_every_fixed_dimension.md#main) 要求的次二次规模，可用 $\tau=1/2$。分布的候选数最多为原顶点子集数，$v\le 2\binom h2$，所以有只依赖 $h$ 的上界。对未切的所需截面，分别有
$$
\begin{array}{c|c|c}
     k & \text{开穿越上界} & \text{适用方式}\\ \hline
     1 & C_\eta h^{1-\delta_1} & \text{逐份}\\
     2 & C_\eta(1+g)^2h^{2-\theta/2} & \text{逐平面期望}\\
     3 & C_\eta h^{2+\eta} & \text{逐份}
\end{array}                                                       \tag{2}
$$
其中 $\delta_1>0$ 由 [直线估计](1186_a_near_linear_size_filling_with_sublinear_line_cost_in_the_number_of_facets_in_dimension_five.md#main) 及 1187 的外层处理给出。三维一行只用了总数。

<a id="global"></a>

## 3　把所有估计放在同一尺度

取 $\delta=\min(\delta_1,\theta/2,1-\eta,1/4)>0$。令 $b=s^\beta$，严格内框中 $g\le G=C b^8$，$h\le H=C s\log(s)b^8$。于是 (2) 三行都至多
$$
                  C(2+G)^2 H^{k-\delta}.
$$
例如先取 $\beta<\min(\delta/200,1/2000)$，再取充分大的固定 $s$，则对每个 $k$ 都至多 $C s^{k-\delta/2}$。小室有同一界。无需使 $\eta$ 小于 $\beta$。

为说明总量，旧单形数记为 $F$。小室用 1157 式 (1)，$F$ 的系数至多
$$
      C\big((s\log s)^3 b^{100}+(s\log s)^4/b\big)=o(s^4).
$$
有全新顶点的大室由真实五重交或原边界面支付。其余大室由 [式 (2)](1173_an_almost_quadratic_size_allowance_for_the_large_chambers_in_every_fixed_dimension.md#sum)，即旧面上四维室复杂度平方和，以及 $v^{3/2}\le s^{-1/4}v^2$，得到系数至多
$$
                   C s^{-1/4}G^2 H^4\log^5(2+H)b^5=o(s^4).
$$
用的是 Aronov 和 Sharir [定理 2.1](https://cse.engineering.nyu.edu/tr/tr-cis-2000-08.pdf#page=7) 的四维情形。这里第一批合并体的期望数量已包括在 $b^5 F$ 中。

现在用 [逐截面期望归纳](1188_pointwise_expected_section_visits_suffice_in_the_weighted_cutting_induction.md#test)。对 $j=1,2,3$ 分别有 $k=4-j$，所以来源于未切截面的自身系数至多 $Cs^{4-\delta/2}$。其他被切到访进入更高编号，最后一层截面是单点，按 [式 (2)](1155_one_rim_and_several_supports_in_arbitrary_dimension.md#main) 计。按 [第 4–5 节](1158_a_sufficient_sublinear_flat_crossing_condition_for_the_full_cutting_problem.md#weights) 依次选择权重，使加权费用满足
$$
        Z^+\le \tfrac12 s^4 Z + A_s(r^4+mp^5),
                         \qquad p=r/n .
$$
半配额容纳换输入时的闭接触。由常数初始规模逐层归纳，对 $p$ 大于固定阈值的情形在各格内作常数规模的完整排列。对任意原输入在充分小邻域中完成有限轮后取极限。得到 (1)。$\square$

<a id="chain"></a>

## 4　证明中新增的两点

1. [同向棱](1183_counting_vertices_of_a_clipped_simple_polytope_by_old_faces_and_new_constraints.md#clip) 和 [随机放松](1184_peeling_an_inner_polytope_with_one_order_for_total_size_and_every_line.md#proof) 把一块的顶点上界与全部块的顶点总数分开。前者用两道紧约束收费，后者用界面顶点的望远镜求和。[递归](1185_shrinking_the_vertex_count_to_the_next_lower_power_of_the_facet_count.md#depth) 因而能在不大幅增加总量的条件下将顶点数降到面数的 $1+\sigma$ 次幂。
2. 对二维截面不用最大穿越数。先固定任意权重，用少量顶点的凸包使每只外层单形只能遇到很小的截面质量。再按有限极小极大取一个分布，在下一份测试输入固定后相加期望。只选一份确定的输出继续归纳。

连同 [三维证明](1154_the_handbook_cutting_bound_for_triangles_in_three_dimensions.md#main) 和 [四维证明](1165_the_handbook_cutting_bound_for_tetrahedra_in_four_dimensions.md#main)，目前原题的 $d=3,4,5$ 均有对应推导。五维不再需要 1182 的方向条件。六维时 1183 中的主计数从两张紧面变成三张紧面，1185 的末端阈值变成 $H^{2+\sigma}$。本证明未由此推出任意固定维数的原题。

<a id="english"></a>

## English proof

For $n$ labelled closed four-simplices in five-space let $m$ count the unordered five-tuples with an actual common point. The desired size is $O(r^4+m(r/n)^5)$ for every real $1\le r\le n$.

Apply the two samples of Notes 1156 and 1157. In a strict inner frame use flags up to $s^{1/2}$ vertices. Above this threshold use the finite distribution of Note 1187. Every outcome costs $O(vh^\eta)\le O(v^{3/2})$ because $h\le v$ for a simple polytope. Line and three-flat counts are deterministic. The plane bound is pointwise in expectation. These are exactly the three bounds in (2).

Choose $\beta$ as in Section 3, after fixing the positive savings. Each test dimension saves a fixed power of $s$ on its diagonal term. The linear small chambers use Note 1157. For large chambers with every vertex on an old facet, the sum of squared chamber complexities on each old four-dimensional wall gives the displayed $o(s^4)$ bound by Note 1173. A chamber with an all-new vertex is already paid for by actual intersections or a rim. Use Note 1188 and then the deterministic weighted selection, induction and compactness of Note 1158. No restriction on normals remains. The argument does not settle unrestricted dimensions six and higher.
