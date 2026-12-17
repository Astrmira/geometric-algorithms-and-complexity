# 151　手册第 7 问的计数、分割和稀疏情形

2026-12-16 · [研究计划](../docs/monograph-plan.md#q7) · [题面](https://www.csun.edu/~ctoth/Handbook/chap47.pdf#page=22) · [定义和定理 47.5.1–2](https://www.csun.edu/~ctoth/Handbook/chap47.pdf#page=19)

## 1　究竟要分割什么

固定 $d\ge3$。输入为 $\mathbb R^d$ 中 $n$ 个有标号的闭 $(d-1)$ 维单形组成的族 $S$。用 $m=m(S)$ 表示有公共点的无序 $d$ 元子族数。给 $1\le r\le n$，要求找一族闭的满维单形，内部两两不交，覆盖整个空间，对每个单元 $\Delta$ 都有
$$
w_S(\Delta)=\#\{s\in S:s\cap\operatorname{int}\Delta\ne\varnothing\}\le n/r.
$$
允许标准的无界单形，见[切割的定义](https://www.cs.princeton.edu/~chazelle/pubs/handbookEli.pdf#page=6)。只数进入单元内部的输入。落在公共边界上的输入不算。没有要求相邻单元沿完整公共面拼合。称这种分割为 $1/r$-切割。目标是
$$
\#\mathcal D=O_d\big(r^{d-1}+m(r/n)^d\big). \tag{1}
$$
若一条旧结果给 $O_{d,\xi}(r^{d-1+\xi}+m(r/n)^d)$ 对每个固定 $\xi>0$ 成立，不能令 $\xi$ 随 $r$ 改变而仍沿用同一常数。这里的问题恰在第一项。

<a id="sources"></a>

## 2　文献中两个容易混同的地方

| 来源 | 可核对的内容 | 使用范围 |
|---|---|---|
| [Mustafa–Varadarajan 定理 47.5.2](https://www.csun.edu/~ctoth/Handbook/chap47.pdf#page=19)和 [Mustafa–Pach 定理 B](https://lipn.fr/~mustafa/Research/Papers/intersectionhypergraphs_j.pdf#page=3) | $m$ 按有公共点的 $d$ 元组算，$d\ge3$ 时首项含任意固定 $\xi>0$ 的额外幂次 | 与原题相同的冲突单位 |
| [Rafalin–Souvaine–Tóth，第 3 页](https://link.springer.com/content/pdf/10.1007/s00454-009-9158-2.pdf#page=3) | 相关工作段落将 $O_d(r^{d-1}+K(r/n)^d)$ 归于 Pellegrini，$K$ 表示排列顶点数 | 这句话在该文中是文献转述。该文自身研究三维两两不交的平面区域等情形 |
| [Pellegrini 作者页](https://webhost.services.iit.cnr.it/staff/marco.pellegrini/publications2.html)的[作者稿](https://webhost.services.iit.cnr.it/staff/marco.pellegrini/papiri/seg-tre.ps)，1995-10-06，第 8–12 页，尤其是第 11 页引理 5 与式 (2) | 以 $r_0$ 为固定分支参数，递推的首项为 $r_0^{k(d-1+\xi)}$，在 $r=r_0^k$ 时仍带 $\xi$ | 区分局部覆盖与完全覆盖的两层搜索树。节点数、关联数据量和一个同时对所有输入有效的空间分割需分别核对 |
| [Algorithmica 期刊版](https://doi.org/10.1007/BF02523679)，1997 | 可访问的公开摘要列出平面计数与查询结果 | 本次未能从出版页直接核对期刊全文的高维递推，不据作者稿断言定稿逐行相同 |

**继续追到递推的证明。** [Rafalin–Souvaine–Tóth 作者版第 3 页](https://csabatoth.org/13disks.pdf#page=3)写的是参考文献 [30]，[表尾第 19 页](https://csabatoth.org/13disks.pdf#page=19)对应 1997 年的 *Algorithmica* 论文。Pellegrini 的 1995 年作者稿引理 5 把递推证明指向 [Pel94b]。在[后一工作的作者版](https://webhost.services.iit.cnr.it/staff/marco.pellegrini/papiri/siam-ploc.ps)（1996-05-20，SHA-256 为 `2a2718caf8c8323092738a00e4800d24e8cc3b8f56d00756120c97df85895e78`），一般相交时第 11–12 页式 (4)、引理 5 与式 (8) 由先给 $\xi>0$ 再选大常数 $r_0$ 来吸收 $c(\ln r_0)^d/r_0^\xi$。第 21–22 页引理 7 则在内部两两不交时通过垂直排序把父格系数中的 $r_0^{d-1}$ 降为 $r_0^{d-2}$，可用 $1/r_0$ 吸收。两处定理的输入条件不同。[SIAM 正式摘要](https://doi.org/10.1137/S0097539793256880)也分别给出带 $\xi$ 与不带 $\xi$ 的存储界。存储结论自身没有给出对所有 $r$ 的同时切割。

取 $d=3,m=0$ 就能看清差别。$r^2\ln r$ 对每个固定 $\xi>0$ 都是 $O_\xi(r^{2+\xi})$，因为 $r^{-\xi}\ln r\le 1/(e\xi)$。它与 $r^2$ 的比值却趋于无穷。这里仅举逻辑上的例子，未给出需要 $r^2\ln r$ 个单元的几何实例。

1995 年作者稿文件的 SHA-256 为 `bcfacae06a85b20e6926e5d9c8a30d74062c610d01d0829fc723df91a3a3ef99`。若有另一个给出无损递推的版本，应核查具体定理、参数和覆盖方式。暂时不把第二行当成已经证明 (1) 的依据。

**为何分别处理还需合并。** 本文用空间内部的相交来定义两类覆盖，Pellegrini 的层次结构则另用垂直投影来定义。在父单元里，称一个进入内部的输入为局部覆盖，若其相对边界也进了内部。否则它的支撑超平面在父单元内部的截面全部属于输入，称为完全覆盖。后者可作超平面处理，这是因为开凸截面连通。若分别给两类输入做切割，仅把两份单元列表相加会重叠。把一组沿 $x$ 坐标的等宽条带和一组沿 $y$ 坐标的等宽条带放在立方体中，各有 $k$ 条，各自可用 $O_d(k)$ 个单形，公共细分至少要 $k^2$ 个。这说明需要单独控制合并成本，不能据此排除更聪明的联合分割。

**另一个常见误差。** [de Berg–Schwarzkopf 的早期报告 §2.3](https://pure.tue.nl/ws/portalfiles/portal/4424579/390175.pdf#page=8)用三维的逐边切片，列出带反 Ackermann 函数的大小估计。后来的[三角形垂直分解论文第 3 页](https://link.springer.com/content/pdf/10.1007/BF02716578.pdf#page=3)明确讨论了这种切片依赖先前墙面、缺少局部确定性的问题。对随机抽样后的任意一种三角化，不能由“对固定单元抽样未命中概率很小”直接推出“抽样后自适应选出的每个单元都很轻”。

<a id="general"></a>

## 3　计数口径与退化情形可以严格处理

**一般位置。** 记 $K$ 为排列顶点数。一般位置下，所有来自 $d$ 个不同单形的相交顶点都来自有公共点的 $d$ 元组，每个元组至多贡献一个。其余顶点由至多 $d-1$ 个不同单形的面横截确定。给定这些标签，面选择数至多为维数常数，每种零维仿射交至多给一点。因此
$$
K\le m+O_d(n^{d-1}),\qquad
K(r/n)^d\le m(r/n)^d+O_d(r^{d-1}). \tag{2}
$$
这里最后一步使用 $r\le n$。一般位置下用顶点计数的 (1) 足以回答原题。重复平面和多重汇交时不能简单地把每个元组等同于不同顶点。

**固定有界区域。** 可先取一个内部含全部输入的闭 $d$ 维单形 $B$。限制空间切割到 $B$ 时，每个交是由至多 $2d+2$ 个半空间确定的凸多胞体。只保留满维交，再按面递归取锥，拆成 $O_d(1)$ 个单形。反向，$B$ 的外部只需固定多个无界单形。在每个面所张的由内点发出的锥中截掉 $B$，得到一个固定复杂度的无界凸多面体。把这些多面体齐次化为尖锥，取有界截面三角化，再取锥并切回原仿射片即可。这样的外侧单元没有冲突。对只覆盖开稠密部分的有限个闭单元，取闭包即覆盖全部区域。

**极限。** 对所有输入顶点作趋零的一般位置扰动，保留每个输入的标号。原本公共交为空的每个 $d$ 元组，充分小扰动后仍为空。否则在固定紧集内取相交点的收敛子列，就有了原输入的公共点。元组数有限，故扰动后 $m'\le m$。若一般位置有 (1)，在 $B$ 内取单形顶点收敛的子列，单元数可先固定。逐个收敛的单元仍覆盖 $B$，删去低维极限单元后，满维单元之并是闭集且含稠密子集，故仍覆盖。满维单元的内点最终落在相应近似单元内部，可由严格正的重心坐标看出。由此内点不重叠。若原输入与某个极限单元内部相交，随输入顶点扰动而采用相同凸组合的点最终也在近似单元内部。因此极限中每格的冲突数不增。这同时处理重合输入和无理坐标。

对于不要求一般位置的支撑超平面多重族，用相同极限论证即可在 $B$ 里使用[手册定理 47.5.1](https://www.csun.edu/~ctoth/Handbook/chap47.pdf#page=19)的 $O_d(r^d)$ 上界。若所需相对参数超过本地超平面数，直接精确三角化全部支撑超平面的排列。

<a id="sparse"></a>

## 4　只须处理稀疏参数，精确三角化也是必要条件

**命题 1。** (1) 等价于在 $mr\le n^d$ 且一般位置下，对某个覆盖 $B$ 的内点不交单形分割证明
$$
\sum_{\Delta}\left(1+(r w_S(\Delta)/n)^d\right)=O_d(r^{d-1}). \tag{3}
$$

正向用 (1) 的切割本身。反向，对冲突数 $t>n/r$ 的单元，用其中 $t$ 个输入的支撑超平面，取参数 $rt/n$ 作超平面切割并裁回原单元。每个新单元的内部只会遇到原单元的内部冲突，成本 $O_d((rt/n)^d)$。这给稀疏区的 (1)。

若 $mr>n^d$，先用 $s=n^d/m$ 做稀疏切割。此时 $1\le s<r$，若只处理整数取 $\lfloor s\rfloor$。每格冲突至多 $O(n/s)$，按上一步细分，成本为
$$
O_d(s^{d-1}(r/s)^d)=O_d(m(r/n)^d).
$$
最后用 §3 处理退化。实数参数在稀疏切割中也可先下取整，必要时再做一次常数参数的超平面细分，避免向上取整出界。

**命题 2。** 若 (1) 成立，则每个 $S$ 都有内部完全避开 $S$ 的精确单形分割，大小 $O_d(n^{d-1}+m)$。特别是对 $m\le n^{d-1}$ 的输入必须给出 $O_d(n^{d-1})$ 的精确分割。

把各输入复制两次，取 $n'=r'=2n$。一个 $d$ 元组若涉及 $d$ 个不同原始标签，计数至多 $2^d m$，否则全部可能数至多 $O_d(n^{d-1})$。由 §3 可用重合副本。每格至多遇到一个副本，遇到任何原始输入却必然同时遇到两个，故没有冲突。原命题若只对互异输入给出，也适用这个极限。证毕。

**可辨认的障碍。** 当 $m=0$ 时，(1) 仍要求高效地把全部输入放到单元边界上。不能只证交点稀疏就宣告完成。另一方面，只证明命题 2 的结论也未自动给出 (3)，需要额外控制抽样后的重冲突单元。

<a id="survival"></a>

## 5　精确分割在删样时保留多少，就足以给切割

这里给出一条可替代“每格由固定数量的输入唯一决定”的充分条件。令 $R$ 为以 $p=r/n$ 独立抽取的子族，$T$ 为对 $R$ 再独立保留一半，故边缘概率为 $p/2$。对任意输入子族 $U$，事先指定只由 $U$ 确定的精确单形分割 $\mathcal D(U)$，大小至多
$$
C_d(1+|U|^{d-1}+m(U)).
$$
假定有常数 $a_d,c_d>0$ 和正整数 $b_d$，满足以下两条。

- 对每个 $\sigma\in\mathcal D(T)$，给出至多 $b_d$ 个由 $T,\sigma,S$ 确定的标签集 $L_{\sigma,j}\subseteq S\setminus T$，不依赖额外获知的 $R\setminus T$。
- 对每次抽样可以将 $\mathcal D(R)$ 的部分单元指派给 $(\sigma,j)$，每个 $(\sigma,j)$ 最多接收 $b_d$ 个。若 $\Delta$ 被指派，则 $L_{\sigma,j}\cap R=\varnothing$ 且 $|L_{\sigma,j}|\ge c_d w_S(\Delta)$。给定 $R$ 后，每个 $\Delta\in\mathcal D(R)$ 得到指派的条件概率至少为 $a_d$。

**命题 3。** 在这些条件下，(1) 成立。

最简单的指派是删样后原格本身继续出现，取 $L$ 为原格的全部内部冲突。一般情形中不要求几何包含。仅有 $\Delta\subseteq\sigma$ 也不够，虽然大格冲突更多，$R$ 却未必避开整个大格。

**证明。** 记 $N_u(R)$ 为 $w_S(\Delta)\ge u$ 的单元数。给定 $T$，$S\setminus T$ 的标签在 $R$ 中条件独立，入选概率 $p/(2-p)\ge p/2$，故
$$
a_d\,\mathbb E N_u(R)\le
b_d^2 e^{-c_dpu/2}\mathbb E|\mathcal D(T)|
=O_d\big(e^{-c_dpu/2}(r^{d-1}+mp^d)\big).
$$
最后一步用二项矩及每个相交元组同时抽中的概率 $(p/2)^d$。按 $pu\le1$ 及二进带 $2^j\le pu<2^{j+1}$ 求和，$\sum_j 2^{(j+1)d}e^{-c_d2^j/2}<\infty$。所以
$$
\mathbb E\sum_{\Delta\in\mathcal D(R)}(1+(p w_S(\Delta))^d)
 = O_d(r^{d-1}+mp^d).
$$
取不超过期望的一份，用 §4 的局部细分即得。若原格由至多 $b$ 个已选标签保留，删去其余已选标签的任意部分后原格仍在，则可取 $a_d=2^{-b}$。

这里有两个独立的工作量。精确分割只需在稀疏输出规模内，删样论证则要能为每个重格保留可从小样本恢复的冲突证据。全分割的唯一性不足以自动提供后者。

**后续推导。** [笔记 152](152_local_sampling_without_an_intersection_loss.md)不用删样假设，在三维保住真实交点项，首项有对数损失。[凸墙扩张](153_convex_extensions_with_crossing_chords.md)与[低维半空间交计数](154_sharp_cuttings_under_boundary_avoidance.md)在边界回避的局部情形中达到 (1)。[稀疏例外](155_sparse_boundary_exceptions_and_local_chords.md)允许少数截断并给出反例必须具备的匹配规模。

[三次抽样](166_three_stage_cutting_with_ordered_vertical_gaps.md)另给三维只多反 Ackermann 因子的上界，只对末次抽样证明删样稳定。[截线分组](167_colored_slice_criterion_and_local_sums.md)允许固定多组之间有二次多个真实相交对。

各固定维数的显式一般上界见[分轮抽样](170_window_zones_and_successive_sampling.md)。[递归整平面下界](171_two_round_cuttings_and_grid_obstructions.md)对每个固定轮数给出精确指数，提升平面线段下界后还排除不限轮数的完整 BSP 方案。原题允许不受这一规则限制的分割。

[跨维度传递](173_dimension_transfer_for_unrestricted_cuttings.md)保留任意单形切割的多门槛最优值。[截面降维](174_log_squared_cuttings_by_lower_dimensional_zones.md)与[标记二维面的递推](175_real_two_faces_and_one_logarithm.md)进一步把一般维数的首项降至 $O_d(r^{d-1}(1+\log r)(1+\alpha(r)))$。[同一方向的跨尺度求和](176_harmonic_envelopes_and_apertures.md)只处理预先选好的观察方向。[圆盘内的伪弦](179_harmonic_zones_of_pseudochords.md)和[整弦的共同凸边界](180_full_chords_and_visible_endpoints_in_nested_cells.md)进一步给出[嵌套区域格的均摊界](181_marked_zone_averages_by_endpoint_lifetimes.md)，在[各固定维数](182_single_logarithm_cuttings_in_all_dimensions.md)得到 $O_d(r^{d-1}(1+\log r)+m(r/n)^d)$。三维仍用上面较强的单独上界。

[骨架和单面复杂度](183_dominating_segments_and_single_face_complexity.md)经[跨尺度计数](184_harmonic_single_faces_and_all_visible_edges.md)证明了 176 式 (7) 的自由方向版本。[三维的尺度和](185_sharp_average_cuttings_and_intermediate_degrees.md)把手册目标的例外限制在至多 $O(1+\log^*n)$ 个二进尺度上，并给出固定尺度的次数条件。仍未排除精确端成为例外。

[抽样腔室的逐维计数](177_partial_cuttings_from_chamber_derivatives.md)在 $m$ 至少为充分大常数倍的 $n^{d-1}K$ 时，只用 $O_d(m/K^d)$ 个内部冲突至多 $K$ 的单形就能覆盖正比例的真交点。由此[相交超图的极值问题](178_sharp_zarankiewicz_for_simplex_intersections.md)能独立得到紧阶。这里 $K=n/r$。[按腔室逐轮停止](186_covering_almost_all_true_vertices_by_stopping_chambers.md)还给出闭覆盖遗漏率 $O_d((n^{d-1}K/m)^{\eta_d})$，其中 $\eta_d>0$。[逐边延伸](187_balanced_products_covering_almost_all_intersections.md)给出指定横截的大完全多部结构。原题包含 $m=0$，还需要对所有未覆盖的空间支付分割费用。

[跨父格合并](188_unbroken_traces_across_convex_cells.md)只对完整留存的截段另收费。[边上点的线性规划](189_prices_for_intercepting_traces.md)允许联合截断，给出手册目标的几何充分条件。要在一般输入达到这个目标，还需超越单轮整平面预处理。

[凸格投影](190_extrema_and_the_projected_size_of_sliced_cells.md)控制除同侧换面外的所有顶点。[沿墙重新拼合](191_gluing_caps_after_shortening_vertical_walls.md)、[交叉块周长](192_rectangular_patches_in_two_overlaid_subdivisions.md)和[四角高度填充](193_filling_rectangular_patches_and_exact_cuttings.md)给出三维精确端 $m=O(n^2)$ 时的 $O(n^2\sqrt{1+\alpha(n+2)})$ 上界。借助[接触原边的腔室](194_vertices_next_to_boundary_chambers.md)，一般精确端首项只多 $(1+\alpha(n+2))^\xi$，其中 $0<\xi<1$ 固定。精确端本身仍未达到目标。

**后续。** [先封边再放面](198_preparing_the_grid_before_inserting_the_last_triangles.md)，用[成对跨越](195_pairs_across_an_accessible_planar_gap.md)、[竖列的尾部](199_weighted_columns_and_boundary_chords.md)及[插入计数](200_size_after_reinserting_the_last_triangles.md)控制实际大小。[候选表](201_survival_of_a_shortened_roof_under_thinning.md)把删样估计接到[每个指定尺度上严格小于一次的反 Ackermann 幂](202_sublinear_power_of_inverse_ackermann_at_every_scale.md)。这个因子仍非绝对常数。

**再往后。** [延长红切口、逐批撤蓝线](203_one_sided_slits_and_nested_rectangular_grids.md)后，[精确分割](204_nested_roofs_for_exact_spatial_subdivisions.md)、[层内顶点计数](205_counting_real_planes_between_successive_roofs.md)和[相邻两轮的有限标签](206_recovering_a_layer_from_two_ages_of_walls.md)把[指定尺度的附加因子](207_polylogarithmic_in_inverse_ackermann_cuttings.md)改为 $1+\log(2+\alpha(\lceil r\rceil+2))$ 的固定次幂。 [共用选择](208_keeping_a_selected_grid_when_last_walls_disappear.md)、[支撑和可行点](209_constant_support_for_actual_layer_tetrahedra.md)进一步[消去了删样本身的损失](210_three_logarithmic_factors_in_the_sparse_cutting.md)。

**从观察恢复的反向归约。** [可见换面校准](211_six_triangles_for_visible_affine_calibration.md)在三维不引入任何新三重交。[各固定维数的等价限制](212_full_visible_rank_preserves_the_cutting_problem.md)同时保留所有原始冲突预算。

**抽象下界和真实输入。** [二叉搜索树的矩形条件](214_the_exact_cost_of_layers_from_binary_search_trees.md)解释了某类分层的代价。[任意覆盖的下界](216_superlinear_cover_below_a_concave_roof.md)和[图册的两参数紧阶](217_sharp_atlas_bound_in_terms_of_ordinary_crossings.md)使用了允许自由指定的底面和顶面。[由地形得到真实三角形](222_turning_two_terrains_into_disjoint_triangle_cuttings.md)可以保住填充代价，但没有使它超过手册的二次尺度。[凹屋面下的切割](227_cuttings_for_triangles_on_and_below_a_concave_roof.md)使用[闭多边形删样](226_thinning_closed_polygons_below_a_fixed_roof.md)，在[下组投影内部不交时](228_sharp_first_term_for_two_projected_layers.md)给出所有尺度上的紧阶，允许[完整截面重叠](229_full_columns_below_a_roof_and_true_intersections.md)时另计费用。

**可见换面究竟能告诉我们什么。** [分离的鞍面障碍](230_a_saddle_grid_with_the_same_vertical_order.md)给同一垂直次序下的线性和二次最优值。[两套共享一个公共面的校准](231_one_visible_switch_controls_the_full_quadratic_gap.md)把差别集中在完整满秩表的一条实数记录上。对相交对数已知的一般位置输入，[最优值估计的最坏乘法误差](232_sharp_cost_estimation_from_intersections_and_switches.md)与这个例子匹配。[按单元边界接触控制局部变化](233_boundary_contacts_and_all_intermediate_cutting_costs.md)后，可实现其中的全部中间量级。

**连续几何与有限检验。** [顶点盒规划](234_finite_boxes_for_real_simplex_cuttings.md)给实数分割单调收敛的整数下界。去掉互斥要求以后，分数问题等价于对任意有界概率密度寻找一只质量足够大的合格单形。把分数覆盖转回几何分割时，强网定理仍多付对数，而且允许重叠。[研究分支相对近似的应用](235_relative_crossover_for_multiple_simplex_covers.md)在给定多重覆盖和中间精度时有改进。

<a id="latest"></a>

## 续　哪些新结论保留了原始要求

- **完整等价。** [237](237_sparse_log_budget_reduction_for_actual_cuttings.md) 把原题归结到参数 $s$ 为二的幂、标号数恰为 $s\lceil A_d\log(2+s)\rceil$、$m\le n^d/s$ 的有理一般位置输入。保留的冲突预算是 $\lceil A_d\log(2+s)\rceil$。[236](236_equal_point_tests_for_fractional_simplex_cuttings.md) 的另一份等权点测试只等价于分数版。
- **完整分割的充分条件。** 三维用[多胞体的不同名单](241_sealing_convex_polytope_edges_before_plane_cuttings.md)及[凸集分离](242_convex_witnesses_for_false_plane_intersections.md)消去虚交。[少数凸集的局限](243_many_unavoidable_false_triples_for_convex_witnesses.md)已有显式例子。[固定三角形界面](244_local_charging_with_permanent_triangle_barriers.md)允许混用实际面片和支撑。[多只互不相交的凸体](245_disjoint_solids_and_line_stabbing_counts.md)还按真实穿体交线求和。没有证明任意输入都满足这些条件。
- **只在目标集合上求解。** [任意凸体边界](240_disjoint_simplex_cuttings_along_convex_boundaries.md)不需要完整对数。[局部凸目标](246_sharp_local_costs_for_convex_targets.md)可按进入与避开的标签分别计费，在局部支撑交项为零时，有允许重叠和分数权的匹配下界。把两份局部答案合起来仍要处理跨界重叠。
- **选取候选与实际构造。** [四面体冲突](238_all_scales_for_tetrahedron_conflicts_with_linear_cuttings.md)的强网可比真实分割多一个完整对数，甚至[同一前缀序列](239_one_sequence_of_parallel_triangle_obstacles.md)也如此。[原边相对净空](247_relative_clearance_along_input_edges.md)和[分段有理包络](250_relative_envelopes_of_piecewise_rational_functions.md)给出另一种允许提前停止的保证，[删样估计](251_stable_clearance_panels_under_two_samples.md)也只控制面片，尚未封住终止处。
- **两次切割。** [共同横截线的关联计数](252_tangencies_of_disjoint_polygons_on_one_transversal.md)允许在[父格做好以后换向](253_cheap_sampled_parents_for_a_second_cutting.md)。[按遮挡逐层删除](254_repeatedly_exposing_hidden_edge_walls.md)把剩余工作缩到原切片内一批整段和相交对的费用，还可用[连续通道](255_exact_weights_for_continuous_gaps_between_sampled_segments.md)计算[一个概率上界判据](256_a_polynomial_incidence_test_for_two_stage_cuttings.md)。[局部预分割的鞍面构造](257_a_saddle_grid_for_arbitrary_preliminary_walls.md)及[正预算的分离](258_positive_budgets_and_the_limit_of_sampled_parent_tests.md)证明，次线性多种支撑再接完整可见墙这一限制不能保持目标阶。[代数曲面截停](259_an_inverse_bound_for_algebraic_guards_on_a_saddle.md#many)允许四面体穿过预选曲面，仍排除了固定总次数接完整可见墙的方案。
- **三维零冲突的相交对界。** 令 $I$ 为相交对数，$L=\log_2(2+\alpha(n+2))$。由[双向删点](382_two_sided_coarsening_with_a_bound_on_the_remaining_overlay.md#main)和[局部插值](383_controlling_both_interpolation_meshes_before_coarsening.md#main)，[384](384_exact_spatial_cuttings_with_a_logarithm_only_on_true_pairs.md#main) 给出 $O(n^2+m+I L)$。未解决的包括相交对接近平方而三重交少的情形。
- **分支及原边分区。** [387](387_iterated_logarithm_cost_for_boundary_vertices_on_a_surface.md#main) 改进指定边界项。[390](390_slits_and_the_graph_of_true_folds_without_triple_points.md#main) 和 [391](391_cutting_selected_folds_and_charging_each_component_separately.md#main) 在无三重交时区分内部裂缝与拼合回路，按每个保留分支的局部换面密度计费。[389](389_polynomial_partitioning_of_direct_switches_by_original_edges.md#main) 对任意冲突门槛只控制直接换面中的名单外部分。
- **开缝图上的局部团。** [408](408_sampled_clique_profiles_for_three_dimensional_cuttings.md#criteria) 覆盖团数有界等任意冲突门槛情形。[409](409_one_sided_clique_counts_and_simultaneous_cores.md#peel) 只向后数团。[410](410_projecting_a_face_walk_onto_a_subarrangement.md#main) 与 [411](411_packing_the_surviving_face_uses_in_every_closed_neighborhood.md#main) 直接控制实面上的有向边次数。[412](412_support_of_actual_switches_after_degree_and_clique_pruning.md#main) 把剩余换线限制到中等次数的逐层团核内部，零冲突无三重交时可据此选永久切口。
- **有向凸支撑和共同名单。** [413](413_convex_supports_of_letters_spanning_a_face_interval.md#main) 与 [414](414_a_sharp_bound_on_changes_detected_by_tests_on_a_face.md#main) 只对测试能区分的换线付反 Ackermann 费用，函数的自变量为测试数。[415](415_plane_section_tests_and_fractional_separation_of_spatial_folds.md#main) 包含侧向换线。[416](416_shared_lists_from_the_order_of_section_slopes.md#exact) 在无三重交时按斜率次序数和内部裂缝数给出零冲突上界。

对于任意冲突门槛，一般情形仍以 [210](210_three_logarithmic_factors_in_the_sparse_cutting.md) 和 [182](182_single_logarithm_cuttings_in_all_dimensions.md) 为书面上界。
