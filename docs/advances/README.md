# 12 月 30 日研究增补

[首页](../../README.md) · [17 组问题](../frontiers.md) · [几何导读](../geometry-frontiers.md) · [证据与复算](../../experiments/frontiers_20261230/README.md) · [English](#english)

本页按原题号整理截至 2026 年 12 月 30 日已收录的研究材料。先看结论的适用范围，再按档案号查证明、数据和勘误。研究稿以主仓为准，沿用 v5 的问题定义。原书的 [247 项断言](../results.md)、编号和出版文件保持原样。

## 哪些问题有了新答案

| 原题 | 可直接使用的研究结论 | 还须区分什么 |
|---|---|---|
| [A2　原作图的两种最优值](navigation.md#a2) | 原尺度 60,000，同点数、距离全异的一个微扰同时保留整数与 LP 最优值 | 特定模板。无交版另问 |
| [A3　按内点数精确求解](navigation.md#a3) | 一般位置平面点，无交严格导航可用 $2^{O(k)} n^{O(1)}$ 有理运算求解 | 有理价格。精确欧氏长度另有位复杂性问题 |
| [A4　三维三选间隙](navigation.md#a4) | $G_3=3(1-\delta_\downarrow)$。两条投影直线子类的深度下确界为 $1/3$ | 一般 $\delta_\downarrow$ 的数值未定，旧下界 $33/14$ 保留 |
| [B5　自由放置的团需求](complexity.md#b5) | 禁原顶点间直连，$t$ 个付费匹配对的团容量恰为 $2t$ | 实际极点图须平面。一般需求图与规定环序另列 |
| [C1、C3　共同样本](samples.md#c1) | 固定多项式窗口，允许改变正常数时，常数套样本、单套样本和有界有理点列前缀的存在性等价 | 三维自由球。第一套满足假设的样本仍待构造 |
| [C2　七方程一阶矩](samples.md#c2) | 平均残差 $O(\gamma^{3/2})$ 下保留逆 Ackermann 界 | 移动二次方程取原书归一化。十方程的一般端点仍开放 |
| [C4　七点、八点](ellipses.md#c4) | 七点临界商等于原书三参数族极限 $g_\circ$，约 2.3655008384385，不取到。八点为 $10\le g_8^*<39.80147061$ | 共轴双度量严格点对。向上舍入的搜索参数不是下界 |
| [C5　十六点](finite.md#c5) | 一套整数样本的 120 种双点替换已排除 119 种，余原标号 4、15 | 自由 $H(16,3)$ 仍为 11 或 12 |
| [C7　七元三列](finite.md#c7) | 21 个有理点同时实现全部 49 个指定三点球迹。另有分母十万的短证书 | 自由放置，允许额外球迹 |
| [C7　三次包络](finite.md#cubics) | 等距指定采样反例最少六字母。抽象 26、27 字母极值为 133、139 | 整轴三次实现下界分别为 132、138。每行还差一次 |

## 其余方向和勘误

- [A1](navigation.md#a1) 给出混合噪声下的精确测距次数分界，以及固定容量束搜索的路径、结果与工作量。[A5](navigation.md#a5) 给出两部关联的维数跳变与八维小整数样本。
- [B2](complexity.md#b2) 分开高围长样本上的给定覆盖结构、存在性和扩展支线。N0190 订正 KEEP 精确可行性的适用范围。B1、B3、B4 没有据此新增一般结论。
- [C6](samples.md#c6) 分开四维内接近邻接构造与五维单纯形刻面的辅助点集。五维一般构造仍允许出现单纯形刻面。
- [A4 的基线](navigation.md#a4) 以 A0597、A0666 的订正为准。[B5 编号 77](complexity.md#b5) 按 A0406、A0411、A0449 顺序读。[C5 的短候选表](finite.md#c5) 同读 A0947、A0955 和 A0957，保留两个十五点限制都没有安全五点集的前提。

## 如何查证

**直接证书**可以从列出的坐标、整数多项式或正权线性组合独立判断。**计算机辅助证明**还须阅读覆盖全部情形的论证，如 C4 的解析下降和 C5 的区域衔接。**一般定理中的有限核验**检查局部恒等式、实例或实现，证明的其余部分以对应研究稿为依据。正文按此区分，未对全部研究稿做逐行独立审稿或形式化。

[批次目录](../../experiments/frontiers_20261230/batches.tsv)按首次收录顺序编号。A0001–A0984 为 A、B、C 的综合材料，O0001–O0007 为 B2 原题，N0001–N0426 为 B2 扩展支线，I0001–I0012 为历史索引。共 1,417 组研究材料和 12 组索引，多题合批只计一次。原目录中的时间标签有重复和超出自然时钟范围的写法，查证以批号与完整提交哈希为准。

本次比较基线为 `ffb481ed7a2e`，来源固定在 `bbd95e7dc7c0`。[快照清单](../../experiments/frontiers_20261230/snapshot.json)提供完整标识与文件摘要。主仓内含证明和数据，不需要切换分支。三份旧 README 仅作为历史原文入包。用 [sources.py](../../experiments/frontiers_20261230/sources.py) 可按问题号筛选，按批次列出、查看或导出资料。

<a id="english"></a>
## Research supplement of 30 December 2026

The [navigation notes](navigation.md) record simultaneous preservation of the integral and LP optima on the original planar templates, an interior-parameter algorithm, and the weighted downward-depth equivalence. The [complexity notes](complexity.md) distinguish existence results for regular incidence structures from decision procedures. The planar clique result assumes no direct links between old vertices.

The [sample notes](samples.md) state the free-ball window equivalence and the seven-equation moment bound. The [ellipse notes](ellipses.md) trace the seven-site infimum to the limiting three-parameter family. The [finite certificates](finite.md) cover all 49 free roster requests, document the remaining two-site deletion case for one fixed stock, and separate sampled winners from whole-axis cubic envelopes. These are post-v5 research results. The published statement list is unchanged. [Offline verification instructions](../../experiments/frontiers_20261230/README.md) identify which finite calculations were rerun and which conclusions also require written proofs.
