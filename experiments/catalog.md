# 复算程序与对应断言

[实验入口](README.md) · [结果表](../docs/results.md) · [核验步骤](../docs/verification.md) · [总稿原始复算清单](../paper/geometric-transversals/checks/replay.tsv) · [原始笔记](../notes/README.md)

每个编号对应一个程序。E01–E31 按总稿清单的行号排列。额外复算中，N07 从附录 B 读取第 7 章的十点和十五点见证，N114 直接用附录 B 的数据复算第 17 章的两轮上界，N135 核对第 19 章的公式归约。N137 复核无向预算归约的坐标及证书，N137G 另查两张完整装配。F 系列复核新增材料，见[推导与复算范围](../docs/proof-sources.md)。下列链接打开工作区文件。需要逐字重放时使用归档中的同名文件，尤其留意 E04 的历史版本。

[G 系列的源表、复算与范围](geometry_20261224/README.md)和[手册第 2、7 问的复算](handbook_20261223/README.md)分别维护。程序索引选列与证据表直接对应的入口。

E11 证明下界所需的实例，E14 枚举上界所需的组合对象，适用性需读第 7 章。E19 核对含 380 个基础圆盘的早期版本。第 17 章把这些圆盘压到一个，须另查正文及形式声明。N43 的两个精确值不决定同样规模的最坏情形。

| 编号 | 核验对象 | 源文件 | 对应断言 |
|---|---|---|---|
| <a id="e01"></a>E01 | 15 点与 15 椭圆的严格比较、公共原点及最小网 | [verify_integer_2b.py](../experiments/ellipse_evidence/verify_integer_2b.py) | [R05P](../docs/results.md#r05p) |
| <a id="e02"></a>E02 | 递归三次比较与椭圆隶属关系的同号检查 | [verify_recursive_cubic_ellipses.py](../experiments/ellipse_evidence/verify_recursive_cubic_ellipses.py) | [R04](../docs/results.md#r04) · [R05P](../docs/results.md#r05p) |
| <a id="e03"></a>E03 | 区间前驱恒等式、重置状态和导航符号 | [audit_interval_laws.py](../experiments/three_point_balls/audit_interval_laws.py) | [R09](../docs/results.md#r09) |
| <a id="e04"></a>E04 | 分支四面体构造的球幂符号 | [branch_tetrahedra.py](../experiments/three_point_balls/branch_tetrahedra.py) | [R13](../docs/results.md#r13) |
| <a id="e05"></a>E05 | 交换路径及空位的严格符号 | [check_exchange_paths.py](../experiments/three_point_balls/check_exchange_paths.py) | [R10L](../docs/results.md#r10l) |
| <a id="e06"></a>E06 | 前缀窗口、条件均值与成对命中 | [check_prefix_information.py](../experiments/three_point_balls/check_prefix_information.py) | [R12](../docs/results.md#r12) |
| <a id="e07"></a>E07 | 数位路径、单调链与最长迹 | [digit_paths.py](../experiments/three_point_balls/digit_paths.py) | [R08](../docs/results.md#r08) |
| <a id="e08"></a>E08 | 椭圆枢轴的根式界和成员检验 | [ellipse_pivots.py](../experiments/three_point_balls/ellipse_pivots.py) | [R12](../docs/results.md#r12) · [R12R](../docs/results.md#r12r) |
| <a id="e09"></a>E09 | 区间分块的稀疏状态和球面符号 | [interval_blocks.py](../experiments/three_point_balls/interval_blocks.py) | [R09](../docs/results.md#r09) |
| <a id="e10"></a>E10 | 区间切换的子集与代价向量 | [interval_switches.py](../experiments/three_point_balls/interval_switches.py) | [R09](../docs/results.md#r09) |
| <a id="e11"></a>E11 | 11 至 15 点的三点球迹下界证书 | [lower.py](../experiments/three_point_balls/lower.py) | [R07](../docs/results.md#r07) |
| <a id="e12"></a>E12 | 矩曲线簇的遗漏点与仿射障碍 | [moment_clusters.py](../experiments/three_point_balls/moment_clusters.py) | [X54](../docs/results.md#x54) |
| <a id="e13"></a>E13 | 16 至 19 点实例的严格三点迹与分数证书 | [nineteen.py](../experiments/three_point_balls/nineteen.py) | [X57](../docs/results.md#x57) |
| <a id="e14"></a>E14 | 11 点上界的组合枚举，配合正文的约化 | [upper.cpp](../experiments/three_point_balls/upper.cpp) | [R07](../docs/results.md#r07) |
| <a id="e15"></a>E15 | 锚定矩的有理网格上界 | [verify_anchor_moments.py](../experiments/verify_anchor_moments.py) | [R17U](../docs/results.md#r17u) |
| <a id="e16"></a>E16 | 等半径球的入射关系与半径位数 | [verify_congruent_balls.py](../experiments/verify_congruent_balls.py) | [R02](../docs/results.md#r02) |
| <a id="e17"></a>E17 | 对称覆盖实例的 SoS 可行解与代价 | [verify_cover_sos_rank.py](../experiments/verify_cover_sos_rank.py) | [R18](../docs/results.md#r18) · [R18B](../docs/results.md#r18b) |
| <a id="e18"></a>E18 | 抛物柱面上的半径恒等式、相邻区间与尺度 | [verify_cylinder_radii.py](../experiments/verify_cylinder_radii.py) | [R11](../docs/results.md#r11) |
| <a id="e19"></a>E19 | 早期 28 点构造的 380 个基础圆盘与切向族，规模为 82m+380 | [verify_egsw28_all_m.py](../experiments/verify_egsw28_all_m.py) | [R17L](../docs/results.md#r17l) |
| <a id="e20"></a>E20 | 28 点实例的定向选择与平衡证书 | [verify_egsw28_orientation_limit.py](../experiments/verify_egsw28_orientation_limit.py) | [R17L](../docs/results.md#r17l) |
| <a id="e21"></a>E21 | 半空间覆盖表中的有理界 | [verify_halfspace_records.py](../experiments/verify_halfspace_records.py) | [R17U](../docs/results.md#r17u) |
| <a id="e22"></a>E22 | 导航扇区构造的维数与间隙 | [verify_navigation_sectors.py](../experiments/verify_navigation_sectors.py) | [R16](../docs/results.md#r16) |
| <a id="e23"></a>E23 | 泊松估计所需的常数界 | [verify_poisson_records.py](../experiments/verify_poisson_records.py) | [R17U](../docs/results.md#r17u) |
| <a id="e24"></a>E24 | 自诱导二次覆盖的整数及分数代价 | [verify_quadratic_self_cover.py](../experiments/verify_quadratic_self_cover.py) | [R16](../docs/results.md#r16) |
| <a id="e25"></a>E25 | 矩形刺穿的标记、深度与期望 | [verify_rectangle_piercing.py](../experiments/verify_rectangle_piercing.py) | [R06](../docs/results.md#r06) |
| <a id="e26"></a>E26 | 短坐标球网格的成员关系和位数 | [verify_short_ball_grid.py](../experiments/verify_short_ball_grid.py) | [R03](../docs/results.md#r03) |
| <a id="e27"></a>E27 | 多门槛的标签、单元和前缀长度 | [verify_simultaneous_scales.py](../experiments/verify_simultaneous_scales.py) | 补充例程 |
| <a id="e28"></a>E28 | 条带提升的球面比较、兄弟对与尺度区间 | [verify_strip_lift.py](../experiments/verify_strip_lift.py) | [R10](../docs/results.md#r10) |
| <a id="e29"></a>E29 | 对称覆盖的定位矩阵半正定证书 | [verify_symmetric_cover_rank.py](../experiments/verify_symmetric_cover_rank.py) | [R18](../docs/results.md#r18) |
| <a id="e30"></a>E30 | 三维覆盖的双向和单向盒枚举 | [verify_three_dimensional_cover.cpp](../experiments/verify_three_dimensional_cover.cpp) | [R17U](../docs/results.md#r17u) |
| <a id="e31"></a>E31 | 二元网格有限深度的关联及候选网 | [verify_grid.py](../publications/strong-epsilon-nets-3d-balls/v2/verify_grid.py) | [R01](../docs/results.md#r01) |
| <a id="n43"></a>N43 | 补充核查 51 点和 115 点两个样本的局部球、块间球与局部网 | [finite_scales.py](../experiments/three_point_balls/finite_scales.py) | [X43](../docs/results.md#x43) |
| <a id="n114"></a>N114 | 直接读取附录 B 的两轮帐篷、斜坡和深度权重，对 K=6 至 12 复算全部 Bernstein 系数上界 | [verify_terminal.py](../paper/geometric-transversals/checks/verify_terminal.py) | [R17U](../docs/results.md#r17u) |
| <a id="n135"></a>N135 | 笔记 135 的原始归约图在源图 K₄ 上的 1,022 个变量划分、256 个抽取的切分与 3,700 个条件最优值 | [verify_b1_sat.py](../paper/geometric-transversals/checks/verify_b1_sat.py) | [R19S](../docs/results.md#r19s) |
| <a id="n07"></a>N07 | 从附录 B 读取第 7 章十点与十五点坐标，核对球迹覆盖与十五点分划 | [verify_small_traces.py](../paper/geometric-transversals/checks/verify_small_traces.py) | [R07](../docs/results.md#r07) |
| <a id="f00"></a>F00 | 对照固定提交与离线源包，核对 2,428 份原文件和 1,360 项增量 | [followup_sources.py](../paper/geometric-transversals/checks/followup_sources.py) | [R03S](../docs/results.md#r03s) · [R04I](../docs/results.md#r04i) · [R04W](../docs/results.md#r04w) · [R05J](../docs/results.md#r05j) · [R05L](../docs/results.md#r05l) · [R05C](../docs/results.md#r05c) · [R05K](../docs/results.md#r05k) · [R05M](../docs/results.md#r05m) · [R05G](../docs/results.md#r05g) · [R10Q](../docs/results.md#r10q) · [R10T](../docs/results.md#r10t) · [R10D](../docs/results.md#r10d) · [R10O](../docs/results.md#r10o) · [R11A](../docs/results.md#r11a) · [R11R](../docs/results.md#r11r) · [R11P](../docs/results.md#r11p) · [R11C](../docs/results.md#r11c) · [R11B](../docs/results.md#r11b) · [R11M](../docs/results.md#r11m) · [R11T](../docs/results.md#r11t) · [R12C](../docs/results.md#r12c) · [R12F](../docs/results.md#r12f) · [R12D](../docs/results.md#r12d) · [R12H](../docs/results.md#r12h) · [R12S](../docs/results.md#r12s) · [R12V](../docs/results.md#r12v) · [R12E](../docs/results.md#r12e) · [R12P](../docs/results.md#r12p) |
| <a id="f07"></a>F07 | 复算外部证书、符号对照、七缺口、有限分组与图同构类。完整重放参数见复核说明 | [verify_followup.py](../paper/geometric-transversals/checks/verify_followup.py) | [R07H](../docs/results.md#r07h) · [X21C](../docs/results.md#x21c) · [R07G](../docs/results.md#r07g) |
| <a id="f07a"></a>F07A | 独立重算四组有理应力和坐标误差 51 的上界，逐个整数核对形式证书 | [verify_stresses.py](../paper/geometric-transversals/checks/verify_stresses.py) | [X21C](../docs/results.md#x21c) |
| <a id="f07c"></a>F07C | 十六点缺失对图的诱导子集界与 68 对下界的核心穷举 | [verify_pair_ceilings.py](../paper/geometric-transversals/checks/verify_pair_ceilings.py) | [R07H](../docs/results.md#r07h) |
| <a id="f07e"></a>F07E | 缺失对图有 52 条边、十二点极值 32、十三点极值至多 37 时的十一点界 | [verify_pair_extension.py](../paper/geometric-transversals/checks/verify_pair_extension.py) | [R07H](../docs/results.md#r07h) |
| <a id="f07s"></a>F07S | 三个四度点的第四组，共 87 段。对照统一剪枝与原记录，按同构类复核终端排除 | [verify_pair_shards.py](../paper/geometric-transversals/checks/verify_pair_shards.py) | [R07H](../docs/results.md#r07h) |
| <a id="f07t"></a>F07T | 两个四度点的全部 6111 个核心，155 段和 62 个同构类的排除 | [verify_pair_two.py](../paper/geometric-transversals/checks/verify_pair_two.py) | [R07H](../docs/results.md#r07h) |
| <a id="f11"></a>F11 | 有理剪切构造的有限层符号和单位球裕量，完整六层与深度二至五的全部非空层子集 | [verify_shear.py](../paper/geometric-transversals/checks/verify_shear.py) | [R11S](../docs/results.md#r11s) |
| <a id="f11d"></a>F11D | 移动二次方程、平均残差与配对投影的 110 份原件和 27 组精确复算，锁定 df63b3b | [verify_darboux.py](../paper/geometric-transversals/checks/verify_darboux.py) | [R11U](../docs/results.md#r11u) · [R11P](../docs/results.md#r11p) · [R11F](../docs/results.md#r11f) · [R11D](../docs/results.md#r11d) · [R11L](../docs/results.md#r11l) · [R11N](../docs/results.md#r11n) · [R11J](../docs/results.md#r11j) · [R11V](../docs/results.md#r11v) · [R11G](../docs/results.md#r11g) |
| <a id="n137"></a>N137 | 五个整数模板、全部射线、八份原始解与九份行权重证书，可对照 Lean 位图 | [verify_planar_assembly.py](../paper/geometric-transversals/checks/verify_planar_assembly.py) | [R19C](../docs/results.md#r19c) |
| <a id="n137g"></a>N137G | 从 K₄ 和立方体图装配点集并核对整数图、分数原始解和分母为六的对偶 | [verify_planar_drawings.py](../paper/geometric-transversals/checks/verify_planar_drawings.py) | [R19C](../docs/results.md#r19c) |
| <a id="finv0"></a>FINV0 | 五份归档逐文件核对和 785 份说明的来源、入书位置与适用范围 | [verify_inventory.py](../paper/geometric-transversals/checks/verify_inventory.py) | 补充例程 |
| <a id="fbase"></a>FBASE | 补录的936份材料及按主题分组的复算 | [verify_foundations.py](../paper/geometric-transversals/checks/verify_foundations.py) | [R07T](../docs/results.md#r07t) · [R07F](../docs/results.md#r07f) · [R12G](../docs/results.md#r12g) · [R13I](../docs/results.md#r13i) · [R15O](../docs/results.md#r15o) · [R19J](../docs/results.md#r19j) · [R19M](../docs/results.md#r19m) · [RA5](../docs/results.md#ra5) · [RA7](../docs/results.md#ra7) · [RA9](../docs/results.md#ra9) · [RAT](../docs/results.md#rat) |
| <a id="fap"></a>FAP | 半径、球心及移动方程的116份材料和28份复算 | [verify_aperture.py](../paper/geometric-transversals/checks/verify_aperture.py) | [R11H](../docs/results.md#r11h) · [R11K](../docs/results.md#r11k) · [R11Y](../docs/results.md#r11y) |
| <a id="fnew"></a>FNEW | 截至bdcb7db的177份增量原件和41个复算程序 | [verify_frontiers.py](../paper/geometric-transversals/checks/verify_frontiers.py) | [R04T](../docs/results.md#r04t) · [R04M](../docs/results.md#r04m) · [X46](../docs/results.md#x46) · [R13C](../docs/results.md#r13c) · [R17K](../docs/results.md#r17k) · [R19J](../docs/results.md#r19j) |
| <a id="fold"></a>FOLD | 首批归档中几何、导航和深度的110个复算程序 | [verify_early.py](../paper/geometric-transversals/checks/verify_early.py) | [R17K](../docs/results.md#r17k) |
| <a id="floc"></a>FLOC | 十五点独立扰动后任意加点，十二点无菱形图的局部证书 | [verify_pair_local.py](../paper/geometric-transversals/checks/verify_pair_local.py) | [R07H](../docs/results.md#r07h) · [X15B](../docs/results.md#x15b) |
| <a id="finv"></a>FINV | 球壳支撑面、同面积椭圆、仿射词、定量舍入与逆定理的代数步骤 | [verify_inverse.py](../paper/geometric-transversals/checks/verify_inverse.py) | [R05B](../docs/results.md#r05b) · [R10W](../docs/results.md#r10w) · [R12I](../docs/results.md#r12i) · [R12Z](../docs/results.md#r12z) · [R17S](../docs/results.md#r17s) |
| <a id="fmod"></a>FMOD | 有限域关联、标记、秩及模运算的有限步骤 | [verify_modular.py](../paper/geometric-transversals/checks/verify_modular.py) | [R07M](../docs/results.md#r07m) · [R07R](../docs/results.md#r07r) · [R14M](../docs/results.md#r14m) · [R14V](../docs/results.md#r14v) |
| <a id="fcut"></a>FCUT | 切口投影对24和25字母上界的排除与下界 | [verify_cut_counts.py](../paper/geometric-transversals/checks/verify_cut_counts.py) | [R04M](../docs/results.md#r04m) |
| <a id="ftree"></a>FTREE | 四星树信道的 1.493证书 | [verify_tree_channel.py](../paper/geometric-transversals/checks/verify_tree_channel.py) | [RA9](../docs/results.md#ra9) |
| <a id="fscale"></a>FSCALE | 十三章层状树坐标、公分母与空接触 | [verify_tree_scale.py](../paper/geometric-transversals/checks/verify_tree_scale.py) | [R13](../docs/results.md#r13) |
| <a id="fpre"></a>FPRE | 切换前缀的纤维等号、十点请求及离群点计数 | [verify_prefix_profile.py](../paper/geometric-transversals/checks/verify_prefix_profile.py) | [R07T](../docs/results.md#r07t) · [R07F](../docs/results.md#r07f) |
| <a id="n139"></a>N139 | 手册第9问的仿射平面反例、删行和误差曲线 | [verify_relative_approximations.py](../experiments/verify_relative_approximations.py) | [R03N](../docs/results.md#r03n) · [R03I](../docs/results.md#r03i) |
| <a id="n143"></a>N143 | 手册第8问中的有限格与有理恒等式 | [verify_ball_approximation.py](../experiments/verify_ball_approximation.py) | [R10B](../docs/results.md#r10b) · [R10F](../docs/results.md#r10f) |
| <a id="n19t"></a>N19T | 五维标签、扰动和小规模源最优值 | [verify_five_coordinate_tags.py](../experiments/verify_five_coordinate_tags.py) | [R19T](../docs/results.md#r19t) |
| <a id="nao"></a>NAO | 高围长样本的奇割与全割最优值 | [verify_full_odd_closure.py](../experiments/verify_full_odd_closure.py) | [XA6](../docs/results.md#xa6) |
| <a id="n19v"></a>N19V | 整数距离下的导航预算和顶点覆盖的原像数 | [verify_navigation_fibers.py](../experiments/verify_navigation_fibers.py) | [R19V](../docs/results.md#r19v) · [R19N](../docs/results.md#r19n) |
| <a id="nai"></a>NAI | 固定样本的贝叶斯比较、分箱和交换 | [verify_observation_inverses.py](../experiments/verify_observation_inverses.py) | [RA8](../docs/results.md#ra8) |
| <a id="naq"></a>NAQ | 单点拆分、因子切线恒等式和有限信道反例 | [verify_quantile_split.py](../experiments/verify_quantile_split.py) | [RAQ](../docs/results.md#raq) |
| <a id="nas"></a>NAS | 改接、缺陷码字与奇路径饱和区 | [verify_saturation_switches.py](../experiments/verify_saturation_switches.py) | [RA4](../docs/results.md#ra4) |
| <a id="n19s"></a>N19S | 两种切分的精确值与混合奇偶秩 | [verify_split_inverses.py](../experiments/verify_split_inverses.py) | [R19B](../docs/results.md#r19b) |
| <a id="n19c"></a>N19C | 顶点覆盖预算的线性编码、唯一扩展与计数 | [verify_vc_budget_cnf.py](../experiments/verify_vc_budget_cnf.py) | [R19N](../docs/results.md#r19n) |
| <a id="v4c7"></a>V4C7 | 七对等宽三次窗口、局部自由度及四次双读数反例 | [verify_cubic_seven.py](../experiments/verify_cubic_seven.py) | [R04P](../docs/results.md#r04p) · [R04Y](../docs/results.md#r04y) |
| <a id="v4g"></a>V4G | 七点双比例、列窗口与三四层四面体数位球 | [verify_shared_geometry.py](../experiments/verify_shared_geometry.py) | [R05T](../docs/results.md#r05t) · [R10C](../docs/results.md#r10c) · [R11DG](../docs/results.md#r11dg) |
| <a id="v4c5"></a>V4C5 | 五点遗漏的平面、球面与多项式曲线局部判据 | [verify_local_five.py](../experiments/verify_local_five.py) | [R07L](../docs/results.md#r07l) |
| <a id="v4c1"></a>V4C1 | 三份五点路径的符号次序穷举 | [verify_cubic_path_order.rs](../experiments/verify_cubic_path_order.rs) | [R10C](../docs/results.md#r10c) |
| <a id="v4c6"></a>V4C6 | 最大面长 24 的剩余同余类与有限面表 | [verify_cap24_complete.py](../experiments/verify_cap24_complete.py) | [R13F](../docs/results.md#r13f) |
| <a id="v4a3"></a>V4A3 | 严格凸九点的有交与无交代价、两行分块价格 | [verify_strict_convex_nine.py](../experiments/verify_strict_convex_nine.py) | [X9N](../docs/results.md#x9n) |
| <a id="v4ab"></a>V4AB | 薄环、单源、平方边价与严格行列式交换窗口 | [verify_prices_and_windows.py](../experiments/verify_prices_and_windows.py) | [R15D](../docs/results.md#r15d) · [R19U](../docs/results.md#r19u) · [R19W](../docs/results.md#r19w) · [R19R](../docs/results.md#r19r) · [R19Q](../docs/results.md#r19q) |
| <a id="v4h"></a>V4H | 三维续搜的固定预算与平面整数扰动 | [verify_search_memory.py](../experiments/verify_search_memory.py) | [R15H](../docs/results.md#r15h) · [R19Z](../docs/results.md#r19z) |
| <a id="v4p"></a>V4P | 严格凸点上两种无交松弛的价格与强制分母 | [verify_convex_prices.py](../experiments/verify_convex_prices.py) | [R19Z](../docs/results.md#r19z) |
| <a id="v4t"></a>V4T | 双三角形割的分母谱、最小连通图与唯一最优对偶 | [verify_triangle_denominators.py](../experiments/verify_triangle_denominators.py) | [R19L](../docs/results.md#r19l) |
| <a id="g02"></a>G02 | 有限查询预算、弯管构造的严格符号 | [verify_tubes.py](../experiments/geometry_20261224/verify_tubes.py) | [R02Q](../docs/results.md#r02q) · [R02B](../docs/results.md#r02b) |
| <a id="g05l"></a>G05L | 七点比例商下界的方向表和有理排除证书 | [verify_seven.py](../experiments/geometry_20261224/verify_seven.py) | [R05T](../docs/results.md#r05t) |
| <a id="g05u"></a>G05U | 七点上界的度量判定和三参数族驻点 | [verify_tangent.py](../experiments/geometry_20261224/verify_tangent.py) | [R05T](../docs/results.md#r05t) |
| <a id="g12"></a>G12 | 多表阈值、槽位与可实现并集 | [verify_tables.py](../experiments/geometry_20261224/verify_tables.py) | [R12J](../docs/results.md#r12j) · [R12N](../docs/results.md#r12n) · [R12LP](../docs/results.md#r12lp) |
| <a id="g12p"></a>G12P | 双偏移贪心、周期与物理球迹 | [verify_phases.py](../experiments/geometry_20261224/verify_phases.py) | [R12Y](../docs/results.md#r12y) · [R12X](../docs/results.md#r12x) |
| <a id="g15"></a>G15 | 正整数电导、子集和与严格行列式下降 | [verify_bonds.py](../experiments/geometry_20261224/verify_bonds.py) | [R15B](../docs/results.md#r15b) |
| <a id="g19p"></a>G19P | 无平局装配的内部树与转角价格 | [verify_ports.py](../experiments/geometry_20261224/verify_ports.py) | [R19CP](../docs/results.md#r19cp) |
| <a id="g19l"></a>G19L | 欧氏长度的积分界、小规模排除与严格分离 | [verify_length.py](../experiments/geometry_20261224/verify_length.py) | [R19CL](../docs/results.md#r19cl) |
| <a id="g19w"></a>G19W | 交替边界的有向树和匹配计数 | [verify_wheels.py](../experiments/geometry_20261224/verify_wheels.py) | [R19Y](../docs/results.md#r19y) · [R19YC](../docs/results.md#r19yc) |
| <a id="ga1"></a>GA1 | 三元组连通化和二分关联图的循环覆盖 | [verify_lifts.py](../experiments/geometry_20261224/verify_lifts.py) | [RAL](../docs/results.md#ral) |
| <a id="ga2"></a>GA2 | 计数剖面、覆盖赋值和同时预算 | [verify_profiles.py](../experiments/geometry_20261224/verify_profiles.py) | [RAP](../docs/results.md#rap) · [RAR](../docs/results.md#rar) |
| <a id="h2e"></a>H2E | 四列平移的熵界与有理区间 | [position_entropy.py](../experiments/handbook_20261223/position_entropy.py) | [R06P](../docs/results.md#r06p) · [R06T](../docs/results.md#r06t) |
| <a id="h2g"></a>H2G | 网格深度的双探针、链与反链乘积和逐行价格 | [opposite_grids.py](../experiments/handbook_20261223/opposite_grids.py) | [R06P](../docs/results.md#r06p) |
| <a id="h2i"></a>H2I | 逐列合并的同格区间、移动与价格增量 | [adaptive_cells.py](../experiments/handbook_20261223/adaptive_cells.py) | [R06P](../docs/results.md#r06p) |
| <a id="h2s"></a>H2S | 双向割线切分、低度修剪与七点标架 | [simultaneous_secant_cuts.py](../experiments/handbook_20261223/simultaneous_secant_cuts.py) | [R06P](../docs/results.md#r06p) |
| <a id="h2t"></a>H2T | 方向与截距秩、变分条件、抽样和跨段横距 | [angular_rows_and_scale_transfer.py](../experiments/handbook_20261223/angular_rows_and_scale_transfer.py) | [R06P](../docs/results.md#r06p) |
| <a id="h2u"></a>H2U | 高度前缀与退化梯形、两种坐标下的单侧方向 | [one_sided_angular_windows.py](../experiments/handbook_20261223/one_sided_angular_windows.py) | [R06P](../docs/results.md#r06p) |
| <a id="h2v"></a>H2V | 秩块阈值、参数树标记与对偶切分的两侧规模 | [floored_rank_cuts.py](../experiments/handbook_20261223/floored_rank_cuts.py) | [R06P](../docs/results.md#r06p) |
| <a id="h2lc"></a>H2LC | 三角形抽样、共同邻居和重格计数 | [local_triangle_and_cluster_counts.py](../experiments/handbook_20261223/local_triangle_and_cluster_counts.py) | [R06P](../docs/results.md#r06p) |
| <a id="h2cb"></a>H2CB | 压缩后的关联重数、代表点与秩块 | [compressed_witnesses_and_rank_blocks.py](../experiments/handbook_20261223/compressed_witnesses_and_rank_blocks.py) | [R06P](../docs/results.md#r06p) |
| <a id="h2lk"></a>H2LK | 局部核、稠密集分割与种子费用 | [small_dense_sets_and_local_rank.py](../experiments/handbook_20261223/small_dense_sets_and_local_rank.py) | [R06P](../docs/results.md#r06p) |
| <a id="h2mw"></a>H2MW | 边权下限和短行矩阵的核 | [floored_edge_weights.py](../experiments/handbook_20261223/floored_edge_weights.py) | [R06P](../docs/results.md#r06p) |
| <a id="h2gs"></a>H2GS | 高斯参数的有理区间与低秩碰撞 | [optimal_gaussian_and_gram_shells.py](../experiments/handbook_20261223/optimal_gaussian_and_gram_shells.py) | [R06P](../docs/results.md#r06p) · [R06T](../docs/results.md#r06t) |
| <a id="h2sg"></a>H2SG | 五项斜率编码、固定前缀和小素数亏秩 | [private_slope_digits_and_fixed_gaussian_prefixes.py](../experiments/handbook_20261223/private_slope_digits_and_fixed_gaussian_prefixes.py) | [R06P](../docs/results.md#r06p) |
| <a id="h2pf"></a>H2PF | 三种增长因子、前缀费用与下界指数 | [three_growth_factors_for_the_prefix_table.py](../experiments/handbook_20261223/three_growth_factors_for_the_prefix_table.py) | [R06P](../docs/results.md#r06p) · [R06T](../docs/results.md#r06t) |
| <a id="h2dp"></a>H2DP | 半平面深度、最少删除、极点和抽样截断 | [depth_packing_and_ordered_sampling.py](../experiments/handbook_20261223/depth_packing_and_ordered_sampling.py) | [R06DP](../docs/results.md#r06dp) · [R06DX](../docs/results.md#r06dx) |
| <a id="h2ic"></a>H2IC | 整数时刻模型的熵与深度限制 | [direction_entropy_and_depth_limit.py](../experiments/handbook_20261223/direction_entropy_and_depth_limit.py) | [R06DX](../docs/results.md#r06dx) |
| <a id="h2fh"></a>H2FH | 形式形变的卷积系数及局部弧的分离 | [local_arcs_and_moving_horizontal_coordinates.py](../experiments/handbook_20261223/local_arcs_and_moving_horizontal_coordinates.py) | [R06DX](../docs/results.md#r06dx) |
| <a id="h7c"></a>H7C | 单纯形细分的面偶、标记与放大估计 | [alternating_cuttings.py](../experiments/handbook_20261223/alternating_cuttings.py) | [R17Z](../docs/results.md#r17z) · [R17A](../docs/results.md#r17a) |
