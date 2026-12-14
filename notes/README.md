# 研究笔记怎么读

[学术入口](../README.md) · [450 篇主题索引](research_sources.md) · [总稿断言](../docs/results.md) · [未决方向](../docs/frontiers.md)

一条编号指向一份研究记录。早期工作可能保留已经改变的猜想、常数、证明尝试和数值实验。引用现有结论前，先查命题对应表，再回到原笔记复核推导。

## 首先区分三套问题

| 位置 | 计数单位 | 读法 |
|---|---|---|
| [三维球预印本第 7 节](https://arxiv.org/abs/2612.15139v1) | 三个指定问题 | 7.1 问原始强网的阶，7.2 问固定胖度能否线性，7.3 问十点以后能否继续取 N−3。第三问的否定并不要求解出所有更大规模的精确值。 |
| [笔记 33](33_open_problems_and_next_frontiers_roadmap.md) · [笔记 55](55_research_review_guide.md) | 七个项目目标及其文献来源 | 按原来问题的边界，六项有回答。第七项有高维首项和三维区间，三维精确值尚缺。手册题号另计。 |
| [笔记 132](132_research_frontiers.md) | 17 组在研及待启动方向 | 这一表专门跟踪待解决部分。每组可能列出多个子问题、已有支点和失效路线。 |

第 33 篇和预印本问法有重叠。第 55 篇的外部文献对照又有重叠。因此三个数字不能相加。

## 需要换用后续表述的地方

| 早期记录 | 查阅位置 | 关键区别 |
|---|---|---|
| 01–23 的导航与复杂性笔记 | [总稿第 18 章](../paper/geometric-transversals/chapters/18-rank.tex) · [第 19 章](../paper/geometric-transversals/chapters/19-hardness.tex) · [附录 A](../paper/geometric-transversals/chapters/20-parity.tex) | 无预算优化与预算反驳模型不同。平面无向装配仍待证。奇偶松弛只覆盖指定模型。 |
| 24–36 的有限对照与几何下界 | [36x](36x_multiscale_triangle_packing.md) · [36z](36z_uniform_eighth_and_shorter_coordinates.md) · [总稿第 9 章](../paper/geometric-transversals/chapters/09-switch.tex) | 双对数阶段、完整对数阶与首项系数各有推导。 |
| 37、38 系列中的 2b 线性尝试 | [阅读顺序](37_fat_ellipse_union_and_strong_nets.md) · [38jv](38jv_formal_sharp_bound_in_every_fixed_ellipse_bucket.md) · [38jw](38jw_single_ratio_and_exact_finite_extrema.md) | 单一比值可线性。固定正宽区间的原始强网有逆 Ackermann 因子。 |
| 39、43、52、54、57 的有限问题 | [逐例对照](../docs/results.md#x43) | 区分固定点集的精确最优值、所有输入的普遍上界、最大值和指定规模的存在性下界。 |
| 47、58 和三维导航上界 | [总稿第 17 章](../paper/geometric-transversals/chapters/17-depth.tex) · [抽样](../paper/geometric-transversals/chapters/17-record.tex) | 旧证书和缩减辅助点后的证明并存。距离贪心性能、最优覆盖间隙和一般半空间界不能混用。 |
| 74 及固定桶合并 | [129](129_uniform_ellipse_aspect_bound.md) · [130](130_uniform_dual_ellipse_aspect_bound.md) · [131](131_ellipse_aspect_review.md) | 完整可变区间另有书面推导。固定桶 Lean 声明并不覆盖这两条统一公式。 |
| 132–136 | [研究详表](132_research_frontiers.md) · [维数候选](133_dimension_parameter_hardness.md) · [分裂轮数](134_linear_split_rank.md) · [精确归约候选](135_navigation_transfer.md) · [算法计划](136_exact_algorithm_plan.md) | 归约、后续加强和实验计划分开复核。有限算例不能认证一般计算复杂性结论。 |

[研读稿](drafts/)保留历史版本。新增笔记沿用现有文件名与锚点，并在[主题索引](research_sources.md)中登记。对将进入稿件的命题，再单独核对范围、证据与引用版本。
