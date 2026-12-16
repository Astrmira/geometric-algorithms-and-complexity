# 202　三维每个指定尺度上都可降低反 Ackermann 因子的幂

2026-12-16 · [手册原始第 7 问](151_handbook47_cuttings_and_exact_subdivisions.md) · [原三维上界](166_three_stage_cutting_with_ordered_vertical_gaps.md) · [三维精确端](194_vertices_next_to_boundary_chambers.md) · [候选以外的实际费用](200_size_after_reinserting_the_last_triangles.md) · [删样后保住四面体](201_survival_of_a_shortened_roof_under_thinning.md)

这是研究笔记中的书面推导。所有计数均指实空间中允许边界细分不匹配的单形切割。下面的首项仍有一个不受常数控制的因子。

<a id="result"></a>

## 1　结论

给定 $\mathbb R^3$ 中 $n\ge1$ 张有标号的闭三角形。$m$ 是有公共点的无序三元组数，$1\le r\le n$，记
$$
            p=r/n,\quad A=1+\alpha(\lceil r\rceil+2),\quad
            a=mp^3/r^2,\quad L_A=1+\log(2+A).
$$

**定理 1。** 存在绝对常数 $\xi<1$，对每个指定的 $r$ 都有大小至多
$$
              \boxed{\,O(r^2 A^\xi+mp^3)\,}                 \tag{1}
$$
的单形切割。每个开内部至多遇到 $1/p$ 张原三角形。在 $a\le A$ 时还得到
$$
       O\big(mp^3+r^2\sqrt A (1+a)^{(1-\eta)/2} L_A^5\big), \tag{2}
$$
其中 $0<\eta<1$ 取自 198 引理 1。因此 $a=O(1)$ 时可用 $O(r^2\sqrt A L_A^5)$，也可对每个预先固定的 $\delta>0$ 写成 $O_\delta(r^2 A^{1/2+\delta})$。精确分割的稀疏情形另有 193 中没有 $L_A^5$ 的平方根上界。

## 2　分开计算真正受到改动的格

先作一般位置证明，采用 198 §1 的抽样及记号。最后一批 $U$ 的抽样率为 $p$。由 166 式 (9)，不缩短墙时，原样本及只把 $U$ 减半的样本都有
$$
       \mathbb E[Z(U)+Z(U')]=O(r^2 A+mp^3),                 \tag{3}
$$
此处 $Z$ 是 201 §1 的全部旧凸格顶点数。$a>A$ 时直接用 166 定理 1，已是 $O(mp^3)$。以下取 $a\le A$。

设 $D_0=(1+a)^{1-\eta}$，选择
$$
      b=\max\{1,\lceil\sqrt{A/D_0}\rceil\},\qquad
      F=D_0 b+A/b=O(\sqrt{A D_0}).
$$
上式用了 $D_0\le1+A\le2A$。在活跃腔室内用 198–200 的缩墙分割。非活跃腔室中不作改动，该处 $R$ 腔室有界且无人工竖直墙，直接插入 $U$ 进来的真截面。对全部凸体按同一一般线性函数取锥。

写 $\mathcal T_1(U)$ 为活跃部分的四面体，$\mathcal T_0(U)$ 为其余部分。由 200 式 (1) 和三维凸多胞体的取锥计数，
$$
      \mathbb E|\mathcal T_1(U)|=O(r^2 F L_A^2),\qquad
      \mathbb E|\mathcal T_0(U)|=O(mp^3).                    \tag{4}
$$
这两个上界在末批抽样率为 $p/2$ 时也成立。活跃性由 $R$、时钟和本次末批标签确定。固定 $R$ 和时钟后，非活跃的 $R$ 腔室在删去一些末批标签后仍非活跃，因为定义涉及的 $\Omega$ 只会缩小。

<a id="tail"></a>

## 3　由候选表得到三次冲突矩

对满维四面体 $\sigma$，令 $w(\sigma)$ 为遇到开内部的全部原始标签数。按实际输出，$R\cup U$ 中没有一个标签在其中。记
$$
 N_i(y)=\#\{\sigma\in\mathcal T_i(U):p w(\sigma)\ge y\}.
$$
先看 $i=1$。201 定理 1 保证，给定大样本，每只四面体至少以绝对正概率进入小样本的候选表。条件于 $R$、时钟和 $U'$，从未进 $R\cup U'$ 的标签中补回 $U$，各标签仍独立，概率 $p/(2-p)\ge p/2$。如果候选本身遇到 $R\cup U'$，它就不能是大样本输出。否则它能保持内部为空的概率至多 $e^{-pw(\sigma)/2}$。一只几何四面体在实际分割中至多出现一次，不按候选表中的多种描述重复。由 (3)，
$$
              \mathbb E N_1(y)
              \le C (1+b)^{C_1} r^2(A+a)e^{-y/2}.           \tag{5}
$$
此处没有条件于某个旧腔室被大样本标为活跃，也没有要求候选在小样本的最终分割中使用。

对 $i=0$，固定的旧腔室依然非活跃。用 166 §7 的常数支撑保留论证，删样后该单形仍在 $\mathcal T_0(U')$ 中。由 (4) 后半得
$$
                       \mathbb E N_0(y)\le C mp^3 e^{-y/2}. \tag{6}
$$
这是使交点项免受对数损失的地方。使用 201 的更大候选表来处理所有腔室，不能直接得到同一估计。

对每个 $i$，
$$
 \mathbb E\sum_{\sigma\in\mathcal T_i(U)}(p w(\sigma))^3
                   =\int_0^\infty 3y^2\mathbb E N_i(y)\,dy.
$$
(6) 的积分为 $O(mp^3)$。在 (5) 中，$b\le 1+\sqrt A$，$A+a\le 2A$。取充分大的绝对常数 $C_2$，在 $y\le C_2 L_A$ 使用 (4) 第一式，在其余处使用 (5)。指数尾吸收 $(1+b)^{C_1}(A+a)$ 及二次积分因子，得
$$
 \mathbb E\sum_{\sigma\in\mathcal T_0(U)\cup\mathcal T_1(U)}
             \big(1+(pw(\sigma))^3\big)
     \le C\big(mp^3+r^2 F L_A^5\big).                        \tag{7}
$$
选不超过期望的实现。凡 $pw(\sigma)>1$，对真实进入的 $w(\sigma)$ 张三角形的支撑平面用通常的超平面切割，参数 $pw(\sigma)$，裁回四面体。每只父格付 $O((pw)^3)$ 即可，见 151 §4。由此证明 (2)。

## 4　保留真实三元组项

用加权算术几何平均，令 $\gamma=(1-\eta)/2$。有
$$
 \sqrt A L_A^5(1+a)^\gamma
 \le (1-\gamma)(A^{1/2}L_A^5)^{1/(1-\gamma)}
                         +\gamma(1+a).
$$
所以对任意预先固定的 $1/(1+\eta)<\xi<1$，右侧均为 $O_\xi(A^\xi+a)$。取其中一个固定值并结合大 $a$ 情形即得 (1)。按 151 §3 作紧致极限及补外部。若原来 $a\le A$，足够小的一般扰动不会新增不相交三元组的公共点，故 (2) 的参数范围也保留。证毕。

<a id="audit"></a>

## 5　与手册题面的差别

- [投影边数](190_extrema_and_the_projected_size_of_sliced_cells.md)和[缩墙前的极值与触边预算](198_preparing_the_grid_before_inserting_the_last_triangles.md)已经可以不按全部旧换面点计。[分块的周长](192_rectangular_patches_in_two_overlaid_subdivisions.md)目前仍有 $X/b$ 和 $Jb$ 两项，稀疏时分别可达 $r^2 A/b$ 和 $r^2 b$。取 $b$ 为常数不能直接去掉 $A$。
- [成对跨越](195_pairs_across_an_accessible_planar_gap.md)给出线性二次矩，但[竖列选择](199_weighted_columns_and_boundary_chords.md)对重列另付对数平方。[删样](201_survival_of_a_shortened_roof_under_thinning.md)通过小样本的候选表保留实际四面体，额外付表长对数的三次方。若要完全去掉发散因子，需要重新检查这两处费用。
- [两切片的恢复](197_rigid_strips_and_two_slice_recovery.md)控制交点坐标之间的等式。只要仍以每次横穿为代价，知道这些等式就不能直接改善 $X$。另一方面，[逐尺度和](185_sharp_average_cuttings_and_intermediate_degrees.md)限制了可能超标的尺度数，却没有排除这里指定的 $r$。

本篇没有给出三维的常数余量结论。高维的一般界仍见[单对数上界](182_single_logarithm_cuttings_in_all_dimensions.md)，不能从这里把三维指数直接移到更高维度。

[核验脚本](../experiments/verify_roof_thinning.py)检查 8,736 个竖列状态、68 个补回概率、720 组删墙、1,152 次内带保留和 1,489 次新面与取出部分的接触。另对 320 组同时削角重算整格、单等式和双等式下的最低点，含 1,568 次最低点改变。列举有限情形只检查局部步骤，不验证渐近界。

**再往后。** [延长红切口、逐批撤蓝线](203_one_sided_slits_and_nested_rectangular_grids.md)后，[精确分割](204_nested_roofs_for_exact_spatial_subdivisions.md)、[层内顶点计数](205_counting_real_planes_between_successive_roofs.md)和[相邻两轮的有限标签](206_recovering_a_layer_from_two_ages_of_walls.md)把[指定尺度的附加因子](207_polylogarithmic_in_inverse_ackermann_cuttings.md)改为 $1+\log(2+\alpha(\lceil r\rceil+2))$ 的固定次幂。
