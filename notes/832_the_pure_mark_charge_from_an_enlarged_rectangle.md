# 832　把比较矩形延到旧记录再收回，端价和穿出分摊仍成立

2026-12-19 · [English proof](#english) · [拆分追溯](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#sides) · [端价](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#graph) · [一端定原边](800_reading_a_distant_red_wall_by_walking_one_true_fold.md#main) · [同墙分摊](805_one_fixed_lower_witness_pays_the_positive_exits_of_a_whole_chain.md#main) · [延长](830_extending_every_rectangular_band_after_symmetric_horizontal_trimming.md#outside) · [读另一头](831_reading_both_ends_of_a_long_trimmed_column_without_a_vertical_search.md#transfer)

<a id="main"></a>

## 1　给新增部分另列一份短表

用 830 的长子列。给新端点记录 $q$ 固定其来源 $o(q)$。若同一位置需要另一岸的记录，可把有界多种入射合在一起计价。给定完整矩形 $K$ 和串内或紧邻的两份子列端点记录 $q_a,q_b$，用 710 的 $V_K,Y_K,x_K$。

**定理 1。** 有与矩形选择无关的 $C'_q$，使
$$
       \boxed{\omega(V_K)\le x_K+C'_{q_a}+C'_{q_b},\qquad
                    \mathbb E\sum_q e^{c C'_q}=O_{s,k}(N).}       \tag{1}
$$
单独在长子列上用此式。见证本身允许来自紧邻单格。

**证明。** 回到旧曲面，按 830 向两侧延长。在每侧只延长到所需的最远来源成为串内或紧邻的旧见证就停，所得矩形记 $J$。至多有两只新增矩形 $B$，每只宽至多 $s$，与 $K$ 等高。对非空 $B$，迫使该侧延长的最远来源给出了 $B$ 一道蓝端上的记录，在 $B$ 内或外紧邻。因此由 800，
$$
                       x_B\le Z_{o(q)}+C\log(2+s).               \tag{2}
$$
这里只从所用端线出发，另一端不需记录。若同侧有两个来源，靠近者随延长转到串内，830 保证包含相应第一行的旧列在该位置确有刚才所用端线。

把 $J$ 的图红拆给这些矩形及 $K$。原图不低于拆出的图，故
$$
                        Y_J\subseteq Y_K\cup\bigcup_B Y_B.
$$
先付右边并集里的实际原边，权至多 $x_K+\sum_B x_B$。对其余三角形，由 629 式 (3)，碰到 $V_K$ 就碰到 $V_J$。虽未标记的三角形也在此适用，因为拆分用到的全部闭夹层都在上述并集中。从 $V_J$ 按 710 第 3 节读回两份旧端价。原边已一次付完。因此在 $C'_q$ 中放来源的旧端价、(2) 及常数即可。每份旧来源的重数由 830 第 1 节控制。$\square$

没有把整列的原边费复制给每个子列。$B$ 中途经过的列也没有按其总高度付费。

<a id="share"></a>

## 2　三张辅助图各自向外延长

在 805 取 $a<v<w$ 代替原来的 $s<v<w$，仍要求三个矩形 $A,B,C$ 经同一道墙 $W$，高度分别为 $[v,w],[a,v],[a,w]$。在 $A$ 的 $w$、$B$ 的 $v$、$C$ 的 $a$ 处有子列端点见证。沿 $W$ 及三图的实际真折线沿用该篇的相容条件。定义
$$
   R'_a(v,w)=\#\{i\in\mathcal L_{o(q_a)}:
                g_i(v)<U(v),\ g_i(w)>U(w)\text{ 在 }W\text{ 上}\}.
$$
若合并了有界多种入射，取对应名单的并。

**引理 2。** 有
$$
       |G(A)|\le C'_{q_v}+C'_{q_w}+R'_a(v,w),\qquad
     \sum_{(v,w)}R'_a(v,w)\le d C'_{q_a}                         \tag{3}
$$
其中第二式固定 $W,a,q_a$，开区间覆盖重数至多 $d$。

**证明。** 各图按 830 分别延长到能使用其指定旧见证的位置。仍经过同一 $W$，公共蓝线仍在同一普通真交段上，$[a,w]$ 仍在 $W$ 的同一旧列闭侧内。把三份延长图直接代入 805。由 629，纯标记若碰到 $A$，也碰到延长图。所得的两个符号仍在同一 $W$ 上比较，名单只由固定来源决定。由 $g_i-U$ 凸，负号区间的右端至多一个，得第二式。$\square$

因此 802、804 的临时改端可用 (1)，809 与 815 的整链分摊可用 (3) 和 831。对链长不作任何截断。

<a id="english"></a>

## English proof

### 1. Charge only the extra rectangles

For each subcolumn endpoint record $q$ fix its source $o(q)$ as in 830, combining the bounded number of possible incidences if necessary. Let $K$ be a complete rectangle of long subcolumns with endpoint witnesses $q_a,q_b$ in or immediately adjacent to the string, including adjacent singleton witnesses. Use $V_K,Y_K,x_K$ of 710.

**Theorem 1.** There are prices independent of $K$ such that
$$
             \omega(V_K)\le x_K+C'_{q_a}+C'_{q_b},\qquad
                    \mathbb E\sum_q e^{c C'_q}=O_{s,k}(N).        \tag{1}
$$

Return to the old surface and extend each side only until the farthest required source there is inside or immediately adjacent, producing $J$. There are at most two added rectangles $B$ of width at most $s$ and the same height as $K$. For each nonempty one, the source forcing that extension gives a record on one of its blue ends in or immediately adjacent to $B$. Thus 800 gives
$$
                       x_B\le Z_{o(q)}+C\log(2+s).               \tag{2}
$$
The other end needs no record. If two sources lie on the same side, the nearer one becomes internal, and 830 ensures the specified terminal is present on the old column containing the required first row.

Split the graph of $J$ along the red sides of $K$. The graph only decreases, so $Y_J\subseteq Y_K\cup\bigcup_B Y_B$. First pay the actual edges in this union at cost at most $x_K+\sum_B x_B$. For all remaining triangles a contact with $V_K$ implies a contact with $V_J$ by (3) of 629. This applies also to unmarked triangles, since the union contains the closed regions swept out by the split. Section 3 of 710 now gives the two old endpoint prices, with edges already paid. Use the old source price, (2) and a constant in $C'_q$. The source multiplicity bound in 830 proves (1). $\square$

This avoids copying the edge cost of a whole old column to all its subcolumns.

### 2. Fixed-wall sharing

In Note 805 write $a<v<w$ for the three levels. The rectangles $A,B,C$ on $[v,w],[a,v],[a,w]$ pass through the common wall $W$ and satisfy the same compatibility requirements. Use subcolumn witnesses at $w$ in $A$, at $v$ in $B$, and at $a$ in $C$. Set
$$
   R'_a(v,w)=\#\{i\in\mathcal L_{o(q_a)}:
                g_i(v)<U(v),\ g_i(w)>U(w)\text{ on }W\},
$$
using the union for a bounded number of incidences. Then
$$
       |G(A)|\le C'_{q_v}+C'_{q_w}+R'_a(v,w),\qquad
       \sum_{(v,w)}R'_a(v,w)\le d C'_{q_a}.                      \tag{3}
$$
The second assertion fixes $W,a,q_a$ and assumes overlap at most $d$ for the open intervals.

Extend each graph separately to its designated old witness. All still pass through $W$, common blue lines remain on the same ordinary true intersection intervals, and $[a,w]$ is on the same old closed column side. Apply 805 directly to these extended graphs. A pure mark on $A$ meets its extension by 629. The signs are still tested on $W$ and the list depends only on the fixed source. Convexity of $g_i-U$ bounds the number of right endpoints of its strict negative interval by one. This proves both assertions. $\square$

Use (1) for temporary changes in 802 and 804, and (3) with 831 for the chain sums of 809 and 815.
