# Geometric Algorithms and Complexity

**几何算法与计算复杂性** · Xu Cao · Wenxuan Xiao · Wenrui Zhao

[English](docs/README.en.md) · [专著主版 PDF](paper/geometric-transversals/geometric-transversals.pdf) · [详版 PDF，含离线附件](paper/geometric-transversals/geometric-transversals-expanded.pdf) · [研究导读](docs/README.md) · [结果与证据](docs/results.md) · [引用](docs/citation.md)

**[v5.5 · Illustrated English edition](paper/geometric-transversals/v5.5/README.md)** · [Main text](paper/geometric-transversals/v5.5/geometric-transversals-v5.5.pdf) · [Expanded proofs](paper/geometric-transversals/v5.5/geometric-transversals-v5.5-expanded.pdf)

从向量检索出发，给定一个点集，最少需要多少条边，才能从任意起点沿距离严格下降的路径到达每个目标？固定起点后，每条备选边都能覆盖一组目标。怎样命中这些集合，连接了严格导航、几何横截与组合优化。

**[Geometric Transversals across Scales](paper/geometric-transversals/README.md) · v5**　全书 19 章、四个附录。主版 582 页，详版 905 页。只下载一份时，选详版即可离线阅读完整推导。附录 B、C、D 的三个压缩包收在 PDF 附件面板中，分别提供程序和原始证书、Lean 源码、研究笔记与索引。

## 从数学问题开始

| 问题 | 目前知道什么 | 从哪里读 |
| --- | --- | --- |
| [第 2 问 · 凸集弱网](docs/handbook/problem-2.md) | 平面上下界的主幂仍有差距。严格凹链上的等价判据可用于研究两端。 | [接手与复核](docs/handbook/weak-nets/README.md) · [定理 6.3](paper/geometric-transversals/geometric-transversals.pdf#page=102) · [详证](paper/geometric-transversals/geometric-transversals-expanded.pdf#page=143) · [定理 6.8](paper/geometric-transversals/geometric-transversals.pdf#page=117) |
| [第 7 问 · 单形切割](docs/handbook/problem-7.md) | 每个固定维数 $d\ge3$ 都有满足所求大小界的切割。构造时间另论。 | [定理 17.4](paper/geometric-transversals/geometric-transversals.pdf#page=416) |
| [第 8、9 问 · 频率估计](docs/handbook/README.md) | 绝对近似已有紧阶。相对近似按手册定义有反例，直接计数版有正面结论。 | [绝对近似](docs/results.md#r10b) · [相对近似](docs/results.md#r03n) |
| [严格导航](docs/model.md) | 平面无向边预算即使没有距离平局仍强 NP 完全。 | [定理 19.5](paper/geometric-transversals/geometric-transversals.pdf#page=433) |

[逆定理导读](paper/geometric-transversals/geometric-transversals.pdf#page=7) · [手册九问](docs/handbook/README.md) · [按研究主题读全书](docs/README.md#研究问题与主要结论) · [17 组开放方向](docs/frontiers.md) · [12 月 30 日研究增补与勘误](docs/advances/README.md) · [247 项断言的双版页码](docs/pages.tsv)

## 按用途阅读

- **查证明**　[专著与分篇](paper/README.md) · [逐项结果](docs/results.md) · [研究笔记](notes/README.md) · [按主题查原始推导](notes/research_sources.md)
- **复核结果**　[核验步骤](docs/verification.md) · [实验与复算](experiments/README.md) · [Lean 证明范围](lean/analysis/checks/Transversals.md)
- **继续研究**　[研究规划](docs/monograph-plan.md) · [几何问题](docs/geometry-frontiers.md) · [算法与实验对照](src/README.md) · [功能测试](tests/test_exact_engine.py)

在仓库根目录可[按编号查原件](docs/README.md#按编号查原件)，例如 `python -B -X utf8 docs/catalog.py --find 1818 R06DX H2DP`。

## 版本与引用

[Zenodo v5](https://doi.org/10.5281/zenodo.25692010) · [书稿快照 `10750d1a6392`](https://github.com/Astrmira/geometric-algorithms-and-complexity/tree/10750d1a6392c1c0eb54522399099e4903d53645d5b5697fdd13080c9df41800) · [归档文件与校验值](publications/zenodo/v5/README.md) · [引用格式](docs/citation.md) · [历次归档](https://doi.org/10.5281/zenodo.25147505)

## dot 分支的 B2 研究支线

仅在 dot 分支保留的继续研究与独立复算，见 [B2 研究导读](docs/b2-dot-research.md) · [证明笔记](notes/dot-b2/README.md) · [实验与复算](experiments/b2_dot_20261227/README.md)。这些记录不改变主仓专著及正式断言的范围；通用 NP 准多项式与 BPP 目标仍未解决。
