# 1405　从上往下合并过线记录，省去角度分档

2026-12-24 UTC · 手册第 2 问 · [同条点对](1089_two_angular_orders_and_one_cut_for_a_whole_type.md#windows) · [先前的角序分位](1094_overlapping_rank_lists_synchronize_the_slope_gaps_in_an_interior_interval.md#setup) · [English proof](#english)

<a id="main"></a>

## 1　一个固定截面上的线性界

记录 $i$ 由平面上的起点 $(x_i,y_i)$、过它的一条非竖直线 $L_i$ 和正权 $\rho_i$ 组成。记斜率为 $\gamma_i$，全部记录的权重和为 $U$。固定 $w>0$、一个长度 $w$ 的闭区间 $I$ 和 $t\in I$，令 $I^+$ 为 $I$ 两端各延长 $100w$ 后的闭区间。

每个紧凸集 $K$ 可以各选一个仿射函数 $b_K$ 和一批记录，满足

* $b_K$ 在 $I^+$ 上的整段图像在 $K$ 中。
* 所选记录的起点在 $K$ 中，$x_i\in I$，且 $L_i\ge b_K$ 在 $I^+$ 上成立。
* $x_i<t$ 和 $x_i>t$ 的所选记录各有至少 $Q>0$ 的权重。

**定理。** 任一这样的有限族都可在 $x=t$ 上用至多 $4U/Q$ 个点刺穿。无需斜率表、直线排列的复杂度或不同凸集高度之比的假设。起点之外的记录线不必在凸集内。

## 2　两种量的估计

令 $z_i=L_i(t)$。记 $K$ 在 $t$ 处的最高点纵坐标为 $Y_K$，取
$$
           J_K=[b_K(t),Y_K],\qquad H_K=Y_K-b_K(t).
$$
写 $h_i=y_i-b_K(x_i)$。由 $L_i\ge b_K$ 和到两个端点的距离，
$$
       |\gamma_i-b_K'|\le h_i/(100w).
$$
从该起点连向 $t$ 另一侧的基线端点，在 $t$ 处仍保有至少 $0.99h_i$ 的基线上高度。因此
$$
 b_K(t)\le z_i\le Y_K+H_K/40,\qquad
 |\gamma_i-\gamma_j|\le H_K/(40w)                               \tag{1}
$$
对同一凸集选取的任两项成立。两处均用了 $2/99<1/40$。

反过来，若 $i,j$ 在 $t$ 的左、右两边且 $z_i,z_j>Y_K$，两起点的连线在 $t$ 处至多达到 $Y_K$。写 $d_i=t-x_i,\ d_j=x_j-t$，展开得
$$
 \gamma_i-\gamma_j\ge {z_i-Y_K\over d_i}+{z_j-Y_K\over d_j}
                    \ge {z_i-Y_K\over w}.                         \tag{2}
$$

<a id="path"></a>

## 3　较高截段形成的连通分量

只考虑 $J_K$ 两两不交的一族。若 $z_i\in J_K$ 的所选权重至少 $Q/2$，直接计入，合计至多 $2U/Q$ 个。其余每个 $K$ 仅留 $z_i>Y_K$ 的所选项，左右仍各有至少 $Q/2$。按 $J_K$ 从上到下处理，初始时各记录自成一块，每次把当前保留项所在的块合并。

**断言。** 处理 $K$ 之前，没有一块同时含有它的左右保留项。

若有，取连接左项 $i$ 和右项 $j$ 的最短路径，依次经过先前处理的集合 $K_1,\ldots,K_m$，每一步借该集合中两条保留记录从一条走到另一条。这些集合互异，否则可缩短路径。置 $D=\max_\nu Y_{K_\nu}-Y_K>0$。各 $J_{K_\nu}$ 不交且全在 $Y_K$ 上方，故
$$
             \sum_\nu H_{K_\nu}\le D.
$$
第一步所用集合有 $Y_{K_1}<z_i$。相邻两步共享保留项 $a$，由 (1)
$$
      Y_{K_{\nu+1}}<z_a\le Y_{K_\nu}+H_{K_\nu}/40.
$$
沿路至最高一步得到 $D\le z_i-Y_K+D/40$。再对斜率使用 (1)，
$$
       |\gamma_i-\gamma_j|
       \le D/(40w)\le(z_i-Y_K)/(39w),
$$
与 (2) 矛盾。路径可任意上下折返，估计只把各截段长度加一次。

## 4　计数

给每块权重 $m$ 记势 $\min(m,Q/2)$，初势至多 $U$。一次合并前，左右所触的两批块不交，各自的势和至少 $Q/2$，合并后只剩 $Q/2$。所以至多再处理 $2U/Q$ 个集合。闭区间族按最小右端点贪心，所需点数至多为最大不交数，结论随之成立。$\square$

<a id="english"></a>

## English proof

A record has a point on a nonvertical line and a positive weight. In a horizontal interval of length $w$ fix a cut $t$. Each compact convex set contains a base graph extending $100w$ beyond both ends. It selects records of total weight at least $Q$ strictly on each side within the interval. Their points belong to the set and their lines dominate the base throughout the extension. A finite family of such sets can be pierced on the cut at cost at most $4U/Q$ for total record weight $U$.

Write $Y$ for the top of a section, $H$ for its height above the base and $z_i$ for the ordinate of a record line on the cut. At its start the height $h_i$ above the base bounds the slope difference from the base by $h_i/(100w)$. Joining the start to the opposite base endpoint gives $H\ge0.99h_i$. Thus the record ordinate lies between the base and $Y+H/40$, and any two selected slopes differ by at most $H/(40w)$.

Consider disjoint closed sections from base to top. At most $2U/Q$ have selected weight at least $Q/2$ with ordinate inside the section. For each other set retain only records above its top. Process these sets from top to bottom, joining the components of the retained records. Initially each record stands alone.

No previous component contains both a retained left record $i$ and a retained right record $j$ of the current set. Otherwise take a shortest connecting path through previous sets, which are distinct. Their heights sum to at most the largest top excess $D$ over the current $Y$. The first top is below $z_i$, and the next top exceeds the preceding one by at most one fortieth of the preceding height, by the shared record. Hence $D\le z_i-Y+D/40$. The slope difference along the path is at most $D/(40w)$. Yet interpolation between the two starts requires a slope drop of at least $(z_i-Y)/w$. This is impossible.

The sum of component weights truncated individually at $Q/2$ decreases by at least $Q/2$ at each joining. At most $2U/Q$ sets remain to count. Interval piercing proves the claim.
