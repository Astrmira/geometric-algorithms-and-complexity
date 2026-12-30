# 研究导读

[首页](../README.md) · [English](reading.en.md) · [手册九问](handbook/README.md) · [逐项结果](results.md) · [开放问题](frontiers.md) · [研究增补与勘误](advances/README.md) · [核验方法](verification.md) · [版本与引用](#版本与引用)

从[严格导航的定义](model.md)出发，可把固定起点的选边问题写成横截问题。关心某个定理时，请用[双版页码](pages.tsv)中的 PDF 页定位。要追溯它的依据，在[结果表](results.md)按同一编号查找原始推导、复算和形式声明。

[12 月 30 日研究增补](advances/README.md)按原题号整理 v5 之后的进展，并标明复算范围。下表和结果编号仍以 v5 为准。

## 研究问题与主要结论

这里 R = 1/ε。整数门槛为 r、样本大小为 N 时取 R = N/r。强网从样本中选点，弱网允许在样本外刺穿，对偶网从输入范围中选取成员。

| 研究问题 | 当前可以直接使用的结论 | 适用范围与来源 |
|---|---|---|
| 所有凸集和单纯形切割有哪些结论？ | 任意平面凸集的弱网上下界主幂仍不同。第 7 问的切割存在性已解决 | [平面](results.md#r06p) · [三维](results.md#r06w) · [六维起](results.md#r06u) · [切割](results.md#r17z) |
| 三维球的强网需要多大？ | 最坏首项为 R ln R，即使单位球要求包含共同点 | [阶、系数和样本的区别](results.md#r01) · [第 1–3 章](../paper/geometric-transversals/chapters/01-grid.tex) |
| 还要准确估计每个查询的频率呢？ | 手册第 8 问有紧阶。第 9 问按原定义有反例，直接浅迹计数下有正面定理 | [绝对近似](results.md#r10b) · [相对近似](results.md#r03n) · [谱判据](results.md#r03i) |
| [怎样识别高代价实例？](../paper/geometric-transversals/geometric-transversals.pdf#page=7) | 有限类配额给出首项可达的充要条件。临界近极值输入上可先定查询分布，再选样本。共享边同样可检验全局统计量 | [分类判据](results.md#r09q) · [共同分布](results.md#r12cl) · [秩一预测](results.md#r14a) · [共享覆盖](results.md#r16i) |
| 固定椭圆形状后有什么变化？ | 原始与对偶网有轴比种数、跨度和中心线数的联合紧阶。预先指定形状表时另有精确结果 | [联合定理](results.md#r05j) · [两类列表](results.md#r05l) · [矩形刺穿](results.md#r06) |
| 给定形状和参数时还有哪些精确结果？ | v5 已得七点双比例临界商至少为 101/50，[后续研究稿](advances/ellipses.md#c4)给出精确端点。三次包络上的实偏移可以同时配对至少 (3/2−o(1))N 个窗口 | [临界商](results.md#r05t) · [配对](results.md#r04a) · [数域次数](results.md#r04d) |
| 给定样本大小与整数门槛时呢？ | 三点球迹在 11 至 15 点有精确等式。若 16 点需要选 12 点，则至少 68 对本身是球迹 | [有限见证](results.md#r07) · [16 点必要条件](results.md#r07h) · [首项与曲线](results.md#r09) |
| 同一个样本能覆盖全部门槛吗？ | 四维单位球有固定点列。三维可在对数幂窗口内承受任意删点，门槛按保留比例折算。对偶矩形任意整数窗口的样本套数紧阶已定 | [三维连续块](results.md#r10q) · [矩形紧阶](results.md#r12r) · [未决部分](../notes/132_research_frontiers.md#c1) |
| 限制查询或随机选点时呢？ | 查询数量、球心曲率和允许半径都能改变代价。凸体样本、格点和高斯观测各有独立定理 | [有限查询](results.md#r02q) · [球冠](results.md#r11mc) · [随机样本](results.md#r10e) · [整窗存储](results.md#r12n) |
| 球面提升只有近似低秩时呢？ | 两条移动二次方程的线性强网锐阈值为 γ³，固定数量几何片的覆盖阈值为 γ⁴。第 2 至 13 个归一化奇异值的线性锐阈值已定 | [逐点分档](results.md#r11d) · [数值秩](results.md#r11n) · [原始三维球的平方距离间隔](results.md#r11v) |
| 需要多少顶点才能命中所有刻面？ | 内接单纯四维多胞体可要求选取几乎全部顶点。无单纯形刻面另有高维构造 | [四维](results.md#r13) · [五维起的多项式改进](results.md#r14s) · [分叉逆定理](results.md#r13i) |
| 导航 LP 的损失有多大？ | 欧氏三维单源间隙已知在 [33/14, 4.88] 内。整数最优等于 3 时上界小于 2.737482979943 | [三个模型](results.md#r16) · [三维上下界](results.md#r17l) · [线段深度](results.md#r17k) |
| 能精确判断边预算是否足够吗？ | 平面无向预算即使无平局仍强 NP 完全。原点集有精确 LP 值。指定源和两种全图预算按维数均为 W[1] 困难 | [两种平面点集](results.md#r19c) · [严格一般位置](results.md#r19cp) · [维数](results.md#r19pd) · [无交总长度](results.md#r19cl) |
| 松弛与奇偶判定能说明什么？ | 预算反驳和优化的层数不同。对数围长的确定性精确判定和随机间隙归约分开陈述 | [第 18 章](results.md#r18) · [附录 A](results.md#ra1) · [固定重量](results.md#ral) · [整表与子系统](results.md#rap) · [一般复杂性目标](../notes/132_research_frontiers.md#b1) |

## 按用途阅读

- **引用或复核**　[逐项结果表](results.md)分别标明断言性质和 Lean 对应程度。[形式化对照](../lean/analysis/checks/Transversals.md)列出已验证的量词和仍缺的桥接。[复算说明](verification.md)区分有限证书、普遍性论证与自动验证。
- **继续研究**　[17 组研究问题](frontiers.md)分别标出已知界、缺失前提和待做的工作。[问题详表](../notes/132_research_frontiers.md)保留全部子问题。[精确算法计划](../notes/136_exact_algorithm_plan.md)保留长期目标。
- **查原始推导**　[笔记导读](../notes/README.md)说明版本替代关系。[主题索引](../notes/research_sources.md)按问题收录全部编号笔记。[实验目录](../experiments/README.md)给出复算路径和历史工具。[手册第 2、7 问](../experiments/handbook_20261223/README.md)列出各组复算和逐项记录。
- **看后续研究**　[专著建设与研究计划](monograph-plan.md)将手册九问和项目自列的 17 组方向对应到书中各章。研究记录与已出版结论分开标明。
- **准备分篇与归档**　[分篇范围](../paper/README.md)记录论证重叠。[发布边界](publication-scope.md)区分总稿、前期档案和后续工作。[Zenodo v4 构建说明](../publications/zenodo/v4/README.md)列出该归档取材、核验方法与三份文件的校验值。

[算法与实验对照](../src/README.md)列出早期探索的源码入口。早期材料的取舍见[来源清单](absorption.tsv)。另有[几何专题的来源与复算](../experiments/geometry_20261224/README.md)和[第 2、7 问的证明路线](handbook/README.md)。

## 按编号查原件

在仓库根目录运行下列命令。可以只给一个编号，也可同时查多个编号。查询只读本地文件，无需安装证明工具。

```text
python -B -X utf8 docs/catalog.py --find 1818 R06DX H2DP C1
```

| 编号示例 | 查询结果 |
| --- | --- |
| `1818` 或 `38bn` | 笔记文件、所属专题和结果表直接列出的关联断言。 |
| `R06DX` | 断言及其适用范围、TeX 行号、双版 PDF 页、笔记和复算编号。 |
| `H2DP` | 核验脚本、直接对应的断言。手册复算另给出完整记录的起止行。 |
| `C1` | 项目自列的研究方向、当前状态、未决部分和相关断言。 |

表中没有列出直接关联时，仍可按[笔记主题](../notes/research_sources.md)或[手册问题](handbook/README.md)查找。笔记号和手册题号分别计数。

第 2 问另有[研究接手页](handbook/weak-nets/README.md)。运行 `python -B -X utf8 docs/q2.py` 查看材料变化，或加 `--find 1822` 查原文引向哪些笔记、谁又引用了它、哪些程序可供复算。

## 更新索引

| 新增内容 | 编辑位置 |
| --- | --- |
| 定理、适用范围或证据 | [断言表](evidence.tsv)和[程序表](programs.tsv)，编号在中英文结果表中通用。 |
| 研究问题 | [开放方向表](frontiers.tsv)，更详细的提问见[研究规划](monograph-plan.md)。 |
| 编号笔记 | 在 `notes/` 保留原文件名。每篇在[专题索引](../notes/research_sources.md)列出的一个分表中登记一次。 |
| 手册复算 | 保持[脚本说明](../experiments/handbook_20261223/checks.tsv)、[重放顺序](../experiments/handbook_20261223/replay.py)和[完整记录](../experiments/handbook_20261223/全量复算.txt)一致。 |

在仓库根目录运行 `python -B -X utf8 docs/catalog.py --write` 重建索引，去掉 `--write` 可只核对数据。改动书稿后，按[编译说明](../paper/geometric-transversals/README.md)同步双版页码。命令 `python -B -X utf8 docs/pages.py` 使用 PyMuPDF 核对当前页表与两份 PDF。

## 版本与引用

[Zenodo v5，2026-12-27](https://doi.org/10.5281/zenodo.25692010) 收录 582 页主版与 905 页详版，两个版本共用[247 项断言的页码表](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/10750d1a6392c1c0eb54522399099e4903d53645d5b5697fdd13080c9df41800/docs/pages.tsv)。详版把证明所用的原始材料收在[附录 B、C、D](../paper/geometric-transversals/README.md)的三个 PDF 附件中。复算和 Lean 重放还需相应环境。

[Zenodo v4，2026-12-22](https://doi.org/10.5281/zenodo.25499008) 收录 485 页主版、705 页完整版和离线资料包。两版在相同章节给出手册第 8、9 问的解答和第 2、7 问的部分结果。[172 项陈述的页码对照](../publications/zenodo/v4/pages.tsv)同时列出定理编号、印刷页码和 PDF 页码。[引用格式](citation.md)附有 BibTeX 和定理 19.5 的定位示例。

[Zenodo v3，2026-12-15](https://doi.org/10.5281/zenodo.25242533) 收录 291 页主版、440 页完整版和复核资料包。该次发布共用 [86 项声明的页码对照](../publications/zenodo/v3/pages.tsv)。

[Zenodo v2，2026-12-14](https://doi.org/10.5281/zenodo.25160343) 收录 171 页正文与当期材料，详见[历史构建](../publications/zenodo/README.md)。

[Zenodo 首版，2026-12-13](https://doi.org/10.5281/zenodo.25147506) 固定了研究快照 `63bdad7`。[系列 DOI](https://doi.org/10.5281/zenodo.25147505) 指向整条版本记录。这里的总稿与新增形式证明在首版之后整理，引用时应给出实际使用的版本、章节和声明名。分篇各自保留题名、作者顺序与发布状态。

本仓包含研究中的材料。早期笔记里的猜想、算例与后来提出的加强版分别保留。开放问题表、论文正文和 Lean 查询清单各自回答不同的问题，条目数不可相加。

## dot 分支补充入口

[独立 B2 研究支线](b2-dot-research.md)单列继续研究的条件定理、方法边界和实际复算，不纳入上方正式断言与专著页码。其原件档案和全量清单均可查阅。
