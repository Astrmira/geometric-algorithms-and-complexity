# 876　排列孔阵的最小路径费用，由横向区间的可达偏序控制

2026-12-19 · [English proof](#english) · [切法](869_walking_whole_groups_from_unaligned_ends_of_original_blue_contacts.md#main) · [费用](872_a_cutting_bound_after_trimming_a_fixed_number_of_groups.md#main) · [可变宽高](873_long_jumps_in_permutations_with_independent_strip_widths_and_heights.md#holes) · [同时超限的排列](873_long_jumps_in_permutations_with_independent_strip_widths_and_heights.md#remaining) · [平面双向界](875_ordered_obstacles_and_the_path_cost_of_opening_a_rectangle.md#main)

<a id="main"></a>

## 1　只从排列计算一个整数

用 873 的条宽、层高各自变化的孔阵。固定 $S\ge1$。横坐标暂以条位为单位，外框为 $[0,2q+1]$，第 $j$ 层孔在 $[2p_j+1,2p_j+2]$。按下述步骤算 $w_S(p)$。

1. 从下向上读 $p$，当 $|p_{j+1}-p_j|>S$ 时分段，得到若干连续块 $B$。
2. 令
$$
             I_B=[\,2\min_{j\in B}p_j+1-S,\quad
                       2\max_{j\in B}p_j+2+S\,]\cap[0,2q+1] .
$$
3. 严格较低的块向较高的块连边，条件是两闭区间相交。先求可达关系，再去掉 $I_B$ 碰左右外端的块。令 $w_S(p)$ 为剩余偏序的最大反链大小。

**定理 1。** 在 782 的两端，若各长列分支有上述配对资料，且 $w_S(p)\le w$ 一致成立，则有手册第 7 问的三维切割，规模
$$
                     O_S\big((1+w)(r^2+m(r/n)^3)\big).
$$
若每一孔层高度至少二，且按 869 的指定规则开蓝缝，则对所有直通路径统一计费时，即使随机选红反馈集，最坏路径的期望费用也至少为 $w_S(p)/2$。此下界只针对该分支的抽象图。

<a id="blocks"></a>

## 2　为什么区间恰好这样长

**证明。** 将缺少的孔视为闭矩形，将所有蓝开缝画成闭水平段。每一未对齐端都在某只孔的上边或下边高度，从该孔的一条竖侧旁出发。每一孔的上下两边向两侧都是这样的起点，因为紧邻的贯通条两行都有，孔条上有一行能继续。其他高度在行集不变的两行之间只有对齐端。于是，开缝恰是将各孔上下边分别向左右延长 $S$ 条，遇到外边或另一只孔先停。在这些高度上每过一条就是一只整组。

相继两孔的共同边界高度上有 $2|p_{j+1}-p_j|-1$ 条夹在中间。两面的延长合起来连通它们，当且仅当这个数至多 $2S$，也就是跳距至多 $S$。非相继孔的边和延长线不能直接相遇。故连通障碍恰为第 1 步的块。一个块的最左孔若向左被另一孔挡住，就会连到一只更左的同块孔，矛盾。最右孔同理。所以障碍的整个横向投影正是 $I_B$。实际条宽有变化时只需对横坐标作严格递增的分段线性变换。

不同块在每条共用竖线上严格上下有序，因为各用连续层，且若在层界相接就已经合成一块。把条间竖线作为 875 的墙。自由矩形恰为切后的段，共墙自由开区间正是红子接触的相对内部。这里暂留单行段。875 给出每条有向路径至多 $w_S(p)$ 的反馈集。去单行段以后限制这个集合即可。任一直通路径能朝右定向。由 873 引理 1 及 872 得所称三维界。

两端完整带及各孔层高度都至少二时，所有可能新端都在层界，没有单行段。故 875 的下界也保留。$\square$

<a id="cover"></a>

## 3　可以跳过任意多层

**推论 2。** 若有 $c$ 条按层号递增的子序列覆盖全部孔，每条内相继两孔的横向编号差至多 $S$，则 $w_S(p)\le c$。允许子序列相交，允许横向的增减一直交替。每条序列还可通过同块中的其他孔接力。

**证明。** 两孔横向编号差至多 $S$ 时，所在块的横向投影相交，因此按层号走得到一条链，合并相同块即可。任意内部反链在每条链上至多取一个块。$\square$

* 873 的 $B_S(p)\le b$ 给 $w_S(p)\le1+b$。而 866 中若原始横向升降只有 $c$ 段，则沿每段按高度排序，横向步长恰为一，故 $w_1(p)\le c$。
* 在 873 第 3 节的例子中，按偶层、奇层各取一条序列，各自横向次序为先偶后奇，偏移分别为零和 $2h$。把它们各分成两条，得到四条步长二的序列。所以 $w_2(p)\le4$，不依赖 $h$。旧的两个量都无界时，仍可得到三维目标阶。

这里允许通过贴边块建立可比性。先删贴边块再作传递闭包也给一个上界，但不能直接用于 875 的反链下界。

<a id="english"></a>

## English proof

In the array of 873 normalize strip widths to one by an increasing piecewise linear map. Break the bottom-to-top permutation $p$ into consecutive blocks at jumps greater than $S$. Associate to each block the interval $I_B$ in section 1. Direct every intersecting pair of closed intervals from the lower block to the higher one. Take reachability and only then restrict to blocks avoiding both vertical outer sides. Write $w_S(p)$ for this order's width.

View closed holes and closed blue cuts as obstacles. The unaligned ends are exactly the starts next to the upper and lower corners of a hole on both sides. Indeed an adjacent full strip has both rows and the hole strip continues on one of them. Other levels with identical rows have aligned ends. Each opening extends that horizontal hole edge through $S$ strips or to the first obstruction or outer side. Consecutive holes have $2|p_{j+1}-p_j|-1$ intervening strips at their common boundary height. Their extensions join precisely for a jump at most $S$. No other pair can touch directly. Thus the connected obstacles are exactly the blocks. The leftmost hole in a block cannot be stopped on its left by another hole before extending the prescribed distance, since that would connect a still farther left hole to the same block. Likewise on the right. The full projections are therefore exactly $I_B$.

These obstacles are vertically ordered on common lines since their levels are consecutive and any touching obstacles have been joined. At the strip walls the free graph in 875 is the red piece graph before singleton deletion. Its feedback set still costs at most $w_S(p)$ per path after deletion. Straight paths orient to the right. The degree bound in 873 and the cutting estimate in 872 yield size $O_S((1+w)(r^2+m(r/n)^3))$ if $w_S(p)\le w$ uniformly. If every hole level has height at least two, no singleton occurs. The lower bound $w_S(p)/2$ in the abstract graph then holds even with random feedback sets.

Any cover by $c$ subsequences increasing in level index, with horizontal jumps at most $S$ inside each subsequence, gives $w_S(p)\le c$. The horizontal directions can alternate. Each subsequence projects to a chain since successive intervals intersect or represent the same block. This includes the bounded-jump-count criterion, and $c$ original monotone runs in horizontal order yield $c$ such sequences with unit steps by sorting each run by height. The last example of 873 splits by level parity and then into the even and odd parts of each shifted order, giving four sequences with step two. Thus $w_2(p)\le4$ there even when both earlier tests are unbounded.
