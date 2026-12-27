# 研究笔记怎么读

[学术入口](../README.md) · [专题索引](research_sources.md) · [总稿断言](../docs/results.md) · [未决方向](../docs/frontiers.md) · [专著建设与研究计划](../docs/monograph-plan.md) · [12 月 23 日原件与复算](../experiments/handbook_20261223/README.md)

一条编号指向一份研究记录。早期工作可能保留已经改变的猜想、常数、证明尝试和数值实验。引用现有结论前，先查命题对应表，再回到原笔记复核推导。

知道笔记号时，在仓库根目录运行 `python -B -X utf8 docs/catalog.py --find 1818`，即可查原文件、所属专题和直接引用它的断言。带字母的编号也可以直接查，例如 `38bn`。

## 项目原始目标与在研问题

| 位置 | 计数单位 | 读法 |
|---|---|---|
| [笔记 33](33_open_problems_and_next_frontiers_roadmap.md) · [笔记 55](55_research_review_guide.md) | 七个项目目标及其文献来源 | 按原来问题的边界，六项有回答。第七项有高维首项和三维区间，三维精确值尚缺。手册题号另计。 |
| [笔记 132](132_research_frontiers.md) | 17 组在研及待启动方向 | 这一表专门跟踪待解决部分。每组可能列出多个子问题、已有支点和失效路线。 |

笔记 33 的一个项目目标可以通向多个后续问题。笔记 55 对照外部题号，笔记 132 跟踪仍待证明的部分，三者的计数单位不同。

## 本地研究进展

当前专著的[几何与复杂性证据表](../docs/results.md)、[协作复核](../experiments/geometry_20261224/README.md)及[余题清单](../docs/frontiers.md)按定理归类。手册第 2 问的平面界见[定理 6.3](../docs/results.md#r06p)，第 7 问的[存在性定理](../docs/results.md#r17z)已经覆盖所有固定维数。早期分维数的条件与限制仍保留在各自笔记中。

| 目的 | 入口 |
| --- | --- |
| 查某个研究方向的全部笔记 | [按问题查全部编号笔记](research_sources.md) |
| 从近期结论进入第二问 | [接手与复核](../docs/handbook/weak-nets/README.md) · [平面上下界与主幂判据](../docs/handbook/problem-2.md) · [近期笔记](index/depth.md) |
| 区分第七问的最终证明与早期限制 | [统一证明](../docs/handbook/problem-7.md) · [逐维估计](index/cuttings.md) · [三维路径](index/walls.md) |
| 理解编号与旧结论的演变 | [按编号看研究沿革](index/history.md) · [协作与跨专题背景](index/background.md) |
| 找旧研读稿和相应源码 | [四份内部研读稿](drafts/README.md) |

## 新增笔记

编号文件保留在本目录。在 `index/` 下选择一个主题表，给笔记添加一个主条目。在仓库根目录运行 `python -B -X utf8 docs/catalog.py --write` 同步篇数和证据目录。检查程序会报告缺失、重复和文件名不一致。

## 需要换用后续表述的地方

| 早期记录 | 查阅位置 | 关键区别 |
|---|---|---|
| 01–23 的导航与复杂性笔记 | [总稿第 18 章](../paper/geometric-transversals/chapters/18-rank.tex) · [第 19 章](../paper/geometric-transversals/chapters/19-hardness.tex) · [附录 A](../paper/geometric-transversals/chapters/20-parity.tex) | 无预算优化与预算反驳模型不同。平面无向归约以[笔记 137](137_planar_undirected_half_charges.md)的坐标和费用为准。奇偶松弛只覆盖指定模型。 |
| 24–36 的有限对照与几何下界 | [36x](36x_multiscale_triangle_packing.md) · [36z](36z_uniform_eighth_and_shorter_coordinates.md) · [总稿第 9 章](../paper/geometric-transversals/chapters/09-switch.tex) | 双对数阶段、完整对数阶与首项系数各有推导。 |
| 37、38 系列中的 2b 线性尝试 | [阅读顺序](37_fat_ellipse_union_and_strong_nets.md) · [38jv](38jv_formal_sharp_bound_in_every_fixed_ellipse_bucket.md) · [38jw](38jw_single_ratio_and_exact_finite_extrema.md) | 单一比值可线性。固定正宽区间的原始强网有逆 Ackermann 因子。 |
| 39、43、52、54、57 的有限问题 | [逐例对照](../docs/results.md#x43) | 区分固定点集的精确最优值、所有输入的普遍上界、最大值和指定规模的存在性下界。 |
| 47、58 和三维导航上界 | [总稿第 17 章](../paper/geometric-transversals/chapters/17-depth.tex) · [抽样](../paper/geometric-transversals/chapters/17-record.tex) | 旧证书和缩减辅助点后的证明并存。距离贪心性能、最优覆盖间隙和一般半空间界不能混用。 |
| 74 及固定桶合并 | [129](129_uniform_ellipse_aspect_bound.md) · [130](130_uniform_dual_ellipse_aspect_bound.md) · [131](131_ellipse_aspect_review.md) | 完整可变区间另有书面推导。固定桶 Lean 声明并不覆盖这两条统一公式。 |
| 132–137 | [研究详表](132_research_frontiers.md) · [维数候选](133_dimension_parameter_hardness.md) · [分裂轮数](134_linear_split_rank.md) · [精确归约](135_navigation_transfer.md) · [算法计划](136_exact_algorithm_plan.md) · [平面无向判定](137_planar_undirected_half_charges.md) | 归约、后续加强和实验计划分开复核。有限算例不能认证一般计算复杂性结论。 |

[历史研读稿](drafts/)保留原版本和页码。引用时请核对适用范围和实际使用的版本。

## dot 分支独立笔记

[B2 支线研究笔记](dot-b2/README.md)的原始证据另行编号和整理，不混入主仓编号笔记；其完整主题索引及实际复算链接均单列。
