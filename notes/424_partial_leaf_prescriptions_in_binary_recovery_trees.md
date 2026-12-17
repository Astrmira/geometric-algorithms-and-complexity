# 424　二叉恢复树中只指定部分叶位，仍可逐步压低概率

2026-12-18 · [English proof](#english) · [带权转移](423_weighted_transitions_across_a_geometric_incidence_table.md#kernel) · [六层计算](425_a_six_level_bound_for_every_leaf_pattern.md#main) · [整行分块](426_activating_line_blocks_by_alternating_incidence_steps.md#main)

<a id="main"></a>

## 1　叶子给的是行块

用 423 的假设。给定一批可用行，每条可用行属于唯一一个块，块大小至多 $Jr^{-v+o(1)}$，其中 $v\ge0$ 有界。取一棵固定高度的满二叉树，根上方另有一条输入行。给定上方行，先选该行中的点，再选经过该点的另一条行，作为下一结点。**入根也做一次这样的两步转移。** 每一步只用关联，各项转移概率至多 $r^{o(1)}/d_U$，$U$ 是出发部。行到行每个指定结果的概率另要求至多 $r^{o(1)}/(mD)$。若不同行至多共有一个标号即自动成立。

树中各边的规则可不同，但只依赖所处边和本步出发状态。给定结点行以后，两棵子树独立。最上方输入行按任意单行概率至多 $r^{o(1)}/J$ 的分布抽取。各层的行与点边缘分布分别仍至多 $r^{o(1)}/J$ 与 $r^{o(1)}/N$，由度数上界逐步相加即可。

指定部分叶位，记其集合为掩码，在这些位置逐个指定块号，记整份结果为 $\gamma$。一个结点的全部后代叶位都指定时称为满，指定叶子自身也算满。要求对每种指定都有两条性质。

* 满结点可能取的行至多 $Jr^{-v+o(1)}$ 条。这里不指定其上方行。
* 结点有一个满孩子时，给定上方行，该结点可能取的行至多 $Jr^{-v+o(1)}$ 条。只用满孩子所带的指定和上方行就应成立。

两个上界均指仅考虑所说的子树和局部转移时的可能性。第二条不要求把另一棵子树也指定。下文只对能实际发生的指定计数。

<a id="message"></a>

## 2　同一批路径同时服务全部掩码

令 $F(s)=s-T(T(s))$ 用 423 式 (5)，$G=\max(0,v-1+a)$。在每个结点计算 $(c,z)$。空掩码给 $(0,0)$。指定叶子在转移前取 $C=0,s=v$。内部结点先合并孩子，
$$
  C=c_1+c_2,\qquad
  s=\begin{cases} v,&\text{满},\\
            \max(z_1,z_2),&\text{非满}.\end{cases}                     \tag{1}
$$
再计从上方行入本结点的转移。定义
$$
 b=\begin{cases}
   \max(F(s),G),&\text{本结点满或有满孩子},\\
   F(s),&\text{其他情形},
 \end{cases}
 \qquad c=C+b,\qquad z=\max(0,s-b).                                 \tag{2}
$$

**定理 1。** 可删去总概率 $o(1)$ 的完整推导，使每个掩码、每份块号结果、每条固定输入行，余下推导中符合指定的条件概率至多
$$
                           r^{-c_{\rm root}+o(1)}.                  \tag{3}
$$
此处概率在固定输入行后用原转移计算，已删推导的质量取零。若只保留删后质量至少一半的输入行，再归一化，(3) 也成立。损失的输入行总概率是 $o(1)$。

**证明。** 固定一个掩码，暂不固定各指定叶的块号。自下而上，对每个结点只在它下方及其入边内作删除。给定上方行，记这部分推导中产生某一局部结果的剩余概率为 $g_\gamma$。维持
$$
        \|g_\gamma\|_\infty\le r^{-c+o(1)},\qquad
        \langle g_\gamma\rangle\le r^{-c-z+o(1)},\qquad
        \sum_\gamma g_\gamma\le1.                                  \tag{4}
$$
平均取全体 $J$ 行，不可用行上延零。

在做入边之前，叶子用块的指示函数。内部结点在给定自身行时将两孩子的概率函数相乘。两树的删除均只看各自的随机选择及共同出发状态，故可相乘。上确界用两个上确界，平均用一个平均和另一个上确界，任选较强的一边。满结点直接用支撑大小。于是得到上确界 $r^{-C+o(1)}$、平均 $r^{-C-s+o(1)}$，在每个状态上各结果的和至多一。

沿入边反向传函数，两次使用 423 定理 2，得到 $F(s)$ 的上确界节省，平均不增超过亚幂倍。如适用任意一条可能行数上界，还可把转移前上确界乘
$$
                  \min\{1,r^{o(1)}Jr^{-v}/(mD)\}\le r^{-G+o(1)}.
$$
这里 $J/D=r$ 且 $m\ge r^a$。两者取好，平均再与新上确界取小，即为 (2)、(4)。

每次带权删除可以直接执行在路径上。给定一步的出发状态、到达状态和下方叶位的块号结果，若该三元组在 423 中被删，就排除该次推导。该处**对全部结果求和**的均匀平均损失乘以边缘分布与均匀分布之比上界，仍是 $o(1)$。树高固定，按 423 的办法选容差即可。上一层的删除可以看下方结果，却不需要先改变下一层的抽样分布。

最后对所有掩码分别从原树如此构造，取各自删去事件的并。掩码数只依赖固定树高。对一份掩码，最后的剩余质量不超过其单独分析时的质量，故同时有 (3)。用 Markov 不等式得最后一项。$\square$

<a id="sample"></a>

## 3　从概率到少量块

设树有 $l$ 叶，块数至多 $r^{v+\delta}$。若对每个非空掩码，指定 $k$ 个叶位时都有
$$
                         c_{\rm root}\ge k(v-a+4\delta),             \tag{5}
$$
其中 $\delta>0$ 固定，则对任意保留输入行，以
$$
                       \pi=\min(1,r^{a-v-2\delta})
$$
在每个叶位独立抽取各个块，概率趋于一能找到一份推导使全部叶子都落入相应位置的入选块。期望选块数至多 $l r^{a-\delta}$。允许把各叶位所选块最后合并使用。

事实上 $\pi=1$ 时直接成立。否则固定输入行，在所保留的归一化分布上平均“全部入选”的指示量再除以 $\pi^l$，得均值一的 $Z$。如 [355 第 3 节](355_two_sources_of_savings_in_binary_recovery_trees.md#sample)，两份独立推导每个重合叶位带来 $\pi^{-1}=1+(\pi^{-1}-1)$。展开并固定第一份推导后，第二份在一份 $k$ 位指定上重合的概率由 (3)、(5) 控制。所以
$$
            \mathbb E Z^2\le 1+
              \sum_{k=1}^l\binom lk r^{-2k\delta+o(1)}=1+o(1).
$$
这里必须对每个非空掩码有界。只估整棵树的全部叶位同时重合并不足以推出此结论。

<a id="english"></a>

## English proof

### 1. The tree experiment

Use the assumptions of Note 423. Available rows have unique blocks of size at most $Jr^{-v+o(1)}$, with $v\ge0$ bounded. A fixed-height full binary tree has an extra input row above its root. On every edge, including the one into the root, pass from a row to a label to another row along incidences. Each step has entries at most $r^{o(1)}/d_U$ from part $U$. Require the two-step probability of a specified row to be at most $r^{o(1)}/(mD)$, automatic for distinct rows sharing at most one label. The kernels may depend on the edge. Given the current state, the two child experiments are independent and use no earlier history. Start with any input distribution bounded by $r^{o(1)}/J$ pointwise. The degree bounds give marginals at most a subpower times uniform throughout.

A mask specifies some leaves, and an outcome gives one block at each specified position. A node is full if all leaves below it are specified, including the node itself for a leaf. Assume two support bounds of $Jr^{-v+o(1)}$ rows each. The first applies to a full node using just its subtree prescription. The second applies to a node with a full child given the incoming row and the prescription of just that child. The other child can remain unspecified.

### 2. Common deletion

Let $F(s)=s-T(T(s))$ and $G=\max(0,v-1+a)$. Empty masks return $(0,0)$. A specified leaf begins with $(C,s)=(0,v)$. An internal node adds its two child costs into $C$, with $s=v$ at a full node and $s=\max(z_1,z_2)$ otherwise. Put $b=F(s)$, increasing it to $\max(F(s),G)$ if the node is full or has a full child. Return
$$
                       c=C+b,\qquad z=\max(0,s-b).
$$
After deleting a common event of probability $o(1)$, each fixed input row gives every prescribed outcome of every mask remaining probability at most $r^{-c_{\rm root}+o(1)}$ under the original law. All but $o(1)$ of input mass has survival probability at least one half, so we may also normalize there.

For one mask work from the leaves up with all its outcomes at once. Each subtree including its incoming edge returns, as a function of the incoming row, a surviving probability for each local outcome. Its supremum is at most $r^{-c+o(1)}$, its mean over all $J$ rows at most $r^{-c-z+o(1)}$, and the sum over outcomes at most one pointwise. Extend by zero outside the domain. Before the incoming edge, take a block indicator at a leaf and the product of the two child functions otherwise. Child deletions are local to their experiments given the shared starting row, so the product is exact. For the mean use either mean times the other supremum, or the support bound at a full node. This gives the same estimates with $C,s$ in place of $c,z$.

Apply Note 423 twice, moving functions against the incoming walk. This saves $F(s)$ in the supremum without increasing the mean by more than a subpower. Where a support bound applies, the conditional number of choices also gives the multiplier
$$
          \min(1,r^{o(1)}Jr^{-v}/(mD))\le r^{-G+o(1)}
$$
since $J=rD$ and $m\ge r^a$. Take the better bound, and bound the mean also by the resulting supremum. These are exactly the claimed updates.

Delete a history if the step and its local outcome form a triple removed by Note 423. The uniform mean loss summed over outcomes multiplied by the maximum marginal-to-uniform ratio is still $o(1)$. Choose tolerances successively from the bottom, using the fixed height. For each mask perform this argument separately on the original tree, then take the union of deleted events. There are constantly many masks as $r$ varies. Each surviving mass can only decrease. Markov's inequality gives the assertion on normalization.

### 3. Sampling

Suppose there are $l$ leaves and at most $r^{v+\delta}$ blocks, with fixed $\delta>0$. Assume for every nonempty mask of size $k$ that $c_{\rm root}\ge k(v-a+4\delta)$. Independently for each position and block, select it with probability $\pi=\min(1,r^{a-v-2\delta})$. The expected count is at most $l r^{a-\delta}$.

For a fixed input of survival probability at least one half, the normalized law has a witness using only the selected blocks with probability $1-o(1)$ over the selections. Indeed, if $\pi<1$, average the all-selected indicator against this law and divide by $\pi^l$. The result has mean one. In its second moment two independent histories pay $\pi^{-1}=1+(\pi^{-1}-1)$ per matching position. Expand, condition on the first history, and use the mask bounds for the second. The second moment is at most $1+\sum_{k=1}^l\binom lk r^{-2k\delta+o(1)}=1+o(1)$. This requires the partial masks as well as full coincidence.
