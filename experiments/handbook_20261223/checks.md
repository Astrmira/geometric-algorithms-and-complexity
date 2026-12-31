# 手册第 2、7 问的逐项复算

[运行方式](README.md) · [重放程序](replay.py) · [原件清单](manifest.tsv) · [完整记录](全量复算.txt) · [说明源表](checks.tsv)

共 352 组，按 `replay.py` 的顺序编号。脚本链接打开源文件，记录链接定位到该次运行的输出。只想重放一项时，在本目录执行 `python -X utf8 -B` 并接脚本文件名。

## 第 1 至 35 组

| 顺序 | 复算脚本 | 核对范围 | 输出 |
|---|---|---|---|
| 1 | [verify.py](verify.py) | Q4477–4480 的整数表和取整，Q898O 的有理虚交点、非退化和双链。见[复算记录](复算记录.txt) | [记录](全量复算.txt#L3-L29) |
| 2 | [multiscale.py](multiscale.py) | 笔记 929 的多层整数码、真实位移与层长核验。无浮点判定 | [记录](全量复算.txt#L31-L34) |
| 3 | [variable_width.py](variable_width.py) | 笔记 931 的人工小实例、各层宽度和整式预算核验 | [记录](全量复算.txt#L36-L39) |
| 4 | [prefix_span.py](prefix_span.py) | 笔记 934 的整数指派、真实借位、两码共同删重和前缀分离 | [记录](全量复算.txt#L41-L42) |
| 5 | [section_flags.py](section_flags.py) | 用整数齐次坐标计算切面旗数，含经过旧顶点的切割 | [记录](全量复算.txt#L44-L47) |
| 6 | [roof_routes.py](roof_routes.py) | 笔记 932。穷举记录最低点，核对仿射平面和真实四角弦的逐次传递 | [记录](全量复算.txt#L49-L51) |
| 7 | [reflection.py](reflection.py) | 笔记 933。核验换到另一侧的实际弦、组费求和及路径覆盖假设 | [记录](全量复算.txt#L53-L56) |
| 8 | [red_priorities.py](red_priorities.py) | 次序概率、父分界、续并子树和名单重数 | [记录](全量复算.txt#L58-L60) |
| 9 | [gap_decode.py](gap_decode.py) | 笔记 938、939。按原始有理交点逐格追踪，不把旧表交给解码器 | [记录](全量复算.txt#L62-L69) |
| 10 | [through_segments.py](through_segments.py) | 笔记 940–943。非共面四角、交段换端、横切带和优先次序的精确检查 | [记录](全量复算.txt#L71-L82) |
| 11 | [section_gluing.py](section_gluing.py) | 四边形条件、侧面入射和交点分类，含两张截面独立延长时的不相容例子 | [记录](全量复算.txt#L84-L91) |
| 12 | [facet_states.py](facet_states.py) | 三态局部价格、远端访客传递、非简单顶点和重合标签的局部旗数 | [记录](全量复算.txt#L93-L96) |
| 13 | [anchored_growth.py](anchored_growth.py) | 固定步数递推、单锚与分批读取、逐行分式变换、弓高面积、伴随矩阵的零根 | [记录](全量复算.txt#L98-L104) |
| 14 | [light_child.py](light_child.py) | 嵌套二进网格、按组取轻子、不同秩的共同距离、两次关联界的指数 | [记录](全量复算.txt#L106-L108) |
| 15 | [section_defects.py](section_defects.py) | 二至四维的角失配、标记穿过截面及截面相合而原面不同的例子 | [记录](全量复算.txt#L110-L112) |
| 16 | [facet_merge.py](facet_merge.py) | 独立枚举抽样与逐次插入两种算法核对合并差价，含合并会变贵的情形 | [记录](全量复算.txt#L114-L115) |
| 17 | [joint_recovery.py](joint_recovery.py) | 逐层删除、抽两个不同来源的端点、整数直线表上的递归求交、条件抽样分布及指数余量 | [记录](全量复算.txt#L117-L130) |
| 18 | [projective_basis.py](projective_basis.py) | 不平衡点线数下的指数、射影标架、首次生成的关联和消元前后的有理方阵秩 | [记录](全量复算.txt#L132-L137) |
| 19 | [flag_limits.py](flag_limits.py) | 抛物缩放、三阶差分、四边形的有理秩与轮换取样的条件概率上界 | [记录](全量复算.txt#L139-L145) |
| 20 | [projection_entropy.py](projection_entropy.py) | 三投影熵缺额、四层条件读数、不同方向数下的共线微分核和只固定四点时的方基 | [记录](全量复算.txt#L147-L157) |
| 21 | [synchronized_roofs.py](synchronized_roofs.py) | 同步边界、平衡三角剖分、异号次数与两端插值 | [记录](全量复算.txt#L159-L160) |
| 22 | [moving_prisms.py](moving_prisms.py) | 分离开冲突与闭接触，穷举各有效样本、固定角集合、极点保留及两阶段抽薄 | [记录](全量复算.txt#L162-L163) |
| 23 | [facet_prices.py](facet_prices.py) | 四面体内重心与边界分解，含竖直面、固定上盖、变高角对及等号例外 | [记录](全量复算.txt#L165-L166) |
| 24 | [prediction_prices.py](prediction_prices.py) | 端点预算、非均匀容量匹配、留出一位和多数表的精确比较 | [记录](全量复算.txt#L168-L172) |
| 25 | [routed_edges.py](routed_edges.py) | 三角形横穿、树边漏检、边界及两种填充的奇偶校验 | [记录](全量复算.txt#L174-L177) |
| 26 | [sphere_seed.py](sphere_seed.py) | 五元球面构造的 70 个四次系数、指定导数逆、五个归一化方程、末向量独立性和第 1007 篇的暴露恒等式 | [记录](全量复算.txt#L179-L182) |
| 27 | [trace_prices.py](trace_prices.py) | 短闭步的二层图检验、不等概率独立限制下的差分矩和秩矩、大小两表的条件律 | [记录](全量复算.txt#L184-L187) |
| 28 | [patch_marks.py](patch_marks.py) | 三角形开交的连通性、经中间网的名单传递、嵌套标记和独立删星的矩 | [记录](全量复算.txt#L189-L192) |
| 29 | [terminal_prices.py](terminal_prices.py) | 严格墙截段、浅层词序、事后选宽、原边截层和真面终点含删去单格时的宽度指派 | [记录](全量复算.txt#L194-L198) |
| 30 | [adaptive_packages.py](adaptive_packages.py) | 圆周分组、不等概率双样本和事后选空多边形的逐样本最大值 | [记录](全量复算.txt#L200-L204) |
| 31 | [prefix_records.py](prefix_records.py) | 翻位算子、反向输出删边、前缀重编码、分层递推与带符号数字的位置分离 | [记录](全量复算.txt#L206-L212) |
| 32 | [original_walls.py](original_walls.py) | 截停、重复标签的删尾、首次失败、四个读数、特殊片和四角上壳、三种抽薄 | [记录](全量复算.txt#L214-L220) |
| 33 | [whole_batches.py](whole_batches.py) | 四角符号、接缝、两头都未知的闭层原边事件、补回试验与整批登记宽度的次序尾 | [记录](全量复算.txt#L222-L224) |
| 34 | [active_ribbons.py](active_ribbons.py) | 独立观察、非平行岸的行端覆盖、区间合并、409,114 个插入排列及真面读段重数 | [记录](全量复算.txt#L226-L231) |
| 35 | [wide_layers.py](wide_layers.py) | 折面有理截面、单双弦分类、交对的贯穿判据及随机起步的宽度分布 | [记录](全量复算.txt#L233-L238) |

## 第 36 至 70 组

| 顺序 | 复算脚本 | 核对范围 | 输出 |
|---|---|---|---|
| 36 | [common_partitions.py](common_partitions.py) | 有放回抽样的前缀质量、开格访问费、双向角窗包含、同条失配和二次幂截线 | [记录](全量复算.txt#L240-L245) |
| 37 | [trajectory_windows.py](trajectory_windows.py) | 伸长网格上的真实凸包、公共角序、双侧分位和同一中段凭据的复用 | [记录](全量复算.txt#L247-L251) |
| 38 | [distance_bins.py](distance_bins.py) | 二进质量比、随机平移的边界层、分离格、剪切竖段和多路后缀 | [记录](全量复算.txt#L253-L258) |
| 39 | [endpoint_tags.py](endpoint_tags.py) | 陡弧及平弧的两侧角窗、断点与开区间的共用门槛、按粗带边界分段 | [记录](全量复算.txt#L260-L264) |
| 40 | [ordered_exits.py](ordered_exits.py) | 逐段核对真上沿上的出口、选行费用与实际直线穿过子层的重数 | [记录](全量复算.txt#L266-L268) |
| 41 | [crossed_graphs.py](crossed_graphs.py) | 用有理数重放两套交错分段、红拆方向及截停概率 | [记录](全量复算.txt#L270-L273) |
| 42 | [strip_paths.py](strip_paths.py) | 侧面梯形、凸室内最少转折数、重复跳过的次数及两翼的完整路径合并 | [记录](全量复算.txt#L275-L279) |
| 43 | [resampled_facets.py](resampled_facets.py) | 两份外框的触边条件、强制入样、断树权重及每层端点计数 | [记录](全量复算.txt#L281-L286) |
| 44 | [weighted_cutting.py](weighted_cutting.py) | 三维删角中的邻接与体积、直线穿过的开段、双量收缩中扰动与常数的顺序 | [记录](全量复算.txt#L288-L291) |
| 45 | [four_dimensional_cutting.py](four_dimensional_cutting.py) | 共同邻点、平面截棱、极体外扩、四维两岸凸包的逐点与整线判别、三项加权收缩 | [记录](全量复算.txt#L293-L298) |
| 46 | [parallel_sections.py](parallel_sections.py) | 祖先分界的透视参数区间、三至八维截面删棱前后的支撑值、三维差集的有理点复算 | [记录](全量复算.txt#L300-L304) |
| 47 | [grouped_normals.py](grouped_normals.py) | 整面与对侧子面的顶点收费、三至七维投影交块的严格见证、直线区间两种计数及平移后相交的秩 | [记录](全量复算.txt#L306-L310) |
| 48 | [inner_peeling.py](inner_peeling.py) | 四至七维有理裁剪、变化前后的顶点恒等式、全部放松次序、直线区间及五维平面权重 | [记录](全量复算.txt#L312-L318) |
| 49 | [positive_models.py](positive_models.py) | 正侧裁剪与真实归属、六七维的幂次、矩曲线局部簇的精确交点 | [记录](全量复算.txt#L320-L324) |
| 50 | [local_moments.py](local_moments.py) | 二至六维有理排列的面偶重复、导数恒等式、局部启用后两套紧墙同时提前及漏记的两个边界面 | [记录](全量复算.txt#L326-L334) |
| 51 | [two_scale_clock.py](two_scale_clock.py) | 低位压缩、上下双码拼接、末层重叠、真平移与三次范数的整数核对 | [记录](全量复算.txt#L336-L342) |
| 52 | [single_deletion.py](single_deletion.py) | 最后差异层碰撞、整条记录同时删除、负位借位、两端跨度和奇进制顶位译码 | [记录](全量复算.txt#L344-L347) |
| 53 | [alternating_cuttings.py](alternating_cuttings.py) | 标记面偶、微分式、分窗补抽与整格重组、两种细分的矩阵乘积 | [记录](全量复算.txt#L349-L359) |
| 54 | [free_digits.py](free_digits.py) | 逐线选出的最早自由位、提升直线的完整点迹、尾数隔离、窗口、二次法向和整数递推 | [记录](全量复算.txt#L361-L370) |
| 55 | [radial_sections.py](radial_sections.py) | 径向余量、正分母稠密子表、三至十维直接消元与投影商对照、含重数的低维平面计数 | [记录](全量复算.txt#L372-L376) |
| 56 | [oblique_chords.py](oblique_chords.py) | 32,400 次定向配对的支撑面与凸组合、分位数半径、斜截面及两端权重，尺度比最高达 $10^{530}$ | [记录](全量复算.txt#L378-L382) |
| 57 | [ordered_simplexes.py](ordered_simplexes.py) | 2,520 次锚点交比、264 条截线、476 次余坐标抵消与 14 次完整凸组合，覆盖至十维的有理复算 | [记录](全量复算.txt#L384-L387) |
| 58 | [rounded_hyperplanes.py](rounded_hyperplanes.py) | 248,765 份有理凸组合的矩向量、半正定条件与交叉损失，4,096 张二元矩阵、461,252 个可加性测试及五档精确损失秩 | [记录](全量复算.txt#L389-L398) |
| 59 | [projected_moments.py](projected_moments.py) | 9,816 份临界核秩、3,040 份右逆、251 份残差归一化和 55,310 份有理表示，含奇异方差和斜坐标 | [记录](全量复算.txt#L400-L405) |
| 60 | [rational_lifts.py](rational_lifts.py) | 34,875 组首项碰撞、7,506 份分层缩放、1,674 份齐次式秩、160,380 份两种分母符号的有理凸组合 | [记录](全量复算.txt#L407-L412) |
| 61 | [local_flags.py](local_flags.py) | 78,732 项双抽样、252 项冲突尾界、2,064 组局部相交路径、121 组形变行列式、18,000 项点列与线束有理交比 | [记录](全量复算.txt#L414-L418) |
| 62 | [projective_cycles.py](projective_cycles.py) | 30 组多项式与运动维数、9 组双齐次秩、1,386 组射影换图与回路乘积、39,690 次齐次插值 | [记录](全量复算.txt#L420-L423) |
| 63 | [projective_heights.py](projective_heights.py) | 2,889 组两层等价关系及四点差、3,282 对抽行边、120 组核基公共分母与 149 组归一化小行列式 | [记录](全量复算.txt#L425-L428) |
| 64 | [block_energy.py](block_energy.py) | 4,659 对单点锚矩阵、15,000 个射影插值三元组、5 步带权路径、8,768 个反变换取整值、3,024 个交比及 4,095 组带重数的卷积 | [记录](全量复算.txt#L430-L435) |
| 65 | [pencil_keys.py](pencil_keys.py) | 1,089 个共点线束、54,891 个树节点、150 组档号、1,506 组联合质量、540 个投影、8,580 组样本、46,875 个区间和 33,484 组查找路径 | [记录](全量复算.txt#L437-L440) |
| 66 | [branch_thresholds.py](branch_thresholds.py) | 300 张错位表、310,880 次求值、142 种三选、364,420 组分支门槛、7,596 组条件区间、16,384 组端点球 | [记录](全量复算.txt#L442-L444) |
| 67 | [projected_cones.py](projected_cones.py) | 单行缺失的 189 组输入，10,080 个角点、850,944 次非对角比较和 4,488 次插值，核对分块数至 300 行 | [记录](全量复算.txt#L446-L449) |
| 68 | [parameter_cones.py](parameter_cones.py) | 49,272 组分支不等式、775 个子式中心、12,175 次换行比较、96 个多面锥和 798 条生成射线 | [记录](全量复算.txt#L451-L454) |
| 69 | [double_gaps.py](double_gaps.py) | 1,288 次内插比较、756 对平行切线点、885 种双缺口布局、3,081 个参考角点和 342,756 次非对角比较 | [记录](全量复算.txt#L456-L460) |
| 70 | [separated_gaps.py](separated_gaps.py) | 168 个双缺口表、3,402 次跨列比较、1,344 次移心、1,200 组高阶偏导、648 组复数例外值半和结式和 12,375 组端点计数 | [记录](全量复算.txt#L462-L467) |

## 第 71 至 105 组

| 顺序 | 复算脚本 | 核对范围 | 输出 |
|---|---|---|---|
| 71 | [cut_mesh.py](cut_mesh.py) | 310,401 种切口及端部组合、1,056,849 串增长量、6,970,485 处区间和 2,090,808 次正列峰值的整数比较 | [记录](全量复算.txt#L469-L472) |
| 72 | [matrix_lists.py](matrix_lists.py) | 113,178 个非零项、88,562 个带符号和、70 对叶子、181,416 个区间、75,360 次差分展开比较及 7,515 个贪心见证 | [记录](全量复算.txt#L474-L479) |
| 73 | [vertical_merges.py](vertical_merges.py) | 20,382 条合并路径、9,265 条带折返路径、227,328 次同组点对比较和 69,774 份分条权重 | [记录](全量复算.txt#L481-L484) |
| 74 | [critical_real_flags.py](critical_real_flags.py) | 四次曲线张成秩、53 次三阶系数比较、64 个矩阵运动、2,480 次二元式代换及 4,352 条数域关联 | [记录](全量复算.txt#L486-L491) |
| 75 | [nested_marks.py](nested_marks.py) | 8,192 棵小树、566,272 份选权、98,956 次共用分界比较、120 次大合并、7,856 个位逆序窗口及 7,280 项参数格检查 | [记录](全量复算.txt#L493-L498) |
| 76 | [rectangle_selection.py](rectangle_selection.py) | 10,106 个交叉族、56 层位逆序闭矩形、82,286 项任意锚点阻断关系和 29,465 条质量分级路径 | [记录](全量复算.txt#L500-L504) |
| 77 | [triangle_readings.py](triangle_readings.py) | 21,840 个整数行、180,748 个倍增商、4,550 次顶点移动和 4,935 次正锥展开 | [记录](全量复算.txt#L506-L510) |
| 78 | [lattice_chords.py](lattice_chords.py) | 95,832 个抽样多重集、5,119 条格线段、5,610 次分层比较、6,031 个弦高区间、2,050 次混合进位比较和 540 次射影比值检验 | [记录](全量复算.txt#L512-L518) |
| 79 | [marker_entropy.py](marker_entropy.py) | 6,132 组带权删除、9,566 次反向输出还原、7,010 次精确条件熵分割和 1,654 条三进制记录 | [记录](全量复算.txt#L520-L524) |
| 80 | [coordinate_entropy.py](coordinate_entropy.py) | 3,543 个整组、39,238 对首次分离、160 层矩形深度、4,464 次乘积测度比较、40,230 次象限分段和 18,432 条反例边 | [记录](全量复算.txt#L526-L530) |
| 81 | [heavy_chords.py](heavy_chords.py) | 28,632 次前缀均分、2,604 项内外公共边、73,008 次区间内插、7,320 项面积档和 2,454 个分离区间 | [记录](全量复算.txt#L532-L537) |
| 82 | [class_pairs.py](class_pairs.py) | 13,000 对带权端点、10,000 次斜率差、1,680 次双自由组平移、1,024 个任意高度布局、80,946 条延长割线、90,479 份同梯形副本、150,660 个历史记录、13,060 个端点指派与 19,968 组三角形扰动 | [记录](全量复算.txt#L539-L542) |
| 83 | [pencil_ranges.py](pencil_ranges.py) | 26,600 组密度、7,200 次齐次读取、7,920 个凹链三元组、144 组整数关系、1,440 次上影下界、57 个整层等号、96 个局部提升和 15 个反演实例 | [记录](全量复算.txt#L544-L550) |
| 84 | [tagged_reversal.py](tagged_reversal.py) | 3,160 个目标、6,628 对边、2,800,704 个闭格点和 39,468 次耦合前缀等式 | [记录](全量复算.txt#L552-L554) |
| 85 | [rectangle_increments.py](rectangle_increments.py) | 1,109 层、132,024 次相交子族极值选择、22,074 个等值线点、163,686 次分层裁剪、6,024 次级数与 11,040 条路径 | [记录](全量复算.txt#L556-L560) |
| 86 | [cut_matchings.py](cut_matchings.py) | 35,352 次排序、156,892 条割线的前缀回溯、匹配与逆序数比较 | [记录](全量复算.txt#L562-L564) |
| 87 | [target_couplings.py](target_couplings.py) | 5,218,304 个格点覆盖权、2,477 组极值终点参数、873 个排列和 24,126 次相交子族对偶检验 | [记录](全量复算.txt#L566-L569) |
| 88 | [interval_forest.py](interval_forest.py) | 11,826 次扫描、552,654 项严格晚到查询、3,447 项删点等式、861 次交错序列删点 | [记录](全量复算.txt#L571-L572) |
| 89 | [chain_grid.py](chain_grid.py) | 2,619 个链生成函数表、88,101 次混合差分、177,006 个角点矩形、1,680 个有理参数交错反链高点 | [记录](全量复算.txt#L574-L575) |
| 90 | [dual_probes.py](dual_probes.py) | 873 张等行和表、47,416 次分界检验、66,012 对探针、1,850 个行外见证、10,817 个投影交点 | [记录](全量复算.txt#L577-L579) |
| 91 | [polynomial_bins.py](polynomial_bins.py) | 160 组倍增与高度、672 张乘积表、594 次代数消元、870 次根的两项比较 | [记录](全量复算.txt#L581-L583) |
| 92 | [nested_values.py](nested_values.py) | 812 张取值表、10,294 个空档、48,941 次配对、19,119 个非单色积 | [记录](全量复算.txt#L585-L586) |
| 93 | [seven_groups.py](seven_groups.py) | 1,536 组精确行列式、19,662 次指数步长、1,181 组非急降序列、10,500 个急降三元组 | [记录](全量复算.txt#L588-L589) |
| 94 | [leading_positions.py](leading_positions.py) | 22,055 对二元域向量、1,028 个有理消元余项及 220 次列回退 | [记录](全量复算.txt#L591-L593) |
| 95 | [curve_cuts.py](curve_cuts.py) | 128 组曲线关系、464 组重根与降次、1,068 组大间隔切口 | [记录](全量复算.txt#L595-L598) |
| 96 | [implicit_curve_reading.py](implicit_curve_reading.py) | 761 组直线限制、2,144 个平方节点插值基、1,026 组含零分母分支的独立消元 | [记录](全量复算.txt#L600-L603) |
| 97 | [triangular_steps.py](triangular_steps.py) | 5,461 组次数预算、750 组公共乘子降幂、600 组含降秩情形的子式关系 | [记录](全量复算.txt#L605-L608) |
| 98 | [interval_credits.py](interval_credits.py) | 4,083 个非叶区间、360 组加权计费、96 组交叠区间与 420 棵记录树，验证边界复制、迹费用与未分开选择 | [记录](全量复算.txt#L610-L614) |
| 99 | [tree_path_intervals.py](tree_path_intervals.py) | 36,612 个位置的匹配，36 张重复表内 1,860 个单位组的逐层覆盖与总覆盖 | [记录](全量复算.txt#L616-L618) |
| 100 | [position_entropy.py](position_entropy.py) | 十一行五列频数表的有理熵区间、15,474 条四字母辅助记录及严格指数界 | [记录](全量复算.txt#L620-L631) |
| 101 | [clock_projection.py](clock_projection.py) | 1,620 组同余、651,420 项移位、刻意引入的冲突及 194 组单平方项投影 | [记录](全量复算.txt#L633-L636) |
| 102 | [word_matching_and_rank_steps.py](word_matching_and_rank_steps.py) | 1,063 条匹配记录，72 项秩增量、26,456 项同行细分及 1,140 项二次方向覆盖 | [记录](全量复算.txt#L638-L642) |
| 103 | [translation_moments_and_entropy_certificate.py](translation_moments_and_entropy_certificate.py) | 中英文各 44 项熵证书、12 种重标记的整数行消元和 960 组不等长平移表 | [记录](全量复算.txt#L644-L646) |
| 104 | [projected_halfspaces_and_strip_signs.py](projected_halfspaces_and_strip_signs.py) | 1517–1520。公共邻点数、投影见证、八点三十四带的六组约束、整数表嵌入及取整矩形的四项差分 | [记录](全量复算.txt#L648-L651) |
| 105 | [trace_cells_and_balanced_blocks.py](trace_cells_and_balanced_blocks.py) | 1521–1525。带权单位距离图、等大分组、代表计数及矩、逐层深度变动、球面缩放与母表门槛传递 | [记录](全量复算.txt#L653-L656) |

## 第 106 至 140 组

| 顺序 | 复算脚本 | 核对范围 | 输出 |
|---|---|---|---|
| 106 | [quotient_marks_and_five_groups.py](quotient_marks_and_five_groups.py) | 1526–1528。名次间隙、双支点消元、共同单形与指数比较 | [记录](全量复算.txt#L658-L662) |
| 107 | [local_expansions_and_rational_chords.py](local_expansions_and_rational_chords.py) | 1529–1533。同切分支、四次方构造、隐函数恢复、多行共用矩阵、射影弦高与异号分母。1454 的平移后相对高度下端同步修正为 $1/16$ | [记录](全量复算.txt#L664-L670) |
| 108 | [weighted_interpolation_and_space_curves.py](weighted_interpolation_and_space_curves.py) | 1534–1539，带权投影、质量计费、梯度比、曲线的 Taylor 展开及例外纤维 | [记录](全量复算.txt#L672-L678) |
| 109 | [sharp_surface_degrees_and_multipoint_bounds.py](sharp_surface_degrees_and_multipoint_bounds.py) | 1540–1542，图上限制空间的精确秩、过点曲线、有限次数判据、多点插值与二重覆盖 | [记录](全量复算.txt#L680-L686) |
| 110 | [surface_factors_and_curve_net_costs.py](surface_factors_and_curve_net_costs.py) | 1543–1546　逐阶偏导的重数分层、单曲面删点和带权分块的幂次 | [记录](全量复算.txt#L688-L693) |
| 111 | [opposite_medians_and_independent_releases.py](opposite_medians_and_independent_releases.py) | 1547–1548　相对中位数、延后与价格测试 | [记录](全量复算.txt#L695-L699) |
| 112 | [spectral_counts_and_complex_drawings.py](spectral_counts_and_complex_drawings.py) | 1549–1552　边缘权重、分位数递推、复切向方程和交替乘积 | [记录](全量复算.txt#L701-L706) |
| 113 | [tree_transport_area_and_short_readings.py](tree_transport_area_and_short_readings.py) | 1553–1555　共同根、倒数迭代、最小生成树和有向面积 | [记录](全量复算.txt#L708-L709) |
| 114 | [cubic_partitions_complex_flags_and_nested_cuts.py](cubic_partitions_complex_flags_and_nested_cuts.py) | 1556–1559　三阶系数核、交比、行列式与跨层传播 | [记录](全量复算.txt#L711-L712) |
| 115 | [ordered_tensor_moments_and_flag_commutators.py](ordered_tensor_moments_and_flag_commutators.py) | 1560–1563 的有序双线性型、符号向量的对称幂、交换子线性化及指数核算 | [记录](全量复算.txt#L714-L715) |
| 116 | [mixed_derivatives_and_translated_power_partitions.py](mixed_derivatives_and_translated_power_partitions.py) | 1564–1568 的平移幂秩、水平集、重标插值和相位正交 | [记录](全量复算.txt#L717-L718) |
| 117 | [strip_signs_reciprocal_scales_and_density.py](strip_signs_reciprocal_scales_and_density.py) | 1569–1575 的九列整数证书、独立拼接、双侧中心和子盒平移 | [记录](全量复算.txt#L720-L724) |
| 118 | [flag_recurrence_and_separation_exponents.py](flag_recurrence_and_separation_exponents.py) | 旗群、端点取整、形式双线性代入、非帕普斯构型、完全二分图计数的指数、阶梯和双锚分类 | [记录](全量复算.txt#L726-L731) |
| 119 | [projective_anchors_and_colored_matchings.py](projective_anchors_and_colored_matchings.py) | 双标记的投影商、三色匹配、条件二项分布、方差和幂次 | [记录](全量复算.txt#L733-L737) |
| 120 | [disjoint_intervals_and_local_algebraic_readings.py](disjoint_intervals_and_local_algebraic_readings.py) | 四列共同单位、区间并冲突、急降表和局部多项式 | [记录](全量复算.txt#L739-L743) |
| 121 | [weighted_row_cost_and_balanced_incidences.py](weighted_row_cost_and_balanced_incidences.py) | 三阶表的删点最优值、等量关联、区间与幂次换算 | [记录](全量复算.txt#L745-L748) |
| 122 | [quadratic_lifts_circles_and_generic_projections.py](quadratic_lifts_circles_and_generic_projections.py) | 投影编码、四线共点、圆的行秩及单位距离与点圆关联 | [记录](全量复算.txt#L750-L754) |
| 123 | [residual_moments_and_moving_supports.py](residual_moments_and_moving_supports.py) | 1602–1607 的余维一计数、带权扩张、球面提升和幂次平衡 | [记录](全量复算.txt#L756-L759) |
| 124 | [conjugate_tests_and_projective_agreement.py](conjugate_tests_and_projective_agreement.py) | 共轭支集与秩、行列式次数、维数下降及二次域两类射影对齐的整数核验 | [记录](全量复算.txt#L761-L765) |
| 125 | [weighted_overlaps_lattice_rectangles_and_joint_residues.py](weighted_overlaps_lattice_rectangles_and_joint_residues.py) | 有权公共质量、线性规划对偶、格点表的最大完整矩形、双侧质量限制与联合剩余类 | [记录](全量复算.txt#L767-L773) |
| 126 | [marked_incidence_rectangles_and_pair_directions.py](marked_incidence_rectangles_and_pair_directions.py) | 方向投影、共同截面、同位置分标号、两侧三次矩、逐行覆盖对偶和双档临界幂（1623–1630） | [记录](全量复算.txt#L775-L780) |
| 127 | [cubic_entropy_and_incidence_spectrum.py](cubic_entropy_and_incidence_spectrum.py) | 三次矩及画法计数中的有理协方差变分、复旗标配对与加权行列式恒等式 | [记录](全量复算.txt#L782-L785) |
| 128 | [digit_routing_and_substitution_trees.py](digit_routing_and_substitution_trees.py) | 1637–1642　混合进制排列的跨层标记、例外分类、回看限制的端点和替换树预算 | [记录](全量复算.txt#L787-L791) |
| 129 | [ancestor_intervals.py](ancestor_intervals.py) | 1643　树上两星覆盖与路径计数，检查 71,988 个位置、19,261 条边，另核对 1,795 组两侧参数与 225 组森林取等构造 | [记录](全量复算.txt#L793-L802) |
| 130 | [opposite_grids.py](opposite_grids.py) | 1644–1648　双探针、链与反链的乘积估计、逐行截断与二进制分隔位，有限整数复核不代替一般证明 | [记录](全量复算.txt#L804-L808) |
| 131 | [adaptive_cells.py](adaptive_cells.py) | 1649–1651　枚举 1,353,400 个层区间，在 876 张整数表上核对条件质量、58,473 次双探针比较与 389 条越档边的移动 | [记录](全量复算.txt#L810-L820) |
| 132 | [simultaneous_secant_cuts.py](simultaneous_secant_cuts.py) | 1652–1659　317,440 项有序星比较，45,093 条共同旗经两种修剪均余 15,981 条，另核验 300 次七点标架变换及 128 个尺度 | [记录](全量复算.txt#L822-L825) |
| 133 | [angular_rows_and_scale_transfer.py](angular_rows_and_scale_transfer.py) | 1660–1667　128,000 次小权重比较，127,218 组三行秩比较，120 组有理解，7,680 个抽样子集，106,598 次竖直平移及 49,017 次内插比较 | [记录](全量复算.txt#L827-L840) |
| 134 | [one_sided_angular_windows.py](one_sided_angular_windows.py) | 1668–1670　19,683 组五区间，11,376 次跨段误差比较，3,840 个上链样本和 600 个退化梯形 | [记录](全量复算.txt#L842-L858) |
| 135 | [floored_rank_cuts.py](floored_rank_cuts.py) | 1671–1674　10,236 个出界格、6,080 次双坐标质量比较、10,064 组分离记录，另核对各档费用和两侧平衡 | [记录](全量复算.txt#L860-L868) |
| 136 | [local_triangle_and_cluster_counts.py](local_triangle_and_cluster_counts.py) | 1675–1678　闭三角形与标记平局、分色前后共同邻居数、重格计费、近点包围及对数指数 | [记录](全量复算.txt#L870-L877) |
| 137 | [explicit_projective_motion.py](explicit_projective_motion.py) | 1679–1681　非零残差下的矩阵运动、混合迹、极化及明示指数的逐项余量 | [记录](全量复算.txt#L879-L882) |
| 138 | [offset_translation_entropy.py](offset_translation_entropy.py) | 1682–1683　负号特殊列的两个输出、十六行七列的整数频数及有理熵界 | [记录](全量复算.txt#L884-L895) |
| 139 | [angular_motion_gap.py](angular_motion_gap.py) | 1684–1685　双球面混合矩、尾递推、四次余项及各尺度指数的有理核验 | [记录](全量复算.txt#L897-L901) |
| 140 | [secant_seed_cost.py](secant_seed_cost.py) | 1686–1688　小二分图的割边与生成、递推指数、五个有理网格的种子微分秩 | [记录](全量复算.txt#L903-L910) |

## 第 141 至 175 组

| 顺序 | 复算脚本 | 核对范围 | 输出 |
|---|---|---|---|
| 141 | [prescribed_leaves_and_scale_costs.py](prescribed_leaves_and_scale_costs.py) | 1689–1691　叶位置的互异收费及二阶矩、割线切分的归纳指数与短区间分界 | [记录](全量复算.txt#L912-L917) |
| 142 | [compressed_witnesses_and_rank_blocks.py](compressed_witnesses_and_rank_blocks.py) | 1692–1694　链顶三步路、代表残差、原旗重数、秩块指数和消元费用 | [记录](全量复算.txt#L919-L923) |
| 143 | [local_motion_rank_and_unequal_degrees.py](local_motion_rank_and_unequal_degrees.py) | 1695–1696　整除子图、局部微分的两端权重、变门槛增长和不等次数消元 | [记录](全量复算.txt#L925-L929) |
| 144 | [multiple_translation_decompositions.py](multiple_translation_decompositions.py) | 1697–1698　同时抽取三列时的条件熵与多拆法下界有理证书 | [记录](全量复算.txt#L931-L945) |
| 145 | [gaussian_translation_entropy.py](gaussian_translation_entropy.py) | 1699–1700　高斯熵极限的有理数界与模素数读数的秩计数 | [记录](全量复算.txt#L947-L959) |
| 146 | [closure_labels_and_slow_growth.py](closure_labels_and_slow_growth.py) | 1701–1703　不交子图替换、稳定编号的入边、增长门槛与两类次数预算 | [记录](全量复算.txt#L961-L965) |
| 147 | [ordered_cores_and_label_growth.py](ordered_cores_and_label_growth.py) | 1704–1705　最小子图的顺序、删边后的图距离邻域与提前执行独立传播 | [记录](全量复算.txt#L967-L971) |
| 148 | [small_dense_sets_and_local_rank.py](small_dense_sets_and_local_rank.py) | 1706–1707　小稠密集停层、分割收费、余点补齐、邻域增长及种子费用指数 | [记录](全量复算.txt#L973-L976) |
| 149 | [overlapping_activation.py](overlapping_activation.py) | 1708–1709　重叠子图与有效编号、按部分输出移除、预算与格点下界 | [记录](全量复算.txt#L978-L981) |
| 150 | [opposite_translation_and_outer_chords.py](opposite_translation_and_outer_chords.py) | 1710–1711　反向平移熵界的有理系数、条件卷积、同弦两面积及多见证选点 | [记录](全量复算.txt#L983-L986) |
| 151 | [cluster_extreme_pairs.py](cluster_extreme_pairs.py) | 1712–1713　分量端点对、带误差割线、单行分配和跨段的指数余量 | [记录](全量复算.txt#L988-L991) |
| 152 | [common_unit_and_projective_bins.py](common_unit_and_projective_bins.py) | 1714–1715　同一对数单位下的高度门槛、分母取整、历史分批和区间抽稀 | [记录](全量复算.txt#L993-L997) |
| 153 | [alternating_entropy_chain.py](alternating_entropy_chain.py) | 1716　交替抽样的有理反读等式、熵增量及维数门槛 | [记录](全量复算.txt#L999-L1002) |
| 154 | [projective_mass_iteration.py](projective_mass_iteration.py) | 1717–1718　交替小球的有理余量、扇区、独立抽样与保序仿射图 | [记录](全量复算.txt#L1004-L1008) |
| 155 | [strip_and_direction_transfer.py](strip_and_direction_transfer.py) | 1719–1720　直带扩张、方向分量、固定点可任选三角形与前驱块间距 | [记录](全量复算.txt#L1010-L1013) |
| 156 | [all_steps_sum_difference.py](all_steps_sum_difference.py) | 1721　逐步反读熵界、差值重数与射影维数指数 | [记录](全量复算.txt#L1015-L1017) |
| 157 | [denominator_group_incidence.py](denominator_group_incidence.py) | 1722　组内关联上界、删项后的组数与六步重数估计 | [记录](全量复算.txt#L1019-L1022) |
| 158 | [two_terminal_steps.py](two_terminal_steps.py) | 1723　末两步的共享熵、反向分布及射影维数幂 | [记录](全量复算.txt#L1024-L1026) |
| 159 | [projective_quantile_recursion.py](projective_quantile_recursion.py) | 1724　分位数递推、球壳半径指数及两侧局部冲突 | [记录](全量复算.txt#L1028-L1030) |
| 160 | [projective_sector_and_flag_selection.py](projective_sector_and_flag_selection.py) | 1725–1726　扇区质量指数、两段共点间距与冲突对计数 | [记录](全量复算.txt#L1032-L1035) |
| 161 | [thickened_flags_and_coarse_incidence.py](thickened_flags_and_coarse_incidence.py) | 1727–1728　近点对、加厚重数及多尺度全部近关联的整数复核 | [记录](全量复算.txt#L1037-L1041) |
| 162 | [denominator_localization_and_mixed_input.py](denominator_localization_and_mixed_input.py) | 1729–1730　分母组在凹行里的两段覆盖、格内计数、混合门槛与重格筛选 | [记录](全量复算.txt#L1043-L1048) |
| 163 | [denominator_walk_energy.py](denominator_walk_energy.py) | 1731–1732　交替和支撑、加法能量、互异移位路径与射影维数指数 | [记录](全量复算.txt#L1050-L1053) |
| 164 | [opposite_walks_and_intersecting_strips.py](opposite_walks_and_intersecting_strips.py) | 1733–1735　反向链的精确熵式、同差配对、相交带计数和射影维数门槛 | [记录](全量复算.txt#L1055-L1059) |
| 165 | [preceding_position_and_displacement.py](preceding_position_and_displacement.py) | 1736　前置一步、奇数步反向、共同移位与 $34/167$ | [记录](全量复算.txt#L1061-L1064) |
| 166 | [concave_turns_and_area_progressions.py](concave_turns_and_area_progressions.py) | 1737–1738　凹行换向与两段共同面积档、同差格心对和等差数列重数 | [记录](全量复算.txt#L1066-L1069) |
| 167 | [window_cost_and_large_height_exponents.py](window_cost_and_large_height_exponents.py) | 1739　历史块与高度窗口的相交数、三个折点和五项等差数列下界 | [记录](全量复算.txt#L1071-L1074) |
| 168 | [reserved_carries_and_ordered_slope_tags.py](reserved_carries_and_ordered_slope_tags.py) | 1740–1741　连续段进位、第二和式恒定时的行列式、同层和跨层参照 | [记录](全量复算.txt#L1076-L1079) |
| 169 | [four_positions_and_reversed_slopes.py](four_positions_and_reversed_slopes.py) | 1742–1743　四个普通位置、反向斜率、补齐代价和单集合检验 | [记录](全量复算.txt#L1081-L1086) |
| 170 | [two_strip_displacement_smoothing.py](two_strip_displacement_smoothing.py) | 1744–1745　条件重抽、两步位移、五步递推与射影维数指数 | [记录](全量复算.txt#L1088-L1091) |
| 171 | [seven_step_clock_and_moments.py](seven_step_clock_and_moments.py) | 1746–1747　两段时刻的有符号展开、七步行列式、同一集合的平移数和旧分解穷举 | [记录](全量复算.txt#L1093-L1097) |
| 172 | [mixed_displacement_endpoints.py](mixed_displacement_endpoints.py) | 1748–1749　两种联合律的换向、任意首端的终止式及射影整数像的维数门槛 | [记录](全量复算.txt#L1099-L1101) |
| 173 | [two_offsets_in_the_seven_step_moment.py](two_offsets_in_the_seven_step_moment.py) | 1750　七种偏移下 232 项条件熵及条件互信息的分数消元 | [记录](全量复算.txt#L1103-L1105) |
| 174 | [fixed_positions_and_mixed_translation_moments.py](fixed_positions_and_mixed_translation_moments.py) | 1751–1752　四列混合矩与逐步已知位置的两组条件熵证书 | [记录](全量复算.txt#L1107-L1109) |
| 175 | [four_couplings_and_two_center_adjustments.py](four_couplings_and_two_center_adjustments.py) | 1753–1754　四种配对的端点互换、共用距离档及维数指数 | [记录](全量复算.txt#L1111-L1114) |

## 第 176 至 210 组

| 顺序 | 复算脚本 | 核对范围 | 输出 |
|---|---|---|---|
| 176 | [quadratic_pair_and_nineteen_readings.py](quadratic_pair_and_nineteen_readings.py) | 1755–1756　消去首项的两列乘积、十九个读数与七步表的同集比较 | [记录](全量复算.txt#L1116-L1123) |
| 177 | [size_biased_pair_interpolation.py](size_biased_pair_interpolation.py) | 1757–1759　插值重抽样、消失分支及两份输入共享的概率指数 | [记录](全量复算.txt#L1125-L1128) |
| 178 | [floored_edge_weights.py](floored_edge_weights.py) | 1760–1763　矩阵权下限、完整短行的核与跨尺度费用的有理数复算 | [记录](全量复算.txt#L1130-L1133) |
| 179 | [mixed_diagonals_and_two_draws.py](mixed_diagonals_and_two_draws.py) | 1764　两种混合次序的一阶矩、两次平移和两套整数熵恒等式 | [记录](全量复算.txt#L1135-L1138) |
| 180 | [two_subtables_of_the_nineteen_readings.py](two_subtables_of_the_nineteen_readings.py) | 1765　十九读数表和两个子表的三份加权熵证书 | [记录](全量复算.txt#L1140-L1146) |
| 181 | [optimal_gaussian_and_gram_shells.py](optimal_gaussian_and_gram_shells.py) | 1766–1769　高斯全局极值的区间核验、速率和低秩碰撞 | [记录](全量复算.txt#L1148-L1152) |
| 182 | [multilevel_slope_and_gram_cost.py](multilevel_slope_and_gram_cost.py) | 1770–1775　四条窄条件、分层区间计数、调整高度的重数、二次恒等式和三重对数费用 | [记录](全量复算.txt#L1154-L1158) |
| 183 | [mixed_free_time_digits.py](mixed_free_time_digits.py) | 1776–1778　提升后的实线不交、分段进位上界、首层费用和五次方下界 | [记录](全量复算.txt#L1160-L1163) |
| 184 | [rotating_truncated_cube.py](rotating_truncated_cube.py) | 1779–1781　截断盒穷举及平方读数、轮换前缀、二元熵费用的有理区间 | [记录](全量复算.txt#L1165-L1168) |
| 185 | [two_readings_and_a_second_terminal_coupling.py](two_readings_and_a_second_terminal_coupling.py) | 1782–1784　同格两个读数、换末端配对与维数指数 3242/15921 | [记录](全量复算.txt#L1170-L1172) |
| 186 | [triangular_hashes_and_rotating_gaussian_prefixes.py](triangular_hashes_and_rotating_gaussian_prefixes.py) | 1785–1788　上三角投影联合概率、末层进位与三重对数幂次低于四 | [记录](全量复算.txt#L1174-L1178) |
| 187 | [six_cross_pairs_and_mixed_multiplicities.py](six_cross_pairs_and_mixed_multiplicities.py) | 1789–1790　交叉对缺额分解、条件熵和两个混合矩端点 | [记录](全量复算.txt#L1180-L1181) |
| 188 | [private_slope_digits_and_fixed_gaussian_prefixes.py](private_slope_digits_and_fixed_gaussian_prefixes.py) | 1791–1794　五项斜率标记、小素数降秩和固定首层时的三重对数指数 | [记录](全量复算.txt#L1183-L1187) |
| 189 | [two_cross_pairs_and_three_joint_projections.py](two_cross_pairs_and_three_joint_projections.py) | 1795–1796　两对交叉读数的恒等式、三组联合读数的歧义与二进表 | [记录](全量复算.txt#L1189-L1197) |
| 190 | [matrix_contrasts_and_vector_gaussian_bound.py](matrix_contrasts_and_vector_gaussian_bound.py) | 1797–1798　矩阵差分行列式、两种消元及全维高斯临界参数 | [记录](全量复算.txt#L1199-L1202) |
| 191 | [hermite_gap_and_commuting_gaussian_channels.py](hermite_gap_and_commuting_gaussian_channels.py) | 1799–1800　有理区间核验 Hermite 分阶余量、截断投影不等式及分数权重的逐列超模重排 | [记录](全量复算.txt#L1204-L1208) |
| 192 | [gaussian_observation_cuts_and_overlapping_messages.py](gaussian_observation_cuts_and_overlapping_messages.py) | 1801–1803　同码保留十个读数，七个删项集合、重叠编号的两种最小值和次模排序 | [记录](全量复算.txt#L1210-L1213) |
| 193 | [scalar_pivot_and_two_probability_triangles.py](scalar_pivot_and_two_probability_triangles.py) | 1804–1806　七变量对偶的三类删项及分段增益界，含整个概率三角形的插值误差 | [记录](全量复算.txt#L1215-L1219) |
| 194 | [nested_translation_and_endpoint_weights.py](nested_translation_and_endpoint_weights.py) | 1807–1808　四列的共同矩阵、嵌套矩和临界权的指数差 | [记录](全量复算.txt#L1221-L1224) |
| 195 | [five_variable_gaussian_threshold.py](five_variable_gaussian_threshold.py) | 1809–1810　四列标量高斯阈值的定点盒、驻点排除和对数夹逼 | [记录](全量复算.txt#L1226-L1231) |
| 196 | [three_growth_factors_for_the_prefix_table.py](three_growth_factors_for_the_prefix_table.py) | 1811　三种切点尺度、轮换平方列、末层尺寸和改进的一般下界幂次 | [记录](全量复算.txt#L1233-L1238) |
| 197 | [weighted_intersections_for_rotating_markers.py](weighted_intersections_for_rotating_markers.py) | 1812–1813　单层外推码交叠、加权尾部原像及三槽联合编码的两种熵分解 | [记录](全量复算.txt#L1240-L1243) |
| 198 | [vector_gaussian_with_equal_shifted_covariances.py](vector_gaussian_with_equal_shifted_covariances.py) | 1814　共同移后精度下的五块消元、两次有理合同及谱配对 | [记录](全量复算.txt#L1245-L1247) |
| 199 | [negative_precision_shrinkage_and_original_covariances.py](negative_precision_shrinkage_and_original_covariances.py) | 1815　原位协方差相等时的两次比较和负号精度收缩 | [记录](全量复算.txt#L1249-L1251) |
| 200 | [depth_packing_and_ordered_sampling.py](depth_packing_and_ordered_sampling.py) | 1816–1818　逐行深度与最少删除、极点清单、装填下界和抽样截断 | [记录](全量复算.txt#L1253-L1256) |
| 201 | [vertical_ranks_and_paired_motions.py](vertical_ranks_and_paired_motions.py) | 1819–1820　按退出时刻和重数合并求值秩、成对运动与稀疏阶数的斜率系数 | [记录](全量复算.txt#L1258-L1261) |
| 202 | [pencil_depth_and_disjoint_rows.py](pencil_depth_and_disjoint_rows.py) | 1821–1822　共点处的删除、弦高、闭三角形与内部、分块指派 | [记录](全量复算.txt#L1263-L1266) |
| 203 | [projective_tangents_and_curvature_lists.py](projective_tangents_and_curvature_lists.py) | 1823–1824　图像的二阶导数、射影换参、局部消元和双弦夹逼 | [记录](全量复算.txt#L1268-L1272) |
| 204 | [direction_entropy_and_depth_limit.py](direction_entropy_and_depth_limit.py) | 1825–1826　有缺项的熵估计、整数关系与不等距曲线上的耐删除竖移 | [记录](全量复算.txt#L1274-L1277) |
| 205 | [slope_scales_and_local_curvature.py](slope_scales_and_local_curvature.py) | 1827–1828　加权中位数树、近似直行的斜率清单、复根距离与逐点导数 | [记录](全量复算.txt#L1279-L1282) |
| 206 | [local_arcs_and_moving_horizontal_coordinates.py](local_arcs_and_moving_horizontal_coordinates.py) | 1829–1830　相交分支的分离多项式、两坐标卷积首项与横向求值秩 | [记录](全量复算.txt#L1284-L1287) |
| 207 | [flag_polynomial_transfer.py](flag_polynomial_transfer.py) | 1832–1833　双次数基底和方向微分方程的核维数、偏导秩、真实弓高比与积分恒等式 | [记录](全量复算.txt#L1289-L1292) |
| 208 | [critical_cubic_orbits.py](critical_cubic_orbits.py) | 1834–1835　复矩阵反射与三阶迹恒等式、实复均匀模型的法向谱和轨道维数 | [记录](全量复算.txt#L1294-L1296) |
| 209 | [complex_flags_and_radial_constants.py](complex_flags_and_radial_constants.py) | 1836–1839　复三角形和换元行列式、径向积分与等号、交比换基、共轭变量评价矩阵 | [记录](全量复算.txt#L1298-L1301) |
| 210 | [weighted_stops_and_flag_tests.py](weighted_stops_and_flag_tests.py) | 1840–1841　有序展开的权矩阵恒等式、轴向三阶中心矩、点线两端交换子检验的系数 | [记录](全量复算.txt#L1303-L1306) |

## 第 211 至 245 组

| 顺序 | 复算脚本 | 核对范围 | 输出 |
|---|---|---|---|
| 211 | [quadratic_variance_and_mixed_slots.py](quadratic_variance_and_mixed_slots.py) | 1842–1844　高斯参考式、符号模型方差、二三位置混合展开与大特征值辅助方程 | [记录](全量复算.txt#L1308-L1311) |
| 212 | [local_incidence_and_frame_lifts.py](local_incidence_and_frame_lifts.py) | 1845–1848　剩余平面、点线首次位移与同线点对的乘积公式 | [记录](全量复算.txt#L1313-L1316) |
| 213 | [veronese_and_hessian_costs.py](veronese_and_hessian_costs.py) | 1849–1852　逐层秩亏、Hessian 结式的换基与二元根的聚集 | [记录](全量复算.txt#L1318-L1321) |
| 214 | [balanced_cuts_and_exact_fits.py](balanced_cuts_and_exact_fits.py) | 1851–1854　线球数的幂次比较、两次平衡切分和弓高误差 | [记录](全量复算.txt#L1323-L1326) |
| 215 | [flag_information_checks.py](flag_information_checks.py) | 1855–1858　后验增益、两种附加问题的相对熵与逐步传播 | [记录](全量复算.txt#L1328-L1330) |
| 216 | [real_flag_frames_and_entropy.py](real_flag_frames_and_entropy.py) | 1859–1863　实球面变分、平衡矩阵漂移、方向误差与联合熵指数 | [记录](全量复算.txt#L1332-L1334) |
| 217 | [complex_projection_and_frame_checks.py](complex_projection_and_frame_checks.py) | 1864–1867　复投影的碰撞幂次、星上计数、单纯形积分与实复标架伸缩 | [记录](全量复算.txt#L1336-L1339) |
| 218 | [paired_fourth_moments_and_exact_drawings.py](paired_fourth_moments_and_exact_drawings.py) | 1868–1872　四阶亏损的平方和、三次矩权重、增长递推及共轭标架 | [记录](全量复算.txt#L1341-L1344) |
| 219 | [complex_curves_jets_and_nested_cuts.py](complex_curves_jets_and_nested_cuts.py) | 1873–1878　曲线求值、切向消失阶、重因子、共轭格点与多层生成 | [记录](全量复算.txt#L1346-L1352) |
| 220 | [grid_products_orders_and_local_generation.py](grid_products_orders_and_local_generation.py) | 1879–1882　多轴次数、单轴归一、名次排列与生成后的外部变换 | [记录](全量复算.txt#L1354-L1358) |
| 221 | [alternating_degrees_and_arithmetic_matrices.py](alternating_degrees_and_arithmetic_matrices.py) | 1883–1886　交错增长、原始行列式、不交换矩阵与共同分母 | [记录](全量复算.txt#L1360-L1364) |
| 222 | [paired_strips_and_frequency_bands.py](paired_strips_and_frequency_bands.py) | 1887–1889　成对窄带、斜率频率换元与首个最大尺度 | [记录](全量复算.txt#L1366-L1370) |
| 223 | [transverse_line_matrices_and_real_frames.py](transverse_line_matrices_and_real_frames.py) | 1890–1892　线副本矩阵、横向配对、复标架及不平衡指数 | [记录](全量复算.txt#L1372-L1375) |
| 224 | [long_rows_covers_and_local_real_readouts.py](long_rows_covers_and_local_real_readouts.py) | 1893–1895　覆盖间剩余点、重复组交点、截次秩与共同误差 | [记录](全量复算.txt#L1377-L1379) |
| 225 | [short_relations_and_projective_parameters.py](short_relations_and_projective_parameters.py) | 1896–1898　整数核消元、近重根、交比与逆射影分式 | [记录](全量复算.txt#L1381-L1383) |
| 226 | [angular_blocks_and_six_step_walks.py](angular_blocks_and_six_step_walks.py) | 1899–1901　斜率分块、同格压缩、六步闭游走与固定轮数的精度预算 | [记录](全量复算.txt#L1385-L1388) |
| 227 | [paired_three_step_paths_and_algebraic_readouts.py](paired_three_step_paths_and_algebraic_readouts.py) | 1902–1906　双路径、对偶换元、共同末行、符号类与有限输出消元 | [记录](全量复算.txt#L1390-L1393) |
| 228 | [first_differences_and_block_decoding.py](first_differences_and_block_decoding.py) | 1907–1910　首次分开、任意特征重根、分块解码、实数首项与两套错开网格 | [记录](全量复算.txt#L1395-L1399) |
| 229 | [projection_growth_and_stopped_readouts.py](projection_growth_and_stopped_readouts.py) | 1911–1915　前缀投影、删除已截止端点、平方根次数紧例、行相位和频率 | [记录](全量复算.txt#L1401-L1405) |
| 230 | [thin_cells_terminal_projections_and_path_information.py](thin_cells_terminal_projections_and_path_information.py) | 1916–1920　细长格、拆点谱投影、删边后的候选和联合消息的截断信息量 | [记录](全量复算.txt#L1407-L1410) |
| 231 | [projected_velocities_and_slopes_on_stopped_rows.py](projected_velocities_and_slopes_on_stopped_rows.py) | 1921–1925　投影参数求导、跨段斜率、伸缩因子的逐轮乘法和横向分档合并 | [记录](全量复算.txt#L1412-L1416) |
| 232 | [layer_readings_interpolation_masks_and_address_sampling.py](layer_readings_interpolation_masks_and_address_sampling.py) | 1926–1932　整数和与体积、部分指定的树、弦高恢复、保留地址和轮数 | [记录](全量复算.txt#L1418-L1421) |
| 233 | [grouped_closures_and_coordinate_assignments.py](grouped_closures_and_coordinate_assignments.py) | 1933–1938　组对重数、格点合并、参数组门槛及小树的整数雅可比秩 | [记录](全量复算.txt#L1423-L1428) |
| 234 | [contact_derivatives_and_closed_walk_sums.py](contact_derivatives_and_closed_walk_sums.py) | 1939–1943　双向三阶微分、梯度、三点反解、有向面积和整数相位矩 | [记录](全量复算.txt#L1430-L1435) |
| 235 | [charts_projection_and_joint_walk_readings.py](charts_projection_and_joint_walk_readings.py) | 1944–1947　小梯度值、条件化、自由坐标、逐列取向与多段求和 | [记录](全量复算.txt#L1437-L1442) |
| 236 | [boxes_and_short_flag_tests.py](boxes_and_short_flag_tests.py) | 1948–1950　两侧度数、窄格计数、层间扩张与逐行插值 | [记录](全量复算.txt#L1444-L1447) |
| 237 | [reversible_marks_and_changing_polynomial_weights.py](reversible_marks_and_changing_polynomial_weights.py) | 1951–1955　两点反解、混合偏导、三步传递和逐旗多项式 | [记录](全量复算.txt#L1449-L1453) |
| 238 | [inverse_branches_seven_steps_and_polygon_coordinates.py](inverse_branches_seven_steps_and_polygon_coordinates.py) | 1956–1959　逆分支、匹配、两端抽样和闭路有理坐标 | [记录](全量复算.txt#L1455-L1459) |
| 239 | [polygon_jacobian_certificates.py](polygon_jacobian_certificates.py) | 1960　二至十二次多边形雅可比的十一张满秩子式证书 | [记录](全量复算.txt#L1461-L1474) |
| 240 | [fixed_end_paths_and_cycle_selections.py](fixed_end_paths_and_cycle_selections.py) | 1961–1964　九步路重建、长路内部位置及八环与十环的全部坐标选择 | [记录](全量复算.txt#L1476-L1480) |
| 241 | [open_chain_ranks_dual_boundaries_and_variable_weights.py](open_chain_ranks_dual_boundaries_and_variable_weights.py) | 1965–1968　开链导数秩、相遇极限、对偶边界项和按维数计长度 | [记录](全量复算.txt#L1482-L1486) |
| 242 | [fiber_edges_and_augmented_orders.py](fiber_edges_and_augmented_orders.py) | 1969–1973　三维盒、曲线约化、加权和的方程及插入读数后的原坐标正组合 | [记录](全量复算.txt#L1488-L1489) |
| 243 | [endpoint_steps_and_pure_derivatives.py](endpoint_steps_and_pure_derivatives.py) | 1974–1978　两端平移、矩形角点的匹配、两个纯方向及递归指数 | [记录](全量复算.txt#L1491-L1492) |
| 244 | [block_resampling_and_subword_recovery.py](block_resampling_and_subword_recovery.py) | 1979–1983　重抽的条件熵差、三方向消去、扰动项分组与短和的抽样重写 | [记录](全量复算.txt#L1494-L1498) |
| 245 | [logarithmic_differentials_and_ordered_columns.py](logarithmic_differentials_and_ordered_columns.py) | 1984–1987　对数微分、物理偏导、替换行的估计与递增下标链 | [记录](全量复算.txt#L1500-L1504) |

## 第 246 至 280 组

| 顺序 | 复算脚本 | 核对范围 | 输出 |
|---|---|---|---|
| 246 | [moving_codes_and_two_differentials.py](moving_codes_and_two_differentials.py) | 1988–1991　单根续取、各切片的小片并集、同号代表和二次估值的微分误差 | [记录](全量复算.txt#L1506-L1510) |
| 247 | [row_pivots_and_affine_anchors.py](row_pivots_and_affine_anchors.py) | 1992–1994　两类矩阵主元、比例微分、带权行基与仿射中心 | [记录](全量复算.txt#L1512-L1514) |
| 248 | [curvature_products_and_anchor_budgets.py](curvature_products_and_anchor_budgets.py) | 1995–2000　混合二阶变化、曲率乘积、单侧插值和一般弱网的指数条件 | [记录](全量复算.txt#L1516-L1521) |
| 249 | [slope_origins_and_physical_derivatives.py](slope_origins_and_physical_derivatives.py) | 2001–2003　单方向偏导、任意斜率平移、奇数主元与一般上界的适用维数 | [记录](全量复算.txt#L1523-L1526) |
| 250 | [sumsets_and_inserted_rows.py](sumsets_and_inserted_rows.py) | 2004–2006　投影乘积的有理商空间、比值插入、错位计数和一般上界的标记数 | [记录](全量复算.txt#L1528-L1532) |
| 251 | [reassigned_anchor_columns.py](reassigned_anchor_columns.py) | 2007–2008　两次插值使用不同列、锚点重配和一般上界的指数 | [记录](全量复算.txt#L1534-L1537) |
| 252 | [log_cones_and_ordered_derivatives.py](log_cones_and_ordered_derivatives.py) | 2009–2014　有限表同时避零、对数微分锥、双向平移、第一行插值与有序导数字 | [记录](全量复算.txt#L1539-L1545) |
| 253 | [relative_frames_and_long_translations.py](relative_frames_and_long_translations.py) | 2015–2017　相对邻域中的仿射基、长距离平移的混合项与纯幂、两端斜率的坐标变换 | [记录](全量复算.txt#L1547-L1554) |
| 254 | [short_abscissa_gap_and_bohr_torsion.py](short_abscissa_gap_and_bohr_torsion.py) | 2018–2019　修剪、单点传播、整数核与有理插值 | [记录](全量复算.txt#L1556-L1562) |
| 255 | [bent_stiffness_banana_depth_and_schedule_uniqueness.py](bent_stiffness_banana_depth_and_schedule_uniqueness.py) | 2020–2022　近关联残差、凹链积分、投影平方链和三个相位的有理可行表 | [记录](全量复算.txt#L1564-L1570) |
| 256 | [codimension_two_single_log_and_dimension_twenty_six.py](codimension_two_single_log_and_dimension_twenty_six.py) | 2023–2028　四、五维链数、三维递归、消元反例与第 26 维起的整数余量 | [记录](全量复算.txt#L1572-L1578) |
| 257 | [five_dimensional_rapid_chains_and_polar_reduction.py](five_dimensional_rapid_chains_and_polar_reduction.py) | 2029–2035　相邻位置的 Plücker 比较、射影比、Cramer 展开和有序跨度 | [记录](全量复算.txt#L1580-L1586) |
| 258 | [five_parallel_lines_and_paired_microclone_trees.py](five_parallel_lines_and_paired_microclone_trees.py) | 2036–2038　有限域投影颜色、一维差图、五线覆盖与成对仿射插值 | [记录](全量复算.txt#L1588-L1593) |
| 259 | [cramer_seeds_lagrange_isolation_and_tail_manifold.py](cramer_seeds_lagrange_isolation_and_tail_manifold.py) | 2039–2044　交点、四圈、粘合反例、全表传播与局部权重的平方和 | [记录](全量复算.txt#L1595-L1601) |
| 260 | [rank_four_triple_interpolation_and_color_covers.py](rank_four_triple_interpolation_and_color_covers.py) | 2045–2047　两种枢轴的三列插值、稀疏整数多项式与两份覆盖的共同标号 | [记录](全量复算.txt#L1603-L1615) |
| 261 | [local_groups_transversals_and_two_sided_growth.py](local_groups_transversals_and_two_sided_growth.py) | 2048–2051　行内分组的覆盖、整数割线、双向迭代和单参数消元 | [记录](全量复算.txt#L1617-L1622) |
| 262 | [ordered_piece_cuts_and_rational_resets.py](ordered_piece_cuts_and_rational_resets.py) | 2052–2053　连续段的共同细分与删点，矩阵递推和相邻间距比的分段重置 | [记录](全量复算.txt#L1624-L1628) |
| 263 | [dense_shifts_and_conditional_block_sums.py](dense_shifts_and_conditional_block_sums.py) | 2054–2056　整数近似周期、满平移率的分位构造、条件卷积与任意固定系数 | [记录](全量复算.txt#L1630-L1634) |
| 264 | [four_position_moments_and_stability.py](four_position_moments_and_stability.py) | 2057–2059　四列的十五组矩界与近等号关系，单次和多次抽样的信息差 | [记录](全量复算.txt#L1636-L1653) |
| 265 | [reused_alphabets_and_mixed_resampling.py](reused_alphabets_and_mixed_resampling.py) | 2060–2061　共用值集时的稠密计数、混合重抽和长度选择 | [记录](全量复算.txt#L1655-L1658) |
| 266 | [rescaled_stars_and_local_windows.py](rescaled_stars_and_local_windows.py) | 2062–2063　局部横向和斜率格、连续分界、短窗口及交比的系数变换 | [记录](全量复算.txt#L1660-L1663) |
| 267 | [ordered_cross_ratios_hardy_and_gap_sensitivity.py](ordered_cross_ratios_hardy_and_gap_sensitivity.py) | 2064–2066　交比的齐次还原、三对角矩阵的逆、可行半径和逐间距灵敏度 | [记录](全量复算.txt#L1665-L1667) |
| 268 | [symbolic_chains_and_dyadic_ranks.py](symbolic_chains_and_dyadic_ranks.py) | 2067–2070　二元式的结式和单端退化、球分组及二的幂排名差 | [记录](全量复算.txt#L1669-L1671) |
| 269 | [matching_gradients_cuts_and_leverages.py](matching_gradients_cuts_and_leverages.py) | 2071–2072　配对梯度、六步闭路、同步杠杆删减与有理差分恢复 | [记录](全量复算.txt#L1673-L1676) |
| 270 | [paired_cuts_slope_only_and_real_units.py](paired_cuts_slope_only_and_real_units.py) | 2073–2074　保留配对的局部定标、只用斜率的生成与数域换基 | [记录](全量复算.txt#L1678-L1681) |
| 271 | [sum_preserving_exchanges_and_direction_compression.py](sum_preserving_exchanges_and_direction_compression.py) | 2075–2077　后验次序与带符号表示、两批和的条件熵、任意缺项的配对交换 | [记录](全量复算.txt#L1683-L1686) |
| 272 | [boxes_binary_depth_and_hyperbolic_orbits.py](boxes_binary_depth_and_hyperbolic_orbits.py) | 2078–2080　端点分组、共同尺度的两半树、双曲线轨道和配对交换 | [记录](全量复算.txt#L1688-L1691) |
| 273 | [local_counts_and_four_projection_chords.py](local_counts_and_four_projection_chords.py) | 2081–2082　局部人数增长、四份投影的弦高与二进深度记录 | [记录](全量复算.txt#L1693-L1696) |
| 274 | [ordered_rank_cuts_and_signed_brackets.py](ordered_rank_cuts_and_signed_brackets.py) | 2083–2086　单侧切口数量、分母两端、任意实数间距下的内外弦和二次投影 | [记录](全量复算.txt#L1698-L1702) |
| 275 | [cubic_moments_and_local_cones.py](cubic_moments_and_local_cones.py) | 2092　三次矩极化、有理分解、逐次平方和消元的极限根 | [记录](全量复算.txt#L1704-L1708) |
| 276 | [critical_rotation_and_support_weights.py](critical_rotation_and_support_weights.py) | 2093–2095　三相位根、支撑权、偏离代价及临界参数 | [记录](全量复算.txt#L1710-L1729) |
| 277 | [mixed_covariances_in_four_positions.py](mixed_covariances_in_four_positions.py) | 2096　共同加权和、共同矩阵比及不对称扰动的有理检验 | [记录](全量复算.txt#L1731-L1732) |
| 278 | [terminal_parity_and_ordinary_positions.py](terminal_parity_and_ordinary_positions.py) | 2097　奇偶词双码、平方位置、普通三列临界根及指数 | [记录](全量复算.txt#L1734-L1739) |
| 279 | [four_step_counts_and_geometric_reports.py](four_step_counts_and_geometric_reports.py) | 2098–2100　四步重数、几何重合及十一条路径的分档 | [记录](全量复算.txt#L1741-L1744) |
| 280 | [two_projections_for_sixteen_paths.py](two_projections_for_sixteen_paths.py) | 2101　两端谱矩阵的路径数及十六条路的阈值 | [记录](全量复算.txt#L1746-L1748) |

## 第 281 至 315 组

| 顺序 | 复算脚本 | 核对范围 | 输出 |
|---|---|---|---|
| 281 | [fixed_stars_and_unequal_report_precisions.py](fixed_stars_and_unequal_report_precisions.py) | 2102　删除回退、分块内积、不同末行和不等精度的实阶估计 | [记录](全量复算.txt#L1750-L1753) |
| 282 | [weighted_tail_witnesses_and_marker_costs.py](weighted_tail_witnesses_and_marker_costs.py) | 2103–2104　尾部交叠见证、配对熵差和共同标记的成本区间 | [记录](全量复算.txt#L1755-L1758) |
| 283 | [marginal_updates_and_shared_partitions.py](marginal_updates_and_shared_partitions.py) | 2105　三列和四列的边缘更新、相对熵增量和分支分解 | [记录](全量复算.txt#L1760-L1762) |
| 284 | [shifted_lattice_gaussians_and_paired_observations.py](shifted_lattice_gaussians_and_paired_observations.py) | 2106–2108　格点频率包围、条件矩阵、154 对整数读数及六个有限格点样例 | [记录](全量复算.txt#L1764-L1769) |
| 285 | [variable_references_and_independent_leaf_counts.py](variable_references_and_independent_leaf_counts.py) | 2109–2115　正反方向的局部传递和参照微分、四步复合、双侧维数和树叶数递推 | [记录](全量复算.txt#L1771-L1775) |
| 286 | [changes_of_scalar_coordinates_and_two_private_reals.py](changes_of_scalar_coordinates_and_two_private_reals.py) | 2116–2120　几何代换、参照换算及两阶导数、树的维数限制与三份参照的费用 | [记录](全量复算.txt#L1777-L1780) |
| 287 | [thin_direction_blocks_and_stationary_elimination.py](thin_direction_blocks_and_stationary_elimination.py) | 2121–2125　窄方向格的谱矩指数、交点微分、主列消元及两层传递 | [记录](全量复算.txt#L1782-L1785) |
| 288 | [terminal_parameters_and_three_private_entries.py](terminal_parameters_and_three_private_entries.py) | 2126–2129　共同末点参数的微分、反向三步坐标代换及四退化图删边 | [记录](全量复算.txt#L1787-L1790) |
| 289 | [overlapping_covectors_and_halving_on_a_path.py](overlapping_covectors_and_halving_on_a_path.py) | 2130–2135　两级分格计数、纯目标方向、带符号子式传递及每步减半 | [记录](全量复算.txt#L1792-L1796) |
| 290 | [penalty_roots_and_projective_returns.py](penalty_roots_and_projective_returns.py) | 2136–2141　罚函数最低项、重根的迹、随机树、分式回路与顶点覆盖 | [记录](全量复算.txt#L1798-L1803) |
| 291 | [sampled_ranks_first_bends_and_parallel_redrawings.py](sampled_ranks_first_bends_and_parallel_redrawings.py) | 2142–2147　抽样秩与配对、分列代入、斜率恢复、重叠行及方向场 | [记录](全量复算.txt#L1805-L1811) |
| 292 | [sampled_log_volume_and_direction_recovery.py](sampled_log_volume_and_direction_recovery.py) | 2148–2152　含重数的双样本行列式、逐轮换表项、微扰斜率投影与带权副本删除 | [记录](全量复算.txt#L1813-L1817) |
| 293 | [rational_prefix_jets_directions_and_letters.py](rational_prefix_jets_directions_and_letters.py) | 2153–2156　嵌套段的首系数、非恒分母、齐次方向及字母相合限制 | [记录](全量复算.txt#L1819-L1821) |
| 294 | [moving_prefix_charts_speed_and_first_order.py](moving_prefix_charts_speed_and_first_order.py) | 2157–2160　向量步的重根复原、两坐标的面积首阶及变长方向组 | [记录](全量复算.txt#L1823-L1825) |
| 295 | [sheared_lattices_and_common_deductions.py](sheared_lattices_and_common_deductions.py) | 2161–2167　剪切格的投影、截断、子表比较、两级抽样及固定比例扣除 | [记录](全量复算.txt#L1827-L1828) |
| 296 | [marked_flags_minors_and_terminal_prefixes.py](marked_flags_minors_and_terminal_prefixes.py) | 2168–2172　单侧续加方程的子式转移、跨族降秩、末行换元与禁止前缀计数 | [记录](全量复算.txt#L1830-L1831) |
| 297 | [ordered_gradient_spaces_and_stationary_walks.py](ordered_gradient_spaces_and_stationary_walks.py) | 2173–2176　三个副本的横截、二维紧例、集合对的交及平稳三步路权重 | [记录](全量复算.txt#L1833-L1834) |
| 298 | [inner_chords_and_colors_for_rational_steps.py](inner_chords_and_colors_for_rational_steps.py) | 2177–2180　名次弦高、水平取点、不同分母的颜色与宽区间计数 | [记录](全量复算.txt#L1836-L1840) |
| 299 | [avoiding_crowded_values_in_local_boxes.py](avoiding_crowded_values_in_local_boxes.py) | 2181–2182　过密细区间、少量颜色同时避开禁表与水平格的原像 | [记录](全量复算.txt#L1842-L1845) |
| 300 | [ordered_walks_tangent_exceptions_and_dual_curves.py](ordered_walks_tangent_exceptions_and_dual_curves.py) | 2183–2188　递增路、切向例外、常值转移与对偶曲线 | [记录](全量复算.txt#L1847-L1850) |
| 301 | [inverting_walks_and_counting_matrix_layers.py](inverting_walks_and_counting_matrix_layers.py) | 2189–2190　非交换换元、按误差区间拆点和位串配对 | [记录](全量复算.txt#L1852-L1855) |
| 302 | [sampling_paths_and_bracketing_crossings_on_contact_sheets.py](sampling_paths_and_bracketing_crossings_on_contact_sheets.py) | 2191–2195　三步区间抽样、双侧反求交点和接触曲面的两个坐标图 | [记录](全量复算.txt#L1857-L1861) |
| 303 | [an_order_cut_and_two_records_with_the_same_terminal_line.py](an_order_cut_and_two_records_with_the_same_terminal_line.py) | 2196–2200　同末行配对、共同切口和高低敏感度消元 | [记录](全量复算.txt#L1863-L1867) |
| 304 | [forest_marginals_normals_and_taylor_coefficients_by_height.py](forest_marginals_normals_and_taylor_coefficients_by_height.py) | 2201–2203　分叉抽样、入边法向和按层展开的梯度估计 | [记录](全量复算.txt#L1869-L1873) |
| 305 | [stationary_windows_cycle_weights_and_three_step_buffers.py](stationary_windows_cycle_weights_and_three_step_buffers.py) | 2204–2205　平稳分段、闭路总权和固定两端的概率密度 | [记录](全量复算.txt#L1875-L1878) |
| 306 | [local_pivots_incidence_normals_and_mixed_jets.py](local_pivots_incidence_normals_and_mixed_jets.py) | 2206–2209　局部选基、三步反解及不交换算子的混合项 | [记录](全量复算.txt#L1880-L1883) |
| 307 | [conditional_bit_changes_matching_weights_and_prefix_growth.py](conditional_bit_changes_matching_weights_and_prefix_growth.py) | 2210–2214　逐位信息分解、条件短名单、带权匹配与三列重排 | [记录](全量复算.txt#L1885-L1886) |
| 308 | [sparse_marker_copies_overlap_and_three_slot_prefixes.py](sparse_marker_copies_overlap_and_three_slot_prefixes.py) | 2215–2219　单尾部恢复、独立重抽、射影平面与三列异步计数 | [记录](全量复算.txt#L1888-L1893) |
| 309 | [terminal_forks_two_triangles_and_weighted_quarter_bound.py](terminal_forks_two_triangles_and_weighted_quarter_bound.py) | 2220–2224　分叉投影、两向三角形禁形、倒数权及四分之一等号 | [记录](全量复算.txt#L1895-L1897) |
| 310 | [four_transverse_arcs_flattening_and_popular_differences.py](four_transverse_arcs_flattening_and_popular_differences.py) | 2225–2230　微格分组、四弧三阶混合导数、共同拉直与频繁差路径 | [记录](全量复算.txt#L1899-L1900) |
| 311 | [block_design_pruning_and_projective_rescalings.py](block_design_pruning_and_projective_rescalings.py) | 2231–2236　分块删行与不交基、秩亏、补行、跨行比例和投影行列式 | [记录](全量复算.txt#L1902-L1903) |
| 312 | [two_splices_and_the_cost_of_a_shared_marker.py](two_splices_and_the_cost_of_a_shared_marker.py) | 2237–2239　双拼接的恢复、重抽后的投影数、交叉余量和逆一次误差 | [记录](全量复算.txt#L1905-L1909) |
| 313 | [opposite_chain_orders_and_single_tail_cost.py](opposite_chain_orders_and_single_tail_cost.py) | 2240–2242　单份尾部见证、条件选列、段内正反读序与增长余量 | [记录](全量复算.txt#L1911-L1914) |
| 314 | [private_balance_tables_and_additive_energy_of_ratios.py](private_balance_tables_and_additive_energy_of_ratios.py) | 2243–2247　点私表分块、频繁差路径、三点分比和带重数四项碰撞 | [记录](全量复算.txt#L1916-L1919) |
| 315 | [specified_states_closed_sums_and_denominators.py](specified_states_closed_sums_and_denominators.py) | 2248–2251　路径按态拼接、局部求交、八步分母与相位平均 | [记录](全量复算.txt#L1921-L1922) |

## 第 316 至 350 组

| 顺序 | 复算脚本 | 核对范围 | 输出 |
|---|---|---|---|
| 316 | [early_batches_marginals_and_torus_decoding.py](early_batches_marginals_and_torus_decoding.py) | 2252–2257　两点激活的分批覆盖、叶位掩码、两侧名单与模一逐字母读出 | [记录](全量复算.txt#L1924-L1928) |
| 317 | [common_heights_phase_synchronization_and_modular_rank.py](common_heights_phase_synchronization_and_modular_rank.py) | 2258–2262　短频率的逐层消去、归一化核、单字母恢复和矩阵小式的整除 | [记录](全量复算.txt#L1930-L1934) |
| 318 | [random_early_points_pinned_inputs_and_reversible_groups.py](random_early_points_pinned_inputs_and_reversible_groups.py) | 2263–2270　随机点的系数反解、单位阵和零位置、合组恢复的误差与重交 | [记录](全量复算.txt#L1936-L1940) |
| 319 | [whole_leaf_batches_runs_of_full_children_and_small_exponents.py](whole_leaf_batches_runs_of_full_children_and_small_exponents.py) | 2271–2275　叶批抽样、两类掩码、五分之二的等号递推与小指数余量 | [记录](全量复算.txt#L1942-L1946) |
| 320 | [paired_transitions_repeated_flags_and_path_masks.py](paired_transitions_repeated_flags_and_path_masks.py) | 2276–2281　两步及五步联合转移、十步路径、按树高付费和漏一片叶时的余量 | [记录](全量复算.txt#L1948-L1951) |
| 321 | [packed_inputs_rational_heights_and_torus_returns.py](packed_inputs_rational_heights_and_torus_returns.py) | 2282–2288　不等长批的合并、最大行列式坐标内的子集和与有理直线的精确回返时间窗 | [记录](全量复算.txt#L1953-L1956) |
| 322 | [one_row_constraint_two_paths_and_two_symbols.py](one_row_constraint_two_paths_and_two_symbols.py) | 2289–2294　双锚点的单一例外、双向路径逐位置约束、两符号逐点对解码 | [记录](全量复算.txt#L1958-L1962) |
| 323 | [wide_digit_bins_alternating_masks_and_power_precision_rank.py](wide_digit_bins_alternating_masks_and_power_precision_rank.py) | 2295–2299　宽档数字串、交替树逐叶掩码、幂次位精度的整数秩核对 | [记录](全量复算.txt#L1964-L1968) |
| 324 | [short_relations_nearby_columns_and_determinant_orders.py](short_relations_nearby_columns_and_determinant_orders.py) | 2300–2306　关系格体积、圆核逐频比较、短列补维及限制后子式消失阶数 | [记录](全量复算.txt#L1970-L1975) |
| 325 | [triangular_translations_first_order_rank_and_sampled_loss.py](triangular_translations_first_order_rank_and_sampled_loss.py) | 2307–2310　三角平移消元、导数块增秩、坏方向抽样损失的精确积分 | [记录](全量复算.txt#L1977-L1979) |
| 326 | [quadratic_stationarity_parametric_vertices_and_flag_predictions.py](quadratic_stationarity_parametric_vertices_and_flag_predictions.py) | 2311–2318　双齐次消元矩阵的满秩与退化、参数多面体的两种消元、逐旗双向代换 | [记录](全量复算.txt#L1981-L1984) |
| 327 | [activation_colors_late_exponents_and_directional_derivatives.py](activation_colors_late_exponents_and_directional_derivatives.py) | 2319–2323　重色与异点配对计数、插值种子费用、退化偏导在逐线微扰后的读取 | [记录](全量复算.txt#L1986-L1989) |
| 328 | [contact_selectors_masks_and_homogeneous_recovery.py](contact_selectors_masks_and_homogeneous_recovery.py) | 2324–2331　高阶接触、选择多项式求值秩、全部叶位指定递推、齐次插值和线性修正 | [记录](全量复算.txt#L1991-L1995) |
| 329 | [number_field_ratios_partial_covers_and_rowwise_moments.py](number_field_ratios_partial_covers_and_rowwise_moments.py) | 2332–2337　二次数域换基、共线记录与有序三元组计数、子集覆盖和逐行命中数矩 | [记录](全量复算.txt#L1997-L2001) |
| 330 | [contact_elimination_limiting_bases_and_tuple_profiles.py](contact_elimination_limiting_bases_and_tuple_profiles.py) | 2338–2344　接触矩阵的最高项配对、连续乘方、极限选基、参数命中指数和分离折线 | [记录](全量复算.txt#L2003-L2008) |
| 331 | [two_sided_rank_contact_and_flag_derivations.py](two_sided_rank_contact_and_flag_derivations.py) | 2345–2351　两端的秩、截断接触、交替方向导数和加权次数核 | [记录](全量复算.txt#L2010-L2015) |
| 332 | [projected_roots_exterior_products_and_weighted_peeling.py](projected_roots_exterior_products_and_weighted_peeling.py) | 2352–2358　投影近重根、有限组梯度与外积、两端分别计费的剥离 | [记录](全量复算.txt#L2017-L2020) |
| 333 | [critical_rectangles_weights_and_vertical_prefixes.py](critical_rectangles_weights_and_vertical_prefixes.py) | 2359–2367　矩形临界幂、配权换行、前缀体积与种子压缩后的竖直核 | [记录](全量复算.txt#L2022-L2023) |
| 334 | [growing_degree_partition_roots_and_triangular_dimensions.py](growing_degree_partition_roots_and_triangular_dimensions.py) | 2368–2374　加权次数、双中心齐次恢复、极近代数根的相对误差与逐行核维数 | [记录](全量复算.txt#L2025-L2026) |
| 335 | [three_column_cancellation_and_late_polynomial_pivots.py](three_column_cancellation_and_late_polynomial_pivots.py) | 2375–2380　三列相消、行残差乘法、逐次选行和体积增长 | [记录](全量复算.txt#L2028-L2029) |
| 336 | [dual_differences_homogeneous_slopes_and_common_roots.py](dual_differences_homogeneous_slopes_and_common_roots.py) | 2381–2385　对偶差分体积、齐次参数代入、分离输入与公共根处的命中数 | [记录](全量复算.txt#L2031-L2032) |
| 337 | [directional_jets_curve_recovery_and_plane_models.py](directional_jets_curve_recovery_and_plane_models.py) | 2386–2392　核对真核计数、加权切向系数、简单根恢复与平面逆式 | [记录](全量复算.txt#L2034-L2035) |
| 338 | [six_readings_and_the_ninth_translation_moment.py](six_readings_and_the_ninth_translation_moment.py) | 2393–2396　核对平移秩界、熵增长、九次混合矩和计数反例 | [记录](全量复算.txt#L2037-L2041) |
| 339 | [simultaneous_line_models_and_a_robust_spectral_floor.py](simultaneous_line_models_and_a_robust_spectral_floor.py) | 2397–2402　核对共同乘法表、循环限制的等号、极点坐标与有理读数的仿射归一 | [记录](全量复算.txt#L2043-L2045) |
| 340 | [height_quantiles_and_affine_widths_of_algebraic_roots.py](height_quantiles_and_affine_widths_of_algebraic_roots.py) | 2403–2408　核对时序切开、极点差商、重根分量、尺度与独立选根后的带宽 | [记录](全量复算.txt#L2047-L2049) |
| 341 | [sparse_power_envelopes_and_tensor_elimination_on_three_roots.py](sparse_power_envelopes_and_tensor_elimination_on_three_roots.py) | 2409–2411　核对凹链内点弦高、稀疏指数的主项区间和三根消去中的重根与仿射加项 | [记录](全量复算.txt#L2051-L2053) |
| 342 | [branching_trees_adaptive_seeds_and_polynomial_carries.py](branching_trees_adaptive_seeds_and_polynomial_carries.py) | 2412–2415　核对不同分叉树的叶位、两步阈值、首次使用的边及有理插值中的低次进位 | [记录](全量复算.txt#L2055-L2056) |
| 343 | [two_thresholds_contact_jets_and_implicit_derivatives.py](two_thresholds_contact_jets_and_implicit_derivatives.py) | 2416–2423　核对双侧递归费用、重复编号、有限展开共同核、额外读数项数及近根隐式导数 | [记录](全量复算.txt#L2058-L2059) |
| 344 | [moving_minors_implicit_flows_and_three_step_boxes.py](moving_minors_implicit_flows_and_three_step_boxes.py) | 2424–2430　移动子式、隐式导数、外推和三步路径分格 | [记录](全量复算.txt#L2061-L2062) |
| 345 | [random_exposure_multiple_exits_and_uniform_word_layers.py](random_exposure_multiple_exits_and_uniform_word_layers.py) | 2431–2438　先读少量位置，计数多值词的越界名单并核对多层费用 | [记录](全量复算.txt#L2064-L2065) |
| 346 | [section_spectra_and_balanced_prefix_cost.py](section_spectra_and_balanced_prefix_cost.py) | 2439–2443　核对模四截面、字符相关、平均平移二次矩与近等长三列的费用 | [记录](全量复算.txt#L2067-L2068) |
| 347 | [long_flag_tubes_tangent_recovery_and_truncated_jets.py](long_flag_tubes_tangent_recovery_and_truncated_jets.py) | 2444–2451　核对两管换元、隐式根递推、连续符号段与截断矩阵 | [记录](全量复算.txt#L2070-L2071) |
| 348 | [weighted_jets_multilevel_gluing_and_ordered_spectral_growth.py](weighted_jets_multilevel_gluing_and_ordered_spectral_growth.py) | 2452–2462　移动展开点与纵向缩放、逐级分量费用、方格真核及附加行的限制秩 | [记录](全量复算.txt#L2073-L2074) |
| 349 | [rotating_abscissae_minor_continuation_and_row_reversion.py](rotating_abscissae_minor_continuation_and_row_reversion.py) | 2463–2470　锚点子式的拼接、转动行列式、弧线上形式求逆的前几阶与弯曲方格的核维数 | [记录](全量复算.txt#L2076-L2077) |
| 350 | [seven_motions_of_quadratic_incidence_drawings.py](seven_motions_of_quadratic_incidence_drawings.py) | 2471–2479　六个一阶限制、两个二阶余项、有理求交和两张方格上七维运动的检验 | [记录](全量复算.txt#L2079-L2080) |

## 第 351 至 352 组

| 顺序 | 复算脚本 | 核对范围 | 输出 |
|---|---|---|---|
| 351 | [brackets_partitions_and_merging_of_flag_potentials.py](brackets_partitions_and_merging_of_flag_potentials.py) | 2480–2486　点行两侧的交换子秩、方格闭路矩阵及合并前后的指数核算 | [记录](全量复算.txt#L2082-L2083) |
| 352 | [rescaled_flag_boxes_and_central_derivatives.py](rescaled_flag_boxes_and_central_derivatives.py) | 2487–2491　小盒换元、行内展开与两种三重交换子 | [记录](全量复算.txt#L2085-L2086) |
