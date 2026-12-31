# 2268　共同给出一份接近一次幂的表后，少量额外输入仍只能预测极少整行

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2263](2263_predicting_early_points_in_many_batches.md) · [1928](1928_a_fourth_power_seed_bound_and_sparse_closures_near_equality.md) · [有限核验](../experiments/handbook_20261223/random_early_points_pinned_inputs_and_reversible_groups.py)

<a id="main"></a>

<a id="s1"></a>

## 1　同一份公共表只计一次

用 [2252](2252_batch_activation_of_early_rows_requires_cubically_many_batches.md) 的图 $G$。固定 $0<\gamma<1$、$H=m^{o(1)}$、$s=m^{o(1)}$ 以及固定次数上限 $d$。公共参数 $\theta$ 共 $m^{o(1)}$ 个，含全部横坐标所需的参数。另有一份**固定**的表 $W$，长度至多 $m^{1-\gamma}$。本篇只允许线性地使用 $W$。

给额外的 $s$ 个任意实数 $Z$，可作 [2263 式 (1)](2263_predicting_early_points_in_many_batches.md#s1) 的预测，输入为 $W,Z$，误差至多 $e^H\tau$。若一条行的每个点都能被这一份输入预测，就说能够预测整行。不同点的公式可以不同。

**定理。** 对任意固定 $\omega>0$，可从 $G$ 中去掉至多 $m^{5-\sigma}$ 条行，$\sigma>0$ 固定，使每份额外输入至多能预测 $m^\omega$ 条余行。可使这个删除同时适用于预先指定的有限多组 $H,s,d$。删去哪些行可以依赖 $W$，但与 $Z$ 无关。$\sigma$ 可对给定预算内的 $W$ 统一选取。

<a id="s2"></a>

## 2　为何需要整行分块

先记录一种允许的生成规则。一个起始批次取一份 $Z$，给出它能预测的全部点。再取若干这样的批次，可以直接合并已知点，还可按 [1928](1928_a_fourth_power_seed_bound_and_sparse_closures_near_equality.md#main) 的两点规则在 $G$ 内走任意固定轮。由 [2263 第 2 节](2263_predicting_early_points_in_many_batches.md#s2)，得到的所有点都能以同一个 $W$ 和各批 $Z$ 的拼接作短预测。换行使用时只用真实行的 $O(\tau)$ 误差，右端只增加到 $\tau\exp(m^{o(1)})$。一条任意指定的真实行也可以作一个起始批次，额外付两个真实纵坐标。把这类批次明确加进规则。

任意固定 $\epsilon>0$ 下，若用了至多 $m^{1-\epsilon}$ 批，合计输入个数至多
$$
                m^{1-\gamma}+(s+2)m^{1-\epsilon}
                         \le m^{1-\min(\gamma,\epsilon)/2}.
$$
所以固定轮数内不可能生成 $m^{5-o(1)}$ 条行。否则这些行有 $m^{5-o(1)}$ 个点，违反 [2263 第 2 节](2263_predicting_early_points_in_many_batches.md#s2) 的一次预测界。此处不把 $W$ 的长度乘批数。

<a id="s3"></a>

## 3　把批次代入原来的树

现用 [1928 第 2、3 节](1928_a_fourth_power_seed_bound_and_sparse_closures_near_equality.md#one) 的分块论证，取 $h=5,\ a=1$，生成预算的单位改为上述起始批次。逐项核对如下。

* 表的两向转移假设由 [1929 第 3 节](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#density) 给出，或由 [2254](2254_asymmetric_weighted_transfer_on_early_rows.md#s1) 给出。原图相邻点和行的选择、两色与三个位置均保持不变。
* 一棵满子树产生的所有可能行可由指定叶块的起始批次同时生成。有一个满孩子时再加上方一条真实行，仍可同时生成该结点的所有可能行。批次数分别作加法，轮数取最大值再加一。叶块内的行同时给出其全部点，故原来对重支撑点的一轮删除也适用。
* 因此沿用该文网格，末级阈值取 $m^\omega$，末级生成预算取一批、零轮。在反推的每一级按对应的批数与轮数，把一次能生成且达到该级阈值的全部未分行取出。上一级的停止条件正是叶位计算所需的上界。各级数、批次上限与轮数均为固定常数。

若某一级取出了 $m^{5-o(1)}$ 条行，原文式 (2) 第一项给出固定 $\Delta>0$，只用至多 $m^{1-\Delta/2}$ 批在有界轮内就能生成其中至少半数。与第 2 节矛盾。故各级合计只删除 $m^{5-\sigma}$ 条以内的行，否则沿违例子列有一级达到完整主幂。末级停止条件给出结论。有限多组上限可以先取最大值。
