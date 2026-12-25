# 1502　任意固定区间势的共同障碍，稀疏子表上的迹

2026-12-25 UTC · 手册第 2 问 · [二分区间障碍](1501_boundary_copies_and_the_limit_of_binary_interval_potentials.md#main) · [区间计费](1421_interval_capacities_and_paths_of_alternative_labels.md) · [有限核验](../experiments/handbook_20261223/interval_credits.py) · [English proof](#english)

<a id="main"></a>
## 1　结论及量词

允许使用 $[s]$ 上全部非空连续区间。任选固定的非负权重 $\lambda_I$，记 $L=\max_i\sum_{I\ni i}\lambda_I$。令 $V(I)$ 为与 $I$ 相交的带权递增路径总权，$D_t(I)$ 为在 $t$ 处分割后 $V(I)$ 减去两段值的较大者。对数为二进。

**定理 1。** 对充分大的 $s$ 和每组这样的权重，都有一份有限路径族使 $V([s])=1$，每个单点值至多 $1/4$，且
$$
       \max_{1\le t<s}\sum_I\lambda_I D_t(I)
            \le C L\left(\frac{\log\log s}{\log s}\right)^2 .       \tag{1}
$$
路径族在权重给定后选择，所有切口同时受限。因此只以最大负担除以逐次保证降幅来证明[树分割](1420_from_spanning_bases_to_separating_cuts_in_a_tree.md)上界，系数至少是 $\Omega((\log s/\log\log s)^2)$。这也限制了把许多棵平移后的二分树以固定非负系数相加的办法。实际树分割的[已证上界](1472_a_fourth_iterated_logarithm_in_the_planar_weak_net_bound.md#main)小于该量。这里没有排除随容量修改权重、几刀合计、或只分析某一规则实际可达的状态。

## 2　从整条序列中抽出二分结构

**引理 2。** 设 $h,M$ 是正整数，$(2M)^h\le s$。可选 $2^h$ 个序号，按原顺序编号。将每个测试区间与该子表相交，称结果为它的迹。对任意相邻的两个入选序号，含二者而迹不是标准二分区间的测试区间，权重之和至多 $2hL/M$。

**证明。** 可仅用开头 $(2M)^h$ 项。从这段开始，每次把当前段平分成左右两半，各自再均分成 $M$ 段。看同时碰到左右两半的测试区间。它们都包含左半最后一个序号，故总权至多 $L$。在左半找一段，使这些区间中左端点在该段内的总权至多 $L/M$。在右半对右端点作同样选择。分别在这两段中继续，直到每段只有一个序号。

任取迹含至少两个序号的测试区间，按迹的首尾在所构造的树上找最低公共祖先。它同时碰到该结点选出的左右两段。若迹不是该结点的全体叶子，则在一侧漏了入选序号。漏左侧时区间左端点在选出的左段内，漏右侧时右端点在选出的右段内。故分配到此结点的非整块迹总权至多 $2L/M$。含指定相邻二项者只会分到这两项的公共祖先，至多 $h$ 处。证毕。

## 3　合并两种代价

取 $h\ge32$，$M=h^3$，并满足引理的大小要求。每个标准二分区间 $B$ 的新系数是所有迹恰为 $B$ 的原区间权重之和。新负担至多 $L$，因为含某个入选序号的迹都来自含该序号的区间。在子表上应用[二分区间定理](1501_boundary_copies_and_the_limit_of_binary_interval_potentials.md#main)，其余序号不放任何颜色。根的值为一，每个单点值至多 $8/h$。

一个切口若未将子表分开则降幅为零。否则它诱导子表上相邻两项之间的切口。整块迹的贡献至多 $2L/h^2$。其余正贡献的区间必须含这相邻两项，每个降幅至多一，引理给出总贡献至多 $2hL/M$。相加得 $4L/h^2$。对充分大的 $s$，取
$$
               h=\left\lfloor\frac{\log s}{5\log\log s}\right\rfloor
$$
即可，因为 $h(1+3\log h)\le\log s$。这证明 (1)。路径族按前篇的记录树实现即可，空序号不影响实现。

这一步说明，补上所有重叠区间也不能让固定线性计费法给出一次对数的树分割系数。能否在一般情形达到[位逆序例子的下界](1424_bit_reversal_forces_logarithmic_cost_even_for_increasing_selections.md)仍然是另一问题。

<a id="english"></a>
# A sparse trace obstruction for every fixed interval potential

**Abstract.** Assign arbitrary nonnegative weights to all consecutive intervals of an ordered label set. We construct an interval profile of unit value with small singleton values such that every cut has small weighted decrease. The argument selects a sparse ordered subset on which the weight of intervals crossing a cut with a trace outside a binary hierarchy is small. It then applies a construction with prescribed path occurrences at the ends of the binary intervals.

## 1. The scope of the bound

On $[s]$ let $\lambda_I\ge0$ be arbitrary fixed weights on the nonempty intervals, and set $L=\max_i\sum_{I\ni i}\lambda_I$. For a finite weighted family of nonempty subsets, called paths in increasing order, let $V(I)$ be the weight of the paths meeting $I$. Define
$$
        D_t(I)=V(I)-\max\{V(I\cap[1,t]),V(I\cap[t+1,s])\}.
$$
All logarithms are binary.

**Theorem 1.** For all sufficiently large $s$, for every choice of the weights, there is such a profile with $V([s])=1$, each singleton of value at most $1/4$ and
$$
       \max_{1\le t<s}\sum_I\lambda_I D_t(I)
            \le C L\left(\frac{\log\log s}{\log s}\right)^2 .       \tag{1}
$$

The family of paths may depend on the weights. It works for all cuts simultaneously. In the [interval argument](1421_interval_capacities_and_paths_of_alternative_labels.md#english) based on dividing the maximum load by a guaranteed decrease at each step, the coefficient must therefore be at least of order $(\log s/\log\log s)^2$. This applies also to fixed nonnegative mixtures of shifted binary trees. The [tree problem itself](1420_from_spanning_bases_to_separating_cuts_in_a_tree.md#english) has a [smaller upper bound](1472_a_fourth_iterated_logarithm_in_the_planar_weak_net_bound.md#english). Adaptive coefficients, amortization across successive cuts and restrictions to the states reached by a particular algorithm are outside the assertion.

## 2. Selecting the labels

**Lemma 2.** If $(2M)^h\le s$ for positive integers $M,h$, one can retain $2^h$ labels in their original order with the following property. Call the intersection of an interval with the retained list its trace. For any two successive retained labels the total weight of intervals containing both whose traces are not nodes of the complete dyadic tree on the list is at most $2hL/M$.

*Proof.* Start with the first $(2M)^h$ labels. Bisect the current segment and divide each half into $M$ equal consecutive pieces. The intervals meeting both halves all contain the last label of the first half, so their total weight is at most $L$. Choose a piece on the left containing left endpoints of these intervals of total weight at most $L/M$. Choose a piece on the right by the same rule for right endpoints. Recurse separately on the two pieces, retaining their final singleton descendants.

Assign any interval with at least two retained labels to the lowest common ancestor of its first and last retained labels. It meets both chosen pieces of that node. If it misses a retained label of the node on the left, its left endpoint lies in the chosen left piece. If it misses one on the right, its right endpoint lies in the chosen right piece. Hence at each node the assigned intervals whose traces are not the whole node have total weight at most $2L/M$. Intervals containing a fixed successive pair are assigned to common ancestors of that pair. There are at most $h$ such nodes. $\square$

## 3. Combining the contributions

Take $h\ge32$ and $M=h^3$ subject to the size condition. For a dyadic interval $B$ of the retained list use the coefficient given by the total weight of intervals with trace exactly $B$. The new load is at most $L$ since every interval giving a trace containing a particular retained label contains that label. Apply the [binary interval theorem](1501_boundary_copies_and_the_limit_of_binary_interval_potentials.md#english) on the retained list, leaving the other labels empty. We get full value one and singleton values at most $8/h$.

A cut leaving the retained list on one side has zero decrease. Otherwise it induces a cut between successive retained labels. The dyadic traces contribute at most $2L/h^2$. Any other interval contributing positively must contain both of these successive labels. Its individual decrease is at most one, so Lemma 2 bounds the remaining contribution by $2hL/M$. The sum is at most $4L/h^2$. For sufficiently large $s$ take
$$
               h=\left\lfloor\frac{\log s}{5\log\log s}\right\rfloor .
$$
Then $h(1+3\log h)\le\log s$, as required. This proves (1). The record tree realization in the binary interval theorem is unchanged by the empty labels.

The obstruction therefore persists after adding all overlapping intervals to a fixed linear accounting scheme. Attaining the [logarithmic lower bound](1424_bit_reversal_forces_logarithmic_cost_even_for_increasing_selections.md#english) for the actual marking problem remains a separate question.
