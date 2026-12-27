# 论文目录

[总仓](../README.md) · [证据表](../docs/results.md) · [版本与引用](../docs/citation.md) · [发布前的重叠核对](../docs/publication-scope.md)

## 专著 v5 · [Zenodo 归档](https://doi.org/10.5281/zenodo.25692010)

**[Geometric Transversals across Scales](geometric-transversals/geometric-transversals.pdf)**\
*Strong ε-Nets, Polytope Facets, and Navigable Graphs*

Xu Cao · Wenxuan Xiao · Wenrui Zhao

[解决了哪些问题](geometric-transversals/resolutions.tex) · [主文件](geometric-transversals/geometric-transversals.tex) · [展开原位推导](geometric-transversals/geometric-transversals-expanded.tex) · [复编](geometric-transversals/README.md) · [固定版本证据包与复算](../docs/proof-sources.md) · [纯文本摘要](geometric-transversals/abstract.txt) · [逐章形式化](../lean/analysis/checks/Transversals.md)

第 1–6 章讨论强网、包络与穿刺。第 7–12 章区分有限实例、单门槛极值、共同样本与坐标精度。第 11 章在[移动二次方程](geometric-transversals/chapters/11-uniform.tex)中给出逐点锐分档，用[配对投影](geometric-transversals/chapters/11-paired.tex)处理数值秩和三维球平方距离间隔，另列[平均残差下的增长阶](geometric-transversals/chapters/11-mean-powers.tex)。第 13–14 章研究空球和刻面。第 15–19 章回到导航覆盖、松弛和预算判定。附录 A 给出独立的奇偶模型，附录 B–D 依次列出复算、形式声明及原始推导。

查看[手册第 2 问的上下界](../docs/results.md#r06p)与[主幂判据](../docs/results.md#r06dx)、[第 7 问的切割定理](../docs/results.md#r17z)及[定理 19.5 的严格一般位置构造](../docs/results.md#r19cp)，可直接使用[当前双版页码](../docs/pages.tsv)。[协作资料与复算](../experiments/geometry_20261224/README.md)区分已经入书的定理、独立程序与早期附件。

## 分篇对照

以下记录的是仓库内的成文情况。公开版本单列可验证的出处。目录中有具名 PDF 或投稿字段，不据此推断已投稿、获接收或已公开。

| 分篇与文件 | 与总稿相交的部分 | 复核时要区分 |
|---|---|---|
| [三维球与轴平行椭圆](arxiv/preview.pdf) · [源文件与打包](arxiv/README.md) | 1、2、7 章。原始强网的阶及有限证书 | 总稿第 1 章证明对数阶，第 2 章处理等半径限制，第 7 章给出独立的三点球迹证明。精确首项见第 9 章。[分仓](https://github.com/Astrmira/strong-epsilon-nets-3d-balls)有自己的导出清单。 |
| [半空间与球的准确首项](strong-net-asymptotics/main.pdf) · [源码](strong-net-asymptotics/main.tex) · [说明](strong-net-asymptotics/README.md) | 3、8、9 章。维数、点数和门槛一起变化时的估计 | 阶、首项、临界区间的一致误差和同时实现不同。首项下界的完整形式化仍有缺口。 |
| [三次多项式包络与椭圆](ellipse-nets/main.pdf) · [源码](ellipse-nets/main.tex) · [说明](ellipse-nets/README.md) | 4、5 章的全轴包络及固定区间结果。仓库总稿结语还引用了可变区间结论 | 固定区间、完整可变区间、有限比值集是三个对象。[129](../notes/129_uniform_ellipse_aspect_bound.md) 至 [131](../notes/131_ellipse_aspect_review.md) 属于可变区间的另行整理。 |
| [内接四维多胞体与空四面体](facet-transversals/main.pdf) · [源码](facet-transversals/main.tex) · [说明](facet-transversals/README.md) | 13、14 章。任意精度、指定点数和高维推广 | 需要分别核对单纯性、指定边界、位数、收敛速度及禁止单纯形刻面的维数。 |
| [欧氏导航的 LP 间隙](navigation-lp/main.pdf) · [源码](navigation-lp/main.tex) · [说明](navigation-lp/README.md) | 15–17 章，尤其第 16 章的单源、有向与无向首项 | 联合构造、一般位置和七点例子的证据不同。高维首项不能替代三维的精确常数。 |

## 历史文件

- [早期导航稿](manuscript.tex)保留公式和装配探索。引用精确次数时以[第 18 章的模型](geometric-transversals/chapters/18-rank.tex)为准。平面无向困难性引用[定理 19.5](geometric-transversals/chapters/19-hardness.tex#L127)。早期稿的单列拼接论证已由[按活跃端点分摊费用的证明](../notes/137_planar_undirected_half_charges.md)取代。
- [匿名稿](focs26_3d_balls_eps_nets.tex)与[具名投稿资料](arxiv/)分开维护。发表记录按实际的公开标识核对。
- [内部研读稿及源码](../notes/drafts/)和[早期 PDF](../notes/drafts/pdf/)供回溯使用。先核对其中的常数、量词和版本，再考虑引用。
- [Conway 等人的论文原件](references/2507.13296.pdf)供[笔记 01](../notes/01_conway_theorem9_anatomy.md)核对出处。第三方文献单独保存在 `references/`。
