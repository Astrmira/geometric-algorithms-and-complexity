# 手册第 47 章第 8、9 问的文献与版本核查

核查日为 2026 年 12 月 21 日。对象是 Mustafa 与 Varadarajan 的[公开题面 §47.6](https://arxiv.org/pdf/1702.03676#page=22)与专著的[解答表](../paper/geometric-transversals/resolutions.tex#L29)。另以[编辑托管本](https://www.csun.edu/~ctoth/Handbook/chap47.pdf#page=22)逐项对照。下文用 $p$ 表示手册第 9 问的 $\varepsilon$，用 $\eta$ 表示第 8 问的绝对误差。

**可以把两问列入 v4 的结果导读。** 第 8 问应把匹配下界放在最前。第 9 问应同时交代反例和正面定理所用的两种计数条件。现行专著这两处的基本陈述与题面相符。

| 要核实的主张 | 查到的先行结果 | v4 可陈述的贡献 |
|---|---|---|
| 第 8 问，在所有球上估计有限输入点集的频率 | 经典上界带对数。本轮未检出其他团队证明匹配下界或给出所问去对数上界 | 对每个固定 $d\ge2$ 给出精确阶。即使允许在选定输入点上任意赋实权，下界仍成立 |
| 第 9 问，采用手册首节的定义 | 本轮未检出其他团队对该题的明确解答 | 显式有限仿射反例。另加 $\mathrm{VCdim}\le d$、$\pi(m)=O(m^d)$ 和 $d_1<d$ 后仍失败 |
| 第 9 问，直接限制浅迹总数 | Dutta–Ghosh 定理 7 含迭代对数。未检出同一假设下覆盖 $1<d_1<d$ 全部参数的同强度存在性结果 | 对任意给定 $p,\delta$ 存在一份无重复子集达到所问上界。加强到多组误差时应另列共同样本的代价 |

## 1　球的原始绝对近似

给定任意非空有限 $X\subset\mathbb R^d$，需从 $X$ 选一个非空子集 $S$，使每个欧氏球 $B$ 都满足

$$
\left|\frac{|B\cap S|}{|S|}-\frac{|B\cap X|}{|X|}\right|\le\eta.
$$

[表 47.2.1 的 Balls / Primal 行](https://arxiv.org/pdf/1702.03676#page=9)给出上界。第 8 问希望去掉其中的对数。[专著第 10 章](../paper/geometric-transversals/chapters/10-counting.tex#L12)及[笔记 146](../notes/146_sharp_ball_approximation_lower_bound.md)给出

$$
\sup_X\min_S |S|
=\Theta_d\!\left(\eta^{-2d/(d+1)}(\ln(1/\eta))^{d/(d+1)}\right).
$$

下界排除了去对数的可能。证明从[体积估计](../notes/145_stein_frame_volume_obstruction.md)转到任意样本大小，继而允许输入支撑上的实权。只给某个点集的二着色偏差下界还需补上这一步。开球、闭球均可。维数为一时按区间处理。固定有限半径表可省去随精度增长的对数，[半径数目与精度同时变化时另有定量式](../notes/149_radius_palette_dichotomy_for_approximation.md)。

相邻结果中，[Smirnov 的三角形着色](https://arxiv.org/abs/2610.00375)处理平面三角形，[Ullrich 的最坏测度星偏差](https://arxiv.org/abs/2611.37951)处理锚定盒，[几何关联偏差](https://arxiv.org/abs/2608.28354)处理关联而非这里的所有球内频率。[球面帽的均匀测度问题](https://arxiv.org/abs/2502.15984)允许自由放置样本。本题的样本来自给定有限输入，误差相对于这个输入的经验分布。上述结果均未给出第 8 问所需的同题答案。

## 2　相对近似和浅迹的计数

记 $\Pi(m,k)$ 为任意 $m$ 个标签上大小至多 $k$ 的不同迹数的最大值。[相对误差定义](https://arxiv.org/pdf/1702.03676#page=5)要求对所有 $F$ 同时有
$|\mu_S(F)-\mu_X(F)|\le\delta\max\{p,\mu_X(F)\}$。所问的上界为

$$
O\!\left(p^{-(d+d_1)/(d+1)}\delta^{-2d/(d+1)}\right),\qquad 1<d_1\le d.
$$

### 手册定义下的两个反例

[题面](https://arxiv.org/pdf/1702.03676#page=22)明确回指[首节](https://arxiv.org/pdf/1702.03676#page=2)的 $\Pi(m,k)=O(m\phi(m,k))$。将题设的 $\phi(m,k)=O(m^{d_1}k^{d-d_1})$ 代入，就允许浅迹总数达到 $O(m^{d_1+1}k^{d-d_1})$。

一个简短推论来自三维半空间。它们的总迹数是 $O(m^3)$，见[表 47.1.1](https://arxiv.org/pdf/1702.03676#page=4)，从而 $\phi(m,k)=m^2$ 对所有 $k$ 均可用。按题面取 $(d,d_1)=(2,2)$ 及 $p=1/2$ 会得到 $O(\delta^{-4/3})$ 的绝对 $\delta$ 近似。这与 [Alexander 的半空间下界](https://doi.org/10.1007/BF02123006)经[有限化](https://lipn.univ-paris13.fr/~mustafa/Books/SCGSS/book-samplingincombinatorics.pdf#page=250)所得的 $\Omega(\delta^{-3/2})$ 矛盾。将这个旧下界用于第 9 问是这里给出的推论。三维半空间的 VC 维为 4，且 $\pi(m)$ 的增长为三次，所以还需要另一种构造来同时满足附加限制。

[第 3 章](../paper/geometric-transversals/chapters/03-relative.tex#L11)的独立构造取 $\mathbb F_q^3$ 上所有仿射平面。一个非空迹由其至多三个点的仿射包决定，故 $\pi(m)=O(m^3)$，且 VC 维至多 3。取 $p=1/q,\ \delta=1/(4q)$。关联矩阵满足 $A^\top A=q^2I+(q+1)\mathbf1\mathbf1^\top$，迫使 $|S|>8q^3/9$。在 $(d,d_1)=(3,2)$ 时，题设只给 $O(q^{11/4})$。这个反例同时满足总迹数至多三次、VC 维至多 3 和 $1<d_1<d$，否定了手册定义下的上界。

### 直接计数版的改进

假设对所有限制和 $1\le k\le m$ 有 $\Pi(m,k)\le C m^{d_1}k^{d-d_1}$。这是将同样的幂次直接施于迹数，比题面少一个因子 $m$。[Dutta–Ghosh 定理 7](https://arxiv.org/pdf/1412.3922#page=5)在 $d_1>1$ 情形还带 $(\log\log(1/(p\delta)))^{2d/(d+1)}$ 的渐近因子。其算法性结论应另行比较。[SoCG 2015 会议稿第 108 页](https://drops.dagstuhl.de/storage/00lipics/lipics-vol034-socg2015/LIPIcs.SOCG.2015.96/LIPIcs.SOCG.2015.96.pdf#page=13)把相对近似的应用指回该预印本。[Dutta–Ezra–Ghosh 2016 期刊稿](https://doi.org/10.1007/s00454-016-9824-0)的[作者存档本定理 17](https://hal.science/hal-01360460/document#page=22)是大小敏感的二着色结论，$d_1>1$ 的式子含 $(\log n)^{1/(2d)}$。

[笔记 139 定理 A](../notes/139_handbook47_relative_approximations.md#positive)允许子集随所需门槛与误差变化。值得突出的范围为 $1<d_1<d$ 且两参数均可变化。若 $d_1=d$，直接计数已给出 $\pi(m)=O(m^d)$，套用[经典绝对近似](https://arxiv.org/pdf/1702.03676#page=8)并把绝对误差取为 $p\delta$ 就能得到目标界。若 $p$ 固定，同样能得到正确的 $\delta$ 指数。[共同样本的结论](../paper/geometric-transversals/chapters/03-relative.tex#L38)另有精细的适用区间，不应把单门槛结论改成一份子集同时实现所有单项最优价。

## 3　可用于 Zenodo 更新说明的英文段落

> For every fixed dimension d ≥ 2, we determine the worst-case size of a subset that estimates the fraction of a finite point set in every Euclidean ball to a prescribed additive error. The logarithmic factor in the classical upper bound is necessary, even when the selected input points may carry arbitrary real weights. This answers Problem 8 in Chapter 47 of the Handbook of Discrete and Computational Geometry.
>
> We resolve both formulations of Problem 9. Under the definition of shallow-cell complexity in Section 47.1, we disprove the proposed relative approximation bound using affine planes over finite fields. Our counterexample has VC dimension at most three and a cubic bound on the total trace count. Under a direct bound on the number of shallow traces with the same exponents, we prove the proposed estimate without an iterated logarithm.

这两段适合放在版本增补说明中。若替换全书摘要，还须保留专著其他主题。正文现有的[精确公式](../paper/geometric-transversals/resolutions.tex#L29)可直接保留。

## 4　公开记录与核查限度

- 2026 年 12 月 22 日的 [Zenodo v4](https://doi.org/10.5281/zenodo.25499008) 已在摘要与书首列出两问的解答。第 8 问见 R10B。第 9 问见 R03N，正文包含半空间推论、附加限制下的仿射平面反例和直接计数假设下的正面定理。两版编号和页码见[定位表](../publications/zenodo/v4/README.md)。
- [Zenodo v3](https://zenodo.org/records/25242533)于 2026 年 12 月 15 日建立。第 9 问对应 [5b37c1b](https://github.com/Astrmira/geometric-algorithms-and-complexity/commit/5b37c1bab08764f318f8a4bb2395873afb7415732291c39c70527eaa25adbb15)，第 8 问对应 [ece98b9](https://github.com/Astrmira/geometric-algorithms-and-complexity/commit/ece98b97ac1540d1aa5166bb45be3a298497739af15958fdfc0fe4102b1b5e92)。
- [GitHub 公开事件流](https://api.github.com/repos/Astrmira/geometric-algorithms-and-complexity/events?per_page=100&page=2)中的 PushEvent 30363891335 记录了从上述第一个提交到第二个提交的主分支推送，时间为 2026-12-16 09:56:22 UTC，即北京时间当日 17:56:22。分页会滚动。两份证明至迟这时已公开。笔记 139、141 在第二次提交时更新了第 8 问的交叉说明。该次推送树中笔记 139–149 的内容与本次检查的版本 `e6bcb90` 一致。
- 核对公开手册两个版本、专著题面和声明、相邻论文与引文。四批 OpenAlex 引用检索按记录标识合并为 109 条，做了题名筛查，并对相关候选追读定理。另按主题检索 arXiv、DataCite、Zenodo 与公开网页。检索可能遗漏不同术语下的推论、近期尚未收录的预印本和未公开稿件。适宜直接陈述所证结论，现有检索不能证明绝对首创。
- 重跑[球频率有限核验](../experiments/verify_ball_approximation.py)、[相对近似有限核验](../experiments/verify_relative_approximations.py)和[第 9 问反例的 Lean 声明](../lean/analysis/EpsNetsAnalysis/Handbook47/RelativeCounterexample.lean#L374)。Lean 声明的公理依赖为 `propext`、`Classical.choice`、`Quot.sound`。第 8 问的一般解析下界与第 9 问的直接计数上界由书面证明承担。本次核查聚焦文献与公开时间，不构成对全部证明的独立同行评议。
