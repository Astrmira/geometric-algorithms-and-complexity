# 426　先按可恢复的整行分块，再沿点与行交替取样

2026-12-18 · [English proof](#english) · [两部转移](423_weighted_transitions_across_a_geometric_incidence_table.md#main) · [树与抽样](424_partial_leaf_prescriptions_in_binary_recovery_trees.md#sample) · [数值引理](425_a_six_level_bound_for_every_leaf_pattern.md#main) · [高度传递](300_two_horizontal_scales_for_stable_interpolation.md#precision)

<a id="main"></a>

## 1　同时恢复许多行

设有 [423 第 1 节](423_weighted_transitions_across_a_geometric_incidence_table.md#main) 的密度、关联两条假设，$a=5/19$，$N=rm$，$J=rD$，$r^a\le m,D\le r^{O(1)}$。另要求不同行至多共用一个标号。原表不需要点度数上界。

在任选的部分行上分成至多 $r^{o(1)}$ 组。每行给三个互不相交的位置，每个位置是一批至少 $m r^{-o(1)}$ 个标号。组内一行激活时，提供它的全部带位置标号 $(u,j)$。若某行两个不同位置各有一个本位置的带位置标号已知，则下一轮也激活。各组独立，允许同一标号在不同行中处于不同位置。

**定理 1。** 有固定 $\nu>0$ 和固定轮数，选取至多 $r^{a-\nu}$ 个种子行直接激活，即可使指定部分中除 $o(J)$ 行外的所有行在该轮数内激活。轮数可以依赖 $m,D$ 的多项式上界。这里允许指定部分不是整表。

关键是按整行分块。证明树的一条边先挑一个位置中的标号，再选一条也在该位置含它的行。即使三个位置的标号来自很不一样的尺度，整棵树的叶子仍可用同一个块大小参数。

<a id="layers"></a>

## 2　同一层内的全部推导只能激活有限多行

置 $\delta=1/50000$。取有限等步长表 $v_j=j\delta$，$0\le j\le b$，使 $Jr^{-v_b}\le1$，$b$ 固定。每组分别处理。置 $Z_b=1,t_b=0$，倒推
$$
                     Z_{j-1}=65 Z_j,\qquad t_{j-1}=t_j+7.
$$
从第 $1$ 层依次向后。在第 $j$ 层，只要有至多 $Z_j$ 个本组种子，在 $t_j$ 轮内能激活至少 $Jr^{-v_j}$ 条尚未分块的行，就把它们激活的**全部尚未分块行**取为一块，记录种子。反复进行到不能取为止。激活始终可用完整组，分块只限制收进新块的行。最后一层能逐一取尽。

固定本组本层，记 $v=v_{j-1}$。本层块数至多 $r^{v+\delta}$。任意 $Z_{j-1}$ 个种子在 $t_{j-1}$ 轮内激活的本层行数至多 $Jr^{-v}$，因为它们在上层停机时都尚未分块。首层用总行数。每一块本身也至多这么大。

在本层行的任一子族中按 424 构造高度六的树。初始入根使用指定位置。一个结点若由位置 $i$ 进入，向两孩子分别用另两个位置，顺序固定。边两端用相同的带位置标号。若某一结点满，从相应最多 64 个已知块的种子出发，先激活块，随后自下向上激活每一种可能的本结点行。这些行是**同一批种子同时激活**的，因为规则单调并在每轮提供所有带位置标号。若只有一个满孩子，给定入边上方行，把这条行也作种子。入边位置和满孩子位置不同，故也同时激活所有候选。两种情形都至多用 $64Z_j+1$ 个种子和 $t_j+6$ 轮。于是 424 的两条支撑假设均满足。

<a id="walk"></a>

## 3　在任意足够大的余表上随机走

先固定本组本层中任意大小为 $Jr^{-o(1)}$ 的目标子族 $\mathcal F$。以下说明可用至多 $r^{a-\delta/2}$ 个种子，在 $t_1+7$ 轮内激活至少半数目标。可沿子序列使用此说法。

**度数清理。** 取 $\epsilon\downarrow0$ 充分慢，使 $r^\epsilon$ 超过本步所遇的亚幂损失的任意所需固定次幂。先删度数超过 $D r^\epsilon$ 的点的全部关联。这些点的相对数量至多 $r^{-\epsilon}$。在 423 的第一条假设中取 $\lambda=r^{-\epsilon a/(2p)}$，$p=1+a$，则有至少 $\lambda m$ 项被删的行数至多
$$
                  J r^{-p\epsilon+\epsilon a(p+1)/(2p)}
                                 =o(|\mathcal F|).
$$
去掉这些行，其余目标每位置仍有至少原来一半的项。

只看余下目标。反复去掉度数小于 $D r^{-\epsilon}$ 的带位置标号的关联，并去掉某一位置已少于原始大小四分之一的行。前一操作总共只删 $3ND r^{-\epsilon}$ 次关联，因为每个带位置标号只需处理一次。后一操作每去一行至少已经在此行发生了 $m r^{-o(1)}$ 次前一种删除。删掉行本身不会直接删去别行的项。因此只损失 $o(|\mathcal F|)$ 行。任意不再出现在所用位置的关联均可弃去，423 的两条假设依旧对原分母成立。

**转移。** 将清理后的目标行染成两色，使每个仍用的带位置标号在每色中的度数都至少为其剩余度数的三分之一。各行独立公平着色即可，因为剩余度数至少为 $D r^{-\epsilon}$，用二项上尾界可对全部标号和位置取并。还可要求两色各至少占清理后行数的三分之一。

给定输入颜色，在本色清理后的目标行中均匀选输入。从每一层到下一层交换颜色。每条树边先在当前行所需位置的剩余标号中均匀选一个，再在下一颜色同位置含它的剩余行中均匀选一条。这样只用本步出发状态和预定层次、位置，两步概率分别至多 $r^{o(1)}/m$、$r^{o(1)}/D$。两端行不同，只有一个可能的公共标号，故任一指定行转移至多 $r^{o(1)}/(mD)$。

每种输入颜色对入根位置一、二各做一次，分别以 [424 定理 1](424_partial_leaf_prescriptions_in_binary_recovery_trees.md#message) 删去坏推导。对 $1-o(1)$ 比例的目标，两次均余下至少一半的原质量。用 [425](425_a_six_level_bound_for_every_leaf_pattern.md#main) 与 424 第 3 节，给两次实验分别抽块。按目标取平均，未能得到两份推导的比例期望为 $o(1)$。两色块数的期望合计至多 $256 r^{a-\delta}$。因此可同时使至少半数原目标有两份推导、记录的种子总数至多 $r^{a-\delta/2}$，因为每块至多 $Z_1$ 个种子。两棵树各自激活根行，再由它们给出的第一、第二位置激活输入行。

<a id="finish"></a>

## 4　合并

在每组每层，至多重复 $\lceil 2\log_2(2J)\rceil$ 次，每次选择上述预算和轮数内能激活最多剩余目标的一批种子。若某次已不能激活半数就停止。将各次种子合并后共同运行，轮数无需相加。总种子数至多
$$
                    r^{a-\delta/2+o(1)}\le r^{a-\delta/3}.
$$
若沿子序列剩下至少固定正比例的 $J$ 行，则其中某组某层停止时尚有 $Jr^{-o(1)}$ 行。连续减半达到轮数上限必已取尽，所以是因不能激活半数而停。这与第 3 节用于该余表矛盾。$\square$

<a id="english"></a>

## English proof

### 1. Statement and blocking

Assume the density and incidence estimates of Note 423 with $a=5/19$, $N=rm$, $J=rD$ and $r^a\le m,D\le r^{O(1)}$. Distinct rows share at most one label. No initial degree cap on labels is needed. Partition any subset of the rows into $r^{o(1)}$ groups. Each row has three disjoint positions of at least $m r^{-o(1)}$ labels each. Within a group an active row supplies all its labels tagged by their positions. A row becomes active in the next round if two different positions each have a known label with the right tag.

We prove that $r^{a-\nu}$ initial rows for some fixed $\nu>0$ suffice to activate all but $o(J)$ of the specified rows in boundedly many rounds. The bound may depend on the polynomial upper bounds. Blocking entire rows lets us use one size parameter at all leaves even if labels in the three positions have different concentrations.

Set $\delta=1/50000$ and $v_j=j\delta$ for $0\le j\le b$, with $b$ fixed and $Jr^{-v_b}\le1$. Set $Z_b=1$, $t_b=0$, and recursively $Z_{j-1}=65Z_j$, $t_{j-1}=t_j+7$. In each group separately, at stage $j=1,\ldots,b$, whenever at most $Z_j$ seeds activate at least $Jr^{-v_j}$ unassigned rows in $t_j$ rounds, take all unassigned rows they activate as a block and record the seeds. Continue to exhaustion. Activation may use the full group throughout. Single rows suffice to finish the last stage.

In one group and stage put $v=v_{j-1}$. There are at most $r^{v+\delta}$ blocks. Any $Z_{j-1}$ seeds activate at most $Jr^{-v}$ rows of this stage in $t_{j-1}$ rounds by exhaustion of the preceding stage, or by the total row count in the first stage. In particular this bounds each block.

Take any subfamily of these rows for a tree as in Note 424 of height six. Each nonleaf entered at position $i$ uses the other two positions for its children in fixed order. Each edge shares a label in the same position at both ends. A full node uses at most 64 prescribed blocks. Their seeds activate all possible rows at that node simultaneously, by monotonicity and bottom-up activation. For a node with one full child, add the given incoming row as a seed. The incoming and full child positions are different, so again all choices activate. At most $64Z_j+1$ seeds and $t_j+6$ rounds suffice. Both support requirements in Note 424 follow.

### 2. Transition law

For any remaining target subfamily $\mathcal F$ of size $Jr^{-o(1)}$ in this group and stage, we show that $r^{a-\delta/2}$ seeds in $t_1+7$ rounds suffice to activate at least half of it. This assertion also holds on subsequences.

Choose $\epsilon\to0$ slowly enough that $r^\epsilon$ dominates the required fixed powers of the subpower losses in the sizes of $\mathcal F$ and the positions. Delete all incidences of labels with degree above $D r^\epsilon$. Their relative count is at most $r^{-\epsilon}$. For $\lambda=r^{-\epsilon a/(2p)}$ the density hypothesis bounds the number of rows losing at least $\lambda m$ labels by $J r^{-p\epsilon+\epsilon a(p+1)/(2p)}=o(|\mathcal F|)$. Discard them. Each remaining position retains at least half its original size.

In the remaining targets repeatedly delete all incidences at a tagged label of degree below $D r^{-\epsilon}$ and discard a row if any position falls below one quarter of its initial size. The first operation costs at most $3ND r^{-\epsilon}$ incidences in total. Each discarded row has already lost $m r^{-o(1)}$ through that operation, since deleting other rows does not directly delete any of its incidences. Thus $o(|\mathcal F|)$ rows are lost. Restricting to the retained incidences preserves the two bounds with the old denominators.

Color remaining rows with two colors so each used tagged label has at least a third of its degree in each color and each color contains at least a third of the rows. Independent fair colors work by the binomial tail bound and a union bound since every retained tagged degree is at least $D r^{-\epsilon}$. For each starting color take the uniform input within that color and alternate colors by depth. At each edge choose a uniform remaining label at the required position, then a uniform row of the next color having that label in the same position. The two probabilities are at most $r^{o(1)}/m$ and $r^{o(1)}/D$. Distinct colors ensure distinct rows. They can share only one label, giving the required two-step bound.

For each starting color use separate experiments for incoming positions one and two. Apply Note 424 to remove bad histories. A $1-o(1)$ fraction of targets retain mass at least one half in both experiments. Apply Note 425 and the sampling conclusion of Note 424. Averaged over targets, the expected fraction failing to receive both proofs is $o(1)$. At most $256 r^{a-\delta}$ blocks are selected in expectation over the four experiments. Each costs at most $Z_1$ seeds. Thus we may give both proofs to at least half the original targets within $r^{a-\delta/2}$ seeds. After activating both roots the input row activates in one more round.

### 3. Union of the choices

In each group and stage repeat at most $\lceil2\log_2(2J)\rceil$ times, each time maximizing the number of remaining targets activated within this budget. Stop if half can no longer be activated. Unite all seeds and run the rounds concurrently, costing at most $r^{a-\delta/2+o(1)}\le r^{a-\delta/3}$. If a positive fraction of $J$ remained along a subsequence, some group and stage would have stopped with $Jr^{-o(1)}$ targets. The iteration limit allows enough halvings to exhaust every group, so this contradicts the preceding argument on that subfamily.
