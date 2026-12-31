# 2274　每批另给 $m^u$ 个实数，典型点数至多有 $1+5u/3$ 次幂

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2263](2263_predicting_early_points_in_many_batches.md) · [2271](2271_sample_entire_input_batches_at_the_leaves.md) · [2272](2272_row_capacity_and_two_kinds_of_terminal_labels.md) · [2273](2273_the_two_fifths_cost_of_incomplete_binary_trees.md) · [有限核验](../experiments/handbook_20261223/whole_leaf_batches_runs_of_full_children_and_small_exponents.py)

<a id="main"></a>

<a id="s1"></a>

## 1　同时计入一张共享表和各批的独立表

在 [2268](2268_whole_rows_given_a_fixed_common_table.md#s1) 的设定下，公共表 $W$ 长度仍至多 $m^{1-\gamma}$，改为每批另给 $m^{u+o(1)}$ 个任意实数，其中 $0\le u<1$ 固定。预测公式和精度不变。记
$$
                              r=\min(5u/3,1).
$$
**定理。** 任意固定 $\delta>0$，至多 $m^{4-r-\delta}$ 批所能预测的 $G$ 点的并至多有 $m^{5-\sigma}$ 个，$\sigma>0$ 固定。特别地，对任意固定 $\eta>0$，去掉少一固定幂的点和行以后，任何一批至多预测
$$
                         m^{1+r+\eta}\text{ 个余点},\qquad
                         m^{r+\eta}\text{ 条整行}.                 \tag{1}
$$
整行指余行中保留的全部点。可使每条余行仍有 $m^{1+o(1)}$ 个点。

$r=1$ 时点数及总覆盖直接由 [2263](2263_predicting_early_points_in_many_batches.md#s1) 得到。$r<1$ 时，先只证总覆盖。可以取 $0<\delta<1-r$。

<a id="s2"></a>

## 2　找一个相邻的覆盖数

反设至多所述批数合计预测 $|P|=m^{5-o(1)}$ 个点。固定 $0<\epsilon<\delta/20$，取足够高的固定树高 $h$ 使 [2273 式 (2)](2273_the_two_fifths_cost_of_incomplete_binary_trees.md#s1) 可用。取 $K=2^h$，固定整数 $L>5/\epsilon$。规定第零级集合族为一批可预测的点集、任一真实行的全部点及这些集合的子集。下一级允许将至多 $K+1$ 个上一级集合并起来，再作 $h+4$ 轮两点插值，并可任取子集。插值在整个 $G$ 上做，覆盖只数 $P$。到第 $L$ 级也只用 $m^{u+o(1)}$ 个额外输入，公式次数有界，位数和误差指数仍为亚幂。

沿用 [2252 第 2 节](2252_batch_activation_of_early_rows_requires_cubically_many_batches.md#s2)。以 $q_i$ 记第 $i$ 级覆盖 $P$ 中 $3/4-i/(2L)$ 比例所需最少集合数。$q_0\le m^{4-r-\delta}$，且 $q_L\ge m^{3-o(1)}$，后一项由 [2263](2263_predicting_early_points_in_many_batches.md#s1) 得到，连 $W$ 一起计算也仍比一次少固定幂。某相邻两级满足
$$
             q_{i+1}=m^{4-x+o(1)},\qquad
             q_i\le q_{i+1}m^\epsilon,\qquad r+\delta\le x\le1 ,
$$
这里已沿子列取极限。

只要有第 $i+1$ 级集合覆盖超过 $2|P|/q_{i+1}$ 个尚未标记的 $P$ 点，就把它们标记。用不到 $q_{i+1}$ 份，达不到该级覆盖目标。第 $i$ 级最优覆盖中余下的未标记点构成 $U$，有 $|U|\ge|P|/(2L)$。将每点只交给覆盖它的一份集合，称为一个叶批。叶批数至多 $m^{4-x+\epsilon+o(1)}$。任意 $K$ 个叶批再加一条真实行，作至多 $h+4$ 轮激活后，在 $U$ 内总共得到的点数至多
$$
                               m^{1+x+o(1)} .                       \tag{2}
$$
标记不限制使用其他点作中间步骤。

<a id="s3"></a>

## 3　从点数回到树

取每条在 $U$ 内有 $m^{1-o(1)}$ 个点的行，阈值可按总旗数除以两倍原行数选取，保留 $m^{6-o(1)}$ 面旗。[2272 式 (1)](2272_row_capacity_and_two_kinds_of_terminal_labels.md#s1) 与 (2) 表明，每一份所述联合输入能激活的这种行至多 $m^{x+o(1)}$ 条。特别是同一叶批在同行内重复出现的行，合计至多
$$
                m^{4-x+\epsilon+o(1)}m^{x+o(1)}
                           =m^{4+\epsilon+o(1)} .
$$
删除它们，再剥到两侧最小度 $m^{1-o(1)}$。仍然可以使用原来的 (2)，故 [2272](2272_row_capacity_and_two_kinds_of_terminal_labels.md#s2) 的两个支撑条件均成立。

用 [2272 第 3 节](2272_row_capacity_and_two_kinds_of_terminal_labels.md#s3) 和 [2273](2273_the_two_fifths_cost_of_incomplete_binary_trees.md)。对任何 $k$ 个指定叶位可用的节省至少为 $(3-2x/5-\epsilon)k$。按 [2271 第 4 节](2271_sample_entire_input_batches_at_the_leaves.md#s4) 在每个叶位独立以概率
$$
                           p=m^{-3+2x/5+2\epsilon}
$$
抽取各叶批。删去总质量 $o(1)$ 的推导后，除 $o(1)$ 比例的输入行外，剩余质量至少一半，归一化时只多一个常数二。二阶矩计算给出这些输入行的成功概率趋于一。按 [1928 第 2 节](1928_a_fourth_power_seed_bound_and_sparse_closures_near_equality.md#one) 对同一输入行的两个不同位置各作一份，再对两种行色做。由两个新点可知输入行，故有一次选择能激活 $m^{5-o(1)}$ 条行，额外输入数至多
$$
             m^{4-x+\epsilon+u+o(1)}p
                  =m^{1+u-3x/5+3\epsilon+o(1)} .
$$
因 $x\ge5u/3+\delta$，这比一次少一固定幂。把 $W$ 加入仍违反 [2263 第 2 节](2263_predicting_early_points_in_many_batches.md#s2)。

最后，为得到 (1)，反复去掉单批能预测的超过 $m^{1+r+\eta/2}$ 个余点。用总覆盖界，全部删除少一固定幂。再去掉损失过半的行，运用 [2272 式 (1)](2272_row_capacity_and_two_kinds_of_terminal_labels.md#s1) 的同一四步计数。具体地，若 $J\ge m^{r+\eta}$，点度下界至少 $Jm^{-r-\eta/2-o(1)}$，故 $J\le m^{2r+\eta-2+o(1)}$，与 $r\le1$ 矛盾。
