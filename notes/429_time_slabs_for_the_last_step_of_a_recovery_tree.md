# 429　只让恢复树的最后一条边跨越时间段

2026-12-18 · [English proof](#english) · [整行分块](426_activating_line_blocks_by_alternating_incidence_steps.md#layers) · [晚行的平方和](428_squared_intersections_with_earlier_interpolated_labels.md#leaf) · [四个叶位](430_four_leaves_for_large_blocks_and_the_quarter_threshold.md#main)

<a id="main"></a>

## 1　要求叶块已经能用，同时允许上方行参与计数

用 [423](423_weighted_transitions_across_a_geometric_incidence_table.md#main) 的密度与关联假设，$N=rm$，$J=rD$，固定 $0<a<1/2$，$m,D\ge r^a$，各数至多 $r^{O(1)}$。不要求原始点度数上界。行按任意全序排列，不同行至多共用一个标号。取一组 $\mathcal F$，大小为 $Jr^{-o(1)}$。各行有三个不交位置，每位置有 $mr^{-o(1)}$ 个标号。激活规则同 [426](426_activating_line_blocks_by_alternating_incidence_steps.md#main)。激活一行即得到它的全部带位置标号。已有两个不同位置各至少一个本位置标号时，下一轮激活该行。

固定整数 $H\ge2$、常数 $\delta>0$，固定 $V$ 使 $J\le r^V$。设 $b=\lceil V/\delta\rceil$，$v_j=j\delta$。对任意整数树高 $2\le h\le H$，使用 [424](424_partial_leaf_prescriptions_in_binary_recovery_trees.md#main) 的二叉树，包括根上方的输入行。按从输入行向下的方向称为抽样，激活的方向相反。

**定理 1。** 可取 $v\in\{v_0,\ldots,v_{b-1}\}$ 及一个子族 $\mathcal W\subseteq\mathcal F$，$|\mathcal W|=Jr^{-o(1)}$，有以下性质。

1. $\mathcal W$ 分成至多 $r^{v+\delta}$ 个块，每块至多 $Jr^{-v}$ 行。每块有截止行号，能用固定个数种子行、固定轮数激活全块，推导只用 $\mathcal F$ 内截止以前的行，含截止行。
2. 对任一高度 $h$，可在 $\mathcal W$ 里给出占其固定正比例的共同输入行，均匀抽输入。在入根位置为一、二时分别有满足 424 的核上界、独立性及两条支撑假设的树。每条边通过一个共同的带位置标号。在结点行上，入边及两条出边分别使用三个不同位置。
3. **仅在进入叶子的边上**，父行必严格晚于叶块截止行。给定中间标号，叶行的抽样只依赖该标号及边的预定位置。

因而可把 [428 引理 2](428_squared_intersections_with_earlier_interpolated_labels.md#kernel) 用在叶位，同时保留 424 对内部结点的全部估计。尤其，一个满孩子及给定的上方行仍能用来限制本结点行数。若强令整个激活过程服从时间顺序，后一用法就缺少依据。

<a id="slabs"></a>

## 2　让一次分块在更小的时间段内完成

置 $Z_b=1,t_b=0$，倒推
$$
             Z_{j-1}=(2^H+1)Z_j,\qquad t_{j-1}=t_j+H+1.
$$
进入第 $j$ 步时保有当前族 $\mathcal A\subseteq\mathcal F$，大小 $Jr^{-o(1)}$。在该族内用至多 $Z_{j-1}$ 个本族种子和 $t_{j-1}$ 轮至多激活 $Jr^{-v_{j-1}}$ 行。最初用 $\mathcal A=\mathcal F$ 及总行数。

写 $\alpha=|\mathcal A|/J$，取 $s=r^{o(1)}$ 趋于无穷，使 $s$ 压过 $\alpha^{-1}$ 和三个位置相对长度倒数的任意固定次幂。按行序把 $\mathcal A$ 分成 $s$ 个尽量等大的连续段。每段内各自贪心。只要有 $Z_j$ 个以内的种子用 $t_j$ 轮能激活至少 $Jr^{-v_j}$ 条尚未分块的段内行，就把此次激活的全部未分块行取成一块。计算可用该段内任何行。截止取段尾。

若收进块的行合计至少 $|\mathcal A|/2$，取它们为 $\mathcal W$，置 $v=v_{j-1}$。由进入本步时的上界，块大小合格。块数由每块的下限得到。否则有一段剩下至少 $|\mathcal A|/(2s)$ 行。以此段余行为下一步的 $\mathcal A$，上界由本段贪心已停止得到，因为限制可用行不会增加激活数。末步每行可由自身激活，故必会成功。经过固定次选择，保留规模仍为 $Jr^{-o(1)}$。

后续只在最后成功的这一步工作。记住进入这一步的族 $\mathcal A$。**初始上界允许在整个 $\mathcal A$ 内计算**，而块本身的激活只用一段。由此，对一个满结点，给定下方所有叶块，用它们的种子同时激活每一条可能的结点行。若只有一个满孩子，另把指定的入边上方行作为种子。入边与满孩子位置不同，仍能同时激活全部可能的行。用到的种子至多 $2^H Z_j+1$，轮数至多 $t_j+H$。没有时间限制。由进入本步时的上界得到 424 的两条支撑假设。

<a id="rare"></a>

## 3　同一标号在一段内的出现次数

令 $p=1+a$，设 $\kappa=a/(2p)$。一段占原行数的比例为 $q\le2\alpha/s$。删去在该段中度数超过 $Dq^\kappa$ 的标号在该段内的所有出现。各段合计损失至多
$$
                         O(|\mathcal A|m s^{-c_1})                  \tag{1}
$$
次，$c_1>0$ 固定。这里使用原行在该段内的全部标号计度。

事实上坏标号的相对数 $w\le q^{1-\kappa}$。取充分小的常数 $b_0>0$ 使
$$
         b_0<(1-\kappa)a/p,\qquad b_0(p+1)< a/4.
$$
每行不足 $m q^{b_0}$ 个坏标号的部分合计至多 $Jm q^{1+b_0}$ 次。其余用密度假设，因 $q^{b_0}\ge w^{a/p}$，行数至多
$$
         J q^{p(1-\kappa)-b_0(p+1)}\le J q^{1+a/4}.
$$
相加即得 (1)。另删全表度数超过 $D s$ 的标号。相对数至多 $1/s$，用同一密度假设、阈值 $s^{-b_0}$ 即知代价至多 $O(Jm s^{-c_2})$，$c_2>0$。这给出 423 需要的点度数上界。删项后密度及关联估计仍用原分母。

<a id="walk"></a>

## 4　只为叶位留一份早期清单

在 $\mathcal W$ 的余下位置中，对每个带位置标号取最早
$$
                         d=\lfloor D s^{-\kappa/2}\rfloor
$$
次出现为清单，若不足则全取。它们只作叶行的候选。内部行及输入行不使用这些出现，也不使用清单最后一项所在段中该带位置标号的其他出现。若清单非空，余下使用均严格晚于整份清单各自所在的段尾。此步最多再去掉
$$
                  3N\big(d+D(2/s)^\kappa\big)
$$
次内部出现。这里需要第 3 节的逐段度数界。

按 [426 第 3 节](426_activating_line_blocks_by_alternating_incidence_steps.md#walk) 清理内部表。具体地，舍弃某一位置已损失至少一半的行。再反复删度数小于 $d$ 的带位置标号的全部内部出现，并删掉某一位置不足原长四分之一的行。前类操作合计至多 $3Nd$ 次，后类每去一行需已有至少原最短位置四分之一的删除。结合 (1) 和 $s$ 的选取，整个过程只损失 $o(|\mathcal W|)$ 条内部行。叶清单事先保留，内部清理不删清单。每个仍使用的带位置标号有恰好 $d$ 个叶候选。

把剩余内部行独立公平染两色，可使每一带位置标号在每色有至少其余度三分之一的内部出现，每色也至少有三分之一的内部行。因 $d\ge r^{a-o(1)}$，二项尾界足以对全部条件取并。固定一种输入色，均匀取本色内部行。按预定位置，在当前行的该位置中均匀抽一个剩余标号。若下方仍为内部行，就均匀选反色同位置的一条行。若下方是叶，就均匀选该标号在此位置的早期清单中的一行。

每步概率至多 $r^{o(1)}/m$ 或 $r^{o(1)}/D$。内部转移由颜色保证行不同，入叶转移由时间保证行不同。两行至多共有一个标号，所以指定目的行的两步概率至多 $r^{o(1)}/(mD)$。给定中间标号，第二步无需记住来路。各边使用独立随机选择。结合第 2 节的上界即得定理。$\square$

<a id="english"></a>

## English proof

### 1. The last edge only

Assume the density and incidence hypotheses of Note 423 with $N=rm$, $J=rD$, $0<a<1/2$ fixed, $m,D\ge r^a$ and all sizes polynomial in $r$. No initial point degree bound is needed. Order the rows arbitrarily. Distinct rows share at most one label. In a group $\mathcal F$ of $Jr^{-o(1)}$ rows each row has three disjoint positions of size $mr^{-o(1)}$ each. As in Note 426, an active row supplies all its tagged labels, and one available label in each of two distinct matching positions activates a row in the next round.

Fix an integer $H\ge2$, a constant $\delta>0$ and $V$ with $J\le r^V$. Set $b=\lceil V/\delta\rceil$, $v_j=j\delta$. Use the tree in Note 424, with an input row above the root, sampling down and activating up.

**Theorem 1.** There are $v\in\{v_0,\ldots,v_{b-1}\}$ and a subfamily $\mathcal W\subseteq\mathcal F$ of size $Jr^{-o(1)}$ with these properties.

1. The family $\mathcal W$ splits into at most $r^{v+\delta}$ blocks, each of size at most $Jr^{-v}$. Each block has a cutoff. A constant number of seed rows activate the block in constantly many rounds using only rows of $\mathcal F$ at or before the cutoff.
2. For each integer height $2\le h\le H$, there is a common input set of size at least a fixed fraction of $|\mathcal W|$ with uniform input. For each of positions one and two on the edge into the root, there is a tree on $\mathcal W$ satisfying the kernel, independence and support hypotheses of Note 424. Each edge uses a common tagged label. At each internal row the incoming and two outgoing positions are all different.
3. On every edge entering a leaf, the parent row is strictly later than the leaf block cutoff. Given the intermediate label, the leaf distribution depends only on that label and the prescribed position of the edge.

This allows Note 428, Lemma 2, at the leaves while retaining both internal support bounds, including the one using a given parent and one full child.

### 2. Finish the blocking inside smaller time slabs

Set $Z_b=1,t_b=0$ and go backwards by
$$
           Z_{j-1}=(2^H+1)Z_j,\qquad t_{j-1}=t_j+H+1 .
$$
At step $j$ keep a current family $\mathcal A\subseteq\mathcal F$ of size $Jr^{-o(1)}$. Within it any at most $Z_{j-1}$ seeds activate at most $Jr^{-v_{j-1}}$ rows in $t_{j-1}$ rounds. Initially use $\mathcal A=\mathcal F$ and the total row count.

Write $\alpha=|\mathcal A|/J$. Choose $s=r^{o(1)}$ tending to infinity faster than any fixed powers of $\alpha^{-1}$ and the reciprocal relative position sizes. Split $\mathcal A$ into $s$ consecutive slabs as equal in size as possible. Greedily process each slab alone. Whenever at most $Z_j$ seeds can activate at least $Jr^{-v_j}$ unassigned rows in $t_j$ rounds, take all unassigned rows activated by these seeds as a block. Computation can use any row of that slab. Its end is the cutoff.

If the assigned rows cover at least half of $\mathcal A$, take their union as $\mathcal W$ and set $v=v_{j-1}$. The inherited cap bounds block sizes. The lower threshold bounds their number. Otherwise one slab has at least $|\mathcal A|/(2s)$ unassigned rows. Use these as the next $\mathcal A$. Greedy termination gives the new cap since restricting available rows can only hinder activation. The final step succeeds using singletons. The number of steps is fixed, so the relative size stays subpower.

Remember the family $\mathcal A$ entering the successful step. Its cap allows computation throughout $\mathcal A$ with no time order imposed. For any full node fix its descendant leaf blocks. Their recorded seeds activate every possible row at the node simultaneously. With one full child, also take the prescribed parent row as a seed. Its incoming position and the full child's position differ, so all possibilities are again activated simultaneously. At most $2^H Z_j+1$ seeds and $t_j+H$ rounds suffice. This proves both support bounds of Note 424.

### 3. Few occurrences per slab

Let $p=1+a$ and $\kappa=a/(2p)$. A slab has relative size $q\le2\alpha/s$ among the original rows. Delete within it all occurrences of labels of degree above $Dq^\kappa$ in the slab. Over all slabs the loss is
$$
                          O(|\mathcal A|m s^{-c_1})                 \tag{1}
$$
for fixed $c_1>0$. Count degrees using all original entries of the slab rows.

Indeed the bad labels have relative size $w\le q^{1-\kappa}$. Take a small $b_0>0$ with $b_0<(1-\kappa)a/p$ and $b_0(p+1)<a/4$. Rows containing fewer than $m q^{b_0}$ bad labels contribute at most $Jm q^{1+b_0}$. Since $q^{b_0}\ge w^{a/p}$, the density hypothesis bounds the other row count by $J q^{p(1-\kappa)-b_0(p+1)}\le J q^{1+a/4}$. Summing gives (1). Also delete labels of global degree above $Ds$. They have relative size at most $1/s$. The same argument with threshold $s^{-b_0}$ costs $O(Jm s^{-c_2})$ for some $c_2>0$ and ensures the degree bound of Note 423. Retain original denominators under deletions.

### 4. Reserve an early list for the leaves

In the surviving positions of $\mathcal W$ reserve the first
$$
                         d=\lfloor D s^{-\kappa/2}\rfloor
$$
occurrences of each tagged label, or all if fewer. These lists will supply the leaf rows. Do not use these entries internally or on input rows. Also exclude from internal use all remaining occurrences of that tagged label in the slab containing the last reserved occurrence. Each internal use is now strictly later than the end of every slab used by its list. Excluding reserved entries and the last slab costs at most $3N(d+D(2/s)^\kappa)$ internal occurrences by Section 3.

As in Note 426, discard rows missing at least half of a position. Iteratively peel all internal occurrences of tagged labels of degree below $d$ and remove rows retaining less than a quarter of any original position. Peeling costs at most $3Nd$ occurrences in total. Each row removed in this iteration required earlier deletions of at least a quarter of its shortest original position. By (1) and our choice of $s$ only $o(|\mathcal W|)$ internal rows are lost overall. Keep the reserved lists unchanged. Every tagged label still used has exactly $d$ leaf choices.

Independently color the remaining internal rows with two fair colors. We may ensure each color has at least a third of the rows and of every remaining tagged degree by binomial tails and $d\ge r^{a-o(1)}$. Sample uniformly from one fixed input color. Choose a uniform surviving label in the prescribed position of the current row. For an internal child choose a uniform opposite-color row using that label in that position. For a leaf choose uniformly from its reserved list.

Step probabilities are at most $r^{o(1)}/m$ and $r^{o(1)}/D$. End rows differ by color or by time, and share at most one label, giving two-step probabilities at most $r^{o(1)}/(mD)$ for any specified destination. The second step needs no knowledge of the starting row. Use independent choices on the edges. This and Section 2 prove the theorem. $\square$
