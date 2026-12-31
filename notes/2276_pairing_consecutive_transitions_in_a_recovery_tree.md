# 2276　连续两次换行只付一份末行的候选数

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2272](2272_row_capacity_and_two_kinds_of_terminal_labels.md) · [2273](2273_the_two_fifths_cost_of_incomplete_binary_trees.md) · [有限核验](../experiments/handbook_20261223/paired_transitions_repeated_flags_and_path_masks.py)

<a id="main"></a>

<a id="s1"></a>

## 1　把两条入边放在一起

用 [2272](2272_row_capacity_and_two_kinds_of_terminal_labels.md#s2) 的树、两项支撑假设和参数 $0\le x\le1$。仍记 $\ell=\min(x,(1+x)/3)$、$z_*=1-x+\ell$。定义满、空、指定叶位和两种叶位初值如原文。对非满结点沿非满孩子向下，若连续有 $h\ge1$ 个结点恰有一个满孩子，直到空子树或无满孩子的结点，称这一段长为 $h$。约定
$$
        d_h=\lfloor h/2\rfloor x+(h\bmod 2)\ell,\qquad d_0=0 .
$$

**改进。** 满结点和无满孩子时仍用原表。恰有一个满孩子时，按这个位置向下的连续长度 $h$，把原表的节省 $b$ 和余量 $z$ 改为
$$
 \begin{split}
 b_h&=2-(d_h-d_{h-1}),\\
 z_h&=3-x-b_h=
    \begin{cases}1-x+\ell & h\text{ 奇},\\1-\ell&h\text{ 偶}.\end{cases}
 \end{split}                                                       \tag{1}
$$
$c$ 仍是两孩子的 $c$ 之和再加 $b_h$。$0\le z_h\le z_*\le1$，因为 $x/2\le\ell\le x$。每条输入行上的概率上界及均值上界仍同时成立。对全树只损失 $o(1)$ 的平均总质量。

<a id="s2"></a>

## 2　两条边不是两次任意选择

对奇数 $h$ 用 [2272 第 3 节](2272_row_capacity_and_two_kinds_of_terminal_labels.md#s3) 的单步。对偶数 $h$，记上方行、当前行、非满孩子行分别为 $R,T,U$。给定 $R$ 和这两层各自的满孩子所带的指定，所有可能的 $U$ 总共至多 $m^{x+o(1)}$ 条。确实，先由 $R$ 和上面的满孩子知道全部可能的 $T$。再由这些 $T$ 和下面的满孩子知道全部可能的 $U$。每次用的两个点在不同位置，全部指定的叶批合计不超叶位总数，两层合成也不超原有轮数。

固定 $R,U$ 后，$T$ 至多有 $m^{o(1)}$ 种，由 [2252 第 1 节](2252_batch_activation_of_early_rows_requires_cubically_many_batches.md#s1) 第三条即可。这里 $R\ne U$，否则 $T$ 与 $R$ 共用两个不同点。两个交点分别由两端行确定。因此这两条转移连用的概率上界为
$$
                            m^{-4+x+o(1)} .                        \tag{2}
$$
与 (2) 相乘的只有两棵满子树及 $U$ 的非满孩子的上确界。给定经过的行时可用各自条件分布计算。中间步骤的删除只会减小质量，故可直接在保留三棵旁支删除的前提下略去两条转移自己的删除。这个上界从而把两次的节省合计提到 $4-x$。下面那一次的连续长度是奇数，已计 $2-\ell$，因此本步可计 $2-x+\ell$，正是 (1)。

还要核对均值。用下方已证的 $c,z$，与上层满孩子作独立乘积，后者给出平均余量 $3-x$。沿当前入边反传时，平均总和至多放大亚幂倍。用新的上确界后仍可取 $z=3-x-b_h$。这是在同一份推导上分别应用两种上界，不要求把算过的删除重新放回来。其余掩码按原文处理。
