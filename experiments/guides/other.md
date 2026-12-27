# 近似、导航与复杂性的补充实验

[实验入口](../README.md) · [按编号查程序](../catalog.md) · [通用核验步骤](../../docs/verification.md)

下列程序保留各自的输入条件、复算命令和适用范围。命令中的 `experiments/` 以仓库根目录为起点。阶段结果请对照最新断言和原笔记。

## 导航与采样的早期实例

[算法模块与早期实验](../../src/README.md)按问题列出 `exp` 系列脚本。下列专项程序中有些直接核对恒等式，有些生成供其他脚本读取的样本。

| 核验内容 | 程序 | 对应笔记 |
| --- | --- | --- |
| 平面深度与半空间间隙 | [双侧深度](../verify_plane_depth.py) · [多项式证书](../verify_halfspace_gap.py) | [61](../../notes/61_plane_depth_sweep.md)、[63](../../notes/63_halfspace_sampling_gap.md) |
| 切空间构型与导航下界 | [导航分块](../verify_navigation_blocks.py) | [64](../../notes/64_kissing_navigation_blocks.md) |
| 多尺度构造和连续点列 | [配对尺度](../verify_paired_scales.py) · [点列查询](../universal_ball_sequence.py) | [65](../../notes/65_paired_ball_scales.md)、[66](../../notes/66_universal_ball_sequence.md) |
| 六位网格的抽样恒等式 | [子表抽样](../verify_grid_subsampling.py) | [72](../../notes/72_grid_precision_obstruction.md) |
| 对角开关与压缩 | [对角构造](../verify_diagonal_switches.py) · [紧凑构造](../verify_compact_switches.py) | [92](../../notes/92_diagonal_switches.md)、[94](../../notes/94_diagonal_navigation.md)、[96](../../notes/96_compact_diagonal_switches.md)、[97](../../notes/97_compact_navigation.md) |

[七个窗口的证书](../cubic_seven_windows.json)供[三次式程序](../verify_cubic_seven.py)核对。[平衡覆盖表](../egsw28_balanced_covers.csv)用于 [28 点方向极限](../verify_egsw28_orientation_limit.py)。

## 绝对及相对近似

- [相对近似](../verify_relative_approximations.py)与[球的绝对近似](../verify_ball_approximation.py)分别核对[手册第 9 问](../../notes/139_handbook47_relative_approximations.md)与[第 8 问](../../notes/146_sharp_ball_approximation_lower_bound.md)。在仓库根目录执行 `python -B -X utf8 experiments/verify_relative_approximations.py` 或 `python -B -X utf8 experiments/verify_ball_approximation.py`。这里只检查指定规模的算术和恒等式，普遍界见专著第 3、10 章。

## 包络与自适应导航

- [包络间隔与自适应路径](../verify_polynomial_navigation.py)核对[整张名单](../../notes/248_width_normalized_switches_on_polynomial_envelopes.md#top)、[严格导航的紧例](../../notes/249_margin_certificates_for_adaptive_navigation.md#sharp)和[复根分组](../../notes/250_relative_envelopes_of_piecewise_rational_functions.md#charge)。运行 `python -B -X utf8 experiments/verify_polynomial_navigation.py`。

## 导航、球迹、奇偶性和精确判定

- [导航排名](../verify_navigation_ranks.py)检查[六扇区图的排名间隔](../../notes/165_rank_gaps_on_navigable_graphs.md)，逐项复算指定半开壳的三层包含、实际出邻点与有限排序表。运行 `python -B -X utf8 experiments/verify_navigation_ranks.py`。
- [基础实现](../../src/)与[功能测试](../../tests/)支撑最初的图构造和覆盖计算。[第一组整数与 LP 实验](../exp01_conway_gap.py)可在总仓根目录用 `uv sync` 和 `uv run python experiments/exp01_conway_gap.py` 运行。依赖见 [pyproject.toml](../../pyproject.toml)。
- [三点球迹](../three_point_balls/)包含多种枚举程序。[椭圆证据](../ellipse_evidence/README.md)记录整数验算及中间反例。历史探索中的失败样本和更早的界按原日期解读。
- [带权奇偶问题](../parity_weight/README.md)、[种植检测](../noisy_detection_p052/README.md)和[分裂推导](../parity_weight/pasch_lift/README.md)使用不同概率模型。实验不推出一般最坏情形的时间界。
- [精确归约](../verify_navigation_transfer.py)和[分批选择](../verify_exact_batches.py)服务于[后续研究计划](../../notes/136_exact_algorithm_plan.md)。目前只核对指定输入，未纳入本次归档的结果清单。
