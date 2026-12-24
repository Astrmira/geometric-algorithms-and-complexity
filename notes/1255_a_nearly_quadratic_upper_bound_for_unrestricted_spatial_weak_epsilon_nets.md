# 1255　任意三维点集的凸集弱网至多为 $R^2\exp(O(\sqrt{\log(2R)}))$

2026-12-24 UTC · [手册第 47 章第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [此前的三维传递](277_slicing_spatial_weak_nets_by_a_plane.md#main) · [含体积比的界](1245_weak_nets_with_two_unrestricted_coordinates_and_a_single_projected_volume_ratio.md#main) · [English proof](#english)

<a id="main"></a>

## 1　结论与范围

记 $f_d(R)$ 为在 $\mathbb R^d$ 中有限非空标号表对全部凸集所需的最坏弱 $1/R$ 网大小。网点可在输入外。

**定理 1。** 存在绝对常数 $C$，使每个 $R\ge 2$ 满足
$$
             \boxed{ f_3(R)\le R^2\exp(C\sqrt{\log(2R)}) .}           \tag{1}
$$
无需任何间距、坐标精度或随机性条件。有限支撑的概率分布同样成立。这里给的是存在性，不估计实现这些选择的运算量。

手册第 2 问要一般维数的紧界，另举出 $O(R^{\lceil d/2\rceil})$ 这个上界目标。三维的 (1) 达到目标的**幂指数**，仍有无界的次幂以下损失。比较 [Rubin 的一般三维上界](https://arxiv.org/abs/2104.12654) $O_\xi(R^{2.558+\xi})$、[277](277_slicing_spatial_weak_nets_by_a_plane.md#main) 的降维法，以及 [Bhore、Browne、Zheng 的下界](https://arxiv.org/abs/2610.40982) $\Omega(R^{3/2})$。即使去掉 (1) 的全部额外因子，仍须处理上下界的指数差。

<a id="proof"></a>

## 2　取网的顺序

**证明。** 写 $E=\exp\sqrt{\log(2R)}$。给定 $n$ 个标号，$k=\lceil n/R\rceil$。只须刺中每个 $k$ 项子表 $S$ 的凸包。$n\le R^2$ 时取全表。其余可假设无四点共面、无三个 $xy$ 投影共线且横坐标各异。按 [279 第 1 节](279_planar_transfer_for_weak_nets_in_every_dimension.md#main)，对有限个子表凸包的每个空交，充分小的扰动保持空交。故扰动后每个网点所刺中的子表在原坐标也有一个公共点。

先固定 [1250 第 2 节](1250_selecting_planar_wedges_then_finer_directions_at_the_selected_centers.md#chart) 的 $c_0$ 及 [1251](1251_passing_two_angular_tests_from_sampled_anchors_to_the_actual_rows.md#main) 的 $c_1$，再按 [1254](1254_two_fixed_partitions_control_both_local_scales_on_most_chords.md#main) 和 [1253](1253_replacing_an_unknown_slope_center_at_the_smallest_retained_scale.md#main) 固定 $\delta,\lambda,J$。作以下选择。

1. 按 [1250](1250_selecting_planar_wedges_then_finer_directions_at_the_selected_centers.md#menu) 取子表递归网、代表 $Z$、成对窄带的坐标和选定中心的细斜率代表表。对每个坐标系考虑两种方向。
2. 在各坐标系中预取 [1251 的中截面网](1251_passing_two_angular_tests_from_sampled_anchors_to_the_actual_rows.md#anchor) 和 [1253 列出的斜截面网](1253_replacing_an_unknown_slope_center_at_the_smallest_retained_scale.md#menu)。它们每个节点合计只需 $R^2 E^{O(1)}$ 项。
3. 另作一张与 $S$ 无关的有序对强网。其范围及收费见下节。所有坐标中的候选点均按 1250 取逆像。

设某个 $S$ 的凸包从前两步逃过。取合用的一对窄带，只保留 $S$ 在两带中的点的像，以它们的凸包为 $K$。由 1251，必要时换向后，得到其中真实标号的两张子表 $A,B$，大小均至少 $c_1k$。由 [1254](1254_two_fixed_partitions_control_both_local_scales_on_most_chords.md#main)，存在各至多 $M=\lceil E^{240}\rceil$ 块的两张固定分块表满足 [1249 的 (2)](1249_two_local_slope_scales_put_a_prescribed_chord_point_in_a_small_hull.md#main)。因 $k>R$，当 $R$ 充分大时两表长度超过 $10^{15}M$。由 [1249 定理 1](1249_two_local_slope_scales_put_a_prescribed_chord_point_in_a_small_hull.md#main)，有 $W\subseteq A\cup B$，$|W|=O(M)$，对至少 $|A||B|/2$ 个有序对，弦上指定点在 $\operatorname{conv}W\subseteq K$ 中。这里用到了 [1248](1248_a_directed_edge_count_for_balancing_transverse_offsets_at_a_chord.md#main) 的定向边和邻面计数。

<a id="pairs"></a>

## 3　不用枚举未知的小凸包

对上面每一对 $(a,b)$，在原表的 $A$ 侧和 $B$ 侧分别存在来自 $Z$ 的参考项 $u,v$，使
$$
  L_A\le r_A=|\theta(u,b)-\theta(a,b)|\le H_A,\qquad
  L_B\le r_B=|\theta(a,v)-\theta(a,b)|\le H_B .                     \tag{2}
$$
确实，每个闭角环分别含至少 $p|A|$ 或 $q|B|$ 个真实标号；将其限制于相应的带并拉回，都是 1250 第一步的范围。参考项本身无需属于 $S$。

对每个可能的 $u,v$ 在带内全部输入对上定义
$$
              F_{u,v}(a,b)=a+1000(r_A/r_B)(b-a),                    \tag{3}
$$
只保留 $r_B>0$。在有序输入对上对下列范围作强网，
$$
              r_B>0,\qquad F_{u,v}(a,b)\in T ,
$$
其中 $T$ 遍历至多四点的凸包，包括退化情形。范围维数有绝对界：固定绝对值符号后清分母，单形各仿射约束都变成常数次多项式符号；低维情况加仿射等式。对网中每一对，实际存入的是 (3) 的点。

说明门槛。由 Carathéodory 定理，$\operatorname{conv}W$ 是 $O(M^4)$ 个这样的小单形的并。每个成功的查询对选择一组 (2) 的参考项，由 1249 保证 (3) 在其中某个小单形中。按参考项和单形取最多的一类，至少有
$$
                         c k^2/(|Z|^2 M^4)                            \tag{4}
$$
对，其中 $c>0$ 为绝对常数。该单形完全在 $K$ 内。故预先以 (4) 为门槛对**所有**小单形作强网即可。因为输入对至多 $n^2$ 个，每张强网只需 $R^2E^{O(1)}$ 项，参考项、坐标系和朝向合计 $E^{O(1)}$ 种。于是第三步命中，且不需要知道 $W$、真实行列或角环。

由 [1250 第 3 节](1250_selecting_planar_wedges_then_finer_directions_at_the_selected_centers.md#rec) 合计递归得到 (1)。有理权重用重复标号，实权重在总变差 $1/(2R)$ 内以同一支撑上的有理权重逼近，并按 $2R$ 取网。$\square$

<a id="english"></a>

## English proof

**Theorem.** For every $R\ge2$, any finite list of spatial points admits a weak $1/R$-net for all convex sets of size at most (1), with an absolute constant. No spread or coordinate restrictions are imposed. This reaches the exponent of the illustrative upper bound in [Handbook Problem 2](https://arxiv.org/pdf/1702.03676#page=21) in dimension three, with an unbounded subpolynomial overhead. The known [three-dimensional lower bound](https://arxiv.org/abs/2610.40982) is $\Omega(R^{3/2})$.

Write $k=\lceil n/R\rceil$, $E=\exp\sqrt{\log(2R)}$. It suffices to hit the hull of each $k$-sublist $S$. Take the whole input for $n\le R^2$. Otherwise assume no four coplanar points, no three collinear $xy$ projections and distinct abscissae. All empty intersections among the finitely many designated hulls persist under sufficiently small perturbations by compactness, as in [279 §1](279_planar_transfer_for_weak_nets_in_every_dimension.md#main). Thus each hit pattern after perturbation has an original common point.

Fix $c_0,c_1$ of [1250](1250_selecting_planar_wedges_then_finer_directions_at_the_selected_centers.md#chart) and [1251](1251_passing_two_angular_tests_from_sampled_anchors_to_the_actual_rows.md#main), then the constants of [1254](1254_two_fixed_partitions_control_both_local_scales_on_most_chords.md#main) and [1253](1253_replacing_an_unknown_slope_center_at_the_smallest_retained_scale.md#main). Take the recursive nets, representatives $Z$, charts and fine angular representatives of 1250. In every chart and orientation take the middle-section nets of 1251 and the oblique cuts enumerated in [1253 §2](1253_replacing_an_unknown_slope_center_at_the_smallest_retained_scale.md#menu). Nonrecursive cost so far is $R^2 E^{O(1)}$.

Suppose the hull of $S$ escapes. Use the guaranteed chart and let $K$ be the hull of the retained images of $S$. The actual lists $A,B$ of 1251 have size at least $c_1k$ after a possible reflection. By [1254](1254_two_fixed_partitions_control_both_local_scales_on_most_chords.md#main) they have fixed partitions into at most $M=\lceil E^{240}\rceil$ blocks each satisfying (2) of [1249](1249_two_local_slope_scales_put_a_prescribed_chord_point_in_a_small_hull.md#main). Since $k>R$ their sizes exceed $10^{15}M$ for large $R$. By 1249, using the directed facet count in [1248](1248_a_directed_edge_count_for_balancing_transverse_offsets_at_a_chord.md#main), some $W\subseteq A\cup B$ of size $O(M)$ certifies the prescribed chord points for at least half their pairs, simultaneously for all eligible radii.

For each such pair the angular annuli in (2) contain at least $p|A|,q|B|$ actual labels respectively. Restricted to the appropriate bands and pulled back, these are planar sign ranges covered by $Z$. Thus (2) holds for some two representatives $u,v$, possibly outside $S$. For each possible choice preselect a strong net on all input pairs in the bands for $r_B>0,\ F_{u,v}(a,b)\in T$, where $F$ is (3) and $T$ ranges over hulls of at most four points. This has bounded VC dimension by clearing denominators on each sign piece, including affine equalities in lower dimensions. Store the **images** of the pairs.

By Carathéodory, $\operatorname{conv}W$ is covered by $O(M^4)$ such simplices contained in $K$. Pigeonholing successful pairs by representatives and one covering simplex gives (4). Using this absolute threshold on at most $n^2$ pairs costs $R^2 E^{O(1)}$ for each of $E^{O(1)}$ choices. This hits $K$ without enumerating $W$. Invert all charts and apply [1250 §3](1250_selecting_planar_wedges_then_finer_directions_at_the_selected_centers.md#rec) to sum the recursion. Rational weights follow by repetition and real probability weights on a finite support by rational approximation in total variation within $1/(2R)$ and using parameter $2R$. $\square$
