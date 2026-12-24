# 1144　按原边量断开合并森林，实交线只在留下的接缝处重新计数

2026-12-24 UTC · [凸合并](1142_erasing_a_common_polygon_inside_two_unmatched_facets_preserves_convexity.md#induct) · [逐面估计](1143_a_zone_estimate_for_actual_pairs_across_the_unmerged_part_of_a_facet.md#main) · [实际交对](1122_local_refinement_at_a_finer_quota_charges_the_inverse_ackermann_factor_only_on_rims.md#local) · [English proof](#english)

<a id="main"></a>

## 1　原格和外部都可随早先的抽样改变

固定大框内开部不交的有限凸划分。三角形在框内，位置相对划分一般。原格分为两批，每格面数均不超过常数 $d_0$。外部格记为 $\mathcal O$，中间格记为 $\mathcal P$。这里的“外部”只是先单独处理的体积，可以分布在各处。沿用 1143 的闭接触 $a_P,x_P$ 和补抽样本 $S$，所有体积使用同一份样本。

给定 $0<\delta\le1$。在中间格中，若 $x_P>\delta$ 或有 $S$ 的原边碰到闭格，把它放入 $\mathcal B$，称为禁用格，暂不改变。其余为可用格，按 1142 切成小格，写 $h_P$ 为 $S$ 中碰 $P$ 的标号数。记
$$
              X'=\sum_{P\in\mathcal P}x_P(1+h_P)^3.
$$

对任一闭凸体 $Q$ 写 $I_Q$ 为在 $Q^\circ$ 内实际相交的原片对数乘 $q^2$，写 $x_Q$ 为碰闭体的原边标号数乘 $q$。用 $m$ 计有公共点的三元组数。

**定理 1。** 可以删去可用格小格之间的一批邻接面，得到凸体族 $\mathcal Q$，每只 $Q$ 都有 $x_Q\le\delta$。存在一批可用原格 $\mathcal Z$，满足
$$
                         |\mathcal Z|\le C X'/\delta ,             \tag{1}
$$
且有确定性界
$$
 \boxed{\begin{aligned}
 \sum_{Q\in\mathcal Q} I_Q\le C\bigg[
    &(nq)^2 + q^2 m_S^+
      +\sum_{P\in\mathcal O\cup\mathcal B\cup\mathcal Z}a_P^2\\
    &+q^2\sum_{P\in\mathcal P}\sum_{F\subset P}J_F \bigg].
 \end{aligned}}                                                     \tag{2}
$$
这里 $F$ 只取面，$m_S^+$ 表示有公共点且至少一个标号在 $S$ 的三元组数。因此 $\mathbb E\,m_S^+\le3bq m$。常数可以依赖 $d_0$。

<a id="prune"></a>

## 2　砍掉一个点的所有边，也只按这个点原来所在的格收费

给每只小格权 $x_P$，即使它没有被原边击中也给足。一个原格被 $h_P$ 个平面切成至多 $C(1+h_P)^3$ 只小格。可逐面加入，每次新增数不超过该面上已有直线给的二次量。故点权总和不超过 $C X'$。

在 1142 的森林中每棵树任选一根。从叶向根上传尚未处理的点权。若某点连同孩子传来的量严格超过 $\delta$，选中该点，不再上传这笔量。最后断开所有邻接选中点的边，其余可删面全部删去。每个选中点只用自己的原权，至多 $\delta$。未选点组成的每个连通分支权和也至多 $\delta$，因为根或紧靠选中父点的最高点已经检验过这份和。

每次选点时截下的是互不重复的一批点权，故选中点不多于 $C X'/\delta$。令 $\mathcal Z$ 为含选中点的可用原格的集合，得 (1)。每只合并体由对应闭小格覆盖，碰到它的原边必碰到至少一只原格，因此 $x_Q$ 不超过相应点权和。凸性由 1142。

<a id="visits"></a>

## 3　逐条实交线，从一个实际端点开始

若一对中任一标号在 $S$，其交段不进可用小格内部，也不进合并体开部。确实删去的每张面相对开部避开样本，其边界始终在相邻样本支撑上。也可用取样片在可用格中占满截面，删面时从未跨其支撑。选中某些原格禁用并不要求那些格继续保留样本为面。

其余每条实际交段从一端到另一端走。一般位置下所有原格换格点在两张原格面的相对开部，样本第三片与交段相遇时不在原格面上。每只开合并体与交段交成一个区间，进入次数给出所需的上界。

* 起点至多一次，合计乘权后不超过 $(nq)^2$。
* 在同一可用原格内改换小格，必横穿样本三角形。每个真实三重交至多对三条实交段各给一次，故只用 $3q^2 m_S^+$。
* 到访外部格、禁用格或含选中点的原格，按其原始凸体收进出两次。沿每条交段一只原格至多给两个外边界点。两标号都接触该格，所以 $2a_P^2$ 够用。即使一只选中小格在森林中的度很大，也不按度收费。
* 其余原格换格点若没有合并，必有一侧小面片碰到该侧原格的面边界。否则按 1143 第 3 节为可删面，且两端均未选，已实际删除。因而这部分只用 $J_F$。

每次进入若前一小段在外部或禁用格内，亦已由那一格的退出支付。相交恰在三角形端点、原格低维骨架和样本第三片同时出现的情况均由相对一般位置排除。以上得到 (2)。$\square$

<a id="english"></a>

## English proof

Give each small cell its original parent's full rim weight. The total is at most $C X'$ by the cubic plane arrangement bound. Process each merger tree from its leaves. Select a vertex when its own weight and the unclaimed descendant weight exceed the threshold, forwarding zero in that case. Cut all edges incident to selected vertices. Each resulting component has weight at most the threshold, and the charged masses were disjoint. This proves (1).

Follow each actual nonsampled intersection segment. Pay once at its beginning. A change within an eligible parent crosses a sampled triangle and hence gives a genuine triple. Crossings of the outer boundaries of excluded parents and parents containing selected vertices cost at most twice per segment per original parent, regardless of the number of cuts there. All other unmerged switches are charged by Note 1143. A segment supported by a sampled triangle never enters an open merged cell. This proves (2).
