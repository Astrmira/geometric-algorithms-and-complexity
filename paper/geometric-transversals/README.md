# Geometric Transversals across Scales

**Research** · 工作区修订于 2026-12-22

*Strong ε-Nets, Polytope Facets, and Navigable Graphs*

Xu Cao · Wenxuan Xiao · Wenrui Zhao

本目录保存工作区总稿。引用结果请先查[逐项证据](../../docs/results.md)和[量词范围](../../lean/analysis/checks/Transversals.md)。[Zenodo 第四版](https://doi.org/10.5281/zenodo.25499008)的[归档说明](../../publications/zenodo/v4/README.md)列出文件校验值、两版页码和复核步骤。[第三版](https://doi.org/10.5281/zenodo.25242533)对应提交 `d43c0e7`。[历次版本](https://doi.org/10.5281/zenodo.25147505)分别保留当时的原件。引用后续工作区改动时请另附提交号。

本次编译的[主版](geometric-transversals.pdf)为 485 页，[详版](geometric-transversals-expanded.pdf)为 705 页。[双版页码表](../../docs/pages.tsv)从编译结果生成，覆盖 172 项断言。手册第 3、4、5、6、8、9 问的不同回答见[书首](resolutions.tex)。第 2、7 问分别在第 6、17 章给出阶段性定理，两问的完整紧阶和第 6 问的三维加强版仍开放。

从[导论](introduction.tex)的替代行论证进入[保矩舍入](chapters/12-entropy.tex)，再看[固定样本量](chapters/12-fixed-size.tex)、[临界价与投影](chapters/12-critical-inverse.tex)和[图上的共享](chapters/16-inverse.tex)。[相对误差](chapters/03-relative.tex)、[支撑平直性](chapters/10-flatness.tex)及[模关联表](chapters/14-modular.tex)给出三种不同的逆向判据。各定理对秩、允许误差、保持不动的输入有不同要求。

## 编译

[下载总版 PDF](geometric-transversals.pdf)。从本目录执行 `tectonic geometric-transversals.tex` 即可生成整篇 PDF。Tectonic 第一次运行时需要下载 TeX 资源。依赖已缓存的环境可执行 `tectonic --only-cached geometric-transversals.tex`。排版使用 XeTeX、Linux Libertine、Linux Biolinum 和 Latin Modern Mono。两幅向量图及参考文献已随源码提供，无须单独运行 BibTeX、Lean 或实验脚本。

主文件为 [geometric-transversals.tex](geometric-transversals.tex)。[front.tex](front.tex) 保存作者与摘要。摘要后、目录前的 [What Has Been Resolved?](resolutions.tex) 按原题编号列出答案与证明位置，并说明仍然开放的情形。[introduction.tex](introduction.tex) 是导论，[chapters](chapters/) 按章收录正文与附录，[closing.tex](closing.tex) 汇总开放问题。[abstract.txt](abstract.txt) 另存适合元数据字段的无 TeX 纯文本。

[下载完整证明展开版 PDF](geometric-transversals-expanded.pdf)。展开版与主稿共用 19 章和四个附录，长推导紧跟对应定理。要从[展开版入口](geometric-transversals-expanded.tex)重新编译，在同一目录运行 `tectonic geometric-transversals-expanded.tex`。两个入口的页码和部分后续引理编号会变化，引用时优先用[证据表](../../docs/results.md)中的标签和实际版本。默认 PDF 保留主要估计、假设、证明思路和指向详细计算的链接。

## 本次核对的定理编号

两版共用同一批结论。展开版在部分章节中插入带编号的中间引理，引用时请注明版本。下表列出正文编号，左侧编号链接到对应的证据和适用范围。

| 证据 | 内容 | [主稿](geometric-transversals.pdf) | [展开版](geometric-transversals-expanded.pdf) |
|---|---|---|---|
| [R03N](../../docs/results.md#r03n) | 手册第 9 问的两种数量假设 | 3.3 | 3.3 |
| [R03I](../../docs/results.md#r03i) | 相对近似的谱判据 | 3.6 | 3.6 |
| [R04M](../../docs/results.md#r04m) | 整轴三次词最大长度至 25 个字母 | 4.12 | 4.12 |
| [R04P](../../docs/results.md#r04p) | 七对等宽三次窗口 | 4.8 | 4.8 |
| [R04Y](../../docs/results.md#r04y) | 三次负瓣辨识与四次反例 | 4.9 | 4.9 |
| [R05T](../../docs/results.md#r05t) | 六点与七点的双比例临界商 | 5.6 | 5.6 |
| [R06P](../../docs/results.md#r06p) | 手册第 2 问的平面一般界 | 6.1 | 6.1 |
| [R06D](../../docs/results.md#r06d) | 方格点数上界与小面积部分 | 6.2 | 6.2 |
| [R07P](../../docs/results.md#r07p) | 整张切换前缀表 | 7.6 | 7.16 |
| [X135](../../docs/results.md#x135) | 135 点上两种最优值 | 7.9 | 7.19 |
| [R07T](../../docs/results.md#r07t) | 十点最多十九条 | 7.5 | 7.15 |
| [R07L](../../docs/results.md#r07l) | 五点遗漏的两个锐局部判据 | 7.2 | 7.11 |
| [R10B](../../docs/results.md#r10b) | 手册第 8 问的球频率紧阶 | 10.15 | 10.22 |
| [R10F](../../docs/results.md#r10f) | 从近似代价反推支撑平直性 | 10.21 | 10.28 |
| [R10C](../../docs/results.md#r10c) | 列与路径乘积的深度分界 | 10.5 | 10.7 |
| [R11U](../../docs/results.md#r11u) | 直纹面 | 11.7 | 11.9 |
| [R11P](../../docs/results.md#r11p) | 两条移动方程 | 11.11 | 11.13 |
| [R11F](../../docs/results.md#r11f) | 有界片数覆盖 | 11.12 | 11.14 |
| [R11D](../../docs/results.md#r11d) | 2 至 13 条方程逐点分档 | 11.13 | 11.15 |
| [R11L](../../docs/results.md#r11l) | 四管覆盖 | 11.14 | 11.16 |
| [R11N](../../docs/results.md#r11n) | 平均残差与数值秩 | 11.15 | 11.17 |
| [R11J](../../docs/results.md#r11j) | 配对投影与第二奇异值 | 11.16 | 11.18 |
| [R11V](../../docs/results.md#r11v) | 原始三维球的平方距离间隔 | 11.17 | 11.19 |
| [R11G](../../docs/results.md#r11g) | 平均残差下的增长阶 | 11.18 | 11.20 |
| [R11K](../../docs/results.md#r11k) | 半径表与双直径 | 11.30 | 11.35 |
| [R11DG](../../docs/results.md#r11dg) | 四面体数位临界底数 | 11.23 | 11.28 |
| [R11PC](../../docs/results.md#r11pc) | 私有块平方净空 | 11.29 | 11.34 |
| [R12Z](../../docs/results.md#r12z) | 固定样本量与同时损失 | 12.4 | 12.4 |
| [R12O](../../docs/results.md#r12o) | 临界曲线的逆向要求 | 12.7 | 12.7 |
| [R12B2](../../docs/results.md#r12b2) | 分离块与分离前缀 | 12.8 | 12.8 |
| [R13I](../../docs/results.md#r13i) | 分叉模型的最优首项 | 13.6 | 13.7 |
| [R13F](../../docs/results.md#r13f) | 同面点对极值的有限修正 | 13.4 | 13.4 |
| [R14M](../../docs/results.md#r14m) | 模关联预测与算术结构 | 14.11 | 14.11 |
| [R15F](../../docs/results.md#r15f) | 同一数据库的严格比较频率 | 15.14 | 15.14 |
| [R15H](../../docs/results.md#r15h) | 首次计分的额外存储 | 15.18 | 15.18 |
| [R15D](../../docs/results.md#r15d) | 电导变化下严格可达的参数窗口 | 15.19 | 15.19 |
| [R16I](../../docs/results.md#r16i) | 近极值导航间隙 | 16.3 | 16.3 |
| [R17K](../../docs/results.md#r17k) | 三点帽与加权线段深度 | 17.2 | 17.2 |
| [R17Z](../../docs/results.md#r17z) | 手册第 7 问三维零冲突与一般采样界 | 17.4 | 17.4 |
| [R17P](../../docs/results.md#r17p) | 有序支撑族与保留标记 | 17.5 | 17.5 |
| [R19J](../../docs/results.md#r19j) | 欧氏平面联合交换 | 19.12 | 19.12 |
| [R19D](../../docs/results.md#r19d) | 双曲圆盘的直接算法 | 19.30 | 19.30 |
| [R19P](../../docs/results.md#r19p) | 有向预算的维数参数化 | 19.32 | 19.32 |
| [R19C](../../docs/results.md#r19c) | 平面无向预算判定的强 NP 完全性 | 19.5 | 19.5 |
| [R19S](../../docs/results.md#r19s) | 所有合法切分的显式代表下界 | 19.42 | 19.42 |
| [R19V](../../docs/results.md#r19v) | 同一输入上的三种预算 | 19.35 | 19.35 |
| [R19N](../../docs/results.md#r19n) | 解数与扩展复杂性 | 19.38 | 19.38 |
| [R19O](../../docs/results.md#r19o) | 圆周上的两行判据 | 19.15 | 19.15 |
| [R19K](../../docs/results.md#r19k) | 少量内点与带符号费用 | 19.17 | 19.17 |
| [R19Z](../../docs/results.md#r19z) | 无交松弛的价格与强制分母 | 19.19 | 19.19 |
| [R19U](../../docs/results.md#r19u) | 薄环的整数与分数单价 | 19.20 | 19.20 |
| [R19W](../../docs/results.md#r19w) | 任意层的严格增强 | 19.21 | 19.21 |
| [R19E](../../docs/results.md#r19e) | 高于最小树价格的参数 | 19.28 | 19.28 |
| [R19I](../../docs/results.md#r19i) | 单源首步表的实现维数 | 19.33 | 19.33 |
| [R19Q](../../docs/results.md#r19q) | 平方边价与全异距 | 19.36 | 19.36 |
| [R19F](../../docs/results.md#r19f) | 匹配面维数的最小下降 | 19.39 | 19.39 |
| [R19Y](../../docs/results.md#r19y) | 匹配扩展与轮缘交替段 | 19.40 | 19.40 |
| [R19L](../../docs/results.md#r19l) | 单奇圈与两条三角形割的分母谱 | 19.41 | 19.41 |
| [R19X](../../docs/results.md#r19x) | 同一分配下的双预算 | 19.27 | 19.27 |
| [RA4](../../docs/results.md#ra4) | 对数围长的零残差判定 | A.6 | A.6 |

定理 19.5 使用允许距离平局的整数点集。任意长度的拼接利用非指定跨界边的半价分摊。归约输出的整数费用为 B₀ − α(G)，分数费用为 B₀ − n/2，其中 n 为源图顶点数。见[笔记 137](../../notes/137_planar_undirected_half_charges.md)。去平局和双曲推广保留在 [A2](../../notes/132_research_frontiers.md#a2)。

## 研究资料及核验

历史笔记和前期算例见 [Zenodo 首版研究档案](https://doi.org/10.5281/zenodo.25147506)。该记录的首版不包含本部总稿。附录 D 按章提供笔记编号。附录 D 的历史笔记及复算清单对应快照 `63bdad7`。早期材料锁定 `bdcb7db`，五份原始证据包和 785 份研究说明逐一对应[复核清单](../../docs/absorption.tsv)。`python -B -X utf8 checks/verify_inventory.py` 核对归档、摘要和章节，本地含该 Git 对象时可加 `--compare`。12 月 21 日增量按具体定理和证书吸收，未改变历史清单。主文采用复核后的陈述和证明。新增计算及分段重放方法见[推导与复算范围](../../docs/proof-sources.md)。

第 11 章从[直纹面](chapters/11-scroll.tex)进入[移动方程的逐点分档](chapters/11-uniform.tex)。两方程的三个不同幂次分别控制完整对数与逆 Ackermann 档的分界（2）、线性网（3）和有界片数覆盖（4）。[数值秩](chapters/11-moments.tex)、[配对投影与平方距离间隔](chapters/11-paired.tex)、[平均残差](chapters/11-mean-powers.tex)区分逐点、均值与原始三维球的假设。自由三维对数位构造仍开放。

在本目录运行 `python -B -X utf8 checks/verify_darboux.py --replay` 复算 27 组算例。去掉 `--replay` 可只核对 110 份原件。含对应 Git 对象时可加 `--compare`。形式证明入口见 [Staircase](../../lean/analysis/EpsNetsAnalysis/Transversals/Staircase/) 与[逐项说明](../../docs/results.md#r11u)。

第 16 章的[共同首项证明](chapters/16-limit.tex)给出单源、有向全图和无向全图三种覆盖 LP 间隙的双边估计。对应的 Lean 入口为 [common 和 unrestricted](../../lean/analysis/EpsNetsAnalysis/Transversals/Result16/Statement.lean)。[uniform_both](../../lean/analysis/EpsNetsAnalysis/Transversals/Window16/Limit.lean) 在同一组恰好 N 个整数站点上实现三种预算版下界，坐标的绝对值至多 N^285。取 w = κ(d) 得三种无预算下界。

若不指定总点数，[单源精度推论](../../lean/analysis/EpsNetsAnalysis/Transversals/Budget16/Indexed.lean)在固定相对损失 δ 下只需每坐标 O_δ(d) 位。[预算界](../../lean/analysis/EpsNetsAnalysis/Transversals/Budget16/Upper.lean)覆盖所有 d ≥ 1 和实数 w ≥ 2。[固定阶松弛的比较](../../lean/analysis/EpsNetsAnalysis/Transversals/Bernoulli16/Navigation.lean)给出三种模型在同一组站点上的联合数量级。详见[笔记 111](../../notes/111_navigation_leading_terms.md)和[核验索引](../../docs/results.md#r16)。

[复核清单](checks/replay.tsv) 按快照中相对路径记录本次执行的 Python、C++ 程序及其源文件的 SHA-256。C++ 使用 C++20。清单中的核验对象限于给出的算法及证书。附录 B 给出关键数据与复算公式。

第 7 章先给出六点仿射相关证明与十点坐标，得到 6 至 10 点时 H(N,3) = N−3。在本目录执行 [`python -B checks/verify_small_traces.py`](checks/verify_small_traces.py)，可直接从正文读取十点与十五点坐标，用整数行列式核验两组下界和十五点分数最优值所用的分划。十点表另有 [54 个球的 Lean 证书](../../lean/critical/HuaKongLean/Campaigns/Ball3DEpsNet/Lemmas/FrontierBreakthroughs.lean)。

[十一点定理](../../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/ElevenTheorem.lean)从四维凸独立出发，证明任意三维实点集上 H(N,3) ≤ N−4（N ≥ 11）及 11 至 15 点的五个等式。七个分支的几何赋值与归结均由 Lean 内核检查。首次构建需要 Python 和 Lean 所带的 CaDiCaL，工作区会生成数 GB 的证明缓存。[复算说明](../../lean/analysis/checks/Eleven.md)列出分支规模、命令和证明范围。

第 17 章的[两轮系数核验](checks/verify_terminal.py)从附录 B 的 TeX 源码读取权重。在本目录运行 `python -B checks/verify_terminal.py --lean` 可用有理插值复算 4.90 和 4.88 两轮的 7,828 个 Bernstein 系数上界，并与 Lean 输入逐项比对。[内核证明](../../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/RecordCatalogue.lean)独立展开两轮多项式，在 232 个闭区间上判号。[覆盖费用证明](../../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/RecordTheorem.lean)已从有限点集接通到 4.88。[单源上确界](../../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/RecordExtremum.lean)给出闭区间 33/14 ≤ g₁(ℝ³) ≤ 122/25。[几何证明](../../lean/analysis/EpsNetsAnalysis/Transversals/Proof17/)包括三维 k-集计数、浅层面上界和至多 13 点的独立集估计，4.88 不依赖外部四色定理。一般半空间的 5.99 与凸位置半空间及圆盘的 5.952 另用[四色定理入口](../../lean/analysis/full/check.py)，在 `lean/analysis` 运行 `python -X utf8 -B full/check.py --jobs 3`。三维接吻数和导航预算 K≤12 见[球面证书](../../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/KissBound.lean)。

第 19 章的[原始公式归约图核验](checks/verify_b1_sat.py)独立于历史清单。从本目录运行 `python -B checks/verify_b1_sat.py`，以 K₄ 为源图检查 1,022 个非平凡变量划分、256 个确定性取样的极大独立集切分及相应单位子矩阵。一般证明见[第 19 章](chapters/19-split.tex)。[形式证明](../../lean/analysis/EpsNetsAnalysis/Transversals/Proof19/)区分了有预算判定与无预算优化。早期有限实例与端口数据可在总仓根目录分别用 `python -X utf8 -B -m experiments.exp11_sos_and_moment_embedding` 和 `python -X utf8 -B -m experiments.exp10b_2d_undirected_np_hardness` 复算。

平面无向归约从 [17 份清单](checks/planar-assembly.tex)复算五个模板。运行 `python -B checks/verify_planar_assembly.py --lean ../../lean/analysis/EpsNetsAnalysis/Transversals/Lattice/Tables.lean` 对照 Lean 位图。只解压排版源码时省略 `--lean` 及路径。[点集构造器](checks/planar_construction.py)以整数正交折线图为输入。运行 `python -B checks/verify_planar_drawings.py --full` 逐源复核 K₄ 和立方体图，包括两份全图分数对偶。以上程序只需 Python 3.10 或更新版本的标准库。

[ResearchChecks.lean](checks/ResearchChecks.lean) 集中列出形式声明及公理依赖查询。在研究仓库的 `lean/analysis` 目录使用仓库锁定的工具链构建后，执行 `lake env lean ../../paper/geometric-transversals/checks/ResearchChecks.lean`。如另行解压排版源码，替换为该文件的绝对路径。这份清单保留 123 条公理查询。扩展部分见[逐章对照表](../../lean/analysis/checks/Transversals.md)和[查询清单](../../lean/analysis/checks/Transversals.lean)。在 `lean/analysis` 中依次执行 `lake build EpsNetsAnalysis.Transversals.All` 与 `lake env lean checks/Transversals.lean`。核验边界见附录 C。

### 第 4–6、9、13 章的专项复核

[ProofRoutes.lean](checks/ProofRoutes.lean) 打印关键定义、定理类型和 39 条公理依赖报告。只查这些章节时，在仓库的 `lean/analysis` 目录执行下列命令。

```sh
lake build EpsNetsAnalysis.TwoB.All EpsNetsAnalysis.Transversals.Weak.Maximum EpsNetsAnalysis.Transversals.Dual.Maximum EpsNetsAnalysis.Transversals.Remaining.FreeRatios
lake build EpsNetsAnalysis.Transversals.ChapterSix EpsNetsAnalysis.Transversals.Profile.Threshold EpsNetsAnalysis.Transversals.Treetop.Tetra
lake env lean ../../paper/geometric-transversals/checks/ProofRoutes.lean
```

逐项检查公理依赖是否限于 `propext`、`Classical.choice`、`Quot.sound`。定理所带的前提需另读类型和定义。下列几处可直接对照[附录 C](chapters/formal.tex)。

- [引理 4.2](chapters/04-cubic.tex#L93) 的列大小为 r，度数上限为 2 的 r 次方。对照 `TwoB.Dense` 的 `cap`、`total` 和 `TwoB.avg_miss`。[第 5 章](chapters/05-bucket.tex) 的重赋权、五项交替排除及修补分别见 `Strategy.integral`、`no_exclusive_five`、`Layer.guards`。
- [第 6 章](chapters/06-rectangles.tex#L64) 从 `W.covers_pair` 检查每个相交对的计费方向。从 `W.plan_exists` 检查 `W.due_limit` 和 `W.expected_contacts` 所需的分配方案，再对照 `chapter_six` 的结论。
- [引理 9.2](chapters/09-switch.tex#L27) 先固定交换表，稀疏版还固定保留集。两条 `switch_estimate` 的量词和 `Switch.tableSum` 的求和范围可直接核对。[同时成立的论证](chapters/09-switch.tex#L143)使用 Azuma 不等式，Lean 使用指数矩。具体几何族的前提由 `Profile/Family.lean` 验证。
- [定理 13.2](chapters/13-facets.tex#L22) 的书面构造处理任意首处分歧。Lean 只要求两个地址恰有一位不同，采用独立的尺度和取整证明，得到相同的渐近首项与对数位长。

在本目录运行 [`python -B checks/verify_tree_scale.py`](checks/verify_tree_scale.py)，可用 Python 3.10 以上的标准库复算第 13 章三棵有限树。取 (k, m) 为 (2, 3)、(3, 2)、(3, 3)，按正文取 M = k + m 和层尺度，有限算例取 λ = (k m^H)⁻⁵¹²。程序核对公分母、四点仿射独立性、1,528 次球面等式及 27,593 次严格球外比较。任意树深的余项界、一般位置扰动和位长由正文另证。

### 其他结论的复核范围

第 5 章在同一定理中给出轴比种数、跨度和中心线数的联合依赖。第 7 章分别给出 135 点指定表与全体球的最优值 61 和 87、两套七元三列坐标下分别恰有 45 和 46 条可实现查询，以及十六点的必要条件。第 17 章的欧氏上界 4.88 使用剩余列的 4.90 估计。整数最优为 3 时，线段深度证明给出严格小于 2.737482979943 的上界。一般三维精确间隙仍未知。各结论的形式证明范围见[新增声明对照](../../lean/analysis/checks/Transversals.md#补充结论与复核范围)。

第 19 章区分了二维无向导航的有限模块算例、允许平局的强 NP 完全性和近似算法。当前欧氏算法在至少两个互异点时逐例严格小于 408/263。[较早的欧氏平面形式证明](../../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/JointPlane.lean)证明固定比值 19899/12569 和 68/43 加任意正误差。[双曲平面算法](../../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/DiskFinal.lean)通过整数势、带权局部覆盖与强制边计数得到 5/3。两条构造均允许距离并列，详见[联合选边](chapters/19-exchanges.tex)。

第 10 章的三维点列在折算后的对数幂窗口上达到紧阶。第 11 章区分任意样本、低秩支撑和指定乘积表。第 12 章给出对偶矩形任意整数窗口的套数紧阶。椭圆、抛物柱面球与圆柱面球的套数发散下界带精度假设。不限位数时，圆柱面构造给出固定比例上界。自由三维的全门槛问题仍见[开放问题表](../../docs/frontiers.md#c1)。
