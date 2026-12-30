# 如何复核一项结论

[结果表](results.md) · [有限计算](../experiments/README.md) · [形式声明](../lean/analysis/checks/Transversals.md) · [归档版](../publications/zenodo/README.md)

先在结果表选一个编号，读完同一行中的假设、结论与限制。随后沿正文标签、机器声明或程序复核相应方向。E 系列程序编号按历史清单的行号排列，同一个程序可以支持几个不同的断言。

[本批协作核验](../experiments/geometry_20261224/README.md)附单独的输入摘要和脚本输出。完整运行需要 SymPy 和 Z3 的 Python 接口。可在根目录执行 `python -B -X utf8 experiments/geometry_20261224/replay.py`。第 2、7 问的整组脚本从[手册专题](../experiments/handbook_20261223/README.md)进入。

v5 的[双版页码](pages.tsv)覆盖 247 项断言，按证据编号查询。`main` 与 `expanded` 分别表示主稿和详版，`n` 是标签编号，无编号段落填 `-`。`print` 是印刷页，`pdf` 是从 1 开始的 PDF 引用目标页。TeX 将命题标题与编号标签分到相邻页时两者可能差一页。复核推导应以同名标签为准。查证归档定理请对照对应的[第五版页表](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/10750d1a6392c1c0eb54522399099e4903d53645d5b5697fdd13080c9df41800/docs/pages.tsv)、[第四版页表](../publications/zenodo/v4/pages.tsv)或[第三版页表](../publications/zenodo/v3/pages.tsv)。

[程序表](programs.tsv)中，v5 的平面弱网复核包括位置表和前缀参数 `H2GS`、`H2SG`、`H2PF`，上界中的关联和精度估计 `H2LC`、`H2CB`、`H2LK`、`H2MW`，以及深度装填与模型限制 `H2DP`、`H2IC`、`H2FH`。按[程序编号](../experiments/catalog.md)查对应断言，按[脚本名称](../experiments/handbook_20261223/checks.md)查检查范围和输出行。

第四版核验沿用 `V4` 编号。`V4C1` 需要 Rust 编译器，`V4C7` 依赖 SymPy 并读取同目录的 `cubic_seven_windows.json`。这些计算的适用范围见[附录 B](../paper/geometric-transversals/chapters/checks.tex)及[复算说明](proof-sources.md)。一般推导与 Lean 形式化分别按断言核对。

## 后续研究的复核

[12 月 30 日研究增补](advances/README.md)沿用 A1–C7 问题号。查研究批次时使用 [分批目录](../experiments/frontiers_20261230/batches.tsv) 中的字母加四位数字。按[离线复算说明](../experiments/frontiers_20261230/README.md)可分别核对文件、有限见证和证明中的分区覆盖。研究批次号与 v5 的断言号、程序号分开使用。

## 三个例子

| 起点 | 如何复核 | 尚需区分 |
|---|---|---|
| [X43](results.md#x43) | [笔记 43](../notes/43_finite_ball_scale_above_five_halves.md)给出指定样本。N43 枚举局部球及跨块球等数据。Lean 的 [fifty_one 和 one_fifteen](../lean/analysis/EpsNetsAnalysis/Transversals/FiniteScale/Exact.lean)涵盖整数及分数最优值。 | 整数上界用五点阻碍排除所有实开球的漏网情形。要对所有同规模样本证明最坏情形相等，还需要普适上界。 |
| [R17L](results.md#r17l) | 先核对 E19 中的 28 点表和切向证书，再看第 17 章将 380 个基础圆盘换成一个目标的论证和 Lean 对应。 | 旧程序的 82m+380 与修订后的 82m+1 不同。构造给出间隙下界，准确上确界仍待确定。 |
| [R19C](results.md#r19c) | [五个模板](../paper/geometric-transversals/checks/verify_planar_assembly.py)从坐标生成原始与对偶约束，核对外部列容量和四边覆盖。 | [整图检查](../paper/geometric-transversals/checks/verify_planar_drawings.py)复核两个例子。任意长度拼接及多项式规模见[笔记 137](../notes/137_planar_undirected_half_charges.md)。 |

## 核对总稿及其复算记录

工作区在总仓根目录执行以下命令。页表读取 PDF 中实际的引用目标，需要 PyMuPDF。归档复核只读本地，含 `bdcb7db` 这个 Git 对象时可以给 `verify_inventory.py` 加 `--compare`。各组材料和可选完整重放见[复算范围](proof-sources.md)。

```powershell
python -B -X utf8 docs/pages.py
python -B -X utf8 paper/geometric-transversals/checks/verify_inventory.py
python -B -X utf8 experiments/verify_relative_approximations.py
python -B -X utf8 experiments/verify_ball_approximation.py
python -B -X utf8 paper/geometric-transversals/checks/verify_inverse.py
python -B -X utf8 paper/geometric-transversals/checks/verify_modular.py
```

总稿工作区的编译命令见[排版说明](../paper/geometric-transversals/README.md)。[复算清单](../paper/geometric-transversals/checks/replay.tsv)锁定当时执行的 31 个程序。N43 是额外列出的程序。N07、N114、N135、N137 和 N137G 是新增复算。[附录 B 坐标表](../paper/geometric-transversals/chapters/appendix-sites.tex)和[形式化范围](../paper/geometric-transversals/chapters/formal.tex)分列计算输入和 Lean 对应。可在总仓根目录直接复算第 7 章的十点与十五点球迹、两轮 Bernstein 系数和原始归约图。

```powershell
python -X utf8 -B paper/geometric-transversals/checks/verify_small_traces.py
python -X utf8 -B paper/geometric-transversals/checks/verify_terminal.py
python -X utf8 -B paper/geometric-transversals/checks/verify_b1_sat.py
python -X utf8 -B paper/geometric-transversals/checks/verify_planar_assembly.py --lean lean/analysis/EpsNetsAnalysis/Transversals/Lattice/Tables.lean
python -X utf8 -B paper/geometric-transversals/checks/verify_planar_drawings.py --full
```

## 按版本复核资料包

[第五版归档](../publications/zenodo/v5/README.md)列出两份 PDF、源码包与双语索引的 MD5 和 SHA-256。按包内 `README.txt` 复编两版后，可用 `python appendices.py check v5-offline.pdf` 核对重新装入详版的三份附件。

[第四版资料包](https://zenodo.org/records/25499008/files/Geometric-Transversals-v4-Materials.tar.xz?download=1)已包含 485 页与 705 页的两份 PDF。解包后直接在解包根目录打开 `index.html`。先运行 `python -X utf8 -B reproduce.py --hashes` 核对清单，再运行 `python -X utf8 -B docs/pages.py` 查验 172 项陈述的引用目标。页码核对需要 PyMuPDF。按 `programs.html` 选择 78 个复核入口中的相应程序。详细依赖、文件校验值和手册四问的位置见[第四版说明](../publications/zenodo/v4/README.md)。

[第三版资料包](https://doi.org/10.5281/zenodo.25242533)的 `programs.html` 列出 46 个复核入口。只验证资料包时，在解包目录运行 `python -X utf8 -B assemble.py`。要核对全部原件，请先按[离线阅读步骤](../publications/zenodo/v3/README.md#阅读与复核)补入两份 PDF，再到 **`offline/` 目录**执行下面的命令。`reproduce.py` 负责其中 32 项历史复算（E01–E31 和 N43）。其余 14 项按各自的命令和依赖运行。需要 Python 3.11 或更新版本。E14、E30 另需 C++20 编译器，可在开发者命令行运行，或用环境变量 `CXX` 指定编译器路径。

```powershell
python -X utf8 -B reproduce.py --hashes
python -X utf8 -B reproduce.py --list
python -X utf8 -B reproduce.py --run N43 E11
python -X utf8 -B reproduce.py --run all --jobs 2 --logs ../../gac-logs
```

附录 D 的资料说明区分 `36a22b9`、`26239bc` 和 `df63b3b`。第 11 章的 [F11D](../paper/geometric-transversals/checks/verify_darboux.py) 单列 110 份原件和 27 组精确复算。工作区的 [F 系列复算](proof-sources.md)包括原始文件校验、独立有限计算、图分类和分段穷举。这些程序在总稿目录运行，与历史 32 项分别记录。

第一条只检查清单内的字节和程序版本。最后一条会重放全部 32 项，输出目录要在解包目录外。E14 枚举末行应为 `11 10069 16025965 5414021 657736 0`。排除步骤依赖第 7 章给出的有限化论证。其他用作对照的脚本不计入这 32 项。

## Lean 4.36.0

总稿的[十一点直接证明](../lean/analysis/checks/Eleven.md)首次构建时需要 Python 和 Lean 工具链内的 CaDiCaL，采用七个分支生成提示。建议先将 `LEAN_NUM_THREADS` 设为 2，按可用内存调整。几何输入和每步归结均由 Lean 内核核验，独立于 E14 的中间计数。

使用工程中的 `lean-toolchain` 和 `lake-manifest.json`。第一次构建需要取得锁定的依赖或使用已有缓存。在总仓或归档根目录执行下列命令。

```powershell
& ./lean/check.ps1
Push-Location ./lean/analysis
lake env lean ../../paper/geometric-transversals/checks/ResearchChecks.lean
lake env lean ../../paper/geometric-transversals/checks/ProofRoutes.lean
foreach ($name in 'TwoB','Congruent','FiniteBalls','Nineteen','BranchTetrahedra') {
    lake env lean "checks/$name.lean"
    if ($LASTEXITCODE) { throw "专项核验失败 $name" }
}
Pop-Location
Push-Location ./lean/critical
lake build
lake env lean HuaKongLean.lean
Pop-Location
```

未使用 PowerShell 时，可在 `lean/` 执行 `lake build` 和 `lake env lean checks/Certificates.lean`。进入 `lean/analysis/` 后，依次执行 `lake build`、`lake env lean checks/Axioms.lean`、`lake build EpsNetsAnalysis.Transversals.All` 与 `lake env lean checks/Transversals.lean`。其他独立查询的工作目录与上面相同。逐项检查查询有输出且只使用标准公理 `propext`、`Classical.choice`、`Quot.sound`。

| 入口 | `#print axioms` 数 | 用途 |
|---|---:|---|
| [基础层](../lean/checks/Certificates.lean) | 19 | 几何与概率证书 |
| [分析层](../lean/analysis/checks/Axioms.lean) | 222 | 实数及分析推论 |
| [总稿增量](../lean/analysis/checks/Transversals.lean) | 10693 | 新增的定理、辅助引理和含证明的构造定义 |
| [论文选录](../paper/geometric-transversals/checks/ResearchChecks.lean) | 123 | 单独的交叉核查，与前表存在重叠 |
| [论文证明路径](../paper/geometric-transversals/checks/ProofRoutes.lean) | 39 | 第 4–6、9、13 章的专项抽查 |
| [五组专项核查](../lean/analysis/checks/) | 99 | 上述五个文件依次为 80、2、4、3、10 条 |
| [一般半空间与圆盘](../lean/analysis/full/Proof.lean) | 15 | 含外部四色定理的独立入口 |
| [独立小规模工程](../lean/critical/HuaKongLean.lean) | 2 | 临界球迹和锚定椭圆 |

[check.ps1](../lean/check.ps1) 检查前三项共 10934 次查询。查询次数不能换算成独立定理数或全书形式化百分比。对结论还要核对变量范围、量词次序、问题模型和外部假设。附录 C 与[章节映射表](../lean/analysis/checks/Transversals.md)是这一步的入口。

第 17 章可从[上确界定理](../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/RecordExtremum.lean)和[加权版](../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/RecordTheorem.lean)回溯。任意有限非空导航实例满足严格上界，取上确界后为弱不等式。三维 k-集恒等式、浅层面估计和至多 13 点的独立集下界均已在主工程证明。该区间不依赖外部四色定理。独立复算命令为 `python -B -X utf8 paper/geometric-transversals/checks/verify_terminal.py --lean`。

固定整数最优为 3 的上界另查 [Depth.gap_three 和 Depth.inverted](../lean/analysis/EpsNetsAnalysis/Transversals/Depth/Cover.lean)。Baber 给出的超图密度界作为显式前提保留。第 12 章 [Menu.sharp_menu](../lean/analysis/EpsNetsAnalysis/Transversals/Menu/Sharp.lean)对所有整数窗口证明对偶矩形套数的上下界。第 7 章 [Roster.exact_count](../lean/analysis/EpsNetsAnalysis/Transversals/Roster/Exact.lean)固定一组 21 点。[free_ceiling](../lean/analysis/EpsNetsAnalysis/Transversals/Roster/Freedom.lean)容许每个坐标误差至多 51。十六点缺失对图的穷举由独立程序承担。

一般半空间的 5.99 与凸位置半空间及圆盘的 5.952 另行核验。在 `lean/analysis` 中运行 `python -X utf8 -B full/check.py --jobs 3`。[脚本](../lean/analysis/full/check.py)使用锁定的四色定理源码，可用 `--source` 指定含相应提交的本地 Git 仓库。首次无缓存运行需要联网。15 条独立查询不计入主清单。

第 19 章的[固定维数判定](../lean/analysis/EpsNetsAnalysis/Transversals/Proof19/BudgetDecision.lean)显式加入预算不等式。无预算优化的阶数界见第 18 章。近似归约核验有限构造与两个方向的蕴含，经典源问题的困难性、机器运行时间和无向平面装配的形式化范围请对照附录 C。

第 19 章的无向预算允许距离平局。从总仓根目录核对 462 行、2192 列、八份原始解及九份行权重清单，再独立验证两张图上每个受修改影响的源。

```powershell
python -X utf8 -B paper/geometric-transversals/checks/verify_planar_assembly.py --lean lean/analysis/EpsNetsAnalysis/Transversals/Lattice/Tables.lean
python -X utf8 -B paper/geometric-transversals/checks/verify_planar_drawings.py --full
```

前者对照 Lean 位图。后者从整数折线生成点集、整数可行图、分数原始解和全图分数对偶。K₄ 上的整数费用为 5,116,572，分数费用为 5,116,571。立方体图的两者均为 15,668,768。

第 16 章可从[主定理与推论的对应表](../lean/analysis/checks/Transversals.md#第-16-章的共同首项)开始。检查 `Navigation16.common` 时要区分预算下界和无预算下界。检查 `Budget16.indexed` 时要展开 `Witness`，确认增加源点后的点数、精度和两项费用属于同一组坐标。核验清单还单列了 `Tower.ledger` 和 `Embedding16.encode` 这两个包含证明的构造定义。

## 维护资料

```powershell
python -X utf8 -B docs/catalog.py --write
python -X utf8 -B docs/catalog.py
```

第一条根据 [evidence.tsv](evidence.tsv)、[frontiers.tsv](frontiers.tsv) 和 [programs.tsv](programs.tsv) 重建中英文结果表、问题表和[程序目录](../experiments/catalog.md)。它也按[笔记分表](../notes/research_sources.md)更新篇数，并把[脚本说明](../experiments/handbook_20261223/checks.tsv)与实际重放顺序、输出范围配对。第二条只核对编号、路径、定理声明位置和生成内容。数学口径仍需作者逐条复核。

修订论文后，用 `tectonic --keep-intermediates` 分别编译两个入口。在总仓根目录执行 `python -B -X utf8 docs/pages.py --write`，从对应的 `.aux` 和 `.pdf` 重建工作区页表，再用 `python -B -X utf8 docs/pages.py --aux` 核对。构建在独立目录时两次都传 `--folder` 和该目录路径。
