# 2279　五次换行只要记录两面重复点上的旗

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2252](2252_batch_activation_of_early_rows_requires_cubically_many_batches.md) · [2278](2278_redundant_flags_in_any_small_collection_of_rows.md) · [有限核验](../experiments/handbook_20261223/paired_transitions_repeated_flags_and_path_masks.py)

<a id="main"></a>

<a id="s1"></a>

## 1　先处理点到点的四步

在 [2278](2278_redundant_flags_in_any_small_collection_of_rows.md#s1) 的行集上工作。以一面旗为一步，从一条行换到下一条行用两步。可一次指定一批总数至多 $m^{9-\epsilon+o(1)}$ 条的四步路径为例外，使除例外以外，指定起止标号的非回头四步路至多有 $m^\epsilon$ 条。这里 $\epsilon>0$ 任意固定，两端既可以都是行，也可以都是点。

行到行由 [2252](2252_batch_activation_of_early_rows_requires_cubically_many_batches.md#s1) 已知。为交换方向，用 $A$ 记零一关联阵，行侧为第一维。则
$$
                 \|(AA^\top)^2\|_F^2
                       =\|(A^\top A)^2\|_F^2\le m^{9+o(1)} .        \tag{1}
$$
事实上行到行的非回头路径共有至多 $m^{9+o(1)}$ 条，按端点对的重数至多 $m^{o(1)}$。若允许回头，起止为不同行时有回头的路径要求这两行共点，至多 $m^{7+o(1)}$ 对，每对的这种路径至多 $O(m^{1+o(1)})$ 条，因为删去一次回头就是唯一的两步路。对角位置至多 $m^{2+o(1)}$ 条，用两不同行至多共一点即可。分别平方相加便得 (1)。故点到点总重数超过 $m^\epsilon$ 的端点对，所占路径数至多 $m^{9-\epsilon+o(1)}$。

特别可在 [2272](2272_row_capacity_and_two_kinds_of_terminal_labels.md#s2) 的固定高度树中要求每条向下路径上每段非回头四步都符合两端给定后的亚幂重数界。确实，每条具体四步路在均匀输入下出现于给定位置的概率至多 $m^{-9+o(1)}$，先对固定 $\epsilon$ 删除再对角趋零，损失总概率 $o(1)$。在不同掩码下所作的删除最后取并。

<a id="s2"></a>

## 2　固定小行族内的十步

固定 $0\le x\le1$。给任何一份 $\mathcal S$，有至多 $m^{x+o(1)}$ 条余行。固定起始行 $R$，要求接下来的五条行都在 $\mathcal S$ 内，行间经点相连，非回头，且每段四步都满足第 1 节的重数限制。则这样的路径数至多
$$
                              m^{2x+B_2(x)+o(1)} .                 \tag{2}
$$
这里 $B_2$ 取 [2277 式 (3)](2277_piecewise_exponents_from_paired_transitions.md#s2)。第 1 节对角删除的速度可按所用的抽取图与固定高度决定，与 $\mathcal S$ 无关。

写路径为
$$
               R,q_1,T_1,q_2,T_2,q_3,T_3,q_4,T_4,q_5,T_5 .
$$
只记录 $(T_2,q_3)$ 和 $(q_5,T_5)$。$q_3,q_5$ 各自都被 $\mathcal S$ 中至少两条行使用，所以由 [2278 式 (2)](2278_redundant_flags_in_any_small_collection_of_rows.md#s1)，每面旗至多 $m^{x+B_2(x)/2+o(1)}$ 种。给定两面旗后，$R$ 到 $T_2$ 是行到行四步，$q_3$ 到 $q_5$ 是点到点四步，各自只有亚幂种选择。得 (2)。

单用 [2276](2276_pairing_consecutive_transitions_in_a_recovery_tree.md) 前后两次成对计数，再接一次单步，会付 $2x+\ell$，$\ell=\min(x,(1+x)/3)$。由 $B_2(x)\le 2x/5$，在 $x>0$ 时 (2) 的指数严格较小。这个节省只在五条行的候选并集也小、并且能丢掉少量全局路径的情形使用。
