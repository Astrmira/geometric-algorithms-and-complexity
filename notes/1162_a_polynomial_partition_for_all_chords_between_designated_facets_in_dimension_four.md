# 1162　四维多胞体中指定旧面之间的直线穿越界

2026-12-24 UTC · [两岸的内外判别](1161_inside_and_outside_hierarchies_for_the_join_of_two_three_dimensional_bodies.md#main) · [未切截面](1159_it_suffices_to_control_sections_that_avoid_all_new_facets.md#main) · [完整支撑的抽样](1157_paying_for_all_local_arrangement_vertices_before_the_final_simplicial_fill.md#quota) · [English proof](#english)

<a id="main"></a>

## 1　在全体旧面上做判别

给一只紧满维四维凸多胞体 $P$，有 $h$ 张面，其中 $g$ 张指定为旧面。以下所说的直线都遇 $P^\circ$，弦的两个端点各在某张旧面上。两张旧面必不同。记 $g_0=2+g$。

**引理 1。** 有一份单形划分，总数至多 $(2+h)^{C}$，每条上述直线至多进入
$$
                         C g_0^{C}\log^2(2+h)                    \tag{1}
$$
只开单形。若没有这样的直线，直接用普通划分。$C$ 为绝对常数。

**证明。** 每张旧面是至多有 $h-1$ 张二维侧面的三维凸体，故顶点数 $O(h)$。对每对不同旧面，在同一只大四维单形中使用 1161，判别两面凸包。把所有判别划分取共同细分。每个满维交格使用至多 $O(g_0^2)$ 道不等式，故单形化只需 $g_0^{O(1)}$ 只。交格总数为 $(2+h)^{O(1)}$。这是由于所有单形的支撑平面合计只有多项式张，它们的四维完整排列只有多项式只室，每个满维交格至少占据一只开室。这里没有将全部支撑真的延长到每只格中切割。

若某一判别为内，则交格已含于 $P$。只对全部判别为外的格用 $P$ 裁剪，随后按其面数作多项式规模的普通划分。给定所考察的直线，整条闭弦都在相应一对旧面的凸包中，故不能遇到任何全外格内的开单形。沿直线先前共同细分的开区间数至多为各判别划分所产生区间的端点总数加一。再乘每只非全外格的单形化规模，得 (1)。$\square$

<a id="sample"></a>

## 2　在较小外体上使用判别

**定理 2。** 对 $2\le t\le h$，$P$ 有一份单形划分，单形总数至多
$$
                          C v\,(g_0t)^C,                         \tag{2}
$$
其中 $v$ 是 $P$ 的顶点数，要求 $P$ 简单。每条旧面之间的弦至多进入
$$
              Cg_0^C\log^2(2+g_0t)
                     \left(1+\frac ht\right)\log(2+h)            \tag{3}
$$
只开单形。在 (2)、(3) 中扩大同一绝对常数即可。

取所有旧面不等式，另从其余不等式中取一份至多 $C t\log(2+t)$ 的子表，要求每只开四维单形一旦被多于 $h/t$ 张非旧面支撑穿过，就被该子表的一张支撑穿过。这是 1157 第 2 节的双抽样证明，按过重阈值 $h/t$、入样率 $\min(1,c t\log(2+t)/h)$ 使用。再加包住 $P$ 的固定大单形，得外体 $\widehat P$。原来保留的旧面在外体中仍有相对内点，且面数至多 $g+5+C t\log(2+t)$。

在外体用引理 1。原来每条旧面之间的弦在外体内仍为完全相同的弦，因为两个端点的阻挡面都在。外体的每只开单形均不穿入样支撑。与 $P$ 裁剪后每只满维格至多有
$$
                              5+h/t
$$
张面。确实，除该单形自身的面以外，只有穿过它开内部的遗漏支撑才能给出新面。

<a id="cone"></a>

## 3　裁剪后的填充与规模

对每只裁剪格从内点向所有三维面取锥，在每张面上用 1150 的三维填充。直线若不过锥心，其从锥心的投影在一张给定面中落在一条直线上。若过锥心，对每岸只取一条射线。因而对一只 $w$ 面的四维格，直线至多穿过 $C w\log(2+w)$ 只开单形。结合 (1) 即为 (3)。

为证 (2)，直接逐只单形估计，不需相对一般位置。单只外体单形和 $P$ 相交时，逐面裁剪。四维中一次新切面的截面是三维凸体，面数至多原来的四维面数，故新顶点数至多其常数倍。原有顶点不会增加，面数每次至多多一张。至多切五次，每只满维裁剪格顶点数 $O(v+h)=O(v)$，因为 $P$ 简单。该格的每个顶点至多在九张面上，因 $P$ 上任一点至多有四张紧面，另五张来自单形。故所有三维面的顶点数之和 $O(v)$，1150 的填充再取锥仍为 $O(v)$。外体单形数为 $(g_0t)^{O(1)}$ 即得 (2)。$\square$

取锥的论证只在裁剪后使用。若在共同细分之前就对每个小块延长全部人工墙，(1) 的直线计数未必保持。

<a id="english"></a>

## English proof

Use Note 1161 to decide the join of each pair of designated facets. Intersect the decision partitions. The number of full cells is polynomial by the arrangement of all their supporting planes, but only the actual intersections are used. Each such cell has polynomially many faces in $g_0$ alone. Only all-outside cells need clipping by the original polytope. None can contain an interior piece of a gate-to-gate chord. The interval counts on a line add, proving (1).

Retain all designated inequalities and a sample of the others that hits each simplex crossed by more than $h/t$ omitted planes. The original chord remains unchanged in the outer approximation. After clipping each simplex there are at most $5+h/t$ faces. Cone from an interior point to the three-dimensional low-stabbing fillings of the facets. This proves (3). Each clipping by a single hyperplane adds at most $O(h)$ vertices by the three-dimensional Euler bound. Simplicity of $P$ bounds incidences in the result of five clips and gives (2).
