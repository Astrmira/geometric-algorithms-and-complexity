# 635　整列两端对齐时，所有沿红线的拆分都能按原预算支付

2026-12-18 · [English proof](#english) · [旧图边界](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#sides) · [长列保留与延伸](633_preserving_a_long_column_and_charging_both_extended_blue_ends.md#keep) · [未知间距](634_reading_sampled_records_with_unknown_gaps_in_sorted_lists.md#levels)

<a id="main"></a>

## 1　把对齐的一组列同时拆回去

用 633 的分点。在 629 的四边形曲面内考虑一批矩形。每一只都是若干**完整长列**的水平并。相邻列高度方向的小格从一端到另一端全部配对，故矩形的两条蓝外边各为一条真实直线段。要求每条长列至多用于一只矩形，分组可以看完样本和全部输入后任选。写 $N=r^2+mp^3$。

对每只矩形沿中间一条红线分为列数相差至多一的两块，递归到单列。对树中节点 $K$，按 629 记 $V_K$ 为四角上壳。非叶节点的两个孩子为 $K',K''$。记 $X_K$ 为其闭空间图 $V_K$ 加上从 $V_K$ 降到两个孩子的图时所取的全部闭层。若有零厚度，仍把上下图算入。叶节点只用自身的图。

**定理 1。** 对每个这样的分组规则，存在与规则无关的绝对常数 $c$，使 630 的双重计数满足
$$
                     \mathbb E\sum_K e^{c\omega(X_K)}=O(N).       \tag{1}
$$
于是从各根的 $V_K$ 降到各长列的 $b$，包含全部中间步骤，可以用期望 $O(N)$ 只四面体完成，每只开冲突数至多 $n/r$。还可要求开内部避开 $L$。不要求列数、行数或长宽比有界，也不要求原四边形曲面的连通分支本身为矩形。

<a id="ghost"></a>

## 2　先数纯标记

按 $2^j\le{\rm width}(K)<2^{j+1}$ 分档，宽度为整列数。每个宽为 $w$ 的根，在同一档的子树节点所用列的总次数至多 $2w$。在一条下降路径中至多两次留在同一档，因为两次平衡拆分把大小降到至多 $\lceil w/4\rceil$。故该档节点数的期望为 $O(N/2^j)$。

定理 629 的证明也给整个闭层的旧边见证。给一张实际纯标记三角形，若在新图上或新旧图之间的任一点相遇，已经在旧图上，或可沿新图某个仿射三角形到角点的方向走到旧图。所有孩子角点在旧图上。由闭层避边，途中不能在原边上终止。故它必遇旧矩形的四条直边之一。

矩形两条红边分别属于最左和最右列的**终态图**，因为整列的红侧在两道终端之间以同样的两点插值。两条蓝边分别含在最左列的两条 $\widehat f$ 上，见 633。跨红边用同一真交线，内点不能经过真实三重交，因接头上的三面点需要 620 分点或投影角。令 $g_K$ 计 $X_K$ 所遇纯标记。由 630、633 和本档的有界重数，
$$
                \mathbb E \sum_{K\text{ 在第 }j\text{ 档}}e^{c_0g_K}=O(N).       \tag{2}
$$
特别地，整条蓝边在许多互不相交的窄子矩形中各用一次时，是分别由这些子矩形的极端列支付。

<a id="read"></a>

## 3　恢复原输入所需的三项

固定 $A,B$ 将 $G$ 独立减半。对固定真面表，每一对真面的一条真实交段作一条轴，按一个预定方向取序。用 633 的小表，逐只同排至多九列之并，若其一端在这样的轴上，就把整只并的四角和本端身份记在该端线的空间中点。两端分别列。该表长的期望为 $O(N)$。可按不同局部侧向列常数次。

对每个 $K$ 选一条蓝外边为 $I_K$，放在定义对的轴上。同档区间在任一点的重数有绝对上界。确实，原格在空间一点只有常数个局部扇区，同一只原小格在本档至多用于两只节点。共端时计相应角次数。各根允许在投影中相互覆盖，这里用的是实际空间位置。

要读回 $X_K$，取最左列、最右列，以及非叶节点左孩子最右列。重复的只取一次。按 633 定理 2，这至多三条原长列以常数概率同时在小表中由相邻至多九列的并读到。所用项的位置全在 $I_K$。母矩形四角由两极端列给出，两孩子的公共红线由中间项给出，故闭层完全确定。若只用一两项，另试常数种左右身份和是否拆分即可。读法不需要在小样本中找到相同的大矩形。

取 $J_K$ 为非真面中与 $X_K$ 接触的实际三角形名单。给定上述角点，$\omega(X_K)=p|J_K|+g_K$。由 634 式 (2) 及本篇 (2) 得 (1)。这里控制中间出现的全部实际截面，原边尚未被标记的也可以在矩形内部开始或停止。

<a id="cut"></a>

## 4　切割

每次取出体按两个孩子各自的仿射片分为常数只凸体，每只面数有常数界。真面不进入开体，由 629 的逐列高度夹逼即得。为每个相遇纯标记再加 $\lceil1/p\rceil$ 份，把三角形延长为平面。在每只凸体内用三维超平面切割，至多需 $O((1+\omega(X_K))^3)$ 只四面体。具体地，若所用总份数为 $m'$ 且 $pm'>1$，用参数 $\lceil pm'\rceil$，令每格冲突至多 $1/p$；否则无需再切。多重面按近邻平行副本取极限，见 631。最后按边界不增加开冲突的方式切回各凸体。树中各块的竖线区间逐次相接，故全部开体不交。由 (1) 求和即得。$\square$

尚未取的是从真实上沿 $U$ 降到整组第一张四角图 $V_K$ 的部分。那里一个节点可能跨越任意多条不同的真实支撑，不能把本篇的单步常数复杂度直接搬过去。

<a id="english"></a>

## English proof

Use the marks of 633. Select any family of rectangles in the surviving quadrilateral surface, each a horizontal union of entire long columns matched through their full height, with no column used twice. Repeatedly split each rectangle into two whose column counts differ by at most one. For a node $K$ let $X_K$ include the closed graph $V_K$ and the closed region between it and the two child graphs, including zero-thickness parts. At a leaf keep just the graph.

**Theorem.** Uniformly over adaptive choices of the family,
$$
                  \mathbb E\sum_K e^{c\omega(X_K)}=O(N).
$$
Thus lowering the root graphs to the final column graphs costs an expected $O(N)$ tetrahedra at budget $1/p$, even requiring avoidance of $L$ in the interiors.

**Proof.** Use levels of width in $[2^j,2^{j+1})$. A column belongs to at most two nodes per level, since two balanced splits give width at most $\lceil w/4\rceil$. Expected level size is $O(N2^{-j})$.

A ghost touching $X_K$ meets an old side of $K$. Indeed the proof of 629 works throughout the closed region. Unless already on the old graph, follow the actual section toward a vertex of a new affine triangle where the input plane is at least at vertex height. All child corners lie on the old graph. Marked edges miss the entire closed layers, so the old graph is reached and the contact continues to its boundary. The two red sides belong to the final graphs of the two extreme columns. The blue sides lie on the two extended segments of the leftmost column, since no real triple can occur at a surviving join. Thus 630 and 633 give $\mathbb E\sum e^{c_0g_K}=O(N)$ on each level, using bounded repetition of extreme columns, where $g_K$ counts ghosts meeting $X_K$.

Fix the reals and thin the ghosts. Use one axis per true pair segment. Record each union of up to nine consecutive columns from 633, placing its four corners and end designation at the midpoint of each terminal bar on such an axis. Expected length is $O(N)$. Take one blue boundary of $K$ for its interval. At each point of any axis only boundedly many level intervals overlap, by local spatial incidence and at most two uses per original quadrilateral. A choice of records for the leftmost and rightmost columns and the rightmost column of the left child suffices. Omit repetitions. These at most three columns are simultaneously read with constant probability by 633. Their positions lie in the interval. The two extremes give all four old corners and the middle item gives the dividing red side. A bounded choice of roles suffices even with just one or two items. This determines $X_K$ and the list of actual nonreal contacts without requiring the rectangle to exist in the smaller sample. Apply the level conclusion of 634.

Each operation removes a bounded number of bounded-complexity convex pieces by 629. Real faces miss their interiors. Add $\lceil1/p\rceil$ extra copies of each ghost hit and extend the triangles to planes. The ordinary three-dimensional hyperplane cutting on each piece costs $O((1+\omega(X_K))^3)$ at budget $1/p$. Use parameter $\lceil pm'\rceil$ for $m'$ copies if $pm'>1$, and no cut otherwise. Use parallel copies and limits for multiplicities, and clip back to the convex pieces. This proves the assertion. $\square$

The layer above each root graph up to the true roof may have arbitrarily many distinct supporting planes and is a separate cost.
