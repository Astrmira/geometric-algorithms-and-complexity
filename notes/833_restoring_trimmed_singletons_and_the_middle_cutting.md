# 833　单格可以全部拿掉，新增中间层的闭接触仍可按立方求和

2026-12-19 · [English proof](#english) · [旧行](630_exponential_conflict_moments_on_both_end_states_of_the_roof_sweep.md#rows) · [中间部分](631_the_middle_cutting_can_avoid_all_marked_triangles.md#main) · [余域](632_linear_weighted_trace_complexity_in_the_entire_remaining_domain.md#main) · [有序读回](639_exponential_transfer_by_short_paths_in_several_ordered_tables.md#main) · [沿折线传送](654_transporting_a_negative_chord_end_along_a_true_fold.md#main) · [蓝并归还](655_temporary_blue_cuts_with_nearby_witnesses_and_a_return_to_the_original_columns.md#return) · [临时中间层](820_extending_the_column_tree_bound_to_broken_cycles.md#core) · [行的重复](825_a_quadratic_account_for_rows_cut_at_selected_red_seams.md#main) · [横向延长](830_extending_every_rectangular_band_after_symmetric_horizontal_trimming.md#main)

<a id="main"></a>

## 1　对同一旧列上的所有子列一齐作蓝并

取 830 的固定 $k,s$。在每条旧列上把子列各自的四角图沿蓝线平衡归并至旧列图。这些图间的闭层计入中间部分。单格自己的图就是真高度，将所有单格从余下曲面删去。记剩下的长子列曲面为 $S_s$，扩大的中间闭集为 $P'$。

**引理 1。** 子列数及 $S_s$ 的周长期望为 $O_{s,k}(N)$。每个子列图和每次归并的闭层都有可求和的非真面闭接触指数矩。特别地，将新增闭层沿下图仿射片分为常面数凸父体 $P$，有
$$
                      \mathbb E\sum_P (1+\omega(P))^3
                                  =O_{s,k}(N).                    \tag{1}
$$
允许保留零厚度片作计数用。

**证明。** 每条蓝接触至多开 $2s$ 个单位，接触数按旧边界端点计。每去掉一个单格至多露出两个红单位。故计数成立。

这里用 655 的临时终态图及最后的归还，不用该篇中间的无多米诺假设。核对如下。按子列数平衡二分，每个节点是一条旧列内的一个区间。叶子全部保留。按所含子列数在 $[2^j,2^{j+1})$ 分档，同档区间在每道旧墙侧上覆盖深度有界。两个区间端点都可沿同一普通折线在 $s+1$ 列以内找到旧记录。按 654 得红弦的纯标记指数和，按 633、648 及来源的有界重数得蓝边的指数和。由 629 式 (3) 的边界读取，图上的纯标记也有每档 $O_{s,k}(N)$ 的指数和。一次蓝并的闭层由两个孩子的图控制，孩子在母档内也有界重叠。

把 831 的单端记录按 655 第 2 节放在旧格的相应墙侧上。合并时从中间的端点记录沿同侧到两端，叶子只取两端。从保住的同一格及真支撑即可知另一侧的三个位置，叶子为两个。按 639，每档实际闭接触权的指数和期望也是 $O_{s,k}(N)$。使用相同空间轴时，按实际扇区和高度计算，读过的区间位于节点的行范围中。每档节点数期望 $O_{s,k}(2^{-j}N)$，取小指数用柯西不等式求和。叶子有任意高度，特别包括全部单格。得 (1)。$\square$

<a id="domain"></a>

## 2　行权与余域

**引理 2。** $S_s$ 的原极大行 $\rho'$ 满足
$$
                \mathbb E\sum_{\rho'}e^{c\omega(\rho')}=O_{s,k}(N).
$$
用 $\Omega'_R=\Omega_R\setminus P'$ 替换 632 的 $\Omega_R$ 后，实际相交对的连通段加权总数期望仍为 $O_{s,k}(N)$。$S_s$ 每条长子列在自己的高度范围内恰以子列图为中间部分的新边界。

**证明。** 只沿蓝线开缝不拆散原行。删去单格时，新增红端都面对所删单格，按引理 1 付费。两道蓝边仍为普通直通真交段，行内短截段仍落在内点互不相交的空凸四边形中。故 630 第 4 节原样适用。也可在旧行的各次断开处使用 825 的区间恒等式及其高阶版本。

在每只旧列投影内，蓝并夹层恰好填到各子列的图。由 629 在各列端等于真高度，且不低于旧列图。两岸的中间部分分别解释，在共墙取并。对每一对实际三角形，交段每遇一只新增闭凸父体，至多多断一次。包括退化接触，用 (1) 的平方部分及 632 即得。沿墙转入邻列时，邻格旧中间凸体的下沿仍不高于本列两端弦；扩大中间部分不破坏此不等式。故 824、827 对新余域的侧点论证仍成立。$\square$

实际取体时对 (1) 的满维部分用 635 第 4 节。旧中间部分仍按 631 处理。记录所有退化接触只为计算余域中的线段，不要求加入退化四面体。

<a id="english"></a>

## English proof

### 1. Returning to the old column graph

For fixed $k,s$ as in Note 830 merge the subcolumn graphs along blue lines in balanced order within each old column. Add the swept closed layers to the middle part. Remove singleton subcolumns, whose graph equals the roof. Write $S_s$ for the remaining surface and $P'$ for the enlarged closed middle set.

**Lemma 1.** The expected subcolumn count and perimeter of $S_s$ are $O_{s,k}(N)$. The subcolumn graphs and closed merge layers have summable exponential moments of nontrue closed contact weights. In particular the constant-facet convex parents $P$ obtained by splitting at the lower affine pieces satisfy
$$
                      \mathbb E\sum_P (1+\omega(P))^3
                                  =O_{s,k}(N).                    \tag{1}
$$
Degenerate pieces are allowed for counting.

Each blue contact opens at most $2s$ units and their number is charged to old boundary endpoints. Each singleton removal exposes at most two red units. For pricing use the terminal graphs and final return of 655, which do not use the domino restriction on the intervening sweep. In a balanced tree by subcolumn count, keep all leaves and group nodes by size in $[2^j,2^{j+1})$. The intervals of one class have bounded overlap on each old wall side. Their endpoints have witnesses within $s+1$ columns along the ordinary fold. Use 654 for the pure marks on the red chords and 633, 648 with bounded source multiplicity for the blue edges. By (3) of 629 the graphs have a summable exponential bound per class. A closed merge layer uses its two children, also of bounded overlap within the parent's class.

Place the single-end records of 831 on the corresponding old wall sides as in Section 2 of 655. From the middle endpoint read the two outer endpoints on the same side, or just read the two ends for a leaf. The retained cell and true supports give the opposite positions. The walks stay within the node interval, measured by actual sector and height. Note 639 gives an $O_{s,k}(N)$ expected exponential sum per class for actual contacts. The expected class size is $O_{s,k}(2^{-j}N)$. Reduce the exponent and apply Cauchy–Schwarz to sum the classes. This includes all singleton leaves and gives (1). $\square$

### 2. Rows and residual domain

**Lemma 2.** For the maximal rows $\rho'$ of $S_s$,
$$
                \mathbb E\sum_{\rho'}e^{c\omega(\rho')}=O_{s,k}(N).
$$
The expected weighted count of connected pair segments in $\Omega'_R=\Omega_R\setminus P'$ remains $O_{s,k}(N)$. The new middle boundary in each long subcolumn is its own graph.

Blue openings preserve rows. Each new red end due to a singleton removal faces that singleton and is paid by Lemma 1. The blue sides remain ordinary straight true segments and the interior short traces use disjoint empty convex quadrilaterals. Apply Section 4 of 630, or sum the integer moment identities of 825 over breaks of the old rows.

The added layers fill exactly to the subcolumn graphs, which reach the roof at their ends and stay above the old graph by 629. Take the union of the two closed contributions on a shared wall. A pair gains at most one additional segment per new closed convex parent it meets, including degenerate contacts. Use the square bound from (1) and 632. The lower graph of the old opposite middle body is still no higher than the chord of the near column's roof ends. Enlargement preserves this inequality. Hence the wall arguments of 824 and 827 apply to the new residual domain. $\square$

For actual cutting use Section 4 of 635 on the full-dimensional parents and 631 on the old middle region. Degenerate contacts are retained only for counting.
