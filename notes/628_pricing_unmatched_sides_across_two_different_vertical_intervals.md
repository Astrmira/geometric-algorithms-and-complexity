# 628　两格上下沿范围不同，也能替对岸特殊片留下整条边

2026-12-18 · [English proof](#english) · [墙的两侧](191_gluing_caps_after_shortening_vertical_walls.md#sides) · [仿射片](621_extreme_fold_chords_survive_parallel_subdivision.md#main) · [一端计费](626_cost_of_any_number_of_additional_crossbars_with_one_priced_end.md#main) · [起点与换面](627_recovering_the_first_roof_changes_from_boundary_points.md#main)

<a id="main"></a>

## 1　只在整边相配时接起来

取 623 的排。对上端，每一排分成原来的仿射四边形，称为小格。带格两端各作一排，允许只有一只小格。沿排两侧的边涂红，横线涂蓝。每条红边都在某只 $Q\in\mathcal Q^*$ 的正厚侧面上。下端单独翻转。对一条红边，若另一侧有同端的另一只小格，整条红边相同，两侧用同一个仿射高度，且两端各自的蓝边直通，就配对。只在同一高度作这项配对。开侧面处紧靠真上沿之下的格是唯一的，故没有多重选择。

用 627 的出发记录。在一条正边上，将本格侧面内所有出发点的投影位置称为分点，包括边的两端。相邻两分点间的开段称为区间。取 627 中 $b=2$ 的全部横线。对尚未配对的每条红边，再取其两端各自的蓝边，限于排内真折线。记合并去重后的选择为 $F_Q$，作 626 的凸包 $P_Q$。

**定理 1。** 记 $N=r^2+mp^3$。有
$$
 \begin{aligned}
 \mathbb E\big(\#\{\text{未配对的红边}\}+\sum_Q|F_Q|\big)&=O(N),\\
                         \mathbb E\sum_Q\tau(P_Q)&=O(N).       \tag{1}
 \end{aligned}
$$
在本端，$P_Q$ 的相应边界与真实高度在每道未配对的红边上相同。对任一 $L$ 原边 $e$ 还有
$$
                              e\cap Q\subset P_Q.               \tag{2}
$$
特别地，在两格的侧面高度区间只有部分重合时仍适用。没有要求沿一条蓝线把新增的点传到其经过的所有格中。

<a id="local"></a>

## 2　未配对红边的来源

先记录一个局部事实。实际 $L$ 原边与闭格 $Q$ 的交只投在 $\pi Q$ 的边界上。若在投影内点，因原边不进开格，必在真上界或下界。以上界为例。在与别的真面无关的位置，沿这条原边邻近高度的上下都有 611 的直接墙。若本边给出上界，它正下方的墙就进入开格，矛盾。若另一张面给出上界，这是一次实际边面相交。在该点原边沿投影向一侧严格走到那张面下方，格有正厚度。一般位置保证没有第三张面，交点不是原顶点。若在这一侧本边本身成为上界，仍有紧邻它的直接墙，否则原边就进了开格。原顶点处可沿任一邻边取极限。这里用的直接墙始终启用，压缩条格不会撤掉它。

取一条正边上的一个区间 $J$。在整个 $J$ 上，本端或者沿一条终止的原边而仿射，或者在对岸有同一只 $Q'$，两边在紧靠本端的高度使用同一真上沿，普通换面点处的两张真支撑也相同。证明如下。

* 上沿碰到实际真面的边界时，如非已列的原顶点或原边与另一面的相交，就只能是沿本边的接触。若原边投影横穿正边，往格内走即违反上一段。沿原边的接触不能在 $J$ 中间停止或开始，因这要求一个端点或真面相遇。
* 在其余位置，真支撑以相对内部贯穿。紧靠上沿之下取对岸格。在开仿射段中若对岸在此高度更换，必有对岸的投影角列端点落在本侧面上。确实，在正厚侧面的开部若对岸也为正厚，沿同一竖面在两侧分别有半邻域。另一竖面不能在同一岸截断这个半邻域而不给出投影角。对岸收缩到零时也到达投影角。若另有真面在此高度出现，只能是实际上沿变化、真面终止或三面点。真面终止已处理。在三面点，投影角或 620 的分点给出出发记录。普通两面换高处，两侧在相同两真面的较低者下方取同一间隙。若此时对岸格被切断，该处仍是它的角。故沿整个 $J$ 使用同一对岸，闭端点处取极限。这个论证只查看最上方的小段，容许两侧的下界不同。

红边含分点时，按这些点的局部入射计数。其两端若为排内横线，都属于 627 的前两次换面。若闭红边完全落在 $J$ 中，其两端是上沿的两次普通变化。确实排内横线在无标记的边上给普通变化，外缘若在非变化处结束就落在标记上，带格零边也只能达投影角。故不可能处于原边仿射的情形。对岸在相同位置同步换面，且整段为一片的侧边。若它在排内，真交线跨这条红边直通，已经配对。余下只可能正对 $Q'$ 的**特殊片**。一条这样的特殊片直边至多供一次。因为它恰在两次变化之间，且在紧邻该面的一侧只有一只格能占这整段。在一只格上特殊片总边数为常数。由 620、621、627，已得 (1) 第一行。

<a id="bridge"></a>

## 3　用对岸给本岸的整列计数

还需给完全落在 $J$ 内且正对特殊片的红边计费。给定同一只 $Q$ 的同一条正边，$J=(a,b)$ 中这样的红边只有常数条，因为对岸固定。对其中的一个端点 $t$，取相应排内蓝线 $f$，指定本端点。记 $D_t$ 为 626 的 $d_f$ 名单，$D_a,D_b$ 用同一只 $Q$ 的整列名单。把上沿在两分点的线性插值记为 $\lambda$。由于上界共用，两个格上的下界都不高于 $\lambda$。以下只需给 $D_t$ 中高于或等于本格原角列凸包下沿 $l_Q^*$ 的部分计费。记该部分为 $D'_t$。

取 $i\in D'_t$。没有原边进入 $Q^\circ$，故完整平面截面在实际三角形上。若 $h_i(t)\ge\lambda(t)$，它也在对岸闭列中。排除在三角形自己边界上或恰在对岸列端的常数个接触，它实际进入 $Q'^\circ$。若它在 $Q'$ 未列入 $I_{Q'}$，上方余项在特殊片上严格高于上沿，下方余项在全投影上严格低于原角列凸包。前一种在 $t$ 不可能。后一种在 $a,b$ 都严格低于共用真上沿，故在 $t$ 严格低于 $\lambda$，也不可能。于是这一类合计至多 $s_{Q'}+O(1)$。原边在 $Q'$ 内进入的标签本来也在 $I_{Q'}$。

若 $h_i(t)<\lambda(t)$，至少在 $a,b$ 中的一端严格低于真上沿。若在该端不低于 $L_Q$，已经计入 $D_a$ 或 $D_b$。其余标签在所取端严格低于 $L_Q$，因而也严格低于 $l_Q^*$。在 $t$ 又不低于 $l_Q^*$，中途便碰到 $K_Q^*$，确属 $I_Q$。对每个此类标签，只会在本边至多两个区间 $J$ 上发生这种失败，因为 $\{h_i\ge l_Q^*\}$ 是闭区间，且在 $J$ 内有点、在某端点失去不等式。按本格全部正边、本端所有未配对记录合计，有
$$
      |D'_t|\le |D_a|+|D_b|+s_{Q'}+E_t+O(1),\qquad
                               \sum_t E_t=O(s_Q).               \tag{3}
$$
每个出发整列及对岸特殊片在右边只重复常数次。$E_t$ 则用 $\sum_t E_t^2=O(s_Q^2)$。因此
$$
       \mathbb E\sum_{Q,t}
          \left((1+p u_Q)^2+(1+p |D'_t|)^2\right)=O(N).        \tag{4}
$$
其中 $u_Q$ 按 $J$ 的出发记录摊付，使用 627 的起点版本。$s$ 的平方矩用 623。

<a id="window"></a>

## 4　只截取竖列的上部足够

对上方排，626 的 (1) 中每个 $d_f$ 可换为只计 $h_i\ge l_Q^*$ 后的数目。逐处核查如下。

* 新项在整只格投影上严格高于原角列凸包，故它在 $J_g$ 中一条横线上若没有等号，在任选的端列仍会计到。
* 对混合对，把 626 第 2 节的 $D_{i,\nu}$ 换为 $\{l_Q^*\le h_i\le U_Q\}$ 在对应排侧边上的限制。它仍是闭区间，所看公共段的侧面端点仍在其中，因该端点也在新项上。若所选横线端点在区间内就可按新名单付费。否则同一条直段证明仍把一根相邻横线记在这只区间的端上。每个旧项仍只记常数次。
* 对面数、实际三重交、原边进入的标签及局部切割的估计没有别处使用整列。下端翻转，用原角列凸包的上沿截取。

故 (4)、627 及 626 给 (1) 第二行。分点处两边相邻的真实仿射段在本端都以真实高度加入了 $P_Q$，因为改变高度的两端或在特殊片上，或已在前两次变化中，或是带格两端。未配对红边的两端也都已经加入。真实高度沿每条这样的边仿射，故 $P_Q$ 取等。

<a id="seal"></a>

## 5　原边不留在余层里

由第 2 节只须检查 $e\cap Q$ 在投影边界上的点。投影角已有完整列，零厚边沿全段由角点线性插值。对正边，若原边横穿投影支撑而在其开部碰到闭列，除原顶点外不能位于开高度，否则向格内走即进入开格。接触列端时，若不是原顶点或与另一真面的相遇，就仍违反第 2 节的直接墙条件。原顶点即使在开高度也已列为出发点。故这种接触均在分点列内。

若原边投影沿这条正边，在其上与 $Q$ 的交为一条闭段，允许单点。各端若不在投影角处，就是原顶点或遇另一真面的点。若只贴着本身的真面继续，它不能在这里停止接触，直到出现上述事件之一。两端因而都在分点列内。由第 4 节，上下两端在分点处均达到真高度，故该列全部在 $P_Q$ 中。再由凸性得到整段，即 (2)。$\square$

式 (3) 控制的是截短名单。若 $Q'$ 的底面高于 $Q$ 的底面，低于 $l_Q^*$ 的许多穿过者本来就可能与对岸完全无关。

<a id="english"></a>

## English proof

In each chain of 623 color the lateral edges red and the crossbars blue. Include bands, using their zero sides as terminal blue edges. Work separately at the two ends, reflecting the lower one. Match red edges of affine quadrilaterals exactly when they agree fully, have the same actual affine height on both sides and the blue edges continue straight at both endpoints. The neighbor just beneath the upper contour is unique. Put marks on each positive side at the projections of the source points of 627 lying on the closed side. Take all folds in 627 with $b=2$. Also take the two blue edges incident to every unmatched red edge whenever they are internal folds of a chain. Use the union $F_Q$ in 626 to form $P_Q$.

**Theorem.** The expected total of unmatched red edges, selected folds and the cost of cutting the full-dimensional $P_Q$ at budget $1/p$ is $O(N)$, where $N=r^2+mp^3$. At this end the hull attains the true height along every unmatched red edge. Also $e\cap Q\subset P_Q$ for every original edge of $L$.

**Local incidence.** An actual marked edge touching $Q$ can project only to its boundary. Otherwise the point must lie at an upper or lower height since the edge misses the open cell. At an upper height supplied by its own face the active direct wall immediately below would enter the open cell. In the case of another support, the edge crosses it and on one side goes strictly below it. There it either enters the open cell or supplies the upper height itself, with the same wall contradiction. There is no third support or coincident vertex at the crossing. At an original vertex one can move onto an incident edge. These own-edge walls were kept even in band compression.

On an open interval $J$ of a side between successive marks the upper limit is either affine on a terminating original edge, or shared throughout with one opposite cell $Q'$, including the same supports at ordinary changes. Indeed a transverse edge contact with no other supporting face is excluded by the preceding argument. A contact along an edge can start or end only at a marked vertex or edge-face intersection. Elsewhere the real supports continue through the wall in their relative interior. Follow the opposite cell just beneath them as in 191. An interruption along an affine piece requires a projected corner of the opposite cell with its upper endpoint on this side. In the interior of a positive side both cells occupy half-neighborhoods immediately below the upper limit, and a pinch ending a positive side also gives a corner. A third face gives a corner or the mark of 620. At a two-face switch both sides use the lower of these same supports, unless a side ends there, again at a mark. Take one-sided limits to both endpoints of $J$. Only the upper part of the neighboring fibers is used.

Red edges containing a mark have bounded multiplicity per mark and any internal end folds are among the first two changes there. If an entire closed red edge lies inside $J$, both endpoints are ordinary changes. An outer fold ending without a change would end at a mark, and a band terminal reaches a corner. Thus the affine terminating case is impossible. Across the wall the same two changes occur, giving a full affine side. If it belongs to a chain it matches, since both true intersections continue straight. Otherwise it is a side of a special plate of $Q'$. Each such side is used at most once, between these changes. Each $J$ sees only boundedly many of these sides because the opposite cell stays fixed. This proves the required counts.

**Pricing across the wall.** For an endpoint $t$ requiring a new internal fold opposite a special plate inside $J=(a,b)$, use the list of 626 at $t$, restricted by $h_i(t)\ge l_Q^*(t)$, where $l_Q^*$ is the lower limit of $K_Q^*$. Denote this list by $D'_t$. At $a,b$ take the unrestricted lists $D_a,D_b$ of the same cell. Let $\lambda$ interpolate the shared upper heights at $a,b$. Both lower limits lie below or on it. We claim
$$
         |D'_t|\le |D_a|+|D_b|+s_{Q'}+E_t+O(1),\qquad
                                \sum_{t\text{ for }Q} E_t=O(s_Q).
$$

For $i\in D'_t$ the closed plane section in $Q$ is actual. If $h_i(t)\ge\lambda(t)$ this point is also in the opposite fiber. Apart from bounded free-edge and fiber-end contacts the triangle enters the opposite open cell. An unlisted upper triangle there is strictly above the special plate at $t$. An unlisted lower triangle lies below the original corner hull throughout and hence below the shared upper heights at both $a,b$. This puts it strictly below $\lambda(t)$, also impossible. This case costs $s_{Q'}+O(1)$.

If $h_i(t)<\lambda(t)$ the triangle is below the upper height at one endpoint. It is on the corresponding list unless strictly below the lower height there. In that case it is below $l_Q^*$ there, and at least that high at $t$. It meets $K_Q^*$ and belongs to $I_Q$. This exception can arise in at most two intervals per side for this label, since $\{h_i\ge l_Q^*\}$ is an interval. Each interval has only boundedly many target ends. This proves the estimate. Sum squares, using $\sum E_t^2=O(s_Q^2)$, bounded repetition of each starting record and each opposite special side, 623 and 627. The $u_Q$ terms are paid at the starting records of the intervals. The total expected cost in (2) of 626 with the restricted counts is $O(N)$.

The restriction suffices in 626. Every new upper label is above the entire original corner hull. In the mixed-pair proof replace the old lateral interval by $\{l_Q^*\le h_i\le U_Q\}$ on the same side. This is still an interval and contains the endpoint of the common segment since it is on the new label. The same crossing argument assigns a neighboring fold to an interval end if necessary. No other estimate uses the full fiber. Reflect at the other end. This proves the asserted cutting bound.

Both heights attain the truth at every mark, since the surrounding affine segments have their relevant ends included by the first two changes, special plates or band terminals. The endpoints of each unmatched red edge were also included, giving equality throughout by affinity. Corner fibers and zero sides are covered. A marked original edge transverse to a positive side can touch it only at a marked vertex or edge-face incidence, by the local argument. If collinear in projection, its intersection with $Q$ is a closed interval. Each end is over a corner, at an original vertex, or at a meeting with another true face. Just touching its own support cannot end the interval. Thus both ends lie in the hull and convexity gives the whole interval. $\square$
