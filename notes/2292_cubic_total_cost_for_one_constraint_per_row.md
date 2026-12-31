# 2292　一个自由量覆盖整批早行，所需总费用恰在三次幂

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2289](2289_recovering_a_row_from_one_linear_constraint_and_one_point.md) · [2291](2291_two_paths_spend_less_than_a_linear_seed_budget.md) · [有限核验](../experiments/handbook_20261223/one_row_constraint_two_paths_and_two_symbols.py)

<a id="main"></a>

<a id="s1"></a>

## 1　单个线性组合和整行的差距

配置、输入费用和对一条行的约束均如 [2289 式 (1)](2289_recovering_a_row_from_one_linear_constraint_and_one_point.md#s1)。公共表 $W$ 已固定。各批可自由选私有表、不同的锚点与系数，每批费用 $s_q\le m^{1-\gamma}$。所有公式共用事先给定的次数、系数位数和误差预算。假定短横坐标的 $5/4$ 临界情形。

**总费用定理。** 若
$$
                            \sum_q s_q\le m^{3-\beta}              \tag{1}
$$
且 $\beta>0$ 固定，各批能约束的行的并至多有 $m^{5-\sigma}$ 条，$\sigma>0$ 固定。

**单批推论。** 给定固定 $\eta>0$，可以先删去少一固定幂的行，使得对所有私有输入同时有
$$
  \boxed{\quad
        \#\{\text{能约束的余行}\}\le m^{2+\eta}s_q .
        \quad}                                                     \tag{2}
$$
这包括只给出一个锚点的情形。若给出整行，按 [2285](2285_rational_subspace_cost_for_early_prediction.md#s1) 相应上界是 $m^\eta s_q$。只给出一个线性组合时，多出的二次幂确有必要。

由 (1) 到 (2) 只须反复取出一批约束的全部余行，直到没有违反 (2) 的批。取出的总费用至多为 $m^{3-\eta+o(1)}$，故可用定理。以下证定理，可把 $\beta$ 减小到 $(0,1)$ 内。

<a id="s2"></a>

## 2　先在每个标号内删掉可集中恢复的行

若有违例，沿子列把 $m^{5-o(1)}$ 条被约束行各交给一批，标号为 $q$，每条行只留一份 [2289 式 (1)](2289_recovering_a_row_from_one_linear_constraint_and_one_point.md#s1) 所指的约束。先删去 [2285](2285_rational_subspace_cost_for_early_prediction.md#s1) 中的例外行。该处对整行的估计用容差 $\kappa/8$，其中 $\kappa=\beta/2$。费用和误差的指数余量取小于 $\min(\gamma/3,\kappa/16)$ 的固定正数，公式预算预先容纳 [2291](2291_two_paths_spend_less_than_a_linear_seed_budget.md#s1) 的固定长度路径及 [2289 第 3 节](2289_recovering_a_row_from_one_linear_constraint_and_one_point.md#s3) 的计算。因而以后任何一份合并输入只要在预算内，费用为 $s$ 时，能预测的余整行至多为 $s m^{\kappa/8}$。

在每个标号内单独做如下删除。若有某一条原行 $i$，经过它上面的点能直接换到超过 $m^{\kappa/4}$ 条尚留的该标号其他行，且所用交点在各条**到达行**上满足 [2289 式 (2)](2289_recovering_a_row_from_one_linear_constraint_and_one_point.md#s2)，便记录 $i$，取出这些到达行。记录的每条 $i$ 给两个锚点的纵坐标。第 $q$ 个标号如已记录 $a$ 条行，则标号输入加这些锚点总费用至多 $s_q+2a$。由 [2289](2289_recovering_a_row_from_one_linear_constraint_and_one_point.md#s2)，它们能预测取出的全部整行。

不能记录到 $\lceil s_q\rceil$ 次。否则合并费用至多 $5s_q$，仍在预算内，而已取出超过 $s_q m^{\kappa/4}$ 条行，与整行上界矛盾。故每个标号取出至多 $5s_q m^{\kappa/8}$ 条行，按 (1) 合计只损失少一固定幂。这样处理的作用是使后续每一个指定标号的转移概率不再随 $s_q$ 增长。

<a id="s3"></a>

## 3　两条路径给起行两点

删去各余行至多一面不满足 [2289 式 (2)](2289_recovering_a_row_from_one_linear_constraint_and_one_point.md#s2) 的旗，仍有 $m^{6-o(1)}$ 面旗。剥到两侧最小度数 $m^{1-o(1)}$，保留至少一半。第 2 节的停止条件保证 [2291](2291_two_paths_spend_less_than_a_linear_seed_budget.md#s1) 所需的逐行逐标号假设。即使反向走，仍以同一份已删去例外旗的图计数。

用 [2291](2291_two_paths_spend_less_than_a_linear_seed_budget.md) 选择费用至多 $m^{1-\kappa/8}$ 的标号与末行。把所有入选标号的私有表和所有入选末行的两个锚点纵坐标共取直和。公共表只给一次。从每条末行反向沿路径用 [2289](2289_recovering_a_row_from_one_linear_constraint_and_one_point.md#s3) 恢复，得到起行上的两个不同点，再作通常插值。于是同一批输入预测了 $m^{5-o(1)}$ 条余整行，与第 2 节预留的整行上界矛盾。定理得证。

<a id="s4"></a>

## 4　真实交点达到这两项指数

取允许通常插值的公式预算。任意一条种子行只用两个真实纵坐标就能预测其全部点，因而能约束与它相交的每一条其他行，直接取该交点作第一个锚点、系数为 $(1,0)$。在 $G$ 中每条行都有 $m^{2+o(1)}$ 条这样的邻行，因为两条不同行至多共一点。

在任意只删少一固定幂的余行集中，取 $m^{u+o(1)}$ 条原行作种子，$0\le u<1$。均匀独立抽样时，每条规定的余行至少被一个邻行选中的概率为 $m^{u-3+o(1)}$，故总能约束 $m^{2+u+o(1)}$ 条余行。这就达到 (2) 的主幂。若改取 $m^{3+o(1)}$ 条原行，每条单独作一批，能覆盖所有行。具体取样数可用原行总数除以最小邻行数，再乘 $10\ln m$ 向上取整，逐行估计遗漏概率再求和。故 (1) 的指数三也不能再增加。

这里的紧性只针对给一个线性组合的代价。它没有构造临界图本身。
