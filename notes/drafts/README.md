# 内部研读稿

[研究笔记](../README.md) · [笔记 55 的逐页导读](../55_research_review_guide.md) · [现行专著](../../paper/geometric-transversals/README.md)

这四份研读稿保留了早期常数、证明顺序和页码。引用当前结论前，请对照[结果表](../../docs/results.md)中的假设和范围。

| 主题 | 研读稿 | 源码 |
| --- | --- | --- |
| 三维球与半空间强网 | [PDF](pdf/strong-nets.pdf) | [TeX](strong-nets.tex) |
| 三维单位球与凸体平移 | [PDF](pdf/congruent-balls.pdf) | [TeX](congruent-balls.tex) |
| 欧氏导航图 | [PDF](pdf/euclidean-navigation.pdf) | [TeX](euclidean-navigation.tex) |
| 平面矩形穿刺 | [PDF](pdf/rectangle-piercing.pdf) | [TeX](rectangle-piercing.tex) |

需要重建时，安装 pdfLaTeX、reportlab 和 pypdf，运行 `python build_reviews.py`。中间文件写入 `build/`，成稿写入 `pdf/`。
