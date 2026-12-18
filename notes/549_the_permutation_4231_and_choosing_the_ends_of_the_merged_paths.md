# 549　取合并路径的首尾，排除一个四阶排列

2026-12-18 · [English proof](#english) · [合并与分离](548_every_discarded_edge_leaves_a_sequence_of_separated_merges.md#lock) · [共同在场次序](522_reducing_algebraic_inner_zones_to_an_absolute_curvature_ratio.md#word)

<a id="main"></a>

## 1　按子树排序，允许更改每条路的起点与终点

在 548 插入结点后的合并森林中，给每个点的孩子任取全序，树与树也任意排序。用后序遍历，先排完所有孩子的子树，再排父亲。每棵子树占一段，以根作末项。

取一批不同的删边。每条边任选一串非空标记子序列，末标记记作 $T_e$。在源点到所取首标记的闭树路上任选一个点 $O_e$。按 $O_e$ 的后序排各行，平局任意破开。按同一后序排标记结点作列，取到的标记填一。设有 $m$ 行及 $p$ 个用到的列。称这一批的终点有序，若 $T_e$ 的后序编号随行号不减。

**定理 1。** 终点有序时，一的总数至多 $15(m+p)$。若每行至少取 $30$ 个标记，则 $m\le p$。

灵感来自 [Pettie 定理 2.2](https://web.eecs.umich.edu/~pettie/papers/Forbidden.pdf#page=4) 对后序路径压缩的排列检验。此处删边并不执行数据结构的路径压缩操作。下文直接从弦的次序推出同一个禁形，并给出所需的矩形矩阵常数。

<a id="pattern"></a>

## 2　在四行中找两条仍共同在场的弦

断言不存在行 $a<b<c<d$ 和列 $U<V<W<X$，依次在四行取到 $X,V,W,U$。其余格不限。

假定存在。$O_b$ 是 $V$ 的后代或本身，且
$$
               O_b\le O_c\le O_d\le U<V
$$
按后序成立。故 $O_c$ 在 $V$ 子树内。由于 $W$ 是 $O_c$ 的祖先且 $V<W$，所以 $W$ 严格在 $V$ 上方。终点有序给
$$
                    W<X\le T_a\le T_b\le T_c.
$$
$T_b$ 是 $V$ 的祖先，故严格在 $W$ 上方。$T_c$ 是 $W$ 的祖先。于是 $V,W,T_b,T_c$ 依次在同一条上行路上。若 $T_b=T_c$，则 $c$ 的源点在 $V$ 的子树内，而 $c$ 在 $b$ 的后续标记 $T_b$ 处也有标记，违反 548 定理 2。这里对 $b$ 用 $V$ 后的第一个**原标记**，即使该标记未入子序列。

余下情形有四个严格上行的插入结点。按次取对应的白时刻，分别来自 $b,c,b,c$。每个白时刻严格位于本次合并的两端之间，故也严格递增。$V$ 是某次 $m_0\to s$ 的插入结点，两条删边的真实源点均在 $W_{m_0}$ 中，故两中心的左端均早于第一个白时刻。它们不能是同一列，因为同列两条边的开时间段不交。在前三个白时刻两中心均在场，却读到其中一个、另一个、再回到第一个。522 第 2 节排除这种次序。这证明禁形。

<a id="count"></a>

## 3　这个排列的直接计数

一般的排列线性定理见 [Marcus–Tardos](https://web.math.princeton.edu/~amarcus/papers/permmat/MarcusTardos_permmat.pdf)。这里只用 $4231$。把相邻两行、两列各缩成一行、一列，末项允许单独成组。压缩后有 $M=\lceil m/2\rceil,\ P=\lceil p/2\rceil$，非空小块填一。不同块行、块列的排列可逐格提升，故压缩后仍避开 $4231$。

若非空小块在严格右上方没有非空块，所有这样的块按行先后及同行列次序排，列号不减，至多 $M+P-1$ 块。严格左下方没有非空块也一样。两类边界块每块额外至多三个一。

其余小块都有严格右上、严格左下的见证。块内不容许原行号与原列号同时严格递增的一对一，否则配上两见证就得到 $4231$。所以块内额外的一至多是占用的原行数减一，加上占用的原列数减一。事实上按行号递增、同行列号递减读，各步要么换行，要么严格降列，列号从不增加。

在同一块行内，从左到右看这些内部块。左块的任一占用行号都不小于右块的任一占用行号。否则用右块的右上见证和左块的左下见证即可。因此至多一个内部块同时占两原行。同一块列内从上到下同理，至多一个内部块占两原列。内部额外项总计至多 $M+P$。压缩损失至多
$$
                    6(M+P-1)+M+P .
$$
非空尺寸下重复 $L=\lceil\log_2\max(m,p)\rceil$ 次。各轮压缩后行数与列数的和累计不超过 $m+p+2L$，末格至多一个一。总数不超过 $7(m+p)+8L+1\le15(m+p)$。空矩阵单独成立。$\square$

<a id="scope"></a>

## 4　只给被用到的合并收费

取 $k\ge30$。允许把删边分批，每批另选后序、起点及至少 $30$ 个标记，满足终点有序。若第 $i$ 批用到 $p_i$ 个不同合并，则删边总数至多 $\sum_i p_i$。即使批数很多，只要各批实用列数之和线性，就够用。还可只覆盖固定正比例的删边。

例如，固定一个后序，按源点排，将全部末标记的最长严格下降子序列长度记为 $d$。按以本行为末项的最长严格下降子序列长度分批，同批终点不减。于是得到 $O_k(n(1+d))$ 的原记录数界。若只看一条严格下降子序列，所有终点在同一条祖先链上。确实较早行的子树根 $T_e$ 在后序中包住了后行起点和终点。给各行源点另接一个新叶子作起点，叶子在后序中紧挨原点之前，平局按原行序排列。反转全树每个点的孩子顺序和各树间的次序，叶序恰好逆转，祖先链的结点次序保持。因此这一条下降子序列本身也可用定理 1。

目前没有一般输入上的线性分批费用证明。任意选定后序的下降长度很大，只说明这种固定次序的分批估计可能昂贵。

[独立程序](../experiments/verify_inner_zone_merges.py)核对了 557 个五点有序图与私有时刻配置，其中有 76 条删边。另用 532 的真实抛物线族做了 361,344 次严格上下比较，检查 20 个跨距和 142 对有向后代。两批输入分开，未声称这些删边来自该抛物线族。穷举四阶方阵并补入 144 个矩形实例，在 61,584 个避形矩阵上检验逐轮压缩的两类损失。

<a id="english"></a>

## English proof

Order the children and roots in the subdivided merge forest of 548 arbitrarily and take postorder. Every subtree forms an interval ending at its root. For each of several distinct discarded edges choose any nonempty subsequence of its marks. Write $T_e$ for the last selected mark. Choose $O_e$ anywhere on the closed path from the actual source to the first selected mark. Order the rows by $O_e$ in postorder, breaking ties arbitrarily, and the used columns by the same postorder. Put ones at the selected marks. There are $m$ rows and $p$ used columns.

**Theorem 1.** If the postorder ranks of $T_e$ are nondecreasing in row order, there are at most $15(m+p)$ ones. In particular $30$ selected marks per row imply $m\le p$.

The permutation test is inspired by [Pettie, Theorem 2.2](https://web.eecs.umich.edu/~pettie/papers/Forbidden.pdf#page=4). We verify the obstruction directly for chords. Suppose rows $a<b<c<d$ have ones in columns $X,V,W,U$, respectively, with $U<V<W<X$. Since $O_b$ lies in the subtree at $V$ and
$$
                 O_b\le O_c\le O_d\le U<V,
$$
$O_c$ lies there too. Thus $W$ is a strict ancestor of $V$. We have
$$
                    W<X\le T_a\le T_b\le T_c.
$$
The vertices $V,W,T_b,T_c$ occur in this order on one upward path since $T_b$ is ancestral to $V$ and $T_c$ to $W$. Equality $T_b=T_c$ contradicts Theorem 2 of 548 applied at the original mark immediately following $V$ on row $b$, even if that mark was omitted. The source on row $c$ lies in the subtree of $V$.

In the strict case take the white times for rows $b,c,b,c$ at these vertices. They increase strictly since each lies inside the corresponding merge interval. Both actual sources belong to $W_{m_0}$ where $V$ subdivides the merge from $m_0$. Consequently both centres start before the first white time. Distinct edges of one column have disjoint interiors, so these centres differ. Both are active at the first three times, where they alternate twice. This contradicts Section 2 of 522.

Here is a rectangular bound for the resulting avoidance of $4231$. For the general theorem see [Marcus and Tardos](https://web.math.princeton.edu/~amarcus/papers/permmat/MarcusTardos_permmat.pdf). Combine consecutive pairs of rows and of columns, permitting a last singleton, and set a bit for each nonempty block. The new dimensions are $M=\lceil m/2\rceil,\ P=\lceil p/2\rceil$. A permutation lifts cell by cell, so avoidance is preserved.

Nonempty blocks with no nonempty block strictly above and to the right form a chain of at most $M+P-1$ blocks in coordinatewise order. The same holds with below and to the left. Each such boundary block costs at most three extra ones. Every remaining block has both witnesses and therefore contains no pair of ones increasing strictly in both coordinates. Within it, the number of extra ones is at most the number of occupied rows minus one plus the number of occupied columns minus one, by reading a chain with nondecreasing row and nonincreasing column. Within a block row, occupied original row indices of an interior block on the left must all be at least those of an interior block on the right. Otherwise use the upper right witness of the right block and the lower left witness of the left block. Hence at most one interior block in a block row occupies both original rows. The column argument is identical. The total loss is at most $6(M+P-1)+M+P$. In $L=\lceil\log_2\max(m,p)\rceil$ contractions the new dimensions sum to at most $m+p+2L$. For positive dimensions this gives at most $7(m+p)+8L+1\le15(m+p)$ ones, and the empty case is immediate.

With $k\ge30$ one may use separate postorders and selected subpaths in different batches. If batch $i$ uses $p_i$ distinct merges and its endpoints are ordered, its size is at most $p_i$. It suffices to cover a positive fraction of the discarded edges with $\sum_i p_i=O(n)$.

For example in a fixed postorder with the original sources, group rows by the length of a longest strictly decreasing subsequence of terminal ranks ending there. If the maximum length is $d$, this gives $O_k(n(1+d))$ original records. Even a single strictly decreasing subsequence admits Theorem 1. Its terminals are on one ancestor chain, since the subtree of each earlier terminal contains the later sources and terminals. Attach a new leaf immediately before each source in postorder, using the original tie order, and take it as that row's origin. Reversing all child and root orders reverses this leaf order and preserves the order on the terminal chain. The argument works unchanged for these new leaves. A linear total cost for general inputs remains open.

The [finite check](../experiments/verify_inner_zone_merges.py) examined 557 ordered five-vertex graphs with designated times, recording 76 discards. Separately it used the parabola family of 532 for 361,344 strict comparisons, 20 spans and 142 descendant pairs. The discards are from the abstract tests. Exhaustion at order four plus 144 rectangular cases checked the two contraction costs on 61,584 avoiding matrices.
