# 795　先归并新行，再把旧前缀向上延长

2026-12-19 · [English proof](#english) · [裁开的两树](711_clipping_two_independent_sweeps_at_a_shared_fold.md#order) · [红拆费用](713_crossing_and_short_edge_counts_for_clipped_batches.md#small) · [整根](717_the_entire_common_band_of_every_group_at_target_cost.md#main) · [新行](718_one_random_pivot_pays_for_the_whole_run_of_exposed_new_rows.md#main) · [外链](792_a_partition_of_the_outer_chain_by_actual_exits_through_the_roof.md#main) · [交出图](793_return_to_the_preceding_chord_on_the_same_outer_wall.md#main) · [接入图](794_one_anchored_corner_and_a_short_rank_search_for_every_incoming_graph.md#main)

<a id="main"></a>

## 1　保持不变的体和新次序的接口

依 792 先取完整根和每个原非根节点的新行层，分别用 717、718。它们在开投影上按行和列分开。沿右外链，令
$$
               F_i=V_{X_i}(d_{i-1},d_i)
$$
为先取出的新行层留下的图。零高度时略去。对任何连续后缀 $X_i$ 的剩余部分，都按 711 只在 $f$ 以上取体。上下两树只共用根图。根按中位块作红拆，止块改端，外链初始收到 $V_{X_1}(s_0,d_0)$。先改到 $V_{X_1}(s_1,d_0)$。

按顺序处理各段 $[l,r]$。进入时旧前缀为
$$
                    T_l=V_{X_l}(s_l,d_{l-1}).
$$
完成时本段 $P_l,\ldots,P_r$ 交给各自的离链子树和止块。若 $X_{r+1}$ 非空，留给下一段 $T_{r+1}=V_{X_{r+1}}(s_{r+1},d_r)$。重段只有一项 $i$，直接用 719 的接批、红拆和改端，得到所述接口。以下处理轻段。

<a id="recursion"></a>

## 2　轻段内的归纳步骤

在 $u_r$ 右边把 $T_l$ 红拆为 $D_{[l,r]}$ 和 $X_{r+1}$，若没有右边就不拆。右边旧前缀先存下。左边把下端从 $s_l$ 改到 $e_{[l,r]}\le s_l$，得到接入图 $B_{[l,r]}$。

对轻段二叉树内的任一 $I=[a,b]$，归纳输入为 $B_I$ 及全部 $F_i$，$a\le i\le b$。归纳输出为各个 $P_i$ 的处置以及交出图 $A_I$。此处 $F_i$ 用**整个** $X_i$，$A_I$ 用**整个** $X_{b+1}$，即使它越过了本段的右端。对任何 $j>b$，$P_j$ 上参与本次递归的新行恰是 $[d_{a-1},d_b)$。

* 单项 $i$。把 $F_i$ 红拆为 $P_i$ 和 $X_{i+1}$，后者即 $A_{\{i\}}$。前者与 $B_{\{i\}}$ 蓝并成
  $$
                 L_i=V_{P_i}(e_{\{i\}},d_i).
  $$
  把 $L_i$ 红拆给 $O_i$ 和 $u_i$。止块改到整块图。$O_i$ 从 $V_{O_i}(e_{\{i\}},d_i)$ 开始，照 719 接上自己的新行时把下端改到 $s_{O_i}\le e_{\{i\}}$。这个子树不再碰组外墙。
* 两个孩子 $J=[a,m]$、$K=[m+1,b]$。把 $B_I$ 红拆给 $D_J,D_K$，两边暂用下端 $e_I$。左边改到 $e_J$ 得 $B_J$，递归处理 $J$。其交出图 $A_J$ 在 $X_{m+1}=D_K X_{b+1}$ 上。将其红拆，存下 $X_{b+1}$ 上的部分。$D_K$ 上的部分与此前留下的右边旧图沿 $d_{a-1}$ 蓝并，同时把下端改到 $e_K\le e_I$，得到 $B_K$，上端为 $d_m$。递归处理 $K$。最后在 $X_{b+1}$ 上把存下的部分和 $A_K$ 沿 $d_m$ 蓝并成 $A_I$。

回到轻段顶层，把 $A_{[l,r]}$ 接在此前存下的 $X_{r+1}$ 前缀上，同时将下端从 $s_l$ 改到 $s_{r+1}$，即得 $T_{r+1}$。所有步骤遇空宽时省去那一侧，遇空高时无新行图，只做仍需的改端或原样交回。特别是并列的止块仍可能各自要作红拆。

<a id="cover"></a>

## 3　完整覆盖

检查每一个 $P_j$。在递归 $I=[a,b]$ 内，若 $a\le j\le b$，该处的前缀到 $d_{a-1}$，新行来自 $a,\ldots,j$，逐行恰补到 $d_j$。若 $j>b$，只处理上述交出图的范围。内节点在右孩子的宽度上把左孩子的交出图用作前缀增量，在更右的宽度上将两个交出图相接。两处开投影不交。$P_j$ 内尚未处理的更高行全在 $O_j$ 的原子树中。因此原树上每一批新行仍只取了一次。

红拆只降低四角图。蓝并并同时改端时，在比较用的下端缺口补上真高度，拼接处为真高度，拼成的凹图达到目标图的四角，故仍只下降。补上的部分在 $f$ 以下，不取体。按新图的两片分开并用 $f$ 裁剪，旧图在实际取体的范围内只有常数片。沿每条一般竖线从上到下恰取到各块的整块图。两树的终态相同，闭覆盖与最后还原整列用 711、635。这说明改序没有产生额外的未分割区域。

<a id="cost"></a>

## 4　哪些图需要单独定价

给每张下列图取整图接触权及相应 $Y$ 的原边费。

1. 原根、原树新行图、离链节点终图和整块图。
2. 每个轻段节点的 $B_I,A_I$ 及单项的 $L_i$。
3. 每段的 $T_l$ 和每个重段的 $V_{X_i}(s_i,d_i)$。

另列原树的 $x_X$ 及整块的 $x_D^*$。上面所有操作连同中间拆出的临时图，只需这些数各加一后的立方和乘绝对常数，外加已经用 717、718 取出的层及 635 最后归还原列的费用。

**证明。** 对任一次红拆，按 713 第 2 节，用母图及两边**随后要到达**的矩形的原边费。确实临时子图的行区间在各自目标行区间内，宽度已与目标一致。延长行区间只会降低图。用 629 式 (3) 的角点追溯，若追不到旧图，途中遇到的原边就在相应目标的 $Y$ 中。这个证明也计入临时子图本身的全部接触。对裁过的图，在未裁的整个比较上追溯。

具体地，拆 $B_I$ 用两孩子的 $y_J,y_K$。拆 $A_J$ 用 $y_K,a_I$。拆 $F_i$ 用 $L_i$ 的原边费和 $a_{\{i\}}$。拆 $T_l$ 用轻段根的 $y$ 和下一前缀的原边费。拆 $L_i$、原根、重段及原离链节点的终图用孩子的 $x_X$ 及止块的 $x_D^*$。无相应子图时无该项。

蓝并兼改端或单独改端时，旧图和新图在最上端取同一真高度。接触夹层的实际三角形若不碰新旧图，沿其平面向该端走，两图在那里相合，途中必遇原边，且在目标的 $Y$ 内。故只收新旧图与目标原边费。每张列出的图和每份相应的原边费按出现位置只为常数步服务，临时图也只交给一个后续操作。原树的某一 $x_X$ 若还在 793 的上界中被用到，那部分按 794 单独求和。最后用 635 第 4 节的常面数局部切割。$\square$

<a id="english"></a>

## English proof

### 1. Interfaces

Use 792. First take the whole root layer and the fresh layers of every original nonroot node by 717 and 718. Their open projections are disjoint by rows and columns. On the right outer chain put
$$
                  F_i=V_{X_i}(d_{i-1},d_i)
$$
for the graph left by the fresh layer. Omit it at zero height. In processing the remaining prefix on any suffix $X_i$ take volume only above $f$ as in 711. The two trees share the root graph. Split it at the median stop and change the end on that stop. The outer chain receives $V_{X_1}(s_0,d_0)$. Change this to $V_{X_1}(s_1,d_0)$.

Process the parts $[l,r]$ in order. The old prefix at entry is
$$
                    T_l=V_{X_l}(s_l,d_{l-1}).
$$
Upon completion, send $P_l,\ldots,P_r$ to their off-chain subtrees and stops. If $X_{r+1}$ is nonempty, leave $T_{r+1}=V_{X_{r+1}}(s_{r+1},d_r)$ for the next part. At a heavy singleton $i$ the join, red split and end changes of 719 give this interface directly.

### 2. Recursion within a light part

Red-split $T_l$ just to the right of $u_r$ into $D_{[l,r]}$ and $X_{r+1}$, omitting the split if the latter is empty. Save the right prefix. On the left change the lower end from $s_l$ to $e_{[l,r]}\le s_l$, giving the incoming graph $B_{[l,r]}$.

At any node $I=[a,b]$ of the binary tree the inputs are $B_I$ and all $F_i$ for $a\le i\le b$. The outputs are the disposition of each $P_i$ and the outgoing graph $A_I$. The width of $F_i$ is **all** of $X_i$, and that of $A_I$ is **all** of $X_{b+1}$, even beyond this part. On any $P_j$ with $j>b$, the fresh rows in this call are exactly $[d_{a-1},d_b)$.

* Single item $i$. Red-split $F_i$ into $P_i$ and $X_{i+1}$. The latter gives $A_{\{i\}}$. Blue-join the former to $B_{\{i\}}$ to obtain
  $$
                 L_i=V_{P_i}(e_{\{i\}},d_i).
  $$
  Red-split $L_i$ into $O_i$ and $u_i$. Change the stop to its whole-block graph. Start $O_i$ at $V_{O_i}(e_{\{i\}},d_i)$ and use 719 to change the lower end to $s_{O_i}\le e_{\{i\}}$ when joining its own fresh rows. This subtree never meets a group wall.
* Children $J=[a,m]$ and $K=[m+1,b]$. Red-split $B_I$ into $D_J,D_K$ with lower end $e_I$ for both. Change the left end parameter to $e_J$, giving $B_J$, and process $J$. Its outgoing graph $A_J$ lies on $X_{m+1}=D_K X_{b+1}$. Red-split it and save the part on $X_{b+1}$. Blue-join the part on $D_K$ to the old right graph along $d_{a-1}$, changing the lower end simultaneously to $e_K\le e_I$. This gives $B_K$ with upper end $d_m$. Process $K$. Finally on $X_{b+1}$ join the saved part to $A_K$ along $d_m$, giving $A_I$.

At the top of the light part join $A_{[l,r]}$ to the saved prefix on $X_{r+1}$, changing the lower end from $s_l$ to $s_{r+1}$ to obtain $T_{r+1}$. Omit empty widths throughout. At zero height there is no fresh graph. Perform any remaining end change or pass the graph through. Tied stops can still require separate red splits.

### 3. Coverage

Fix $P_j$. Within the call $I=[a,b]$, if $a\le j\le b$ its prefix goes to $d_{a-1}$ and the fresh rows from $a,\ldots,j$ complete it exactly to $d_j$. If $j>b$, the call uses just the stated outgoing range. The internal node uses the left outgoing graph as a prefix increment over the width of its right child and joins the two outgoing graphs over the remaining width. These open projections are disjoint. All higher rows still needed inside $P_j$ belong to the original subtree $O_j$. Thus each original fresh batch is used once.

Red splits lower the four-corner graph weakly. For a blue join with a simultaneous end change, fill the lower gap with the true roof for comparison. The pieces meet at true heights, and the resulting concave graph reaches the four target corners. This again gives a weak decrease. The added comparison region is below $f$ and contributes no volume. Split along the two facets of the new graph and clip at $f$. In the region actually used, the old graph has a bounded number of pieces. Each generic vertical line is filled down to the whole-block graph. Both trees have the same final graphs. Use 711 and 635 for closed coverage and the final restoration of the original columns.

### 4. Graphs needing prices

For each of the following graphs charge its full contact weight and the original edge cost of its $Y$.

1. The original root, original fresh graphs, final graphs of off-chain nodes and whole-block graphs.
2. The graphs $B_I,A_I$ at each light node and $L_i$ at each light leaf.
3. The incoming $T_l$ of each part and $V_{X_i}(s_i,d_i)$ of each heavy singleton.

Also include the original $x_X$ and whole-block $x_D^*$. The operations above, including the temporary graphs created by splits, cost at most a constant times the sum of the cubes of one plus these quantities, in addition to the layers already taken by 717 and 718 and the final restoration of 635.

**Proof.** At a red split use Section 2 of 713 with the parent graph and the edge costs of the two **subsequent targets**. Each temporary child has the width of its target and a row interval contained in the target interval. Extending the row interval only lowers the graph. In the corner tracing proof of (3) of 629 a trace failing to reach the old graph encounters an original edge in the target $Y$. This includes all contacts with the temporary child graph itself. Use the full comparison before clipping.

Specifically, splitting $B_I$ uses $y_J,y_K$. Splitting $A_J$ uses $y_K,a_I$. Splitting $F_i$ uses the edge cost of $L_i$ and $a_{\{i\}}$. Splitting $T_l$ uses $y$ of the light root and the edge cost of the next prefix. Splitting $L_i$, the original root or the final graph of a heavy or off-chain node uses the child costs $x_X$ and the stop cost $x_D^*$. Omit absent children.

At a join with end change or a lone end change the old and new graphs agree at the true upper end. If an actual triangle in the intervening layer avoids both graphs, follow its plane toward that end. The graphs meet there, so an original edge must intervene inside the target $Y$. Thus the two graphs and the target edge cost suffice. Each listed graph and corresponding edge charge serves a bounded number of steps per occurrence. Each temporary graph passes to one subsequent operation. Uses of an original $x_X$ in the bound of 793 are summed separately in 794. Apply the constant-facet local cutting of Section 4 of 635. $\square$
