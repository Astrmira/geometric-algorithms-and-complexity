# 1081　同一条真折线上的重复片段可共用两份有序名单

2026-12-23 UTC · [围盘内的分支](882_packing_edge_hits_inside_frames_on_true_triangles.md#inside) · [活跃面片](1076_localizing_long_rows_before_cutting_the_passive_traces.md#early) · [相邻四边形](1079_many_long_contacts_on_the_same_two_active_quadrilaterals.md#main) · [行内次序](1080_long_actual_traces_on_a_long_row_are_ordered_across_the_whole_row.md#order) · [English proof](#english)

<a id="main"></a>

## 1　按观察到的实际截线再分四边形

取 1079 的记号，$H$ 是 1075 中扩大后的观察表。蓝侧沿真交线，红侧横截两条蓝侧。固定 $a\ge1$、$t\ge2$。可将 1079 的四边形对进一步分细，使 (1) 的两项数量界仍成立，并同时满足以下要求。

**定理 1。** 每只用到的四边形 $Q$ 在其开叶室 $C$ 有一份有序表 $J_Q$。表的元素是 $H\setminus R$ 中在 $C$ 活跃且实际截到 $Q$ 的标号。

* 表中每一张在 $Q$ 内都给出从一条红侧到另一条红侧的完整直弦，开部不到蓝边。各弦不相交。每条在 $Q$ 内横截两蓝边的红连线都依次遇到同一张表，方向从指定蓝侧算起。
* 对某个仅依赖 $a$ 的 $c_a>0$，
$$
         \mathbb E\sum_{Q\ {\rm 用到}} e^{c_a|J_Q|}
                        =O_a(N/t^a).                             \tag{1}
$$
  同一只四边形在多对中使用时，式 (1) 中只计一次。
* 对每条被指派的 $b$，其两只子行各自看到相应整张表。允许再删去期望 $O_a(N\mathcal A(2+t)/t)$ 条接触，保证两子行中其余被观察到的截线各自横穿少于 $\lceil t/4\rceil$ 条内部红连线。

这是对固定观察表的共同表示。被动观察面未列在 $J_Q$，尤其没有把它们的短截线或工作层以下的几何抹去。

<a id="split"></a>

## 2　在弦序改变处断开

**证明。** 先以 $a'=2a+4$ 代替 $a$ 取 1079 的深度。看一只 1076 的组四边形 $Q_0\subset T_h$。只查本室活跃观察标签。在 $Q_0$ 上记以下事件。

1. 非真面实际原边与 $T_h$ 的交点。
2. 非真面与蓝岸上真交段的实际交点。
3. 两张非真面在 $Q_0$ 上的实际公共点。

第一项在各室合计 $O(B_k)$。第二、三项合计 $O(Y_1)$。确实三张面都在本室活跃。在 1076 第 2 节的活跃真面片上走向组内一条好连线的端点，至多在那里遇到另一张活跃真面，再走到生成原边。由 881 可计。这里必须在切被动真截痕以前走，$d_A$ 只查本室活跃的初始板。由 885 的围盘论证，同片不同组四边形开部不交。若另一组的连线进入某盘，就要在同两岸之间穿过且与极端连线围盘，已经是同组。各点的入射也有界。因此按四边形重复计上述事件仍为 $O(B_k+Y_1)$。

按组内所有好连线的顺序，把 $Q_0$ 分为相邻好连线之间的闭四边形。去掉含上述事件的闭小四边形，事件在公共边上时两边都去。每个极大连续剩余段取并。对其中任一新四边形，活跃非真截线没有内部原端，不能碰蓝侧，不能相交，故只能红到红，次序固定。若与红侧只在端点接触，须有第一或第二类事件，或恰好共线；后一种在一般位置下排除。墙主在自己的竖平面只给原边，若触及本面也按第一类处理。

只把含有整只对应子行的段拿来指派。对 1079 已通过的 $b$，原来选好的好连线在该子行内部。若子行不再完整落在剩余一段，就必碰到所删小四边形。其所用蓝岸区间包含原来选定的同组好接点，故要么含有所删区间的一个端点，要么这个好接点严格在所删的相邻好接点之间。后者不可能。沿岸子行按接触开部不重叠，端点只付常数次。分段后仍可按 1079 的两张区间表合并，故新增例外及四边形对数均为 $O(B_k+Y_1)$。这给出所需的数量界，且新四边形数期望为 $O_a(N/t^{a'})$。

若某被动观察面在对应子行上横穿至少 $\lceil t/4\rceil$ 道内部连线，这些都是非近横穿，否则该面在这个开室活跃。固定定义对和观察边的入射有界，一行两侧各至多有一个子行在此内穿。故最后一项至多再删 $O(E_k/t)$ 条。下节只计仍在用的四边形。

<a id="price"></a>

## 3　控制一条原行供多少份名单

每只在用的 $Q$ 选一条被指派接触中的内部好连线，归给它所在的原极大行 $\rho$。整张 $J_Q$ 都碰到该行，故 $|J_Q|\le a_\rho$，其中 $a_\rho$ 为 1077 的非真观察计数。不能直接把原行的价格重复任意多次。

先固定 $C,\rho$。用这条行上的好连线，沿两道蓝边排序。相邻好连线间若有一条蓝岸段离开 $C$，就用该岸与 $C$ 的一个区间端，合计 $O(1+k)$ 次。若两岸全在 $C$ 但中间四边形不全在 $C$，按 882 第 3 节用一个被困在其内部的平面补集分支，合计 $O((1+k)^2)$ 次。其余相邻好连线在同组，因为行内部没有真障碍，蓝边开部没有真三重交。故此行在本室能给 $O((1+k)^2)$ 个原组供线。这里相邻性可只对在 $C$ 有好连线的子表取，连线都在同一原行两条蓝直线之间。

在每个原组内，看这条行供应的第一和最后好连线之间。这里又切开时只用行上的实际事件，数量至多 $O((1+a_\rho)^2)$，因为支撑和蓝边固定，每个标号或每对标号只供常数个。两端以外各补一个可能借用的段。全部室数至多 $c_0^k$，这是 540 每级常数个孩子所给的粗界。因而一条行至多供应 $c_1^k(1+a_\rho)^2$ 份名单。由 1077 第 2 节的指数矩，对某个绝对 $c>0$ 和依赖 $a$ 的 $d_a$，
$$
          \mathbb E\sum_Q e^{c|J_Q|}
                \le C c_1^k N\le C_a N t^{d_a}.                  \tag{2}
$$
只在计数测度和样本概率的乘积上用 Hölder。令 $0<\lambda<1$ 满足 $a'(1-\lambda)-d_a\lambda\ge a$，将 (2) 与 $\mathbb E\#Q=O_a(N/t^{a'})$ 插值，取 $c_a=\lambda c$ 即得 (1)。$\square$

<a id="english"></a>

## English proof

Start with the active quadrilaterals of Note 1079 at depth corresponding to exponent $2a+4$. In each quadrilateral mark observed active nonreal rim hits, active nonreal hits on its blue banks, and meetings of two active nonreal traces. There are $O(B_k+Y_1)$ events. Indeed the last two are active triples on a used piece before passive traces are put in. Access to a good connector endpoint in that piece and then to its generating edge costs at most one other active initial label.

Between consecutive good connectors discard the closed gaps containing events. On the remaining runs each active nonreal trace goes across both red ends in fixed order. Each previously assigned subrow contains a good connector, so losing it to a discarded gap uses a gap endpoint on its bank. This costs bounded multiplicity. Merge the two interval lists again. Passive observed traces traversing at least $\lceil t/4\rceil$ connectors cost $O(E_k/t)$ more contacts, since none of their crossings in these subrows is near.

Choose a used good connector per remaining quadrilateral. Its row sees the whole list. On a given row in one leaf adjacent good connectors are in the same group except for a departure on a bank or a trapped component of the planar complement. These cost $O((1+k)^2)$ by Note 882. Inside one group further cuts between the first and last connectors supplied by the row cost at most $O((1+a_\rho)^2)$ actual events. The number of leaves is at most exponential in the depth. This proves (2) using the exponential row moment. Interpolate it with the stronger count estimate at exponent $2a+4$ to obtain (1).
