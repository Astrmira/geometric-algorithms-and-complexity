# 916　每道红接触的实际交对费超过常数倍共同行数的部分可一起支付

2026-12-19 · [English proof](#english) · [真交点](624_transverse_sections_left_after_raising_the_outer_chords.md#count) · [两向邻域](703_linear_edge_counts_from_two_bounds_on_neighborhoods.md#directed) · [旁查](704_reading_crossings_by_two_descents_or_a_first_closure.md#main) · [原整列](707_a_linear_bound_for_ghost_crossings_on_every_column_side.md#travel) · [交对费](824_charging_a_visit_by_the_end_away_from_its_entry_wall.md#main) · [图](912_induced_edges_with_weighted_maximum_degree_as_the_only_loss.md#main) · [端列](913_two_end_columns_and_one_fixed_table_for_each_wall_overlap.md#main) · [截线](914_every_fixed_roof_moment_costs_only_the_shared_rows.md#main) · [截深](915_square_root_depth_for_wall_chords_and_the_degree_of_any_transversal.md#main)

<a id="main"></a>

## 1　结论

取 782 的原长列接触多重图。用 824 在严格墙内定义的实际费用
$$
 Q(c)=\sum_{i<j,\ i,j\notin R}
            \mu_i\mu_j\,{\bf1}_{T_i\cap T_j\cap\Sigma_c\ne\varnothing}.
$$
**定理 1。** 存在绝对常数 $C$，使
$$
              \boxed{\displaystyle
                 \mathbb E\sum_c[Q(c)-C|c|]_+=O(N).}              \tag{1}
$$
合计两个端。各墙可在看过全部标记及实际交点后再作选择。这里没有以整根较短列的高度代替共同行数。

<a id="pair"></a>

## 2　纯标记在两次起步都严格偏高的情形

写 $h=|c|$。按 913 在每面墙上先作完整弦相交图，顶点为完整弦，在 $\Sigma_c$ 内实际相交时连边。设 $a_c$ 是两端都在 $G$ 的边数。先只数两标号都在 $E_c$ 外的这种边。

由完整弦的定义及凹性，每张支撑平面在共墙的 $q_0,q_h$ 处都严格高于 $U$。两面相交于严格墙内时，两张三角形在此均是内点，因为 629 排除标记原边。沿两岸向内稍走，仍在该岸真高度与列底之间，因而两平面在所需端列所在的开格内都有实际点。由 628 第 2 节，标记原边不进开格，闭截面完整。于是沿 $q_0,q_h$ 从共墙扩至任一所用端列的另一侧，正号都保持。一次取等会给出对相应 $\widehat q$ 的实际接触，已在 $E_c$ 中。两条蓝折线在所用范围内一直是同一普通真交间隔。

在每根所用端列中，只取 $q_0,q_h$ 之间的子四边形。在其四个真角点，两平面均严格在上，故也严格高于其四角上壳。这个上壳在格内，且不低于原列图。沿实际交线从墙上交点向本岸走。投影横过红侧。若在到达相应的微移截线以前或到达时先碰到 $U$，就给出一张真面和两张纯标记的实际三重交。否则必到达截线且在上下界之间。确实没有原边可截停，不能碰到底，两条蓝端处上壳已等于 $U$。这也解释了为什么可以停止在公共部分的另一头，即使原长列本身继续了许多行。

每个这样的三重交按位置的使用重数有界。先用 624 第 3 节的局部扇区数，再用 913 的每列四次界。对一张真面和两张不同纯标记同时入样的概率为 $O(p^3)$，故所计次数 $t_c$ 满足 $\mathbb E\sum_c t_c=O(mp^3)$。

<a id="opposite"></a>

## 3　交线在两次扫描上给出相反次序

余下的对在 $\alpha,\beta$ 上各有一个严格交点。两支撑之差在共墙的 $q_0,q_h$ 处符号相反。对每条截线，交线投影从共墙到该截线，横穿夹在其间的四边形的两条相对侧，故不切其两条蓝端。于是两张支撑在 $\alpha$ 起步与 $\beta$ 起步的相对次序相反。不要求两条截线在同岸，也不要求选定同一个红侧方向作微移。

两面在各自起步都严格高于真高度。按 $\alpha$ 起步由低向高定向。704 引理 1 给出出邻域对 $\alpha$ 旁查的包含，反向的入邻域对 $\beta$ 旁查有相同包含。每个出发标号只用自身那一次向下穿入。两次各至多 $h$ 轮，故 914 引理 1 及 703 式 (4) 给出 $C(h+Z_c^2)$ 的边数界，其中 $Z_c\ge1$ 有指数和界。无需在候选截断后转移 704 引理 2 中只有一阶期望的混合封口项。

若有一张纯标记在 $E_c$ 中，按 915 推论 2，每个这样的标号至多与 $2D^*$ 权重的完整弦相遇，纯标记权至少一。因此
$$
                   a_c\le C(h+Z_c^2)+t_c+2\omega(E_c)D^*.        \tag{2}
$$

<a id="weight"></a>

## 4　实际交对

完整弦相交图只读实际几何和真面，**作图时不剔除任何依赖标记的标号**。用 913 引理 2 给这张图的 912 式 (1) 转回一份有指数和界的 $Z'_c$。由 915 推论 2，实际加权边数至多
$$
                           321a_c+2Z'_cD^* .
$$
余下有不完整迹的交对，至少一端在 $E_c$，见 913 引理 1。若另一端是完整弦，仍用 915 推论 2，否则直接按两份例外权相乘。故
$$
   Q(c)\le C\left(h+Z_c^2+t_c+
     (Z'_c+\omega(E_c))D^*+\omega(E_c)^2\right).
$$
用 $uv\le u^3/3+2v^{3/2}/3$，再用 913 式 (2) 和 915 式 (2)，即得 (1)。$\square$

这里对完整弦及例外项的分工很重要。沿两张纯标记的交线走到两道截线只用在 (2) 的第一类对。实际三角形允许有原边进入闭层，不对它们作这种延伸。

<a id="english"></a>

## English proof

For the original contact multigraph of 782 and the actual pair price $Q$ of 824 we prove (1) over both ends. This is a simultaneous positive-part bound with $h=|c|$ shared rows.

Form the graph of all full chords of 913 meeting in the open wall. Let $a_c$ count its edges with both labels pure marks. Consider first such pairs outside $E_c$ at both ends. Concavity and the definition of a full chord imply strict positivity relative to $U$ at both wall endpoints. At their intersection the two triangles contain the point in their interiors by 629. Both planes have actual points in the open cell of each end column used, since the intersection lies strictly between the roof and each bottom. By 628 §2 no marked edge enters the open cell, so the closed plane sections are complete. Positivity persists along both folds $q_0,q_h$ to the far side of each used column. Equality would give an actual contact with the corresponding ordinary true intersection interval, excluded in $E_c$.

In each such column take only the subquadrilateral between these folds. Both planes are strictly above its four lifted corners, hence above their upper hull. This graph lies in the cell and is at least the original column graph. Follow the actual intersection line from the wall into the column. Its projection crosses the red side transversely. If it meets the roof before or at the scan line, charge a true triple of one true face and two pure marks. Otherwise it reaches the scan line strictly between the bounds. It cannot stop at an original edge, touch the bottom, or leave at either blue end where the upper hull equals the roof. This confines the intersection to the shared prefix even if one original column extends much farther. The triple charges $t_c$ have expected sum $O(mp^3)$ by local incidence as in 624 §3, at most four uses per end column, and the $O(p^3)$ probability for the three identities.

For every remaining pair the plane difference has opposite signs at the two wall ends. Its projected zero line crosses opposite sides of the quadrilateral between the wall and each scan, so it cannot cross the adjoining blue ends. Thus the orders at the two starts are opposite, even if the banks differ. Both labels start strictly above the roof at both starts. Orient by increasing height at the start of $\alpha$. By 704 Lemma 1 the outgoing neighbors lie in the secondary list of the departure label, and the incoming neighbors in the corresponding reverse list of $\beta$. There are at most $h$ rounds on each scan. Lemma 1 of 914 and (4) of 703 bound this count by $C(h+Z_c^2)$ with exponentially summable $Z_c\ge1$. No transfer of a mixed closing cost with only a first moment is needed. A marked label in $E_c$ meets full chords of total weight at most $2D^*$ by 915. Its marked neighbors have weight at least one. This proves (2).

The full chord graph used for sampling includes **all** full chords and is fixed by the geometry and true faces. Apply Lemma 2 of 913 to (1) of 912. By 915 the maximum weighted neighbor sum is at most $2D^*$. The actual edge weight is therefore at most $321a_c+2Z'_cD^*$ with exponentially summable $Z'_c$. A trace in the open wall that is not a full chord has label in $E_c$. Its neighbors among full chords again have weight at most $2D^*$. For pairs of two such exceptions use $\omega(E_c)^2$. The displayed bound in §4 follows. Apply $uv\le u^3/3+2v^{3/2}/3$ and (2) of both 913 and 915 to conclude (1). Actual unmarked triangle edges may enter a closed layer. The argument extending a spatial intersection line to the scans was used only for pure pairs outside the exceptional list.
