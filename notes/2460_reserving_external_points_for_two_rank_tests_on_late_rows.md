# 2460　从同一条后段行里分出负责数高度的点和负责测弦高的点

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [953](953_a_light_child_at_every_prescribed_rank_in_a_true_row.md) · [2359](2359_rectangle_expansion_for_any_superlinear_critical_depth_table.md) · [2458](2458_rank_dependent_star_multiplicities_at_any_superlinear_critical_power.md) · [有限核验](../experiments/handbook_20261223/weighted_jets_multilevel_gluing_and_ordered_spectral_growth.py)

<a id="main"></a>

<a id="s1"></a>

## 1　让早图保留一批外接点

用 [2458](2458_rank_dependent_star_multiplicities_at_any_superlinear_critical_power.md#s1) 的参数，令 $a<4$ 且 $\eta<4-a$。本篇重做一次取图。仍有该篇的早图、后段 $D$ 与 $W,\tau,h,H$，另有一批原标号 $P_+$，和核心早图的点集 $P$ 不交。每个外接点可以把自己在 $m^{1-o(1)}$ 条已有早行上的指定出现加回去。所有这些出现保持旗误差、坐标界和逐行横窗重数界。外接点只用来读值，不要求加回后仍有纯矩形比例界或同点斜率窗界。

能在 $D$ 中选 $m^{a+o(1)}$ 条行。每条所选行有两组各 $m^{1+o(1)}$ 个指定出现，分别记为 $Z_i,T_i$，且

* $T_i\subset P_+$。在它上面仍有 [2458](2458_rank_dependent_star_multiplicities_at_any_superlinear_critical_power.md#s1) 的横窗界。
* $Z_i$ 用来数原高度。在该行第 $\eta$ 秩的每组中，属于 $Z_i$ 的项横跨度至多 $8w$，各行的组数至多 $m^{1-\eta+o(1)}$。$Z_i$ 不必是早矩阵的列标号。

这样，取任意 $B=\exp(Wm^{o(1)})\ge1$，任何正数 $u$，都有
$$
             \#\{i\text{ 所选}:u\le H_i\le Bu\}
                                 \le m^{a-\eta+o(1)} .              \tag{1}
$$
注意 (1) 数的是原安排的高度。实际弦高可能小得多，见 [2461](2461_separating_chord_heights_in_order_and_counting_narrow_pencils.md)。

<a id="s2"></a>

## 2　先把最小的一小部分秩长度留出来

照 [2458 第 2 节](2458_rank_dependent_star_multiplicities_at_any_superlinear_critical_power.md#s2) 一直到五段和共同标号选定，暂不取中位数。令 $p_1<p_*<\kappa$，先在全部共同标号的 $E$ 指定出现上以指数 $p_*$ 最大化。记结果为 $G_*$，纯矩形界、两侧规模及度数如该篇第 3 节。取趋于无穷的 $K=m^{o(1)}$ 使两侧规模与 $m^a$ 及度数与 $m$ 都只相差 $K$ 倍，并控制原最大度。按候选长度从小到大留出最前 $\lfloor K^{-C}|P(G_*)|\rfloor$ 个点为 $Z_0$，其中 $C$ 固定且充分大，比例记为 $t$。

先去掉 $Z_0$ 再用 $p_1$ 最大化。所得图 $G_1$ 的两侧各只丢失 $O(K^2t)$ 比例。确实删点损失旗比例至多 $K^2t$，若最大化后的两侧原比例为 $x,y$，比较删点后整图与 $G_*$ 中的纯比例界，得
$$
                         (xy)^{p_*-p_1}\ge1-K^2t .
$$
这里丢掉的行可能很不均匀。直接用 $G_*$ 的纯比例界，$Z_0$ 接到这些行的旗比例至多
$$
             (O(K^2t^2))^{p_*}=o(t/K^2)
$$
只须 $C(2p_*-1)>2+2p_*$。所以 $Z_0$ 中除 $o(|Z_0|)$ 个点外，每点在 $G_1$ 所保留行上至少还有 $m/(2K)$ 次原指定出现。记这些点为 $Z_1$。它们各自的候选长度不大于 $G_1$ 中任何点的候选长度。

<a id="s3"></a>

## 3　在外接点中选一个能切开许多行的位置

在 $D$ 中看 $Z_1$ 的指定出现。每点都有 $m^{1-o(1)}$ 次，总量 $m^{a+1+o(1)}$。截去短行并把其余行截齐到同一长度 $l=m^{1+o(1)}$，仍有 $m^{a+o(1)}$ 行。将 $Z_1$ 按候选长度排序，并列任取次序。存在一个切口，使 $m^{a+o(1)}$ 条行在切口两边各有至少 $l/5$ 个点。

证明如下。按排序把 $Z_1$ 等分成 $L=m^{o(1)}$ 个连续块，$L$ 取充分大的次幂因子。若一条行至少有 $l/2$ 项在同一块，则分给一块。各块点数除以 $m^a$ 为 $x_j$，分配行数除以 $m^a$ 为 $y_j$。由 [2359](2359_rectangle_expansion_for_any_superlinear_critical_depth_table.md#s1)，分配的这些行在本块的旗数除以 $m^{a+1}$ 至多
$$
         m^{o(1)}(\max x_j)^{2\kappa-1}
                    (\sum x_j)^{1-\kappa}(\sum y_j)^\kappa .
$$
前面的次幂因子可先固定，取 $L$ 足够大使这类行数不足一半。余行总有某个块边界使两边各有至少 $l/5$ 项，取最常用的边界即可。

令 $s$ 为左边最大的候选长度，$w=s/8$。左边项作 $Z_i$，右边作 $T_i$。由 [953 引理 1](953_a_light_child_at_every_prescribed_rank_in_a_true_row.md) 两侧分别有第 1 节要求的跨度和窗口界。所有 $G_1$ 核心点也有右侧的窗口界。在 $B_1,B_2$ 两段用切口左边全部点的指定出现作 [2458 式 (3)](2458_rank_dependent_star_multiplicities_at_any_superlinear_critical_power.md#s2) 的计数，因左边有 $m^{a+o(1)}$ 个点，两段增长保持。现在才对 $G_1$ 作该篇第 3 节的归一化和第 4 节的斜率筛选。$G_1$ 本已满足纯 $p_1$ 界，归一化的极差和路径都只在核心上算。每个 $Z_1$ 点接着核心行，故新纵坐标仍有 $m^{O(1)}$ 上界。

斜率筛选的损失由 [2458 式 (1)](2458_rank_dependent_star_multiplicities_at_any_superlinear_critical_power.md#s1) 的严格不等式为 $m^{-\Omega(1)}$ 比例。再用 $p_0$ 最大化，与第 2 节同样比较可知，少掉的行也只占 $m^{-\Omega(1)}$ 比例。最多 $m^{a-\Omega(1)}$ 个 $Z_1$ 点在所留行上已不足 $m/(4K)$ 次原出现，因原最大度为 $m^{1+o(1)}$。从 $T_i$ 去掉这些点，再放弃失去半数以上 $T_i$ 的行。仍有 $m^{a+o(1)}$ 行。用余下 $T_i$ 的并集作 $P_+$。只接回原来就在 $G_*$ 上的旗，横窗条件对同一行的核心和外接点一起有效。这个步骤不要求删除过的核心旗也加回。

<a id="s4"></a>

## 4　每组只在一档里付费

置 $P_0=\max(2,1/(160s))$，同 [2458 第 2 节](2458_rank_dependent_star_multiplicities_at_any_superlinear_critical_power.md#s2)，$\ln P_0\ge (\ln(8/w))/15$。在 $[u,Bu]$ 内分相邻倍率 $P_0$ 的档，只有 $m^{o(1)}$ 档。每一档中只数 $Z_i$，按**原时序**。每个秩组内的这些点在半宽 $H_i\min(10s,1/100)$ 的仿射带内，同档的每次先前出现高度至少为该半宽的十六倍。选 $t_0=m^{1-\eta+o(1)}$，次幂因子充分大，由 [1818 式 (2)](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md) 乘每行组数 $m^{1-\eta+o(1)}$，每行已有至少 $t_0$ 次同档历史的这些点少于 $|Z_i|/2$。其余每标号在这档只付 $t_0$ 次。故行数至多 $m^{a+o(1)}t_0/m^{1-o(1)}$，对档求和得 (1)。
