# 1932　种子预算为行长的略高一次幂时，所需轮数精确到加法常数

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [早段](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#main) · [地址下界](1931_a_power_cost_for_using_only_a_few_addresses_per_point.md#linear) · [指定叶位](424_partial_leaf_prescriptions_in_binary_recovery_trees.md#sample) · [有限核验](../experiments/handbook_20261223/layer_readings_interpolation_masks_and_address_sampling.py) · [English proof](#english)

<a id="main"></a>

## 1　确定性下界与随机上界

在 [1929](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#main) 的假设下，用该文的早行族 $\mathcal E$。种子为第零轮，每轮由两个已知的相异点激活整行。固定 $0<\epsilon<1$。用至多 $m^{1+\epsilon}$ 条行作种子，以下两个界对固定非负整数 $t$ 成立。

* 若 $2^t\epsilon<1/3$，则 $t$ 轮最多激活 $m^{5-\sigma}$ 条早行，$\sigma=\sigma(t,\epsilon)>0$。
* 若 $2^t\epsilon>4$，则均匀无放回抽 $\lfloor m^{1+\epsilon}\rfloor$ 条早行，以趋于一的概率在 $t$ 轮内激活 $1-o(1)$ 比例的早行。

特别地，给定任意固定正比例且小于一的覆盖目标，先固定 $\epsilon$ 再使 $m$ 增长，最少轮数为
$$
                         \boxed{\ \log_2(1/\epsilon)+O(1).\ }       \tag{1}
$$
加法常数绝对。随机上界还给出一类有额外要求的恢复树的精确阈值，见第 3 节。

**下界。** 若能激活 $m^{5+o(1)}$ 行，则其点集有 $m^{5+o(1)}$ 个点。每个点选一次最早的恢复，像 [1929 第 5 节](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#threshold) 那样作纵向估计。一个地址存一条种子行的两个真实高度。每点的恢复树展开后至多 $2^t$ 片叶，故只用 $d=2^t$ 个地址。各点的线性系数可按固定树同时清分母，满足 [1931 式 (3)](1931_a_power_cost_for_using_only_a_few_addresses_per_point.md#linear) 的全部条件，该式要求 $\epsilon\ge1/(3\cdot2^t)$。沿最优覆盖反例子列作此论证即有固定的 $\sigma$。

<a id="tree"></a>

## 2　通过同一点的两条已知行不算一次有效合并

只看 [1929 第 3 项](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#main) 的剩余行 $\mathcal E_*$。令 $k=2^t$。以指定早行为根，每个内部结点选两个不同点，通过各点分别转到一条子行。取深度恰为 $t$ 的有序满二叉树。在非根内部结点，通向父亲的点还须不同于通向孩子的两个点。全树的行互异。

除 $o(|\mathcal E|)$ 个根外，有 $\ge m^{4k-4-o(1)}$ 份这样的树。确实如 [1928 第 2 节](1928_a_fourth_power_seed_bound_and_sparse_closures_near_equality.md#one) 剥到两边最小度 $m^{1-o(1)}$，只损失 $o(|\mathcal E|)$ 条行。按父先子后依次选择，每条边有 $m^{2-o(1)}$ 种选择，排除固定个已用行、点不改变指数。共有 $2k-2$ 条边。

在这些树中逐步均匀抽取，每个指定子行的条件概率至多 $m^{-2+o(1)}$，因为不同行至多共一点。任意预给 $l>0$ 个叶位的具体行，其同时符合的概率至多
$$
                             m^{-(4-4/k)l+o(1)}.                    \tag{2}
$$
证明如下。将指定叶分成极大满子树。每棵含 $b$ 个指定叶的满子树，其 $2b-1$ 个位置均在由给定叶行激活至多 $t$ 轮得到的行集中。由剩余行性质，所有候选只有 $m^{o(1)}$ 条。故除整树全指定外，每个这样的位置，包括子树根的入边，都能收足两次幂的概率节省。

每个极大满子树的父结点各不相同。只要该父结点不是整树根，就可再计它的入边。的确，暴露到这个父结点时，其上方行已知，另有满孩子的至多 $m^{o(1)}$ 条候选行。上方行和满孩子在该父结点用的是不同的点，从两条行就能激活该父结点。因此父结点也只有 $m^{o(1)}$ 个候选。按暴露顺序将每步这一必要条件的概率上界相乘即可，无需给定下方事件成立。

若有 $u$ 棵极大满子树且整树未满，共计入 $2l-u$ 个子树位置及至少 $u-1$ 个父结点位置。只有一棵是根孩子时可能少一个，此时 $l\ge k/2$。故计入的边数至少为 $(2-2/k)l$。若整树全指定，根不给节省，但其余 $2k-2$ 个位置都算。即得 (2)。

<a id="threshold"></a>

## 3　随机抽样的两侧

令每条早行独立以概率 $p=m^{1+\epsilon}/(2|\mathcal E|)$ 入样。对保留根，记 $X$ 为随机树全部叶行入样的条件概率，给定样本后只对树平均。叶行互异，$\mathbb E X=p^k$。独立抽两份树，固定第一份，展开公共叶行数带来的因子。由 (2)，
$$
 \frac{\mathbb E X^2}{(\mathbb E X)^2}
    \le 1+\sum_{l=1}^k\binom kl k^l p^{-l}m^{-(4-4/k)l+o(1)}
    =1+o(1) \qquad(\epsilon>4/k).
$$
因此每个保留根都以趋于一的概率有可用树，且误差一致。按根平均，再用 Markov 不等式，未覆盖比例依概率趋于零。入样行数以趋于一的概率不超过预算。用随机排列的首段耦合，补到固定预算，结论保持。

反方向，若只计第 2 节那种全树行互异的恢复树，则 $\epsilon<4/k$ 时随机样本以趋于一的概率只覆盖 $o(1)$ 比例的根。任一根的树数至多 $m^{4k-4+o(1)}$，无放回抽样包含指定 $k$ 条相异叶行的概率至多 $m^{(-4+\epsilon)k+o(1)}$。相乘趋零。这个反向计数不包括一般恢复中的重复使用，故第 1 节对任意种子的下界另用读数证明。$\square$

---

<a id="english"></a>

## The round count up to an additive constant when the seed exponent is just above one

Assume [1929](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#english) and use its early family $\mathcal E$. Seeds are available at round zero. Two distinct known points activate their whole row in the next round. Fix $0<\epsilon<1$ and a nonnegative integer $t$.

* If $2^t\epsilon<1/3$, any $m^{1+\epsilon}$ or fewer seed rows activate at most $m^{5-\sigma}$ early rows in $t$ rounds for some $\sigma(t,\epsilon)>0$.
* If $2^t\epsilon>4$, a uniform sample of $\lfloor m^{1+\epsilon}\rfloor$ early rows without replacement activates a $1-o(1)$ fraction in $t$ rounds with probability tending to one.

Thus for any fixed target fraction strictly between zero and one, fixing $\epsilon$ before taking $m$ large, the minimum round count is (1) with absolute additive constant.

**Lower bound.** Activating $m^{5+o(1)}$ rows would cover $m^{5+o(1)}$ points. Fix a first derivation per point and estimate its ordinate as in Section 5 of [1929](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#english). One address stores the two true ordinates for one seed row. Unfolding the derivation gives at most $2^t$ leaves. The linear coefficients admit common denominators for each point with the required fixed-tree bounds. Apply [1931, (3)](1931_a_power_cost_for_using_only_a_few_addresses_per_point.md#english) with $d=2^t$ to get $\epsilon\ge1/(3\cdot 2^t)$. Taking a violating subsequence of best coverages gives the asserted fixed power loss.

### Exposing the tree

Use only the remaining rows $\mathcal E_*$ of property 3 in 1929. Put $k=2^t$. Use an ordered complete binary tree of depth $t$ rooted at a given row. At each internal node choose two distinct points and proceed through them to its two children. At a nonroot internal node the incoming point must be different from both outgoing ones. All rows in the tree must be distinct.

All but $o(|\mathcal E|)$ roots have at least $m^{4k-4-o(1)}$ such trees. Peel to minimum degree $m^{1-o(1)}$ on both sides as in [1928](1928_a_fourth_power_seed_bound_and_sparse_closures_near_equality.md#english), losing only $o(|\mathcal E|)$ rows. Expose parents before children. Each of the $2k-2$ edges has $m^{2-o(1)}$ choices even after avoiding a fixed number of previously used rows and points.

Sampling uniformly at each step gives conditional probability at most $m^{-2+o(1)}$ for any given child row by uniqueness of the common point. Prescribing any $l>0$ leaf positions and their rows has probability at most (2). Indeed partition the prescribed leaves into maximal full subtrees. A subtree with $b$ such leaves has all $2b-1$ positions in the set reached from those leaves in at most $t$ rounds. By the remaining-row property each position has only $m^{o(1)}$ choices. Unless the whole tree is full, every such position, including the incoming edge of the subtree root, saves two powers.

The parents of the maximal full subtrees are distinct. When such a parent is not the tree root, we can also count its incoming edge. At exposure its parent row is already known, and the full child has at most $m^{o(1)}$ candidates. These two rows meet the row being exposed at distinct points. Hence they activate it, giving only $m^{o(1)}$ candidates again. Multiply the conditional bounds for these necessary tests in exposure order, without conditioning on future success.

For $u$ maximal full subtrees in a nonfull tree we count $2l-u$ subtree positions and at least $u-1$ parent positions. We can miss one only if a full subtree starts at a root child, in which case $l\ge k/2$. Thus at least $(2-2/k)l$ edges count. If the entire tree is full all $2k-2$ edges count. This gives (2).

### Random seeds

Take each early row independently with probability $p=m^{1+\epsilon}/(2|\mathcal E|)$. For a retained root, given the sample let $X$ be the probability over trees that all leaves are in it. The leaf rows are distinct, so $\mathbb E X=p^k$. Sample two trees independently, fix the first and expand the factor due to common leaves. By (2),
$$
 \frac{\mathbb E X^2}{(\mathbb E X)^2}
 \le1+\sum_{l=1}^k\binom kl k^l p^{-l}m^{-(4-4/k)l+o(1)}
 =1+o(1)\qquad(\epsilon>4/k).
$$
Each retained root has a usable tree with probability tending uniformly to one. Average over roots and use Markov's inequality. The sample is within budget with probability tending to one. Coupling by initial segments of a random permutation allows enlargement to the fixed budget.

For the class of trees above with all rows distinct, the reverse threshold also holds. When $\epsilon<4/k$ a uniform sample covers only an $o(1)$ fraction of roots by such trees with probability tending to one. There are at most $m^{4k-4+o(1)}$ trees per root, and the probability of including any $k$ distinct leaf rows is at most $m^{(-4+\epsilon)k+o(1)}$. Their product tends to zero. This reverse count omits reuse in general derivations, which is why the deterministic lower bound uses the address argument. $\square$
