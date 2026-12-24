# 1154　手册第 7 问的三维情形，含任意退化输入

2026-12-24 UTC · [手册第 47 章第 7 问](https://arxiv.org/pdf/1702.03676#page=22) · [定义和外框](151_handbook47_cuttings_and_exact_subdivisions.md) · [双量归纳](1153_a_contracting_two_cost_recurrence_for_three_dimensional_simplex_cuttings.md#main) · [English proof](#english)

<a id="main"></a>

## 1　结论

**定理 1。** 设 $T_1,\ldots,T_n$ 是 $\mathbb R^3$ 中有标号的闭三角形，$m$ 是有公共点的无序三元组数。对每个实数 $1\le r\le n$，存在由闭四面体（外部允许标准无界单形）组成的空间覆盖，各自内部两两不交，每只开内部至多交 $n/r$ 个输入标号，单元总数为
$$
                    \boxed{O\big(r^2+m(r/n)^3\big).}             \tag{1}
$$
在 $r=n$ 时可进一步使每只开内部完全避开所有输入，大小 $O(n^2+m)$。常数为绝对常数。相邻单元的公共边界不要求共形。

本篇只断言手册中的 $d=3$。下面的证明使用三维凸多胞体的平面棱图。

<a id="induct"></a>

## 2　概率小的全部尺度

先固定严格包住输入的大四面体，假设输入顶点坐标代数独立。用 1153 中固定的 $s,\lambda,p_0,A$。对 $p=r/n\le p_0$ 证明大框内存在满足配额的四面体划分，使
$$
                F+\lambda X(p,\mathcal D)
                        \le K(r^2+mp^3).                         \tag{2}
$$

若 $1\le r<s$，在大框内独立以 $1000p\log s$ 抽标号，按 1152 第 2 节切开。这里名单长度为 $n$，入样数期望至多 $1000s\log s$，旧面数为四。该节只需这两条上界和抽样率，故仍给出正概率的满足配额且入样数有界的结果。也可取内框再回到大框。四面体数只依赖 $s$，而 $X(p,\mathcal D)\le 3np F\le 3s F$。故对某个绝对常数 $K_0$ 有 (2)。

若 $r\ge s$，对 $u=r/s$ 用归纳假设，$q=p/s$。由 1153，
$$
\begin{aligned}
 F'+\lambda X(p,\mathcal D')&
     \le \tfrac12 s^2 K\big((r/s)^2+m(p/s)^3\big)+A(r^2+mp^3)\\
     &\le (K/2+A)(r^2+mp^3).
\end{aligned}
$$
取 $K\ge\max(K_0,2A)$ 即可。按 $\lfloor\log_s r\rfloor$ 作归纳，适用于实数参数。没有让 $s$ 或常数随输入长度改变。

<a id="end"></a>

## 3　大概率端直接做精确划分

设 $p>p_0$。若 $p_0 n\ge1$，在 $r_0=p_0n$ 使用 (2)。每只旧开格最多碰 $1/p_0$ 个标号，按这些标号的全部支撑平面切开该格并四面体化。每格只给依赖 $p_0$ 的常数个新单元。新开格包含于旧开格，所有输入均不再进入。总数至多
$$
             C_{p_0}K\big((p_0 n)^2+m p_0^3\big)
                        \le C_{p_0}K(r^2+mp^3).
$$
若 $p_0 n<1$，直接在大框用全部支撑平面，代价仍有绝对上界。这也证明精确划分断言。

<a id="limit"></a>

## 4　还原任意输入与整个空间

用 151 第 3 节的紧性。让代数独立输入趋于给定输入，保持每个标号，三元组数最终不增加。极限满维单元内部不交且仍覆盖大框，开冲突数不会增加，零冲突也保持。框外取固定数目的无界单形，即得 (1)。$\square$

<a id="chain"></a>

## 5　核对所用引理

| 需要的结论 | 证明位置 | 在归纳中起的作用 |
|---|---|---|
| 只删严格内含的公共面，任选子集仍得凸体 | [1142](1142_erasing_a_common_polygon_inside_two_unmatched_facets_preserves_convexity.md#induct) | 允许改变父单元边界 |
| 未删面上的实际相交对有区域估计 | [1143](1143_a_zone_estimate_for_actual_pairs_across_the_unmerged_part_of_a_facet.md#line) | 在一层中给 $F/b$ |
| 截断合并森林，按真实交段计数 | [1144](1144_pruning_the_merger_forest_by_rim_mass_and_counting_line_visits_to_all_components.md#visits)、[1151](1151_regrouping_any_coarse_tetrahedra_with_a_uniform_bound_on_the_size_of_each_component.md#charge) | 不为每对相邻父格单独付费 |
| 直线穿过对数只四面体 | [1150](1150_linear_size_tetrahedra_with_logarithmic_line_stabbing_inside_a_convex_polytope.md#fill) | 原边量的自身系数为 $O(s\log s)$ |
| 两次不同的抽样 | [1151](1151_regrouping_any_coarse_tetrahedra_with_a_uniform_bound_on_the_size_of_each_component.md#size)、[1152](1152_refining_the_merged_cells_with_a_separate_bound_for_physical_edge_visits.md#sample) | 第一次全局一致，第二次逐格条件化 |
| 任意旧划分上的接触、闭量转开量 | [1145](1145_closed_contacts_delta_and_second_perturbation_relative_to_a_fixed_polyhedral_partition.md#main)、[1153](1153_a_contracting_two_cost_recurrence_for_three_dimensional_simplex_cuttings.md#test) | 微扰代价为 $36qF$，可在最后选 $p_0$ |
| 两个量同时收缩 | [1153](1153_a_contracting_two_cost_recurrence_for_three_dimensional_simplex_cuttings.md#choose) | 旧量吸收后只余 $O(r^2+mp^3)$ |

不需要先建立较弱的幂次上界、任何特定扫描划分或对某个逆函数的有界性。维数升高时，要另外控制原片相对边界穿过细分的次数，不能直接沿用 1150 的平面图论证。

<a id="english"></a>

## English proof

For labelled closed triangles in three dimensions the required number of cells is $O(r^2+m(r/n)^3)$, where $m$ counts triples with a common point. Inside a bounding tetrahedron first take algebraically independent input. Induct on $\lfloor\log_s r\rfloor$ for $r/n\le p_0$ using the weighted cost in (2). The bounded first scale follows from the candidate count in Note 1152, since the expected sample size is at most $1000s\log s$. The contraction from Note 1153 gives the induction step with any $K\ge\max(K_0,2A)$.

Above the probability cap take the cutting at $p_0n$ and cut each cell exactly by the supporting planes of its at most $1/p_0$ conflicts. If $p_0n<1$, use all planes directly. This also proves the exact subdivision bound $O(n^2+m)$. Approximate arbitrary input by algebraically independent input, preserving the upper bound on the number of intersecting triples. Compactness preserves the quota in open interiors. Add constantly many exterior cells. The argument here is specific to three dimensions.
