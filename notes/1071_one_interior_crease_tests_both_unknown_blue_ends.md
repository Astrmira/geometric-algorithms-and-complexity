# 1071　只给一道内部真折线，两头都未知时仍能检验整个闭层的原边数

2026-12-23 UTC · [完整矩形](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#sweep) · [已知一端](712_reading_one_moving_end_and_batching_backwards_by_powers_of_two.md#main) · [实际标点](1066_only_marks_of_the_facing_gaps_are_needed_to_keep_a_long_column.md#main) · [读红位置](1067_three_intervals_survive_and_a_moving_side_never_crosses_an_old_seam.md#main) · [English proof](#english)

<a id="main"></a>

## 1　一个阈值，两份名单

使用 1066 的加宽第三类标点和局部选线，先说上端。按 1053 取 $R=R_0\cup B,\ G=S\setminus B,\ L=R\cup G$，本篇 $B$ 的概率为一半。保持真面，纯标签另独立删半。条件于小表及其全部生成资料，**不**给出被删的纯标签。每个不在小表的标签独立以至少 $p/4$ 的概率补入大表，$p=r/n$。

给出两条有方向的外红支撑直线及其主人，以及从一线到另一线的一条普通真折线 $v$、其真高度和相邻片方向。所有这些均由小表确定，红墙的主人已在小表。考虑一切能在补回后出现的 629 完整矩形 $K$，它以所给红支撑为两侧，包含这道横贯的 $v$。允许 $v$ 为外端。**两道外蓝端都不必给出。** 记
$$
          Y_K=[V_K,U],\qquad
          x_K=p\#\{i:\partial_{\rm rel}T_i\cap Y_K\ne\varnothing\}.
$$

**定理 1。** 条件概率满足
$$
        \boxed{\displaystyle
        \Pr\{\exists K:\ x_K\ge u\mid\text{小表资料}\}
                       \le 2\exp(-u/8).}                              \tag{1}
$$
给定资料若有常数种入射，乘相应常数。此结论只用于单个小表名字，不允许先看补回结果再免费选名。

两头都动时，不能把不同 $Y_K$ 直接排成一条链。即使固定一头的一半投影，另一头也能改变这半边的下图。以下名单不使用这个下图。

<a id="events"></a>

## 2　只看真上沿、真空隙和两条外线

固定一个候选从 $v$ 到一头的闭半区 $H$，知道其上沿 $U$。在每个横标 $x$ 上，取 $U(x)$ 及其紧下方的真空隙，即低于它而到它的半开竖段 $[z,U(x))$ 没有任何 $R$ 真面的高度 $z$。在有外框时限于框内。只列不在小表中的标签。满足任一项便列入 $A(H)$，每个标签至多一次。

1. 一条实际原边在 $H$ 上碰到 $U$。
2. 一个实际顶点在 $H$ 上落在上述真空隙。
3. 一条实际原边的投影在 $H$ 上横交给出的外红直线之一，交点处原边高度在上述真空隙。

**引理 2。** 对每个实际出现的 $K$，两半名单都无补回标签，并且
$$
         x_K\ \le\ p\bigl(|A(H_-)|+|A(H_+)|\bigr).                  \tag{2}
$$

**证明。** 在 $K$ 内各长列的闭投影上，紧邻真上沿的真空隙落在相应闭格 $Q$ 中。事实上竖切不截短高度，下沿来自真面或外框。到达边界时用该格连续的下沿比较，它在那里仍由闭真面或框支撑。因此即使另一侧的下沿不同也成立。

第一项由 629、1066 的闭层回避排除。第二项若在相应格的投影开部，由 1057 的直接墙论证，标记原边不可能在该高度接触闭格。若在正侧上则为第三类标点。长列没有零端，也没有投影角。第三项在外正侧面上正是 1066 第三类加宽的实际标点。长列的整条闭红侧都没有这些点。因此两份名单均不能有补回标签。

反过来，在 $Y_K$ 上取实际原边的一点。该边未标记。若已在上沿则第一项成立。否则这点在真空隙内。确实 629 式 (2) 给 $V_K\ge b_D$，而 $b_D$ 在长列上严格高于该格的下沿，由四角正厚和下沿凸性即得。在投影边界上真面若沿红墙终止于这个空隙，还需说明没有额外的真高度。若相遇的是另一条真原边，接触点本身不在该真原边上，由一般位置；位于接触点上方的真原边则会在这条闭红侧进入 $[b_D,U]$，违反 1066。真片内部若在开高度穿过该侧，由连续性在邻近格内也穿过，矛盾。因此整个使用的层在 $U$ 以下都满足真空隙条件。

若到达原顶点或外红侧，分别用第二、三项。后者确为横交，因给出的两名墙主在小表，其他原边与该墙不重合。若都未到，沿这条实际原边取一向使其高度减 $V_K$ 不降。这是仿射函数减凹函数，在直线上为凸函数，故可如此选向。保持此向，直到到达原端、上沿或投影外界。其间始终在 $Y_K$ 内。若从蓝端出，上下等高，已是第一项。沿途可以跨过 $v$，最后的点总在两份名单之一。这就证明 (2)。$\square$

<a id="order"></a>

## 3　两半各只试一次

固定小表后，可用所有可能补回及其完整矩形作有限候选表，无须知道真正补回结果。从 $v$ 同一侧出发，各候选在公共投影上用相同的真上沿。沿一般线段由给定支撑起步，普通真换面处连续取低者。真原边、三真面点都不能在所用上沿中途截断，故逐段唯一，再取闭包。两条候选终线也不能在两外红线之间相交。否则交点处同一真高度上出现不同的换面，在其中一只矩形上发生三真面点或真原边事件。终线在外红侧相遇而不同也同理。因而从同一侧读出的闭半区按包含排序。真空隙只依赖 $R$ 和共同上沿，三项检验全是对点的检验。故 $A(H)$ 同样嵌套。

每一侧只取第一份满足 $p|A(H)|\ge u/2$ 的名单。若该侧为空便略去。由引理 2，所求事件发生时至少一份这样的预定名单未补入任何标签。单份概率至多 $\exp(-u/8)$，两侧相加证明 (1)。下端翻转。$\square$

<a id="english"></a>

## English proof

Keep the true faces fixed and hide half the pure labels. Give two surviving outer carriers and a transverse true crease with its incidence. On either side of that crease the possible half quadrilaterals are nested. The true roof is forced on their overlap by ordinary switches with no rim or triple on the roof. Different terminal creases cannot cross there.

In a half quadrilateral list every absent label with a rim hitting the roof, a vertex in the true gap immediately under it, or a rim crossing an outer carrier in that gap. The gap lies in the closed incident cell because its floor is supported by true faces or the frame. A restored label is excluded by the closed layer, direct walls, or the marks on the entire closed red side. Conversely a rim in the layer can be followed in a direction in which its height minus the concave corner graph is nondecreasing. The layer below the roof lies in the true gap, also at a wall since a terminating true rim in that layer would violate closed avoidance. The walk ends on the roof, at a vertex or on an outer carrier. The two graphs agree on the blue ends. The final event may be in the other half.

The lists use only the true roof, the true gap and the given carriers. Thus each half gives one nested family even though the complete lower graphs need not be ordered. On either side test the first list of scaled size at least half the threshold. Each absent label is restored independently with probability at least $p/4$. This gives (1).
