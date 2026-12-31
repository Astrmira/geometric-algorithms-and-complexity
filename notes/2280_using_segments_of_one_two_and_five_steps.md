# 2280　在连续满孩子中同时使用一步、两步和五步计数

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2276](2276_pairing_consecutive_transitions_in_a_recovery_tree.md) · [2279](2279_two_repeated_flags_determine_a_ten_step_path.md) · [有限核验](../experiments/handbook_20261223/paired_transitions_repeated_flags_and_path_masks.py)

<a id="main"></a>

<a id="s1"></a>

## 1　先按全部推导删除少量例外

沿用 [2276](2276_pairing_consecutive_transitions_in_a_recovery_tree.md#s1) 的符号。现把 [2272](2272_row_capacity_and_two_kinds_of_terminal_labels.md#s2) 的树用于 [2274 第 3 节](2274_typical_point_counts_for_power_sized_input_batches.md#s3) 的证明。可预先只用 [2278](2278_redundant_flags_in_any_small_collection_of_rows.md#s1) 中的余行，且保持完整主幂。理由如下。

若有总覆盖的反例，取反例中实际被覆盖的 $m^{5-o(1)}$ 个点 $P$。用 [2278 第 2 节](2278_redundant_flags_in_any_small_collection_of_rows.md#s2) 的固定容差版。每个固定容差下，删去的旗数比六次少一固定幂，故为经过 $P$ 的旗数的 $o(1)$。令容差足够慢地趋零，仍可保留这个结论。相邻覆盖选出的 $U$ 占 $P$ 的固定比例，故余旗中在 $U$ 的部分仍有完整主幂。这里删除不限制插值中途所用的行。

在剥离后的图上使用 [2279 第 1 节](2279_two_repeated_flags_determine_a_ten_step_path.md#s1) 的四步路径删除。在每个固定掩码下可把规则作在相应子树内部，凡向下路径中出现例外四步就删去。条件概率相乘时只用孩子各自已有的删除，跨过两个层次的额外删除只会进一步降低概率。均匀输入下合计仍只损失 $o(1)$。

<a id="s2"></a>

## 2　最小费用递推

记 $x,\ell,z_*$ 如 [2276](2276_pairing_consecutive_transitions_in_a_recovery_tree.md#s1)。把长 $h$ 的连续段拆成长度一、二、五的若干小段，每段分别付
$$
                   \ell,\qquad x,\qquad 2x+B_2(x).
$$
令 $D_h$ 为拆分的最小总数，$D_0=0$。则
$$
   0\le D_h-D_{h-1}\le\ell,\qquad
   b_h=2-D_h+D_{h-1},\qquad z_h=1-x+D_h-D_{h-1} .                 \tag{1}
$$
前面是不等式，后面是可以在树上使用的节省及余量。其余结点仍按 [2272 第 3 节](2272_row_capacity_and_two_kinds_of_terminal_labels.md#s3) 处理。第一项只须把一份最优拆分的最后一段缩短一步，五步缩成两对，费用不增。上界用末尾另加一步。因此 $0\le z_h\le z_*$。

**证明。** 取达到最小值的拆分，先看最上面的一段。一步和两步使用 [2276](2276_pairing_consecutive_transitions_in_a_recovery_tree.md#s2)。若是五步，固定上方行和五棵满旁支携带的指定叶批。由上向下依次取全部可能的中间行，这些行的并都由上方行和所给批次同时生成，并非每条路需要一套不同的输入。因此五条行都属于同一个大小至多 $m^{x+o(1)}$ 的行集。由 [2279 式 (2)](2279_two_repeated_flags_determine_a_ten_step_path.md#s2)，可能路径数至多 $m^{2x+B_2(x)+o(1)}$。每条具体路径的抽取概率至多 $m^{-10+o(1)}$。五棵满旁支和最下方的非满子树仍各用自己的条件概率上界，故五步合计的节省为 $10-2x-B_2(x)$。

合并任意一个最优首段，连续 $h$ 步的节省合计为 $2h-D_h$。扣去下方 $h-1$ 步已经取得的节省即得 $b_h$。均值仍只看最上方一次合并，满孩子提供余量 $3-x$，故传出后可用 $z_h$。这就建立了 (1)，包含下方最优拆法和整段最优拆法不相容的情况。

<a id="s3"></a>

## 3　可以替换旧的损失函数

对任一 $x$，把 [2277 式 (3)](2277_piecewise_exponents_from_paired_transitions.md#s2) 中的 $d_h,z_h$ 换成这里的 $D_h,z_h$，得到 $B_5(x)$。同样可用 $\max\{x\in[0,1]:x-B_5(x)\le u\}$ 代替 [2274](2274_typical_point_counts_for_power_sized_input_batches.md) 的 $r$。确实，$D_h$ 连续，分式尾部一致趋零，非满子树的原归纳照用。另有 $B_5(x)\le B_2(x)$。因为
$$
                 D_h-2z_h/5=3D_h/5+2D_{h-1}/5-2(1-x)/5,
$$
而同一长度只用一步与两步拆分时的最优费用就是旧 $d_h$。
