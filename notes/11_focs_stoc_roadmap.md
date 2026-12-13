# 研究笔记 11　从可导航图出发的四条研究路径

> **2026-12-13 回看**　这四条路径沿用原字母。当前总表 [132](132_research_frontiers.md) 使用另一套编号，按 ANN、复杂性、几何分组。当前主攻[精确判定与最坏时间界](136_exact_algorithm_plan.md)，查具体笔记用[研究索引](research_sources.md)。
> 早期研究从最少边严格有向导航图出发，将每个源转为自诱导半空间覆盖，再问几何结构对最优整数代价和松弛值施加了哪些限制。
> [原始导航稿](../paper/manuscript.tex) 保留当时的陈述。平面无向归约须补统一拼接，固定维 SoS 须区分加预算与不加预算。
> 这里记录项目内进展。受限算法下界、有限见证和最坏情形归约分别使用。

---

## 四条原路径与现在的去向

| 原路径 | 初始目标 | 已有结果 | 下一步 | 现行编号 |
| :--- | :--- | :--- | :---: | :--- |
| A　正面算法与维数 | 平面无向改进 2 近似，欧氏 LP 上界，时间与维数 | [13](13_path_a_algorithms_and_eth.md) 的欧氏与双曲 $12/7$、条件时间下界。[15](15_route1_low_dim_dichotomy.md#L165) 的欧氏 $27/17$。[111](111_navigation_leading_terms.md) 给高维 LP 首项。 | 补无向拼接、研究更优近似、求三维精确常数，复核维数归约 | [A2–A5](132_research_frontiers.md#a2) |
| B　高阶凸松弛 | 研究维数、阶数与不可近似比 | [12](12_path_b_sos_and_moment_embedding.md) 的矩曲线嵌入和 SoS 下界。[40](40_quadratic_euclidean_self_cover.md)、[46](46_fixed_dimension_sos_rank.md)、[59](59_symmetric_cover_exact_rank.md) 给固定层数、固定维及单位费用覆盖的补充结果。 | 同时改变维数、点数及次数，区分优化值与预算不可行证书 | [B5](132_research_frontiers.md#b5) |
| C　曲率与几何网 | 双曲四维间隙、三维球原始与对偶下界 | [14](14_path_c_h4_and_3d_balls.md) 处理双曲四维与对偶球。[36x](36x_multiscale_triangle_packing.md) 给原始单对数阶。[37](37_fat_ellipse_union_and_strong_nets.md) 汇总固定桶分界。 | 共用样本、精度、变动轴比、有限极值、刻面和包络 | [A4](132_research_frontiers.md#a4)、[C1–C7](132_research_frontiers.md#c1) |
| D　非局部证书与噪声 | 模 $p$、SoS 与 AIP、谱证书、带重量约束的奇偶问题 | [16](16_path_d_beyond_sos_and_hyperbolic_barriers.md) 区分代数缺陷、最坏间隙与种植分布。[17](17_noisy_parity_and_kikuchi_dichotomy.md) 至 [23](23_split_closure_and_disjunctive_barriers.md) 给独立模型结果。 | 同一严格受限族上的固定比例间隙、线性密度检测、分布归约、[固定比例线性轮数](134_linear_split_rank.md)以外的误差区间 | [B2–B5](132_research_frontiers.md#b2) |

---

## 重新开始时先固定问题

1. 关心实际搜索时，先选查询分布、量化误差和候选规则，见 [A1](132_research_frontiers.md#a1)。
2. 关心 P 与 NP 时，说明是精确预算、逼近、种植检测还是特定证明系统，见 [B1](132_research_frontiers.md#b1)。
3. 研究高阶下界时，先写出约束和次数约定。区分单源与整图，记录归约的点数膨胀、有理坐标位长和所有额外边的费用。
4. 几何强网要注明原始、对偶或弱网，先固定样本还是先固定门槛，是否限制支撑和精度。
5. 旧七项及论文题号的逐题对应见 [132 末表](132_research_frontiers.md#crosswalk)。
