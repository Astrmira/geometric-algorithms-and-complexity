# Geometric Transversals across Scales

**Research** · 工作区修订于 2026-12-15

*Strong ε-Nets, Polytope Facets, and Navigable Graphs*

Xu Cao · Wenxuan Xiao · Wenrui Zhao

本目录保存工作区总稿。引用结果请先查[逐项证据](../../docs/results.md)和[量词范围](../../lean/analysis/checks/Transversals.md)。[Zenodo 归档版](../../publications/zenodo/README.md)从锁定快照另行编译，按版本标明结语、来源链接和收录范围。工作区 PDF 仍含后续分篇的材料。

## 编译

[下载总版 PDF](geometric-transversals.pdf)。从本目录执行 `tectonic geometric-transversals.tex` 即可生成整篇 PDF。Tectonic 第一次运行时需要下载 TeX 资源。依赖已缓存的环境可执行 `tectonic --only-cached geometric-transversals.tex`。排版使用 XeTeX、Linux Libertine、Linux Biolinum 和 Latin Modern Mono。两幅向量图及参考文献已随源码提供，无须单独运行 BibTeX、Lean 或实验脚本。

主文件为 [geometric-transversals.tex](geometric-transversals.tex)。[front.tex](front.tex) 保存作者与摘要。摘要后、目录前的 [What Has Been Resolved?](resolutions.tex) 按原题编号列出答案与证明位置，并说明仍然开放的情形。[introduction.tex](introduction.tex) 是导论，[chapters](chapters/) 按章收录正文与附录，[closing.tex](closing.tex) 汇总开放问题。[abstract.txt](abstract.txt) 另存适合元数据字段的无 TeX 纯文本。

[下载完整证明展开版 PDF](geometric-transversals-expanded.pdf)。展开版与主稿共用 19 章和四个附录，长推导紧跟对应定理。要从[展开版入口](geometric-transversals-expanded.tex)重新编译，在同一目录运行 `tectonic geometric-transversals-expanded.tex`。两个入口的页码和部分后续引理编号会变化，引用时优先用[证据表](../../docs/results.md)中的标签和实际版本。默认 PDF 保留主要估计、假设、证明思路和指向详细计算的链接。

## 研究资料及核验

历史笔记和前期算例见 [Zenodo 首版研究档案](https://doi.org/10.5281/zenodo.25147506)。该记录的首版不包含本部总稿。附录 D 按章提供笔记编号。附录 D 的历史笔记及复算清单对应快照 `63bdad7`。附录 D 末节还区分两次核对的原始文件版本 `36a22b9` 和 `26239bc`。后者在[离线证据包](checks/followup-26239bc.zip)中保留原始字节。主文采用复核后的陈述和证明。新增计算及分段重放方法见[推导与复算范围](../../docs/proof-sources.md)。

第 16 章的[共同首项证明](chapters/16-limit.tex)给出单源、有向全图和无向全图三种覆盖 LP 间隙的双边估计。对应的 Lean 入口为 [common 和 unrestricted](../../lean/analysis/EpsNetsAnalysis/Transversals/Result16/Statement.lean)。[uniform_both](../../lean/analysis/EpsNetsAnalysis/Transversals/Window16/Limit.lean) 在同一组恰好 N 个整数站点上实现三种预算版下界，坐标的绝对值至多 N^285。取 w = κ(d) 得三种无预算下界。

若不指定总点数，[单源精度推论](../../lean/analysis/EpsNetsAnalysis/Transversals/Budget16/Indexed.lean)在固定相对损失 δ 下只需每坐标 O_δ(d) 位。[预算界](../../lean/analysis/EpsNetsAnalysis/Transversals/Budget16/Upper.lean)覆盖所有 d ≥ 1 和实数 w ≥ 2。[固定阶松弛的比较](../../lean/analysis/EpsNetsAnalysis/Transversals/Bernoulli16/Navigation.lean)给出三种模型在同一组站点上的联合数量级。详见[笔记 111](../../notes/111_navigation_leading_terms.md)和[核验索引](../../docs/results.md#r16)。

[复核清单](checks/replay.tsv) 按快照中相对路径记录本次执行的 Python、C++ 程序及其源文件的 SHA-256。C++ 使用 C++20。清单中的核验对象限于给出的算法及证书。附录 B 给出关键数据与复算公式。

第 7 章先给出六点仿射相关证明与十点坐标，得到 6 至 10 点时 H(N,3) = N−3。在本目录执行 [`python -B checks/verify_small_traces.py`](checks/verify_small_traces.py)，可直接从正文读取十点与十五点坐标，用整数行列式核验两组下界和十五点分数最优值所用的分划。十点表另有 [54 个球的 Lean 证书](../../lean/critical/HuaKongLean/Campaigns/Ball3DEpsNet/Lemmas/FrontierBreakthroughs.lean)。

[十一点定理](../../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/ElevenTheorem.lean)从四维凸独立出发，证明任意三维实点集上 H(N,3) ≤ N−4（N ≥ 11）及 11 至 15 点的五个等式。七个分支的几何赋值与归结均由 Lean 内核检查。首次构建需要 Python 和 Lean 所带的 CaDiCaL，工作区会生成数 GB 的证明缓存。[复算说明](../../lean/analysis/checks/Eleven.md)列出分支规模、命令和证明范围。

第 17 章的[两轮系数核验](checks/verify_terminal.py)从附录 B 的 TeX 源码读取权重。在本目录运行 `python -B checks/verify_terminal.py --lean` 可用有理插值复算 4.90 和 4.88 两轮的 7,828 个 Bernstein 系数上界，并与 Lean 输入逐项比对。[内核证明](../../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/RecordCatalogue.lean)独立展开两轮多项式，在 232 个闭区间上判号。[覆盖费用证明](../../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/RecordTheorem.lean)已从有限点集接通到 4.88。[单源上确界](../../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/RecordExtremum.lean)给出闭区间 33/14 ≤ g₁(ℝ³) ≤ 122/25。[几何证明](../../lean/analysis/EpsNetsAnalysis/Transversals/Proof17/)包括三维 k-集计数、浅层面上界和至多 13 点的独立集估计，4.88 不依赖外部四色定理。一般半空间的 5.99 与凸位置半空间及圆盘的 5.952 另用[四色定理入口](../../lean/analysis/full/check.py)，在 `lean/analysis` 运行 `python -X utf8 -B full/check.py --jobs 3`。三维接吻数和导航预算 K≤12 见[球面证书](../../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/KissBound.lean)。

第 19 章的[原始公式归约图核验](checks/verify_b1_sat.py)独立于历史清单。从本目录运行 `python -B checks/verify_b1_sat.py`，以 K₄ 为源图检查 1,022 个非平凡变量划分、256 个确定性取样的极大独立集切分及相应单位子矩阵。一般证明见[第 19 章](chapters/19-split.tex)。[形式证明](../../lean/analysis/EpsNetsAnalysis/Transversals/Proof19/)区分了有预算判定与无预算优化。平面无向归约仍以装配条件为前提。有限实例与端口数据可在总仓根目录分别用 `python -X utf8 -B -m experiments.exp11_sos_and_moment_embedding` 和 `python -X utf8 -B -m experiments.exp10b_2d_undirected_np_hardness` 复算。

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

第 5 章在同一定理中给出轴比种数、跨度和中心线数的联合依赖。第 7 章分别给出 135 点指定表与全体球的最优值 61 和 87、七元三列坐标下恰有 45 条可实现查询，以及十六点的必要条件。第 17 章的欧氏上界 4.88 使用剩余列的 4.90 估计。整数最优为 3 时，线段深度证明进一步给出 2.76954。一般三维精确间隙仍未知。各结论的形式证明范围见[新增声明对照](../../lean/analysis/checks/Transversals.md#补充结论与复核范围)。

第 19 章区分了二维无向导航的有限模块算例、以一致拼接为前提的归约，以及不依赖该前提的近似算法。[欧氏平面算法](../../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/JointPlane.lean)证明固定比值 19899/12569 和 68/43 加任意正误差。[双曲平面算法](../../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/DiskFinal.lean)通过整数势、带权局部覆盖与强制边计数得到 5/3。两条构造均允许距离并列，详见[联合选边](chapters/19-exchanges.tex)。

第 10 章的三维点列在折算后的对数幂窗口上达到紧阶。第 11 章区分任意样本、低秩支撑和指定乘积表。第 12 章给出对偶矩形任意整数窗口的套数紧阶。椭圆与抛物柱面球的套数发散下界带精度假设。不限位数时，圆柱面构造给出固定比例上界。自由三维的全门槛问题仍见[开放问题表](../../docs/frontiers.md#c1)。
