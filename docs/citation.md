# 引用和版本

[总仓](../README.md) · [论文目录](../paper/README.md) · [逐项结果](results.md) · [Zenodo 更新说明](../publications/zenodo/README.md)

## 怎样定位一个结论

| 引用对象 | 稳定入口 | 附加定位 |
|---|---|---|
| 研究档案的首个版本 | [10.5281/zenodo.25147506](https://doi.org/10.5281/zenodo.25147506) | 版本 `2026-12-13.63bdad7`，在存档内写出笔记号、文件路径、定理号或节号。 |
| 整个研究系列 | [10.5281/zenodo.25147505](https://doi.org/10.5281/zenodo.25147505) | 用于整体介绍。重放特定证明时，另给实际版本的 DOI。 |
| 三维球论文的早期公开稿 | [arXiv:2612.15139v1](https://arxiv.org/abs/2612.15139v1) | 按该版本的题名和节号引用。§7 的三个问题都按原量词解读。 |
| 三维球独立分仓 | [公开源码与证明](https://github.com/Astrmira/strong-epsilon-nets-3d-balls/tree/a3db4dce48cebe0335e8d1884f340674ec7fb6493125bfa49e523725cc4797b5) | 按分仓实际版本给出提交号和声明名。 |
| 综合稿与形式证明 | [综合稿目录](../paper/geometric-transversals/README.md) · [Lean 逐章对照](../lean/analysis/checks/Transversals.md) | 找到实际包含该陈述的文件和版本。综合稿来自首版之后，不给综合稿套用首版 DOI。 |

对 115 点例子，可写“Note 43, Theorem 1, second row”，笔记 52 和 `BridgeWitness.fixed_eight` 给出下界，`FiniteScale.one_fifteen` 在同一样本上证明两个最优值及其比。若要引用 $H(N,3)$ 的普遍上界，应改引笔记 39 的枚举及论证。若引用新版 82m+1 的三维导航构造，应定位第 17 章与 `Cluster.integer`，旧版 47 的证书使用不同数量的辅助点。

## 首版档案

Xu Cao, Wenxuan Xiao, and Wenrui Zhao. *Geometric Algorithms and Complexity: Strong Epsilon-Nets, Navigable Graphs, and Formal Proofs*. Version 2026-12-13.63bdad7. Zenodo, 2026. [DOI](https://doi.org/10.5281/zenodo.25147506)

```bibtex
@misc{cao_xiao_zhao_2026_25147506,
  author = {Cao, Xu and Xiao, Wenxuan and Zhao, Wenrui},
  title = {Geometric Algorithms and Complexity: Strong Epsilon-Nets, Navigable Graphs, and Formal Proofs},
  year = {2026},
  publisher = {Zenodo},
  version = {2026-12-13.63bdad7},
  doi = {10.5281/zenodo.25147506},
  url = {https://doi.org/10.5281/zenodo.25147506}
}
```

首版的[公开元数据](https://zenodo.org/api/records/25147506)和[DataCite 记录](https://api.datacite.org/dois/10.5281/zenodo.25147506)给出作者顺序、单位、版本和许可。首版作者材料的许可为 CC BY 4.0。第三方内容保留原声明，例如 [HuaKongLean 的 Apache 2.0 文本](../lean/critical/LICENSE)。此处的许可说明仅适用于对应档案中的材料。

## 引用后续工作

独立稿的题名、作者和版本由该稿决定。对于尚无公开标识的版本，在内部复核时记录提交号、路径与声明名。若后来获得单独标识，引用实际使用的论文或档案版本。首次发布的日期和文件指纹只能说明当时有哪些文本可供核查。
