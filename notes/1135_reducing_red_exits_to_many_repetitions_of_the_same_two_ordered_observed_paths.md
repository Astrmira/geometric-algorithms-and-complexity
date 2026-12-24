# 1135　剩下的红侧退出必须在两张载片上同时重复整条路径

2026-12-24 UTC · [固定位置](1113_width_discount_for_a_fixed_roof_position_and_for_a_fixed_exterior_carrier.md#orders) · [给定观察边](1120_a_reduction_to_repeated_red_exits_of_pairs_with_many_observers.md#side) · [有序合并](1132_the_number_of_complete_paths_on_one_carrier_grows_linearly_with_the_length_cap.md#map) · [按实长选树](1133_localization_at_a_depth_chosen_by_the_observed_path_length_without_a_global_cutoff.md#main) · [不留被动截痕](1134_removing_passive_traces_from_the_ordered_quadrilaterals_at_the_cost_of_actual_triples.md#cut) · [English proof](#english)

<a id="main"></a>

## 1　分档以后还可以附加有限个判别结果

用 1130 及 1133 的无权观察记录，计入口在 $\mathscr B_W$ 的红侧退出。设 $l$ 为 1133 的两条直路长度的最大值。给定任意固定 $b\ge1$，令
$$
     T=W+l+2,\qquad K_{Wl}=\lceil 2^{T^b}\rceil,\qquad
     k=\lceil T^{b+2}\rceil .
$$
在 $(W,l)$ 档用深度 $k$ 的树，按 1132 记录两条完整路径。可额外给每个出现位置加一个至多有 $K_{Wl}$ 种可能值的标号。这个标号可依赖全部实际输入和所有抽样。比如可记原操作类型、宽度、两端相对位置和给定数目的比较结果，前提是总取值数满足此限。分组用**两条记录和附加标号同时相等**。

**定理 1。** 若只用 1131 的活跃片分组，删去期望总数 $O_b(N)$ 的出现次数以后，剩余每次退出均满足以下各项。

1. $W\le A$，$1\le l\le C_1\log(2+A)$。两张载片同时有 1133 的行走结论。$C_1$ 可取绝对常数。
2. 同一实交段上，该点左右各有至少 $K_{Wl}$ 个不同观察位置，与它的上述成对记录及附加标号完全相同。这些位置分别来自不同标记原边，在两张载片经过的每一道岸上均保持次序或同时按该岸的规则反序。
3. 这些位置取自同一档中通过行走检查的**实际记录**。可以用删除首末位置以前的记录作证，不要求有限表中的首末点仍有双侧邻居。

若再按 1134 要求相应连线之间的四边形没有其他 $H$ 片横穿，则有完全相同的结论，所删出现次数的总期望上界改为
$$
                    \boxed{\displaystyle
     C_b\left(N+m p^3\,2^{C_b(2+A)^b}\right).}                   \tag{1}
$$
这里 $N=r^2+mp^3$，$A=1+\alpha(\lceil r\rceil+2)$。下一篇在粗尺度使用 (1)。

<a id="first"></a>

## 2　宽度、长度及同点的重复

给定原观察表 $H$，初始样本分作两份独立颜色。用第一份计所有零绕行横穿，取 884 的树深到没有两张活跃板能在同一叶室相遇。由 1120 第 3 节的取法，该表总长的期望为 $O(r^2 A)$。第二份独立给出 1133 的四向空段检验。因此长为至少 $l$ 的候选起点数期望至多 $C r^2 A e^{-cl}$。一个给定起点在第 $W$ 档使用的条件期望重数是 $O(1/W)$，不依赖第二份颜色的分法。故删 $W>A$ 或 $l>C_1\log(2+A)$ 的合计期望为 $O(r^2)$。再用 1133，全部定位失败的也只有 $O_b(r^2)$。

下一步会在看过优先数以后分组。此时不再使用前述条件期望重数，改用以下确定性上界。给定 $W$ 及同一个空间点、观察边和交对，它最多代表 $C W$ 次退出。由真实空隙，原单位和方向至多常数种。用这条边作旧外侧时，每个整数宽度沿该行只给一个连续区间，红拆和蓝并各至多一次。若此边为新插入的红缝，则只在其插入时刻，给定行及位置只有一只旧块。计入两孩子也仅常数次。所有候选入口和走法对一步一个交对只选一次。

<a id="trim"></a>

## 3　只删各组两端

用 $g$ 计 1131 的组与岸总数，按 1132，整条成对记录数至多 $C l g$。对于加收 1134 分界的版本，改为 $C l(g+m_H)$。同组点在共同实交段上排序。每个额外标号单独删去首尾各 $K_{Wl}$ 个不同位置的全部出现，不足就删光。留下的每个位置有定理要求的双侧见证。同一标记原边的竖平面至多与给定交段普通横穿一次。

按第 2 节的确定性重数，在 $(W,l)$ 档最多删去
$$
                C Wl K_{Wl}^2(g+m_H)
$$
份。活跃版本删去 $m_H$。由 1131、881，
$$
      \mathbb E g\le C N(1+k)^{2\eta}2^{-\eta k}
$$
其中 $\eta>0$ 绝对。把 $k=\lceil T^{b+2}\rceil$ 代入，
$$
 \sum_{W,l} Wl K_{Wl}^2 \,\mathbb E g
 \le C_b N \sum_{T\ge 3} T^{C_b}\,2^{2T^b-\eta T^{b+2}}
 \le C'_b N .
$$
每棵树的 $\mathbb E m_H\le64mp^3$。只在第 2 节留下的有限宽度和长度上相加即可，得 (1)。$\square$

<a id="scope"></a>

## 4　这和只数整对有什么区别

1075 允许按一条实交段的不同观察位置数作截断。在这里，左右两边的位置都要有实际操作、同一张定义片、相同的全部有向组和相同的另一张片的完整路径。即使如此，证明也没有给出不同位置的上界。沿同一对凸四边形，可以有任意多条互不相交的平行连线。需要再利用路径上下的真实体积或原始墙的生成条件。

<a id="english"></a>

## English proof

Use one independent part of the initial sample to list all zero-detour crossings. Its expected size is $O(r^2 A)$. Another part gives an exponential tail for the longer observed ray. The conditional expected use of a specified exterior position is $O(1/W)$. This pays the excluded widths and lengths. Apply Note 1133 at the indicated depths.

After observing the priorities, a given crossing still has the deterministic multiplicity bound $O(W)$, by enumerating widths for an old side and using the unique arrival for a new side. There are $O(lg)$ ordered two-path records, or $O(l(g+m_H))$ after cutting at passive triples. For each additional label discard the first and last $K_{Wl}$ distinct positions of each record. The active cost is summable by exponential decay in the tree depth. Summing the passive cost only over the retained widths and lengths gives (1). The witnesses may include the trimmed ends. This is a restriction on the residual records, not a bound on their number.
