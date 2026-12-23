# 1079　长接触必须在同一对活跃四边形上反复出现才会留下费用

2026-12-23 UTC · [平面上的组](885_counting_distinct_strips_at_each_bank_by_cutting_the_surface.md#flat) · [分组的时机](1076_localizing_long_rows_before_cutting_the_passive_traces.md#early) · [实际停止](1077_a_power_tail_for_true_stops_of_actual_through_pairs.md#cut) · [登记宽度](1078_the_exact_width_law_for_released_dividers_and_the_registration_cost.md#scale) · [English proof](#english)

<a id="main"></a>

## 1　同时保住接触的两条邻行

仍用 1066 的原曲面及 1075 的观察表。对一条蓝接触 $b$，在其两邻行上各取恰好覆盖它的闭子行，记为 $Q_b^-,Q_b^+$。这两只四边形位于两张真三角形上，沿 $b$ 的实际整段相接。其两条外蓝边也沿普通真交线。记 $w_b$ 为内横穿数。

**定理 1。** 对任意固定 $a\ge1$、整数 $t\ge2$，在看过资料后，可给出一批四边形对 $(Q^-,Q^+)$，并把 $w_b\ge t$ 的蓝接触除一批例外都指派给它们。具有以下性质。

1. 每对在同一开叶室中。所用支撑面及蓝边交线的定义面均在该室活跃。每只四边形由 1076 一组好连线的两条极端连线和两岸封成。它的内部避开其余活跃真面的截痕。这里允许忽略被动真面的截痕。
2. 指派要求 $Q_b^-\subseteq Q^-$、$Q_b^+\subseteq Q^+$，$b$ 在两只四边形同一条公共真交线上的岸段重叠部分内。每对收到的接触在此直线上开部互不重叠，按一维次序排列。
3. 记四边形对数为 $K_t$、例外数为 $D_t$。有
$$
 \boxed{\displaystyle
   \mathbb E K_t=O_a(N/t^a),\qquad
   \mathbb E D_t=O_a(N\mathcal A(2+t)/t).}                        \tag{1}
$$
四边形本身允许跨过许多原施工的切口。不要求把四边形之间的体积用作切割父体。

<a id="proof"></a>

## 2　每条活跃岸上只需合并两张区间表

**证明。** 取 $k=\lceil C_a\log_2(2+t)\rceil$。由 1076，
$$
  \mathbb E(B_k+Y_1)=O_a(N/t^a),\qquad
  \mathbb E(E_k+u^2)=O_a(r^2\mathcal A(2+t))
$$
只要 $C_a$ 充分大。先去掉没有任何一处横穿令两岸连线都好的接触。每条消耗至少 $t$ 次坏连线入射，每条连线只供两个端点，已在例外预算内。

对余下接触取一处两岸都好的横穿。两根连线共用同一点，故在同一室。在每张面上按 1076 第 2 节的早期分组取这根好连线所在的四边形。同一张真面同一端的所有 $Q_b^\pm$ 内重数至多二。因为各原行开部不重叠，行的每一侧只按互不重叠的接触分段。1076 第 3 节的端点证明对这些闭子行原样成立，每根横穿连线在子行内部至多用两次。故两侧任意一只子行不能整个装进去的接触至多 $O(B_k+Y_1)$ 条。只含一根好连线的组也由此付清。

现在按一条活跃真交线在本室的区间、活跃三重交所分的段和上下端分表。两面的分段一致。固定一岸，作出各组第一、最后接点间的区间。由 885 第 2 节，同岸区间的开部两两不交。具体地，若在一组两极端之间有另一好连线从同岸发出，就必须在盘内走到对面那条岸，不能穿出两条横截段，也不能穿过盘的内部边界。它应属同组。接触所占长度为正，故只需记两表间有正长重叠的区间对。沿直线从左向右，每次有新重叠必有一张表开始新区间。总对数不超过两表总区间数。每只四边形给两条岸各一次，合计 $O(B_k+Y_1)$。

同一交线同一端，普通点紧贴两定义面在本端的交楔只有一个。故两个不同实际蓝接触不能在开段上重叠。合并以上估计得 (1)。$\square$

<a id="repeat"></a>

## 3　任意固定次幂的重复都可以先减去

对二进 $t=2^i$、固定 $b_0>0$，用 $a=b_0+3$。对每对四边形按直线顺序去掉最先和最后各 $\lceil t^{b_0}\rceil$ 个被指派接触，数量不足则全去。记留下的接触数期望为 $J_i$。由 (1)，
$$
  0\le B_i-J_i
       \le C_{b_0}N\big[2^{-i}\mathcal A(2+2^i)+2^{-3i}\big]
                                                     \quad(i\ge1).
$$
按 1078 的 $\Phi_N$ 有
$$
  \boxed{\displaystyle
   N+\sum_{i\ge0}\Phi_N(s_i)
        \asymp_{b_0} N+\sum_{i\ge1}\Phi_N(J_i).}                  \tag{2}
$$
这仅用 $\Phi_N$ 的单调性、次可加及几何衰减求和。每个留下的接触在同一对四边形的左右各有至少 $\lceil t^{b_0}\rceil$ 条宽接触。它们都沿同一条真交段，各有至少 $t$ 道红横穿，且这些横穿在该交线上由不同原边观察。一般位置下一道原边竖平面至多观察交线一次。

所以只限制每个相交标号对的出现次数仍不够。式 (2) 把问题限制到了相邻两张面中同一对具体直边四边形上的重复分段。尚不能把这些片段一起施工，因为被动截痕和低于真高度的其他墙仍可能介入。

<a id="english"></a>

## English proof

For every contact with at least $t$ inner crossings use the two adjacent subrows of its exact length. Remove contacts without a crossing whose two connectors are good. Their number is at most twice the bad connector count divided by $t$. At each surviving contact choose one such crossing. Both connectors lie in the same leaf. Use the active groups of Note 1076 before cutting by passive faces. The adjacent subrows have interior multiplicity at most two, so the extreme-end argument of that note removes only $O(B_k+Y_1)$ further contacts and gives inclusion of both entire subrows in their group quadrilaterals.

On either side of an active bank the open intervals of different groups are disjoint by the disk argument of Note 885. Merge the two ordered lists. The number of pairs overlapping in positive length is at most the total list length. All actual contacts assigned to one such pair have disjoint interiors on the common straight bank. Take $k=\lceil C_a\log_2(2+t)\rceil$ with a sufficiently large constant. Note 1076 gives (1) for any fixed $a$.

Discard an arbitrary fixed power of $t$ contacts from both ends of every list. By choosing $a$ larger by three the discarded counts have summable $\Phi_N$ costs. Together with Note 1078 this proves (2). No merging of the underlying three-dimensional cells across passive obstructions is assumed.
