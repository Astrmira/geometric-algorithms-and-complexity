# 内接四维多胞体的刻面横截数与三维 Delaunay 四面体

[具名预印本](main.pdf) · [独立 TeX 源码](main.tex) · [投稿字段](submission-fields.txt)

主定理给出同一组顶点上的两种构造。命中全部三维 Delaunay 四面体或全部内接四维单纯多胞体刻面，最坏情形都要选取几乎所有顶点。本文还给出五维及以上的定量界，并单独研究禁止单纯形刻面的情形。

## 构建

从总仓根目录运行以下命令，需要 Python 3.10 及以上版本和带 TikZ 的 pdfLaTeX。

```sh
python -B paper/facet-transversals/build.py
```

脚本从工作区收集论文、验证程序和所需 Lean 模块，在本目录生成仅供本地使用的 `facet-transversals-arxiv.zip`，解包后编译具名稿。只生成源码包时可加 `--archive-only`。ZIP 根目录的 `main.tex` 是编译入口，图由 TikZ 绘制，参考文献内嵌。投稿字段单独保存，修改题名、作者、摘要或页数后需同步核对。

## 复核范围

| 论文 | 研究记录 |
|---|---|
| 定理 1 的定量构造及坐标位数 | [104](../../notes/104_pair_branch_tetrahedra.md) |
| 三维和四维定性结论的独立二叉构造 | [105](../../notes/105_formal_branch_tetrahedra.md) · [Lean 公理检查输出](lean-audit.txt) |
| 定理 2 的高维估计 | [107](../../notes/107_polynomial_facet_decay.md) |
| 定理 3 与附录 A 的无单纯形刻面构造 | [106](../../notes/106_no_simplex_facets.md) |

将投稿包解压到空目录，在 `anc/` 下按[附件说明](supplement.md)重跑。Lean 4.36.0 证明定性存在性。给定顶点数时的收敛速度、位数、指定边界和高维结果使用文中的数学证明。Python 程序验证四个有限实例的严格空球条件。
