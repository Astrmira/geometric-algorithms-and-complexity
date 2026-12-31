# 2297　约束行和普通行交替恢复，每片叶可省二加普通行换出指数

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2253](2253_local_activation_from_the_product_of_degrees.md) · [2296](2296_prediction_budget_with_polynomial_coefficient_bit_length.md) · [有限核验](../experiments/handbook_20261223/wide_digit_bins_alternating_masks_and_power_precision_rank.py)

<a id="main"></a>

<a id="s1"></a>

## 1　一边能换出，一边能分叉

用 [2296](2296_prediction_budget_with_polynomial_coefficient_bit_length.md#s1) 的宽位数预算。固定一份费用 $s\le m^{1-\gamma}$ 的私有表，约束一批行 $\mathcal X$，每行选定 [2289](2289_recovering_a_row_from_one_linear_constraint_and_one_point.md#s1) 的一个式子。另有一批普通行 $\mathcal I$。在两边之间选取一些不同原行的真实相交，交点在 $\mathcal X$ 一侧必须能配合单约束恢复整行。两侧行集不须不交。假定

* 每条 $X\in\mathcal X$ 接到 $m^{2+o(1)}$ 条普通行。
* 每条 $I\in\mathcal I$ 接到 $m^{a+o(1)}$ 条约束行，$a>0$ 固定。在其上任意一个交点接到的约束行数至多 $m^{a-\nu}$，某个 $\nu>0$ 固定。

记 $|\mathcal X|=m^{x+o(1)}$。则 $x\ge2+a$。任给固定 $\epsilon>0$，只要在 $\mathcal X$ 中再给
$$
                           m^{x-2-a+\epsilon}                     \tag{1}
$$
条行的两个锚点，就能用有界轮次恢复所有 $\mathcal X$ 行。每份预测只用原私有表、公共表和新增锚点。普通行用两真实点恢复，约束行只用一交点和原私有表。次数及误差的规则见 [2289 第 3 节](2289_recovering_a_row_from_one_linear_constraint_and_one_point.md#s3)。

下界 $x\ge2+a$ 直接从一条 $X$ 经一条普通行换到下一条 $X'$，交点不同，可得 $m^{2+a+o(1)}$ 条路，给定两端中间行至多 $m^{o(1)}$ 种，见 [2252](2252_batch_activation_of_early_rows_requires_cubically_many_batches.md#s1)。

<a id="s2"></a>

## 2　树上的候选数只向上计算一次

固定 $t$，取有 $k=2^t$ 片叶的满二叉树，所有结点为约束行。在每个非叶 $X$ 与它的两个孩子之间插入一条普通行 $I$。给定根，逐层向下，先从 $X$ 均匀选相邻 $I$，再从 $I$ 均匀不放回选两个约束行。始终排除已用原行，并使每个结点上用到的交点不同。普通行上排除至多两个点后仍有 $m^{a+o(1)}$ 个选择。约束行上排除来点至多损失 $m^{1+o(1)}$ 个选择。因此指定一条普通行的概率至多 $m^{-2+o(1)}$，指定其下一条约束行的概率至多 $m^{-a+o(1)}$。

任意指定 $l\ge1$ 个叶位和它们的行，概率至多
$$
                      m^{-(2+a)l+2\mathbf1_{\{l=k\}}+o(1)}.       \tag{2}
$$
先设 $l<k$，把指定叶位分为 $u$ 棵极大满子树。共含 $l-u$ 个非叶约束行。**从下向上**，两个孩子一经给定，中间的普通行只有 $m^{o(1)}$ 种，往上接的约束行至多 $m^{a+o(1)}$ 种。由此一次列举所有满子树内部和根的标号，候选总数至多
$$
                             m^{a(l-u)+o(1)} .
$$
**从上向下**，每份列举在满子树内部付 $m^{-(2+2a)(l-u)+o(1)}$。另外每棵满子树有一个上方非满父结点，这些父结点互异。给定该父结点的约束行和满孩子的约束行，插入的普通行只有 $m^{o(1)}$ 种，该处和选定满孩子合计付 $m^{-2-a+o(1)}$。三项相乘即得 (2)。若 $l=k$，没有上方父结点，根的约束行已给定，向上列举的费用只有 $m^{a(k-2)+o(1)}$。与 $m^{-(2+2a)(k-1)+o(1)}$ 相乘即是所需。

此处没有让同一个 $m^a$ 候选数随树高反复相乘。只需把整棵已指定子树的可行填法列举一次。

<a id="s3"></a>

## 3　随机种子

按概率 $p=m^{-2-a+\epsilon/2}$ 独立抽取各约束行，$\epsilon$ 可先减小。取 $k>8/\epsilon$。由 (2) 任意 $l$ 个指定叶位的质量至多 $p^l m^{-\epsilon l/4+o(1)}$。按 [2253 第 2 节](2253_local_activation_from_the_product_of_degrees.md#s2)，对独立两次树抽样按重合的叶位配对展开二阶矩，首次样本以至少一半概率可恢复给定根。并取 $O(\ln m)$ 份样本即得 (1)。

尤其，若 $\mathcal X$ 都是 [2296](2296_prediction_budget_with_polynomial_coefficient_bit_length.md#s2) 中预先留下的典型行，必有
$$
                              x\ge3+a-\rho                         \tag{3}
$$
才可能存在这种图。若严格少一固定幂，则 (1) 的锚点合并费用 $s+2B m^{x-2-a+\epsilon}$ 仍比一次少固定幂，却能恢复 $m^{2+a+o(1)}$ 条以上的整行，矛盾。这里先按所需的固定余量选 $\epsilon$ 和树高，再确定 [2296](2296_prediction_budget_with_polynomial_coefficient_bit_length.md#s2) 中的预算及删除。
