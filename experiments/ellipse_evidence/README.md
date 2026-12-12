# 椭圆与双参数楔形的复核材料

本目录对应[笔记 35](../../notes/35_general_axis_ellipses_holy_grail_and_bisection_frontiers.md)和[笔记 36](../../notes/36_t2_star_packing_aes_peeling_and_column0_frontiers.md)。保留原始输出，单独提供按新定义重跑的输出。命令在仓库根目录执行。

## 采样实验

[完整对照表](observations/comparison.tsv)包含 36 行参数。旧列“程序报告存活数”只检查每个点集的首个几何实现，新列“采样实现中至少一组存活数”保留任一采样实现通过剥离的迹。两者都按点集计数。阈值 $t_1$ 针对几何内接矩形的负载，$t_0$ 针对打包中两条迹的交集。打包比为所选条数乘以 $r/n$，显示值取三位小数。采样有候选数限额及浮点容差。该实验不给出连续族的极值。

| 内容 | 原始或修订输出 |
|---|---|
| 多尺度扫描 | [旧输出](observations/task-7638.txt) · [按存在性修订后](observations/any-7638.txt) |
| 半对数位反转与级联点集 | [旧输出](observations/task-7656.txt) · [按存在性修订后](observations/any-7656.txt) |
| 几何内接与迹内接的同轮对照 | [七种构型](observations/task-7444.txt) |
| 关联数及演化搜索 | [初版](observations/task-7673.txt) · [调整均匀度窗口后](observations/step-7682.txt) |
| 底池、多尺度上簇与平衡树 | [截至 2026-12-09 13:33 的实验快照](observations/balanced-tree-snapshot.txt) |

[历史源码](historical/)保存了这几组对照的当时版本。几何与迹内接的三级对照来自 `probe_op2a_trace_inscribed_rect_peeling.py`，另附其辅助模块。初版关联数和后续演化分别对应 `probe_aes_shielded_k22_zarankiewicz.py` 与 `inspect_column0_surv_geometry.py`。平衡树快照对应 `probe_t2_star_balanced_tree_and_trap.py`（SHA-256 前缀 `167b521f6101`）。这些文件用于溯源，保留当时的采样、去重和输出措辞；解释指标时以本说明及笔记 36 为准。

核验已保存的表格和二点反例只需要 Python 与 NumPy。重新扫描另运行后两条命令。历史源码与输出在原盘点快照中保持原样。

~~~powershell
python experiments/ellipse_evidence/verify_observations.py
python experiments/ellipse_evidence/probe_multiscale_aes_surv_adversary.py
python experiments/ellipse_evidence/probe_adversary_max_bsurv_search.py
~~~

## 两轴区间与局部匹配

两轴窗口的局部匹配、固定锚点的分数证书与矩形护卫构造见[笔记 36e](../../notes/36e_center_windows_and_local_matchings.md)。在仓库根目录运行 `python -B experiments/ellipse_evidence/verify_center_windows.py` 即可用标准库核验。

## 数据公共区间与强网

[笔记 36f](../../notes/36f_data_block_curtains_and_sparse_subfamilies.md)的逐迹覆盖、重复关联抽取及整族反例可用 `python -B experiments/ellipse_evidence/verify_data_block_curtains.py` 复核。这里对旧表重新计算了没有误收的最大窗帘或矩形能保住多少真点。

## 29 点证书


[有序点集和 15 点网](certificates/upper29.json)附有其余 14 点的全部 1,001 个四元组的有理不可行证书。核验程序比对主源码的点序，检查非负权重、严格项和五个系数的消去。它同时检查笔记 36.12 顶高分桶下偏移为 2 的实例，仅用 Python 标准库。

~~~powershell
python experiments/ellipse_evidence/certificates/verify.py
~~~

以下生成程序需要 NumPy 与 SciPy。前一条从 596 条候选见证做贪心删边，此次复跑留下 215 条保证横截数的边；加入对偶支撑后，代码片段使用 229 条见证，搜索树有 33,947 个节点。后一条从同一有序点集独立生成紧凑 Lean 文件，使用 595 条见证和更小的搜索树。这是两种不同的取舍。两条命令都要求输出路径尚不存在，以免覆盖研究文件。求解器用于寻找候选，有限证书由既有 Lean 模块检查；连续椭圆网的 15 点上界另由上面的有理证书核验。

~~~powershell
python experiments/ellipse_evidence/gen_op2a_lean_cert.py --output "$env:TEMP/n29-snippet.lean"
python experiments/ellipse_evidence/export_compact_n29r4_cert.py --output "$env:TEMP/n29-compact.lean"
~~~

[历史导出日志](observations/task-7148.txt)记有 7,319 个搜索树节点和 156 位的最大整数位宽。重新生成的紧凑文件，其六个数据定义（坐标、隔离界、权重分母、对偶权重、见证树和搜索树）与[研究仓库的 Lean 文件](../../lean/analysis/EpsNetsAnalysis/AxisEllipsesGrailCert.lean)去除空白后一致。独立成稿和论文子仓不依赖本目录。

## 三角形阻挡点的复用

[笔记 36g](../../notes/36g_blocker_reuse_and_supported_layers.md) 的全支持有理构造、两轴开闭门限、容许误收的交界、删除账本、匹配失败见证和共同分隔不等式可用 `python -B experiments/ellipse_evidence/verify_blocker_reuse.py` 核验。有限检查不确定渐近常数。

## 笔记 34–36 的三处修订

运行 `python -B experiments/ellipse_evidence/verify_three_repairs.py` 检查浅切割的末层含端点、点对共度的抽取损失，以及有理纤维构造的开椭圆迹、护卫、两个方向的三阶差商、横截与桶重数。渐近证明分别见笔记 34 §3.3、35 §2.3 和 36 §2.1。两条共度定理和截断后的求和引理由 `lean/check.ps1` 审计。
