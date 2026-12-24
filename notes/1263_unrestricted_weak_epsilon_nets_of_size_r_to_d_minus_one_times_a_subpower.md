# 1263　任意固定 $d\ge3$ 维凸集弱网的 $R^{d-1}\exp(O_d(\sqrt{\log R}))$ 上界

2026-12-24 UTC · [手册第 47.6 节第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [先前的三维证明](1256_nearly_quadratic_weak_epsilon_nets_for_convex_sets_in_three_dimensions_full_proof.md#english) · [有投影条件的上界](1245_weak_nets_with_two_unrestricted_coordinates_and_a_single_projected_volume_ratio.md#main) · [English proof](#english)

<a id="main"></a>

## 1　定理和范围

**定理 1。** 固定整数 $d\ge3$。对 $\mathbb R^d$ 中任意 $n\ge1$ 个标号组成的表 $P$ 和任意 $R\ge2$，存在至多
$$
                       R^{d-1}\exp(C_d\sqrt{\log(2R)})               \tag{1}
$$
个点，命中每个至少含 $n/R$ 个标号的凸集。网点可在输入之外。无需投影跨度、形状或一般位置条件。结论也适用于任意有限支撑概率测度。

这里 $R=1/\varepsilon$。三维得到 $R^{2+o(1)}$ 的第二条证明。更高维同一证明给出 $d-1$ 的上界主幂，与 [Rubin 的上界](https://arxiv.org/abs/2104.12654) 可直接比较。[Bhore、Browne 和 Zheng 的下界](https://arxiv.org/abs/2610.40982) 在三维为 $\Omega(R^{3/2})$，一般维的指数随维数按平方根增长。**没有得到原问的紧阶**。本证明也未给出所有维数上的 $O_d(R^{\lceil d/2\rceil})$。

<a id="charts"></a>

## 2　先选投影坐标，后看凸集

置 $t=d-1$，$k=\lceil n/R\rceil$，$E=\exp\sqrt{\log(2R)}$，$H=10^6d^6$。只要命中每份 $k$ 项子表 $S$ 的凸包。沿用 [1259](1259_positive_mass_blocks_with_two_simultaneous_orders_from_por.md#main) 的一般位置和投影。取其中 $m=2t+1$ 的组密度常数 $c_0$。先设 $R$ 充分大且 $n>(C_0R)^t$，其中 $C_0>4/c_0$。短表直接取全表。

按 [Matoušek 分块定理，见 Rubin 定理 2.8](https://arxiv.org/pdf/2104.12654#page=11)，以 $s=\lceil E^t\rceil$ 对投影作单形分块。至多 $s$ 块，每块至多 $4n/s$ 项，投影点在相应单形相对内部。任一仿射超平面严格跨过至多 $C_{\rm sp}s^{1-1/t}$ 个单形。每个非空块留一个代表。递归处理每块原点表，门槛为
$$
                      \lambda k/s^{1-1/t}.
$$
$\lambda$ 为足够小的维数常数，下文选定。假设 $K=\operatorname{conv} S$ 未命中，则每块中的 $S$ 项数严格小于此门槛。

一份投影方案包括可逆矩阵 $T$ 和 $2t+1$ 组各比值的正有限闭区间，各相邻组满足 1259 的 $H$ 倍分离。把坐标正性和每一界的测试都列出，共至多 $J_d$ 个线性符号。对这些符号在全部代表上的每一种**可实现**记录，预选一个满足全部方案要求的实现。测试在投影空间中为仿射符号，单项只有 $s^{O_d(1)}$ 种记录，故总数至多 $E^{O_d(1)}$。常值测试也包括在内。

对任意一个方案，至多 $J_d C_{\rm sp}\lambda k$ 个 $S$ 项的符号记录会与所在块的代表不同。因为相对内部的两点若符号不同，测试超平面必严格跨过该块。取 $2J_d C_{\rm sp}\lambda<c_0/2$。对 $S$ 用 1259 得到方案和有序组。用代表记录相同的预选方案替换它，至多损失 $2J_d C_{\rm sp}\lambda k$ 项。每组还剩至少 $ck$ 项，$c=c_0/2$。各组的原空间齐次行列式同号性质保留，因为只删项，不补入其他符合新投影条件的标号。

<a id="local"></a>

## 3　每个预选方案的局部费用

对每个预选方案，按 $B_0,A_1,\ldots,A_t,B_t$ 排列，采取以下两份固定网。

1. 对 $A_1,\ldots,A_t$ 的投影区间，在 $u_0=1$ 图中用 [1260](1260_reading_each_adjacent_ratio_by_a_fixed_line_with_two_proportional_blocks.md#main) 的 $t$ 条直线。对各直线原像二维平面按 [1258](1258_simultaneous_concentration_of_the_whole_transversal_table_in_every_fixed_dimension.md#main) 取网，按 [1260 第 3 节](1260_reading_each_adjacent_ratio_by_a_fixed_line_with_two_proportional_blocks.md#bins) 取逆像。代价 $R^t E^{O_d(1)}$。若 $K$ 仍未被击中，每个 $A_i$ 内有至少 $k/E^{C_1}$ 项使自身 $r_i$ 的变化倍率至多 $1+1/H$，$C_1$ 只依赖 $d$。这里 $n>(C_0R)^t$ 使 $k/E^{C_1}$ 趋于无穷。
2. 在所有 $u$ 正的输入标号组成的有序 $t$ 元组上，预计算 [1262 式 (1)](1262_a_prescribed_positive_combination_of_d_minus_one_labels_in_a_common_small_hull.md#main) 的原空间点 $F_T(a)$。对这张至多 $n^t$ 项的点表取单形强网，允许退化，门槛为 $k^t/E^{tC_1+1}$。由固定维 VC 强网，费用 $R^t E^{O_d(1)}$。点表允许重复，实际输出为抽中的像点。

若第一份网未命中，在各 $B_j$ 中任选一个真标号。由 [1261](1261_alternating_sides_and_monotone_gap_slopes_give_two_sided_cancellation.md#main) 与 [1262](1262_a_prescribed_positive_combination_of_d_minus_one_labels_in_a_common_small_hull.md#main)，至少 $\tfrac12(k/E^{C_1})^t$ 个真元组的像点落在同一个 $O_d(1)$ 项真标号的凸包内。该凸包由常数个内部单形覆盖，由 Carathéodory 定理，取全部至多 $d+1$ 项子集的凸包即可。有一个单形达到第二份网的门槛，并且整个单形都在 $K$ 内。矛盾。

以上只预选代表、方案、截面网和元组像点的强网。无须枚举 $S$、真实各组、实际距离档、间隔点或辅助点。连同全部方案，局部费用至多 $R^t E^{C_2}$。

<a id="sum"></a>

## 4　递归和退化

各块所需比值至多 $Q=C_3R/s^{1/t}$，其中 $C_3=4/\lambda$。令 $R$ 充分大，则 $2\le Q<R$，且
$$
       \sqrt{\log(2R)}-\sqrt{\log(2Q)}\longrightarrow 1/2 .
$$
以 $A R^t E^D$ 为归纳界，所有子问题合计所占比例至多 $C_3^t\exp(-D/3)$。先选 $D>C_2$ 使该比例小于 $1/2$。局部费用在 $R$ 充分大时也小于一半。用经典固定比值弱网定理覆盖有界 $R$，增大 $A$ 即可。该递归也可按标号数归纳，每个非空子块比原表小。把 $A$ 吸收入指数常数即得 (1)。

有限份 $k$ 项凸包中，每个原先空交的子族在充分小扰动后仍空交，否则共点有收敛子列落在原交中。故可同时扰动至两处一般位置。把每个扰动后的网点换成原表上它所命中诸凸包的公共点，不增加数目。对有理权重用重复标号，对实权重以总变差小于 $1/(2R)$ 的有理权重逼近并使用 $2R$。$\square$

<a id="english"></a>

## English proof

**Theorem.** For each fixed $d\ge3$ and $R\ge2$ every finite list in $\mathbb R^d$ admits a weak $1/R$-net for convex sets of size (1), without any restriction on the projected spread. The same holds for finitely supported probability measures. The estimate leaves a gap to the [known lower bound](https://arxiv.org/abs/2610.40982), including in three dimensions.

Put $t=d-1$, $k=\lceil n/R\rceil$, $E=\exp\sqrt{\log(2R)}$, $H=10^6d^6$. Work in the two general positions of [1259](1259_positive_mass_blocks_with_two_simultaneous_orders_from_por.md#main), with its density $c_0$ for $2t+1$ groups. It suffices to hit the hull of every $k$-sublist $S$. Work for large $R$, taking the input if $n\le(C_0R)^t$ for $C_0>4/c_0$.

Apply [Matoušek's simplicial partition theorem in Rubin's Theorem 2.8](https://arxiv.org/pdf/2104.12654#page=11) in the projection, with $s=\lceil E^t\rceil$. At most $s$ blocks have at most $4n/s$ labels each in relative interiors of simplices. Every hyperplane strictly crosses at most $C_{\rm sp}s^{1-1/t}$ of them. Keep one representative per nonempty block. Recurse on the original points of each block at threshold $\lambda k/s^{1-1/t}$ for a small dimensional constant $\lambda$. If $K=\operatorname{conv}S$ is missed, each block has fewer than this many labels of $S$.

A projected choice consists of the invertible matrix $T$ and the positive bounded closed intervals for the $2t+1$ groups with the required $H$-separation. List the at most $J_d$ affine sign tests of positivity and interval membership. For each realizable record of signs on the representatives preselect one admissible choice. There are at most $s^{O_d(1)}=E^{O_d(1)}$ records by affine sign counting. At most $J_d C_{\rm sp}\lambda k$ labels of $S$ disagree with their representative for any one choice, since disagreement forces strict crossing. Use $2J_d C_{\rm sp}\lambda<c_0/2$. Apply 1259 to $S$ and replace its projected choice by the preselected one with the same record. After dropping disagreements for both choices at least $ck$ labels remain per group, $c=c_0/2$. The full determinant condition survives because groups only shrink.

For every preselected choice order the groups as $B_0,A_1,\ldots,A_t,B_t$. Use two fixed nets.

1. On the positive chart prescribe the $t$ lines of [1260](1260_reading_each_adjacent_ratio_by_a_fixed_line_with_two_proportional_blocks.md#main) from the $A_i$ intervals and apply [1258](1258_simultaneous_concentration_of_the_whole_transversal_table_in_every_fixed_dimension.md#main) to their inverse image planes. Invert as in [1260 §3](1260_reading_each_adjacent_ratio_by_a_fixed_line_with_two_proportional_blocks.md#bins). At cost $R^t E^{O_d(1)}$, a missed $K$ gives at least $k/E^{C_1}$ labels per $A_i$ whose own $r_i$ varies by a factor at most $1+1/H$. These sizes tend to infinity.
2. Compute [1262 (1)](1262_a_prescribed_positive_combination_of_d_minus_one_labels_in_a_common_small_hull.md#main) on all ordered $t$-tuples of input labels with positive coordinates $u$. Take a strong net for possibly degenerate simplices on this list of at most $n^t$ image points at threshold $k^t/E^{tC_1+1}$. The fixed-dimensional VC bound costs $R^t E^{O_d(1)}$.

If the first net misses, choose one true label in each $B_j$. By [1261](1261_alternating_sides_and_monotone_gap_slopes_give_two_sided_cancellation.md#main) and [1262](1262_a_prescribed_positive_combination_of_d_minus_one_labels_in_a_common_small_hull.md#main) at least $\tfrac12(k/E^{C_1})^t$ true tuples map into the same hull of $O_d(1)$ true labels. By Carathéodory this hull is covered by a constant number of simplices inside it. One reaches the second threshold and is contained in $K$. This contradiction needs no enumeration of actual groups, bins, gaps or auxiliary labels.

All local costs together are at most $R^t E^{C_2}$. Each child ratio is at most $Q=C_3R/s^{1/t}$, $C_3=4/\lambda$. For large $R$, $2\le Q<R$ and $\sqrt{\log(2R)}-\sqrt{\log(2Q)}$ tends to $1/2$. In an induction bound $A R^t E^D$ the children cost at most a fraction $C_3^t\exp(-D/3)$. Choose $D>C_2$ making this below half. The local fraction is below half for large $R$. Use the classical weak net theorem for bounded ratios and increase $A$, then absorb it into the exponent.

Any empty intersection among the finitely many hulls remains empty under sufficiently small perturbations by compactness. Perturb to both general positions and replace each net point by an original common point of the hulls it hit. Use repeated labels for rational weights and total variation error below $1/(2R)$ with parameter $2R$ for real weights. $\square$
