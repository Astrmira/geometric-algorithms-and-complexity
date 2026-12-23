# 1030　走到真面时，旁边有一条足够长的原蓝接触

2026-12-23 UTC · [整行的指数矩](630_exponential_conflict_moments_on_both_end_states_of_the_roof_sweep.md#main) · [对岸同排](641_sharp_cuttings_for_rooted_trees_of_nested_columns.md#ends) · [延长条件](839_extending_merge_intervals_by_a_variable_distance.md#main) · [红缝名次](940_counting_only_segments_crossing_a_whole_merge_from_side_to_side.md#route) · [借用的一格](942_returning_to_the_same_crossing_before_changing_the_old_endpoint.md#side) · [原边停止](1029_charging_physical_stops_on_a_probe_rim_by_a_single_real_gap.md#main) · [English proof](#english)

<a id="main"></a>

## 1　逐行选一个宽度

沿用 1029 的设置。对每条原蓝接触 $b$，令 $w_b$ 为其内部红横穿数，$d_b=w_b+1$ 为它通行的列数。令 $\mathcal R$ 含 630 所有极大行，再把删去的每个单格列独自当作一行。上下端分别计。记 $z_\rho=\omega(V_\rho)$ 为整行真实图所遇非真标签的总权。由 630，
$$
               \mathbb E\sum_{\rho\in\mathcal R}
                            e^{c z_\rho}=O(N).                       \tag{1}
$$
给 $b$ 指派下列行。

* 它连接的两条原极大行。
* 在它两端，取紧靠该端的两只行单位。若在这道端墙的对岸有与其中一只原来红配对、后因单格列而删去的小格，也指派该单格行。

每个 $b$ 至多指派六条行。给 $\rho$ 的宽度 $d(\rho)$ 取指派给它的 $d_b$ 之最大值，若无则取 1。指派可在红优先数揭晓前完成。

记真面停止的权积和为 $T_R$。令
$L(t)=1+\log(1+t)$，$J(t)=1+\log L(t)$。

**定理 1。** 逐份几何资料固定后，有
$$
  \mathbb E_{\rm 次序} T_R\le
               C\sum_{\rho\in\mathcal R} z_\rho^2 L(d(\rho)).         \tag{2}
$$
从而
$$
           \mathbb E T_R=
       O\left(N+\mathbb E\sum_b L(w_b)J(w_b)^2\right).              \tag{3}
$$

<a id="neighbour"></a>

## 2　额外借用的一格也要检查

考虑 942 第 5 类支付给第三张真面的情形。记最后使用的区间为 $A=[u,t]$，完整矩形 $J_A$ 的宽为 $w=D+h_A$。出发点 $P$ 在 $e$ 处的某只内节点的新图以上、孩子图以下。因此该节点至少有两行。$A$ 包含它，故 $J_A$ 也至少两行。

**引理 2。** 实际交段到达的真面点 $y$ 在某条 $\rho$ 的真实图上，且
$$
                        w\le d(\rho).
$$
从 $P$ 到 $y$ 的实际直段，按 940 §3 所用高度、方向列出的红接触数至多 $w+O(1)$。

**证明。** 先看 942 §3 以及 §4 的走法 1。只要高于 $V_{J_A}$ 而低于 $U$，由 629 式 (2) 整条路在相应原格的真实间隙内。内部红接缝的高度也在两岸间隙内。真面停止发生在 $U$。如与下图同时相遇，可优先用触及下图的分类。$y$ 所在的行单位属于 $J_A$，取通向矩形内部一条邻行的公共蓝边。该边在全部 $w$ 列中都相配；过每道内部红墙，四个相应扇区仍成对直通。这是一条原蓝接触的一部分，故它的列数至少 $w$。其一条指派行包含 $y$。

再看走法 2。外加一格所借的是 $J_A$ 的一条外红侧。它的四角下图在闭凸格内，未碰下图前不可能先由真下沿逃走。若恰与下图同时相遇，按 942 §4 的下图规则处理。真上沿的停止点仍在该格的 $[u,t]$ 排内。由 641 §3，从矩形内的末列看，每个红小边在原删单格以前都有一只整边相配的对岸小格，且按次序给出同一排的全部相应单位。真实折线逐一通到对岸另一侧。故可把 $y$ 所在行单位沿这一个小格读回矩形的末列，再选通向内部邻行的一条蓝接触。

若对岸小格保留为长列的一部分，同一极大行经过 $y$。若它被删去，它就是单格行。此时刚选的原蓝接触在这里必到一头，不能再经过本来需要该小格的四扇区。指派的第二条规则正好包括它。以上选择只用真实上沿，允许对岸两侧的底弦不同。

最后，完整矩形的红分隔是贯穿各行的直段，分隔数 $w-1$。投影直线与各分隔至多交一次。行走处是实际有厚度的格间隙，在那个高度内没有另一层的红墙。走法 2 在额外一格内部没有红分隔。外墙、出发点和单侧极限至多再加常数。即使走法 1 发生折回，从 $P$ 到终点的直段仍含于曾走过的部分。由此得到红接触数的断言。$\square$

在一般位置，$y$ 是两非真片与一真片的实际相交点，不在另一只真屋面支撑上。若在墙上采用极限，取由来路指定的行入射。只沿一侧读接触，端点本身不参加内部优先数排序。若两非真片均为纯标记，布局仍只使用它们的原边作墙源；两片内点公共真交不在自身原边投影上。无关站位的意外等式可排除。

<a id="rank"></a>

## 3　只看离终点足够近的名次

固定几何表、一个实际停止点 $y$、来向和相应行 $\rho$。在 940 的实际交段 $\chi$ 上，从 $y$ 起向内列接触，**只保留前 $d(\rho)+O(1)$ 个位置**。引理 2 表明所有可能的出发缝 $e$ 都在这段前缀。由 942 §5，若第 $j$ 个位置成功，前面至多常数道缝早于它，故所需事件概率至多 $\min(1,C/j)$。固定位置只付有界次，理由同 940 式 (6)，给定侧、配对单位后只在一批里，所选子树行区间不交。所以这份期望按 $O(L(d(\rho)))$ 支付，无须查 $\chi$ 另一头还有多少红缝。

同一条 $\rho$ 的整图位于同一张真支撑上。其上每对非真片至多给一个实际三面交点。两种来向和局部入射只乘绝对常数。权积之和至多 $C z_\rho^2$，得 (2)。

令 $d=d(\rho)$。当 $z_\rho\le A J(d)$ 时，右端逐行按 $C L(d)J(d)^2$ 支付。其余情形取 $A$ 足够大，由 $L(d)\le\exp(z_\rho/A)$，用 (1) 支付 $z_\rho^2 L(d)$。每行只选一条达到最大值的接触，每条至多被六行选中。无接触者由 (1) 支付。$d_b=1+w_b$，得到 (3)。$\square$

**计数范围。** 这里不估计一条真交线被多少道墙划分，也不估计所有 $\chi$ 的对数矩。只对在 942 的实际行走中抵达一张真面的那些收费使用 (2)。

<a id="english"></a>

## English proof

Assign each original blue contact to its two maximal rows and also, at either end, to any deleted singleton originally red-paired across the end with one of those two end units. This gives at most six assignments. Set the width of a row to the largest assigned contact length in columns, or one if none. Include deleted singletons as individual rows as in Note 630.

At the last visit in Note 942 the extended rectangle contains the merging node responsible for the starting point, hence at least two rows. A real stop before the lower graph is on the upper roof. The terminal row has a neighbour inside the complete rectangle and the intervening blue contact spans its full width. In the additional cell of case 2, the entire facing side is originally paired unit by unit in a single run by Note 641. Transport the terminal unit one step back and take the same kind of neighbour. If the unit survives it belongs to the same maximal row. If deleted, the contact ends there and the second assignment covers the singleton. The stop row thus has assigned width at least that of the extended rectangle.

A straight walk through the rectangle crosses at most one instance of each internal red separator. The extra cell has no internal red separator. Other layers are excluded by the actual height condition. Thus a successful start lies within the assigned width plus a constant in the list read from the true stop, even in case of backtracking. By Note 942 at most constantly many earlier priorities precede it. Summing the resulting $O(1/j)$ probabilities only over this prefix gives $O(L(d(\rho)))$. Each actual pair contributes at most one triple on a fixed row support, up to constant direction and incidence choices. This proves (2). Below $A J(d)$ use the square of this threshold, and above it absorb both the square and $L(d)$ by the exponential row moment of Note 630. The bounded assignment multiplicity gives (3).
