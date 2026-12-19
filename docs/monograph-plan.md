# 《Geometric Transversals across Scales》专著建设与研究计划

2026 年 12 月 18 日 · 本轮复核锁定合作者提交 `bdcb7db` · 持续修订同一部专著

**同一批点、权重或边，究竟能同时满足多少几何要求？当代价接近最坏值时，实例里一定留下了什么结构？** 前一个问题组织全书，后一个问题指导未来的数学研究。希望最终能从一份几何描述预言选择代价，也能从观测到的代价倒推出几何限制，并说清这种推断在换维数、换尺度、容许误差后还能保留多少。

先从一个反差读起。取一族都包含原点的三维单位球。允许在空间里任选位置，一个原点足以刺穿全族。限定只能选样本点，即使只管含有至少 $1/R$ 样本的球，最坏时仍需渐近 $R\ln R$ 个点。球没有变，读者只改了“在哪里选”。下一次只改一个条件，要求同一份样本在所有门槛都这么难。四维的答案已经写进第 10 章，三维的答案将决定我们怎样理解整部书。

**先攻第 2、7 问，再用第 6 问的三维加强版检验统一理论。** 书中已用互相独立的证据回答手册第 3、4、5、6、8、9 问。第 2、7 问的紧阶仍开放，第 1 问沿用外部对照。手册题号与项目自列的十七组问题各自计数。

**本轮交付。** [逐条清单](absorption.tsv)将五份归档中 785 份说明映射到原章节。原始版本、加强版、适用前提、反例和阶段证书分别保留。[C1–C7](geometry-frontiers.md)分列可以引用的结论和还要证明的部分。第 3 章已纳入[手册第 9 问](results.md#r03n)，第 10 章已纳入[第 8 问](results.md#r10b)。第 12、14、16 章新增共同舍入、算术判据和近极值逆向。两版保持 19 章、四个附录，原地替换较弱结论。读者可从[书首](../paper/geometric-transversals/resolutions.tex)进入[双版页码表](pages.tsv)。

**研究经过。** [合作者增量复核](../notes/138_ball_aperture_and_nested_obstructions.md)最初固定到 5967cb1。后续[针对第 7 问的上游检查](../notes/196_joint_switch_rank_for_affine_slices.md#upstream)固定到 8927910，得到[两切片的恢复条件](../notes/197_rigid_strips_and_two_slice_recovery.md#inverse)和[可见换面满秩的等价限制](../notes/212_full_visible_rank_preserves_the_cutting_problem.md#result)。[第 9 问](../notes/139_handbook47_relative_approximations.md)按手册定义得到反例，直接计数版得到上界。[仿射删行](../notes/140_affine_deletion_inverse.md)、[多门槛](../notes/141_relative_profiles_and_spectral_inverse.md)和[允许取限制的谱判据](../notes/142_spectral_characterization_under_restriction.md)给出第一组逆定理。[第 8 问](#q8)的书面下界保留整个对数，另得到[从近似代价反推平直性](../notes/150_flatness_inverse_for_halfspace_approximation.md#dichotomy)的二分。[第 7 问](#q7)在三维给出[三次抽样上界](../notes/166_three_stage_cutting_with_ordered_vertical_gaps.md#result)，再对[每个指定尺度](../notes/202_sublinear_power_of_inverse_ackermann_at_every_scale.md#result)降低反 Ackermann 因子。[多轮重排](../notes/207_polylogarithmic_in_inverse_ackermann_cuttings.md#result)进一步将它压到该函数的对数的固定次幂。[保留单只四面体](../notes/210_three_logarithmic_factors_in_the_sparse_cutting.md#proof)消除了删样的附加因子。[分组条件](../notes/167_colored_slice_criterion_and_local_sums.md#colors)下达到目标。[同一份输入的逐尺度估计](../notes/185_sharp_average_cuttings_and_intermediate_degrees.md#main)把可能超额的二进尺度数压到迭代对数。三维[精确分割](../notes/193_filling_rectangular_patches_and_exact_cuttings.md#result)在交点数至多二次时把反 Ackermann 因子压到平方根，[一般精确端](../notes/194_vertices_next_to_boundary_chambers.md#exact)得到严格小于一次的幂。进一步[将屋面与底格分开](../notes/309_exact_spatial_subdivisions_with_an_additive_triple_term.md#exact)，任意密度的精确端达到 $O(n^2(1+\log(2+\alpha(n+2)))+m)$。[分轮抽样](../notes/170_window_zones_and_successive_sampling.md#result)和[平面线段的高维提升](../notes/171_two_round_cuttings_and_grid_obstructions.md#lift)则给出整平面模型的轮次紧阶与限制。[标记二维面](../notes/175_real_two_faces_and_one_logarithm.md#result)与[端点失效](../notes/181_marked_zone_averages_by_endpoint_lifetimes.md#main)把各固定维数的首项缩到[单对数](../notes/182_single_logarithm_cuttings_in_all_dimensions.md#result)。[相交超图](../notes/178_sharp_zarankiewicz_for_simplex_intersections.md#result)的紧阶只依赖[部分切割](../notes/177_partial_cuttings_from_chamber_derivatives.md#result)。[多轮的覆盖率](../notes/186_covering_almost_all_true_vertices_by_stopping_chambers.md#result)进一步导出[几乎逐边的逆定理](../notes/187_balanced_products_covering_almost_all_intersections.md#result)。[跨问题表](../notes/164_cross_problem_map.md)把十七组自列问题与这些推导相连。[严格导航的排名间隔](../notes/165_rank_gaps_on_navigable_graphs.md#theorem)给出保住第一步所需的样本紧阶。对[抽象图册](../notes/217_sharp_atlas_bound_in_terms_of_ordinary_crossings.md#result)已确定两参数紧阶。用[半空间强网](../notes/224_affine_separators_from_halfspace_nets_and_obstructed_chords.md#dual)和[闭多边形删样](../notes/226_thinning_closed_polygons_below_a_fixed_roof.md#survive)得到一类[真实三角形在所有尺度的紧阶](../notes/228_sharp_first_term_for_two_projected_layers.md#result)。对[完整可见换面表](../notes/231_one_visible_switch_controls_the_full_quadratic_gap.md#result)，只动一个位置就能用尽[已知相交对数时的全部估计误差](../notes/232_sharp_cost_estimation_from_intersections_and_switches.md#minimax)。用[有限顶点盒](../notes/234_finite_boxes_for_real_simplex_cuttings.md#result)和[相对近似](../notes/234_finite_boxes_for_real_simplex_cuttings.md#relative)把第 7 问的分数覆盖接回第 9 问，结合 9354944 的[单门槛估计](../notes/235_relative_crossover_for_multiple_simplex_covers.md#result)控制指定覆盖重数。第 7 问已[缩到固定对数预算](../notes/237_sparse_log_budget_reduction_for_actual_cuttings.md#result)，[局部凸目标](../notes/246_sharp_local_costs_for_convex_targets.md#main)及[曲线上的首次分歧](../notes/249_margin_certificates_for_adaptive_navigation.md#first)有匹配例。[余题按可传递的结论重排](../notes/164_cross_problem_map.md#remaining)。第 7 问一般情形仍开放，第 2 问已进入平面下界研究。研究记录与已发布书稿分开维护。

[出版设计](#book) · [共同对象与传递定理](#transfer) · [三维全门槛](#allscales) · [逆定理](#inverse) · [手册九问](#handbook) · [自列十七组](#ours) · [研究次序与验收](#execution) · [版本维护](#publishing)

本文给出研究路线。现稿的定理、假设和证据以[结果表](results.md)、[模型约定](model.md)和[书稿](../paper/geometric-transversals/README.md)为准。以下标为“目标”“候选”“检验”的陈述均需证明或证伪。文中附推导的归约可以独立复核，尚未因此改变公开的完成状态。

<a id="book"></a>

## 一　把它写成一部读者能学会使用的书

### 读者合上书后应该会做什么

- 离散几何读者拿到新范围族，能判断哪些变换保留关联，哪些同时保留弱刺穿、边界接触和坐标精度，并知道该先估计哪一个量。
- 算法与复杂性读者能从一个选择问题写出可核验的约束，分清存在性、构造时间、近似比和精确预算四种保证。
- 初学者能在一个小例子上走完“构造、反例、一般定理、限制条件”的全过程。要复核结论的读者能从定理回到证明、证书及 Lean 声明，找到仍由书面证明承担的步骤。

全书保留英文主标题。摘要后紧接 [What Has Been Resolved?](../paper/geometric-transversals/resolutions.tex)，按读者会问的问题给答案、适用范围和章节。目录后用[导论](../paper/geometric-transversals/introduction.tex)讲上面的单位球，再用严格导航说明为什么还会关心选择一条边。第一次阅读只需有限集合、欧氏距离和概率基础。对偶、部分着色、谱、复杂性归约各在首次实用处给出所需版本，较长背景放在相应证明之前。

### 六编共用一条因果线

| 现有位置 | 这一编只要求读者记住什么 | 把哪件事交给下一编 |
|---|---|---|
| I · 1–3 | 一张关联表可以有多种几何实现。下界由实现给出，上界要控制所有浅迹。 | 改变允许的形状或选点位置，哪些代价仍然相同？ |
| II · 4–6 | 固定非退化正轴比区间的椭圆，原始强网、对偶强网、弱网分别为 $\Theta(R\alpha(R))$、$\Theta(R\ln(2+\alpha(R)))$、$\Theta(R)$。矩形弱网再检验外部点的作用。 | 知道增长阶后，小样本究竟能省掉几个点？ |
| III · 7–9 | 从有限证书、遗漏数到三维球临界曲线，辨认固定门槛、过渡区和稀薄区的不同误差。 | 每个门槛都有好例子，能让它们用同一份坐标吗？ |
| IV · 10–12 | 前缀、删除、位长、间距和样本套数逐一改变允许复用的资源。 | 要求点恰好落在边界且内部为空，还能保住多少关联？ |
| V · 13–14 | 空球接触与多胞体刻面把严格不等式、等式和非单形条件分开。 | 如果可用的几何对象本身就由点集指定，能共享多少选择？ |
| VI · 15–19 | 单源覆盖、跨源共享、三维深度、证明系统和全图预算依次加入约束，最后回到 ANN 的起点。 | 哪种结构能压缩一个真正的最优解？哪些只能控制分数解或一次比较？ |

**第 9 章到第 10 章的过渡样稿**

> 选定门槛后，我们知道怎样使几乎每个点都不可缺少。现在把选择次序倒过来。先把点放好，再让另一人报出门槛。我们仍然可以在最后一步重新选网。上一章的公式给出了每一局的最高代价，却没有告诉我们能否用同一副坐标赢下每一局。多给一个维度就能做到。三维里，究竟是哪些尺度争用了同一批点？

每章用一个可手算的实例提出问题，随后给主定理、依赖图和证明，再改变一条假设展示结果如何改变。章末留下可证伪的问题，下一章先回答上章交来的问题。优先补三幅解释图，分别画同一行在三个候选域中的命中位置、临界曲线上“逐列取最大”和“先固定一行”的差别、同一条无向边在两个源上的两次用途。图上标出坐标或数据出处，让读者能重做推导。

保留[现有目录](../paper/geometric-transversals/geometric-transversals.tex)。几何读者可从 1–6 进入 9–14，算法读者从 1、3、6 进入 15–19，复核者沿附录 D 定位，回查 B 的证书和 C 的形式化边界，奇偶约束另读 A。书末的[开放问题](../paper/geometric-transversals/closing.tex)与开头逐项呼应。另编符号、主题和常用反例索引，尤其把“同一组点”“同一张表”“同一个网”分列。

<a id="transfer"></a>

## 二　统一理论从能传递的定理开始

### 把输入、可选对象和成功条件拆开

设 $P$ 是有质量 $\mu$ 的有限输入，$Y$ 是可选对象，$F$ 是一条查询。记 $A_F\subseteq Y$ 为能满足它的选择。重查询由 $\mu(F)\ge 1/R$ 决定。再指定资源能否重复使用、允许的误差和选择的先后次序。换模型时逐项写出保留了什么。

| 模型 | 需要保留的信息 | 最容易丢掉的信息 |
|---|---|---|
| 强网与弱网 | 强网取 $Y=P$，弱网可在环境空间选，重度都由 $P$ 决定 | 同样的样本迹可能有不同的外部公共点 |
| 对偶网与接触 | 对偶输入是带质量的对象，查询是点。接触还要保留等式、空性和其余点的严格间隔 | 迹的转置不记录哪些行或列可由几何实现 |
| 相对近似与绝对近似 | 同一非空子集对所有行的频率，分母是实际子集大小 | 命中一次不足以控制频率，独立抽两批再合并可能破坏误差 |
| 单形分割 | 全空间覆盖、内部不交、每个单元的内部冲突量 | 仅有冲突表不能保证拼合成分割 |
| 严格导航 | 每个有序源目标对是一行，无向边可在两端服务 | 分别优化每个源会丢掉共享，非严格距离会增加合法列 |

最小反例可用 $P=\{(-1,0),(1,0)\}$。只取分别以这两点为心的两个圆盘，门槛为一个点。半径同取 $1/2$ 或 $3/2$ 时样本迹完全相同，强网都要两点，弱网分别要两点和一点。任何只看样本关联矩阵的弱网逆定理，先过这一关。

### 一条可手验的传递引理

对有限 $Y$，暂用代理集合 $G_F$ 代替真正的 $A_F$，行矩阵为 $B=(1_{G_F})_F$。若存在 $0\le x_y\le1$，每一行都满足

$$
\sum_{y\in G_F}x_y > \#(G_F\setminus A_F),
$$

则存在大小至多 $\sum_y x_y+\operatorname{rank}_{\mathbb R} B$ 的真命中集。只对需要命中的行列约束。

**证明。** 在 $0\le z\le1,\ Bz=Bx$ 上最小化 $\sum_y z_y$，取最优顶点。分数坐标对应的列线性无关，否则能双向小幅移动，违背极点性。把正坐标全选，新增代价至多为秩。每行假阳性贡献至多等于假阳性个数，故必有一个真点入选。证毕。

这给出三个可以推翻的推断方向。

1. 对强网，若只用无假阳性的非空内核，可把 $x$ 取得任意小。若只能近似几何实现，就得按行支付假阳性。高命中代价迫使任意廉价代理在秩或误差上超支。下一步要把“廉价”改写成可计算的几何条件。
2. 对单源导航，候选 $u$ 服务 $s\to t$ 当且仅当 $2\langle u-s,t-s\rangle>\|u-s\|^2$，允许 $u=t$。取真矩阵和分数覆盖，即得加性秩界。若分数总代价为 $W$，归一化后每个目标的候选质量至少为 $1/W$，适用的加权强网界也能传回。要改进第 17 章，必须算出优于已有常数的界。核查候选限制和权重，不能引入不存在的中转点。
3. 对频率近似，把正坐标全选会改变分母。需另证保总量、控每一行误差的舍入定理。第 9 问正好检验这一步。对精确预算，即使多一条边也可能改变答案，另需保留最优延拓。

从这里寻找新工具。把每一尺度上的**误差容限、可用的低维近似、不同尺度共用的部分**分别量化。先证单尺度上下界，再证明组合时究竟取最大、相加还是出现介于两者间的代价。若只能在原例上重述结论，就继续寻找更强的量。

<a id="allscales"></a>

## 三　把第 6 问的三维加强版放在全书中央

令 $\tau_k(P)$ 为从 $N$ 点集 $P\subset\mathbb R^3$ 中选点、命中每个含至少 $k$ 点的球的最小代价。写 $R=N/k$，$H_3(N,k)=\max_P\tau_k(P)$。[第 9 章](../paper/geometric-transversals/chapters/09-switch.tex)给出 $R\to\infty$ 时的首项 $N(1-\exp(-\ln R/k))$。当首项接近 $N$，相对误差不能直接给出遗漏数的首项。

**主问题 C1。** 是否存在绝对常数 $c>0$，对每个充分大的 $N$ 都能先选定一份互异三维点集 $P_N$，使每个整数 $1\le k\le N$ 同时满足

$$
\tau_k(P_N)\ge c\,\min\{N,(N/k)(1+\ln(N/k))\}?
$$

报出 $k$ 后允许重新选网。依次加强为一条点列的所有前缀、任意连续段、删点后仍有效、从同一分布抽样时高概率同时有效。最后一种另列概率量词，不能从确定性点列直接推出。允许任意维数的手册原问、四维公共点单位球、自由三维球、受限柱面四个答案分栏记录。

### 同一张表检验三个问题

令 $K_\eta(I)$ 为事先准备的 $N$ 点样本的最少套数，要求每个 $k\in I$ 至少有一套达到 $\eta H_3(N,k)$。先不限制坐标。若限制支撑或位长，另写分母采用自由极值还是受限极值。每行是一份点集，每列是一个门槛，格中填 $\tau_k(P)/H_3(N,k)$。C1 问一行能否全达标，C2 问这一行需要多少几何精度，C3 问覆盖所有列至少需要几行。

第一轮取 $I=[N^{1/3},N^{2/3}]\cap\mathbb Z$，记录

$$
g_c(P)=\#\{k\in I\cap 2^{\mathbb Z}:\ \tau_k(P)\ge c(N/k)\ln(N/k)\}.
$$

- **正向构造。** 同时拿下窗口中的二次幂及右端点，就能把常数打折后覆盖整个窗口。给任意 $k$ 取下一个检查点 $k'\in[k,2k]$，用 $\tau_k\ge\tau_{k'}$。拿下正比例的列仍可能留下大段空白。窗口闭合后再接小门槛和上下两端。
- **反向阻碍。** 若对每个固定 $c>0$ 都有 $\sup_P g_c(P)=o(\ln N)$，由逐列计数即排除固定套数。若能证 $O_c(\ln\ln N)$，就给出 $\Omega_\eta(\ln N/\ln\ln N)$ 套的下界，可与[圆柱面构造](../paper/geometric-transversals/chapters/12-cylinder.tex)在相容比例下比较。仅排除一套与证明套数发散是不同强度的结论。
- **第一次实验。** 固定 $N$ 和一份坐标，枚举可证实的球迹，逐门槛给最小命中数的上下证书。跨尺度沿用同一组标签，记录被复用的点、查询间隔、坐标位数和删点后剩余代价。若只枚举指定子表，能给下界，不能据此给全族上界。

### 把 C2 接到 C1 的一个入口

给同一份 $P$ 取一次均匀随机排列，在每个二进门槛取前 $n_k=\lceil A R\ln R\rceil$ 项。上述多项式窗口保证 $n_k<N$。重球的期望点数至少 $A\ln R$，超几何下尾与三维球至多 $O(N^4)$ 个迹的并合界说明，取足够大的**同一个**常数 $A$，所有这些前缀都能对各自的重球保住至少 $(A/2)\ln R$ 个点。若某列原来达标，则该前缀命中这些限制迹仍至少需要 $cR\ln R=\Omega(n_k)$ 个点，否则直接改进原样本的网。

于是多列达标迫使**一条嵌套的临界样本链**同时很难。在此窗口，原来的 $O(\log N)$ 位上限也给出 $O(\log n_k)$ 位上限。若能在此精度下禁止临界实例，就能排除对应的短坐标路线。自由实数仍要另证。反过来，许多互不相关的临界实例也不自动拼成一条链。

首要探索是能否给每个好尺度的局部几何特征分配非负权重，每层总量至少为常数倍 $N$，全链总量至多为常数倍 $N\ln\ln N$。先在有支撑限制的族上找这种量，再让四维前缀构造检验它何处失效。直接把嵌套矩阵的秩相加会重复计数。若同一块几何可以廉价反复使用，转而尝试以这种复用构造三维正例。

**在同一份数据上已经能相加什么。** [分块信息下界](../notes/161_hitting_entropy_and_disjoint_scale_blocks.md#bands)从每隔常数个好门槛选出的前缀中截出互不重叠的点块。可以给原数据一次赋权，使每一块都迫使任意预测表的成功概率按块大小指数下降，多个块的指数相加。因块大小几何增长，这只给最大块量级，尚未控制好门槛的个数。原样本上等权的条件比例另须证明。

<a id="inverse"></a>

## 四　逆定理应当给出什么新知识

### 已经入书的统一命题与适用边界

| 从什么量出发 | 反推什么 | 哪一步还需要新证明 |
|---|---|---|
| [直接浅迹计数下的相对近似](results.md#r03i) | 在尾部条件下，允许先限制输入，紧阶、线性多个大奇异值和删点障碍等价。 | 只在给定原实例上反推、去掉尾部条件或延至端点，均须另证。 |
| [可定义支撑上的半空间估计](results.md#r10f) | 节省对数因子恰对应去掉低维部分后被有限个仿射平面覆盖。 | 换成环境球后平直支撑也要付对数代价。固定无限半径表的发散率未定。 |
| [给定统计量与失效代价](results.md#r12i) | 同一保矩分布限制每个闭凸失效事件的概率。再做[整数化](results.md#r12z)可精确保留样本量和整数分区目标，控制双向频率误差与漏命中。 | 通用分布存在性的证明没有给出统一的高效求解程序，任意实矩是允许误差保留。 |
| [临界强网](results.md#r12o)与[共享导航覆盖](results.md#r16i) | 预先选定少量统计量后，仍留下接近最小质量、对这些统计量不敏感且横截代价高的行族。 | 子族可依赖统计空间。必要条件能否在真实三维球上反向构造仍待解决。 |
| [分叉模型](results.md#r13i)与[模关联预测](results.md#r14m) | 前者刻画指定树中首项取等的条件，后者将有界秩预测优势等同于正比例对齐矩形。 | 前者允许的额外空刻面、后者返回时的秩增长都会改变精确实现问题。 |

下一次检验可固定同一组近似统计量，用第 12 章在统计量保持时删除一条迹的代价排除候选，再问哪些球面几何迫使大批行同时留下。旧的单向传递和反例仍有用，下面保留尚未由这些定理处理的更强要求。

目标是形成一组有明确损失的定理。正向给结构能省下的代价，逆向从高代价提取可定位的子结构，稳定性说明删点、微扰或放宽误差后还有多少结构，最后才问有无充分必要条件。**每一步都要说明量词和反例。**

### 从高代价定位难处理的行

**强网的必要结构。** 对 $n$ 个标签、至多 $n^C$ 个不同迹，每迹至少 $a\ln n$ 点且 $\tau\ge cn$。按下述方法可取只依赖 $a,c,C$ 的 $L,\beta,\gamma>0$，对任意 $\#D\le cn/4$ 和任意 $\dim W\le\gamma n$，以下子族仍需至少 $cn/4$ 个点命中。

$$
F\cap D=\varnothing,\qquad \#F\le L\ln n,\qquad
\operatorname{dist}_2(\mathbf1_F,W)>\beta\sqrt{\ln n}.
$$

先付至多 $cn/4$ 个点处理遇到 $D$ 的行。在全部标签上独立抽 $\lceil cn/8\rceil$ 次，取 $L$ 充分大，使漏掉任一大迹的概率之和小于一。再以[部分着色](https://arxiv.org/pdf/1203.5747#page=3)固定 $W$ 上的投影和总质量，只支付残差。具体取初始质量 $c/32$，活跃点少于 $(c/32)n$ 时选所有正坐标，取 $\gamma,\beta$ 足够小，详见[笔记 138 §5](../notes/138_ball_aperture_and_nested_obstructions.md#nested)中不依赖近圆条件的部分。这里和下文都取充分大的 $n$。顺次选行并控制 Gram 行列式与平方范数和，可提取线性多个量级至少为 $\sqrt{\ln n}$ 的奇异值。把这一结论用在上一节的整条链上，追问哪些方向必须随尺度更新。实关联矩阵的秩、带符号实现维数、二次单项式评价矩阵的奇异值分别记录。

**相对近似的必要结构。** 记 $M$ 为第 9 问直接计数版给出的目标尺度。在 $n\asymp M$ 且任意合法样本至少有 $cn$ 个点时，[笔记 141 定理 B](../notes/141_relative_profiles_and_spectral_inverse.md)从大小 $O(pM)$ 的行提取 $\Omega(M)$ 个至少为常数倍 $p\delta M$ 的奇异值。分带时先归一化各行。下一步检查能否在特定几何类上排除这一谱。

**绝对近似的逆向。** [笔记 150](../notes/150_flatness_inverse_for_halfspace_approximation.md#dichotomy)在固定的 $d\ge2$ 维可定义支撑集上研究所有仿射半空间。若最坏代价在任意趋零的精度子列上比含对数的界低一个趋零因子，则除去低维余集，整个支撑落在有限多个 $d$ 维仿射平面内。反向，这个条件足以完全去掉对数。一个秩一的弯曲方向就能触发下界。这是从整类输入的代价推几何，下一步要识别单份有限输入留下的可量化结构。

**抽样能逆推多强的压缩。** [六种判据](../notes/160_subspaces_columns_and_continuous_encoders.md#theorem)对保留原范数和查询的删列封闭类成立。若累计误差尺度 $F(n)$ 被两个严格介于零次和一次之间的增长率夹住，则无权平均、平衡着色、体积、预选代表列、任意子空间和连续编码可以互推。[多组查询的三参数界](../notes/159_query_laws_and_uniform_ball_error.md#theorem)还表明，样本预算为 $k$ 时，最坏球查询中即使先指定 $O(k)$ 组概率分布，仍不足以用最大均方根误差迫出第 8 问的完整对数。保持相对分母、保整数最优值与求全体行的绝对误差必须分别检验。

### 先攻击可能的错误逆向

在 $\mathbb F_q^3$ 上比较全部仿射平面与只含 $z=ux+vy+w$ 的平面。后者只删了约 $1/q$ 的行，仍有 $q^3-q^2$ 个奇异值等于 $q$，但一条竖直线的 $q$ 个点就能精确再现所有频率。全部平面在下节的参数下却需要超过 $8/9$ 的点。故“大量大奇异值”对固定输入不能充当充分条件。若允许先取限制并把精度提高常数倍，[笔记 142 定理 1](../notes/142_spectral_characterization_under_restriction.md#theorem)给出充要判据。典型限制甚至使每种过稀疏的实权都在固定查询族的正比例行上失败。

尝试把遗漏的信息补回来。对样本 $S$ 令 $z_S=\mathbf1_S/\#S-\mathbf1_X/n$。寻找查询的概率权重 $w_F$，使

$$
\min_{1\le\#S\le t}
\sum_F w_F\left(\frac{\langle\mathbf1_F,z_S\rangle}
{\max\{p,\mu(F)\}}\right)^2>\delta^2 .
$$

这足以排除大小至多 $t$ 的样本。先检验哪些几何族允许同一组权重同时见证所有样本。每个样本各有一条坏行，逻辑上还缺从逐个失败到统一见证的一步。若存在不可消除的差距，就改研究需要几组权重以及混合样本能降低多少误差。

### 从代数信息回到几何

- **曲率与精度。** 从局部近圆或近直线支撑出发，分开“每块有一条近圆”和“所有块共用一个低维空间”。检验真点覆盖、假阳性、可拼合的坐标变换和总代价。先做等半径、双侧间隔，再放开半径。只约束真点的距离时重查每一处外侧不等式。
- **正反样本。** 同时测试含原点的单位球、共心球层、固定轴比与窄区间椭圆、矩形对偶多门槛、四维前缀和有限域平面。若候选必要结构要求重现同一张二进表，还应让两条直线至多共一点的平面直线族检验它。
- **跨领域检验。** 几何上学到的量要在未参与定义的模型上给出一个可比较的预测。例如先从临界样本预言单源导航 LP 的舍入损失，再与第 17 章独立界比较。反向用共享边的最优延拓检验“只要局部可压缩就能全局复用”。若只能给平凡界，保留失败实例并缩小适用范围。

<a id="handbook"></a>

## 五　手册第 47 章的九问如何进入同一部书

编号见 [Mustafa–Varadarajan §47.6](https://arxiv.org/pdf/1702.03676#page=21)。第 1 问用[平面直线下界](https://arxiv.org/abs/2608.11457)做外部对照。第 3 问以矩形弱网线性界检验外部点，第 4 问用固定 $d\ge4$ 时 $(\lfloor d/2\rfloor-1)R\ln R$ 的首项检验常数和维数，第 5 问用三维球的 $R\ln R$ 检验实现限制，第 6 问由四维点列走向上节的三维加强。原题的确切回答见[逐题对照](../notes/55_research_review_guide.md#L35)。旧编号、原题和我们追加的目标分开统计。

<a id="q9"></a>

### 9　相对近似能省掉对数损失吗

先对照[定义](https://arxiv.org/pdf/1702.03676#page=2)和[题面](https://arxiv.org/pdf/1702.03676#page=22)。令 $\Pi(m,k)$ 为任意 $m$ 点限制中大小至多 $k$ 的不同迹数的最大值。对所有查询，样本频率与原质量 $u$ 之差的绝对值须至多为 $\delta\max\{p,u\}$。

- **题面口径。** 定义给 $\Pi=O(m\phi)$，题面给 $\phi=O(m^{d_1}k^{d-d_1})$。取 $d=d_1=2$ 和 $\mathbb F_q^3$ 全部仿射平面。任意非空迹由至多三个仿射无关点张成的子空间截出，故 $\Pi=O(m^3)$。取 $p=1/q,\ \delta=1/(4q)$。由 $A^\top A=q^2I+(q+1)J$ 得 $s>8q^3/9$，超过 $O(q^{8/3})$ 的预期。[独立 Lean 4 定理](../notes/139_handbook47_relative_approximations.md#verification)包含所有限制及任意指定的常数与域阶下限。
- **直接计数口径。** 若 $\Pi=O(m^a k^b)$，$a>1,\ b\ge0,\ D=a+b$，[定理 A](../notes/139_handbook47_relative_approximations.md#positive)给出的样本规模为
  $$
  O(M),\qquad M=p^{-(D+a)/(D+1)}\delta^{-2D/(D+1)}.
  $$
  对照 [Dutta–Ghosh](https://arxiv.org/pdf/1412.3922#page=5)。在一次完整着色内固定原始 $pn$ 分组。活跃点数为 $m$，第 $j$ 组取对称差尺度 $L(m^{a-1}(pn)^b2^{j(b+1)})^{1/D}$。先查浅层打包、层零的精确约束、配对坐标的范数和端点，再把各轮误差求和。完成一次对半抽取后重设 $n$。单独处理奇数、非整数门槛与样本太小的情形。

[第 3 章](../paper/geometric-transversals/chapters/03-relative.tex)并列两种口径。原始推导见[笔记 139](../notes/139_handbook47_relative_approximations.md)。直接计数版有部分着色与离散熵两条书面论证，未形式化。$a=1$ 端点、给定输入的逆向、预算在所有参数区间是否紧仍可独立研究。

<a id="q8"></a>

### 8　同一批点能否同时计准所有球

[手册原题](https://www.csun.edu/~ctoth/Handbook/chap47.pdf#page=22)希望将[表 47.2.1](https://www.csun.edu/~ctoth/Handbook/chap47.pdf#page=9)的原始球系绝对近似上界降至 $O_d(\eta^{-2d/(d+1)})$。[笔记 146](../notes/146_sharp_ball_approximation_lower_bound.md#answer)给出否定证明。固定 $d\ge2$，从任意有限非空输入中选同一非空子集，要求所有球的频率误差至多 $\eta$，最坏样本需求为

$$
\Theta_d\!\left(\eta^{-2d/(d+1)}(\ln(1/\eta))^{d/(d+1)}\right).
$$

**为什么两端够用，中段却不够？** [第 9 问的推论](../notes/141_relative_profiles_and_spectral_inverse.md#balls)在 $d\ge3$ 取 $D=d+1$、$b=\lceil D/2\rceil$、$p=\eta^{2/(b(d+1))}$，用同一份无对数样本控制 $\min(u,1-u)\le p$。三维可取 $p=\eta^{1/4}$。二维另有放宽指数的版本。反过来，把查询限制在任意固定的半质量窄带，又只用一个点和一个球的固定小邻域，[局部下界](../notes/146_sharp_ball_approximation_lower_bound.md#signed)仍保留整个对数。所有困难都能安排到中段。

**证明入口。** [第 10 章的定理及展开证明](../paper/geometric-transversals/chapters/10-counting.tex)已收入两版。 [薄壳能量](../notes/146_sharp_ball_approximation_lower_bound.md#energy)和[相切时的高次重叠](../notes/146_sharp_ball_approximation_lower_bound.md#overlap)共同触发[体积定理](../notes/145_stein_frame_volume_obstruction.md#volume)。再用[二进制位](../notes/146_sharp_ball_approximation_lower_bound.md#binary)或[投影计数](../notes/147_ball_lower_bound_cross_checks.md#words)直接排除小样本。[随机输入](../notes/148_ball_discrepancy_on_random_samples.md)只近似已经抽到的有限经验分布。此处没有推出球面均匀面积测度对自由布点的最大偏差下界。

**后续检验。** [半径表定理](../notes/149_radius_palette_dichotomy_for_approximation.md)证明对任意固定半径表，无对数上界当且仅当表为有限。固定无限表的精确发散率仍待区分。与 C1–C4 对照时分开半径表、可用的坐标间隔、是否只需命中和能否逐尺度换样本。研究记录中的交叉推导尚未经过外部独立审阅或完整形式化。

**接回 ANN。** [共同球面条件](../notes/156_progress_frequencies_and_common_spheres.md#theorem)刻画了固定可定义支撑和源点集合何时可以把严格进步比例的对数去掉。通过[带附加列的体积估计](../notes/157_approximate_frames_and_auxiliary_columns.md#extra)，当源点和目标均从数据库本身选取时，[同库排名](../notes/158_same_database_progress_frequency.md#theorem)仍保留整个对数。若只保住头两名之间有排名间隔的搜索决策，[一个更小的最优样本](../notes/165_rank_gaps_on_navigable_graphs.md#theorem)在六扇区有向图上也给出紧阶。这个任务只需命中两档之间的半开球壳。

<a id="q7"></a>

### 7　什么使高维单形分割昂贵

给定 $\mathbb R^d$ 中 $n$ 个 $(d-1)$ 维单形，$m$ 个无序 $d$ 元组有公共点。对 $1\le r\le n$，目标是内部两两不交、覆盖全空间、每块内部至多遇到 $n/r$ 个输入的单形分割，总数 $O_d(r^{d-1}+m(r/n)^d)$。

先攻 $mr\le n^d$。稠密区取 $s=n^d/m<r$，若稀疏命题成立，先做 $s$ 级粗分，再对内部冲突数 $t_\Delta>n/r$ 的块按支撑超平面以 $rt_\Delta/n$ 细分。裁剪、三角化只费维数常数，总量 $O_d(s^{d-1}(r/s)^d)$。因此稀疏区也可改攻

$$
\sum_\Delta(1+(rt_\Delta/n)^d)=O_d(r^{d-1}).
$$

[题面和引文核对](../notes/151_handbook47_cuttings_and_exact_subdivisions.md#sources)区分后续论文的转述和 Pellegrini 作者稿中的递推。一般位置时排列顶点与 $d$ 元组计数的差额可以吸收。原题还要求 $O_d(n^{d-1}+m)$ 的零冲突精确分割，可由复制每个标签两次看出。

**手册第 7 问的三维零冲突端。** 对 $n$ 张有标号的闭三角形，$m$ 计有公共点的无序三元组。[笔记 590](../notes/590_quadratic_plus_triples_exact_tetrahedral_subdivisions_for_triangles.md#main)给出 $O(n^2+m)$ 只四面体，内部两两不交并避开所有输入。允许增加顶点和公共面的不同剖分。这覆盖 $r=n$ 及 $n/r$ 有界的情形。**任意冲突预算和高维原题仍开放。**

证明先在两色交叠上[交替稀疏](../notes/583_alternating_two_thinnings_and_paying_for_short_relative_curves.md#main)，把费用压到[逐档剩余同调秩之和](../notes/584_a_dyadic_sum_of_inner_ranks_for_general_two_color_roofs.md#main)。[同一张桥图](../notes/585_one_bridge_graph_with_a_summable_tail_for_the_full_cycle_rank.md#main)的重边回路秩有幂次尾界，因而能选[对数费用可求和的截线](../notes/589_a_disk_cut_system_on_actual_plates_with_summable_logarithmic_widths.md#main)。遇到旧墙时[沿墙接回已有切口](../notes/587_cutting_a_surface_by_first_visits_to_transverse_tracks.md#route)，只固定首次横穿的部分。[沿下层仿射弦分盘](../notes/588_filling_over_affine_cut_arcs_using_a_second_relative_generating_family.md#main)后，余下的截线仍能控制降低上层的成本。

**任意冲突门槛。** 在固定切片中，[互不相交的凸多边形按总边数压缩](../notes/593_compressing_disjoint_planar_polygons_by_boundary_witnesses.md#main)，由此控制[看到样本后任选的空截面](../notes/594_exponential_occupancy_of_adaptive_sample_empty_planar_cells.md#main)。抽样率为 $p=r/n$ 时，样本的任意精确四面体分割中，[短截段及开缝的交点费用](../notes/595_short_traces_in_arbitrary_exact_sample_subdivisions.md#main)期望仅 $O(r^2)$。尚需控制真实面片、交线分段和原边到访。另有[端点时钟](../notes/591_ordered_endpoint_lists_under_random_edge_cuts.md#main)与[预分割增长判据](../notes/592_absorbing_full_and_short_slice_costs_by_the_growth_of_a_fixed_partition.md#main)。

**远处的墙面接合。** 从[起点的第一次封口](../notes/603_exponential_tails_for_all_floor_to_ceiling_chords_from_one_seed.md#decode)可恢复贯穿上下界的弦，[通道两端和原边出入处构成的凸包](../notes/604_uncut_slice_channels_have_affine_cores_with_exponential_conflict_tails.md#main)有指数尾。看完样本再[任挑一列](../notes/606_the_sharp_cost_of_one_adaptive_column_per_crossed_channel.md#main)确实可能多付一个反 Ackermann 函数的对数。只接到早墙的原凸包，额外费用要求[同一真面沿两个方向分别返回上界和下界](../notes/605_pricing_a_stopped_wall_at_the_earlier_affine_core.md#opposite)。用[单包含图预测](../notes/607_vertex_prices_for_unsampled_differences_of_local_binary_patterns.md#main)控制[盘上的接合](../notes/608_stopped_affine_cores_on_a_disk_have_constant_moments_at_all_contacts.md#main)，并能在再抽真面前[固定全部出发位置](../notes/609_fixed_vertical_stations_before_a_second_sample_of_real_triangles.md#main)。一般切割上界未变。

**从墙面到三维中间凸包。** 沿[预定路线](../notes/610_first_failure_decodes_a_gap_after_any_fixed_sequence_of_turns.md#decode)仅凭第一处失效就能恢复一个新增标签。[平行辅助墙](../notes/611_parallel_transverse_walls_with_one_turn_on_direct_edge_walls.md#main)只转一次，[相邻列凸包](../notes/612_exponential_wall_costs_for_the_entire_unsampled_population.md#main)和[整张侧面的两端列凸包](../notes/614_exponential_prices_across_an_entire_vertical_facet.md#main)对全部未选输入都有指数矩。每个竖直侧面[保留至多两个纯边标记](../notes/613_preserving_a_cell_under_deletion_of_edge_only_marks.md#main)就能保住原格。用各投影角点上的竖列生成[三维中间凸包](../notes/615_exponential_conflicts_per_projected_side_in_the_spatial_core.md#main)，冲突按投影边分摊后有指数矩。对投影边数有固定上界的格，这些凸包可按第七问的目标总预算切完。

**任意投影边数的中间层。** 补回直接墙后，[合并两条零厚边之间的成串四边形](../notes/616_compressing_parallel_chords_between_zero_thickness_sides.md#bands)，其余格切成梯形。用[两类保留见证](../notes/617_local_retention_of_trapezoids_bands_and_exposed_tips.md#main)，先对[新切口的纯标记](../notes/618_charging_new_projection_cuts_by_thinning_the_real_faces.md#lists)计费，再传回[全部原输入](../notes/619_unscaled_exponential_moments_for_all_spatial_column_cores.md#result)。各子格的角列凸包都能在第七问的三维目标总预算内切完，原边进入整只子格的次数也有指数矩。

**上、下余部只剩四边形排。** 把[三面点切到边界](../notes/620_slicing_all_interior_roof_vertices_without_a_moment_loss.md#main)，按[仿射片的邻接树](../notes/621_extreme_fold_chords_survive_parallel_subdivision.md#main)分排。减半时[读回一条完整子弦](../notes/622_reading_one_subchord_on_the_smaller_real_sample.md#main)，即可在原预算内[将各排两端抬到真实高度](../notes/623_exponential_cost_for_the_hull_of_all_outer_chords.md#main)。每格其余的截面只入一排。若没有[真实三重交](../notes/624_transverse_sections_left_after_raising_the_outer_chords.md#main)，单张截面和相交对的公共段都横贯该排。

**相邻排已经接成四边形曲面。** 预先指定的第 $k$ 次换面处，[整列深度可随 $k$ 线性增长](../notes/625_linear_depth_even_at_a_prescribed_rank_on_a_sampled_roof.md#main)。改用[只从一端付费](../notes/626_cost_of_any_number_of_additional_crossbars_with_one_priced_end.md#main)的横线，[从边界事件读回附近的换面](../notes/627_recovering_the_first_roof_changes_from_boundary_points.md#main)，再为[未配对的红边](../notes/628_pricing_unmatched_sides_across_two_different_vertical_intervals.md#main)补齐真高度。中部凸包的切割期望总数仍为 $O(r^2+mp^3)$。在余下的长列里，[闭层不遇任何标记原边](../notes/629_closed_layers_without_marked_edges_and_the_four_old_sides.md#main)，相应三角形每次进入取出层都能在旧矩形的四条直边上找到交点。

**阶梯形分支达到三维目标阶。** [两种端态的指数矩](../notes/630_exponential_conflict_moments_on_both_end_states_of_the_roof_sweep.md#main)和[避开标记三角形的中间切割](../notes/631_the_middle_cutting_can_avoid_all_marked_triangles.md#main)给出[余域内真实相交段的加权总数](../notes/632_linear_weighted_trace_complexity_in_the_entire_remaining_domain.md#pairs)。用[删样后保留的端线](../notes/633_preserving_a_long_column_and_charging_both_extended_blue_ends.md#keep)与[次序表](../notes/634_reading_sampled_records_with_unknown_gaps_in_sorted_lists.md#main)支付[对齐整列的拆分](../notes/635_all_red_splits_of_aligned_full_columns_have_summable_conflicts.md#main)和[整个矩形分支](../notes/636_the_whole_true_roof_over_every_rectangular_component.md#main)。进一步，[每个结束列都能作证](../notes/637_one_ending_column_pays_for_every_red_split_of_a_histogram.md#through)，[结束行未知时的名单仍嵌套](../notes/638_sharp_cuttings_on_histogram_components_by_nested_roof_prefixes.md#nested)。只要各长列齐一端，相邻两列从此端一直配到短列末尾，另一端任意起伏，所有这样的分支合计期望只需 $O(r^2+mp^3)$ 只四面体。

**列树允许分叉和两端缩进。** 在另一个方向上，[换轴查表](../notes/639_exponential_transfer_by_short_paths_in_several_ordered_tables.md#main)与[对岸的一条弦](../notes/640_any_coarsening_of_the_selected_endpoints_on_one_red_side.md#one)足以处理[每个孩子整侧贴在父列一段上的树](../notes/641_sharp_cuttings_for_rooted_trees_of_nested_columns.md#main)。[移动切口的检验](../notes/642_a_moving_red_side_can_be_tested_without_nested_conflict_lists.md#test)还允许从[没有逐行标记的内部红侧起步](../notes/643_column_trees_can_start_at_an_unregistered_interior_red_wall.md#main)。若起始侧在直接墙上，内部可混用不同方向，合计期望仍为 $O(r^2+mp^3)$。

**不要求全局层流。** [原边在移动侧的交点](../notes/644_only_edges_meeting_the_moving_side_can_invalidate_a_shorter_test.md#main)和[一组共用名单的二次费用](../notes/645_a_quadratic_local_cost_for_repeated_labels_from_one_list.md#main)给出[混合方向列树的路径界](../notes/646_mixed_column_trees_with_an_explicit_charge_for_the_longest_path.md#main)。对整个列接触树，[全局层流](../notes/647_the_laminar_sets_of_maximal_rows_determine_both_ends_of_every_merger.md#main)还能放宽。由[两岸分别给端点](../notes/648_the_two_blue_ends_of_a_graph_can_be_paid_on_different_red_sides.md#main)和[交集树的两次选边](../notes/649_a_tree_of_intersections_from_laminarity_inside_each_column.md#ends)，只要每列内部的交集成层流族，亦即行列关联无诱导多米诺，就有[三维目标阶](../notes/650_sharp_cuttings_for_components_without_an_induced_domino.md#main)，不再限制深度或墙方向。

**两向截短。** [折线的保留](../notes/651_recovering_a_fold_a_fixed_number_of_steps_inside_a_regular_chain.md#main)使[纵向截短](../notes/652_trimming_both_ends_of_every_column_preserves_the_cutting_estimates.md#main)可以[打断短接触上的圈](../notes/653_weak_contacts_can_break_cycles_and_narrow_dominoes_can_be_removed.md#main)。[沿真交段传送](../notes/654_transporting_a_negative_chord_end_along_a_true_fold.md#main)允许[临时分列后还原](../notes/655_temporary_blue_cuts_with_nearby_witnesses_and_a_return_to_the_original_columns.md#main)，故还能[截短行和蓝接触](../notes/656_shortening_horizontal_contacts_even_when_both_rows_continue.md#main)。若纵向截短后已是森林，横向截短后仍有诱导多米诺的[充要条件](../notes/657_the_exact_obstruction_to_two_directional_trimming_is_a_rectangular_domino.md#main)是原格中同一块只缺两个对角的连续阵同时满足高度、宽度下限。没有这种阵时达到三维目标阶。

**相邻两行的公共边。** 把两端对齐且整侧相配的相邻长列合成块。用[唯一延续](../notes/658_a_triangle_has_at_most_one_regular_continuation_across_each_side.md#unique)从[实际交线的两端分别计费](../notes/659_an_intersection_segment_cannot_change_all_rows_without_paying_at_both_ends.md#two)，再用[粗屋面](../notes/660_transferring_chords_across_whole_blocks_and_reading_one_coarse_roof.md#coarse)和[稀疏插值](../notes/661_sparse_interpolation_removes_the_product_of_edge_load_and_roof_size.md#two)消去原边数与行数的乘积。先得[每行只经有界多块](../notes/662_sharp_cuttings_with_bounded_blocks_per_row_even_with_holes_and_large_crossings.md#main)的三维目标阶。再证[常规相交通路至少有两条相邻公共行](../notes/663_regular_crossings_require_two_consecutive_common_rows.md#main)，结合[逐段行权](../notes/664_local_row_weights_and_sharp_cuttings_for_bounded_blue_contacts.md#main)，只须同一段未断开的蓝接触经过的块数有界。单行可以任意长，允许大交错和任意多的孔。

**任意单调带。** 若列接触图是一条从各列一侧进、另一侧出的路径，且上下两端沿路同向移动，[三维目标阶成立](../notes/672_boundary_records_and_reading_all_monotone_strips_without_a_step_bound.md#main)。首末高度、端点跳幅、重复列数和单次蓝接触长度都可无界。用[两端被使用的概率](../notes/665_weighted_decoding_of_random_intervals_with_one_short_lookup.md#main)支付[随机分组及公共折线](../notes/666_random_boundaries_and_a_common_fold_in_monotone_strips.md#choice)，[沿行延长](../notes/667_one_sided_extension_to_the_two_row_ends_of_a_monotone_strip.md#extend)后分[两个方向推进](../notes/668_two_sweeps_sharing_a_random_fold_and_their_marked_conflicts.md#main)。在[有界步长](../notes/669_sharp_cuttings_for_monotone_strips_of_unbounded_internal_height.md#main)之外，[从首次封口逆推](../notes/670_decoding_below_floor_ghosts_from_a_one_sided_wall_trace.md#collapse)让[同一负号端可以支付任意远端](../notes/671_one_marked_price_per_selected_fold_for_all_opposite_ends.md#main)，再按外露小边分摊跳幅。

**反复折返。** 在有公共行的每段上，若中间上端比两侧较高者至多高固定行数，下端也满足反向条件，[三维目标阶仍成立](../notes/678_sharp_cuttings_with_arbitrarily_many_shallow_reversals_on_each_row.md#main)。折返次数不限。[相邻列包含](../notes/673_weighted_records_for_boundaries_with_contained_columns.md#count)时按候选高度分摊费用，[沿新行外线读表](../notes/675_reading_the_actual_triangles_after_arbitrary_reversals_of_a_strip.md#axes)将[超出实测量的部分](../notes/674_exponential_tail_for_the_excess_over_observed_contacts_at_weighted_anchors.md#main)单列。[只截短一次正号端](../notes/676_shortening_a_chord_once_at_its_positive_end.md#one)，配合[压缩与平方和](../notes/677_packing_rows_after_compressing_shallow_changes_of_both_ends.md#density)控制重复使用。对任意路径又有[同时覆盖所有距离的余项](../notes/679_one_exponential_remainder_for_all_distances_from_a_selected_fold.md#all)和[按实际退回量计的界](../notes/680_an_averaged_escape_cost_for_strips_with_unbounded_excursions.md#main)。

**高突起。** [在墙上反向换弦](../notes/692_replacing_the_positive_end_by_either_extreme_of_the_column.md#switch)后，逐块、逐线可以任选较好的一端。[成批接入真行](../notes/693_only_one_turning_charge_per_stopping_block.md#main)，[原边看嵌套名单](../notes/694_one_nested_list_for_each_new_row_of_a_moving_base.md#main)，连续的[实际相交段](../notes/695_one_blocked_side_suffices_and_only_the_group_roots_can_repeat.md#chains)只在每组最初两层可能反复横穿。若[每行的归一变差](../notes/696_charging_long_strings_to_rows_across_groups.md#density)和每块两端较小退回量的立方平均有界，就有[目标阶切割](../notes/697_sharp_cuttings_with_high_excursions_and_a_choice_of_either_end.md#main)。两头可以分别出现[任意高的突起](../notes/697_sharp_cuttings_with_high_excursions_and_a_choice_of_either_end.md#examples)。

**一般列路径的跨组计数。** 从[截段端点](../notes/700_two_endpoints_pay_for_all_mixed_pairs_across_a_tall_seam.md#main)得到[任意多组的平方和判据](../notes/701_sharp_cuttings_with_unbounded_group_counts_and_unbounded_jumps.md#main)。再让两端各扫一次，用[任取子集的并邻域](../notes/702_a_hidden_second_scan_controls_neighborhoods_of_all_subsets.md#main)限制[相交图边数](../notes/703_linear_edge_counts_from_two_bounds_on_neighborhoods.md#main)，一次[封口](../notes/704_reading_crossings_by_two_descents_or_a_first_closure.md#close)可读回两张面。[列内横截线](../notes/705_starting_an_interior_scan_from_each_end_of_a_whole_column.md#read)控制[新行](../notes/706_pricing_new_row_graphs_without_a_row_repetition_term.md#groups)和[整墙交对](../notes/707_a_linear_bound_for_ghost_crossings_on_every_column_side.md#main)，由[诱导边转移](../notes/708_transferring_induced_edge_counts_with_a_vertex_weight_remainder.md#main)得到任意路径的[跨组总费用](../notes/709_no_extra_cost_for_group_crossings_or_repeated_rows_on_any_path.md#main)。此项已无需归一变差界。每块立方平均退回量有界、每行所经块高倒数之和的平方和受边界长度控制时，得到[目标阶切割](../notes/709_no_extra_cost_for_group_crossings_or_repeated_rows_on_any_path.md#consequence)。另一种方法用[两次扫描相减](../notes/716_a_square_root_bound_for_intermediate_depth_by_subtracting_scans.md#main)控制中间截深，按目标阶取[整组公共带](../notes/717_the_entire_common_band_of_every_group_at_target_cost.md#main)和[全部新增行](../notes/718_one_random_pivot_pays_for_the_whole_run_of_exposed_new_rows.md#main)。任意路径可改按[每个反端极值块的复用次数](../notes/719_an_arbitrary_path_bound_charging_only_reused_extremal_columns.md#main)收费。若各节点能分到负载有界的极值代表，即得目标阶。还可在两棵树中[独立移动反端](../notes/724_moving_the_opposite_fold_independently_in_two_clipped_trees.md#main)。[边缘分布的负载界](../notes/725_exact_marginals_for_both_trees_and_a_relative_load_bound.md#theorem)允许用内部折线作证。[所有原长列](../notes/730_normalizing_every_column_by_reading_the_zero_sides_of_merged_strips.md#main)都能使用本列的斜率分布。按[观察后的同类次序](../notes/733_decreasing_prices_at_pairs_of_small_rank_in_observed_classes.md#main)计数，还可依两端选择[位置、方向或最大弦高](../notes/734_full_intersection_prices_for_objectives_set_by_both_ends.md#main)。各列的位置权重在公共带上有固定正量的重合时，也能达到目标阶。有公共折线的整条路径上，[同步扫描](../notes/744_two_starting_records_price_all_common_switches_of_the_actual_input.md#main)已能支付[被重复使用的反端蓝边](../notes/745_the_opposite_blue_side_is_free_on_paths_with_a_common_fold.md#main)。余下只计从起步端为正、反端为负且横穿两条红侧的实际接触，也可按两侧较短的扫描余长计。下一步控制两侧共有名单的深度，并处理分组边界上没有选中起步的情形。一般分叉和环仍待处理。

**有公共折线的路径，直接墙可消去复用费。** 给截点预留[独立随机层数](../notes/763_a_geometric_reserve_for_the_first_observed_stop.md#main)，从[两道截线](../notes/765_recovering_a_mark_inside_a_strip_from_two_lateral_scans.md#main)及[越过目标的内线](../notes/769_an_interior_trace_to_a_post_beyond_the_target_join.md#main)查找放回的三角形。给同名证据[平分权重](../notes/773_free_deletion_of_edge_marks_by_fractional_witness_counting.md#main)后，删纯标记不会增加截点。这使[选择性恢复内墙](../notes/772_selective_direct_walls_inside_a_merged_band.md#main)和[保留长列](../notes/774_new_terminals_with_the_same_closed_layers_and_retention_bound.md#main)可以同时成立。用[不预看余量的读法](../notes/775_probe_prices_without_conditioning_on_the_random_reserves.md#main)，在这套新分割的整路径上，只要有一列达到反端极值且所在排有直接红侧，该节点的[同向穿越也可按目标阶支付](../notes/776_no_reuse_charge_at_a_direct_witness_of_the_opposite_extreme.md#main)。若达到极值的列都夹在两道横切之间，还可用[到零厚边的短内线](../notes/777_a_short_trace_to_a_zero_side_and_checks_of_post_recovery.md#main)。[有理数复算范围](../notes/777_a_short_trace_to_a_zero_side_and_checks_of_post_recovery.md#check)。

**手册第 7 问，所有整条直通路径都达到三维目标阶。** 在附加分割的输出上，只要整个长列分支是路径且每个中间列从一侧进、另一侧出，就能与全部中间部分一起得到[期望 $O(r^2+m(r/n)^3)$ 的切割](../notes/796_sharp_three_dimensional_cuttings_for_all_straight_through_paths.md#main)。现在允许整条路径没有公共行。组内沿用[两端起步](../notes/787_sharp_three_dimensional_cuttings_on_all_paths_with_a_common_fold.md#proof)，外墙上按[实际穿出](../notes/792_a_partition_of_the_outer_chain_by_actual_exits_through_the_roof.md#exits)分段，用[前一条弦](../notes/793_return_to_the_preceding_chord_on_the_same_outer_wall.md#back)核对有限三角形，再[先合并新行](../notes/795_merge_the_new_rows_before_extending_the_old_prefix_on_a_path.md#recursion)。[有限复算](../notes/797_exact_checks_for_the_return_chord_and_the_two_sided_path_sweep.md#check)覆盖截停、交接与高度比较。

[插弦以后的质量](../notes/788_mass_on_corners_after_inserting_the_missing_chords.md#main)和[一头在链内的读取](../notes/789_one_fixed_start_and_one_start_in_the_middle_of_a_chain.md#main)先给出了[旧次序的方向分解](../notes/791_the_single_negative_excursion_at_an_artificial_group_boundary.md#main)。新的切割只沿用[附加切口下的单头读取](../notes/791_the_single_negative_excursion_at_an_artificial_group_boundary.md#roots)。每个轻段同时维护[接入图与交出图](../notes/794_one_anchored_corner_and_a_short_rank_search_for_every_incoming_graph.md#main)，把极值列的重复费用压到段数的 $3/2$ 阶矩。任意抽出一条路径会把本来相配的小边当成外露边，既影响总变差的计算，又影响实际交段从两侧进出的次数，见[适用范围](../notes/796_sharp_three_dimensional_cuttings_for_all_straight_through_paths.md#scope)。

**第 7 问推进到有分叉的列树。** 只删去纯标记时，原空间格的开部[至多遇到十一只新格](../notes/799_bounded_overlap_of_the_refined_cells_under_deletion_of_pure_marks.md#main)，且小表的横侧[不能横穿原长列间的直接红缝](../notes/801_no_transverse_crossing_of_an_old_column_seam_by_a_small_table_side.md#main)。用[两极值的位置](../notes/803_peeling_two_nearby_extremes_or_separating_them_by_a_balanced_split.md#main)选择拆分次序，可以把[共同带的下部](../notes/804_lowering_through_an_arbitrary_common_band_to_the_original_column_graphs.md#main)降到原列图。对于[树分支的分片](../notes/807_row_sweeps_from_red_contacts_in_a_column_tree.md#main)，已证明全部[行片的完整高度](../notes/809_the_cutting_for_every_row_sweep_in_a_column_tree.md#main)合计只需期望 $O(r^2+m(r/n)^3)$ 只四面体。[有限核验](../notes/810_finite_checks_for_extremal_splits_and_branching_row_sweeps.md#check)覆盖列区间、回弦和交接。

行片沿同一端点继承时，先在[同一面墙上找负区间的右端](../notes/805_one_fixed_lower_witness_pays_the_positive_exits_of_a_whole_chain.md#main)，再从[已知直弦](../notes/806_two_ways_to_read_a_chord_and_a_moving_wall_from_one_record.md#main)转回实际三角形。[旁项](../notes/808_assembling_the_side_intervals_of_a_row_sweep.md#main)和[整条继承链](../notes/809_the_cutting_for_every_row_sweep_in_a_column_tree.md#schedule)分别合并，避免把每步都记到链顶。

**第 7 问的三维界已覆盖[所有列接触树](../notes/819_the_three_dimensional_cutting_for_all_column_trees.md#main)。** 在抽样分割中，全部树分支的完整余层及中间部分合计只需期望 $O(r^2+m(r/n)^3)$ 只四面体。对[列片和根列](../notes/811_counting_intersecting_pairs_in_the_new_rows_of_a_column_piece.md#main)，从[相反方向扫描](../notes/812_opposite_scans_for_a_row_band_with_two_selected_witnesses.md#main)给出[任意整宽子图的截深界](../notes/813_depth_of_every_subchord_in_the_new_rows_of_a_column_piece.md#main)，再用[稀疏插值](../notes/814_sparse_interpolation_with_a_linear_cost_for_the_coarse_graph.md#main)和[两侧归并](../notes/818_lowering_the_arms_through_the_original_column_ends.md#main)接到整列。[补线后仍适用的条件](../notes/820_extending_the_column_tree_bound_to_broken_cycles.md#main)允许消去一部分环，特别是每个环都有固定长度上界的短接触时。[有限核验](../notes/821_finite_checks_for_column_pieces_and_their_interfaces.md#check)覆盖交接和截深例外。

在[最小上端树中保留同一条下端最高的列](../notes/815_turning_paths_in_the_cartesian_tree_of_a_column_piece.md#main)。每当左右停止交替，先在[同一宽度合并](../notes/816_merging_consecutive_new_rows_on_the_two_sides_of_a_pivot.md#main)，再以子树第一条链的长度给[接入图和交出图](../notes/817_two_boundary_graphs_on_a_single_arm_of_a_column_piece.md#main)定价。

**第 7 问的三维界还覆盖[每个分支独立环数有界的情形](../notes/827_the_sharp_three_dimensional_bound_with_bounded_cycle_rank_per_component.md#rank)。** 分支可以任意多，接触可以任意长。把所选红接触[整段打开](../notes/822_stopping_a_row_sweep_on_an_entire_removed_contact.md#main)，按[实际交线](../notes/824_charging_a_visit_by_the_end_away_from_its_entry_wall.md#main)和[共同穿缝的标签](../notes/825_a_quadratic_account_for_rows_cut_at_selected_red_seams.md#main)给出[加性费用](../notes/826_a_cutting_bound_by_the_actual_load_on_a_feedback_set.md#main)。每条原行或余域中的相交线段都只沿一个分支前进。若每条这样的路径穿过的切口数有常数期望，也达到目标阶。[错位方孔](../notes/828_choosing_feedback_contacts_by_a_weighted_spanning_forest.md#limit)说明仅凭抽象周长和简单环长度不能保证这个条件。[有限核验](../notes/829_finite_checks_for_thick_cycles_and_feedback_terminals.md#check)覆盖长切口、出口和加权生成森林。

[按费用从大到小保留边](../notes/828_choosing_feedback_contacts_by_a_weighted_spanning_forest.md#main)把开口总价的最小值化成各阈值子图独立环数的积分。

**[按长接触判定的三维目标阶](../notes/835_sharp_cuttings_with_bounded_cycle_rank_after_short_blue_contacts_are_removed.md#main)允许原分支有任意多个独立环。** 可先从每列上下各截固定行数。若再从行图中略去长度至多 $2s$ 的蓝接触，剩下各分支的独立环数有界，就足够了。$s$ 固定，路径交错不受限。[两端同步开缝](../notes/830_extending_every_rectangular_band_after_symmetric_horizontal_trimming.md#main)使长子列能一起向两侧延长，借此[读回端点](../notes/831_reading_both_ends_of_a_long_trimmed_column_without_a_vertical_search.md#main)、[计算图的费用](../notes/832_the_pure_mark_charge_from_an_enlarged_rectangle.md#main)、[归还单格](../notes/833_restoring_trimmed_singletons_and_the_middle_cutting.md#main)并[从两头扫描](../notes/834_opposite_scans_on_padded_bands_before_restriction.md#main)。[错位孔排及放大例](../notes/836_long_blue_and_red_contacts_can_both_be_essential.md#main)和[有限核验](../notes/837_finite_checks_for_bands_witnessed_outside_both_walls.md#check)给出了这个条件的适用范围。

**第 7 问在任意三维分支上有[按未对齐蓝端计算的附加费用](../notes/847_a_cutting_bound_by_the_first_separator_seen_from_each_unaligned_end.md#main)。** 预选任意红缝，先付实际穿缝费。其余只看每个未对齐端到第一道预选红缝以前有几道红缝 $g$，有附加项 $\log^4(1+g)$。原行可[整侧压缩](../notes/845_starting_at_arbitrary_red_seams_and_compressing_full_row_contacts.md#main)，[逐条插入](../notes/838_an_insertion_touches_only_the_two_sides_of_one_red_contact.md#main)时按[实际距离延长](../notes/839_extending_merge_intervals_by_a_variable_distance.md#main)，[实际冲突](../notes/841_paying_for_the_swept_layers_of_an_arbitrary_red_order.md#main)和[随机次序](../notes/842_a_fourth_log_moment_on_blue_contacts_for_spatial_cuttings.md#main)给出该估计。[分数装填](../notes/848_a_fractional_packing_of_blue_prefixes_with_an_entropy_objective.md#main)提供另一种充分条件。[宽孔](../notes/843_sparse_long_contacts_and_compatible_red_orders.md#main)和[放大错位孔](../notes/849_dilated_staggered_holes_can_force_a_large_prefix_charge.md#main)分别展示改进和限制，附[插入](../notes/844_finite_checks_of_variable_extensions_and_red_orders.md#check)及[预切](../notes/850_finite_checks_for_arbitrary_initial_seams_and_compression.md#check)核验。

**[第 7 问的三维切割也允许打开任意宽度的整组蓝接触](../notes/857_cuttings_after_opening_contacts_supported_by_one_group_of_columns.md#main)。** 把整高相接的列[暂时合组](../notes/851_opening_a_blue_contact_between_two_original_stops.md#main)，每次可打开恰跨一组的完整蓝接触 $b$。若剩余行图逐分支独立环数有界，附加费用只需 $\sum_b(1+\log|b|)^4$ 的期望，$|b|$ 为原宽。[同墙读回](../notes/852_both_endpoint_records_on_either_outer_wall_of_a_stack.md#main)、[还原](../notes/853_the_middle_layer_after_splitting_stacks_at_shared_stops.md#main)和[横向费用](../notes/854_a_fourth_log_charge_for_reading_across_wide_groups_of_columns.md#main)给出[两类分片](../notes/855_horizontal_transfers_between_groups_of_different_widths.md#main)与[实际交段](../notes/856_column_pieces_and_residual_segments_after_grouping_columns.md#main)的控制。任意放大的[顺序错位孔排](../notes/858_a_uniform_bound_on_dilated_staggered_holes.md#main)达到目标阶，交替排列仍可保留许多环。[有限核验](../notes/859_finite_checks_for_splitting_maximal_equal_height_groups.md#check)含最优开缝选择。

**[第 7 问的单侧开缝判据](../notes/865_a_cutting_criterion_for_one_sided_stops_and_straight_paths.md#main)覆盖了[交替孔排](../notes/867_an_output_bound_for_holes_with_few_changes_of_vertical_order.md#main)的任意放大。** [只在一头有原停止](../notes/860_cutting_part_of_a_blue_contact_from_a_single_original_end.md#main)时，可从[邻列读回远端](../notes/861_reading_a_distant_column_end_by_the_next_stop_in_a_neighbor.md#main)，并用[变长搜索](../notes/862_retention_with_variable_horizontal_and_vertical_search_lengths.md#main)、[临时补宽](../notes/863_external_witnesses_across_one_full_group_in_the_old_surface.md#main)和[分片估计](../notes/864_transfers_and_scans_after_one_sided_horizontal_cuts.md#main)控制实际费用。对于一般排列，依横向顺序记保留中段的升降符号有 $s$ 个同号段，所给蓝切法下的[最坏直通路径费用](../notes/866_switches_between_lower_and_upper_paths_in_permuted_hole_arrays.md#paths)在 $(s+1)/3$ 与 $s+1$ 之间。交替孔排只需四次。交换排列方向后，这个判据仍可失去常数保证。[有限核验](../notes/868_finite_checks_for_one_sided_stops_and_monotone_crossings.md#check)覆盖 1,816 只阵列。

**[有序障碍的偏序宽度把最坏直通路径费用夹在 $w/2$ 与 $w$ 之间](../notes/875_ordered_obstacles_and_the_path_cost_of_opening_a_rectangle.md#main)。** 下界只用两条固定图路径，允许随机选反馈集。三维切割可从原蓝接触的[未对齐端按整组走](../notes/869_walking_whole_groups_from_unaligned_ends_of_original_blue_contacts.md#main)，以[邻列读回](../notes/870_reading_a_group_cut_from_the_first_row_or_an_exposed_side.md#main)和[先合并远处分界](../notes/871_restoring_columns_in_order_of_the_nearest_unaligned_end.md#main)得到[组数判据](../notes/872_a_cutting_bound_after_trimming_a_fixed_number_of_groups.md#main)。对[宽高独立的排列孔排](../notes/873_long_jumps_in_permutations_with_independent_strip_widths_and_heights.md#main)，开缝后[内部孔块的偏序宽度](../notes/876_covering_holes_by_chains_after_whole_group_trimming.md#main)有界就达到目标阶，含先前的反向排列。各层高至少二时也保留图上的下界。[宽度的精确最大值和数位倒序例](../notes/877_unbounded_width_for_every_fixed_number_of_trimmed_groups.md#main)说明固定截短仍有局限。[归并](../notes/874_finite_checks_for_group_distances_and_the_order_of_restoration.md#check)与[链、反链](../notes/878_finite_checks_of_chain_cuts_and_antichain_paths.md#check)分别从原格核验。

**[实际直接横穿可映到一组路径](../notes/888_mapping_direct_contacts_of_the_actual_columns_to_true_banks.md#paths)，同一条蓝边的不同接触仍可折返成圈。** 用[填满直接带](../notes/879_localizing_filled_direct_walls_after_two_colour_sampling.md#main)和[绕行](../notes/884_reaching_a_crossing_by_a_slice_path_with_few_blocking_labels.md#main)定位交点。[腔室距离](../notes/880_bounded_chamber_distance_from_the_original_edges_in_partition_leaves.md#main)可加强为[按逃出时碰到的不同板数计](../notes/881_a_vertex_star_and_the_number_of_distinct_plates_on_an_escape_path.md#main)，从而控制[两对重交线相遇的三重交](../notes/883_two_different_heavily_crossed_pairs_at_a_true_triple.md#main)。对真面上的原边命中有[两侧围框估计](../notes/882_packing_edge_hits_inside_frames_on_true_triangles.md#main)。按[每岸分组](../notes/885_counting_distinct_strips_at_each_bank_by_cutting_the_surface.md#main)、[保留最重组](../notes/886_keep_one_heaviest_strip_per_bank_and_bound_the_truncated_loss.md#main)和[每圈删一组](../notes/887_breaking_the_remaining_cycles_with_a_truncated_cost_near_linear_in_group_size.md#main)，删去组的大小 $z$ 除以 $(1+\alpha(z))^{1+\delta}$ 后可求和，$\delta>0$ 任意固定。这笔费用已接入[前缀和整组开缝判据](../notes/889_discounting_the_actual_prefix_cost_and_opening_whole_groups_on_the_row_graph.md#main)。[抽样与路径](../notes/890_finite_checks_of_vertex_stars_bank_paths_and_row_fragments.md#check)、[围框与切开](../notes/891_finite_checks_of_frames_and_planar_bank_counts.md#check)分别核对。

**[平面有向无环图的连续两路数 $d$](../notes/893_serial_pairs_of_routes_control_the_cost_of_a_planar_feedback_set.md#main) 将每条路消环所需的最坏切口数夹在 $d$ 和 $6d+5$ 之间。** 固定起讫的[有向路唯一时至多切五次](../notes/892_five_cuts_per_path_in_a_planar_dag_with_unique_directed_paths.md#main)。[平面条件不能直接删去](../notes/897_why_planarity_matters_and_why_cycle_rank_can_overcount.md#main)。对有序矩形障碍，确定性最优值等于偏序宽度。允许同岸反复折返的[条带森林](../notes/894_an_ordered_forest_of_strips_gives_a_planar_acyclic_column_graph.md#main)可从[真实两岸的有序配对](../notes/895_true_strip_adjacencies_after_opening_blue_contacts.md#main)得到。按真实行的共同命中区间[逐墙精确还原费用](../notes/896_a_cutting_bound_from_serial_routes_in_the_column_graph.md#main)，在有合用定向的平面列图上，打断同起讫的不同有向路就足以处理其余无向圈。核对[层间切口和整数权](../notes/898_checking_the_layer_cuts_and_integer_path_costs.md#check)及[两岸次序与平面嵌入](../notes/899_finite_checks_of_strip_forests_and_column_orientations.md#check)。三维一般情形及更高维仍开放。

[下一步查同起讫的两路](../notes/896_a_cutting_bound_from_serial_routes_in_the_column_graph.md#price)。要按实际权重估计打断这些路的费用，或将必要的两路定位到真实原边与真面相遇的区域。须同时控制蓝配对开缝的费用。删带的短碎段和只有横侧横穿的接触仍可单独造成损失。

在 $mr\le n^3$ 时，优先找一份样本精确分割，使 [595 式 (3)](../notes/595_short_traces_in_arbitrary_exact_sample_subdivisions.md#criterion) 中 $W_0+\min(F_1,F_2)$ 的期望为 $O(r^2)$。另一条路是直接控制[冲突三次矩](../notes/590_quadratic_plus_triples_exact_tetrahedral_subdivisions_for_triangles.md#remaining)。已有[三步抽样](../notes/210_three_logarithmic_factors_in_the_sparse_cutting.md#proof)的保留证明依赖其特定选墙与取锥，不能直接用于新的生成森林和插值。

**接下来使用的等价题面。** 由[标号侧相对近似](../notes/237_sparse_log_budget_reduction_for_actual_cuttings.md#sparse)，只需在 $s=2^j$，$n=s\lceil A_d\log(2+s)\rceil$，$m\le n^d/s$ 的有理一般位置输入上，给出 $O_d(s^{d-1})$ 个内点不交的单形。冲突预算仍是 $\lceil A_d\log(2+s)\rceil$。若只做分数版，空间一侧也可限定为[固定数量的等权点](../notes/236_equal_point_tests_for_fractional_simplex_cuttings.md#result)。[四面体的全门槛例子](../notes/238_all_scales_for_tetrahedron_conflicts_with_linear_cuttings.md#obstacles)说明想预先保证所有候选都安全，抽取的标签数可比构造一份实际切割多一个对数。

- **一般三维。** 在[较早的抽样递推](../notes/152_local_sampling_without_an_intersection_loss.md#result)之后，[三次抽样](../notes/166_three_stage_cutting_with_ordered_vertical_gaps.md#result)给出 $O(r^2(1+\alpha(r))+m(r/n)^3)$。$\alpha$ 是反 Ackermann 函数。沿截面从近到远排序，让一次先到的墙同时消去许多远处的虚交候选。只在最后一次加样时使用稳定性。早期报告写过这个阶，这里给出一条单独的证明。
- **每个指定尺度的改进。** [先封住原边再重排网格](../notes/198_preparing_the_grid_before_inserting_the_last_triangles.md#tiles)，用[竖列和真交线](../notes/199_weighted_columns_and_boundary_chords.md#columns)控制[最后插入真面](../notes/200_size_after_reinserting_the_last_triangles.md#result)的费用。[对小样本枚举候选](../notes/201_survival_of_a_shortened_roof_under_thinning.md#result)给出[单轮上界](../notes/202_sublinear_power_of_inverse_ackermann_at_every_scale.md#result) $O(r^2 A^\xi+m(r/n)^3)$，其中 $A=1+\alpha(\lceil r\rceil+2)$，$\xi<1$ 固定。若 $mr=O(n^3)$，可取 $O(r^2\sqrt A(1+\log(2+A))^5)$。[删样核验](../experiments/verify_roof_thinning.py)检查局部代数和几何条件。
- **多轮重排。** [只让红色切口延长](../notes/203_one_sided_slits_and_nested_rectangular_grids.md#levels)，[三维稀疏精确分割](../notes/204_nested_roofs_for_exact_spatial_subdivisions.md#result)的额外因子只余 $L=1+\log(2+A)$。[两层间的插入计数](../notes/205_counting_real_planes_between_successive_roofs.md#result)和[保留两次分界](../notes/206_recovering_a_layer_from_two_ages_of_walls.md#result)给出[三维每个指定尺度的上界](../notes/207_polylogarithmic_in_inverse_ackermann_cuttings.md#result) $O(m(r/n)^3+r^2L^{6/\eta})$，其中 $\eta>0$ 绝对固定。$mr\le n^3$ 时可用 $O(r^2L^6)$。[精确核验](../experiments/verify_nested_roofs.py)比较两轮分块、倾斜折面和体积。
- **直接保住取锥单形。** [共用折线的随机选择](../notes/208_keeping_a_selected_grid_when_last_walls_disappear.md#outside)防止新切口进入块。由[支撑面上的有限个点](../notes/209_constant_support_for_actual_layer_tetrahedra.md#cell)保住实际四面体，[三维指定尺度的首项](../notes/210_three_logarithmic_factors_in_the_sparse_cutting.md#result)改为 $r^2L^{3/\eta}$，稀疏时为 $r^2 L^3$，相交项仍为 $O(m(r/n)^3)$。[删墙核验](../experiments/verify_stable_wall_blocks.py)包含新旧凸格互不包含的情形。
- **三维精确端的加法界。** [删除非固定屋面顶点](../notes/307_removing_unmarked_vertices_from_a_locally_concave_roof.md#star)只在相邻三角形内操作，容许非凸邻域与直边半星。[两色分开计费](../notes/308_charging_roof_complexity_once_in_a_two_color_atlas.md#main)得到 $O(H+R\log(2+X/R))$，其中 $R$ 只数底边，$H$ 加计特殊角，$X$ 数普通横穿。[取墙端凸包](../notes/309_exact_spatial_subdivisions_with_an_additive_triple_term.md#exact)把真实三元组从对数因子中移出，三维零冲突分割为 $O(n^2L(n)+m)$，$L(n)=1+\log(2+\alpha(n+2))$。当 $m\gtrsim n^2 L(n)$ 时达到手册目标。稀疏精确端的 $L(n)$ 仍在。[三项预算的紧阶](../notes/310_sharp_cost_with_separate_base_and_roof_budgets.md#main)针对抽象图册。若真实输入精确费用是手册预算的 $q\to\infty$ 倍，每个一般方向和原边次序都须有 $X/n^2\ge\exp(\Omega(q(1+m/n^2)))$。尚不能把这套删点直接移到任意抽样尺度。
- **精确端的拓扑判据。** [四边形圆盘](../notes/328_linear_roof_filling_on_quadrangulated_disks.md#main)只付边界总长。[带孔曲面](../notes/329_reducing_the_logarithmic_charge_to_independent_cycles.md#main)压缩二核中连续的列，[逐层剥离](../notes/330_opening_exceptional_faces_without_paying_for_every_hole.md#main)避免每个非四边形都制造一个孔。记 $B_t$ 为两张图删掉特殊点后再剥去 $t$ 层时的独立回路总数。[短路径的模二剩余秩](../notes/332_paths_between_marks_and_the_remaining_homology_rank.md#layers)与它精确相等。三维[零冲突分割](../notes/333_a_topological_obstruction_for_exact_spatial_cuttings.md#main)只需 $O(n^2+m+\sum_{0\le t<L/2}B_t)$，$L=\lceil\log_2(2+\alpha(n+2))\rceil$。待证的是对真实图册找到回路和线性的选择，或用总长线性的连线消去足够多的独立回路。尚未传到一般抽样尺度。
- **真实切片的两端同时插值。** [倾斜后的局部极值](../notes/334_tilted_maxima_and_removing_interior_constraints.md#main)给出最大值原理。[上、下图册独立的两份线性规划](../notes/335_simultaneous_interpolation_in_actual_vertical_gaps.md#lp)使总共只需保护 $O(n)$ 个内部点。[两份分隔树](../notes/336_separator_hierarchies_below_a_concave_roof.md#main)使多余费用只与边界、这些点和曲面拓扑有关。若有 $I$ 个真实相交对、$m$ 个三重交，每张[完整图册](../notes/337_the_intrinsic_surface_of_actual_triangle_intersections.md#main)去外框后 $\chi=n-I+m$，$\beta_1\le 2I$。[停止腔室](../notes/338_stopping_chambers_by_actual_lower_multiplicities.md#main)也能改用真实低重交数。[三维零冲突分割](../notes/339_exact_spatial_cuttings_with_few_intersecting_pairs.md#main)由此另有 $O(N+I\log^2(2+n))$，$N=1+n^2+m$。若两图都无把手只需一重对数。
- **在交叠上选切口。** [两端的切口可彼此独立](../notes/340_independent_cuts_on_the_two_endpoint_surfaces.md#main)，据此[先切开再重画](../notes/341_separating_the_full_overlay_before_filling.md#main)。记 $A=2+\alpha(n+2)$，$W=1+\log^* A$，$\gamma$ 为两图的总亏格。[精确端](../notes/342_localizing_the_pair_term_to_inverse_ackermann_scales.md#main)给出 $O(N+I\log A+nW\sqrt{\gamma A})$，无须亏格数据时有 $O(N+nW\sqrt{I A})$。还可将插值的重心选择限于[直通点对](../notes/343_straight_pairs_in_the_actual_wall_graph.md#main)。[抽象曲面的下界](../notes/344_sharp_cost_for_roofs_with_only_boundary_vertices.md#main)表明两图顶点全在边界时，孔或把手仍各自能产生全部对数。
- **双向删点后只在真实相交对上付对数。** [删下层星心时允许调整邻点](../notes/381_removing_lower_vertices_without_creating_tilted_maxima.md#main)，通过极小化消掉新峰。[分别缩小两图](../notes/382_two_sided_coarsening_with_a_bound_on_the_remaining_overlay.md#main)不再单独按亏格付根号项。用[逐格分隔](../notes/383_controlling_both_interpolation_meshes_before_coarsening.md#main)先控制插值对角线，得到[任意三维零冲突分割](../notes/384_exact_spatial_cuttings_with_a_logarithm_only_on_true_pairs.md#main) $O(N+I L)$，$N=1+n^2+m$，$L=\log_2(2+\alpha(n+2))$。只要 $I=O(N/L)$ 就达到目标。用[浅层切图](../notes/386_cutting_a_surface_with_few_vertices_far_from_the_boundary.md#main)和[分批删点](../notes/387_iterated_logarithm_cost_for_boundary_vertices_on_a_surface.md#main)，更细的额外项为 $\beta L+(I+m_\partial)(1+\log^*(2+L))$，其中 $\beta$ 是两张完整图册的第一同调秩之和，$m_\partial$ 只数边界腔室闭包的三重交。仍要处理相交对稠密而三重交少的输入，并另证任意 $r$ 的冲突控制。
- **无三重交时选择保留哪些真实折棱。** [每个分支的回路](../notes/390_slits_and_the_graph_of_true_folds_without_triple_points.md#main)由三角形内部裂缝和拼接图回路两部分构成。真实折棱全切仍可留下平方级回路。[按原格边横穿给切口计费](../notes/391_cutting_selected_folds_and_charging_each_component_separately.md#main)，余下分支按自己的换面密度和回路计费。目标是找总费用 $O(N)$ 的切口，令仍有普通换面的分支只占 $O(N/L)$ 的平面片周界，或直接控制局部费用之和。
- **任意冲突门槛下的相交团。** [逐段局部团](../notes/408_sampled_clique_profiles_for_three_dimensional_cuttings.md#criteria)的反 Ackermann 费用之和为 $O(n^2)$ 时，三维所有门槛均达标。对单一门槛可用[向后团数](../notes/409_one_sided_clique_counts_and_simultaneous_cores.md#peel)和[实际换线位置](../notes/412_support_of_actual_switches_after_degree_and_clique_pruning.md#main)，只在开缝表的 $A<pd_u<bL_i(2+\min\{\omega,\lceil r\rceil,p|E|/|V|\})$ 中检查删序后仍有大团的部分。直接、侧向均计入。零冲突且无三重交时，所有切片保留标签对之并以外的折棱可在平方预算内切开。下一步须控制取并后的活跃部分以及裂缝，或另造分割。
- **按共同测试筛选折棱。** 单张面区间的[贯穿标号共同支撑凸多边形](../notes/413_convex_supports_of_letters_spanning_a_face_interval.md#main)，$D$ 个测试点或方向在 $s$ 段中发现的变化有[紧阶](../notes/414_a_sharp_bound_on_changes_detected_by_tests_on_a_face.md#main) $s(1+\alpha(\min\{s,D\}+2))$。三维的[分数分离](../notes/415_plane_section_tests_and_fractional_separation_of_spatial_folds.md#price)同时计直接和侧向。无三重交、斜率次序数 $g$、两端内部裂缝数 $h$ 时，[共同名单](../notes/416_shared_lists_from_the_order_of_section_slopes.md#exact)给出零冲突上界 $O(n^2(1+\log^*(2+L)+\alpha(g+2))+hL)$，$L=\log_2(4+\alpha(n+2))$。尚需控制不同次序的费用、裂缝和剩余边界项。
- **把原边墙截到相对净空。** [平行底边按窗改变](../notes/444_relative_clearance_above_many_parallel_floor_segments.md#main)时，保住固定正比例仍有 $\Theta(n\alpha(n))$ 片的最坏代价。底边起高下降、上沿支撑上升时有[线性分组](../notes/446_linear_relative_clearance_for_oppositely_ordered_gaps.md#main)。回到空间，只把整张面缩小到[一次转向可达](../notes/445_quadratic_barrier_for_fractional_walls_in_bent_accessible_gaps.md#main)仍可迫使 $\Omega(n^2\alpha(n))$ 个四面体。原边实际穿过的凸通道有额外次序，沿[同一条真段的正向通行](../notes/447_a_linear_approximation_on_the_rising_side_of_lateral_channels.md#pass)和下沿逆向通行可[一起保存侧向间隙的相对宽度](../notes/448_linear_relative_clearance_until_the_last_widest_section.md#main)。从参考线到最后的最宽处，固定误差只需线性总片数。对尾部不能直接延续这个结论。[有理数核验](../experiments/verify_lateral_clearance.py)复算两种通行方向、三点比较和插值误差。
- **放弃逐列固定比例的尾部条件。** [互换查询方向](../notes/449_grounded_envelopes_with_relative_separation_after_inversion.md#square)后，同线起步表给出[实穿通道收窄尾部的紧界](../notes/450_sharp_relative_clearance_cost_in_crossed_convex_channels.md#main) $\Theta(n\alpha(n))$。即使只在输出边界并上[合计列内长度](../notes/451_a_quadratic_barrier_even_for_fractional_crossed_channel_walls.md#charge)，[端点窄挡片](../notes/452_local_end_shields_protect_the_whole_lateral_extension.md#shield)仍可阻止所有较早的墙进入。在任意排序和固定种方向下，[早停及正比例覆盖的最坏代价](../notes/453_sharp_cost_of_ordered_crossed_channel_walls_in_any_fixed_number_of_directions.md#main)在 $m=0$ 时为 $\Theta(n^2\alpha(n))$。同一输入有二次自由分割。若方向数也增长，统一二次保证至少需要 [$\Omega(\alpha(n))$ 种方向](../notes/453_sharp_cost_of_ordered_crossed_channel_walls_in_any_fixed_number_of_directions.md#growing)。下一步允许没有别边直达时主动结束一面墙，研究如何把若干侧向延长共用的真界面留给一次填充。
- **把回路局部化到原边附近。** 在整张面上按[离开两个端点的直线](../notes/461_two_exit_lines_localize_a_single_arrangement_face.md#main)分组。每张切片用至多 $D$ 根直线，只付 $O(r^2\mathcal A(\min\{D,r\}))$ 就能要求[两条定义段各有真端点与换面同室](../notes/462_localizing_direct_and_lateral_switches_at_true_edges.md#main)，包括侧向延长。零冲突时，[固定最早和最晚两处接触](../notes/463_extreme_contacts_for_many_permanent_cuts_on_actual_roofs.md#main)即可允许同一小段穿过许多切口。无三重交时[每张三角形分开选窗口](../notes/464_opening_slits_by_different_convex_windows_on_each_triangle.md#main)，只对窗口中仍闭合的裂缝及拼合图的回路计对数。用共同测试平面时，[同室记录](../notes/465_room_bounds_for_quadratic_subdivisions_with_many_slits.md#main)同时控制这两项。下一步找一般输入的窗口选择法，分别估计遗漏的换面、换窗、留下的尖端及回路。单面测试数和三维局部记录数之间仍有代价。
- **分开计算三重交和固定边的费用。** [466](../notes/466_selected_faces_in_a_window_by_actual_crossings.md#main) 用真横穿数控制少数面的周界。[467](../notes/467_roof_windows_with_arbitrary_triple_points.md#rank) 允许任意 $m$，从平面孔和接缝图回路中扣除补全的链环。分室取窗口时，[468](../notes/468_edge_rooms_and_the_triples_that_split_used_folds.md#main) 只把隔开预选点的三重交另计，边界带把全部窗口边数降到 $O(n(D+1))$。逐星删点时需查[固定边两端以外反复变动的顶点](../notes/471_persistent_fixed_edges_in_the_two_star_reductions.md#records)。[两凸体和两支撑面](../notes/470_many_changes_of_apex_over_the_same_polygonal_chain.md#two)把 $b$ 条底边共同换 $r$ 次扇心的费用降到 $O(b+r^3)$，这里 $r$ 仅数变更。[472](../notes/472_a_synchronized_run_bound_for_actual_surface_fillings.md#main) 的同步条件可以省下边界迭代对数。保留下来的回路和样本外冲突仍需另行处理。
- **允许更换扇心时底链变短。** 从最初扇心看[凹折线的隔点弦](../notes/503_supporting_chords_seen_from_the_first_fan_center.md#main)，推得[末态和被跳过的三角形共同支撑](../notes/504_global_support_for_a_fan_and_all_its_removed_ears.md#main)。[下降块](../notes/505_pierced_fans_with_nested_shortcuts_in_a_descending_roof.md#main)在首末两条底边保留等条件下仍为 $O(b+r^3)$。[上升块](../notes/506_shortcuts_of_a_rising_fan_cancel_the_entire_ear_history.md#main)在每步扇角小于半圈等条件下只需看末态底链。[代回总费用](../notes/507_replacing_blocks_of_changing_base_chains_in_a_surface_filling.md#bound)后，尚缺对扇形分开、合并和端边消失的一般摊销。[位反转次序](../notes/508_a_long_descending_fan_with_asynchronous_exit_times.md#reverse)给出两种分块公式的严格差距，[嵌套退出](../notes/509_realizing_every_nested_exit_schedule_by_concave_caps.md#main)也可任意预定。这些例子只在局部模型成立，不能推导原切割数下界。
- **任意冲突门槛下的直接换面。** [抛物线的端点分组](../notes/510_linear_lower_envelopes_of_parabola_chords.md#main)和[幂区间分段](../notes/512_power_intervals_and_the_two_logarithmic_exceptions_on_algebraic_graphs.md#main)给出[次数至多 $D$ 的代数弧上弦的下包络](../notes/514_chord_envelopes_with_inverse_ackermann_dependence_on_the_degree.md#main)，复杂度 $O(n\mathcal A(\min(D,n)))$。[两端允许在不同分支](../notes/515_endpoints_on_a_common_plane_curve_and_the_extreme_contact_interval.md#main)，每条段只保留首末接触之间的部分。由[原边支撑的多项式分割](../notes/389_polynomial_partitioning_of_direct_switches_by_original_edges.md#cells)，[同一张最大度 $O(n/D)$ 的图](../notes/516_direct_switches_outside_a_sparse_list_at_all_sampling_rates.md#main)对全部子样本和一般观察方向有效。图外直接换面期望 $O(r^2\mathcal A(\min(D,r)))$，无需 $D\le r^{1/3}$。以下用两种次数分别控制拼合区间和未用到的裂缝。
- **从内区到侧向换面。** [按接触位置读上链](../notes/517_face_by_face_reduction_of_the_inner_zone_to_decreasing_chord_lengths.md#main)后，任一[同组重现](../notes/518_expiration_and_nesting_in_the_inner_zone_of_convex_graphs.md#main)都迫使先前的中心退出。[任意多次重现](../notes/519_one_endpoint_group_can_recur_with_arbitrarily_many_prior_and_later_uses.md#main)可以实现，即使把中心最初和最后的固定次出现都删去也一样。以 $\Psi(n)$ 计[二阶导数比至多八的凸弧内区](../notes/522_reducing_algebraic_inner_zones_to_an_absolute_curvature_ratio.md#main)的每弦代价，[单面界](../notes/523_single_faces_with_endpoints_on_a_curve_reduce_to_one_convex_arc.md#main)给全部抽样率下图外换面 $O(r^2(\Psi(\lceil r\rceil)+\mathcal A(\min(r,D))))$。未证 $\Psi=O(1)$。
- **跨面的重复。** [分叉秩界](../notes/525_two_kinds_of_repetition_on_the_laminar_contact_forest.md#main)处理接触区间包含森林秩有界的情形。[整组入隙](../notes/526_whole_group_intervals_in_separate_gaps_and_ordered_branching.md#main)可逼出任意有序分叉，然而[任意组树](../notes/527_every_ordered_group_tree_has_a_parabolic_realization.md#main)和[整批组在多条长串中同时重现](../notes/532_many_shared_endpoint_groups_on_simultaneous_long_parabolic_runs.md#main)都能用抛物线弦实现。以串为点时有[有向路唯一性](../notes/528_the_graph_of_repeated_centres_has_unique_directed_paths.md#main)和[早期路径的间隔限制](../notes/529_the_active_starts_of_one_run_constrain_all_earlier_paths.md#main)。改用[以弦为点的森林](../notes/530_a_sweep_forest_on_the_chords_and_the_exact_cost_of_releases.md#main)，每行除一次外的记录数恰等于根解散时直接释放的标记孩子总数。[空矩形](../notes/531_a_vacant_rectangle_and_disjoint_future_blocks_after_a_release.md#main)使同一根的不同孩子在释放后的接触范围互不相交。尚缺跨根的总量估计。
- **两种次数分别选对和处理裂缝。** [连接森林](../notes/520_joining_slit_components_around_crossing_segment_obstacles.md#main)在保留的直段之外连接非活跃尖端，不沿曲线画输出切口。[粗分割](../notes/521_two_polynomial_partitions_and_permanent_cuts_through_slits.md#main)取次数 $\lceil L\rceil$，细名单取其平方。由[零冲突上界](../notes/524_inner_zone_bounds_for_lateral_switches_and_a_two_degree_cutting_criterion.md#cut)，无三重交时 $\tau_0=O(n^2W+\min(Y,n^2\Psi(n)))$，$Y$ 为顺序墙中不能直接看见的普通横穿。[合并成排的四边形](../notes/533_contracting_the_quadrilateral_faces_between_marked_seams.md#main)后，[子曲面边界](../notes/534_removing_the_boundary_multiplier_from_the_two_partition_cutting_bound.md#two)只按拼合和孔计。[被挡住的候选面](../notes/535_charging_only_the_obstacles_enclosed_by_two_seams_and_two_walls.md#main)只需检查两端点或一个临界点。取 $d=\lceil L\rceil,D=d^2$ 可得 $\tau_0=O(N+E+M_{\rm sep}L)$，免去整图上的 $W$。由 524 控制 $E$ 时仍有 $\mathcal A(d^2)$ 及内区或侧向项。
- **凸室中的分隔三重交。** [凸多边形板的停止估计](../notes/536_triples_on_selected_chambers_of_arbitrary_convex_plates.md#main)按实际相交对收费，允许两板在室边界同时结束。[沿整截面切开](../notes/537_cutting_an_active_roof_by_complete_plane_sections.md#plane)与[每分支扣去一个回路](../notes/538_the_first_cycle_of_each_surface_component_costs_no_logarithm.md#cut)共同给出[凸室判据](../notes/539_convex_rooms_charge_the_logarithm_only_to_active_boundary_chambers.md#main)。回路项从逐次分隔计费变为 $O((K+m^{1-\eta}K^\eta)L)$，其中 $K$ 按室数活跃标签与相交对，另有边界费用。这一方法已推广到非凸室。
- **非凸分室与固定次数内区。** [逐室固定次数分割](../notes/540_a_tree_of_constant_degree_edge_partitions_with_short_leaf_descriptions.md#main)用整棵树作检验，但每只叶室只负担一条路径的几何费用。[板并集的欧拉示性数](../notes/541_stopping_in_nonconvex_rooms_by_euler_characteristic_of_the_plates.md#main)恢复停止抽样，补标困住室外分支的腔室。[沿被动截痕切开再回填](../notes/542_an_auxiliary_curved_roof_and_a_straight_subsurface_with_injective_homology.md#fill)把直边子曲面的同调单射到曲边见证上。取树深 $k=O(\log(2+L))$ 后有[一般输入的归约](../notes/543_an_unrestricted_triple_count_in_the_reduction_to_fixed_degree_inner_zones.md#main) $\tau_0=O(N+n^2\mathcal A(L)+\min\{Y,n^2\Psi_{d_*}(n)\}+tW)$，其中 $d_*$ 固定，$t$ 只数恰有两个活跃标签的三重交。还需控制平面内区或实际遗漏、合并费用、混合三重交的边界项以及样本外冲突。
- **把内区的复用转到两棵树上。** [每条同列边](../notes/544_private_contact_times_for_intervals_of_repeated_chords.md#main)可用中间接触分隔。[向前的全部后代](../notes/545_all_descendants_of_one_contact_have_disjoint_windows.md#main)窗口不交，还能[排除任意固定转向次数的绕行](../notes/546_separated_predecessors_for_prefix_walks_with_any_fixed_number_of_turns.md#main)。在[首个失效](../notes/547_when_the_prefix_graph_is_a_forest_and_the_first_possible_failure.md#main)后只删未来边，每条删边在[合并树](../notes/548_every_discarded_edge_leaves_a_sequence_of_separated_merges.md#lock)上留下任意预定数目的标记。[排列 $4231$ 的检验](../notes/549_the_permutation_4231_and_choosing_the_ends_of_the_merged_paths.md#scope)给出有序终点的线性界。[逐批复制的反例](../notes/550_nested_queues_defeat_the_subtree_exclusion_test.md#main)排除单靠子树排斥的证明，而[真实的起点间距](../notes/551_the_previous_components_of_a_shared_mark_cannot_mix_two_with_one.md#mix)排除这族复制。每批标记在[接触窗口树](../notes/552_a_laminar_time_window_for_each_mark_and_the_components_at_its_opening.md#arcs)上还有一个区间。开窗时所有来源均分开，关窗前已合并。

[四个矩阵的禁形](../notes/553_four_forbidden_matrices_still_allow_unbounded_incidence_density.md#main)仍不够。[接纳分支的左右次序](../notes/554_the_accepted_edges_put_all_sources_in_ordered_separated_subtrees.md#right)迫使同批左侧的两项排除右边仍然在场的来源。[分叉定位](../notes/555_the_exact_split_at_the_window_opening_and_the_last_source_path.md#main)把每个非末项赋给一条左边，把它连到**同一项下一次标记**才得到[森林](../notes/556_a_forest_from_left_edges_to_the_next_mark.md#forest)。由此[圆与二阶导数比有界凸图的内区](../notes/557_linear_inner_zones_of_circles_and_convex_graphs_with_bounded_curvature_ratio.md#main)有线性上界。[固定次数的单面问题与三维新界](../notes/558_fixed_degree_linear_zones_and_a_smaller_spatial_subdivision_bound.md#spatial)去掉 543 的内区损失。

[切被动平面不增加总分叉势](../notes/559_passive_plane_cuts_do_not_increase_total_branching_on_active_plates.md#main)。由此选出[无内部折点的子曲面](../notes/560_a_straight_subsurface_with_no_internal_fold_vertices_and_few_branches.md#main)，并用[局部横穿密度和弦长](../notes/561_local_fillings_by_the_shorter_of_chord_length_and_switch_density.md#main)得到[带权断桥估计](../notes/562_an_optimized_bridge_cut_bound_for_mixed_triples.md#main)。长带还可以[沿下层直链切开](../notes/563_exposing_interior_vertices_on_straight_cuts_with_a_chord_above_the_floor.md#main)，使上层填充不需要链中间的点，下层填充把它们放在边界上。[选定方向的等式](../notes/564_preserving_a_chosen_straight_direction_through_simultaneous_height_prescriptions.md#main)在加入新指定点后仍可保留，给出[原墙图上的充分条件](../notes/565_a_spatial_cutting_criterion_from_chains_in_the_original_wall_diagram.md#main)。方向固定后，一次性直链选择的最优代价等价于[受阻列分段和](../notes/566_the_cost_of_a_fixed_direction_choice_is_a_sum_over_stopped_runs.md#main)。[显式长带](../notes/567_straight_chains_fill_a_strip_that_is_expensive_for_every_bridge_deletion.md#main)分开两种局部估价。

**混合三重交的额外费用已经消去。** [边界扇形](../notes/568_trimming_boundary_fans_at_the_outermost_blue_crossbar.md#bar)只沿最靠外的一条蓝截段切开，外侧余下的横穿逐项对应蓝端点。先在侧段重画上界，再在尖部重画下界，[保住严格峰预算](../notes/569_linear_filling_with_no_interior_peaks_or_roof_vertices_on_a_disk.md#tip)，从而可以每轮删去固定比例的自由点。盘或圆环没有蓝内点和下层倾斜峰时得到线性填充。

[三维精确端的先前估计](../notes/570_removing_the_mixed_triple_loss_in_exact_spatial_subdivisions.md#all)为 $O(m+n^2\mathcal A(L_n))$，$\mathcal A(x)=1+\alpha(\lceil x\rceil+2)$，$L_n=1+\log_2(2+\mathcal A(n))$。

另有独立的次序判据。[插入红色间隔](../notes/575_inserting_red_intervals_and_charging_only_blue_prefix_records.md#main)只按蓝色间隔上的前缀纪录计费。若每对真三角形有 $x$ 次横穿，其[非空蓝间隔数](../notes/576_a_summable_tail_and_the_fragmentation_of_repeated_true_pairs.md#gaps)至多 $O(x^\lambda)$，其中 $0<\lambda<1$ 固定，就有 $O(n^2+m)$ 的精确分割。一般输入可改用[指定红间隔使用次数的选择数](../notes/577_counting_red_assignments_with_prescribed_multiplicities_by_polynomial_capacity.md#capacity)。[单一叶室](../notes/578_localizing_the_prescribed_multiplicity_obstruction_in_one_partition_leaf.md#room)的交换计数可用于研究受限的切口次序。
- **地形的内部顶点。** 在单张凹屋面下，上下三角形预算为 $U,V$，下层内部顶点预算 $k\le V$，两两阻挡点预算 $p$。[允许交叠的覆盖与内点不交的填充](../notes/331_sharp_filling_cost_in_terms_of_interior_vertices.md#main)最坏阶均为 $\Theta(U+V+k\log(2+\min\{k,U,p\}))$。只用边界顶点的底面已得到线性界。
- **平行截面上的反面检查。** [圆周叶序上的弦](../notes/311_weighted_chord_routing_in_a_cyclic_leaf_order.md#main)给出总路长 $O(k+\sum d_i^{3/2}+X)$，按[核心区间合并端点](../notes/312_coalescing_chord_ends_along_polygon_sides.md#cores)后可以同时限制每个凸窗口中的分点。[平面窗口定理](../notes/313_triangulating_a_segment_arrangement_for_convex_windows.md#main)由此控制全部窗口访问的三角形数。若把同一批线段平移成[柱面板片](../notes/314_covering_vertical_plates_and_parallel_windows.md#budget)，各平行截面可任放三角形，只要所计投影三元组 $M=O(n^2+m)$，仍有二次加真实交点的零冲突分割。[圆盘内的分层](../notes/315_boundary_triangulations_with_quadratic_distance_cost.md#main)进一步给出[有序树的最小边负载平方和](../notes/316_squared_edge_loads_for_ordered_chord_routes.md#main) $\Theta(\sum d_i^2+X)$ 和[两族弦同格的权积界](../notes/317_two_families_of_chords_and_mixed_loads.md#main)。
- **任意截短及全部尺度。** [按窗口深度停下](../notes/318_cuttings_adapted_to_the_depth_of_windows.md#main)同时控制所有格的高次矩和指定点的局部矩，给出[从底面提升一维](../notes/319_lifting_cuttings_through_parallel_windows.md#lift)的柱面上界。在三维，[先裁板片再剖分空隙](../notes/320_truncated_vertical_triangles_and_tilted_windows.md#main)得到 $O((r+p^2 I)^2+p^3m_{VVW})$，其中 $I$ 只数非竖直三角形之间的真实交对。只含竖直及水平板片时，允许同高和任意截短，所有 $r$ 均达到手册上界。一般位置下大量非竖直真交线的投影仍可能产生过多分点。
- **三维达到目标的条件。** [截线分组](../notes/167_colored_slice_criterion_and_local_sums.md#colors)允许把原三角形分成固定多组，只要所有组内实际相交的对数之和为 $O(n^2/r)$。组间可以稠密相交。
- **所有固定维数的一般上界。** [分轮抽样](../notes/170_window_zones_and_successive_sampling.md#result)给出固定轮次的指数。[截面降维](../notes/174_log_squared_cuttings_by_lower_dimensional_zones.md#result)把首项压到 $O_d(r^{d-1}(1+\log r)^2)$，[标记二维面](../notes/175_real_two_faces_and_one_logarithm.md#result)又给出 $O_d(r^{d-1}(1+\log r)(1+\alpha(r))+m(r/n)^d)$。[圆盘伪弦](../notes/179_harmonic_zones_of_pseudochords.md#result)与[整弦登记](../notes/180_full_chords_and_visible_endpoints_in_nested_cells.md#carry)给出[实际标记边的均摊界](../notes/181_marked_zone_averages_by_endpoint_lifetimes.md#main)，进而得到[一般上界](../notes/182_single_logarithm_cuttings_in_all_dimensions.md#result) $O_d(r^{d-1}(1+\log r)+m(r/n)^d)$。这些证明保留了最后一轮前的整平面结构。精确端只需对数轮，允许一般分割时三维仍采用上面更好的界。
- **自由方向也能跨尺度相加。** [包络的调和计数](../notes/176_harmonic_envelopes_and_apertures.md#result)对同一份平面线段的交点按下方深度的倒数收费，给出紧阶。[自由观察方向的累计估计](../notes/176_harmonic_envelopes_and_apertures.md#transfer)由[支配段的分解](../notes/183_dominating_segments_and_single_face_complexity.md#proof)与[单面调和界](../notes/184_harmonic_single_faces_and_all_visible_edges.md#slit)证明。[骨架核验](../experiments/verify_face_skeletons.py)检查同侧计数及开缝概率。[伪弦核验](../experiments/verify_pseudochord_zones.py)与[端点核验](../experiments/verify_endpoint_lifetimes.py)分别核对平面排列及递归过程。
- **三维的例外尺度。** [超出手册预算的归一化总和](../notes/185_sharp_average_cuttings_and_intermediate_degrees.md#main)为 $O(1+\log^* n)$，还可取更慢的固定层函数。[指定尺度上的剩余项](../notes/185_sharp_average_cuttings_and_intermediate_degrees.md#window)只用开缝后中等次数的截线之间的相交。
- **一次隔断能消去什么。** [合并边框](../notes/188_unbroken_traces_across_convex_cells.md#result)后同一截线跨越多格不再重复收费。[联合覆盖](../notes/189_prices_for_intercepting_traces.md#lp)还允许几张平面共同截去原边两端。[有理数核验](../experiments/verify_trace_frames.py)检查可达面、共同留存和概率取整。
- **三维精确分割。** [投影多边形的总边数](../notes/190_extrema_and_the_projected_size_of_sliced_cells.md#result)为 $O(n^2+m)$。[缩短竖直墙](../notes/191_gluing_caps_after_shortening_vertical_walls.md#sides)后，用[交叉块的周长](../notes/192_rectangular_patches_in_two_overlaid_subdivisions.md#cut)和[四角高度填充](../notes/193_filling_rectangular_patches_and_exact_cuttings.md#chord)，在 $m=O(n^2)$ 时得到 $O(n^2\sqrt{1+\alpha(n+2)})$。对[接触相对边界的腔室](../notes/194_vertices_next_to_boundary_chambers.md#boundary)单独计数，得到一般精确端 $O(n^2(1+\alpha(n+2))^\xi+m)$，$0<\xi<1$ 固定。[有理数核验](../experiments/verify_rectangular_caps.py)检查分块与体积。
- **成对跨越。** [在一条竖直墙上](../notes/195_pairs_across_an_accessible_planar_gap.md#sample)对不交和相交的跨越同时计数，得到二次矩的线性界。[平面核验](../experiments/verify_planar_spans.py)复算极值角与删除权重。
- **从 C7 到第 7 问。** 固定投影和事件表，[全部切片的换面位置](../notes/196_joint_switch_rank_for_affine_slices.md#rank)联合秩至多 $3n-4$。单张切片只需单列线性多个位置就能[把剩下的连续换面分组](../notes/197_rigid_strips_and_two_slice_recovery.md#groups)。困难实例须含可从两道墙的基数据恢复的大块。[联合秩核验](../experiments/verify_slice_switch_rank.py)同时复算子表、紧集和跨切片恢复。联动的位置仍可能各费一个顶点。
- **全局可恢复的用处和限制。** [六张公共面](../notes/211_six_triangles_for_visible_affine_calibration.md#frame)加上每个原标签三张辅助面即可[保持真实交表和每个冲突预算](../notes/212_full_visible_rank_preserves_the_cutting_problem.md#transfer)，固定投影后全部高度由 $dN-d-1$ 个可见换面确定到公共仿射高度和倍数，$N=4n+6$。因此只在这一类输入上构造所求切割也够，不能仅凭满秩认定它容易。下一步应检验高费用区域内部能否恢复出足以减少切口的几何资料。[有理数核验](../experiments/verify_visible_calibration.py)重算首遇、秩和三维相交表。
- **完整换面表的一个实数。** [鞍面上的阻挡弦](../notes/230_a_saddle_grid_with_the_same_vertical_order.md#budget)给出同一批投影、相同垂直次序下同时对所有尺度有效的线性与二次分离。再加校准后，[两张满秩表只有一项不同](../notes/231_one_visible_switch_controls_the_full_quadratic_gap.md#single)，真实相交对的名单相同且 $m=0$。即使把这一项量化为任意预设的 $b$ 位，最坏乘法估计误差仍达 $\Omega(\sqrt r)$。只知真实相交对数时已能[匹配这个误差](../notes/232_sharp_cost_estimation_from_intersections_and_switches.md#minimax)。用[每个单元的边界接触数](../notes/233_boundary_contacts_and_all_intermediate_cutting_costs.md#touch)还可在同一条路径上实现所有中间量级。这里估计最优值，未构造一般情形的手册切割。[逐边枚举](../experiments/verify_quantized_switch_grids.py)覆盖全部观察边和方向。
- **有限检验与相对近似。** [顶点盒的零一规划](../notes/234_finite_boxes_for_real_simplex_cuttings.md#program)从下方单调逼近任意实数单形分割。删去互斥、放宽为分数覆盖后，[有界密度判据](../notes/234_finite_boxes_for_real_simplex_cuttings.md#duality)把问题化成寻找一只质量足够大的合格单形。由[相对近似](../notes/234_finite_boxes_for_real_simplex_cuttings.md#relative)可压缩等权表示。一个可独立攻的子题是对任意有界概率密度，证明这只单形总可取得 $\Omega_d(1/(r^{d-1}+m(r/n)^d))$ 的质量。即使成立，转回原题还要解决整数选择和内点不交。[有限复算](../experiments/verify_box_cutting_witnesses.py)包含三维独立选角和鞍面证书。
- **合作者的相对近似。** 上游 [9354944 的过渡公式](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/8927910c655f1d4469fe4b20be6da1df8003ce0bff839d5baa91fa605145575a/experiments/frontier_followup/relative-crossover/README.md#L116)在这里有直接作用。固定最终样本量后，[多重覆盖](../notes/235_relative_crossover_for_multiple_simplex_covers.md#real)的最少份数在 $q/\log(2+L)\to\infty$ 时为 $(1+o(1))qL$。$L$ 是 234 的分数最优值。三维等权总权容许 $L/(1-\zeta)$ 时，在 $\zeta L\ge1$ 的区间，份数上界可取 $O(L\zeta^{-2}\log(2+\zeta^2L^2))$。这里允许重叠，普通覆盖的对数没有因此消失。
- **可用的反例与它的边界。** 在[局部单调分层](../notes/213_satisfied_point_sets_in_monotone_roof_layers.md#model)中，实际正厚层的费用与[离线搜索树](../notes/214_the_exact_cost_of_layers_from_binary_search_trees.md#result)同阶。[整行撤除](../notes/215_bit_reversal_and_the_limit_of_rolling_back_blue_lines.md#lines)有时更贵。去掉分层后，[凹顶下的连续插值底面](../notes/216_superlinear_cover_below_a_concave_roof.md#result)仍可使任意四面体覆盖付超线性费用。特征数 $M$、普通横穿数 $X$ 给出的[抽象最坏阶](../notes/217_sharp_atlas_bound_in_terms_of_ordinary_crossings.md#result)为 $\Theta(M(1+\log(1+X/M)))$，取 $X\le M^2$。因此只估这两项不足以在稀疏精确端取得线性填充。
- **空间分割与组合选择。** 在一族明确的连续区域中，[最少的任意覆盖](../notes/218_rectangle_covers_and_arbitrary_tetrahedra.md#result)与空矩形选择数同阶。[交替计数与矩形补点](../notes/219_search_tree_bounds_for_continuous_caps.md#bound)给上下界，[独立空矩形](../notes/220_independent_rectangles_as_obstructions_to_tetrahedra.md#packing)给另一种下界。[恰好一次的选择](../notes/221_unique_interval_payments_and_changes_of_search_trees.md#result)等于子树区间的连续段数减去排列大小。它能给出内点不交填充，与允许交叠的离散最优值可以不同。尚未从任意空间分割恢复等价的恰好一次选择。
- **凹屋面与强网。** [两张地形之间的填充](../notes/222_turning_two_terrains_into_disjoint_triangle_cuttings.md#result)可传成实际三角形切割，特定排列有[显式有理数构造](../notes/223_explicit_triangle_cuttings_from_interval_covers.md#coordinates)。[仿射分隔的逆向判据](../notes/224_affine_separators_from_halfspace_nets_and_obstructed_chords.md#result)把最小平面数和两两受阻的弦联系起来。[分别限制上、下剖分的紧阶](../notes/225_sharp_cost_between_a_concave_roof_and_a_terrain.md#result)表明只有下地形的复杂度须乘对数。应用到多分支投影前，需计入划分成凸投影块的成本。
- **回到手册的全部冲突预算。** [一条一条撤去蓝边](../notes/226_thinning_closed_polygons_below_a_fixed_roof.md#sweep)时只为变化的块付费。[用半空间网隔开固定屋面](../notes/227_cuttings_for_triangles_on_and_below_a_concave_roof.md#result)后，若上组在同一凹屋面上、下组在屋面下且投影开内部两两不交，则最小切割规模的最坏值为 [$\Theta(r(1+\log r))$](../notes/228_sharp_first_term_for_two_projected_layers.md#result)。[一份显式且两两不交的输入](../notes/324_one_disjoint_input_for_all_cutting_scales.md#main)已同时给出所有门槛的覆盖下界。上片、下片的数目是 $u,v$，每格分别允许冲突 $A,B$ 张时，令 $U=u/(A+1), V=v/(B+1)$。[对偶网与原空间网](../notes/325_independent_budgets_for_an_arbitrary_concave_roof.md#main)得到最坏值 $\Theta(1+U+V\log(2+U))$。上组允许共面重叠。[按完整截面收费](../notes/229_full_columns_below_a_roof_and_true_intersections.md#result)把多层重叠的三次项限制到真交点。
- **逐片近似的限度。** [几乎平的凹屋面](../notes/323_steep_floors_under_an_almost_flat_roof.md#main)允许每个底面三角形都用顶点插值保留任意预定比例的净空。即使主带等距、斜率有界，任意四面体覆盖仍可能需要 $\Omega(s\log s)$ 只，其中 $s$ 是地形片数量级。
- **把组数和尺度数也当成参数。** [同直线起点](../notes/321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#main)的下包络能有 $\Theta(n\alpha(n))$ 个真换线。[任意删段与等分](../notes/326_balanced_groups_and_unavoidable_envelope_switches.md#main)给出双参数紧阶 $h(n,g)=\min\{i:A_i(g+2)\ge n\}$。任取 $\ell$ 个至少倍增的尺度，[归一单面均值的最坏阶](../notes/327_long_runs_of_expensive_slices_in_a_quadratic_cutting.md#main)为 $\Theta(h(n,2^{\ell-1}))$。[有公共横截边的空间输入](../notes/322_rays_and_slice_channels_with_an_actual_transversal.md#space)可让连续多层的切片计费同时达到这个阶，所有尺度的自由分割却只需 $O(r^2)$。一般第 7 问的归一切割均值在这里仅有上界。
- **只覆盖部分交点。** [逐维计数](../notes/177_partial_cuttings_from_chamber_derivatives.md#derivative)对同一份样本的空间腔室和低维截面计数。对一般位置及 $m\ge A_d n^{d-1}K$，$K=n/r$，用 $O_d(m/K^d)$ 个内冲突至多 $K$ 的单形覆盖至少 $\gamma_d m$ 个真交点。这里 $A_d,\gamma_d>0$ 只依赖维数。继续[按腔室停止](../notes/186_covering_almost_all_true_vertices_by_stopping_chambers.md#result)后，采用同一数量级的单形，闭覆盖的遗漏比例至多 $C_d(n^{d-1}K/m)^{\eta_d}$，其中 $\eta_d>0$。稀疏空间的处理仍缺失。
- **相交超图的逆定理。** [极值应用](../notes/178_sharp_zarankiewicz_for_simplex_intersections.md#result)允许退化输入。从同一个族的 $m$ 个相交 $d$ 元组可提取每部至少 $c_d m/n^{d-1}$ 个标签的完全 $d$ 部子图。禁掉每部 $t$ 个标签的结构后，最大边数为 $\Theta_d(\min\{n^d,t n^{d-1}\})$，$n\ge d,t\ge2$。不适用于只计预先给定的不同颜色的横截。[整数核验](../experiments/verify_chamber_derivatives.py)复算逐张插入及退化计数。[几乎逐边的延伸](../notes/187_balanced_products_covering_almost_all_intersections.md#result)允许任意固定比例的例外，给出固定完全多部结构出现次数的紧阶。一般位置下可使不同块的横截边互不重复。[停止域核验](../experiments/verify_stopping_chambers.py)检查旧壁扣项、条件期望与网格。
- **一种方法的精确限制。** 在每轮对各旧格独立加完整超平面排列，要求末轮凸格内部已经避开全部输入时，$m=0$ 的固定 $h$ 轮最坏规模为 [$\Theta_{d,h}(n^{d-1+1/h})$](../notes/171_two_round_cuttings_and_grid_obstructions.md#result)。即使不限轮数，平面不交线段的 BSP 下界提升后仍需要 $\Omega_d(n^{d-1}\log n/\log\log n)$。同一族有 $O_d(n^{d-1})$ 个单形的普通分割。因此这个下界不能否定手册原题。
- **原题的维数传递。** [同一份高维构造](../notes/173_dimension_transfer_for_unrestricted_cuttings.md#result)在每个内冲突门槛上把最小单形数乘以 $\Theta_{d,k}(r^k)$，其中 $k$ 是附加的维数。一般位置下两项目标也各乘相应倍数。因此任何反例都会向上传，任何一般上界都能向下传。
- **所有固定维数的局部情形。** 在父格内部，若每个支撑超平面均避开其他输入的相对边界，则可[在保留真实交叉的同时扩张凸墙](../notes/153_convex_extensions_with_crossing_chords.md#theorem)，再由[一维区间与低维半空间交](../notes/154_sharp_cuttings_under_boundary_avoidance.md#theorem)对每个 $r$ 得到原题上界。三维中允许二次多个真实相交对。
- **容许例外。** 记 $K=n/r$。若支撑和他人相对边界相交的无向图删去 $O(K)$ 个标签后只剩 $O(K^2)$ 条边，[局部紧界](../notes/155_sparse_boundary_exceptions_and_local_chords.md#theorem)仍成立。
- **局部立墙也有限制。** [同时引入多张虚支撑](../notes/162_sampled_slice_zones_and_false_supports.md#counter)可能多付一整个幂次。[完整可见墙](../notes/163_visible_edge_walls_and_segment_envelopes.md#model)会遇到线段换线下界。即使允许提前截停，[两组方向都固定](../notes/169_early_stops_with_finitely_many_directions.md#model)或[只作固定轮数的整平面预处理](../notes/172_adaptive_depth_and_local_plane_arrangements.md#result)仍可能不够。
- **凸目标与拼接。** [任意凸体边界](../notes/240_disjoint_simplex_cuttings_along_convex_boundaries.md#main)可按首项切割。[任意维的局部紧阶](../notes/246_sharp_local_costs_for_convex_targets.md#main)区分进入目标和避开目标的输入。三维用[先封棱的分割](../notes/241_sealing_convex_polytope_edges_before_plane_cuttings.md#main)和[凸集排除](../notes/242_convex_witnesses_for_false_plane_intersections.md#main)可在不同区域选用不同标签。[少数凸集的定量反例](../notes/243_many_unavoidable_false_triples_for_convex_witnesses.md#result)要求保留额外自由度。[固定界面与原形混用](../notes/244_local_charging_with_permanent_triangle_barriers.md#mixed)和[按交线穿过的区域计费](../notes/245_disjoint_solids_and_line_stabbing_counts.md#main)给出两种可行条件，后者在强制界面时有相应下界。
- **截停以前与以后。** 沿一条原边，[净空缩短固定比例](../notes/247_relative_clearance_along_input_edges.md#walls)后可将墙面片数降至二次加真实交点。[分段有理函数](../notes/250_relative_envelopes_of_piecewise_rational_functions.md#main)有对应的相对误差定理。[实际墙片](../notes/251_stable_clearance_panels_under_two_samples.md#survival)有常数个决定标签。尚须在墙端控制非凸部分及其填充，不能按面片数直接算单形数。
- **换方向后完整留存的截段。** [共同横截线上的紧界](../notes/252_tangencies_of_disjoint_polygons_on_one_transversal.md#main)把到访格的边数控制在支撑数的 $4/3$ 次幂内。[两批切割](../notes/253_cheap_sampled_parents_for_a_second_cutting.md#main)可在手册预算内支付父格和边框。[依次去掉遮挡](../notes/254_repeatedly_exposing_hidden_edge_walls.md#main)用整段和相交对的凸包识别哪些费用可以忽略。[连续通道的动态规划](../notes/255_exact_weights_for_continuous_gaps_between_sampled_segments.md#dp)把[沿原边的概率判据](../notes/256_a_polynomial_incidence_test_for_two_stage_cuttings.md#test)降到多项式时间。
- **预处理与完整可见墙的限制。** [把换面模板放到鞍面网格上](../notes/257_a_saddle_grid_for_arbitrary_preliminary_walls.md#result)后，即使允许多轮局部隔断，次线性多种分界平面再接完整可见墙也可能失效。[正冲突预算](../notes/258_positive_budgets_and_the_limit_of_sampled_parent_tests.md#positive)及[计费判据的反例](../notes/258_positive_budgets_and_the_limit_of_sampled_parent_tests.md#limit)要求下一步考虑数量更多、作用范围更小的隔断，或直接缩短墙。[曲面截停的逆向估计](../notes/259_an_inverse_bound_for_algebraic_guards_on_a_saddle.md#many)还表明，换成固定总次数的代数曲面也不能保证这类算法达到目标阶。
- **只数穿过的通道。** [补回交点](../notes/267_inserting_crossings_in_convex_slice_channels.md#main)控制每条通道最重的竖截面。[三维切割](../notes/268_cuttings_from_the_channels_met_by_input_edges.md#result)在每个尺度只须为原边穿过的凸通道付费。费用可[精确计算](../notes/269_pricing_slice_channels_and_lateral_switches.md#price)。由[边数平方和及共同排序](../notes/270_squared_channel_sizes_and_self_queries.md#uniform)给出[无三重交的分离例](../notes/271_separating_adjacent_faces_from_crossed_channels.md#result)，同一竖直方向上旧相邻面计数超二次，新判据对全部 $r$ 给出 $O(r^2)$。直接可见换线的下界依然在。下一步要在原边与真实交线之间插入局部隔断，同时控制隔断自身的费用。
- **截线的局部度数。** [平面分隔](../notes/289_localizing_the_cost_of_a_dominating_family.md#main)把支配线段的费用从整张表的规模改为交点密度。[三维传递](../notes/290_degree_profiles_and_peeling_for_spatial_cuttings.md#one)允许每份开缝后的切片表分成固定多组，各组内相交度数差一个固定倍数就能达到目标，度数和组间交点数可无界。按剩余诱导图的度数逐层取走线段时，[加权叠加](../notes/291_weighting_the_layers_of_a_single_face.md#cost)允许层数无界，只须各连通分支内各层相对规模按降序为 $O(j^{-1-\gamma})$，其中 $\gamma>0$ 固定。另有[真实输入](../notes/292_dense_slice_packets_separating_cutting_certificates.md#result)在同一方向、所有尺度上由局部度数得到 $O(r^2)$，原分组式即使取最优仍不能给出这一阶。[整数及有理数复核](../experiments/verify_local_degree_layers.py)涵盖平面开孔、分色抽样和三维交点。
- **把各组的单面费用原样相加。** [旧边侧](../notes/345_counting_old_sides_after_new_segments_are_added.md#main)的增量只用新段端点和连通费。[逐组规模的紧界](../notes/346_sharp_weighted_combination_for_a_single_segment_face.md#profile)中只需一次反 Ackermann。[端位计数](../notes/347_local_gaps_and_additive_restricted_davenport_schinzel_bounds.md#main)进一步给出[加法及分数叠加](../notes/348_fractional_face_combination_with_an_additive_cost_per_segment.md#main)，原面长度的系数为一。边缘保留概率至少为 $p$ 时，[归一化单面损失](../notes/349_sharp_loss_of_single_face_complexity_under_thinning.md#main)至多 $O((1-p)n(1+\alpha(\min(n,1/p)+2)))$，独立抽样已可达到。可在[全部删段结果](../notes/350_one_set_of_marked_sides_for_all_segment_subfamilies.md#main)上共用原边侧标记。结合[闭邻域度数和](../notes/351_sparse_recurrent_crossings_on_a_single_face.md#main)，[三维判据](../notes/352_fractional_slice_bounds_and_recurrent_topological_obstructions.md#main)允许每张截线表各选重叠子族。精确端只须控制筛选后实际换面之间的独立回路总费用。
- **尚缺的传递。** 要控制[全部轮次的累计费用与竖列上的二次矩](../notes/210_three_logarithmic_factors_in_the_sparse_cutting.md#proof)，或给不同的空间分割。从[整条截段的留存条件](../notes/188_unbroken_traces_across_convex_cells.md#result)、[局部相加](../notes/167_colored_slice_criterion_and_local_sums.md#sum)或[按真实交点和原边配对收费](../notes/168_separating_slice_vertices_and_interval_duality.md#sum)出发，用允许局部截停、分界无须来自整平面递归的单形分割，控制原边和真实交线被切开的次数。要把交点分离问题接回[区间对偶](../notes/168_separating_slice_vertices_and_interval_duality.md#interval)时，须保留方向和切割所在区域。 另一种检验是找一个投影和凹屋面，使 [下方标签的附加费用](../notes/229_full_columns_below_a_roof_and_true_intersections.md#apply) 可被手册预算吸收。若只能局部做到，应同时估计每张真面经过多少块，尤其不能为每一块重新支付全部稠密投影。

<a id="q2"></a>

### 2　从矩形的外部刺点走向一般凸集

[笔记 263](../notes/263_planar_weak_nets_by_separated_bending.md) 给出 $\Omega(R(\log R/\log\log R)^2)$ 的平面下界。每条线同时使用许多子集的凸包。一个外部点即使落入多条弯曲线的整凸包，也只能在至多两条线上绕开共同格点。[笔记 264](../notes/264_dyadic_directions_in_a_planar_weak_net.md) 以同一坐标对上的二进斜率将下界提高到 $\Omega(R(\log R)^2/\log\log R)$。[笔记 266](../notes/266_limits_of_quadratic_grid_replacement.md) 在固定坐标步长、一个坐标保持线性的二次型格线模型中得到匹配上界，并给出从替换下界反推尺度数的必要条件。

[笔记 272](../notes/272_two_quadratic_coordinates_for_planar_weak_nets.md) 让两个平面坐标都含二次项。平方差消去切线方向上的主项，余下的行列式包含三个独立指标，给出平面一般凸集的 $\Omega(R(\log R)^3/(\log\log R)^2)$ 下界。[笔记 273](../notes/273_rational_grid_curves_and_cubic_direction_counts.md) 将对应上界推广到沿格线的有理函数。对每个固定次数，在共同步长、边长和横向速度受控时已有紧阶。[笔记 275](../notes/275_progressions_sparse_supports_and_entropy.md) 用加法熵和素数幂分块处理任意实点支撑上的等差列，其中短列要求步向量有充分复用。

[笔记 293](../notes/293_four_direction_indices_in_planar_weak_nets.md#main) 把平面一般凸集的下界提高到 $\Omega(R(\log R)^4/(\log\log R)^3)$。同时编码方向编号和它的平方，行列式中消掉的第四个指标能独立改变横向速度。每个刺点最多留下四组方向需要按二进步长求和。[笔记 294](../notes/294_optimal_grid_growth_and_bits_for_four_indices.md#models) 因而在共同步幅的格盒模型，以及每个方向都有固定比例覆盖的共同步幅任意支撑模型中取得紧阶，横向速度可任意变化。一般凸集的上界也还没有匹配。[整数复算](../experiments/verify_four_index_bending.py)涉及方向编码、行列式、两层外推及二次矩。

**两段时刻表。** [平面下界](../notes/684_planar_weak_nets_beyond_the_arithmetic_progression_bound.md#main)已提高到 $\Omega\!\left(\frac{R(\log R)^4}{(\log\log R)^{9/4}\log\log\log R}\right)$。沿用 [Keller 的方向相关取点](https://hexagonmath.org/2612.03333v1)，将四个粗指标与四个细指标放进[共用数位](../notes/682_four_fine_indices_on_a_shared_set_of_binary_positions.md#digits)。[斜率的平方项](../notes/683_separating_slopes_without_an_integer_direction_tag.md#main)按指数和共用坐标。[两参考法](../notes/681_marking_unequally_spaced_rows_by_two_slope_references.md#two)只在共同前缀内使用，避免前两条只差末位时无法外推。[精确复算](../experiments/verify_four_fine_indices.py)包含此反例。

**递归数位。** [平面一般凸集的新下界](../notes/688_recursive_improvement_for_planar_weak_nets_and_piercing.md#main)为 $\Omega(R\Phi(R))$。$\Phi$ 的分子是 $(\log R)^4$，分母从二重对数开始逐层取幂 $9/4,9/16,9/64,\ldots$，到绝对常数处停。[奇数进制](../notes/685_two_injective_height_indices_from_recursive_binary_positions.md#main)同时保住两个高度编号。[短区间费用与覆盖率](../notes/686_uniform_interval_counts_and_coverage_through_every_time_scale.md#main)不依赖层数。[十六位修正](../notes/687_a_small_slope_correction_shared_by_all_coarse_indices.md#prefix)只处理主项接近抵消的情形。[整数与有理数复算](../experiments/verify_recursive_time_codes.py)包含偶数进制失败的实例。还可使所有查询都为[相对于样本的空凸多边形](../notes/691_piercing_and_hadwiger_debrunner_consequences_of_recursive_times.md#main)，并在 $3\le q\le c\Phi(p)$ 内得到 $\mathrm{HD}_2(p,q)>p$。

[相关增量熵界](../notes/689_an_entropy_bound_for_correlated_increments_on_the_same_anchor.md#main)推出[四位置共同平移的计数上界和接近等号时的必要条件](../notes/690_the_seven_fourths_exponent_for_four_translated_positions.md#upper)。在这一模型中，$7/4$ 的记录数指数及相应的 $9/4$ 二重对数幂次已定。尚未确定计数的乘法误差、附加短区间条件后的精确阶，或一般凸集的紧阶。进一步改进主幂次要检查能否利用重复高度，或改变由四个位置共同平移的编码。

[笔记 295](../notes/295_speed_levels_without_a_common_step.md#local) 在每一档速度单独选锚点。每个步向量都有固定比例的不交列覆盖时，去掉共同步幅后，上界与共同步幅情形只差一个 $\log\log R$ 因子。[笔记 296](../notes/296_short_integer_models_for_popular_differences.md#main) 证明反复出现的点差可以同时编为 $O(\log^2 N)$ 位的整数，所有短加法关系双向保持。由此[笔记 297](../notes/297_modular_anchors_for_polynomially_many_steps.md#main) 在步向量数至多是列长的固定次幂时去掉最后这个因子。另见[笔记 298](../notes/298_sparse_boxes_and_rounding_a_linear_speed.md#main) 的稀疏格盒，不限各边长比或方向覆盖率。共同步幅、步向量数受控、可由线性形式近似速度且步分量受控三种情形各有紧阶。任意步向量数的一般情形仍有缺口。上述上界只对等差列的半数子集查询成立。[复算](../experiments/verify_progression_anchors.py)覆盖整数模型、闭路、速度档和模素数锚点。

[笔记 265](../notes/265_projecting_flat_queries_and_quadratic_moments.md) 证明低维查询族的一般投影只损失有界倍数。对 $d\ge\binom{s+2}2$，得到 $\Omega_s(R^{1+s/2})$。六维已有二次下界。[笔记 274](../notes/274_an_encoded_mean_in_quadratic_moment_lifts.md) 在平移平方项中压进一个均值，得到 $d\ge\binom{s+3}2-1$ 时的 $\Omega_s(R^{1+s/2}\log R)$，包括五维与九维的对数加强。这里只得到充分维数。

平面文献基准为[一般凸集弱网下界](https://arxiv.org/abs/0812.5039) $\Omega(R\ln R)$ 和 [Rubin 上界](https://arxiv.org/abs/1808.02686) $O_\xi(R^{3/2+\xi})$。手册附带的候选上界在平面已被下界排除，紧阶仍是目标。三维另看[下界及比较表](https://arxiv.org/pdf/2610.40982#page=3)和[高维方法](https://arxiv.org/abs/2104.12654)。

[笔记 276](../notes/276_a_polylogarithmic_loss_for_general_planar_weak_nets.md) 将平面一般上界推到 $O(R^{3/2}\log^2(2R))$。先固定竖线及其上一族两两不交的截段，再针对这批凸集选取分割。只需控制基线穿越的平均数。顶点、墙端和同格点对可分别计费。

[笔记 277](../notes/277_slicing_spatial_weak_nets_by_a_plane.md) 给出 $f_3(R)\le C R\log(2R) f_2(CR)$，因此三维上界为 $O(R^{5/2}\log^3(2R))$。跨过分界平面的成对截点排成阵列，删行和删列均不能保住的表项对应三维凸包边，任意三行三列至多出现八项。可把一侧的一批锚点放大成单形，同时保住另一侧正比例标签的截点。

[笔记 278](../notes/278_a_sharp_threshold_for_convex_sections_of_transversals.md) 证明 $p$ 维截面里 $t$ 个位置最坏恰能同时放大 $\max(0,t-p+1)$ 个。再多一个位置做不到时，任意固定规模的子表中会以正概率看到全部截点都有唯一表示。[笔记 279](../notes/279_planar_transfer_for_weak_nets_in_every_dimension.md) 取 $p=2$，把 $d-2$ 个锚点作为一个元组抽样，只留一个离散位置，得到 $f_d(R)\le C_d R^{d-2}\log(2R) f_2(C_d R)$。四维起 [Rubin 的幂次](https://arxiv.org/pdf/2104.12654#page=1) 仍优于代入当前平面上界的数值。若要省去传递中的对数，可先研究来自截面的这类半代数区域在直积表上的强网。

[笔记 280](../notes/280_transverse_tables_and_projected_products_of_simplices.md) 把上述唯一表示条件化为单形直积投影的顶点保留，确定三元位置的精确数目。由[笔记 281](../notes/281_preserving_skeleta_when_adding_segment_factors.md) 的线段扩张引理，$r\ge1$ 个维数 $n_i\ge2$ 的单形与任意 $s$ 条线段的直积，允许改变实现时可投影到至多 $2k+r+1$ 维并保留 $k$ 维及以下骨架。在 $k\le\sum_i\lfloor(n_i-2)/2\rfloor+\max(0,\lfloor(s-1)/2\rfloor)$ 时匹配 [MPP 的下界](https://arxiv.org/pdf/0908.4177#page=26)。更高骨架的全参数最小维数与弱网的紧阶分别待定。

[笔记 282](../notes/282_planar_weak_nets_from_a_finite_list_of_vertical_shifts.md) 用竖直平移把平面上的难例限制到窄带内有重子集的情况。[笔记 283](../notes/283_volume_ratios_and_weak_nets_in_fixed_dimension.md) 在任意固定维数得到 $O_d(R^{d-1}\log^2(2\Sigma))$，其中 $\Sigma$ 是输入单形最大体积与最小非零体积之比。这个量仿射不变。若输入坐标只用 $O(\log R)$ 位，平面上界降至 $O(R\log^2(2R))$，三维降至 $O(R^2\log^2(2R))$。投影允许退化，重超平面的截点用线段网，余下用窄带的逆像控制。

结合[笔记 284](../notes/284_coordinate_cost_of_the_planar_lower_bound.md) 和[四指标等差列的位数](../notes/294_optimal_grid_growth_and_bits_for_four_indices.md#precision)，取 $G_4(R)=(\log R)^4/(\log\log R)^3$。在 $b\ge C\log R$ 位整点上，平面下界为 $\Omega(R\min(b,G_4(R)))$。共同层号、有界次数的有理列模型在 $C\log R\le b\le G_4(R)$ 时达到 $\Theta(Rb)$。对一般输入，达到 $R G_4(R)$ 量级要求 $\Omega(\sqrt{G_4(R)})$ 位，现有构造用 $O(G_4(R))$ 位。 对非等距列，[同样的位数论证](../notes/684_planar_weak_nets_beyond_the_arithmetic_progression_bound.md#precision)给出 $\Omega(R\min\{b,G(R)\})$，其中 $G(R)=(\log R)^4/((\log\log R)^{9/4}\log\log\log R)$。 [递归版](../notes/688_recursive_improvement_for_planar_weak_nets_and_piercing.md#count)将这里的 $G(R)$ 提高到 $\Phi(R)$。

[笔记 285](../notes/285_sampling_blocks_by_binary_interpolation_trees.md) 控制两棵二叉树共享指定叶位时的证明数。[笔记 286](../notes/286_bounded_round_recovery_in_sparse_tables.md) 从少量标号出发，每轮补齐已经知道两种颜色的行。在满足式 (1) 的稀疏表上，固定轮数足以恢复几乎所有行中的几乎所有标号，种子数有幂次节省。

[笔记 287](../notes/287_ordered_strips_and_planar_weak_nets_with_one_rational_coordinate.md) 将凸集按允许的平移量排序。前一半记录近似确定一批高度，后一半记录则要求这些高度产生许多分开的尺度。若横坐标为 $R^{o(1)}$ 位有理数、纵坐标任意，得到 $R^{(1+\sqrt{17})/4+o(1)}$ 的平面上界。还可用短有理线性组合和受控的横距比。由[笔记 288](../notes/288_arithmetic_preservation_for_affine_sections.md)，对固定 $d$、一个坐标任意且另 $d-1$ 个坐标为 $R^{o(1)}$ 位有理数，得到 $R^{d-2+(1+\sqrt{17})/4+o(1)}$。在这一较小的指数下，误差传播仍用到横距比。

[笔记 299](../notes/299_three_roles_in_bounded_depth_recovery.md#main) 将三种位置的传递与普通精度的短路分开，按证明树叶块首次出现的层数抽样。[笔记 300](../notes/300_two_horizontal_scales_for_stable_interpolation.md#main) 对相近的两个位置保留更高精度，外推到远处仍控制总误差。因此[笔记 301](../notes/301_planar_weak_nets_without_horizontal_spread.md#main) 在横坐标由 $R^{o(1)}$ 个共同实参数的有界次有理函数生成、整系数位数 $R^{o(1)}$、纵坐标完全自由时得到 $R^{\sqrt 2+o(1)}$，无须横向间距比假设。[分层抽样与跨位置插值的复算](../experiments/verify_three_role_recovery.py)涵盖不同叶块的概率、加权二阶矩和两端三角形判据。[笔记 302](../notes/302_weak_nets_over_finitely_many_real_parameters.md#main) 把实参数条件传到高维，留一个坐标自由时指数为 $d-2+\sqrt 2$，全部坐标受控时为 $d-1$，均允许次多项式因子。

**同一标号的多次使用。** [重数抽样](../notes/353_counting_all_earlier_translations_in_planar_weak_nets.md#main)保留了第 $t$ 大的先前平移，允许在[选择子表](../notes/354_density_selection_and_spread_over_recovery_blocks.md#main)时缩短行。把每个位置可选的块数与相邻行给出的约束[同时计入二阶矩](../notes/355_two_sources_of_savings_in_binary_recovery_trees.md#main)，得到[三位置恢复](../notes/356_recovery_with_many_block_choices_at_each_position.md#main)的新门槛。令 $\alpha(1+\alpha)^2=1-\alpha$，$\alpha=0.3532099641\ldots$。[无间距比限制的上界](../notes/357_a_cubic_exponent_for_weak_nets_with_one_free_coordinate.md#main)降至 $R^{d-1+\alpha+o(1)}$，适用于一个坐标自由、其余坐标有共同短表示的情形。

**整行分块与六层推导。** 把[密度选择与几何关联上界](../notes/423_weighted_transitions_across_a_geometric_incidence_table.md#main)用于行到点、点到行的每次转移。[按整行分块](../notes/426_activating_line_blocks_by_alternating_incidence_steps.md#layers)后，一棵推导树的每个叶位可从同一组块抽样。控制[任意部分重合](../notes/424_partial_leaf_prescriptions_in_binary_recovery_trees.md#message)时按到最近满后代的距离分成[七种状态](../notes/425_a_six_level_bound_for_every_leaf_pattern.md#six)。这给出[平面 $R^{24/19+o(1)}$、固定维数 $R^{d-1+5/19+o(1)}$](../notes/427_planar_weak_nets_with_one_free_coordinate_via_line_blocks.md#main)，要求除一个坐标外其余可用同一批亚幂个实参数短表示。对一般实坐标，若平面界失败，则[由少量真实高度插值得到的表仍必须有大量分离误差](../notes/427_planar_weak_nets_with_one_free_coordinate_via_line_blocks.md#inverse)。要把结论推广到一般情形，需对这些误差作进一步控制。

**一个自由坐标的上界进一步降到 $R^{d-1+1/4+o(1)}$。** [后续行与已插值标号的交大小平方和](../notes/428_squared_intersections_with_earlier_interpolated_labels.md#main)限制了早期信息在晚行的集中。[只让入叶边跨越时间段](../notes/429_time_slabs_for_the_last_step_of_a_recovery_tree.md#main)后，可对大块用[四个叶位](../notes/430_four_leaves_for_large_blocks_and_the_quarter_threshold.md#large)，对小块按满子树数计费，得到[平面 $5/4$ 指数](../notes/431_weak_nets_with_one_free_coordinate_at_the_five_quarters_exponent.md#main)。短表示条件在两处起作用，分别限制每一早期块及最终合并估计的三点误差档数。前者只需常数个种子，后者允许种子数随规模增长。任意实点集上尚不能去掉这些条件。

**去掉坐标限制后，精确方程与误差如何分开。** [逐层投影中的一阶与二阶方向](../notes/432_quadratic_directions_in_successive_affine_lifts.md#main)给出[长行的平均重数界](../notes/433_long_rows_in_ordered_affine_lifts.md#main)。在 $N\le q^C$、行长至少 $q$、层内行不交的精确仿射提升中，总关联数为 $O_C(N)$，这里每行要求在新坐标中无三点共线。若至少一半标号在每层都出现，则先固定 $C$ 再令 $q$ 增大时，[最大层数在上极限意义下为 $\Theta(C^2)$](../notes/436_sharp_quadratic_layer_count_for_common_labels.md#main)。

**平均重数的首项。** [用求值秩的阈值同步各标号的分段](../notes/438_rank_thresholds_and_shared_histories_on_long_rows.md#history)，再[从同一条隐式方程恢复整段的斜率与曲率](../notes/439_simultaneous_slope_and_curvature_from_one_equation.md#main)，已能去掉共同出现的要求。对 $N\le q^C$、新坐标无三点共线，令 $D_*=\sum_u\max_i d_i(u)$，其中 $d_i(u)$ 为层内度数。先令 $q$ 增大，后令 $C$ 增大，[最大 $I/D_*$ 的首项为 $C^2/2$](../notes/440_sharp_leading_term_for_ordered_affine_lifts.md#main)。固定 $C$ 的精确最优值仍有间隙。

回到真实平面，[独立抽取早期行和标号](../notes/434_affine_dependencies_on_sparse_earlier_layers.md#mainthm)表明，若某个 $0<a<1/2$ 的 $R^{1+a}$ 上界被超过固定幂，则[同一三元组有至少 $r^a$ 份行和内部标号均不交的推导](../notes/435_exponential_amplification_in_planar_weak_net_obstructions.md#main)，即使用全部早期行，最小系数一范数仍至少 $2^{r^a}$。横坐标任意，结论同时涉及大量目标行。[四条早期行的例子](../notes/437_local_amplification_with_four_earlier_rows.md#main)允许单条目标行有任意多份这样的推导。进一步，[早期样本的全前缀约束](../notes/441_sparse_tables_that_preserve_earlier_affine_constraints.md#rank)给出[共用分组的不交表](../notes/442_common_disjoint_tables_for_whole_target_groups.md#main)。可以预先固定至少 $r^a$ 份表，每份矩阵随层号只增添方程，[几乎所有目标行都要在它们上面同时出现指数放大](../notes/443_simultaneous_amplification_in_planar_weak_net_obstructions.md#main)。测试只用至多六个内部标号。下一步要控制这些放大能否长期共用少数奇异方向。一般平面弱网的上下界尚未由此改变。

**缩小恢复所需的种子表。** [对偶投影扫描](../notes/454_dual_cells_for_rows_with_disjoint_secant_intervals.md#charge)保住整段，按表复制标号后仍对原行计数，得到[任意固定幂次的小表](../notes/455_small_local_tables_at_every_power_scale.md#copies)。[带权 Hölder 界](../notes/456_a_weighted_holder_inequality_for_join_and_meet_trees.md#row)把末端两条线的重复使用归结到[共同出现次数的三次和](../notes/457_sampling_overlapping_tables_by_a_cubic_moment.md#proof)。每块规模为 $m$ 时，若 $m^{2/3}$ 规模的小表满足[三次和为亚幂](../notes/458_a_condition_on_local_tables_for_fewer_geometric_seeds.md#main)，则种子指数可从 $1/3$ 降到 $2/9$。若另有短整数共线辅助表示且支撑线负载低于满规模一个固定幂，[逐次换素数](../notes/459_sparse_covers_by_varying_the_prime_for_each_line_sample.md#prime)并[递归](../notes/460_subpower_seed_exponents_from_auxiliary_incidence_models.md#up)可降到任意固定正幂。此时 420 的对数秩条件可放宽到任意固定多项式。下一步研究任意几何表中的重叠，或直接从多套低参数表示约束误差档数。深度依赖于所选指数，不能把单项式计数当成一致界。

**将刚性用于有误差的长行。** [在横向窗口内比较斜率和截距](../notes/473_constant_relative_transversality_by_local_line_parameters.md#main)，把换方向的相对损失降至绝对常数。将各行在块内的标号编成[两侧各有两项的四元组](../notes/474_disjoint_balanced_quadruples_with_a_short_local_width_list.md#main)，以不重复的点对作平均，[截断奇异值并固定少数标号](../notes/475_robust_linear_rigidity_of_the_local_quadruples.md#inverse)。在[只保留近线性多约束](../notes/476_sparsifying_the_local_constraints_without_losing_uniform_stability.md#main)后，用生成森林上的粗横距吸收横移误差，[实际读出弦线](../notes/477_recovering_actual_chords_from_pins_and_quadratic_inequalities.md#absorb)。这条路在一般近极值表上[每套只需亚幂个真实点](../notes/478_subpower_many_real_inputs_for_unconditional_quadratic_recovery.md#main)，需要额外的二次约束和地址。若允许每套真实点数为 $m^{2/9+\xi}$，则所有局部问题的[总规模可取 $m^{8/9+\xi}$](../notes/479_trading_real_inputs_for_fewer_auxiliary_variables_in_chord_recovery.md#main)。当务之急是控制这种有界横移的共线系统所能读出的误差尺度。一般二次系统消元后次数可极高，不能直接套用 404。

**只看横坐标的必要条件。** 将横坐标归一化到单位区间。[代表线](../notes/358_early_line_choices_and_projected_crossing_counts.md#main)把同一标号的不同方向变成直线交点，[平衡分解](../notes/359_a_balanced_decomposition_of_ordered_affine_bands.md#main)用先前平移的重数控制其余出现。在固定逆多项式精度下，若平面弱网超过充分大常数倍的 $R\log^4(2R)$，[逆定理](../notes/360_a_deterministic_inverse_theorem_for_planar_weak_nets.md#main)强制某 $s=O(R\log^3(2R))$ 条线的交点预测 $\Omega(sn/(R\log^4(2R)))$ 个横坐标。因而[仅扰动横坐标](../notes/361_near_linear_weak_nets_after_horizontal_perturbations.md#main)就能以高概率对一切纵坐标同时得到 $O(R\log^4(2R))$。还有[高维版本](../notes/362_weak_nets_with_one_adversarial_coordinate_after_perturbation.md#main)与[有限精度版本](../notes/363_one_scale_anticoncentration_and_an_exact_grid_obstruction.md#main)。等距横坐标可由两簇平行线精确预测。下一步需利用多组投影共用的关联，或证明有很多预测时可恢复新的算术结构。

**距离分档。** [端点引理](../notes/364_disjoint_intervals_with_two_endpoint_measures.md#main)对斜率和截距分别计数。[按标号选择直线](../notes/365_joint_slopes_and_intercepts_for_sparse_horizontal_bins.md#main)及[局部斜率比较](../notes/366_local_slope_comparison_for_ordered_affine_bands.md#main)给出[分散子集的网](../notes/367_finitely_many_baselines_and_nets_for_dispersed_rows.md#main)。由此对[分层深度](../notes/368_planar_weak_nets_for_lacunary_abscissae_and_their_hierarchies.md#main) $d=o(\log R/\log\log R)$ 的点表得到确定性的 $R^{1+o(1)}$ 上界。即使没有分层假设，投影方向固定后也能对[任意原点同时控制距离档](../notes/369_uniform_control_of_distance_bins_about_every_origin.md#main)。

**分离方向的极值与分层上界。** 设平面 $n$ 点、$n$ 条直线，在每点每个绝对斜率二进档中至多一条关联直线。令 $L=\log n$。[两棵分割树的混合差分](../notes/480_two_entropy_sums_for_pairs_of_coordinate_scales.md#tel)给出[联合矩形计数上界](../notes/481_a_direction_incidence_bound_from_joint_rectangle_counts.md#main)，[球内数位交换](../notes/482_sparse_digit_exchanges_in_a_ball_give_many_rich_directions.md#main)给出下界。除去公共因子 $n\exp\sqrt{(\log 2)L}$，余因子在 $L^{1/8}$ 和 $L^{1/4}$ 之间。这否定了无横距约束时把 473 的尺度损失直接降为多对数的设想。允许[分裂时一个区间当场停止](../notes/483_paying_for_opposite_branches_when_one_interval_can_stop.md#main)，可[逐条基线分配特殊档](../notes/484_uniform_exception_lists_from_joint_counts_and_minimax.md#main)。再用[较短的高度表与基线抽样](../notes/485_short_height_lists_and_sampling_only_the_needed_baselines.md#sample)，得到[分散门槛与网大小的交换](../notes/486_the_leading_exponent_for_weak_nets_with_dispersed_abscissae.md#main)，以及深度 $d$ 的上界 $R\exp(c_d\sqrt{(\log 2)\log R}+O(d\log\log R))$，[系数满足](../notes/487_optimizing_height_thresholds_through_a_tree_of_abscissa_bins.md#main) $c_0=0,\ c_j-c_{j-1}=1/c_j$。数位例子中的行共线，尚不能转成同阶弱网下界。要推进一般点表，需要额外利用被刺凸集的厚度或点与行间的全局约束。

**任意间距下的弯曲。** 对原来共线的重子集，使用[秩区间的共同弦](../notes/488_chord_records_from_rank_intervals_for_a_common_convex_bend.md#main)或[内外两条弦的夹逼](../notes/489_product_estimates_for_chord_gaps_by_one_or_two_rank_trees.md#sandwich)。半正定型和两个线性形式之积有[与维数无关的上界](../notes/490_quadratic_bends_with_no_grid_or_step_assumptions.md#main)。平面中[小二次变形](../notes/491_small_quadratic_bends_of_every_planar_line_table.md#main)或[齐次二次映射](../notes/493_planar_homogeneous_quadratics_on_arbitrary_collinear_subsets.md#main)都只需 $O(R\log^4(2R))$ 个点，其中逐坐标平方用[调和平均](../notes/492_monotone_chord_formulas_and_two_reciprocal_coordinates.md#formula)处理极不均匀的间距。更一般地，[按指定次序读出投影尺度](../notes/494_a_common_scale_or_a_prescribed_order_of_projected_gaps.md#main)可处理[速度的积与商](../notes/495_chord_gaps_from_products_and_quotients_of_projected_speeds.md#main)。对 293 的方向族和小变形，[换成任意实数支撑](../notes/496_arbitrary_supports_for_factored_direction_determinants.md#four)仍有 $O(R\log^{10}(2R))$ 的上界。以下的两参数结果覆盖平面一般二次映射，保留多对数代价或处理任意高维二次映射仍需新证明。

**曲线参数和二阶导数。** [两参数横截定理](../notes/501_near_linear_piercing_for_subsets_on_two_parameter_curve_families.md#main)对固定复杂度的半代数平面曲线族给出 $R\exp\sqrt{(\log2)\log(2R)}\,\log^{O_D(1)}(2R)$ 上界。查询可以任取同一成员上的 $k$ 个标号的凸包。先[同时稳定各个函数](../notes/497_simultaneous_scale_control_for_semialgebraic_functions_on_a_heavy_row.md#main)，利用[位置、斜率、二阶导数的共同关系](../notes/498_a_polynomial_relation_for_position_slope_and_second_derivative.md#main)按斜率[分解二阶导数](../notes/499_factoring_the_second_derivative_on_singular_and_regular_arcs.md#main)，再用[秩节点端点](../notes/500_reading_slope_differences_or_curvature_at_rank_endpoints.md#main)校正。此法也适用于更多参数但满足统一微分关系的族。[按子表总重求和](../notes/502_semialgebraic_images_of_lines_and_a_necessary_jet_dimension.md#necessary)给出幂次下界所需的覆盖代价。下一步检验所有 $y=ax^2+bx+c$ 的情形，它们实现每一组位置、斜率和二阶导数。一般凸集并无上述承载假设。

**任意实坐标的前半行与后半行。** [按抽中的中心计数](../notes/370_ordered_rows_for_arbitrary_planar_tables_and_all_sampled_centers.md#main)和[公共横距](../notes/371_common_distance_scales_from_local_bins_and_rank_quantiles.md#main)使[前半行的高度恢复](../notes/372_affine_height_recovery_on_arbitrary_planar_inputs.md#main)不再需要算术条件。后半行会产生[许多分离的误差区间](../notes/373_multiple_matchings_at_separated_scales_of_affine_error.md#main)，每个区间都有[任取三项都满足误差界的元组](../notes/374_sampling_matchings_whose_every_triple_has_controlled_error.md#main)。只数三点已有[平方级反例](../notes/376_a_quadratic_example_for_matchings_of_affine_errors.md#main)。[抽行](../notes/377_row_sampling_and_separated_slopes_at_each_label.md#main)后，可在[共用标号时要求斜率分离](../notes/378_many_long_rows_with_separated_directions_on_arbitrary_inputs.md#main)。研究[固定窗口的加强匹配问题](../notes/379_reduction_to_linear_matchings_and_separated_directions.md#main)可给出一般上界。另一条路是利用[折线分区](../notes/380_crossings_and_partitions_for_separated_affine_rows.md#cells)控制有微小非零误差时的关联。当前没有用这些条件证明一般平面上界的指数下降。

**哪些局部约束能用。** 对[共同凸函数](../notes/392_separated_matchings_on_grids_with_a_common_convex_perturbation.md#sum)的变形，斜率上界足以给出 $O(qn\log(2n))$ 条匹配边，$q$ 为共同参数数。即使只用指数函数也能达到 $\Omega(n\log n)$。在[四列网格的统一邻域](../notes/393_local_projective_rigidity_for_five_slopes_on_four_columns.md#main)内，五个方向的误差能控制其余方向。仅凭固定大小的禁形无法控制一般匹配。存在超过 $n^{3/2}$ 条边的分层表，[每张小表可独立选择高度](../notes/394_small_subtables_with_arbitrary_layers_and_slope_separation.md#main)，[全局却至多同时实现近线性条](../notes/395_global_obstructions_in_locally_realizable_layered_matchings.md#main)。

**靠近 $3/2$ 时恢复两个坐标。** 对长为 $m$、行数和标号数均为 $m^{3+o(1)}$ 的提取表，[两组先前方向](../notes/396_transverse_earlier_directions_from_nested_row_components.md#main)保证求交精度。[重新连接近似平行的折线](../notes/397_ordering_parallel_chains_for_unbalanced_incidence_bounds.md#main)给出行少点多时的关联界。[块内恢复](../notes/400_recovery_inside_cells_near_the_incidence_exponent.md#main)和[跨块抽样](../notes/401_sampling_blocks_for_two_evaluation_points_on_earlier_rows.md#main)合起来，只需 $m^{23/24+\sigma}$ 个真实点种子，即可[固定每个标号的两坐标](../notes/403_one_recovered_point_per_label_preserving_many_error_scales.md#main)，保留多层匹配所需的三点误差。由此先得到[参数指数 $23/48$ 以上的归约](../notes/405_a_subsquare_root_parameter_reduction_for_planar_weak_nets.md#main)。

**把参数门槛压至 $1/6$。** 经过同一标号的两条行若在同侧进入一个连通块，[夹在中间的行也穿过该块](../notes/417_counting_pencils_by_the_cells_crossed_by_intermediate_rows.md#main)。对每条中间行收集全部穿越块，再用不平衡关联界计数，只需[抽亚幂个块，用块内短弦向整行外推](../notes/418_one_local_chord_and_subpower_many_evaluation_cells.md#lists)。[多套同时恢复](../notes/419_simultaneous_third_power_recovery_with_exponential_accuracy.md#main)把每套种子预算降至 $m^{1/3+\sigma}$，三点相对误差至多 $2^{-m^{1-o(1)}}$。若一般指数没有固定幂次改进，则对任意 $1/6<\theta<1/2$，存在只用 $n^\theta$ 个实参数和固定复杂度有理式的[近极值匹配](../notes/420_the_sixth_power_matching_reduction_and_log_rank_below_cubic.md#main)。[对数加法秩条件](../notes/420_the_sixth_power_matching_reduction_and_log_rank_below_cubic.md#rank)容许低于三次的增长。

**同一批严格凹链上的所有三点。** 原凸包中的[三角剖分](../notes/421_strictly_concave_rows_and_rank_separated_chords.md#main)允许把长行都选成严格凹链。进一步[同时对齐各个历史长度](../notes/422_all_chords_on_the_same_long_chains_at_every_rank_exponent.md#main)，则所有弦都保住误差和方向，每个固定 $0<\lambda<1$ 在两侧秩差至少 $m^{\lambda+o(1)}$ 时有至少 $m^{\lambda-o(1)}$ 个分离区间。后续应利用弦高的凹性和共同坐标，检验不同秩尺度上的分层能否相容。仅用[有理式的数量级](../notes/404_additive_structure_of_logs_of_bounded_rational_expressions.md#use)还不足以排除乘积造成的多层误差。一般上界仍待突破。

在同一反设下，[重新选公共横窗](../notes/571_common_horizontal_windows_with_long_subchains_after_recovery.md#quantile)后可保住[整层互不共点的长链](../notes/572_balanced_layers_of_disjoint_chains_with_many_choices_in_every_slot.md#main)。以 $m$ 为原行长，有 $m^{1+o(1)}$ 层，每层 $m^{2+o(1)}$ 行，每行每窗 $m^{1/2+o(1)}$ 项。另有[行密度对极小奇异值重数的限制](../notes/573_only_constantly_many_small_singular_directions_under_row_spread.md#main)。若横距比为 $R^{O(1)}$，则超过 $R^{1+a}$ 固定幂次的大弱网要求[同一常数维极小正奇异空间](../notes/574_late_errors_are_carried_by_a_bounded_dimensional_space_of_small_positive_singular_values.md#main)同时重现大量晚期误差，$0<a<1/2$。

**共同谱条件已推广到[任意平面实坐标](../notes/580_a_common_bounded_dimensional_spectral_obstruction_for_arbitrary_planar_inputs.md#main)。** 同一个[横距分位数](../notes/579_spectral_multiplicity_at_a_horizontal_quantile_and_growth_at_the_same_scale.md#quantile)既决定早期小值传播的损失，又迫使后期高度按足够大的倍率增长。即使剪短时删光集中在窄区间的标号，仍可用原行号计费。仍未排除极小正奇异方向，一般上界指数未变。

**逼近 $3/2$ 时只剩一个方向。** 若一般平面上界没有任何固定幂次改进，[多项式分割](../notes/747_a_polynomial_wall_for_three_coordinates_on_a_dense_table.md#main)与[沿行的法向量比较](../notes/748_three_small_singular_values_for_row_interpolation.md#main)把内插矩阵的极小奇异空间压到三维以内。扣除两个精确仿射方向，[一个正奇异方向](../notes/751_a_single_positive_singular_direction_carries_all_late_errors.md#main)必须同时给出全部保留长链的三点误差。固定横坐标后，可用[同一组 $N-3$ 条精确早期弦方程](../notes/752_one_basis_of_exact_early_chords_for_all_late_error_ratios.md#main)恢复误差比。另一种选择能[保持全部三点的弱朝向](../notes/753_an_extreme_height_ray_preserving_all_weak_orientation_signs.md#main)，允许增加共线关系。这些必要条件尚未改善一般上界。

[有序行段的选择](../notes/749_several_ordered_row_sets_sharing_a_dense_set_of_labels.md#time)和[同一宽度的两次收费](../notes/750_one_horizontal_width_for_early_recovery_and_middle_growth.md#growth)使谱隙可用于没有横距下限的输入。下一步要检验由早期共同弦方程确定的行列式比能否同时容纳近 $m$ 层分开的误差。单独一个极小奇异值仍允许非常大的放大倍数。两种精确选择各有代价，保朝向时不能沿用最大子式的条件数。

**同时改变点和直线。** [横距分位数也控制斜率](../notes/596_slope_spread_from_a_horizontal_quantile_and_a_growing_component.md#main)。在[双侧密度条件](../notes/597_two_sided_density_and_stable_propagation_on_affine_rows_and_pencils.md#main)下，局部固定[常数个点](../notes/598_a_constant_number_of_point_pins_for_both_moving_coordinates.md#main)便能稳定两坐标。由此可把大反例送到[选定方程的精确正则解](../notes/599_a_well_conditioned_square_system_with_exact_incidences_and_late_triples.md#main)。用[两侧独立抽样](../notes/601_two_sided_power_density_survives_independent_vertex_sampling.md#main)，可取[多份互不共用标号和行的方程组](../notes/602_many_disjoint_regular_systems_recover_the_same_long_rows.md#main)，都能恢复同一批晚期长行。仅保留正则性和三点匹配会容许[平方级构造](../notes/600_a_uniformly_conditioned_incidence_system_with_quadratically_many_matched_triples.md#main)。第 2 问的紧阶仍开放。接下来需保留 602 的长行、共点斜率分离及各份读出的一致性。目标是在 $r^{1+\lambda}$ 个变量的正则系统上限制晚期匹配的总重数。给定常数个实参数并不能限制隐式解的次数。另一条路是直接检查 [580 式 (1)](../notes/580_a_common_bounded_dimensional_spectral_obstruction_for_arbitrary_planar_inputs.md#late) 的共同谱障碍。

**同时改变两个坐标时的刚性。** 如果第二问的平面上界没有固定幂次改进，则早期表在[八个射影方向之外](../notes/757_at_most_one_direction_beyond_infinitesimal_projectivities.md#main)至多还有一个极小奇异方向。[固定四点标架](../notes/759_a_projective_frame_and_one_coordinate_for_near_critical_tables.md#main)后，只用一个实系数的[正则关联方程组](../notes/760_one_scalar_in_a_regular_projective_incidence_system_for_late_determinants.md#main)就能读出晚期长行的多层行列式。变量数和代数次数仍未压低。独立地，对 $n$ 个互异实平面点与 $n$ 条互异直线，若有 $n^{4/3-o(1)}$ 个关联，则可在两侧各保留 $n^{1-o(1)}$ 个顶点，使[联合微分核维数至多九](../notes/762_nine_dimensional_rigidity_for_real_point_line_arrangements.md#main)。

应分开追问两件事。真实点线表的第九个自由度能否存在，取决于能否排除[非射影速度在四维中无多项式关系](../notes/756_a_nonprojective_variation_cannot_concentrate_on_a_hypersurface.md#main)的情形。在弱网中，即使消掉这个自由度，也要用上早晚两段的重复关联与尺度顺序，限制正则系统能给出的行列式层数。只数输入的实参数不够。

[截面高度与共用三角形](../notes/303_heights_of_sections_and_a_common_triangle.md#triangle)用同三个末标号对许多锚元组同时取平均，锚和截点只抽一次强网。因此不限制坐标表达式时，仍有[仿射不变的尺度判据](../notes/304_weak_nets_from_occupied_simplex_volume_ratios.md#main)。若归一化单形体积只占 $J$ 个二进区间，平面上界 $O(R J^3\log(2R))$，高维上界 $O_d(R^{d-1}J^4\log(2R))$，空档可以任意大。

[条件重抽逆定理](../notes/305_fractional_weights_and_local_inverse_theorems_for_sections.md#main)给出更强的必要条件。若费用大于 $C R^{d-1}T\log(2R)$，在某批子表中能以正接受率选出单形。分别固定两组位置重抽时，两种体积比同时回到原档的概率至多为 $O_d(1/T)$，相应条件熵之和至少为 $\log_2 T-O_d(1)$。[指数间距的抛物线](../notes/306_lacunary_parabolas_and_the_cost_of_volume_records.md#main)即使满足极低回档率，实际费用仍可远小于位移规划的预算。后续需要能辨别这类点集与[四指标下界](../notes/293_four_direction_indices_in_planar_weak_nets.md#main)的几何条件。

下一步检验第 276 篇式 (8) 的同格点对能否少付一次方向分型费用，以及同一凸集中许多三角形造成的例外能否一起处理。即使去掉全部对数，上下界仍有幂次差距。在没有横向结构的输入上，要越过 $3/2$，可尝试改变短点对与三角形两笔费用的平衡，或建立直接适用的尺度计数。

<a id="ours"></a>

## 六　十七组自列问题各自检验哪一环

沿用[研究总表](../notes/132_research_frontiers.md)的编号和[早期七问的去向](../notes/132_research_frontiers.md#crosswalk)。[跨问题表](../notes/164_cross_problem_map.md#dictionary)逐组说明哪些量可以转移，哪些量词会使转移失效。以下各行给出下一步和判据。更细的常数、条件及已有材料由[开放问题表](frontiers.md)维护。手册优先做第 2、7 问，长期的精确算法目标沿用[笔记 136](../notes/136_exact_algorithm_plan.md)。 [本轮余题对照](../notes/164_cross_problem_map.md#remaining)把可传递的量、反例和下一项检查列在一起。

下面按问题列下一次能改变结论的检验。各组已定子问题和阶段上界以[完整几何清单](geometry-frontiers.md)和[全书证据](results.md)为准。

### C　离散几何为统一理论提供反例和极值

| 方向与落点 | 要攻的命题 | 最先做的区分 |
|---|---|---|
| [C1](../notes/132_research_frontiers.md#c1) · 9–12 | 三维同一样本全门槛，进而研究固定点列和固定无原子律 | 用[窗口与嵌套前缀](#allscales)把[三维四面体序列](../notes/239_one_sequence_of_parallel_triangle_obstacles.md#sequence)作为另一份对照，比较四维全尺度与三维已知对数幂范围。固定分布的超线性与完整对数分开 |
| [C2](../notes/132_research_frontiers.md#c2) · 2、11 | 自由三维从平方对数位到对数位，联合间距与低共度高平均度实现 | 分开数据位数、查询位数、平方距离与归一化间隔。先核七方程中间档、十方程线性档的一阶平均残差端点，再查半径和精度的关系 |
| [C3](../notes/132_research_frontiers.md#c3) · 12 | 自由球、椭圆、抛物柱面球的套数紧阶，去掉位数限制后是否发散 | 用对偶矩形的窗口定理校准计数。分别检验一套、常数套和增长率，分开样本库与每次选出的网 |
| [C4](../notes/132_research_frontiers.md#c4) · 4–5 | 指定轴比表、窄桶位长、给定支撑弧与形状律的充要条件，全轴仿射律 $0\le\lvert\lambda\rvert<3,\ \lvert\lambda\rvert\ne1$ 的原始紧阶 | 固定种数与跨度，对比等距、几何趋近和混合表。用椭圆弧检验无限阶接触的充分性，再试平坦片与退化曲率的平移族 |
| [C5](../notes/132_research_frontiers.md#c5) · 7–9 | 16–19 点的三点门槛、固定门槛遗漏数首项、小差值过渡 | 从 $H_3(16,3)=11$ 或 $12$ 入手。后者至少需 68 条二点迹，处理等号后仍要处理更多二点迹。把有限证书与渐近估计各自核实 |
| [C6](../notes/132_research_frontiers.md#c6) · 13–14 | 横截比例趋于 1 的最优速度，四、五维无单纯形刻面的构造，空球接触门槛 | 先给全体刻面等式、其余点严格分离和空性证书，检查提升是否偷偷增加可用接触 |
| [C7](../notes/132_research_frontiers.md#c7) · 1、4、7、14 | 全轴三次包络词判别，26 字母起的最大长度、七元三列 46 至 49、额外迹与受限核 | 先用[间隔平方根之和](../notes/248_width_normalized_switches_on_polynomial_envelopes.md#main)测稳定性，再从禁词 ACBCBA 和已有 45/49 构造出发，分开固定坐标失败与任意重布点不可能。135 点指定前缀表已有实现，另问全体球迹 |

### A　回到 ANN，检验选择代价能否变成算法保证

| 方向与落点 | 要攻的命题 | 最先做的区分 |
|---|---|---|
| [A1](../notes/132_research_frontiers.md#a1) · 导论、15 | 路径首次分歧、重合、旋转、位宽与复核预算的定量关系 | 已有[逐状态曲线模型](../notes/249_margin_certificates_for_adaptive_navigation.md#first)的紧阶。以[经验排名的首步界](../notes/165_rank_gaps_on_navigable_graphs.md)为对照，固定索引和搜索策略，按内在维数、各向异性、簇间隔和误差独立调合成分布，再用保留真实数据验证。分别报告严格导航、路径和召回 |
| [A2](../notes/132_research_frontiers.md#a2) · 19 | 允许平局的定理 19.5 向无同目标平局、严格一般位置和双曲输入推进 | 逐行复查扰动丢掉的强制格边与共享列容量，复算整数和 LP 两个最优值。双曲另查坐标位长 |
| [A3](../notes/132_research_frontiers.md#a3) · 19 | 在平面逐例严格小于 $408/263$ 的基础上给出统一改进 与双曲 $5/3$，判明平面 PTAS 或逼近困难性 | 研究两端联合选择的收益。局部模板做不到时，构造跨模板交换或给归约间隙 |
| [A4](../notes/132_research_frontiers.md#a4) · 15–17 | 三维欧氏与双曲单源 LP 间隙精确值 | 以主线的 $[33/14,4.88]$、$[33/14,5.99]$ 为基准，暂停本地推导，只复核新证书。分开 $K=3$ 的 $2.737482979943$ 以下上界与凸边界精确族、$5\le K\le12$ 和全局最优，贪心比单列 |
| [A5](../notes/132_research_frontiers.md#a5) · 15、19 | 维数缓慢增长时的时间与近似、保代价最低维数、无向参数复杂性 | 以有向按维数 W[1] 困难为对照，逐步压缩几何标签，检查每一步是否改动共享边和最优值 |

### B　检验什么信息足以保留精确答案

| 方向与落点 | 要攻的命题 | 最先做的区分 |
|---|---|---|
| [B1](../notes/132_research_frontiers.md#b1) · 19 | 在所有归约输出上保留一个最优延拓的精确算法 | 从 3-SAT 输出追踪每轮的代表生成、共享、筛选和总位复杂度。指数多个逐列代表仍可能有短公式，模型内下界不能代替一般下界 |
| [B2](../notes/132_research_frontiers.md#b2) · 附录 A | 围长随规模增长时重量受限奇偶残差仍有统一正间隙 | 对数围长的[零残差判定](results.md#ra4)已定。量化覆盖层数与三正则源图扩张损失，分别处理纠错、保重、结构还原。每个固定围长的常数可能趋零 |
| [B3](../notes/132_research_frontiers.md#b3) · 附录 A | 固定槽数 1.192 至 1.42 的过渡、多项式检测、正则模型阈值 | 固定偏置、观测和零假设，将统计存在性、计算时间、恢复率分开。检测成功不保证逐位恢复 |
| [B4](../notes/132_research_frontiers.md#b4) · 附录 A | 从最坏情形到指定种植分布的归约 | 先写出两侧支撑、总变差、完备性、可靠性和规模的联合不等式。用全局奇偶统计检验局部不可区分的构造 |
| [B5](../notes/132_research_frontiers.md#b5) · 18、附录 A | 分裂轮数和残差、SoS 次数和间隙、扩展模型与非局部联合证书 | 从[完整分裂秩](results.md#ra5)去掉扩张或价格条件。固定原变量、预算约束和切割规则，再比较无预算优化与有预算反驳 |

**回到 P 与 NP 的标准。** 一条桥接定理应写清输入变换、损失、输出和运行时间。若精确算法覆盖多项式归约的全部输出且耗时准多项式，可传回 $\mathsf{NP}\subseteq\mathsf{QP}$。若耗时为确定性多项式，才得到 $\mathsf P=\mathsf{NP}$。几何上界、有限实验与特定证明系统的限制各按本身结论发表。

<a id="execution"></a>

## 七　研究按证据推进

当前先做平面凸集弱网和三维单形切割。早期轮次按当时计划保留。两题之间的传递须同时保住弱网递归的点质量和切割的拼接条件。

| 次序 | 先交付什么 | 什么会改变下一步 |
|---|---|---|
| 本轮起点 | 固定合作者提交，按模型、量词和依赖复核增量，登记能改变主线的结果 | 发现假设不符就隔离该步，保留能独立成立的推论。后续远程更新留给下一轮 |
| 第一轮 | 第 9 问完成两种计数的推导、有限域对照与第 8 问浅层推论 | 反例已由 Lean 核验。直接计数上界有两份书面证明，端点单列 |
| 同步贯穿 | C1–C3 的共同前缀、精度限制与样本套数，分别做正构造和反向计数 | 每轮新引理都在四维正例、三维受限族和自由三维各试一次。凡依赖位长的推断保留位长条件 |
| 第二轮 | 第 8 问已有完整对数下界、实权加强及平直性逆定理的书面推导 | 已入第 10 章，连续体积到离散子集的传递见仿射词估计。固定无限半径表的精确速率另列 |
| 第三轮 | 第 7 问三维零冲突端已得二次项加三重交数，任意参数在三维将反 Ackermann 因子降到其对数的固定次幂，删样步骤已无额外因子。各固定维数首项还多一个普通对数。相交超图的极值应用与一类凹屋面输入的全尺度切割已得到紧阶 | 在[固定对数预算](../notes/237_sparse_log_budget_reduction_for_actual_cuttings.md#sparse)上控制局部切割的接缝。把样本精确分割的规模界传给样本外冲突三次矩 |
| 第四轮 | 已对照十七组并得到共同球面、六种压缩判据、分块信息与排名决策的推导 | 已验证[全轴包络](../notes/248_width_normalized_switches_on_polynomial_envelopes.md#proof)到[严格导航](../notes/249_margin_certificates_for_adaptive_navigation.md#sharp)的传递。先核对不同章节的共同假设，优先保留可被独立实例检验的结论。当时暂缓第 2 问 |
| 每轮结束 | 给出可复用引理、适用边界、一个失败例和一个未用于设计的预测 | 有实质新结论才改书。某个方向受阻时切换到能区分剩余解释的自列问题 |

对“统一”的验收分三次。先让同一条带参数的命题在两种模型上给出可比较的非平凡界。再让逆向结论排除一整族此前无法排除的候选，并经受近极值扰动。最后把参数冻结，用另一个领域的独立实例检验预测。若发现两个实例在所有已选参数上相同而答案异阶，就保留这个分离，补入最小的可验证假设。这本身也值得成为书中的定理。

<a id="publishing"></a>

## 八　研究怎样成为一部可长期引用的出版物

1. **新结果原地升级。** 以结论承担的功能决定位置。第 9 问归第 3 章，第 8 问归第 10 章，第 7 问只有在分割确实进入证明时才接相应章节，第 2 问接第 6 章。C1–C3 优先重写 9–12 章之间的推导。优先替换弱定理、保留仍有独立用途的特例，避免按完成日期追加章节。
2. **两种篇幅，一个数学版本。** [主版](../paper/geometric-transversals/geometric-transversals.tex)保留完整命题、主要论证与可回查的细节入口。[详版](../paper/geometric-transversals/geometric-transversals-expanded.tex)原处展开推导。统一定理标识、符号、量词、引用和 AI 使用说明。用稳定结果编号跨版本定位，章内编号变动时保留对照。
3. **一条结果从笔记到正文。** 先写最小假设、证明、反例和旧结论的关系，再做独立推导核查。有限证书只说明它覆盖的规模。Lean 要逐项核对对象、严格性、常数与量词，记录[形式化对应](../lean/analysis/checks/Transversals.md)和纸面余项。新结论获准入书时，同步调整[证据表](evidence.tsv)、[研究问题](frontiers.tsv)、中英文结果页、附录 C/D 和前后导读。
4. **对读者诚实且便于检索。** [英文纯文本摘要与元数据](../paper/geometric-transversals/abstract.txt)只写本版可支持的成果。引文靠近实际使用的定理，明确文献结论、书中推导和待证推广。后续探索按[公开边界](publication-scope.md)管理。历史发布以[归档记录](../publications/zenodo/v3/README.md)和 [Zenodo v3](https://doi.org/10.5281/zenodo.25242533)为准，后续修订给出可核对的差异，保留旧版可引用性。

每次大修最后再读开头那个单位球例子。读者是否已经能解释一个外部点为什么够用、为何内部要付完整对数、为何同一批坐标服务所有尺度更难，以及这种解释经过哪一步才对选边或近似计数有效？这四个问题决定导论、结尾和下一轮研究怎样改。
