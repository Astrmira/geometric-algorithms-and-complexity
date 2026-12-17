# 355　二叉恢复树中的两项独立计数

2026-12-17 · [English proof](#english) · [单块叶位](299_three_roles_in_bounded_depth_recovery.md#sample) · [应用](356_recovery_with_many_block_choices_at_each_position.md#main)

<a id="main"></a>

## 1　叶位选块与内部选行

考虑深度 $t\ge1$ 的有序满二叉树，$l=2^t$ 个叶位。固定根的额外输入。内部结点填行，叶位填块。先从有限个不同的内部行填法中均匀抽取一种，称为骨架。骨架给定后，各叶位独立地抽取一个与父行相容的块。得到的每份证明，只要所有叶块可用就能恢复目标。

设 $r\to\infty$，$d,m\ge1$，$\sigma>0$。对某个固定层数 $i$，每个块属于 $1,\ldots,i$ 中的一层。作如下假设。

1. 骨架总数至少 $d(md)^{l-2}r^{-\sigma(l-2)}$。根至多 $d$ 种填法，给定父行时每个内部孩子至多 $md$ 种。这些都是**行身份**的计数。
2. 给定任一内部结点的两个邻居时，该结点行至多有 $h_j$ 种填法。根的额外输入也可作为邻居。若这两个邻居中有叶块，取其中最早的层 $j$，否则取 $j=i$。对块只要求存在相容的叶位选择，不必指定交叠标号。
3. 给定骨架后，任一叶位选中某个指定的第 $j$ 层块的概率至多 $q_j$。取
   $$
        1\ge g_1\ge \cdots\ge g_i>0,\qquad
        g_j\ge\min(1,h_j/(md)).
   $$

**引理 1。** 指定 $k\ge1$ 个叶位及各自一个具体的块，层号为 $j_b$。令 $k'$ 为其中 $g_{j_b}<1$ 的个数。全部符合的概率至多
$$
    r^{\sigma(l-2)}
    \left(\prod_{b=1}^k q_{j_b}g_{j_b}\right)
    \begin{cases}
        1,& k'<l/2,\\
        m/g_i,& k'\ge l/2 .
    \end{cases}                                                    \tag{1}
$$

第一项 $q_j$ 来自给定行后可选许多块。第二项 $g_j$ 来自给定块后允许的行可能很少。两者可以相乘，即使只有部分层满足 $h_j<md$。

## 2　证明

给定骨架，叶位条件先给出 $\prod_b q_{j_b}$。同时，只要一个指定的块不相容，条件概率即为零。余下只需数允许这 $k'$ 个指定块的骨架，其他叶位的相容性全部放宽。$k'=0$ 时已经足够。

只把这 $k'$ 个叶位视为指定。下方全部叶位都被指定的结点称为满结点，含指定叶本身。先自下而上填满的内部结点，再自上而下填其余内部结点。每个满的内部结点都有两个已知孩子。每个有满孩子的非满结点有已知的父行或根输入，另有一个已知孩子。两类结点都可用假设 2。每次用到叶块时，它属于保留的指定，故 $g_j<1$。没有直接用到叶块时，$g_i<1$ 也成立。

按根 $d$、非根内部结点 $md$ 作基准。改用假设 2 的非根代价比至多 $g_j$。若直接用到叶块，把这个因子配给所用叶块中层数最早的一个。每个叶位只会在父结点处用一次，未指定配对的其余因子均至多 $g_i$。

若 $0<k'<l$，极大满子树有 $c$ 棵，共 $k'-c$ 个满的内部结点，另有 $c$ 个互异的非满父结点。若根未计入，则共 $k'$ 个因子，按上述配对后用 $g_i\le g_{j_b}$ 补足即可。若根被计入就保留其原价，少一个因子，此时 $k'\ge l/2$，损失至多 $1/g_i$。若 $k'=l$，有 $l-1$ 个内部结点，根由 $d$ 改成 $h_j$ 的代价比至多 $m g_j$，总损失至多 $m/g_i$。最后基准数除以骨架总数至多为 $r^{\sigma(l-2)}$，得到 (1)。$\square$

<a id="sample"></a>

## 3　按证明的实际概率加权

固定 $\xi>0$，取 $m/g_i\le r^{\xi l/2}$，$\sigma l<\xi$。每个叶位独立抽块，每个第 $j$ 层块独立地以概率
$$
                      \pi_j=\min(1,r^{3\xi}q_jg_j)                 \tag{2}
$$
选取。可以删去从未有正概率的块。则以 $1-o(1)$ 的概率有一个证明的所有叶块都被选中。

确实，对随机证明 $\omega$，取其全部叶位已选中的指示量，除以给定 $\omega$ 时该事件的概率，再按证明分布取平均，记为 $Z$。有 $\mathbb E Z=1$。用两份独立证明展开 $\mathbb E Z^2$，在同一叶位两者选中同一块时获得因子 $\pi_j^{-1}$。固定第一份证明，把这些因子写成 $1+(\pi_j^{-1}-1)$ 并展开。只需处理 $\pi_j<1$ 的叶位。由 (1)，指定 $k$ 个这样的重合，第二份证明相符的概率至多为
$$
                 r^{2\xi k}\prod_{b=1}^k q_{j_b}g_{j_b}.
$$
当有额外损失时用 $k\ge k'\ge l/2$。因此 $\mathbb E Z^2\le(1+r^{-\xi})^l=1+o(1)$，证毕。这里 $l$ 固定。独立重复 $O(\log r)$ 次便可对多项式多个目标同时成功，期望使用的块数至多为各层块数乘 $\pi_j$ 之和的 $O(l\log r)$ 倍。

<a id="english"></a>

## English proof

Take an ordered complete binary tree of depth $t$ with $l=2^t$ leaf slots and a fixed extra input at the root. Sample an assignment of rows to internal nodes uniformly from a finite family of distinct assignments. Call it the skeleton. Given the skeleton, independently sample a compatible block at each leaf slot. Availability of all the sampled blocks suffices to recover the target.

Assume there are at least $d(md)^{l-2}r^{-\sigma(l-2)}$ skeletons. There are at most $d$ choices for the root and at most $md$ for an internal child given its parent row. Fixing any two neighbors of an internal node allows at most $h_j$ rows there, where the extra input counts as a neighbor of the root. Here $j$ is the earliest level among the given leaf blocks, or the last level $i$ if there is no such block. Only compatibility with the block is prescribed. Given the skeleton, the probability of a specified level $j$ block at a given slot is at most $q_j$. Suppose $1\ge g_1\ge\cdots\ge g_i>0$ with $g_j\ge\min(1,h_j/(md))$.

For $k$ prescribed slots and their blocks, first extract $\prod_b q_{j_b}$ by conditional independence. The conditional probability vanishes for incompatible assignments. When counting skeletons, keep just the $k'$ compatibility requirements with $g_{j_b}<1$. If $k'=0$ this proves (1).

Call a node full if all its descendant leaves are prescribed under these remaining requirements, including a prescribed leaf itself. Fill full internal nodes from the bottom up, then the other internal nodes from the top down. Every full internal node has two known children. Every nonfull node with a full child has that child and the parent or the extra input already known. At each such node the two-neighbor bound applies with $g_j<1$. Relative to costs $d$ at the root and $md$ at each other internal node, the nonroot ratio is at most $g_j$. If a leaf block was used directly, assign the factor to the earliest such block. These assignments are disjoint, as a leaf is used directly only at its parent. All remaining factors are at most $g_i$.

If $0<k'<l$, the $c$ maximal full subtrees have $k'-c$ internal nodes and $c$ distinct nonfull parents. If none of these counted nodes is the root, the resulting $k'$ factors can be matched to the $k'$ leaves, using $g_i\le g_{j_b}$ to finish. If the root is counted, keep its original cost. One factor is lost, costing at most $1/g_i$, and $k'\ge l/2$. When $k'=l$, the $l-1$ internal nodes include the root at ratio at most $m g_j$. This loses at most $m/g_i$ in total. The product of baseline costs divided by the number of skeletons is at most $r^{\sigma(l-2)}$. This proves (1).

For fixed $\xi>0$, assume $m/g_i\le r^{\xi l/2}$ and $\sigma l<\xi$. Select blocks independently at each leaf slot and independently across blocks with probabilities (2). Discard unused blocks. Average the indicator of selection of every block of a proof, divided by its conditional selection probability, over the proof distribution. The resulting random variable $Z$ has mean one. For two independent proofs the second moment gets a factor $\pi_j^{-1}$ at each slot where they agree on a level $j$ block. Fix the first proof and expand these factors as $1+(\pi_j^{-1}-1)$. Only slots with $\pi_j<1$ contribute to nonconstant terms. For any $k$ such prescribed coincidences, (1) bounds their probability by $r^{2\xi k}\prod_b q_{j_b}g_{j_b}$, since any extra loss requires $k\ge k'\ge l/2$. Thus $\mathbb E Z^2\le(1+r^{-\xi})^l=1+o(1)$ for fixed $l$. A proof is available with probability tending to one. Taking $O(\log r)$ independent repetitions suffices for polynomially many targets, with expected block count bounded by $O(l\log r)$ times the sum of the block sampling probabilities. $\square$
