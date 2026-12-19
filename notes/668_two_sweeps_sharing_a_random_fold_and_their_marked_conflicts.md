# 668　从一条随机折线向上下两端分别推进

2026-12-19 · [English proof](#english) · [旧图](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#sides) · [极大行](630_exponential_conflict_moments_on_both_end_states_of_the_roof_sweep.md#rows) · [行密度](666_random_boundaries_and_a_common_fold_in_monotone_strips.md#density) · [就近计费](667_one_sided_extension_to_the_two_row_ends_of_a_monotone_strip.md#near)

<a id="main"></a>

## 1　同一组的两份相反次序

用 666 的极大块、随机组 $[l,r]$ 和公共折线 $f$。仍在 667 的假设下，端的移动和带首末高度至多 $k$。拆一条红缝指沿整条公共红边拆开，合并沿整条公共蓝边。允许从任意单行段的真实高度开始。只在同组内操作。

**上半。** 从 $i=l$ 到 $r$。在第 $i$ 步，所管的宽度是第 $i$ 到第 $r$ 块的全宽。起初为空。以后从前一步得到行区间 $[f,b_{i-1})$ 的一张四角图。

* 若 $i=l$，从第 $f$ 行起；否则从第 $b_{i-1}$ 行起。每次添一条完整宽度的真行，合到 $[f,t)$，直至 $t=b_i$。第一行直接用真上沿。称为添行项，含这一步的新旧图及所取闭层。行号都是整数，添的是 $t-1$ 行。
* 给每块一项，把 $[f,b_i)$ 的四角图在第 $i$ 块右侧拆开。$i=r$ 时只记已有图。左份留在该块，余份交下步。称为分列项。即使没有添行也记此项。

**下半。** 将次序左右、上下同时反向，从 $r$ 向 $l$ 处理 $[a_i,f)$，再把上下两份在每一块内合并为全块四角图。每块这最后一次合并的闭层及新旧图并入它的**上半分列项**，只在计费时合记。实际操作在两半都完成后进行。

**引理 1。** 以上给出 629 的合法次序，从真上沿降到各块 $K_i$ 的 $V_{K_i}$。每项是有界多张常复杂度图和常复杂度闭体的并。每组项数至多 $C H$，$H$ 为本组最小高度，所有组的合计至多 $C P$。

**证明。** 组中每列含 $f$ 的两邻行。从 $i$ 向右各上端都不低于 $b_i$，故所管矩形完整。交来的图与新行首尾在真高度相接。对每一列，这次新行和先前各步交来的旧行恰分割它的上半。下半同理。由 629 逐步降低，最后按块得到两份首尾相接的图。

每组上半添行总数为 $b_r-f$，下半为 $f-a_l$。另有每块两项。666 式 (1) 给出每组界。全带按实际边界计，各组高度之和的**确定性**界需用抽样分批的下限。用 666 引理 1 的具体选法。每个内部选中边界或自身 $v_i\ge\eta$，或所在满批的总值至少 $\eta$。后一批各处的相邻高度与所选处高度可比，因为总值小于 $2\eta$，同 666 的最大最小比较。前一情形由相邻高度之差至多 $L_i$ 得任一相邻高度为 $O(L_i)$。于是给每组取其左边界，所邻高度可由该批 $\sum L_i$ 的常数倍支付，首组用 $h_1$。各批不重复，故 $\sum H=O(P)$。$\square$

<a id="ghost"></a>

## 2　同一分界可以连用许多次

每项记为 $X$，包括上述合记内容。$G(X)$ 只计实际三角形遇到其闭集的纯标记。

**定理 2。** 对固定 $k$ 存在 $c_k>0$，使
$$
                        \mathbb E\sum_X e^{c_k|G(X)|}=O_k(N).   \tag{1}
$$
期望也包括分组和公共线的选择。本篇尚未处理原边未标记的三角形。

**证明。** 629 说明一个操作碰到的纯标记都碰到至少一张旧图。第一行直接取图。每项只须合计常数张旧图，包括最后合并的两份。用 667 逐端指定支付方法。以下先固定全部几何与标记，对辅助选择取期望。

1. 每组每一项把所用的分界端记给 $B_f$ 或 $B_{f-1}$。一组最多 $CH$ 次；给定边界后，指定分界发生概率为 $O(1/H)$。故 $B_y$ 为此用途的期望使用次数至多 $C(1+D_y)$，由 666 末段。这里无须在组内重新独立选分界。
2. 添入的真行可以用 630 的极大行权。一组每行只添一次。上半添行前旧图的另一端若为 $t-1$，就用 $B_{t-2}$。旧图非空才有这一项。每组同一行至多如此用一次。下半反向。故这些费用各至多期望使用 $C(1+D_y)$ 次。
3. 上半分列项的另一端 $b_i$ 直接在第 $i$ 块，使用其一条极端列的 $C(D)$。下半同理。最后合并也只用这些列及所取分界。每个极端列在这里至多计常数次。这样即使上端长久不动而下端不断变化，也没有反复给同一行记上端费用。

对第 1、2 项任一类行价 $A_y$，取足够小的 $c>0$。用
$$
            (1+D_y)e^{c A_y}
               \le (1+D_y)^2+e^{2c A_y}
$$
和 666 式 (2)。极大行数、块数均为 $O(P)$，$\mathbb E P=O(N)$，630、667 界住右式第二项之和。第 3 项直接用 667 第 4 节。对每项所用有界多个数取凸性，再用引理 1，得 (1)。$\square$

<a id="english"></a>

## English proof

### 1. Oppositely ordered sweeps

Use the groups $[l,r]$ and common fold $f$ of 666 under the bounds of 667. Operate independently in each group.

For the upper part work from $i=l$ to $r$ over the entire width of blocks $i$ through $r$. Start empty, and thereafter receive a four-corner graph over $[f,b_{i-1})$.

* Append whole true rows one at a time to reach $[f,t)$ until $t=b_i$. The new row is $t-1$ and the first row just uses its true graph. One entry includes the new row, old and new graphs and the removed closed layer.
* Make a split entry at every $i$. Split the graph over $[f,b_i)$ at the right edge of block $i$, leave the first part there and pass the remainder on. At $i=r$ keep just the existing graph. This entry exists even without an appended row.

Reverse both orders for the lower part from $r$ to $l$ over $[a_i,f)$. After both sweeps merge the two graphs of each block. Count this last operation with that block's upper split entry, including all graphs and the closed layer.

**Lemma 1.** This is a legal schedule from the true roof to the graph of each whole block. Every entry has bounded complexity. There are $O(H)$ entries per group for its minimum height $H$, and $O(P)$ overall.

Indeed all columns of a group include both rows next to the fold. Upper ends to the right of $i$ are at least $b_i$, so all rectangles are full. Old and new intervals agree at their common true end and account for the upper part of each column exactly. The lower sweep is symmetric. Apply 629 at every operation. Row additions total $b_r-f$ above and $f-a_l$ below, with two split entries per block. This is $O(H)$ by 666.

For the deterministic total bound use the actual batches of 666. An internal selected boundary either has $v_i\ge\eta$ or belongs to a full batch of total value at least $\eta$. In the latter case all adjacent heights within that batch are comparable since the total is below $2\eta$, using the maximum and minimum comparison of 666. In the former, either adjacent height is $O(L_i)$ by the bound on their difference. Charge each group to its left boundary, paying its adjacent height by a constant times the sum of $L_i$ in the batch or at the single gap. Pay the first group by $h_1$. No batch is repeated, so $\sum H=O(P)$. $\square$

### 2. Many uses of the common fold

**Theorem 2.** With $G(X)$ the ghosts actually meeting the closed set of an entry, $\mathbb E\sum_X e^{c_k |G(X)|}=O_k(N)$ for some $c_k>0$, including both random choices.

By 629 each ghost at an operation meets an old graph. Include the initial row itself. There are boundedly many graphs per entry, including the final merge. Assign both endpoint costs by 667. Conditional on the geometry and labels, count uses as follows.

1. Charge common ends to $B_f$ or $B_{f-1}$. Each group uses the choice $O(H)$ times and a fixed fold has conditional probability $O(1/H)$ given the boundaries. Thus $B_y$ has $O(1+D_y)$ expected uses by the last part of 666.
2. Each appended row can use its maximal row price of 630, once per group. The previous nonempty upper graph at an addition ends at $t-1$ and uses $B_{t-2}$. This uses each such row at most once per group, and the lower sweep is symmetric. Again the expected multiplicity is $O(1+D_y)$.
3. At an upper split use $C(D)$ from an extreme column of block $i$ for $b_i$. Do the same below and at the final merge. Each column serves boundedly many times even when one end stays fixed while the other changes.

For each price $A_y$ in the first two parts use $(1+D_y)e^{cA_y}\le(1+D_y)^2+e^{2cA_y}$. Apply the sum of squares in 666, the moment estimates of 630 and 667 and $\mathbb E P=O(N)$. For the third part use Section 4 of 667. Convexity for a bounded number of prices and Lemma 1 prove the claim. $\square$

The next step is to include triangles with unmarked original edges.
