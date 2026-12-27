# 引用和版本

[总仓](../README.md) · [论文目录](../paper/README.md) · [逐项结果](results.md) · [Zenodo 更新说明](../publications/zenodo/README.md)

## 怎样定位一个结论

| 引用对象 | 稳定入口 | 附加定位 |
|---|---|---|
| 专著第五版，2026-12-27 | [10.5281/zenodo.25692010](https://doi.org/10.5281/zenodo.25692010) | 版本 `v5`，[提交 `10750d1a6392`](https://github.com/Astrmira/geometric-algorithms-and-complexity/tree/10750d1a6392c1c0eb54522399099e4903d53645d5b5697fdd13080c9df41800)。主版 582 页，详版 905 页，参见[247 项断言的双版页码](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/10750d1a6392c1c0eb54522399099e4903d53645d5b5697fdd13080c9df41800/docs/pages.tsv)。 |
| 专著第四版，2026-12-22 | [10.5281/zenodo.25499008](https://doi.org/10.5281/zenodo.25499008) | 版本 `v4`。主版 485 页，完整版 705 页，参见[172 项陈述的页码对照](../publications/zenodo/v4/pages.tsv)。 |
| 专著第三版，2026-12-15 | [10.5281/zenodo.25242533](https://doi.org/10.5281/zenodo.25242533) | 版本 `v3`，取材提交 `d43c0e7`。请注明主版或完整版，参见[两版页码对照](../publications/zenodo/v3/pages.tsv)。 |
| 专著第二版，2026-12-14 | [10.5281/zenodo.25160343](https://doi.org/10.5281/zenodo.25160343) | 版本 `2026-12-14.851f2ad`，171 页正文及当期资料包。 |
| 研究档案的首个版本 | [10.5281/zenodo.25147506](https://doi.org/10.5281/zenodo.25147506) | 版本 `2026-12-13.63bdad7`，在存档内写出笔记号、文件路径、定理号或节号。 |
| 整个研究系列 | [10.5281/zenodo.25147505](https://doi.org/10.5281/zenodo.25147505) | 用于整体介绍。重放特定证明时，另给实际版本的 DOI。 |
| 总稿中三维球与平面椭圆的结论 | [公开问题与答案](../paper/geometric-transversals/resolutions.tex) · [逐项证明](results.md) | 对数阶见第 1 章，等半径限制见第 2 章，固定轴比区间见第 5 章，三点球迹见第 7 章，精确首项见第 9 章。引用时附上实际使用的总稿版本。 |
| 三维球独立分仓 | [公开源码与证明](https://github.com/Astrmira/strong-epsilon-nets-3d-balls/tree/a3db4dce48cebe0335e8d1884f340674ec7fb6493125bfa49e523725cc4797b5) | 按分仓实际版本给出提交号和声明名。 |
| 综合稿与形式证明 | [综合稿目录](../paper/geometric-transversals/README.md) · [Lean 逐章对照](../lean/analysis/checks/Transversals.md) | 找到实际包含该陈述的文件和版本。综合稿来自首版之后，不给综合稿套用首版 DOI。 |

对 115 点例子，可写“Note 43, Theorem 1, second row”，笔记 52 和 `BridgeWitness.fixed_eight` 给出下界，`FiniteScale.one_fifteen` 在同一样本上证明两个最优值及其比。若要引用 $H(N,3)$ 的普遍上界，请定位[第 7 章](../paper/geometric-transversals/chapters/07-eleven.tex)。六点仿射相关给出 $N\ge6$ 时的 $N-3$ 上界，十一点障碍给出 $N\ge11$ 时的 $N-4$ 上界。[整数复算](../paper/geometric-transversals/checks/verify_small_traces.py)核对的是达到这两档上界的有限样本。若引用新版 82m+1 的三维导航构造，应定位第 17 章与 `Cluster.integer`，旧版 47 的证书使用不同数量的辅助点。

## 第五版专著

Xu Cao, Wenxuan Xiao, and Wenrui Zhao. *Geometric Transversals across Scales: Strong ε-Nets, Polytope Facets, and Navigable Graphs*. Version v5. Zenodo, 2026. [DOI](https://doi.org/10.5281/zenodo.25692010)

[主版、详版、索引与源码](../publications/zenodo/v5/README.md)共用第五版 DOI。引用定理时请写明版本、定理编号和所读 PDF 的页码。手册第 7 问见定理 17.4（R17Z），主版第 416 页、详版第 717 页。逆定理导读在两版第 7 页，共同查询分布见定理 12.8（R12CL），主版第 283 页、详版第 528 页。第 2 问的一般紧阶仍未确定。

```bibtex
@misc{cao_xiao_zhao_2026_25692010,
  author = {Cao, Xu and Xiao, Wenxuan and Zhao, Wenrui},
  title = {Geometric Transversals across Scales: Strong {$\varepsilon$}-Nets, Polytope Facets, and Navigable Graphs},
  year = {2026},
  publisher = {Zenodo},
  version = {v5},
  doi = {10.5281/zenodo.25692010},
  url = {https://doi.org/10.5281/zenodo.25692010}
}
```

## 第四版专著

Xu Cao, Wenxuan Xiao, and Wenrui Zhao. *Geometric Transversals across Scales: Strong ε-Nets, Polytope Facets, and Navigable Graphs*. Version v4. Zenodo, 2026. [DOI](https://doi.org/10.5281/zenodo.25499008)

[主版与完整版](../publications/zenodo/v4/README.md)共用这条 DOI。两版均含 19 章和附录 A–D，部分定理的编号和页码不同。以平面无向严格可导航图为例，定理 19.5 在主版印刷第 353 页（PDF 第 360 页），在完整版印刷第 567 页（PDF 第 574 页）。若引用的是计算证书或 Lean 结果，请另附解压后的文件路径与声明名。

引用手册问题时，建议同时给出证据号。第 8 问对应 R10B，主版定理 10.15（PDF 第 161 页）和完整版定理 10.22（PDF 第 245 页）。第 9 问对应 R03N，两版均为定理 3.3（PDF 第 39 页与第 40 页）。前者给出紧阶，后者区分手册原定义下的反例与直接计数假设下的正向结论。第 2、7 问只引用相应部分结果及其条件。

```bibtex
@misc{cao_xiao_zhao_2026_25499008,
  author = {Cao, Xu and Xiao, Wenxuan and Zhao, Wenrui},
  title = {Geometric Transversals across Scales: Strong {$\varepsilon$}-Nets, Polytope Facets, and Navigable Graphs},
  year = {2026},
  publisher = {Zenodo},
  version = {v4},
  doi = {10.5281/zenodo.25499008},
  url = {https://doi.org/10.5281/zenodo.25499008}
}
```

## 第三版专著

Xu Cao, Wenxuan Xiao, and Wenrui Zhao. *Geometric Transversals across Scales: Strong ε-Nets, Polytope Facets, and Navigable Graphs*. Version v3. Zenodo, 2026. [DOI](https://doi.org/10.5281/zenodo.25242533)

[主版与完整版](../publications/zenodo/v3/README.md)共用这条 DOI。两版均含 19 章和附录 A–D，部分定理的编号和页码不同。以平面无向严格可导航图为例，定理 19.5 在主版印刷第 232 页（PDF 第 237 页），在完整版印刷第 381 页（PDF 第 386 页）。若引用的是计算证书或 Lean 结果，请另附解压后的文件路径与声明名。

```bibtex
@misc{cao_xiao_zhao_2026_25242533,
  author = {Cao, Xu and Xiao, Wenxuan and Zhao, Wenrui},
  title = {Geometric Transversals across Scales: Strong {$\varepsilon$}-Nets, Polytope Facets, and Navigable Graphs},
  year = {2026},
  publisher = {Zenodo},
  version = {v3},
  doi = {10.5281/zenodo.25242533},
  url = {https://doi.org/10.5281/zenodo.25242533}
}
```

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

工作区总稿有[正文与详细推导两个入口](proof-sources.md)。建议同时记下取用版本、章节、定理名和[逐项证据编号](results.md)。长证明会改变后续引理和页码。原始计算的提交号只标记其输入，引用加强后的结论时还要指向包含补证的版本。

第五版之后的修订请另附取用的 Git 提交号。各版 DOI 只对应其已归档的文件。

独立稿的题名、作者和版本由该稿决定。对于尚无公开标识的版本，在内部复核时记录提交号、路径与声明名。若后来获得单独标识，引用实际使用的论文或档案版本。首次发布的日期和文件指纹只能说明当时有哪些文本可供核查。
