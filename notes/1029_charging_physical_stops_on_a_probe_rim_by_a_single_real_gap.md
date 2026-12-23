# 1029　实际交段走到原片边界时，按边上的真实间隔付费

2026-12-23 UTC · [闭层](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#main) · [分档原边矩](935_uniform_edge_moments_in_each_scale_of_random_red_insertion.md#main) · [贯穿与终点](940_counting_only_segments_crossing_a_whole_merge_from_side_to_side.md#route) · [回到出发点](942_returning_to_the_same_crossing_before_changing_the_old_endpoint.md#climb) · [旧判据](943_a_logarithmic_moment_on_actual_segments_and_blue_contacts.md#main) · [English proof](#english)

<a id="main"></a>

## 1　把两个停止原因分开

用 782、935–943 的三维一般位置抽样、红接触独立连续优先数及原长列。$p=r/n$，$N=r^2+mp^3$，非真标签权为 $\mu_i=p+{\bf1}_{i\in G}$。用 940 选定的互不嵌套子树，每只子树中的每对贯穿片只选一份最终归宿。第 942 篇第 5 类有两种可能。

* 交段实际走到一张非真片的原边。本文只计这一项。
* 两张非真片走到第三张真面。留给下一篇。

对第 942 篇中最后一次上行访问的节点 $A$，用它的实际区间 $K[A]$ 和延长矩形 $J_A$，登记
$$
      w=D+h_A,\qquad a=\lfloor\log_2 w\rfloor,\qquad
      b_a=1+\log(2+a).
$$
$D$ 是本批实际宽度，$h_A$ 是两个端距的最大值。根的 $h_A=0$。记
$$
       E_0=N+\mathbb E\sum_o b_{\lfloor\log_2 w_o\rfloor}^3
$$
为 940 的原步费，$o$ 为有体积的红拆和蓝并。设 $T_\partial$ 为上述第一种停止的权积总和。

**定理 1。** 无需对实际交段穿过多少红缝作任何假设，有
$$
                     \mathbb E T_\partial=O(E_0).                \tag{1}
$$

<a id="where"></a>

## 2　原边只能出现在登记的闭层中

原边停止点记作 $y\in e_i\cap T_j$，$e_i$ 是非真标签 $i$ 的一条实际原边。由 942 §3–4，行走保持在 $V_{J_A}$ 和真实上沿 $U$ 之间。若要借用外侧额外一格，必须先排除两标签的原边进入该格所用的开排区域，否则已经给了第 4 类。故在那只额外开格中不会发生原边停止。在共墙上停止也属于原矩形的闭层。特别地，
$$
           y\in Y_{J_A}=[V_{J_A},U],\qquad i\notin L .
$$
后者由 629 式 (2) 及闭避边性得到。可取原边停止在开单元内。确实 $i$ 未进入任何布局表，$e_i$ 横穿非真 $T_j$ 的实际位置避开由其余标签所决定的投影边、换面位置和其他两面交线。这里允许 $j$ 为纯标记。若原边恰在行走途中而非终点相遇，仍取首先使实际相交段终止的那一处。

**引理 2。** 给定几何表和 $y$，每一档 $a$ 内，按红次序取期望，该点的登记次数至多为绝对常数。

**证明。** 由 629 式 (2)，$y$ 所在的开格、长列和行单位由其位置决定。对上下端分别计。$J_A$ 是原曲面上的完整矩形，所以 $e,f$ 两墙均可在该行上读出。$e$ 是新插入红缝，$f$ 是另一侧的旧红缝。虽不必有 $y$ 在 $e,f$ 之间，两墙至所给单位的距离仍各至多 $2W$，$W=2^a$。连同方向至多 $O(W^2)$ 对位置。

若 $A$ 为根，935 式 (3) 给必要先后概率 $1/(D(D+1))$。若非根，由 839 递归和 935 式 (4)，$h_A$ 是父分界原端距。$J_A$ 的严格内部红缝中，除 $e$ 外全部晚于 $e$，且 $f$ 早于 $e$。沿本行的这些位置是互异接触，并与延长矩形第一行上的接触相同。左外墙不用。虽然 $h_A$ 可以事后指定，固定 $e,f$ 便确定 $D$，只要求在同一行向左再查 $\max(0,W-D-1)$ 处即可。所查内部位置连同 $e,f$ 至少有 $W$ 处，必要先后概率为 $O(W^{-2})$。$W\le2$ 直接用 1。

同一实际次序和给定的 $e,f$、方向，沿本行回到 $e$ 的单位唯一，决定一批。$A$ 包含于选定子树，且该子树的行区间必须含所读单位。不同子树开区间互不相交。故只有常数种可能，每只子树对该对只付一次。乘以位置数即证。$\square$

<a id="gap"></a>

## 3　沿一条原边只需至多两个间隔

在每条 $e_i$ 上按位置列出其他标签的实际横穿。每标签至多一次。真标签 $R$ 将线性表分为间隔 $g$，写 $Z_g$ 为该间隔内全部非真标签的权和。对某个绝对常数 $c>0$ 有
$$
   \mathbb E\sum_{i\notin L}p\sum_{e_i}\sum_g e^{cZ_g}=O(r^2).       \tag{2}
$$
确实每项成为真标签的概率至少 $p$，成为纯标记的概率至多 $p/2$，标记位置上权不超过 2。取 $c$ 小到使
$\mathbb E[{\bf1}_{j\notin R}\exp(c\mu_j)]\le1-p/2$。
从任何固定位置向后读到第一个真项以前，空表矩为 1，若余表的矩为 $H$，新矩至多 $2p+(1-p/2)H$。因此始终至多 4。从首项及每个真项之后分别起读，起读条件与后续表独立。每边的期望起读数为 $O(1+np)$。乘 $p$ 对全部原边求和得 (2)。

对固定 $J_A$，一条 $e_i$ 与 $Y_{J_A}$ 的交为至多两个区间。投影在凸四边形内的条件及高度不高于凹屋面 $U$ 的条件都给区间，在其中去掉严格低于凹图 $V_{J_A}$ 的区间即可。行走停止点不在任何真面上。含这些点的两段开部不会反复遇到真面。具体地，沿边在上下图之间严格时，所在开格无真面；跨一条红边时，所用高度仍在两侧真实间隙中。沿边碰上沿是原边与真实支撑横穿，只能发生于第一个区间的边界，即尚未扣除下方区间以前的端点。其余下图位置在开间隙内，或两图相等。因此这些停止点只用至多两个真实间隔。

<a id="sum"></a>

## 4　先逐节点，再逐实际点

对 $Z_g\le C b_a$ 的停止点，固定 $A$，逐条 $e_i$ 支付至多 $2C p b_a$，三边合计至多 $6C b_a x'_A$，其中 $x'_A$ 为 936 的延长闭层原边权。此处 $i$ 的权正好是 $p$。由 935 式 (1) 和 937 §2 的登记档，
$$
   \mathbb E\sum_A b_a x'_A
      \le C'\mathbb E\sum_A b_a^2+
               C''N\sum_{a\ge0}(2+a)^{-2}=O(E_0).
$$
第一项逐节点用自己的归并步付，叶可用其父步，登记档不超过该步的档。第二项来自截去 $x'_A>C'b_a$ 后的指数尾。

对 $Z_g>C b_a$ 的间隔，改在优先数揭晓以前固定其中每个原边横穿。由引理 2，该档总期望至多
$$
    C_1\mathbb E\sum_{i\notin L}p\sum_{e_i}\sum_g
                     Z_g{\bf1}_{Z_g>C b_a}
                   \le C_2 r^2/(2+a)^2
$$
只要 $C$ 足够大。最后一步用 (2)。全档相加给 (1)。本证明没有要求实际交段的投影始终留在同一行；只在所到达的点沿原行追认两座墙。$\square$

<a id="english"></a>

## English proof

Consider the physical rim stops in class 5 of Note 942. Use the last visited node $A$ and the scale of its extended rectangle, $w=D+h_A$. A terminal point $y\in e_i\cap T_j$ lies in $Y_{J_A}$. Before continuing in an extra outside cell the proof of Note 942 has already charged any rim entering that open task region to class 4. Note 629 excludes all marked rims from the original closed layer. Thus the rim owner is unmarked and its weight is $p$.

Fix $y$ before the priorities. Its row unit in the original layout determines at most $O(W^2)$ choices of the new and old walls $e,f$ at scale $W\le w<2W$. In a root the order probability is at most $1/(D(D+1))$. Otherwise $h_A$ is the parent split distance. The old wall precedes the new one and all internal walls except the new one follow it. Even when the extension is selected adaptively, $D$ is fixed and the first $\max(0,W-D-1)$ additional internal walls to the left are required, giving probability $O(W^{-2})$. Transport the terminal row back to $e$ in the complete rectangle. This identifies one batch and at most one selected subtree per orientation. Hence each point has bounded expected multiplicity per scale.

On each input rim, real crossings delimit gaps of nonreal weight $Z_g$. The exponential moment of one suffix stopped before its first real label is at most 4 by the recursion $H\mapsto 2p+(1-p/2)H$. The mean number of starts per edge is $O(1+np)$. This gives (2). The rim meets a given extended layer in at most two intervals by concavity of both graphs. Within them a true crossing can occur only at an outer endpoint since the gap has no real interior face. Thus at most two real gaps supply the stops per rim.

For small gaps charge $O(b_a x'_A)$ to the node. The scale-wise exponential moment of Note 935 and the registration rule of Note 937 give $O(E_0)$ in total. For gaps heavier than $C b_a$, use the per-point multiplicity bound and (2) to pay $O(r^2/(2+a)^2)$ in this scale. Summing proves (1).
