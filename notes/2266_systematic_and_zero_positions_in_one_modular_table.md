# 2266　随机位置可以直接写成单位阵，另一些位置可以同时写成零

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2265](2265_prescribed_phases_at_points_with_pinned_inputs.md) · [2261](2261_bounded_residual_and_carry_in_two_position_encoding.md) · [有限核验](../experiments/handbook_20261223/random_early_points_pinned_inputs_and_reversible_groups.py)

<a id="main"></a>

<a id="s1"></a>

## 1　一个对所有短读法都成立的矩阵

在 [2265](2265_prescribed_phases_at_points_with_pinned_inputs.md) 的几何设定中，给每个点 $v$ 预存任意 $b=m^{o(1)}$ 个实数 $Y_v$，第一项为 $y_v$。允许另设至多 $m^{O(1)}$ 个辅助位置，存同样多的实数，也可以补零。抽点前指定要写成全零的至多 $m^{1-\gamma}$ 个位置 $F$，位置可以是点，也可以是辅助位置。给定 $M=m^{o(1)}$，另指定 [2265 第 1 节](2265_prescribed_phases_at_points_with_pinned_inputs.md#s1) 的全部倍数表，含用单位行读出的一。

固定 $0<\gamma,\eta<1$，取 $k\le m^{1-\gamma}$，$H=m^{o(1)}$ 且 $M+\ln m=o(H)$。从相应余集均匀无放回抽取 $k$ 个点 $S$，成功概率至少 $1-k m^{-3+\eta+o(1)}$。成功时有一张整矩阵 $X$，每个位置一块 $b$ 行，每个抽出的点一列，所有项在 $[0,p^3)$ 内。$e^{H/10}\le p\le e^{H/5}$ 为预选素数。令 $e_v$ 为字母 $v$ 对应的标准基行。

* $F$ 的全部行是零，所抽点 $v$ 的第一行恰为 $p^2 e_v$。
* 任取一个整数行 $A$，遍及所有位置的全部坐标，$\|A\|_1\le e^M$。若对某个 $v\in S$ 和某个预给版本有
$$
                    |A Y-\lambda_{v,a} y_v|\le e^M\tau ,
$$
则
$$
          AX=p^3 C+p^2\gamma_{v,a} e_v+E,\qquad
                     \max(\|C\|_\infty,\|E\|_\infty)\le 3e^M+3 .    \tag{1}
$$
其中 $\gamma_{v,a}$ 为该版本预定的非零模 $p$ 值，取 $[1,p-1]$ 内代表，$C,E$ 为整数行。若只要求 $|A Y|\le e^M\tau$，同式成立，消息项换成零。

矩阵与实际选择哪一份 $A$ 无关。即使联合检验的 $A$ 行数超过多项式也成立。对任一批行，以及任何行变换和边方向，都可用 [2262](2262_rank_after_short_combinations_and_edge_directions.md)，其中 $K$ 仍须按实际取到的列长计算。

<a id="s2"></a>

## 2　证明

把 $F$ 上各个数逐个当成 [2265](2265_prescribed_phases_at_points_with_pinned_inputs.md#s1) 的附加输入。它们至多有 $b m^{1-\gamma}$ 个，预先把该文和 [2264](2264_short_relations_on_a_random_sample_of_early_points.md) 用的预算指数改为 $\gamma/2$ 即可，抽样数量仍用 $k$。$S$ 与 $F$ 必不相交，因为单位版本的相位可任意指定而 $F$ 必须贴近零。

对每个标准基字母向量按 [2265 式 (2)](2265_prescribed_phases_at_points_with_pinned_inputs.md#s2) 选一个 $t_j$。照 [2261](2261_bounded_residual_and_carry_in_two_position_encoding.md#s1)，把 $p^3 t_j Y$ 的各坐标舍入并模 $p^3$ 堆成矩阵。因为 $p^3 e^{-H}<1/2$，第一项结论严格成立。对任意所述的 $A$，每列误差至多为
$$
                e^M/2 + p^3(e^{M-3H}+e^{-H}).
$$
由 $X$ 和消息项的代表元大小再估计 $C$ 即得 (1)。

最后，用任意字母向量的 $[0,p)$ 内代表右乘 $X$，并将结果模 $p^3$。每一条 (1) 都可读出相应的字母，按 $p^2$ 的最近倍数舍入后模 $p$ 除以 $\gamma_{v,a}$。因为 $kp(3e^M+3)<p^2/2$，同一编码同时适用于全部读法，且所抽点第一坐标直接存字母乘 $p^2$。
