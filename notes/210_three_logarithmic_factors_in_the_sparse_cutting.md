# 210　三维指定尺度的删样无需再付费用

2026-12-16 · [手册问题](151_handbook47_cuttings_and_exact_subdivisions.md) · [三步抽样](166_three_stage_cutting_with_ordered_vertical_gaps.md) · [实际大小](205_counting_real_planes_between_successive_roofs.md) · [候选表的界](207_polylogarithmic_in_inverse_ackermann_cuttings.md) · [共用蓝线选择](208_keeping_a_selected_grid_when_last_walls_disappear.md) · [实际四面体的保留](209_constant_support_for_actual_layer_tetrahedra.md)

<a id="result"></a>

## 1　上界

对三维中 $n$ 张有标号的闭三角形和 $1\le r\le n$，令 $m$ 为真实相交三元组数，并写
$$
 p=r/n,\quad a=mp^3/r^2,\quad A=1+\alpha(\lceil r\rceil+2),
 \quad L=1+\log(2+A).
$$
取 198 引理 1 中的绝对常数 $0<\eta<1$。

**定理 1。** 每个指定的 $r$ 都有内点两两不交、覆盖全空间、每个开内部至多遇到 $n/r$ 张输入的单形切割，大小为
$$
                   \boxed{O\big(mp^3+r^2(1+a)^{1-\eta}L^3\big)}.       \tag{1}
$$
由此任意密度下可取 $O(mp^3+r^2 L^{3/\eta})$，而 $mr\le n^3$ 时为 $O(r^2 L^3)$。

<a id="proof"></a>

## 2　两份实际分割

当 $a>A$ 时直接使用 166 定理 1。其余先取一般位置和外框。按 198 建立 $R$、时钟和 $U$，标记与蓝线随机方式用 208。写
$$
                   G=mp^3+r^2(1+a)^{1-\eta}L^3.
$$
由 208 式 (1)，最后红带数之和期望仍为 $O(r^2(1+a)^{1-\eta})$。每轮的块数、相邻轮公共块数及例外边数的期望都有同一界。205 §§2–4 只用这几项计每轮所需的列数，按 199 式 (2) 控制列重。其证明不要求每块宽、高另有上界。因此连续 $O(L)$ 轮的实际顶点期望总和为 $O(G)$，包括非活跃部分。三维取锥每只格的四面体数为顶点数的常数倍以内。

将 $U$ 的每个标签独立保留一半为 $U'$，其余数据均不动。$U'$ 取样率是 $p/2$，**前两步仍用 $p$**。上段同样给出
$$
                  \mathbb E |\mathcal T(U')|=O(G).
$$
具体地，198 式 (1) 中 $\Omega$ 的边缘概率仍在 $[p,5p]$。以一或两张末批标签参与为上界时概率只会减小。完整列、沿真交线的区间和 195 中的跨越费用都仍可用同一个 $p$ 估计。没有把旧的列或选中的块当作独立于 $U'$。

记 $w(\sigma)$ 为实际进入四面体开内部的原输入数。按 209 定理 1，对任意 $y\ge0$，
$$
\begin{aligned}
 2^{-b}\,\mathbb E\#\{\sigma\in\mathcal T(U):p w(\sigma)\ge y\}
 &\le\mathbb E\#\{\sigma\in\mathcal T(U)\cap\mathcal T(U'):
                                             p w(\sigma)\ge y\}\\
 &\le e^{-y/2}\mathbb E|\mathcal T(U')|.
\end{aligned}                                                       \tag{2}
$$
第一步固定大样本及所有选择，再独立减半。第二步固定 $R$、时钟、蓝线选择和 $U'$。小样本输出是这些资料的函数，其他每个非 $R$ 标签条件独立地以 $p/(2-p)\ge p/2$ 补回。若一只小样本四面体也在大样本中，则其所有 $w$ 个实际冲突标签都没有被补回。这个必要条件就足够。

在 (2) 取 $y=0$，再乘 $3y^2$ 积分，有
$$
             \mathbb E\sum_{\sigma\in\mathcal T(U)}
                             (1+(p w(\sigma))^3)=O(G).
$$
取一份至多为期望的实现。对 $pw>1$ 的四面体用实际冲突的支撑平面作参数 $pw$ 的超平面切割并裁回。按 151 §§3–4 处理极限和无界部分即得 (1)。由
$$
 (1+a)^{1-\eta}L^3\le(1-\eta)(1+a)+\eta L^{3/\eta}
$$
得一般密度的形式。证毕。

## 3　剩余的两处损失

在 (2) 中，从实际大小到三次冲突矩已经只用绝对常数。207 §3 所列三项中还保留两项。

- 一共 $O(L)$ 轮。即使无需任何抽样，204 在稀疏精确端仍付此项。
- 每轮从列数变成列上截线数的二次矩时，199 与 205 的现有估计另付 $O(L^2)$。这里用了全部旧梯形的尾部来估计少得多的实际列。要直接在列上作减半，必须分清 $R$ 和 $U$ 的身份。只删 $U$ 保住了实际切口，却不会使列里的 $R$ 空隙变窄。

因此尚未得到原始第 7 问。[任意维度的结果](182_single_logarithm_cuttings_in_all_dimensions.md)和[跨切片的同时恢复](197_rigid_strips_and_two_slice_recovery.md)分别给出其他维度的上界与三维可能反例的必要条件。

[有限核验](../experiments/verify_stable_wall_blocks.py)在有可删竖墙、固定蓝线和标签触发的角标记的网格上，逐一核对 59,789 个块的 377,326 次保留，其中 43,122 次同时有留下和消失的内部墙。只保外墙在 12,995 个块上失败。另从有理数半空间重建取锥，94 只单形符合保留全部顶点紧支撑及可行性的条件，其中 83 只所在的新旧凸格互不包含。脚本只检查这两类有限模型。

**后续检验。** [抽象图册的下界](217_sharp_atlas_bound_in_terms_of_ordinary_crossings.md)说明仅给特征总数和普通横穿总数时存在对数代价。[固定凹屋面下的逐条撤线](226_thinning_closed_polygons_below_a_fixed_roof.md)允许用真正改变的块计费，已用于[一类真实输入的紧阶](228_sharp_first_term_for_two_projected_layers.md)。这没有证明一般情形中 $L$ 必不可少。
