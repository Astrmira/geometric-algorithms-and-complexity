# 888　把实际长列的直接红接触放回真实交段图

2026-12-19 · [English proof](#english) · [实际曲面](782_two_independent_reserves_and_direct_signals_at_corners.md#direct) · [未配对](628_pricing_unmatched_sides_across_two_different_vertical_intervals.md#local) · [闭层](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#closed) · [真实行](630_exponential_conflict_moments_on_both_end_states_of_the_roof_sweep.md#rows) · [交段图](885_counting_distinct_strips_at_each_bank_by_cutting_the_surface.md#flat) · [删组](887_breaking_the_remaining_cycles_with_a_truncated_cost_near_linear_in_group_size.md#main)

<a id="main"></a>

## 1　只用两岸都是长列的红小边

在 782 的完整输出上，上下端分别处理。沿用 847 的红、蓝接触和原极大行。一道完整红接触在 $P_e$ 上时称为直接接触，在 $x=$ 常数的平面上时称为横侧接触。对每道直接接触，逐行把它在真屋面上的直段取作一条连线。两岸的同一条只取一次。单行的真高度是仿射的。没有红配对的外露小边一律不取。记 $P$ 为 629 的原曲面周长。

**引理 1。** 这些连线满足 885–887 的要求，取绕行预算 $b=0$。未配对连线端数 $M_0=O(P)$。一条原极大行中所有取到的连线都属于同一组 $g(\rho)$。没有直接接触的行不赋组。

**证明。** 先看局部位置。

* 真屋面上的每根行端横线都在真交线上。依 629 第 2 节、633 第 3 节和 774、781，长列的闭红侧避开本端原分点和原投影角，不能达到一条带的零厚原终端。红小边两头都是正侧上的普通真换面。没有原边在这些点达到真高度，也没有第三张真面。普通位置避开本边的固定站，若有强制的本边关联就会在真高度碰到原边。一般位置下其他投影偶合均被排除。
* 直接侧来自 616 的填满带，恢复的内墙仍在原带内。因此沿竖段到 $e$ 符合 879。两端的截段开部横穿，且本边所属面被略去。相同的两张真面在一只 $P_e$ 内只横穿一次，所以两端在不同的真交线上。
* 每条开红小边在所属面的相对内部，且不碰其他真实交段。若另一真面在开边横过，沿红边的仿射片即会换面或该面沿原边终止。两岸紧贴上沿之下都有开格，贯穿的另一约束在一侧会进入开格。原边接触又由 629 排除。所有 $L$ 原边的实际命中点同样由闭层排除。换面点处两岸取真正较低的面，下端翻转。
* 在同一真面上，不同小格的面内开部不交，因为紧贴该面的同向竖开区间唯一。配对红小边在两岸都有这样的邻域，故不同连线开部不交。同岸同一接点在普通换面处只能使用同一条红分隔，因一般位置排除另一道直接墙恰在这次换面相遇。逐行去重后接点互异。

一条完整直接接触沿任一内部换面到另一行，接在同一观察平面的另一岸上。故未配对端只能来自这些接触的两头，至多 $2\#\{\text{直接接触}\}=O(P)$。

最后按 630 第 4 节，极大行是同一真面上的平面凸四边形。两条蓝边均在各自同一条三重交间隔上，内部无第三真面。任取行中两条连线，其间的开四边形为行的一部分，真面实际交段及 $L$ 原边命中点都不能出现在该开部。横侧分隔不构成 885 的真实障碍。因此它们都在同一组。$\square$

<a id="paths"></a>

## 2　行图中的一次横穿如何记账

每条原蓝接触 $a$ 的内部横穿分成直接的 $d_a$ 次和横侧的 $l_a$ 次。若 $d_a>0$，该接触的两条行各有一组，两组在同一真交段间隔的两岸相接。按 887 固定删组集 $F$。将 $d_a>0$ 的接触分为

* $\mathcal D$，两行至少有一组被删；
* $\mathcal P$，两组均在保留路径上。

给每条 $a\in\mathcal D$ 任指一组被删的邻组 $g_a$。下式逐份样本成立，
$$
                \boxed{\displaystyle
                  \sum_{a\in\mathcal D:\ g_a=g}d_a\le2z_g .}       \tag{1}
$$
确实，每个直接横穿都在所指组里给出一个连线端。这个端位于一道蓝接触的内部，其行内的红分隔只有一条。给定连线端，要用两条相邻长列和两行间的蓝配对，故不能再供另一接触。一条连线有两端。

以 887 的留图每条路径的**边**为新顶点，连续的两边相接，仍是路径。把有 $\mathcal P$ 接触的行送到自己的组，每条 $\mathcal P$ 接触送到两个组间的这一步。由引理 1 这给出行图中 $\mathcal P$ 子图到路径之并的图映射。行上两道不同的蓝边若都送出接触，就走向路径的两个不同方向。

**推论 2。** 在 $\mathcal P$ 子图中，任何圈都在至少一条行的同一蓝边上使用两次不同的接触。若一条行的每道蓝边至多接一条 $\mathcal P$ 接触，则此子图是森林，允许任意多条行送到同一个组。

**证明。** 圈送到一条路径上的闭行走。在路径编号最大处前后往同一方向，故这两步在同一条蓝边上。两条平行边给出的圈也适用。$\square$

这里的 $F$ 只用来分类，尚未在长列上切开。即使 $\mathcal P$ 子图为森林，加回 $\mathcal D$ 或只有横侧横穿的接触仍可生圈。

<a id="english"></a>

## English proof

Work on either original long-column surface of 782. A full red contact lies on an original edge plane or a parallel auxiliary section. Call the former direct. For each direct contact take its straight trace on the true roof in every row traversed, once for the matched pair of sides. Use no exposed red side. Let $P$ be the original perimeter.

**Lemma.** These are connectors of 885–887 with $b=0$, with $M_0=O(P)$ unmatched ends. All connectors of a maximal row belong to one group $g(\rho)$, left undefined when the row has none.

By 629 §2, 633 §3, 774 and 781 the closed red sides of long columns miss the original marks at this end and projection corners. They cannot reach a zero-thickness original terminal of a band. Both ends of each red unit are ordinary changes along a positive side, with no original edge at the roof and no third face. General position excludes accidental station coincidences. Forced owner incidences would put an original edge on the roof. The direct side comes from the filled strips of 616, including restored internal walls. Thus both endpoints satisfy 879, with different true pair lines since a given pair crosses once on the observing plane.

Each connector interior lies inside the supporting triangle and away from the other true traces. A transverse crossing would put another constraint inside one of the open cells just under the shared affine roof on one side, unless a triangle terminates. Original edge contacts, including edge-only hits, are excluded by the closed-layer property of 629. The change uses the lower side of the two supporting faces for an upper roof, with reversed convention for a lower roof. Distinct unit interiors on the same face are disjoint by the unique one-sided vertical gap immediately next to that face. Matched sides have neighborhoods on both sides, so distinct connector interiors do not cross. The same bank position cannot have distinct direct walls at an ordinary change by general position. At an internal change of a direct contact its two consecutive connectors pair on the same edge plane, so only the two ends per full contact can be unmatched. The number of contacts is $O(P)$.

By 630 §4 a maximal row is a convex planar quadrilateral with each blue side on one triple-free true segment interval. The open region between any two of its connectors is inside the row, free of true traces and edge hits of $L$. An auxiliary section is not an obstacle of 885. This gives the group assertion.

For each original blue contact $a$ write $d_a,l_a$ for its internal crossings on direct and auxiliary walls, respectively. When $d_a>0$ its rows have groups incident on opposite banks of the same true interval. Classify the contact in $\mathcal D$ if either group is discarded by 887, and $\mathcal P$ otherwise. Assign each member of $\mathcal D$ to one discarded incident group $g_a$. Then
$$
                          \sum_{a\in\mathcal D:g_a=g} d_a\le2z_g.
$$
A direct crossing uses one endpoint in that group. Given the endpoint, its row separator and the blue pairing of the two consecutive rows on both columns determine its unique contact. A connector has two ends.

Use the edges of each retained path as vertices of a new path, joining consecutive edges. Send every row incident with $\mathcal P$ to its group and each such contact to the step between its groups. This maps the corresponding row subgraph to paths. Distinct blue sides of a row lead in opposite directions whenever both are used. Any cycle therefore uses two different contacts on the same blue side of some row, by looking at a maximum of the resulting closed walk. This includes a cycle of two parallel edges. With at most one such contact per side the subgraph is a forest, irrespective of how many rows map to the same group. Reinstating other contacts can create cycles.
