# 399　连线、求交交替时，叶位重合能省下三分之二的选行次数

2026-12-17 · [English proof](#english) · [二阶矩抽样](355_two_sources_of_savings_in_binary_recovery_trees.md#sample) · [连线与求交的误差](398_stable_join_and_intersection_at_local_horizontal_radii.md#meet)

<a id="main"></a>

## 1　局部证明树

取一个标号块。块内每行至多含 $c$ 个标号，任意两行在块中至多共有一个标号。给定一个根标号，用以下交替规则建一棵证明树。

* 根是点结点。每个非叶点结点有两个有序的行孩子，都经过该点。每个孩子有恰好 $h$ 个选择，两份清单不交，且都排除该点的父行。
* 每个行结点有两个不同的点孩子，均在本行内，且不同于上方父点。给定行及从根至该行的路径，这两个点确定。
* 所有选择清单只依赖到当前点的路径。每次选行独立均匀抽取清单中的一项。经过 $t$ 层行结点后到达 $l=4^t$ 个叶位，全是点。$t\ge1$。

树的不同分支可以使用同一标号或同一行。所有条件只在指定的相邻位置约束。

**引理 1。** 设 $h\ge c$。任意指定 $k\ge1$ 个不同叶位以及各自的标号，全部吻合的概率至多
$$
                (c/h)^{(2/3)(k-\mathbf 1_{k\ge l/2})}.            \tag{1}
$$
允许清单按目标变化，不需要对整块固定一份树。

<a id="count"></a>

## 2　为什么一个未指定的分支有时也能用上

称下方叶位全部被指定的结点为满，含指定叶位本身。每个满结点的身份由下方指定数据唯一确定，或者没有相容填法。事实上两个不同的点决定至多一行，两条不同行决定至多一个公共点。先算出这些身份。其余部分从上往下数填法。以下每种行结点的候选数都从 $h$ 降到至多 $c$。

1. 满行本身只有一个候选。
2. 行的一个点孩子为满。此时父点已知，与这个点孩子不同，故行也唯一。
3. 行的一个行孙子为满。父点 $u$ 已知，满行孙子 $A$ 已知。当前行必须通过 $u$ 和 $A$ 上的某个其他点。这一点至多有 $c$ 种选择，每种至多决定一行。

一个行结点至多计算一次节省。为数清节省的次数，取极大满子树。若根为点且有 $b$ 个叶位，内部恰有 $2(b-1)/3$ 个行结点。若根为行，则有 $(2b-1)/3$ 个行结点。这两式可由一层四分递推得到。因此相对每个叶位收取 $2/3$ 的目标，极大满点子树尚缺 $2/3$，极大满行子树尚缺 $1/3$。

将缺额送给上方最近的行祖先。它必为非满行，且符合第 2 或第 3 种规则。每个非满行的两个点孩子中，至多一个是满点。每个非满点孩子又至多带一个满行孩子。所以一个非满行收到的缺额至多为 $2/3+1/3=1$。没有行祖先的缺额只能来自整树为满或根的一个满行孩子，此时 $k\ge l/2$，总缺额至多 $2/3$。这就证明了 (1)，因为每个完整填法的概率都是 $h$ 的负的行结点数次幂。$\square$

<a id="sample"></a>

## 3　从一个块的少数种子出发

**定理 2。** 令 $m\to\infty$，有至多 $m^{O(1)}$ 个目标，分处至多 $m^{O(1)}$ 个块，每份证明只用本块标号。设各块的证明满足
$$
                   h\ge m^{1-o(1)},\qquad c\le m^{o(1)}.
$$
给定固定 $0<\xi<1/3$，若各目标均有上述规则构造的树，深度参数 $t$ 为满足 $2/(3\cdot 4^t)<\xi/4$ 的固定正整数，则每块至多取
$$
                     |{\rm block}|\,m^{-2/3+\xi}                  \tag{2}
$$
个种子标号，可以同时使所有目标都有一份叶标号全在种子内的证明。选取种子完全不需要各目标的推导路径互相独立。

**证明。** 每个叶位分别以概率 $\pi=m^{-2/3+3\xi/4}$ 独立抽取块中各标号，最后取并。对一份随机证明，把它的叶位全命中的指示量除以 $\pi^l$，再对证明分布求平均得 $Z$。于是 $\mathbb E Z=1$。对第二矩取两份独立证明，在同一叶位重复同一标号时多出一个 $\pi^{-1}$ 因子。固定第一份，按 $\pi^{-1}=1+(\pi^{-1}-1)$ 展开。指定 $k$ 个重复的贡献至多为
$$
                 \pi^{-k}(c/h)^{(2/3)(k-\mathbf 1_{k\ge l/2})}
                       \le m^{-k\xi/8}.
$$
这里 $k\ge l/2$ 时每个重复所摊的指数损失至多 $4/(3l)<\xi/2$。故 $\mathbb E Z^2\le(1+m^{-\xi/8})^l=1+o(1)$，每个目标的成功概率趋于一。对每块独立重复 $O(\log m)$ 次取并，块内所有目标以概率趋于一同时成功。该块的期望成本至多 $O(l\log m)\pi |{\rm block}|$，为 (2) 的低阶量，故可按块分别选取成功且不超支的实现。$\square$

<a id="english"></a>

## English proof

Within one block each row has at most $c$ labels, and two rows share at most one label. Start at a fixed point node. Each internal point has two ordered row children through it, independently chosen from disjoint lists of size $h$ excluding the parent row. A row has two distinct point children on it, both different from its parent point. Lists and deterministic point choices may depend on the path from the root. After $t$ row levels there are $l=4^t$ point leaves. Repetitions in separate branches are allowed.

**Coincidence bound.** For $h\ge c$, prescribing labels at any $k\ge1$ leaf positions has probability at most (1). Call a node full if all its descendant leaves are prescribed. Its identity is forced from below, since two distinct points determine at most one row and two distinct rows at most one point. Then count the possibilities downwards. A full row or a row with a full point child has at most one choice. A row with a full row grandchild has at most $c$ choices, since it must pass through the given parent point and another point on the prescribed grandchild row.

A maximal full subtree with $b$ leaves contains $2(b-1)/3$ rows if rooted at a point and $(2b-1)/3$ if rooted at a row. Its deficit relative to $2b/3$ is respectively $2/3$ or $1/3$. Charge this to the nearest strict row ancestor. Such an ancestor is nonfull and saves one choice up to the factor $c$. It has at most one full point child, and each nonfull point child has at most one full row child. Its total charge is at most one. A missing row ancestor occurs only for the whole tree or a full row child of the root. This costs at most $2/3$ in total, and requires $k\ge l/2$. Since all fillings have equal probability, (1) follows.

**Sampling.** Suppose $h\ge m^{1-o(1)}$, $c\le m^{o(1)}$, with polynomially many targets and blocks. For fixed $0<\xi<1/3$, choose fixed $t$ with $2/(3l)<\xi/4$. Independently at each leaf position, sample each label with probability $\pi=m^{-2/3+3\xi/4}$. Average the success indicator divided by $\pi^l$ over the proof distribution. The resulting variable has mean one. In its second moment, a coincidence of the same label in the same position between independent proofs incurs a factor $\pi^{-1}$. Expand these factors around one, conditioning on the first proof. A specified set of $k$ coincidences contributes at most the expression in Section 3 above, bounded by $m^{-k\xi/8}$ by (1), since the extra loss per coincidence when $k\ge l/2$ is at most $4/(3l)<\xi/2$. The second moment is $1+o(1)$. Repeating $O(\log m)$ times and taking the union gives simultaneous success within a block with probability tending to one. The expected union size is little-oh of (2), so one may choose a successful realization within that budget separately in each block. $\square$
