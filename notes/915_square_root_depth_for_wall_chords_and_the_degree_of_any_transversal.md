# 915　共墙上完整弦的截深，以及任一横截段能遇到的弦权

2026-12-19 · [English proof](#english) · [负端](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#price) · [未查](715_a_uniform_fresh_list_on_coherent_transversals.md#scan) · [端价](775_probe_prices_without_conditioning_on_the_random_reserves.md#end) · [相减](812_opposite_scans_for_a_row_band_with_two_selected_witnesses.md#balance) · [四角图](813_depth_of_every_subchord_in_the_new_rows_of_a_column_piece.md#pass) · [墙](913_two_end_columns_and_one_fixed_table_for_each_wall_overlap.md#main) · [扫描](914_every_fixed_roof_moment_costs_only_the_shared_rows.md#main)

<a id="main"></a>

## 1　在一个横标处计完整弦

取 913 的 $\Sigma_c$，$h=|c|$。每根完整弦投影为闭区间 $[a,b]\subset(x_0,x_h)$。写 $\mathcal D_i$ 为 $a<x_i<b$ 的完整弦标号集，$d_i=\min(i,h-i)$。

**定理 1。** 有 914 意义下有指数和界的 $Z_c\ge1$，置 $L=\log(2+h)+Z_c$，使
$$
                \omega(\mathcal D_i)\le C(\sqrt{d_i L}+L)
                   \quad(0\le i\le h).                           \tag{1}
$$
因而令 $D^*$ 为任一横标处覆盖该点的完整弦最大总权，端点也计入，则
$$
          D^*\le C(\sqrt{h L}+L)+\max_y w_y,\qquad
                    \mathbb E\sum_c[(D^*)^{3/2}-C'h]_+=O(N).       \tag{2}
$$
$w_y$ 是 914 的真高度接触权。这里的弦只在共墙上定义，无需一张非真面在整道蓝折线上同号。

<a id="count"></a>

## 2　只在共墙一点要求负号

先计纯标记，记 $D=\mathcal D_i\cap G$，$0<i<h$。令 $F$ 为 $\alpha$ 第 $i$ 次换面以后至第 $h$ 次换面的新失败，$B$ 为 $\beta$ 前 $h-i$ 次换面的新失败。由 914 引理 1，
$$
 \big||F|-|B|\big|\le C(\sqrt{(h-i)L}+L).                         \tag{3}
$$
用 $\beta$ 此前缀的未查名单，蓝段延至共墙、$\alpha$ 及 $\beta$ 所在排的两边。再用 $\alpha$ 前 $i$ 次换面到共墙的未查名单。两份各至多 $CL$。

沿共同行传递与真屋面的实际等高点。由 629，途中不遇标记原边。到达另一条截线前若未遇蓝段，穿入方向保持。在任一所用格中，一次开格内的实际点保证平面闭截面完整，见 628 第 2 节及 813。由等高点横穿至真高度以下即可得到这种内点。下面逐项说明未查名单怎样使用。

* 若标号在 $F\setminus B$，则它尚未被 $\beta$ 问过。把 $\alpha$ 上的向下穿入传至 $\beta$。沿途若遇蓝段，计入 $\beta$ 名单。否则在某行 $[q_j,q_{j+1}]$，$j\ge i$，它在 $\beta$ 的 $q_j$ 处严格偏高，在 $q_{j+1}$ 处严格偏低。若 $\beta$ 起步为正，反向必穿入且已被问过。余下除未查名单外，在 $\beta$ 所在整排的 $q_h$ 上全负、$q_j$ 上全正，故总数至多为该端的 710 价格。用 775 第 5 节及 782 第 4 节把此价并入 $Z_c$。
* 若标号在 $D\setminus B$，从其完整弦的右端出发。该处在共墙上向 $q_h$ 方向从低到高穿出，若恰在折点则已遇蓝段。沿该行传至 $\beta$，没有遇蓝段就给出反向穿入，属于 $B$。所以只须 $\beta$ 名单。
* 若标号在 $D\cap F$，则在 $\alpha$ 的 $q_i$ 处严格偏高，因为仿射高度减真高度凸且稍后向下穿入。它在共墙的同一 $q_i$ 处严格偏低。由稍后的穿入，$\alpha$ 所在格内有完整截面，故在截线与墙之间的 $q_i$ 蓝段上有**实际**接触。在 $\alpha$ 前 $i$ 次换面它还未被问过，计入 $\alpha$ 名单。

合计得 $|F\setminus B|\le C L$，$|D\setminus(B\setminus F)|\le C L$。代入 $|B\setminus F|=|B|-|F|+|F\setminus B|$ 并用 (3)。交换两头即得纯标记版 (1)。

<a id="actual"></a>

## 3　转回实际输入和任意直线

在 913 的每份固定几何项上，$\mathcal D_i$ 均预先确定。由 912 的负指数估计，
$$
  \Pr\{\exists i:\omega(\mathcal D_i)>9|\mathcal D_i\cap G|+16\log(2+h)+t
                       \mid\text{小表}\}\le e^{-t/8}.
$$
用 913 引理 2 即得 (1)。若一根弦覆盖某行 $[x_{y-1},x_y]$ 内的一点，要么严格跨过左端，要么有端点在该闭行内。故有 (2) 第一式。用 $(hL)^{3/4}\le h+L^3$、$\log^3(2+h)=O(h)$ 及 914 式 (1) 在 $s=2$ 的结论，得第二式。

**推论 2。** 设一条直线在开墙中有一段，且不与任何待数的完整弦共线。它在开墙内相交的完整弦总权至多 $2D^*$。

将该直线延长到凸墙闭包的两个端点。对每根被横穿的完整弦，延长线有一个端点严格高于这根弦的支撑直线。该点又不高于 $U$。因弦只在其两端之间严格低于 $U$，这个端点的横标严格落在该弦的投影内。两个端点合计即得。$\square$

特别地，在完整弦相交图上，912 的 $\Delta$ 至多 $2D^*$。对未给完整弦的例外标号，它所遇的完整弦也有同样的界。一般投影下不同标号的实际迹不能在墙上共线，见 632 第 2 节。

<a id="english"></a>

## English proof

On a contact of 913 let $\mathcal D_i$ consist of full chords strictly spanning fold coordinate $x_i$, and $d_i=\min(i,h-i)$. For some exponentially summable $Z_c\ge1$ in the sense of 914 and $L=\log(2+h)+Z_c$, (1) holds. The sign condition here is at a single wall point.

First let $D=\mathcal D_i\cap G$, $0<i<h$. Use the scans of 914. Write $F$ for new failures of $\alpha$ after switch $i$ through switch $h$ and $B$ for new failures of $\beta$ through switch $h-i$. By Lemma 1 of 914 we have (3). Use the unqueried list for this prefix of $\beta$ extending the folds to the common wall, the other scan and both sides of the run of $\beta$. Use also the list through switch $i$ of $\alpha$ extending to the wall. Each costs at most $CL$. Actual roof equality points propagate across a shared row, preserving crossing direction until a blue edge is met. No marked edge stops them by 629. A transverse entry into an open cell supplies a complete plane section there by 628 §2 and 813.

A label in $F\setminus B$ is still unqueried by $\beta$. Transfer its downward crossing to the other scan. Encountering a blue edge puts it in the list of $\beta$. Otherwise at some row from $q_j$ to $q_{j+1}$ with $j\ge i$ it is positive at the former and negative at the latter on the line of $\beta$. If positive at the start of $\beta$, it would have entered and been queried. Outside the unqueried list, completeness gives a negative sign on the whole starting fold and a positive one on the whole fold $q_j$ across this run. Charge these labels to the endpoint price of 710, absorbed in $Z_c$ by 775 §5 and 782 §4.

For $D\setminus B$, start from the right endpoint of the actual chord. This is an upward crossing towards $q_h$ on the wall, or a blue contact. Transferring it to $\beta$ either meets a blue edge or gives a reverse entry, which would belong to $B$. Only the unqueried list is needed. For $D\cap F$, convexity of the plane height minus roof and the later downward crossing give strict positivity at $q_i$ on $\alpha$. The wall point of this fold is strictly negative. The later crossing supplies a complete section, so there is an actual blue contact between the scan and the wall. This label was unqueried through switch $i$ of $\alpha$.

Thus $|F\setminus B|$ and $|D\setminus(B\setminus F)|$ are $O(L)$. Use $|B\setminus F|=|B|-|F|+|F\setminus B|$, apply (3), and reverse the scans to get the pure version of (1). For fixed geometry of 913 the sets $\mathcal D_i$ are fixed. The negative exponential bound of 912 and a union bound over $i$ give the displayed conditional estimate in §3. Transfer by Lemma 2 of 913. End indices have empty strict lists.

Let $D^*$ be the maximum weight of closed chord projections covering a coordinate. A chord covering a point of a closed row strictly spans its left end or has an endpoint in the row. This gives the first bound of (2). Apply $(hL)^{3/4}\le h+L^3$, $\log^3(2+h)=O(h)$, and 914 (1) with $s=2$ to obtain the second.

Finally extend any transversal line to the two ends of its section of the closed convex wall. For each full chord crossed in the open wall, one of these ends is strictly above its supporting line and at most as high as $U$. Its coordinate lies strictly inside the chord projection. Thus the total crossed weight is at most $2D^*$. This holds for every trace, even an exceptional one. Distinct traces do not coincide by the general projection in 632 §2.
