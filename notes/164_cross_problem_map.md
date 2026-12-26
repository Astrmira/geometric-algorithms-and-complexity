# 164　十七组问题之间能传递什么

2026-12-16，入口更新至 2026-12-26 · [专著的组织和研究顺序](../docs/monograph-plan.md) · [各问题的完整版本和原编号](132_research_frontiers.md) · [按章的证据表](../docs/results.md) · [已发表版本以外的推导](README.md)

下面的编号保留[总表](132_research_frontiers.md)的 17 组。每组只挑一处能和别组相互检验的连接，原有子问题继续保留。本文的研究结论按本地可读的书面证明登记。引用专著时仍以相应版本正文为准。当前主线是[第 2 问的弱网紧阶](../docs/results.md#r06p)。[第 7 问](../docs/results.md#r17z)已在所有固定维数得到存在性定理。以下旧方法的限制只对应各自的构造。三维单源 LP 只复核新增证书，第 6 问的三维加强版另列。

<a id="dictionary"></a>

## 1　先分清要传递的是哪一种代价

| 两端 | 已经能传什么 | 传递会在哪一步中断 |
|---|---|---|
| [第 9 问](139_handbook47_relative_approximations.md) → [第 8 问](146_sharp_ball_approximation_lower_bound.md) | [浅层和深层](141_relative_profiles_and_spectral_inverse.md#balls)可由同一份样本去掉对数 | 固定窄带内的半质量球已需要完整对数。不能把两端合起来当作中段 |
| 第 8 问 → A1 | 从任意球到[同库源点和目标](158_same_database_progress_frequency.md#theorem)仍有紧下界。[有限条查询与有限组分布](159_query_laws_and_uniform_ball_error.md#theorem)给连续过渡 | 严格进步者的比例不决定贪心到底取哪一个邻点。真实检索还要控制最小间距和路径历史 |
| 同一输入上的困难 → 几何逆定理 | [固定可定义支撑](150_flatness_inverse_for_halfspace_approximation.md#dichotomy)和[共同球面](156_progress_frequencies_and_common_spheres.md#theorem)给出两条充要条件 | 前提是对整类有限输入统一好，单个数据集抽样便宜并不推出整张支撑平直 |
| [平均抽样](160_subspaces_columns_and_continuous_encoders.md#theorem) ↔ 实列、子空间和连续编码 | 保留原查询和范数的删列封闭类、增长严格介于零次和一次之间时，六种判据等价 | 修改查询、重算每行分母、只看正权或要求输出保住一个整数最优延拓，需另证 |
| C1 → C3 及信息量 | [同一排列的分离点块](161_hitting_entropy_and_disjoint_scale_blocks.md#bands)给出一套样本在多个门槛上必须保有的独立信息 | 块大小按几何级数增长，总和只及最大项的常数倍。仍缺按各门槛归一后可相加的全局上界 |
| C7 → 第 7 问 | 用线段换线词将[可见墙面下界](163_visible_edge_walls_and_segment_envelopes.md#model)与一般精确分割严格分开 | 原边墙面必须延伸到真实障碍才有这个下界。任意辅助隔断仍可更省。全轴三次函数的禁词也不能直接用于截短线段 |
| A2、A5 → B1 → B5 | 先用归约固定整数最优值和共享列，再问求值算法或特定证明系统的复杂性 | 恢复整个最优面、找一个最优解和判定预算是不同任务。一个表示模型的下界无法自动限制另一个模型 |
| B2 ↔ B3 | 都能按同一超边关联表测量围长、偏置和残差 | 要通过 B4 才能转移概率保证。局部矩相同不保证全分布相同 |

<a id="geometry"></a>

## 2　几何问题检验三种消耗

下表中的最后一列是待证断言或待做的对照，不能读作现有结果。

| 编号 | 当前能固定的量 | 能区分两种解释的下一步 |
|---|---|---|
| [C1](132_research_frontiers.md#c1) | 固定 $N$ 个点，再选多项式窗口内的所有门槛。由[138](138_ball_aperture_and_nested_obstructions.md#nested)和[161](161_hitting_entropy_and_disjoint_scale_blocks.md#one-law)可同时保留局部近圆、共同排列和同一权重下的信息下界 | 让每个好门槛贡献同阶的几何量。先检验同一小弧能否在两个相距很远的点块中反复作证，再与四维全门槛构造对照 |
| [C2](132_research_frontiers.md#c2) | 在固定整数精度下区分平方距离间隔、归一化间隔、数据与查询各自的位数。[158](158_same_database_progress_frequency.md#bits)已能用对数位数据保住频率下界 | 换成浅层强网后，检查同样精度是否仍容许对数大小的行有线性横截数。用七方程与十方程的平均残差端点检验候选坐标 |
| [C3](132_research_frontiers.md#c3) | 固定目标比例和合法支撑，统计一份样本能满足的二进门槛数。套数下界可从计数转出 | 对一套可满足的门槛集合再测最长空档。构造许多分散的好列与覆盖一整段窗口需要不同证书 |
| [C4](132_research_frontiers.md#c4) | [半径表](149_radius_palette_dichotomy_for_approximation.md)与[源点表](156_progress_frequencies_and_common_spheres.md#rate)的频率上界区分有限与无限，固定表下的启动精度可依赖间距 | 固定轴比种数与跨度后比较不同间距。先检验频率判据在原始强网中是否失效，再限制中心、支撑弧及曲率，分开位长效应 |
| [C5](132_research_frontiers.md#c5) | 十六点时若三点门槛要十二点命中，二点迹数至少 68。全迹的独立集控制遗漏数 | 对等号和严格大于分开枚举能强迫三点迹的局部结构。与 C7 同时查哪些几何实现会增加原设计之外的迹 |
| [C6](132_research_frontiers.md#c6) | 空球的接触集须满足等号，其他点严格在外。在提升空间中要检查全部实际刻面 | 将同一批点的空接触与允许浅内部的迹并排。四、五维分别核是否产生单纯形刻面，再问其横截比例趋于一的速度 |
| [C7](132_research_frontiers.md#c7) | [163](163_visible_edge_walls_and_segment_envelopes.md#cheap)的同一输入能改变墙面费用而不改变真实交点数。指定三列和完整迹表也有不同的量词 | 一条换线词要附每段的定义域、端点和高度。分别试全轴词的实现与截短段的局部化。对 45/49 配置须允许重布点后才谈排除 49/49 |

**把第 7 问接回这一表。** [155](155_sparse_boundary_exceptions_and_local_chords.md)控制支撑与真实相对边界的相遇。[162](162_sampled_slice_zones_and_false_supports.md#counter)的例子连原三角形相交都没有，却能在同一凸格内制造三次多个虚交点。[163](163_visible_edge_walls_and_segment_envelopes.md)的例子在三重交为空时仍迫使长墙面反复支付换线成本。[三次抽样](166_three_stage_cutting_with_ordered_vertical_gaps.md)已消去额外的普通对数，[局部相加公式](167_colored_slice_criterion_and_local_sums.md)分别计算原边进入多少格、同一真实交线被切几段，以及短段的分组费用。单列真实三重交数不足以评估一项具体算法。

**换面、强网和搜索树。** [C7 的自由度问题](196_joint_switch_rank_for_affine_slices.md)导致[满秩输入上的等价题目](212_full_visible_rank_preserves_the_cutting_problem.md)。在另一条线上，[满足矩形条件的点集](214_the_exact_cost_of_layers_from_binary_search_trees.md)和[独立空矩形](220_independent_rectangles_as_obstructions_to_tetrahedra.md)分别给出[连续区域](218_rectangle_covers_and_arbitrary_tetrahedra.md)的上下界。[用三维半空间强网分隔地形](224_affine_separators_from_halfspace_nets_and_obstructed_chords.md)控制[四面体填充](225_sharp_cost_between_a_concave_roof_and_a_terrain.md)。将网用于实际输入顶点，再用[闭多边形删样](226_thinning_closed_polygons_below_a_fixed_roof.md)，就得到[真实输入的切割](227_cuttings_for_triangles_on_and_below_a_concave_roof.md)和[下方投影内部不交时的紧阶](228_sharp_first_term_for_two_projected_layers.md)。原始题目的下一步是控制[下方投影的重叠费用](229_full_columns_below_a_roof_and_true_intersections.md)。

[交点分离](168_separating_slice_vertices_and_interval_duality.md)把少数方向的截停变成区间覆盖和对偶装载问题。[有限方向](169_early_stops_with_finitely_many_directions.md)与[固定预处理轮数](172_adaptive_depth_and_local_plane_arrangements.md)的例子分别堵住两类直接推广。[整平面分轮上界](170_window_zones_and_successive_sampling.md)和[平面向高维的提升](171_two_round_cuttings_and_grid_obstructions.md)把一种受限方法和原题严格分开。[跨维度传递](173_dimension_transfer_for_unrestricted_cuttings.md)则适用于任意单形切割，在同一份坐标上保留各门槛的相对困难。它同 C1 都需要固定同一输入后再改门槛。这里各门槛允许独立选最优分割，C1 还需控制多个门槛同时出现的成本。

[标记二维面](175_real_two_faces_and_one_logarithm.md)把一般维数的局部计数降到同一批平面开边。[包络的调和计数](176_harmonic_envelopes_and_apertures.md)说明固定方向时同一份数据不能在正比例的几何门槛上都承受无界的归一化代价。证明把原线段分为互斥的子问题，并分别缩小坐标范围或抽样率。这也提示了 C1 中同时使用多个门槛时应先找不重复的数据分组。

[圆盘伪弦的调和计数](179_harmonic_zones_of_pseudochords.md)把这个结论推广到端点在同一边界的一批曲线，并给出凸曲线内侧的多尺度应用。[重复整弦的共同凸边界](180_full_chords_and_visible_endpoints_in_nested_cells.md)与[端点失效时间](181_marked_zone_averages_by_endpoint_lifetimes.md)则把计数接回真正的分割，得到[单对数上界](182_single_logarithm_cuttings_in_all_dimensions.md)。对 C1 可以进一步问，是否也能给每个证书指定一个删去自身后仍定义良好的失效门槛，使所有重复收费的门槛区间长度之和有界。这一问尚未得到从切割到球的传递。

**哪一层需要额外代价。** [线段支配集](183_dominating_segments_and_single_face_complexity.md)由少数障碍控制已经接上骨架的大量线段。[按相交次数的积分](184_harmonic_single_faces_and_all_visible_edges.md)把未接上的每段费用写成单个参数的函数。由此[三维二进尺度的超额之和](185_sharp_average_cuttings_and_intermediate_degrees.md)有界于迭代对数的常数倍。对多门槛研究，应区分“任一窗口中至少有一层便宜”和“预先规定的那一层便宜”。要传到后一种结论，还需要证明高费用必须跨足够多的相邻尺度保留，或找到对单个尺度起作用的几何分割。[跨格合并](188_unbroken_traces_across_convex_cells.md)和[联合隔断的对偶](189_prices_for_intercepting_traces.md)给出后一问题的一个具体版本。先把每条单段的费用限制住，再允许多个见证共同覆盖同一条约束。要比较 C1 的局部覆盖，可先查覆盖条件是否能由一个有序参数上的前缀和后缀描述。

**C7 与切割的秩。** [多切片的联合秩](196_joint_switch_rank_for_affine_slices.md)把系数生成的实际位置与可以独立指定的位置分开。[紧集的按序分配](197_rigid_strips_and_two_slice_recovery.md)把共享标签的过渡单列，迫使大规模交叉中出现可由两条切片的等式恢复的条带。此处只用了不同的一次限制，未把整轴三次包络的有限极值代入线段区域复杂度。同一相交表下，[单个换面位置](231_one_visible_switch_controls_the_full_quadratic_gap.md)的变化足以使切割费用相差 $\Theta(r)$ 倍。[将相交名单分配给输出单元](232_sharp_cost_estimation_from_intersections_and_switches.md)证明这是给定真实相交对数时最大的量级。沿同一条路径还能[实现全部中间量级](233_boundary_contacts_and_all_intermediate_cutting_costs.md)。

**第 9 问与第 7 问。** [把每个输出顶点留在一个盒内](234_finite_boxes_for_real_simplex_cuttings.md)，就能用单调收敛的有限规划逼近实数切割。去掉内点互斥后，分数最优值等于有界密度的上确界。第 9 问的直接迹计数版把三维总权 $L$ 的分数覆盖压到 $O((L/\zeta)^{3/2})$ 个等权单形，总权至多 $L/(1-\zeta)$。固定误差下通常的相对近似界更好，二者都没有解决空间分割的互斥问题。由[合作者的过渡公式](235_relative_crossover_for_multiple_simplex_covers.md)还能减小中间精度的费用，并把每个点至少覆盖 $q$ 次的开销与 $qL$ 相比。

**允许不同阶段选用不同的分界。** [三维格的投影](190_extrema_and_the_projected_size_of_sliced_cells.md)只为少数拐角付费。用[交叉网格](192_rectangular_patches_in_two_overlaid_subdivisions.md)把两族分隔提取到同一个区域后，[四角的高度](193_filling_rectangular_patches_and_exact_cuttings.md)使费用从两族段数的积降到和。对 C1，可检查证书能否在整个区间共享同一仿射界，在区间两端取等，且替换后仍符合相邻约束。这里需要凸凹方向和全区间可行性。邻接表中出现一个完全二部子图还不够。

**只保住一次局部选择。** [缩墙后小样本可列出的候选](201_survival_of_a_shortened_roof_under_thinning.md)同时考虑一组互不相交的削去部分。在旧最低点被删掉时，只需处理唯一删去它的部分。这使[三维指定尺度的估计](202_sublinear_power_of_inverse_ackermann_at_every_scale.md)无需重新找回整套旧分割。可对 B1 检查不同分支排除的解集是否也有这种不交或小重叠性质。要使用线段上的最低点论证还需要可行域和各分支的凸性，尚不能直接移到离散最优解。 [保留实际结果](209_constant_support_for_actual_layer_tetrahedra.md)还给出一种更弱的充分条件。新旧凸格互不包含时，只要同一份有限证据仍可行，且每个选定侧面仍有边界上的相对内点，取锥面链就不变。

**由切割到逆命题。** [只覆盖部分真交点的切割](177_partial_cuttings_from_chamber_derivatives.md)沿着不同维数的截面传递计数。由此得到[相交超图的逆定理](178_sharp_zarankiewicz_for_simplex_intersections.md)，在同一族 $n$ 张单形中，$m$ 条真实相交边强制出现每部至少 $c_d m/n^{d-1}$ 张的完全 $d$ 部结构。与第 9 问的删行、C1 的门槛分块可作同一项检查，即提取局部结构后还保留多少原有见证。[停止域递推](186_covering_almost_all_true_vertices_by_stopping_chambers.md)在密度足够大时保留几乎全部交点，[平衡块](187_balanced_products_covering_almost_all_intersections.md)对几乎每条边给出可延伸次数的一致下界。这里的共同办法是保留旧约束的个数，把跨轮重复计算纳入势函数，仍未控制不含交点的区域。因此这种逆定理本身不能替代空间分割，也没有把结论转用于预先分色的超图。

第 7 问的平面分割规则限制和 B5 的分裂秩都涉及轮数。两者的一轮允许的操作、输出对象和验收条件不同，尚无双向模拟。

<a id="navigation"></a>

## 3　从估计排名回到导航

| 编号 | 当前能固定的量 | 能区分两种解释的下一步 |
|---|---|---|
| [A1](132_research_frontiers.md#a1) | 先固定图、目标和策略，再量化每一步的排名误差。逐查询、均方和实际路径要分开 | 用下述路径判据标出可能首次分歧的节点。按内在维数、簇间隔和位宽做合成对照，用[六扇区例子](165_rank_gaps_on_navigable_graphs.md#graph)校准，再用保留的实际数据验证 |
| [A2](132_research_frontiers.md#a2) | [原表](137_planar_undirected_half_charges.md)有整数与分数价格，[一般位置构造](../docs/results.md#r19cp)保留整数关系 | 在同一个无平局构造中追踪内部边、端口与外部列的分数费用。转移整数最优值不足以确定 LP |
| [A3](132_research_frontiers.md#a3) | 固定一张无向边同时服务两端的规则，逐源命中已经可用 | 给定相同的各源局部代价，构造共享收益不同的成对实例。检验跨端点联合交换能否超过逐源模板 |
| [A4](132_research_frontiers.md#a4) | 暂停本地推导。欧氏和双曲模型分开，整数最优 $K$、LP 值及贪心输出分开 | 新证书到来时先核 $K=3$ 的深度条件，再看 $5\le K\le12$。不得用固定 $K$ 的界代替全局最优 |
| [A5](132_research_frontiers.md#a5) | 维数、坐标位长和输入长度共同决定运行时间。[三种预算](../docs/results.md#r19pd)都已有维数参数困难性 | 依次要求只保最优值、保一份最优延拓、保全部比较。若最低维数分离，记录哪些边的共同服务被破坏 |

### 一个可以直接复用的路径判据

对互异数据库 $P$、目标 $t\in P$，定义候选 $u\in P$ 的严格排名比例
$$
 q_t(u)=|P|^{-1}\#\{x\in P:\|x-t\|<\|u-t\|\}.
$$
它按距离严格保序，等距点同秩。假设一次搜索在每个访问节点上按该排名最小者移动，备选包括原节点，并使用固定的停机和同秩规则。若所有会用到的估计都有 $|\widehat q_t(u)-q_t(u)|\le\eta$，则任何一次按估计取最小者的真实排名至多比本轮最优差 $2\eta$。在精确搜索轨迹上，若每步唯一最优与第二名的排名差都严格大于 $2\eta$，则整条估计搜索与精确搜索一致，包括停止决策。证明只需在可能的首次分歧前比较同一批候选的两个误差，再用归纳。只有一项时直接保留该项。目标自身的排名恒为零，无须查询。

对同一个无权子样本得到的经验排名还有更精确的版本。它不可能颠倒两个严格不同的排名，只能把它们并成平局。对 $d_1=\|u-t\|<d_2=\|v-t\|$，区分二者恰好要求样本命中
$$
 \{x\in P:d_1\le\|x-t\|<d_2\}. \tag{2}
$$
上下两档严格排名之差就是该行在对应样本内的质量。故要求保留一批比较的**所有严格顺序**，最小样本恰是这些半开球壳在 $P$ 上的横截数。若候选和目标距离无平局且全部候选两两都要比较，对一个目标就包含前 $|P|-1$ 个单点行，精确保序代价为 $|P|-1$。只问路径上的必要比较时，行族可小得多。这个结论允许先给定精确轨迹，尚未给出免算轨迹就能选出最小样本的方法。普通距离本来就可直接比较，以上判据针对复用同一份排名摘要的模型。

**一项已有后续推导的检验。** [笔记 165](../notes/165_rank_gaps_on_navigable_graphs.md#theorem)已给出下面问题在允许任意库内目标表时的最坏紧阶。给定有界出度图、全部库内目标与起点，取每一步唯一优胜者和所有其他候选的 (2)。对其中质量至少 $p$ 的行，最小保序样本相对自由球壳、自由球和源点出邻居的代价各是多少？精确比较与无权抽样的联系只使用行差，完全不要求几何归约成立。

<a id="complexity"></a>

## 4　复杂性线的转移条件

| 编号 | 当前能固定的量 | 能区分两种解释的下一步 |
|---|---|---|
| [B1](132_research_frontiers.md#b1) | [精确算法计划](136_exact_algorithm_plan.md#batch)区分逐列代表和保留一个最优延拓。前者可能指数大 | 给出无须先知最优解的生成规则，检查递归所有节点及位复杂度。若只压缩线性像，须证明哪个整数延拓因而保留 |
| [B2](132_research_frontiers.md#b2) | 固定围长的构造可带正间隙，常数依赖围长 | 把覆盖层数、扩张常数和保重修复费用写成同一围长的函数。先检验有没有一个环节已迫使现有证明的常数趋零 |
| [B3](132_research_frontiers.md#b3) | 指定偏置、密度、观测和零分布后，检测与恢复是两种损失 | 在完全一样的观测下比较似然比事件和逐位相关。给正则约束重新计条件概率，不能直接沿用独立边模型 |
| [B4](132_research_frontiers.md#b4) | 用 B2 的最坏输入和 B3 的两种分布明确归约的定义域与目标 | 先用一个全局奇偶统计尝试分离候选分布。若分离失败仍要上界总变差，列出放大次数和规模增长 |
| [B5](132_research_frontiers.md#b5) | [完整分裂](134_linear_split_rank.md)在固定变量和允许分裂下有待复核加强。连续编码考察实权立方体，分裂切割考察整数可行性 | 给两种描述同一整数解集的松弛，检验加预算行、扩展变量和不同残差目标是否改变轮数。对每一项分别标记正向模拟或反例 |

**一条检验 B1、B5 的反例。** 即使线性像是一维，整数延拓仍可能需要区别指数多个部分和。取前半列 $2^j$，$0\le j<m$，每个数各一次，后半列再重复一次，目标为 $2^m-1$。每个前半零一选择都恰有一个后半补集。不同前缀的可行后缀集合不相交。整体除以 $2^m$ 后每列范数不超过一，所有实权仍能用一个实数精确编码。若要求按前缀保留所有后缀的可行性，仍需 $2^m$ 种不同状态。反过来，直接取前半全部就给一个可行解。这个例子只区分保留范围，不能用来证明普通计算模型的时间下界，也没有假定导航归约本身使用这些数。

<a id="margin"></a>

## 5　把同一个间隔定理从 C7 送回 A1

对固定次数、同域的多项式按当时所有标号的极差归一化。[248](248_width_normalized_switches_on_polynomial_envelopes.md) 得到
$$
 \sum_{a=1}^{m-1}\sqrt{\delta_a+\delta_{a+1}}\le C_D
$$
对所有相邻胜者不同的有序读数都成立。它给出两种可分别证伪的预测。

- C7 中若一个全轴三次词有 $m$ 个相继严格胜出段，至少一半的整段相对领先不超过 $O(m^{-2})$。一次函数已说明这个指数不能改进。它还没有判定无权词的可实现性。
- A1 中若固定图上的查询沿次数至多 $D$ 的多项式曲线走，平方距离之差仍只有 $D$ 次。[249](249_margin_certificates_for_adaptive_navigation.md) 将相邻查询按第一处分歧归类，得到 $O_D(1+S/\sqrt\epsilon)$ 个稳定路径段，平面严格导航便能达到。$S$ 只数实际首次分歧所用的不同状态。即使领先比例有绝对下界，单条路径仍可有线性长度。

对第 7 问，最近的上下障碍可以相距极小，另一个遥远标号能任意放大极差。[247](247_relative_clearance_along_input_edges.md) 改用离原边的真实净空，[250](250_relative_envelopes_of_piecewise_rational_functions.md) 利用根的位置把这一口径推广到部分定义的有理函数。只保住固定比例的首间隙可以用线性多段。若想用它构造三维分割，须给新的墙端周围的三维单形另计费用。

<a id="remaining"></a>

## 6　按已有证明能否传递来安排余题

这里的十七个编号是[分项原表](132_research_frontiers.md)的研究方向。部分结果已完成，各行只保留仍需区分的目标。

| 可复用的对象 | 仍要判定的命题 | 先做哪项检验 |
|---|---|---|
| 第 9 问 → 第 7 问 | 如何将同时保留最优值的抽样用于实际分割 | [固定对数预算](237_sparse_log_budget_reduction_for_actual_cuttings.md)保留实际分割，[单格测试](236_equal_point_tests_for_fractional_simplex_cuttings.md)只检验分数版。优先找把一批合格单形同时放回空间的条件 |
| 第 6 问加强版 · C1、C2、C3 | 自由三维球的一份有限样本、位长及多套样本数 | [对数位四面体](238_all_scales_for_tetrahedron_conflicts_with_linear_cuttings.md)和[一条无限序列](239_one_sequence_of_parallel_triangle_obstacles.md)共用数字表，且实际切割只需线性。用球去实现时逐项核对开闭边、位长和全门槛 |
| 第 7 问 · C4、C7 | 受限轴比或系数约束是否阻止极小相对间隔，线段末端如何封闭 | 一起比较整轴、部分定义、共同基线、随段变化的基线 |
| C5、C6、C7 | 三点门槛、空球接触和额外球迹 | 固定同一坐标，先算所有真实迹，再分别限制空性及恰好接触。只在指定迹列表上判覆盖不能反向证明没有额外迹 |
| 第 8 问 · A1 | 样本估计排名、精确候选压缩和首次精度分歧 | 共同排名样本用 165，逐状态分数用 249。换为真实队列时需重新计算状态数，对召回率仍要跟踪重合 |
| A2、A3、A5 → B1 | 同一无平局构造上的整数与 LP 价格，严格凸位的长度系数 | 在同一小部件上分别记录整数增量、分数增量、编码位长和增维代价。近似比改进不自动给精确算法 |
| B2、B3、B4、B5 | 对数围长的[随机间隙](../docs/results.md#ral)能否确定化、种植恢复和证明模型的适用范围 | 统一交付标签表、权重和全局校验统计。转移到分布先过 B4 的距离与规模条件。证明下界始终标出系统和预算 |
| A4 与手册第 2 问 | 三维单源间隙与一般凸集弱网 | A4 仅复核新增证书。第 2 问优先。比较排列耦合的低阶改进和改动主幂的证据 |

**第 7 问早期研究的三项局部检验。** 先以 [局部凸目标紧界](246_sharp_local_costs_for_convex_targets.md) 校准局部计数，再看 [不交凸体间的穿线次数](245_disjoint_solids_and_line_stabbing_counts.md) 能否通过选择界面而减少，最后检查 [缩短后的墙面](247_relative_clearance_along_input_edges.md) 能否被线性费用的三维填充接住。这三项分别检验局部复杂度、重复计数和空间拼接。[少数凸集的反例](243_many_unavoidable_false_triples_for_convex_witnesses.md) 与 245 的强制边界下界给了两种不同的失败模型。

**已有的检验。** [缩短后的墙](251_stable_clearance_panels_under_two_samples.md)已能控制删样和补面费用。[换向切割](253_cheap_sampled_parents_for_a_second_cutting.md)与[原边到访概率](256_a_polynomial_incidence_test_for_two_stage_cuttings.md)给出一种可计算的费用判据。[正预算的鞍面构造](258_positive_budgets_and_the_limit_of_sampled_parent_tests.md)和[曲面截停的逆向估计](259_an_inverse_bound_for_algebraic_guards_on_a_saddle.md)表明，限制预处理后再立完整可见墙会错过同一输入的廉价切割。仍须控制提前止墙处的三维填充。

## 7　进入专著的条件

将来要把一个连接写入正文，应同时给出可复用的命题、前提为何不可删、另一章的非平凡应用和可复算的最小例子。优先候选是第 8 问的共同球面判据、删列下的六种等价、第 6 问加强版的分块信息下界，以及第 7 问中辅助墙面和真正分割的分离。放入书中时就地接到原定义和定理，仍在探索的推断留在问题表中。
