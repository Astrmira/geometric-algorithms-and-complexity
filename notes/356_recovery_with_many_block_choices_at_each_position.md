# 356　三位置恢复时利用每个位置的多种选块方式

2026-12-17 · [English proof](#english) · [块内集中](354_density_selection_and_spread_over_recovery_blocks.md#blocks) · [二阶矩](355_two_sources_of_savings_in_binary_recovery_trees.md#main) · [几何应用](357_a_cubic_exponent_for_weak_nets_with_one_free_coordinate.md#main)

<a id="main"></a>

## 1　新的恢复指数

设 $\alpha$ 是
$$
                  x(1+x)^2=1-x                                    \tag{1}
$$
在 $(0,1)$ 内的唯一根。固定 $\alpha<a<1/2$，$p=1+a$。在 $N=rm$ 个标号上考虑至多 $J$ 行，$D=J/r$，$r\to\infty$，$r^a\le m,D\le r^{O(1)}$。每行至多 $m$ 个不同标号，有三个互不相交的位置，每位置至少 $m r^{-o(1)}$ 项。假设对每个非空标号集 $W$，$w=|W|/N$，均有
$$
 \#\{S:|S\cap W|\ge\lambda m\}
    \le J w^p
        \begin{cases}
         \lambda^{-(p+1)},&w^{a/p}\le\lambda\le1,\\
         \lambda^{-p^2/a},&0<\lambda<w^{a/p}.
        \end{cases}                                               \tag{2}
$$
[354 引理 1](354_density_selection_and_spread_over_recovery_blocks.md#main) 给出这种表。删行、删项可保留原参数。

**定理 1。** 有固定 $\nu>0$、正整数 $H,T_*$，选取至多 $r^{a-\nu}$ 个种子行后，除 $O(Jr^{-\nu})$ 行外，每行都有以下两种证明之一。

* 在行图中到种子行的距离不超过 $H$。两行至少共用两个普通标号时相邻。
* 种子立即激活。每个激活行提供其三个位置内的所有带位置标号。若一行在两个不同位置各有一个带位置匹配的已知标号，就在下一轮激活。目标行在 $T_*$ 轮内激活。

第一种证明只服务于最终输出。常数可按 $a$ 和多项式次数上界统一选取。

## 2　先分块，再给每个位置配一个分布

先对共用多个标号的行使用 [299 第 2 节](299_three_roles_in_bounded_depth_recovery.md#clean) 的清理。该节只用到 $p>1$、$D\ge r^a$ 及 $\lambda=r^{-o(1)}$ 时的稀疏性，均由假设满足。具体地，用至多 $r^{a/2}$ 个种子删去半径 $H$ 球中至少有 $Jr^{-a/2}$ 行的部分。对任意充分小的固定 $\sigma>0$，令 $d=\lfloor D r^{-4\sigma}\rfloor$。余表任一子族中，除至多 $Jr^{-\sigma}$ 行外，每行每位置都有至少 $m r^{-\sigma}$ 个标号，各自通过同一位置连到至少 $d$ 个该子族中的行，与原行的交恰为这一个标号。称这样的行为可用。这里的 $\sigma$ 在确定树深后取定。

选 $0<\rho<a/p$ 足够接近 $a/p$，使
$$
        \max_{0\le v\le1}
        \big\{ (1-\rho)v+\min(0,1-a-pv)\big\}
                =(1-\rho)(1-a)/p<a .                             \tag{3}
$$
最大值在 $v=(1-a)/p$，极限为 $(1-a)/p^2$，所以 (1) 足够。固定很小的 $\xi>0$ 及足够细的常数分割 $0=v_0<v_1<\cdots<v_s=1$，使对所有 $1\le j\le s$，
$$
       v_j-\rho v_{j-1}+\min(0,1-a-pv_{j-1})+10\xi<a .              \tag{4}
$$

以 $m_*$ 记余表最短的位置长度，空表时已完成。置 $z_s=1,t_s=0$，倒推 $z_{j-1}=2z_j$，$t_{j-1}=t_j+1$。只用第二种证明。依次做第 $1,\ldots,s$ 层。若某组至多 $z_j$ 个种子在 $t_j$ 轮内能提供至少
$$
                         (m_*/2)r^{1-v_j}
$$
个未分块的带位置标号，就把它所提供的未分块部分全部取成一块，记下种子，重复至不能再取。激活规则始终使用完整余表。第 $j$ 层块数至多 $r^{v_j+o(1)}$，因为一共只有 $3N$ 个带位置标号。对 $j>1$，每块大小至多 $N r^{-v_{j-1}}$，由前一层停止条件成立。

把一行分给三个位置均有至少 $m_*/2$ 项已分块的最早一层。末层总会达到，因为一行自身可作种子。对每层 $j>1$ 的块用 [354 引理 2](354_density_selection_and_spread_over_recovery_blocks.md#blocks)，取 $v=v_{j-1}$。扔掉合计 $O(Jr^{-\Omega(1)})$ 个例外行。在其余行中，标记只影响选叶块，不影响激活。每个位置在其分配层结束时已有至少 $m_*/3$ 个已分块且未标记的项。每次需要一个叶块时，在所需位置的这些项中独立均匀取一项，使用它的块。对任一指定第 $j$ 层块，给定行和位置后的概率至多
$$
                  q_j=\min(1,r^{-\rho v_{j-1}+\xi}).               \tag{5}
$$
第 1 层直接用一。

<a id="proof"></a>

## 3　同时应用两种计数

固定分给第 $i$ 层的非例外行族。任取 $j\le i$。这些行在第 $j$ 层开始时都有一个位置仍有至少 $m_*/2$ 个未分块项。对 $j>1$，任何至多 $z_{j-1}$ 个种子在 $t_{j-1}$ 轮内提供的当时未分块标号少于 $(m_*/2)r^{1-v_{j-1}}$，忘掉位置后用 (2)，因此能激活的本族行数至多
$$
                    h_j=J r^{-p v_{j-1}+o(1)}.                     \tag{6}
$$
可取上整，因为 $J\ge r^p$。取 $h_1=J$。

对固定深度 $t$，从此族 $\mathcal F_1$ 开始，依次只保留在 $\mathcal F_b$ 中可用的行作 $\mathcal F_{b+1}$，直至 $\mathcal F_t$。每步损失至多 $Jr^{-\sigma}$ 行。在 $\mathcal F_t$ 中度数至少 $d$ 的带位置标号为目标。其余共贡献至多 $3Nd$ 次关联，故除 $3Nd/m_*=O(Jr^{-4\sigma+o(1)})$ 行外，每位置都含一个目标。

每个目标建深度 $t$ 的证明树，$l=2^t$。根在 $\mathcal F_t$ 中选预定的 $d$ 个含目标的行之一。输入在某一个位置时，两个孩子按顺序给出另两个位置。高 $b>1$ 的结点在每个所需位置选择可用性提供的一个连接标号，再选预定的 $d$ 个 $\mathcal F_{b-1}$ 邻行之一。高一的结点直接按 (5) 选择两个叶块。内部相邻两行的交唯一，位置由根和树形确定，所以内部行填法至少有
$$
                         d(md)^{l-2}r^{-\sigma(l-2)}
$$
种。给定父行，每内部孩子至多有 $md$ 种选择。

给定结点的任意两个邻居，二者在该结点中提供两个不同位置。相邻行用自身一个种子，根输入用一条含它的匹配行，给定的叶块用本层记录的种子。若给定叶块中最早的层是 $j$，或没有叶块时令 $j=i$，则至多 $2z_j$ 个种子、$t_j+1$ 轮可激活全部相容候选行。故 (6) 给出 [355 引理 1](355_two_sources_of_savings_in_binary_recovery_trees.md#main) 所需的两邻居上界。$j=1$ 时直接用总行数。

取
$$
             g_j=\min(1,r^{1-a-pv_{j-1}+\xi}).
$$
因 $m\ge r^a$ 且 $d\ge D r^{-4\sigma}/2$，只要 $4\sigma<\xi/2$，就有 $g_j\ge\min(1,h_j/(md))$。先取 $t$ 足够大，使所有 $m/g_i\le r^{\xi l/2}$，再取 $\sigma$ 使 $\sigma l<\xi$ 并满足前面的约束。由 [355 第 3 节](355_two_sources_of_savings_in_binary_recovery_trees.md#sample)，期望选取块数至多
$$
  O\left(l\log r\sum_{j=1}^i r^{v_j+o(1)}
                      \min(1,r^{3\xi}q_jg_j)\right).
$$
各项指数至多 $v_j-\rho v_{j-1}+\min(0,1-a-pv_{j-1})+5\xi+o(1)$，由 (4) 留有固定余量。成功概率趋于一，故可使成本同时满足常数倍期望上界。用一切入选块的种子，各至多 $z_1$ 个，$t_1+t$ 轮足以恢复全部目标，再一轮激活相应的行。合计固定层数，计入初始半径球及全部例外，把各处余量缩成同一个 $\nu>0$ 即证。$\square$

<a id="english"></a>

## English proof

Let $\alpha$ be the unique root in $(0,1)$ of (1), $\alpha<a<1/2$, $p=1+a$. On $N=rm$ labels take at most $J$ rows of at most $m$ distinct labels with three disjoint positions of size at least $m r^{-o(1)}$ each. Assume (2) with $w=|W|/N$, $D=J/r$ and $r^a\le m,D\le r^{O(1)}$. We prove that for some fixed $\nu>0$, at most $r^{a-\nu}$ seed rows suffice to certify all but $O(Jr^{-\nu})$ rows. A certificate either gives bounded distance to a seed in the graph of rows sharing at least two ordinary labels, or activates a row in boundedly many rounds. Seeds are active initially. Each active row supplies its labels tagged by position. Two known matching tags in different positions of a row activate it next round. Distance certificates are used only for final output.

First apply the cleaning argument of [299, Section 2](299_three_roles_in_bounded_depth_recovery.md#clean). It only uses $p>1$, $D\ge r^a$ and the subpower-fraction case of (2). At most $r^{a/2}$ seeds serve the deleted balls of a fixed radius $H$, each containing at least $Jr^{-a/2}$ rows at deletion. For any sufficiently small fixed $\sigma>0$ let $d=\lfloor D r^{-4\sigma}\rfloor$. In any subfamily of the remaining rows, all but at most $Jr^{-\sigma}$ rows are usable. This means each position has at least $m r^{-\sigma}$ labels, each leading through the same position to at least $d$ rows of that subfamily whose intersection with the current row consists of that label alone.

Choose $0<\rho<a/p$ close enough to $a/p$ for (3). The maximum occurs at $(1-a)/p$ and tends to $(1-a)/p^2<a$ by (1). Choose small $\xi>0$ and a fine fixed partition $0=v_0<\cdots<v_s=1$ satisfying (4). Write $m_*$ for the shortest position length in the remaining table, stopping if it is empty. Put $z_s=1,t_s=0$ and set $z_{j-1}=2z_j$, $t_{j-1}=t_j+1$ backwards.

At level $j=1,\ldots,s$, whenever at most $z_j$ seeds supply at least $(m_*/2)r^{1-v_j}$ unblocked tagged labels in $t_j$ rounds, take their entire unblocked output as a block and record the seeds. Repeat to exhaustion. Activations always use the full remaining table. There are at most $r^{v_j+o(1)}$ blocks at level $j$ since at most $3N$ tags are available. For $j>1$, each new block has size at most $N r^{-v_{j-1}}$ by the preceding stopping condition.

Assign a row to the first level by whose end each position has at least $m_*/2$ blocked entries. This happens by the final level since the row itself is a seed. Apply [354, Lemma 2](354_density_selection_and_spread_over_recovery_blocks.md#blocks) separately at each level $j>1$ with $v=v_{j-1}$. Discard $O(Jr^{-\Omega(1)})$ exceptional rows. Marks only affect leaf selection. In each remaining position, by the end of its assigned level there are at least $m_*/3$ unmarked blocked entries. Whenever a leaf is needed, independently choose one of them uniformly and take its block. Conditional on row and position, each prescribed level $j$ block has probability at most $q_j$ in (5), using one at level 1.

Fix the nonexceptional family assigned to level $i$. For every $j\le i$, each row had at least $m_*/2$ unblocked entries in some position at the start of level $j$. For $j>1$, any at most $z_{j-1}$ seeds in $t_{j-1}$ rounds supply fewer than $(m_*/2)r^{1-v_{j-1}}$ tags unblocked at that time. Forgetting positions and using (2) bounds the number of activated rows in this family by $h_j$ in (6). We may round up since $J\ge r^p$. Take $h_1=J$.

Starting at this family $\mathcal F_1$, keep the rows usable in $\mathcal F_b$ to obtain $\mathcal F_{b+1}$ up to a fixed depth $t$, losing at most $Jr^{-\sigma}$ rows per step. Target the tagged labels of degree at least $d$ in $\mathcal F_t$. The others contribute at most $3Nd$ incidences, so except for $3Nd/m_*=O(Jr^{-4\sigma+o(1)})$ rows every position contains a target.

For each target build a tree of depth $t$, $l=2^t$. Choose the root from $d$ fixed rows of $\mathcal F_t$ containing the target. With an input in one position the children supply the other two in index order. At height $b>1$ choose one usable connector in each required position and one of $d$ prescribed neighboring rows of $\mathcal F_{b-1}$ for each connector. At height one choose leaf blocks as in (5). Adjacent rows intersect uniquely, and all positions are determined by the root input and tree shape. Thus there are at least $d(md)^{l-2}r^{-\sigma(l-2)}$ distinct skeletons and at most $md$ choices for an internal child given its parent.

Two given neighbors of a node supply two different positions in every compatible row there. A given row uses itself as a seed, the root input uses any row containing the target with matching position, and a given block uses its recorded seeds. Take $j$ to be the earliest level of a given block, or $i$ if neither neighbor is a block. At most $2z_j$ seeds in $t_j+1$ rounds activate all compatible rows. This gives the two-neighbor bound (6), using the total row count for $j=1$.

Set $g_j=\min(1,r^{1-a-pv_{j-1}+\xi})$. Since $m\ge r^a$ and $d\ge D r^{-4\sigma}/2$, taking $4\sigma<\xi/2$ gives $g_j\ge\min(1,h_j/(md))$. First take $t$ sufficiently large that $m/g_i\le r^{\xi l/2}$ for all $i$, then take $\sigma$ sufficiently small that $\sigma l<\xi$ and all earlier requirements hold. By [355, Section 3](355_two_sources_of_savings_in_binary_recovery_trees.md#sample) the expected cost in blocks is at most
$$
          O\left(l\log r\sum_{j=1}^i r^{v_j+o(1)}
                           \min(1,r^{3\xi}q_jg_j)\right).
$$
The exponents are at most $v_j-\rho v_{j-1}+\min(0,1-a-pv_{j-1})+5\xi+o(1)$, strictly below $a$ with fixed slack by (4). Success with probability tending to one allows cost at most a constant times expectation. Each block uses at most $z_1$ seeds. In $t_1+t$ rounds all targets are recovered and one more round activates the corresponding rows. Sum over the fixed levels, include the initial balls and all exceptions, and decrease $\nu>0$ to fit all margins. $\square$
