# 913　从两头各取一根列，按重叠段本身读回墙

2026-12-19 · [English proof](#english) · [闭层](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#main) · [保留](633_preserving_a_long_column_and_charging_both_extended_blue_ends.md#keep) · [邻排](641_sharp_cuttings_for_rooted_trees_of_nested_columns.md#ends) · [两层余量](782_two_independent_reserves_and_direct_signals_at_corners.md#direct) · [原边](800_reading_a_distant_red_wall_by_walking_one_true_fold.md#main) · [邻列读法](806_two_ways_to_read_a_chord_and_a_moving_wall_from_one_record.md#transfer) · [严格墙](824_charging_a_visit_by_the_end_away_from_its_entry_wall.md#main)

<a id="main"></a>

## 1　用两条下弦的上包络

固定 782 的原长列图，暂不作任何蓝截短。上下端分别朝上看，$N=r^2+mp^3$，$p=r/n$，$G$ 是纯标记，$R$ 是真面。每个非真标号的权为 $\mu_i=p+{\bf1}_{i\in G}$，$\omega$ 取实际接触权和。

一道红接触 $c$ 是两根原长列在同一红侧相配的一段极大连续行。记 $h=|c|$，从一头到另一头的普通真折线为 $q_0,\ldots,q_h$，在墙上以 $x_i$ 记对应的有序位置。取从 $q_0$ 开始的一根入射列 $D_0$，在 $q_h$ 结束的一根 $D_h$。有多种取法时若一根列能兼两端，就让它兼两端。称所取的至多两根列为端列。

这些选择总能作出。由 641 第 3 节，整根长列沿该侧有同一对岸格和同排的对应行。两边在所取第一行相配后，在两列的共同行上持续相配，到至少一根列的端线才会停。每根原列按侧及端各至多供给一次，故至多供给四次，包括只取一行的接触。于是 $\mathbb E\#\{c\}=O(N)$。

在这面墙上 $U$ 为共同的凹真高度，$b_D$ 为一整根列的红侧底弦。824 的下界满足
$$
      b=\max(b_{D_0},b_{D_h}),\qquad
      \Sigma_c=\{x_0<x<x_h,\ b(x)<z<U(x)\}.                    \tag{1}
$$
一根列兼两端时，另一根的底弦在两端都不高于它，故整段都不高于它。$b$ 凸且在两端等于 $U$。当端列不同，$b$ 可能严格低于 $[x_0,x_h]$ 的端点弦，以下始终保留这部分空间。

<a id="except"></a>

## 2　两端可以排除的标号

在墙平面内，称一段为**完整弦**，若它在同一张非真三角形上，两个端点是 $U$ 上横标严格在 $(x_0,x_h)$ 内的不同点，开段严格在 $U$ 下。其开段在 $\Sigma_c$ 内。事实上原长列的底弦在列内严格低于真高度，且 $b$ 凸。按一般投影，三角形的迹不沿一行的真屋面线段重合。任一标号至多给一根完整弦。

对端列 $D$ 取标号集
$$
 E_D=\{i\notin R:T_i\cap V_D\ne\varnothing
                \text{ 或 }\partial T_i\cap[V_D,U]\ne\varnothing\}.
$$
再把实际遇到 $\widehat q_0,\widehat q_h$ 的非真标号加入两份 $E_D$ 的并，所得集合记为 $E_c$。这里 $\widehat q_i$ 为至下一真实三面点或原交段端的整段。则
$$
                 \mathbb E\sum_c e^{\gamma\omega(E_c)}=O(N).      \tag{2}
$$
用 630 的整列图、781–782 的端价及 800 在宽度一和秩零的原边界。原边项不含纯标记，由 629。再用每列四次的重数界。

**引理 1。** 遇到 $\Sigma_c$ 的非真标号若不在 $E_c$ 内，其在开墙内的迹必为一根完整弦的开部。

从实际内点在墙内沿迹走向两端。若遇三角形边，就遇到了端列闭层内的原边；若遇下界，就遇到一张端列图。走到 $x_0$ 或 $x_h$ 时上下界相同。剩余可能只有两端都从上界离开。凸性使开墙内的迹连通。$\square$

<a id="sample"></a>

## 3　给整张相交图或全部行名单作一次抽样比较

固定 $A,R$ 和两层余量，只将 $G$ 独立减半。所需的小表有期望 $O(N)$ 项。每项给定两根入射列的几何范围、真支撑序列和实际共墙，允许长序列作为一项。

**引理 2。** 给每个这样固定的几何项一项非负检验量 $Z$。它可依赖补回后的 $G$。若对每份小表的每一项都有 $\Pr\{Z>t\mid\text{小表}\}\le C e^{-\gamma t}$，则在实际接触上对同一几何量有
$$
                  \mathbb E\sum_c e^{\gamma' Z_c}=O(N)             \tag{3}
$$
其中 $0<\gamma'<\gamma$。这里检验函数在读回同一几何时须给同一个值。

**证明。** 由 633、781、782，两根指定长列可同时以统一正概率保住，每根在原来的格和排中是至多九根连续小列之并，允许单格。小表枚举每排至多九根连续列的并、侧及方向。总项数与小列数同阶。对每一项只看沿所给方向的**第一行**，从该行开红边紧靠真高度内侧取对岸。实际读回时两格及原配对在场，对岸给出唯一对应小格。列出覆盖该格的所有至多九根连续小列之并，只有常数项。取两道侧的极大共同段，检验第一行就是接触首行。实际接触从 $D_0$ 那一岸枚举，另岸可以早已开始。凡不符合第 1 节几何者略去。保留只用于保证表中出现，枚举不查看补回结果。

给定两表，同一候选在固定局部入射上至多服务常数道实际接触。对事件 $Z_c>t$ 先按大表用共同成功率，再按小表用条件尾，得期望个数至多 $C'e^{-\gamma t}N$。积分给出 (3)。条件于小表，已留纯标记必入，其余非真标号各自独立补回，概率至少 $p/4$。故可用 [912](912_induced_edges_with_weighted_maximum_degree_as_the_only_loss.md#main)，所用矩阵必须由这一几何项与固定输入决定。$\square$

两根原列的高度之和可以远大于 $h$。引理 2 不按这两个高度枚举端点，也不在实际接触入选的条件下使用独立性。

<a id="english"></a>

## English proof

Use the original columns of 782 before any blue trimming. Turn each end upwards. A red contact $c$ is a maximal consecutive run of paired units between two long columns. Write $h=|c|$, and let $q_0,\ldots,q_h$ be the successive true folds at wall positions $x_0,\ldots,x_h$. By 641 §3, each side of a long column has a common opposite cell and a corresponding run of regular panels. Pairing continues through the common run up to an endpoint of at least one column. Choose an incident column $D_0$ starting at $q_0$ and one $D_h$ ending at $q_h$. Use the same column twice if possible. Each original column supplies at most four ends, one per side and direction, so the expected contact count is $O(N)$, $N=r^2+mp^3$.

The bottom of the open wall of 824 is the maximum of the two chosen side chords. If a single column supplies both ends, the longer column's chord is no higher at either end, hence nowhere higher on the overlap. This proves (1). In the two-column case we retain even the region below the chord joining the ends of the overlap.

A full chord is an actual segment on one nontrue triangle with two distinct endpoints on the common roof $U$ strictly inside the overlap in wall coordinate, and open segment strictly below $U$. Its interior belongs to the open wall since both column chords lie strictly below $U$ in the interior and their maximum is convex. Each label supplies at most one such chord by concavity and general projection. Use $\mu_i=p+{\bf1}_{i\in G}$ and let $\omega$ sum these weights. Exclude all nontrue labels meeting a chosen column graph $V_D$, having an original edge in its closed layer $[V_D,U]$, or meeting the full ordinary true intersection interval at either end of the contact. Call the union $E_c$. By 630, 781–782, and 800 with width one and rank zero, its weight satisfies (2) for some $\gamma>0$. There are no marked edges in those layers by 629, and the four-use bound applies. A trace meeting the open wall and outside $E_c$ can leave neither at a triangle edge nor through the bottom, including the two pinched ends. The wall is convex, so this trace is the interior of a full chord.

For (3), fix $A,R$ and both reserves, and independently thin $G$ by half. In the smaller instance enumerate unions of up to nine successive columns in one run, including singletons, with a side and direction. At the first row in that direction inspect the opposite cell immediately under the roof along the open red unit. In a successful reading the pairing is present, so this determines the opposite panel. Enumerate unions of up to nine consecutive columns covering this panel. There are only constantly many per first choice. Read the maximal common side interval and require its first row to be the one inspected. This gives an expected $O(N)$ entries, each specifying geometry and the full ordered list of true supports. By 633 and 781–782 both incident columns persist simultaneously as such unions with probability bounded below given the original instance. Start enumeration on the side of $D_0$ even when the other column started earlier. Local incidence bounds the number of uses per successful entry.

A test giving the same value on the recovered geometry and the restored marks thus transfers as follows. Apply the common success probability to the count exceeding $t$ before conditioning on the smaller instance. Apply the uniform conditional tail $Ce^{-\gamma t}$ to each enumerated entry afterwards. The expected count is $O(Ne^{-\gamma t})$, proving (3) by integration for any $0<\gamma'<\gamma$. Conditional on the smaller instance, retained marks are certain and all other nontrue labels are restored independently with probabilities at least $p/4$. This permits 912 on any matrix fixed by the entry and the input.
