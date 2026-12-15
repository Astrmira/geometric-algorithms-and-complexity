# 计算证书、穷举和探索程序

[结果表](../docs/results.md) · [核验步骤](../docs/verification.md) · [总稿原始复算清单](../paper/geometric-transversals/checks/replay.tsv) · [原始笔记](../notes/README.md)

每个编号对应一个程序。E01–E31 按总稿清单的行号排列。额外复算中，N07 核对第 7 章的十点与十五点见证，N114 直接用附录 B 的数据复算第 17 章的两轮上界，N135 核对第 19 章的公式归约。N137 复核无向预算归约的坐标及证书，N137G 另查两张完整装配。F 系列复核新增材料，见[推导与复算范围](../docs/proof-sources.md)。下列链接打开工作区文件。需要逐字重放时使用归档中的同名文件，尤其留意 E04 的历史版本。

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
| <a id="n07"></a>N07 | 读取第 7 章十点与十五点坐标，核对球迹覆盖与十五点分划 | [verify_small_traces.py](../paper/geometric-transversals/checks/verify_small_traces.py) | [R07](../docs/results.md#r07) |
| <a id="f00"></a>F00 | 对照固定提交与离线源包，核对 2,428 份原文件和 1,360 项增量 | [followup_sources.py](../paper/geometric-transversals/checks/followup_sources.py) | [R03S](../docs/results.md#r03s) · [R04I](../docs/results.md#r04i) · [R04W](../docs/results.md#r04w) · [R05J](../docs/results.md#r05j) · [R05L](../docs/results.md#r05l) · [R05C](../docs/results.md#r05c) · [R05K](../docs/results.md#r05k) · [R05M](../docs/results.md#r05m) · [R05G](../docs/results.md#r05g) · [R10Q](../docs/results.md#r10q) · [R10T](../docs/results.md#r10t) · [R10D](../docs/results.md#r10d) · [R10O](../docs/results.md#r10o) · [R11A](../docs/results.md#r11a) · [R11R](../docs/results.md#r11r) · [R11P](../docs/results.md#r11p) · [R11C](../docs/results.md#r11c) · [R11B](../docs/results.md#r11b) · [R11M](../docs/results.md#r11m) · [R11T](../docs/results.md#r11t) · [R12C](../docs/results.md#r12c) · [R12F](../docs/results.md#r12f) · [R12D](../docs/results.md#r12d) · [R12H](../docs/results.md#r12h) · [R12S](../docs/results.md#r12s) · [R12V](../docs/results.md#r12v) · [R12E](../docs/results.md#r12e) · [R12P](../docs/results.md#r12p) · [R17K](../docs/results.md#r17k) |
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

## 其他实验

- [基础实现](../src/)与[功能测试](../tests/)支撑最初的图构造和覆盖计算。[第一组整数与 LP 实验](exp01_conway_gap.py)可在总仓根目录用 `uv sync` 和 `uv run python experiments/exp01_conway_gap.py` 运行。依赖见 [pyproject.toml](../pyproject.toml)。
- [三点球迹](three_point_balls/)包含多种枚举程序。[椭圆证据](ellipse_evidence/README.md)记录整数验算及中间反例。历史探索中的失败样本和更早的界按原日期解读。
- [带权奇偶问题](parity_weight/README.md)、[种植检测](noisy_detection_p052/README.md)和[分裂推导](parity_weight/pasch_lift/README.md)使用不同概率模型。实验不推出一般最坏情形的时间界。
- [精确归约](verify_navigation_transfer.py)和[分批选择](verify_exact_batches.py)服务于[后续研究计划](../notes/136_exact_algorithm_plan.md)。目前只核对指定输入，未纳入本次归档的结果清单。

完整的研究脚本仍保留在各自目录。后续增加证书时，在 [programs.tsv](../docs/programs.tsv) 记录核验范围，并在 [evidence.tsv](../docs/evidence.tsv) 写清它支持哪个方向。
