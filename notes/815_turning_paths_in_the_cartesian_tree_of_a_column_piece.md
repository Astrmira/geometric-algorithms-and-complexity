# 815　按最大下端选定一列，沿最小上端树保留两边交替缩短的次序

2026-12-19 · [English proof](#english) · [保留](781_exponential_prices_and_terminal_selection_after_transverse_refinement.md#keep) · [中位树](794_one_anchored_corner_and_a_short_rank_search_for_every_incoming_graph.md#main) · [移动检验](801_no_transverse_crossing_of_an_old_column_seam_by_a_small_table_side.md#test) · [共用见证](805_one_fixed_lower_witness_pays_the_positive_exits_of_a_whole_chain.md#main) · [读法](806_two_ways_to_read_a_chord_and_a_moving_wall_from_one_record.md#transfer) · [新行](811_counting_intersecting_pairs_in_the_new_rows_of_a_column_piece.md#main) · [上部](814_sparse_interpolation_with_a_linear_cost_for_the_coarse_graph.md#main)

<a id="main"></a>

## 1　分解笛卡尔树

沿用 811 的列片 $[f,t_D)$，$a_D<f<t_D$。每条向下列片独立翻转。814 已交出每只非空新行图。以下的整图比较可延伸到 $f$ 以下，实际只在 $f$ 以上取体。

从尚未处理的子树根 $X_1$ 开始，选其中达到最大下端 $s=\max_{D\in X_1}a_D$ 的一列 $C$，固定平局次序。沿包含 $C$ 的孩子走到 $C$ 成为停止列。依次写 $X_i,u_i$ 为所过子串及其停止列，$1\le i\le k$，$u_k=C$。$i<k$ 时删去 $u_i$，留下 $X_{i+1}$ 及另一边可能为空的子树。所有未沿用的非空孩子均另起一条链，包括 $C$ 的两个孩子。用 $d_0$ 记本链根的进入高度，即 811 的母停止高度或 $f$。写
$$
  d_i=t_{u_i},\quad \Delta_i=d_i-d_{i-1}\ge0,\quad
  F_i=V_{X_i}(d_{i-1},d_i),\quad
  H_{\mathcal C}=\sum_{i=1}^k(1+\Delta_i)=k+d_k-d_0.
$$
空高的 $F_i$ 略去。$d_k$ 是 $C$ 的真实上端，$s$ 是它的真实下端。一次删除可以发生在 $C$ 的任何一边。由 807、811，
$$
                  \mathbb E\sum_{\mathcal C}H_{\mathcal C}=O(N).
                                                                    \tag{1}
$$
每条原列在每只列片仅作一次停止列及至多一次选定列。

<a id="read"></a>

## 2　从同列的另一端读一个角

记 $x(V)$ 为图到真实屋面的闭层原边费。对任一原长列 $D$ 有 $Z_D\ge0$，$\mathbb E\sum_D e^{c Z_D}=O(N)$。若矩形的一道红侧或内缝是该列一侧，所考察区间在该列上，一端为该列真实选中端，另一端距它的**另一真实端**至多 $b$ 行，则
$$
                     x(V)\le Z_D+C_0\log(2+b).                  \tag{2}
$$
允许 $D$ 在矩形外紧邻。图的两端由 710 见证时再加两份端价即可控制 $\omega(V)$。

确实按 806 第 2 节只减半纯标记。保留 $D$ 的两端以及矩形所用的两头长列。按 781 第 4 节，$D$ 是小表中同一排至多九列之并。按小表起始记录试常数种终列，便有两端的真实支撑。再从另一端列出不超过 $b$ 次换面的全部选择。每个小表记录在 $b<2^{j+1}$ 时仅有 $O(2^{j+1})$ 份角对。对每份沿墙两向用 801 推论 2。保留常数张标记的成功概率有绝对正下界，固定记录及几何两端在大表中有界重。对每份实际 $D$ 预选使 $x-C_0\log(2+b)$ 最大的一次使用，按 806 分档求和即得 (2)。若 $D$ 在外，只用共享墙朝矩形的一向。此处没有按 $D$ 的全长付费。

<a id="tree"></a>

## 3　以下两棵二叉树共用的求和规则

对若干有序列表，每项有正整数权。总权期望 $O(N)$。各自如 794 按加权中位项二分，左右两边分别递归，孤立中位项作叶，三项成两次二分。节点权为所含项权之和。以节点权在 $[2^j,2^{j+1})$ 为第 $j$ 档。同档中每项只在有界个节点内，且期望节点数为 $O(2^{-j}N)$。确实至多两步就隔出中位项或使所含权减半。

设每节点有非负费用，除 $O(1+j)$ 外由以下常数种量控制。

1. 记录价，所有记录的指数和期望为 $O(N)$，每份记录在同档使用有界次。
2. 同档内按组分摊的量 $R_I$。每组总和不超过一份有上述指数和界的组价的常数倍。

则全部节点费用有可求和的指数矩。对第二类先用
$$
         \sum_{I\text{ 同组同档}}(e^{cR_I}-1)
                          \le e^{c\sum_I R_I}-1.
$$
再用凸性合并各类。扣去 $O(1+j)$ 后每档有某个固定指数的 $O(N)$ 界，取较小指数与节点数作柯西估计，得到 $O(2^{-j/2}N)$。最后取指数充分小以吸收 $O(1+j)$ 并求和。此论证不需列表及各权独立于费用。

<a id="shared"></a>

## 4　交给剩余部分的图

在一条链上写 $q_i$ 为 $u_i$ 的 $d_i$ 端价记录，$q_0$ 用 811 的进入端，$q_s$ 用 $C$ 的下端。固定 $C$ 的一侧 $W$。对 $1\le l\le r\le k$，令 $v=d_{l-1},w=d_r$，只看 $v<w$。下列两种图都可作 $A$。

* 整个 $X_r$ 上的 $V_{X_r}(v,w)$。
* $u_r\ne C$ 时，取 $C$ 朝 $u_r$ 的侧作 $W$，在 $u_r$ 与 $C$ **之间**的剩余非空列串上取 $V(v,w)$，两列自身都不取。

此时
$$
 x(A)+\omega(A)\le C_1\big(1+ Z^*_{q_r}+C_{q_r}+C_{q_{l-1}}
                      +\log(2+w-v)+R_s(v,w)\big).                \tag{3}
$$
$Z^*$ 含 806 的起步余项，$R_s$ 按 805 用固定 $W,q_s$。两种图都在 $u_r$ 处或紧邻它，故从 $w$ 以秩 $w-v$ 用 806。两条蓝段的接触按 $q_{l-1},q_r$ 的普通真交整段控制，因为相应高度从该记录直通到所用图。为了控制纯标记，在 805 用
$$
              B=V_{X_{l-1}}(s,v),\qquad C'=V_{X_r}(s,w).
$$
$l=1$ 时第一式用 $X_1$。$v$ 在 $B$ 中或紧邻有见证，即使 $v=f$，邻排也覆盖 $[s,v]$。$s$ 在 $C'$ 中有见证。三图经过 $W$，故得 (3)。

若同档用的 $[l,r]$ 在各原索引上有界重，且 $w-v$ 不超过节点权，则 (3) 可直接代入第 3 节。确实每个非空 $(v,w)$ 由相应的连续增量组成，开区间的深度有界。按 805 式 (2)，同链同侧同档的 $R_s$ 之和至多 $O(C_{q_s})$。起步、前一位置和停止列均同档有界重。两侧分开计即可。

<a id="english"></a>

## English proof

Use an upward column piece of 811, reversing the other orientation. Comparisons may extend below $f$, but take volume only above $f$. At the root $X_1$ of an untreated subtree choose a column $C$ with maximum lower end $s$. Follow the child containing $C$ until $C$ itself is the stop. Write $X_i,u_i$ for these strings and stops, $1\le i\le k$, $u_k=C$. All other nonempty children start new chains, including both children of $C$. With $d_0$ the entry height from the parent stop or $f$, put
$$
 d_i=t_{u_i},\quad \Delta_i=d_i-d_{i-1}\ge0,\quad
 F_i=V_{X_i}(d_{i-1},d_i),\quad H_{\mathcal C}=k+d_k-d_0.
$$
Omit empty heights. The two actual ends of $C$ are $s,d_k$. By 807 and 811, $\mathbb E\sum_{\mathcal C} H_{\mathcal C}=O(N)$. A stop can occur on either side at each step.

### Reading from opposite ends of one column

Write $x(V)$ for the edge charge of the closed layer up to the true roof. Each original long column $D$ admits $Z_D\ge0$ with $\mathbb E\sum_D e^{c Z_D}=O(N)$ as follows. If a wall of $D$ is a side or internal seam of the rectangle, one height is an actual end of $D$ and the other is within $b$ changes of the opposite actual end, both on $D$, then
$$
                         x(V)\le Z_D+C_0\log(2+b).
$$
The column may be immediately outside. Thin only pure marks as in Section 2 of 806, retaining both ends of $D$ and the two extreme columns of the rectangle. By Section 4 of 781, $D$ is a union of at most nine consecutive smaller columns in one run. Try boundedly many final columns from each initial record to recover both true ends and then all ranks up to $b$ from the opposite end. For $b<2^{j+1}$ there are only $O(2^{j+1})$ pairs of corners per smaller record. Use Corollary 2 of 801 in each required direction. Simultaneous retention has a constant positive probability and fixed geometric records have bounded multiplicity. Preselect a maximizing use of $x-C_0\log(2+b)$ per actual $D$ and sum over bins as in 806. This proves the claim independently of the entire length of $D$.

### Summation rule

On ordered lists with positive integer weights of expected total $O(N)$, make the binary trees of 794 by isolating a weighted median in at most two splits and recursing on either side. For nodes of weight in $[2^j,2^{j+1})$ each item occurs boundedly often, since after at most two steps it is isolated or the containing weight halves. The expected node count in this bin is $O(2^{-j}N)$.

Allow costs bounded by $O(1+j)$ plus boundedly many kinds of record prices with summable exponential moments used boundedly often per bin. Also allow nonnegative costs $R_I$ whose sum per group per bin is bounded by a constant times a group price with summable exponential moments. Indeed
$$
                  \sum_I(e^{c R_I}-1)\le e^{c\sum_I R_I}-1
$$
within each group and bin. Combine by convexity to get an expected exponential sum $O(N)$ in each bin before the $O(1+j)$ term. Reduce the exponent and use Cauchy–Schwarz with the node count to gain $2^{-j/2}$. Take the exponent sufficiently small to absorb the linear term and sum. Adaptive lists and weights are allowed.

### Outgoing graphs

Write $q_i$ for the upper record of $u_i$, $q_0$ for the entry witness and $q_s$ for the lower end of $C$. Fix a side $W$ of $C$. For $[l,r]\subseteq[1,k]$ put $v=d_{l-1}<w=d_r$. Use either of two graphs $A$ over $[v,w]$. The first has width $X_r$. For the second take the nonempty string strictly between $u_r$ and $C$, with $W$ facing $u_r$. Then
$$
 x(A)+\omega(A)\le C_1\big(1+ Z^*_{q_r}+C_{q_r}+C_{q_{l-1}}
                      +\log(2+w-v)+R_s(v,w)\big).
$$
Read by rank $w-v$ at $u_r$ using 806 with its excess $Z^*$. Both blue segments are on the ordinary intersections of $q_{l-1},q_r$ by straight continuation from their records. For the pure marks use 805 with $B=V_{X_{l-1}}(s,v)$ and $C'=V_{X_r}(s,w)$, using $X_1$ for the first graph when $l=1$. The witness of $v$ is in or adjacent to $B$, including $v=f$ when the neighboring run also covers $[s,v]$. The witness of $s$ is in $C'$. All three graphs pass through $W$.

For intervals $[l,r]$ of bounded multiplicity on original indices in each bin and $w-v$ at most the node weight, apply the summation rule above. The open height intervals have bounded depth since they consist of consecutive increments. By (2) of 805, the sum of $R_s$ per chain, side and bin is $O(C_{q_s})$. The start, predecessor and stopping records have bounded use per bin. $\square$
