# Geometric Transversals across Scales

**Research** · 工作区修订于 2026-12-15

*Strong ε-Nets, Polytope Facets, and Navigable Graphs*

Xu Cao · Wenxuan Xiao · Wenrui Zhao

本目录保存工作区总稿。引用结果请先查[逐项证据](../../docs/results.md)和[量词范围](../../lean/analysis/checks/Transversals.md)。[Zenodo 归档版](../../publications/zenodo/README.md)从锁定快照另行编译，按版本标明结语、来源链接和收录范围。工作区 PDF 仍含后续分篇的材料。

## 编译

[下载总版 PDF](geometric-transversals.pdf)。从本目录执行 `tectonic geometric-transversals.tex` 即可生成整篇 PDF。Tectonic 第一次运行时需要下载 TeX 资源。依赖已缓存的环境可执行 `tectonic --only-cached geometric-transversals.tex`。排版使用 XeTeX、Linux Libertine、Linux Biolinum 和 Latin Modern Mono。两幅向量图及参考文献已随源码提供，无须单独运行 BibTeX、Lean 或实验脚本。

主文件为 [geometric-transversals.tex](geometric-transversals.tex)。[front.tex](front.tex) 保存作者与摘要。摘要后、目录前的 [What Has Been Resolved?](resolutions.tex) 按原题编号列出答案与证明位置，并说明仍然开放的情形。[introduction.tex](introduction.tex) 是导论，[chapters](chapters/) 按章收录正文与附录，[closing.tex](closing.tex) 汇总开放问题。[abstract.txt](abstract.txt) 另存适合元数据字段的无 TeX 纯文本。

## 研究资料及核验

历史笔记和前期算例见 [Zenodo 首版研究档案](https://doi.org/10.5281/zenodo.25147506)。该记录的首版不包含本部总稿。附录 D 按章提供笔记编号。附录 D 的历史笔记及复算清单对应快照 `63bdad7`。第 5、7、11、15 至 19 章和附录 A 的修订及新增 Lean 证明随工作区总稿提供。附录 D 末节的[后续材料](https://github.com/Astrmira/geometric-algorithms-and-complexity/tree/36a22b972e96ab72e4144b2390c0296269662dea20df85afb251968dcda649fd/experiments/frontier_followup)锁定于独立研究分支的提交 36a22b9，另有直接针对原始 3-SAT 图的行列表达推论。可变轴比的后续结果见仓库笔记 129 和 130。

第 16 章的[共同首项证明](chapters/16-limit.tex)给出单源、有向全图和无向全图三种覆盖 LP 间隙的双边估计。对应的 Lean 入口为 [common 和 unrestricted](../../lean/analysis/EpsNetsAnalysis/Transversals/Result16/Statement.lean)。[uniform_both](../../lean/analysis/EpsNetsAnalysis/Transversals/Window16/Limit.lean) 在同一组恰好 N 个整数站点上实现三种预算版下界，坐标的绝对值至多 N^285。取 w = κ(d) 得三种无预算下界。

若不指定总点数，[单源精度推论](../../lean/analysis/EpsNetsAnalysis/Transversals/Budget16/Indexed.lean)在固定相对损失 δ 下只需每坐标 O_δ(d) 位。[预算界](../../lean/analysis/EpsNetsAnalysis/Transversals/Budget16/Upper.lean)覆盖所有 d ≥ 1 和实数 w ≥ 2。[固定阶松弛的比较](../../lean/analysis/EpsNetsAnalysis/Transversals/Bernoulli16/Navigation.lean)给出三种模型在同一组站点上的联合数量级。详见[笔记 111](../../notes/111_navigation_leading_terms.md)和[核验索引](../../docs/results.md#r16)。

[复核清单](checks/replay.tsv) 按快照中相对路径记录本次执行的 Python、C++ 程序及其源文件的 SHA-256。C++ 使用 C++20。清单中的核验对象限于给出的算法及证书。附录 B 给出关键数据与复算公式。

第 7 章先给出六点仿射相关证明与十点坐标，得到 6 至 10 点时 H(N,3) = N−3。在本目录执行 [`python -B checks/verify_small_traces.py`](checks/verify_small_traces.py)，可直接从正文读取十点与十五点坐标，用整数行列式核验两组下界和十五点分数最优值所用的分划。十点表另有 [54 个球的 Lean 证书](../../lean/critical/HuaKongLean/Campaigns/Ball3DEpsNet/Lemmas/FrontierBreakthroughs.lean)。

[十一点定理](../../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/ElevenTheorem.lean)从四维凸独立出发，证明任意三维实点集上 H(N,3) ≤ N−4（N ≥ 11）及 11 至 15 点的五个等式。七个分支的几何赋值与归结均由 Lean 内核检查。首次构建需要 Python 和 Lean 所带的 CaDiCaL，工作区会生成数 GB 的证明缓存。[复算说明](../../lean/analysis/checks/Eleven.md)列出分支规模、命令和证明范围。

第 17 章的[两轮系数核验](checks/verify_terminal.py)从附录 B 的 TeX 源码读取权重。在本目录运行 `python -B checks/verify_terminal.py --lean` 可用有理插值复算 4.90 和 4.88 两轮的 7,828 个 Bernstein 系数上界，并与 Lean 输入逐项比对。[内核证明](../../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/RecordCatalogue.lean)独立展开两轮多项式，在 232 个闭区间上判号。[覆盖费用证明](../../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/RecordTheorem.lean)已从有限点集接通到 4.88。[单源上确界](../../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/RecordExtremum.lean)给出闭区间 33/14 ≤ g₁(ℝ³) ≤ 122/25。三维 k-集计数公式、Welzl 浅层面上界与凸多面体边图四色性作为三条独立的经典前提保留，详见附录 C。三维接吻数和导航预算 K≤12 见[球面证书](../../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/KissBound.lean)。

第 19 章的[原始公式归约图核验](checks/verify_b1_sat.py)独立于历史清单。从本目录运行 `python -B checks/verify_b1_sat.py`，以 K₄ 为源图检查 1,022 个非平凡变量划分、256 个确定性取样的极大独立集切分及相应单位子矩阵。一般证明见[第 19 章](chapters/19-split.tex)。

[ResearchChecks.lean](checks/ResearchChecks.lean) 集中列出形式声明及公理依赖查询。在研究仓库的 `lean/analysis` 目录使用仓库锁定的工具链构建后，执行 `lake env lean ../../paper/geometric-transversals/checks/ResearchChecks.lean`。如另行解压排版源码，替换为该文件的绝对路径。这份清单保留 123 条公理查询。扩展部分见[逐章对照表](../../lean/analysis/checks/Transversals.md)和[查询清单](../../lean/analysis/checks/Transversals.lean)。在 `lean/analysis` 中依次执行 `lake build EpsNetsAnalysis.Transversals.All` 与 `lake env lean checks/Transversals.lean`。核验边界见附录 C。

第 5 章给出自由选择至多 s 种轴比的最坏阶。第 7 章区分 135 点指定三点表的 61 和指定样本全体球的 87，另给出三列 15 点的完整 Lean 见证。第 17 章把欧氏上界由 4.90 改到 4.88，旧的 4.90 用于剩余列。前述数字的证明范围请按[新增声明对照](../../lean/analysis/checks/Transversals.md#补充结论与复核范围)逐项核对。

第 19 章区分了二维无向导航的有限模块算例、以一致拼接为前提的归约，以及不依赖该前提的近似算法。[欧氏平面算法](../../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/JointPlane.lean)证明固定比值 19899/12569 和 68/43 加任意正误差。[双曲平面算法](../../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/DiskFinal.lean)通过整数势、带权局部覆盖与强制边计数得到 5/3。两条构造均允许距离并列，详见[联合选边](chapters/19-exchanges.tex)。

第 12 章对三维球的多门槛限制带支撑和精度假设。
