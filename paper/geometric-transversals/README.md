# Geometric Transversals across Scales

**Research** · 2026-12-13

*Strong ε-Nets, Polytope Facets, and Navigable Graphs*

Xu Cao · Wenxuan Xiao · Wenrui Zhao

## 编译

[下载总版 PDF](geometric-transversals.pdf)。从本目录执行 `tectonic geometric-transversals.tex` 即可生成整篇 PDF。Tectonic 第一次运行时需要下载 TeX 资源。依赖已缓存的环境可执行 `tectonic --only-cached geometric-transversals.tex`。排版使用 XeTeX、Linux Libertine、Linux Biolinum 和 Latin Modern Mono。两幅向量图及参考文献已随源码提供，无须单独运行 BibTeX、Lean 或实验脚本。

主文件为 [geometric-transversals.tex](geometric-transversals.tex)。[front.tex](front.tex) 保存作者与摘要，[introduction.tex](introduction.tex) 是导论，[chapters](chapters/) 按章收录正文与附录，[closing.tex](closing.tex) 汇总开放问题。[abstract.txt](abstract.txt) 另存适合元数据字段的无 TeX 纯文本。

## 研究资料及核验

数学源码、算例和证明见 [Zenodo 研究档案](https://doi.org/10.5281/zenodo.25147506)。附录 D 按章提供笔记编号。附录 D 的历史笔记及复算清单对应快照 `63bdad7`。第 15、17、18 章的修订和新增 Lean 证明随本目录所在的提交提供。可变轴比的后续结果见仓库笔记 129 和 130。

[复核清单](checks/replay.tsv) 按快照中相对路径记录本次执行的 Python、C++ 程序及其源文件的 SHA-256。C++ 使用 C++20。清单中的核验对象限于给出的算法及证书。附录 B 给出关键数据与复算公式。

[ResearchChecks.lean](checks/ResearchChecks.lean) 集中列出形式声明及公理依赖查询。在研究仓库的 `lean/analysis` 目录使用仓库锁定的工具链构建后，执行 `lake env lean ../../paper/geometric-transversals/checks/ResearchChecks.lean`。如另行解压排版源码，替换为该文件的绝对路径。这份清单保留 123 条公理查询。扩展部分见[逐章对照表](../../lean/analysis/checks/Transversals.md)和[查询清单](../../lean/analysis/checks/Transversals.lean)。在 `lean/analysis` 中依次执行 `lake build EpsNetsAnalysis.Transversals.All` 与 `lake env lean checks/Transversals.lean`。核验边界见附录 C。

第 19 章区分了二维无向导航的有限模块算例、以一致拼接为前提的归约，以及不依赖该前提的近似算法。第 12 章对三维球的多门槛限制带支撑和精度假设。
