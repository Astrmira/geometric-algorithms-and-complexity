# 132　从 ANN 到计算复杂性与离散几何的待研究问题

**2026-12-26 问题表**　[研究状态索引](../docs/frontiers.md) · [已知界与条件推论](../docs/results.md) · [C1–C7 逐题清单](../docs/geometry-frontiers.md) · [精确算法支线](136_exact_algorithm_plan.md) · [按主题查原始笔记](research_sources.md) · [原七项路线图](33_open_problems_and_next_frontiers_roadmap.md#L40) · [合并结果与复核范围](55_research_review_guide.md) · [维数归约](../paper/geometric-transversals/chapters/19-dimension.tex) · [完整分裂的线性轮数](134_linear_split_rank.md)

研究从一个构图问题开始。给定数据点和边数预算，能否让每个源点对每个样本目标都至少有一步严格靠近目标的选择？有向图允许逐源求最小覆盖，进而引出了半空间、整数间隙和证明复杂性。研究覆盖的极值又产生了强网、包络和多胞体问题。回到实际检索，还要处理量化误差、搜索路径和样本外查询。

**怎么读。** 本页按研究对象安排 17 组问题。编号对应这次盘点，组内的子问题可以独立推进。状态只表示我们手头的证据。已回答的原题、推翻的猜想、尚缺的一步和另提的加强版分开列出。

## 研究次序与精确算法线

[专著计划](../docs/monograph-plan.md#execution)维护先后次序。当前优先研究[手册第 2 问](../docs/results.md#r06p)的任意凸集弱网。第 7 问的[任意固定维数存在性](../docs/results.md#r17z)和[加权推论](../docs/results.md#r17a)已入第 17 章。构造时间另列。第 8、9 问分别见第 10、3 章。[跨问题表](164_cross_problem_map.md)保留原先研究的思路与限制。

第 2 问的平面主幂仍分离。[网格与价格递推](1647_a_fifth_iterated_logarithm_for_planar_weak_nets.md#main)给出任意有限概率的 $O(R^{3/2}\log R\sqrt{\log^{(2)}R\,\log^{(5)}R}\,\log^{(7)}R)$ 上界，$\log^{(j)}$ 表示迭代。[同一终点付费的反例](1648_a_joint_price_and_coordinate_information_bound_fails.md#main)限制一种局部估计。即便完全去掉价格分档的损失，当前几何递推仍保留 $R^{3/2}$。

**长期目标 [B1](#b1) 的最坏情形精确判定。** 具体目标是对任意最大度至多三的简单图，找出能保住最优顶点覆盖的少量局部选择，同时把每个递归子问题缩小一个固定比例。它可以直接联系到 3-SAT。研究不依赖平面装置拼接、种植检测或几何强网的后续问题。

| 工作 | 下一次要交付的结果 | 独立复核 |
|---|---|---|
| [B1.1 归约](136_exact_algorithm_plan.md#transfer) | 保持子问题的规模、位长和可解性 | [135](135_navigation_transfer.md) 的三种预算与无平局坐标已收入[第 19 章](../paper/geometric-transversals/chapters/19-transfer.tex)，一般证明与逐例逆像计数分开核查 |
| [B1.2 精确算法](136_exact_algorithm_plan.md#batch) | 改为保留一个可延拓的最优解，研究如何共享计算或压缩行族 | [第 19 章](../paper/geometric-transversals/chapters/19-split.tex)已给出适用于全部合法切分的逐列代表下界 |
| [B1.3 失败条件](136_exact_algorithm_plan.md#limits) | 分开逐列代表、符号表示和一般算法的下界 | [R19S](../docs/results.md#r19s)排除了在全部原始公式图上逐列枚举多项式数量的显式代表。连通非二部三正则的指数下界见 [R19B](../docs/results.md#r19b) |
| [B1.4 时间界](136_exact_algorithm_plan.md#time) | 把分组、生成、筛选和递归的全部费用换回子句数，先争取改进确定性 $2^{O(M/\sqrt{\log M})}$ 基准 | 分别记录受限图族、任意 3-SAT 和全体 NP 的结论 |
| [B5 表示与证明](#b5) | 把目标与轮数的关系推广到其他价格和扩张条件 | 线性扩展下界与现有分裂秩界分别见 [R19N](../docs/results.md#r19n)、[RA5](../docs/results.md#ra5) |

**可独立推进。** [A1](#a1) 真实检索、[A2](#a2) 无平局时的分数价格、[A5](#a5) 增长维数下的算法权衡继续保留。[B2](#b2) 区分确定性与随机归约，[B3](#b3) 可先固定 $p=0.52$、密度 4，[B4](#b4) 另核对分布归约。三维加强版优先 [C1](#c1) 自由三维球同一样本和 [C2](#c2) 位长。短题可选 [C4](#c4) 有限轴比集、[C5](#c5) 的 $H_{16}$ 或 [C6](#c6) 刻面横截速度。[A4](#a4) 暂停本地推导，等合作者更新后再复核。

## 全部方向

| 编号 | 研究对象 | 当前还缺什么 |
|---|---|---|
| [A1](#a1) | 真实向量检索 | 路径长度、动态候选、量化与复核策略 |
| [A2](#a2) | 无平局平面无向判定 | 在同一构造上确定整数和 LP 两个价格，一般光滑曲面的编码 |
| [A3](#a3) | 平面无向逼近 | 单位价的 PTAS 与困难性，双曲改进，严格凸位总长度的最优系数 |
| [A4](#a4) | 单源覆盖的三维 LP 常数 | 欧氏与双曲精确值、点对深度 |
| [A5](#a5) | 维数与运行时间 | 三种预算均已按维数证明 W[1] 困难，仍缺低增长维数的时间与近似权衡 |
| [B1](#b1) | **精确算法线**　从严格导航预算到 3-SAT | 分批选择的生成算法、能传回原问题的最坏时间界 |
| [B2](#b2) | 重量受限的奇偶判定 | 对数围长、连通、固定比例间隙能否同时使用确定性归约 |
| [B3](#b3) | 无标签种植检测 | 线性密度下的多项式强检测、统计阈值与计算阈值 |
| [B4](#b4) | 平均情形与最坏情形 | 保持分布与成功率的归约 |
| [B5](#b5) | 非局部证书及证明复杂性 | 分裂轮数与残差的关系、松弛次数与间隙的联合规律 |
| [C1](#c1) | 自由三维球，同一样本 | 全部门槛、固定点列、分布版本 |
| [C2](#c2) | 自由三维球，单个门槛 | 对数位精度、点间距和重叠结构 |
| [C3](#c3) | 多套样本的代价 | 椭圆和球的套数紧阶，对偶矩形作已解对照 |
| [C4](#c4) | 轴平行椭圆 | 有限轴比集、精度与支撑弧限制 |
| [C5](#c5) | 球迹的有限极值 | 16 至 19 点、遗漏数常数与门槛过渡 |
| [C6](#c6) | 空单形与刻面横截 | 最优速度、禁止单纯形刻面后的最低维数 |
| [C7](#c7) | 包络与有限表实现 | 三阶词的一般判别、七元三列 46 至 49 与前缀相变 |

## A　导航图、近似搜索与维数

<a id="a1"></a>

### A1　实际搜索的决策稳定性

[第 15 章](../paper/geometric-transversals/chapters/15-noise.tex)已给出有噪距离模型的精确查询次数、[同库比较的频率误差](../docs/results.md#r15f)、[多查询分布](../docs/results.md#r15q)及[保首选动作样本](../docs/results.md#r15r)。从这些最坏保证到具体索引的路径与召回仍需实验。

早期论文 *When Does Low-Bit Quantization Preserve the Decisions of Vector Search?* 第 11 节第 27 页留下以下三问。该文及其原始数据不随本仓分发。已有分析将比较翻转分为真实间隔小和差分误差大两种来源，用共享端点协方差及精确运行回放联系建图决策与邻居表变化。

1. **路径长度。** 能否从表征几何预测一个有用的路径长度上界？先固定搜索规则、入口、查询分布和停止条件，再把比较风险沿路径累积。要说明该界在哪些分布上优于直接按候选总数求和。
2. **自适应候选。** Beam Search 的后续候选由先前比较决定。先把两次运行耦合到第一处分歧，再区分首次分歧概率、分歧后重新会合、最终召回损失。固定候选排序的结果不能直接覆盖自适应过程。
3. **量化设计。** 能否从预采样协方差选旋转、位宽和精确复核门槛？固定内存和距离计算预算，分开记录比较翻转、邻接表变化、召回及搜索工作量。参数选择与验证使用不同样本。

**已有一条可检验的曲线模型。** [249](249_margin_certificates_for_adaptive_navigation.md) 对固定图上的多项式查询曲线，按首处分歧给出稳定路径段数 $O_D(1+S/\sqrt\epsilon)$，有平面严格导航的匹配例。$S$ 计实际充当首处分歧点的不同决策状态。最长单次路径仍可为线性，真实状态随队列增加的速度、精确复核次数及分歧后重合仍待处理。

**实验顺序。** 先在可调的合成分布中分别改变内在维数、各向异性、密度、间隔及位宽，保留精确运行对照。再在保留的真实嵌入上检验迁移。可借用 [67](67_entropy_ball_nets.md) 的单尺度熵和 [68](68_spread_ball_nets.md) 的间距比作为候选解释量。两篇的球强网定理本身没有证明任何检索性能保证。

<a id="a2"></a>

### A2　一般位置上的整数价格与分数价格

**平面整数点的边数预算判定已经得到强 NP 完全性证明。** [专著定理 19.5](../paper/geometric-transversals/chapters/19-hardness.tex#L143)和[笔记 137](137_planar_undirected_half_charges.md)对任意连通简单平面三正则图给出 $\operatorname{OPT}=B_0-\alpha(G)$ 与 $\operatorname{LP}=B_0-|V(G)|/2$。目标预算为 $B_0-q$，点数 $O(n^2)$，整数坐标幅度 $O(n)$。平面指点集所在的空间，解图的边可以交叉。

七步直线在 $x=325$ 的两个跨界变量仍然存在。[新证书](../paper/geometric-transversals/checks/verify_planar_assembly.py)将额外跨界边的费用各分一半，四个核心的局部下界都能由只在指定边上连接的方案达到。远端需求由四边开区间覆盖，任意长度导线用两种交替计数。旧坐标保留在 [10](10_2d_undirected_np_hardness.md)。[Lean](../lean/analysis/EpsNetsAnalysis/Transversals/Lattice/)核验有限矩阵、导线、几何读写接口之后的推导等。任意画法上的接口由正文构造。

1. **无距离平局且严格一般位置。** [第 19 章的第二种构造](../docs/results.md#r19cp)将每个站点替换为三至五个带端口的真实点，任意无序点对的长度互异，无三点共线、无四点共圆。坐标为幅度多项式有界的整数。$\operatorname{OPT}(P^*)=I_0+c_{\rm turn}+B_0-\alpha(G)$。[端口复算](../experiments/geometry_20261224/verify_ports.py)核对同距行与转角补偿。
2. **共同保价仍开放。** 原图 $P$ 的分数等式未转移到 $P^*$。要在严格一般位置上同时确定整数与分数价格，需让分数端口流、内部边和外部列的分摊兼容。同点数微扰与禁止交叉边的版本也要另证。
3. **双曲与球面。** 对 $P^*$ 做小尺度有理变换，距离全序可分别迁移到双曲圆盘和指定球冠。一般光滑曲面还需说明输入编码和精确比较模型。双曲三维有向判定另有证明。

<a id="a3"></a>

### A3　无向图的逼近

- **欧氏平面。** [13](13_path_a_algorithms_and_eth.md#L43) 的 $12/7$、[15 §3](15_route1_low_dim_dichotomy.md#L165) 的 $27/17$ 已由[第 19 章的联合交换](../paper/geometric-transversals/chapters/19-exchanges.tex#L5)加强。至少两个互异点时，每例严格小于 $408/263$，允许距离平局。原 $19899/12569$ 和 $68/43+\delta$ 两个保证有 Lean 对应。还能否给出统一更小常数、PTAS 或 APX 困难性？[带权精确匹配](../docs/results.md#r19m)已覆盖若干受限支撑。
- **双曲平面。** [圆盘上的直接算法](../paper/geometric-transversals/chapters/19-exchanges.tex)给出 $5/3$。站点互异，允许距离平局。对有理输入算法为确定性多项式时间。后续可研究更小比值和可共享的多边选择。
- **已有障碍。** [平行线例子](../paper/manuscript.tex#L833) 限制一类分隔论证。六个等距最近邻成正六边形是平面单源最优出度为六的必要条件。反向不成立，在半径一的正六边形两相邻方向之间补一个半径 $6/5$ 的点即可同时服务两个目标。$27/17$ 只用正向及强制无向边后的剩余度数上界，不依赖 A2。
- **欧氏总长度。** [无交长度](../docs/results.md#r19cl)扣除必选边后，严格凸位存在系数 41.64，有理输入确定性构造系数 42。共圆构型的邻域、严格凸五点及以下无损。六点可有严格损失，一个内点可使比值达到线性阶。最优系数与平面单位价近似应分开研究。

<a id="a4"></a>

### A4　欧氏与双曲三维的精确 LP 间隙

$g_1$ 为有限非空单源需求上整数最优出度除以单位费用分数最优值的上确界。当前范围为

$$
 \frac{33}{14}\le g_1(\mathbb R^3)\le4.88,\qquad
 \frac{33}{14}\le g_1(\mathbb H^3)\le5.99 .
$$

**2026-12-17 进度。** 记整数最优值为 $K$，分数最优值为 $W$。欧氏三维有两个独立问题。

- **固定 $K=3$。** 记 $G_3=\sup_{K=3}3/W$。[第 17 章的加权线段深度证明](../paper/geometric-transversals/chapters/17-segment.tex)给出 $G_3\le3(1-\beta)<2.737482979943$，其中 $(1-\beta)^{13}(1+13\beta)=13/20$。这一界由小帽计数给出，不需要旧界的密度输入。反演最优支撑在凸包边界时另有 [R17B](../docs/results.md#r17b)。另一个问题是能否得到等式 $G_3=3(1-\delta_\downarrow)$。在有限加权点集上，对每对点取包含二者的闭下半空间的最小概率质量，再取所有点对的最大值，最后对所有点集和权重取下确界，得到 $\delta_\downarrow$。该等式仍按研究问题保留。
- **全局间隙能否超过 3。** [小分数值定理](42_euclidean_three_dimensional_gap.md#L121)与[三维吻数界](../paper/geometric-transversals/chapters/17-depth.tex#L258)将可能的反例限制为 $5\le K\le12$。即使确定 $G_3$，仍需单独处理这些情形。

| 子问题 | 当前边界和下一步 |
|---|---|
| 欧氏下界 | [47](47_egsw28_all_m_certificate.md) 给出 $K=3$ 时趋近 $33/14$ 的全参数证书。[58](58_egsw28_orientation_limit.md) 排除只在该 28 点构造里重新分配端点和权重。新构型仍须排除用目标点替换候选点的廉价覆盖。 |
| 欧氏上界 | [42](42_euclidean_three_dimensional_gap.md) 的 6 是按距离贪心的最坏比值。[63](63_halfspace_sampling_gap.md)、[69](69_anchor_moment_halfspaces.md)、[114](114_navigation_records.md) 将最优解间隙上界逐步降到 4.90，[总稿第 17 章](../paper/geometric-transversals/chapters/17-record.tex#L4) 进一步降到 4.88。 |
| 双曲三维 | [09](09_hyperbolic_blowup_and_3d_33_14.md) 的下界与 [115](115_poisson_halfspace_nets.md) 的一般三维半空间强网上界之间仍有空间。区分一般候选、凸位置及有理双曲表示。[113](113_disk_records.md) 的 5.952 依赖凸位置。 |
| 点对深度 | [61](61_plane_depth_sweep.md) 对有内点的点集给出双侧平面深度至少 $0.1089596426\ldots\,n-O(1)$ 的点对。能否提高保证或匹配构造？经过两点的平面与包含两点的下半空间须分开处理。若上述等式成立，[EGSW 的圆深度紧性猜想](https://arxiv.org/pdf/2611.19600#page=21) 将推出 $G_3\ge(3+\sqrt3)/2$。该值未计入已证常数。 |

**已答部分。** [07](07_2d_exact_gap_theorem.md) 给出单圆周 $4/3$、欧氏及双曲平面 2。双曲四维起间隙无界，见 [14](14_path_c_h4_and_3d_balls.md)。[40](40_quadratic_euclidean_self_cover.md) 与 [111](111_navigation_leading_terms.md) 将欧氏高维阶定为 $\Theta(d^2)$，单源主项为 $(d/2)\ln\kappa(d)$，其中 $\kappa(d)$ 是吻数。在 $d,N$ 一起趋于无穷时，[111 式 (1)–(2)](111_navigation_leading_terms.md#L3) 给单源、全图有向和全图无向的共同首项 $\min\{(d/2)\ln\kappa(d),\ln N\}$。单源限制分数费用至多 $w\to\infty$ 时还需和 $(d/2)\ln w$ 取最小。不限总点数时，[固定预算界](../lean/analysis/EpsNetsAnalysis/Transversals/Budget16/Upper.lean)对所有 $w\ge2$ 给出 $\Theta(d\min\{d,\ln w\})$。保留共同首项的单源整数构造在固定相对误差下每坐标只需 $O_\delta(d)$ 位。固定低维的精确值须另求。

<a id="a5"></a>

### A5　维数参数化、精确算法与近似过渡

[现有位时间](../docs/results.md#r19t)为输入长度的吻数常数倍次幂。较小指数的排除依赖第 19 章明列的 3-SAT 时间假设。

**指定源和有向、无向全图预算均按维数 W[1] 困难。** [第 19 章](../paper/geometric-transversals/chapters/19-dimension.tex#L5)给出整数站点、所有无序点对距离互异时的加强版。[R19P](../docs/results.md#r19p)列出有向部分的 Lean 起点和外部复杂性前提。[无向版和一般位置扩展](../docs/results.md#r19pd)另读书面证明。固定维数的欧氏有向问题可以枚举。枚举中输入规模的指数随 $d$ 变化。FPT 则要求 $f(d)L_{\rm in}^{O(1)}$，其中 $L_{\rm in}$ 是输入位长。[定理 13.4](13_path_a_algorithms_and_eth.md#L87) 的条件时间下界限制了 $f$ 的部分增长率。

- [133](133_dimension_parameter_hardness.md) 保留早期构造。对 $k$ 色团令 $h=\lceil\log_2(k+1)\rceil$。专著所给无平局构造的指定源维数为 $10+8h$，全图有向和无向均为 $15+8h$。另可达到仿射与共球一般位置，保持多项式位长。
- [早期核验程序](../experiments/verify_dimension.py) 枚举 4,190 张多色图，其中 14 张另计算全图最优值。若 $\mathsf{FPT}\ne\mathsf{W}[1]$，三种预算均不存在运行时间为 $f(d,1/\varepsilon)L_{\rm in}^{O(1)}$ 的 $(1+\varepsilon)$ 近似方案。
- **仍可攻。** 在 $d=o(\log N)$ 指定增长律下，分别求精确时间与可达近似比。以 [13](13_path_a_algorithms_and_eth.md#L66) 的 LP 抽样和一般贪心给出的 $O(\min\{d^2,d\ln(2+\operatorname{OPT}_s),\ln N\})$ 单源保证作基线，分开允许任意 $f(d)$、给定增长率及统一多项式算法。所有距离互异已有参数化归约。无向版在平面上已有强 NP 完全性，参数结果另给乘法间隙。[135](135_navigation_transfer.md) 的候选构造允许维数随总点数取对数，并未获得只依赖参数的维数界。LP 间隙只限制以该松弛值为基准的保证。
- **指定关联的最小实现维数。** [04](04_crucible_verdict.md#L78) 还问高围长扩张器在多低的维数仍能保留覆盖间隙。先固定超图族、可添加的辅助点、坐标精度及所需保留的比值。分别求实现整张表、仅保留最优费用、仅保留间隙的最低维数。对照 [08](08_3d_4d_gap_phase_transition.md)、[12](12_path_b_sos_and_moment_embedding.md) 的嵌入。

## B　复杂性、奇偶约束与种植检测

<a id="b1"></a>

### B1　从导航预算到 P 与 NP

**长期目标。** 给定二进制编码的整数点集和边数预算，判定是否存在满足要求的图。这与检查一张给定图、求一般近似最近邻或在固定维数枚举有区别。[01](01_conway_theorem9_anatomy.md)、[12](12_path_b_sos_and_moment_embedding.md) 与[早期导航稿](../paper/manuscript.tex) 记录了由覆盖到几何的归约。

**当前选择。** [计划 136](136_exact_algorithm_plan.md) 把精确求解拆为以下两种目标。给含 $M$ 个三文字子句的输入，只判定其编码图能否用 $5M$ 个顶点覆盖全部边，就能判定原公式。若能求任意最大度至多三图的最小覆盖，还能让递归子图直接留在同一输入族。前者的关键是预算和承诺范围，后者的关键是最优值和规模的递推。

**已识别的限制。** [原始公式图的下界](../paper/geometric-transversals/chapters/19-split.tex#L12)表明，对于一族含 $M$ 个三文字子句的可满足公式，每个极大独立集和每个合法平分都需要至少 $2^{M/19200}$ 个逐列代表。允许忽略不能延拓至全局最优的列，仍有这个下界。它限制的是显式逐列保留。

取极大独立集后，余图只含路径和环。把独立集分为两批，对第二批每种选择，找出第一批所有并列最优选择。逐列保留的通用方案在上述图族上已失效。下一步问能否直接生成少量选择，只保留至少一个可延拓的全局最优解。每个子问题至多保留原图的 $7/8$ 个顶点。在每个节点非递归工作量均为多项式的前提下，多项式个子问题给出 $\mathsf{NP}\subseteq\mathsf{QP}$，常数个则给出 $\mathsf P=\mathsf{NP}$。**这两种保证均未得到。** 命中每一种后续选择是充分条件，若代价过高，可改为只保住一个全局最优解。

**归约边界。** [135](135_navigation_transfer.md) 给出距离互异的对数维单源、全图有向和全图无向归约，已见[三预算定理](../docs/results.md#r19v)。[解数结论](../docs/results.md#r19n)另用覆盖的原像。它保持加法误差。固定费用会掩盖乘法差距，不能从这条归约直接推出任意常数逼近困难性。下表保留原始研究目标。

| 原始尝试 | 什么结果才回答原目标 | 目前的限制 |
|---|---|---|
| 精确求解 | 在包含困难归约像的 $d=O(\log N)$ 欧氏有向问题上给统一确定性多项式算法。$2^{O(d)}\operatorname{poly}(L_{\rm in})$ 足够 | 固定维枚举的指数依赖 $d$。任意 FPT 前置函数在对数维代入后也未必是多项式 |
| 绝对常数逼近 | 对整个相应输入族给统一常数因子、多项式时间、严格可行的输出，并核对该常数对应的困难维数 | 维数相关因子、放松导航谓词、只对典型输入有效的算法均不够 |
| 算法下界 | 对一般确定性多项式时间算法给出足以分离复杂性类的无条件论证 | 归约只给出困难性。举出 LP、SoS、切割、频谱或局部算法的反例都没有达到这个范围 |

另一入口是 [15 §1](15_route1_low_dim_dichotomy.md#L43) 的双曲三维有向问题，使用有理 Lorentz 坐标和精确比较。若要由受限输入族的算法推出 P = NP，须先核对一个 NP 完全问题的多项式归约是否落在该输入族中。随机检测算法还须说明随机性和错误概率如何处理。此处没有选定 P 与 NP 关系的结论。

<a id="b2"></a>

### B2　重量受限的最坏情形奇偶判定

对简单三一致超图 $H$，令 $B_H$ 的每一行代表一条边。给定整数 $W,t$，判定

$$
 D(H,W)=\min_{z\in\{0,1\}^n,\ |z|\ge W}\|B_Hz\bmod 2\|_0\le t .
$$

无重量限制时的线性方程求解没有保证输出达到 $W$。即使能高效修复残差，修复也可能使重量不够。以下结果的输入限制不同。

| 已有支点 | 能用到哪里 |
|---|---|
| [16 §5](16_path_d_beyond_sos_and_hyperbolic_barriers.md#L150)、[17 §6](17_noisy_parity_and_kikuchi_dichotomy.md#L141) 与[四状态归约](../experiments/parity_weight/four_state_reduction.md) | 线性规模、两侧都可带正比例残差的间隙构造。剥去已知基线后核对拷贝级的混合 2-XOR 与 3-XOR 目标。 |
| [纠错与重量分离](../experiments/parity_weight/README.md) | 有 $m=4n$、最大度至多 15、可线性纠错但重量判定仍难的族。密度来自填充分量，不能当作随机种植分布。 |
| [18](18_pure_binary_rigidity_and_decompilation.md)、[19](19_pasch_certificates_and_zero_diamond_steiner.md)、[20 §3](20_kikuchi_concentration_and_high_girth_hardness.md#L76) | 某些结构可反推出源公式。消除叶节点、没有短奇偶证书或钻石构型，仍须检查度数、桥和其他全局结构。 |
| [22 §3–4](22_strict_biregular_wl_blind_hardness.md#L111) | 任意预定固定 Berge 围长的严格 $(3,3)$ 双正则判定构造。1-WL 和有界局部邻域的不可区分性只适用于相应观察方式。 |

**分别记录围长、重量和归约的随机性。**

1. [固定围长](../docs/results.md#ra3)已在同一严格双正则族上实现固定重量比例和正间隙。常数可依赖预定围长。双正则强制 $m=n$。
2. [对数围长](../docs/results.md#ra4)在 $0<c<1/2$ 给出可变重量下限的零残差判定困难性。[连通且固定下限](../docs/results.md#ral)取 $W=2N/3$。固定有理 $0<c<2/5$ 时是确定性的强 NP 完全性。固定 $0<c<1/2$ 时，区分零与超过 $\varepsilon N$ 的结论使用随机归约。正比例间隙能否保留在确定性归约下仍开放。这里 $N$ 指输出系统的点数。
3. [改接构造](../paper/geometric-transversals/chapters/20-saturation.tex)给出了规定底图和奇路径族的零残差终点及首段正残差公式，含偶数取整的例外。原[笔记 22](22_strict_biregular_wl_blind_hardness.md#L114)的每个不同装置仍须单独检查重量区间。
4. **能否还原源图。** 严格双正则已排除只看度数的拆解。可在打乱编号后单独研究割点、桥和全局关联能否揭示源图。[20 命题 20.4](20_kikuchi_concentration_and_high_girth_hardness.md) 限制了直接换用无桥立方对偶的方案。还原源图后仍需解出源问题。与 [B4](#b4) 要求逼近指定分布的任务分开。

<a id="b3"></a>

### B3　只观察无序超边时的强检测与恢复

[16.1](16_path_d_beyond_sos_and_hyperbolic_barriers.md#L277) 与 [17 §7](17_noisy_parity_and_kikuchi_dichotomy.md#L161) 的问题是当隐藏标签偏置 $p>1/2$ 固定、边数为线性量级时，能否只看三元边，令随机侧误报与种植侧漏报都趋于零。先研究 $p=13/25$、密度 4。强检测、恢复部分标签、恢复全部标签、输出任意合格见证是四个不同目标。

| 生成器 | 已有证据 | 待解问题 |
|---|---|---|
| 各候选边条件独立，期望边数 $\bar m$ | [17](17_noisy_parity_and_kikuchi_dichotomy.md#L71) 在已知基准概率且 $\bar m/n^{3/2}\to\infty$ 时有 Pasch 强检测。[20](20_kikuchi_concentration_and_high_girth_hardness.md#L14) 另给经验中心化谱法在 $\bar m\ge C(p)n^{3/2}\log n$ 的高概率恢复推导。[独立复核](../experiments/noisy_detection_p052/note17_independent_review.md) 解释线性密度下孤立点对精确恢复的阻碍。 | 求线性密度强检测、部分恢复和中间密度阈值。复核高密度推导中的经验中心化、切片依赖、交叉拟合和对数损失。 |
| 固定抽取 $m$ 次，有放回，允许整边重复 | [固定边数实验与信息论证明](../experiments/noisy_detection_p052/README.md) 与[固定槽数模型](../docs/results.md#ra7)在 $p=0.52$ 时给出密度至多 1.192 的不可区分界及极限密度至少 1.42 的穷举检测界。有限代数搜索加局部纠错在 384 点盲测中检出 3/64。 | 构造有渐近成功保证的多项式方法，或证明指定模型下界。证明适用的检测界能否从独立边模型转移。固定边数无放回须另证。 |
| 保度交换对照 | 保持度数的有限步边交换给出实验对照 | 若要改成理论零假设，须给出精确分布或混合保证。不能把有限步对照当作均匀生成器。 |

**低次方法已有加强。** [两种模型的补充推导](../experiments/parity_weight/linear_density.md) 把独立边模型的计数损失改为 $\sqrt D$。在 $\bar m=4n$ 时，度数 $D\le\alpha(p)n$ 的似然投影给出均值分离障碍。这里的 $\alpha(p)>0$ 是依赖偏置的常数。有放回模型的相关界先限制到典型标签事件，转回原生成器需要统计量有一致幅值界。不能从该结论排除任意非线性读出。

**可分开的理论目标。** 按 $p$ 和密度求信息论阈值，再研究统计查询、低次多项式、SoS、有限域联合检验及一般多项式时间的阈值。复现实验先固定生成器、输入公开信息与见证阈值，报告两类错误。使用真实标签做的局部纠错实验只回答初始化需要多准。

[完整标签](../docs/results.md#ra8)的泊松窗口、[四星树信道](../docs/results.md#ra9)的关联恢复及[单点拆分](../docs/results.md#raq)的压缩最优值各有独立结论。树信道的 1.493 是当前证明的充分条件。

<a id="b4"></a>

### B4　平均情形和最坏情形的归约

目前没有从 [B2](#b2) 或双曲三维的网格实例到 [B3](#b3) 的保困难度归约。相同的密度、相似的残差或局部不可区分性都不保证输出分布正确。

- **需要的方向。** 若希望借检测算法解决最坏情形判定，要从最坏情形输入生成检测实例。正反两侧分别写出分布、总变差或其他足够的误差界，以及调用次数和最终成功率。反方向归约应另立命题。
- [直方图菜单定理](../docs/results.md#rat)在指定交换模型中精确计算可达的总变差。它允许无限制计算，尚缺保解和时间保证。
- [整表准确计数](../docs/results.md#rap)在加权模型中给出小子集的精确投影。[两个覆盖预算](../docs/results.md#rar)与[选取子系统](../docs/results.md#rao)把约束放在所选行上。把全部未选槽位也计入后，前面的子系统结论不能保证所需分布。
- **先处理可识别结构。** 检查顶点度数、短环、桥、填充分量和已知反编译算法是否区分归约输出与目标分布。只要一个统计量能区分，就应定位失效的分布主张。
- **结论边界。** [16 的修订说明](16_path_d_beyond_sos_and_hyperbolic_barriers.md#L8) 已撤回由单个代数缺陷、有限实验直接推出稀疏 LPN、Goldreich 生成器、Feige 假设或 P 与 NP 等价的说法。这些联系需逐一给出归约。

<a id="b5"></a>

### B5　非局部证书、切割轮数与凸松弛

| 分支 | 已有结果 | 可检验的下一问 |
|---|---|---|
| 导航图的线性扩展复杂性 | [135 §4.2](135_navigation_transfer.md#extension) 及[计数推论](../docs/results.md#r19n)用坐标面保留顶点覆盖多面体，再由有界度独立集下界推出 $2^{\Omega(N/\log N)}$。挂叶构造还给出已知最小值的最优解凸包例子。 | 区分所有可行解、所有最优解、单个固定费用求值以及一般算法的区别。 |
| 长奇偶依赖 | [06](06_nonlocal_global_weapons.md)、[17 §2](17_noisy_parity_and_kikuchi_dichotomy.md#L36)、[19](19_pasch_certificates_and_zero_diamond_steiner.md) 给出短构型与长依赖的不同表现。对偶距离为 $L$ 时，相应局部凸包加奇依赖割允许代价 $m/L$ 的分数点。 | 在无短证书的稀疏实例上，能否用可生成或可分离的全局证书认证固定正比例残差？有重量门槛时单独检查。 |
| 谱和代数 | [16](16_path_d_beyond_sos_and_hyperbolic_barriers.md) 包括模 $p$、SoS 与 AIP 的指定耦合、谱及条件核恢复。[射影商提升](../experiments/parity_weight/pasch_lift/README.md) 分开了 Pasch 打包与单一最大特征值的能力。 | 找到在长依赖、带噪和重量约束同时出现时仍稳定的可计算量。明确观察模型并用已知反例测试。 |
| CG 与完整分裂 | [早期模型](../experiments/parity_weight/pasch_lift/cg_rounds.md)、[21](21_extended_cg_rounds_and_quotient_lifts.md)、[23](23_split_closure_and_disjunctive_barriers.md) 依次处理 CG、受限支撑与任意分裂。[134](134_linear_split_rank.md) 将固定比例目标的任意联合分裂轮数下界从 $\Omega(\sqrt m)$ 提高到 $\Omega(m)$。 | [RA5](../docs/results.md#ra5) 在指定条件下已给出次线性目标 K 的 Θ(K) 轮。去掉扩张或价格条件后如何变化？在任意支撑下能否像有界支撑一样保护 $[2/s,1-2/s]^m$ 达线性轮？须区分一个分数点被切掉、整个盒子失效与松弛最优值改善。 |
| 几何 LP、SA、SDP 和 SoS | [02](02_slashline_b_hierarchies.md)、[12](12_path_b_sos_and_moment_embedding.md)、[40 §7](40_quadratic_euclidean_self_cover.md#L171) 处理低阶、固定次数和若干增长层数。[46](46_fixed_dimension_sos_rank.md) 证明固定 $d\ge2$ 欧氏单源无预算优化的最坏精确次数为 $\Theta_d(\sqrt n)$。固定次数且不限样本量时，单源最坏间隙仍等于 $g_1(\mathbb R^d)$。[59](59_symmetric_cover_exact_rank.md) 对一般单位费用覆盖、整数最优值 $k\ge2$ 给出精确次数的最坏阶 $\Theta(\min\{\sqrt{nk},n-k+1\})$。 | 同时令 $d,n,D$ 增长，求最坏间隙与精确次数的联合界，分别研究单源、全图有向、无向和双曲模型。区分固定次数、给定近似比与完全精确。 |
| 附加的几何有效不等式 | [03](03_geometric_cuts_anatomy.md)、[04](04_crucible_verdict.md) 的自覆盖闭包、极点对偶与谱不等式在有限构型上的效果不同。 | 能否用可多项式分离的割统一改进某个维数区间的保证？分别证明普遍有效性、分离算法和相对基础松弛的改进，特别检验高围长稀疏例。 |
| 平面匹配扩展 | [带私叶的多面计价](../docs/results.md#r19ya)、[完美匹配计数](../docs/results.md#r19yc)及[自由放置的二次界](../docs/results.md#r19fp)已定 | 指定旧图但允许部分转动时，哪些面之间可以共享？ |
| 实优化和折线 | [整数导纳的路径下降](../docs/results.md#r15b)和[有序访问](../docs/results.md#r19ov)给出不同的困难实例 | 明确何种数值范围和几何连通条件足以恢复可解性。 |

**补记 134 的适用条件。** 此前的独立复核稿留在工作目录，现已整理入仓。对每组不超过 $s$ 行的三元方程，要求接触的变量数至少为行数的 $1.9$ 倍。模型只含局部奇偶凸包和全部奇矛盾覆盖割。若 $s=\Theta(m)$、$n=O(m)$、整数最优值至少为固定的 $\varepsilon_0m>0$，则在原 $(x,z)$ 空间允许任意整数方向，认证这一目标的轮数仍为 $\Theta_{\varepsilon_0}(m)$。证明在同号系数足够多时共同取整少数坐标，其余情形转回有界支撑。综合稿第 20 章仍为较早的平方根版本。此结论没有加入 [B2](#b2) 的重量约束。

**证据分层。** [独立脚本](../experiments/verify_note23.py) 核验十点例的有限证书及共同取整算术。原有界乘子搜索不足以确认整轮存活。坐标析取的逐方向见证也不直接给出 Lovász–Schrijver 矩阵所需的联合见证。一般轮数推导见 [134](134_linear_split_rank.md)，仍值得单独复核。

**不能混用的模型。** 显式加预算 $S\le K$ 的不可行判定可在 $K+1$ 层推出矛盾。无预算优化没有这条局部化约束。这里 $n$ 在单源模型中不含源点，层数和多项式总次数也要分开。原始覆盖、扩展耦合、预置全部奇依赖割的模型各自保留定义。

## C　强网、几何实现与极值

各节保留方法、旧路线和待证加强版。[七组分项清单](../docs/geometry-frontiers.md)并列已定结论、适用条件和余题，逐条对应[锁定的研究说明](../docs/absorption.tsv)。

这里 $N$ 是输入规模，$r$ 是查询至少包含的样本数，整数门槛时记 $R=N/r$，一般写 $R=1/\varepsilon$。$\tau_r(P)$ 表示从 $P$ 中选点命中所有重查询的最小大小，$H(N,r)$ 是给定范围族中该量的最大值。$\alpha$ 表示逆 Ackermann 函数。

<a id="c1"></a>

### C1　自由三维点集能否同时支持所有门槛

[共同排列与块代价](../docs/geometry-frontiers.md#c1)和[可移动代表的余部秩](../docs/results.md#r12u)约束任何候选反例或构造。前者须先有昂贵门槛，后者需块内见证在独立移动下稳定。 [受限半径的增长律](../docs/results.md#r10p)可以同时实现至多线性的整个函数类。参数锥贴近少数超平面时有[另一上界](../docs/results.md#r10h)。

**核心问题。** 是否有绝对常数 $c>0$，使每个充分大的 $N$ 都能先选一组互异点 $P_N\subset\mathbb R^3$，对全部整数 $1\le r\le N$ 同时有

$$
 \tau_r(P_N)\ge c\min\{N,(N/r)(1+\ln(N/r))\}?
$$

每个门槛可以重新选网。要求共用的是输入点集。只要求任意大的 $N$ 已是有意义的弱化。若无法共用一组，可先研究 [C3](#c3) 的有界套数。

- **已知正面。** [36y](36y_simultaneous_ball_scales_on_one_point_set.md) 给多个指定尺度。[41](41_simultaneous_strong_nets.md)、[65](65_paired_ball_scales.md)、[66](66_universal_ball_sequence.md)、[75](75_strips_and_four_dimensional_scales.md)、[93](93_fixed_sequence_unit_balls.md) 从五维到四维单位球，已可用一条对数位有理点列覆盖全部门槛，并有无原子分布版本。手册原存在性目标不指定三维。
- **三维范围。** [79](79_shared_digit_paths.md)、[99](99_permuted_digit_paths.md)、[100](100_shared_permuted_paths.md) 研究共用低门槛样本。[110](110_threshold_profile.md) 在固定临界比例窗口共用样本得到首项。[117](117_shared_polylog_thresholds.md) 对每个预先固定的 $A$，可用一组点覆盖 $1\le r\le(\ln N)^A$。常数与点集可以依赖 $A$，不能改成随 $N$ 增长的幂。
- **连续点列与删点。** [第 10 章](../paper/geometric-transversals/chapters/10-exchanges.tex)将三维结果加强到同一有理点列。任取连续 $N$ 项，任留 $M$ 项，令 $Q=rN/M$。对每个固定 $A>0$，只要 $Q\le(\log_2 N)^A$，含公共内球的单位球已迫使选取 $\Omega_A(M\min\{1,(\ln N)/r\})$ 个点。更宽的次幂窗口有部分增益。另有[固定无原子分布](../paper/geometric-transversals/chapters/10-clocks.tex)对全部质量门槛给出 $\Omega(R[1+\ln(1+\ln R)])$，以及[独立抽样](../paper/geometric-transversals/chapters/10-occupancy.tex)的几乎必然发散结论。两者都还缺自由三维的全窗口完整对数。
- **已排除的构造。** [82](82_multitree_scale_obstruction.md) 限制两族层状块的乘积表，[83](83_multitree_sharpness.md) 给相应模型的紧例，[98](98_rectangle_scale_integral.md) 研究固定矩形表。[118](118_interval_scale_budget.md)、[119](119_sparse_digit_scale_obstruction.md) 限制区间开关与数字表。[120–123](120_all_balls_on_digit_samples.md) 分别覆盖特定数字样本上的表外球和允许碰撞的地址。[124–128](124_one_sided_information.md) 推进到受限三角形、椭圆和多项式柱面。每一步都要保留原来的支撑、查询或精度假设。 [第 12 章](../paper/geometric-transversals/chapters/12-samples.tex)另有擦除初位、截短前缀、方差障碍与平行线模型的界。共同五维行约束强于逐个实现查询。八维的相关重排能达到上面所需的多项式窗口，降到三维还缺实现。
- **跨模型对照。** [238](238_all_scales_for_tetrahedron_conflicts_with_linear_cuttings.md) 和 [239](239_one_sequence_of_parallel_triangle_obstacles.md) 在三维开四面体上给出一套对数位、全部门槛乃至固定序列的正例。对 C1–C3，下一步核对用一条三维球不等式代替四个面时，哪些数字窗口和余量能保留。四面体自身的紧阶不改变三维球的开放状态。
- **建议先做。** 固定 $I=[N^{1/3},N^{2/3}]\cap\mathbb Z$。尝试给同一自由三维样本在整个 $I$ 上的下界，或证明每个候选都在某个门槛跌至逐点最优值的消失比例。若有构造，再问能否使用单位球、对数位前缀的固定无限点列，以及一个固定无原子分布的几乎必然前缀结论。

<a id="c2"></a>

### C2　自由三维球的精度、间距与低共度构造

[最新分类](../docs/geometry-frontiers.md#c2)已把真实欧氏间隔、平方距离间隔和半径表分开。单半径临界带、对数位与完整对数同时达到、低共度的自由几何实现仍待解决。 已有[有限查询预算](../docs/results.md#r02q)、[管面曲率](../docs/results.md#r02b)、[固定运动](../docs/results.md#r02m)、[球迹半径谱](../docs/results.md#r10r)与[无净空球冠半径表](../docs/results.md#r11mc)的结果。

**单门槛。** 允许按 $R$ 改变输入，要求 $N=\Theta(R\ln R)$。能否用 $O(\log N)$ 位的数据坐标、球心及半径参数得到 $\Omega(R\ln R)$ 强网下界？分别记录数据端与查询端位长、半径或半径平方的编码。逐项实现某张指定表比实现同阶横截数要求更强。

| 子方向 | 已有结果 | 还可以做什么 |
|---|---|---|
| 短坐标 | [48](48_short_integer_ball_grid.md)、[49](49_congruent_balls_tangent_to_a_line.md) 给自由三维平方对数位构造。[109](109_short_interval_tables.md) 的半空间对数位结果依赖不同的实现。 | 尝试非平行中心或不同关联表。[85](85_parallel_ball_grid_precision.md)、[90](90_parallel_centers_arbitrary_radii.md) 的必要性依赖平行中心和指定表，不能当作一般下界。 |
| 支撑和查询限制 | [71](71_radius_counts_on_a_cylinder.md) 处理柱面共切球的半径种数。[72](72_grid_precision_obstruction.md)、[73](73_bit_bounds_for_cylinder_and_ellipses.md) 给柱面球、轴平行椭圆的精度限制。相应规模下对数位只达双对数阶。 | 去掉曲面支撑，单独核对第三坐标提供的自由度。双切椭圆的少点迹位数另见 [80](80_two_arms.md)、[81](81_two_tangents_precision.md)。 |
| 提升后的秩 | [十四列评价](../paper/geometric-transversals/chapters/11-darboux.tex)秩至多 12 时无条件线性，至多 13 时 $B$ 位给 $O(\min\{N,R[1+\ln\min\{R,B\}]\})$。[移动方程](../paper/geometric-transversals/chapters/11-uniform.tex)有 2 至 13 条逐点约束的完整分档。移动方程对的线性强网阈值为 $\gamma^3$，固定片数覆盖阈值为 $\gamma^4$。 | 对数位构造需同时绕开低秩和小残差限制。不能从维数或实数间隔直接推出有理位长。 |
| 数值秩与残差 | [归一化评价矩阵](../paper/geometric-transversals/chapters/11-moments.tex)的 $s_{15-m}$ 对 $2\le m\le13$ 具有和逐点残差一致的线性锐阈值。[配对投影](../paper/geometric-transversals/chapters/11-paired.tex)给出 $s_2=O(\sqrt\gamma)$ 的线性网。11、13 条方程的线性阈值对任意固定 $q>0$ 成立。 | 七方程若仅有 $M_1=O(\gamma^{3/2})$，能否仍给出逆 Ackermann 上界？十方程若 $M_1=O(\gamma)$，能否得到线性上界？ |
| 平均残差的次线性区 | [平均残差幂律](../paper/geometric-transversals/chapters/11-mean-powers.tex)给出 $M_q\le K\gamma^p$ 时的 $\Theta(R^{3/(3+2pq)})$，适用范围为十或十一方程且 $p\ge2$，十二或十三方程且 $p\ge1$。 | 逐点残差的常数档不能直接移到均值约束。其余临界或次临界矩须按方程数逐项核对。 |
| 原始三维球的平方距离间隔 | [平方距离间隔](../paper/geometric-transversals/chapters/11-paired.tex)为 $\eta$ 时，最优中心的 $q$ 阶尺度给出 $O_q(R\ln(2+V_q^2/\eta))$。球心与半径均可无界。 | 确定每个给定有限比值下的紧阶。$\eta$ 与提升后单位法向量的间隔 $\gamma$ 不能互换。 |
| 乘积表与扰动 | [乘积表](../paper/geometric-transversals/chapters/11-product-precision.tex)在指定召回率、假阳性预算 $F$ 及固定字母表下，深度 $L$ 的最优位数为 $\Theta(L^2/\ln(2+F/L))$。 | 研究表外实现。[第 11 章](../paper/geometric-transversals/chapters/11-entropy.tex)将短编码难例与有限熵密度的异常抽样联系起来，须保留相应的块长与概率假设。 |
| 密度与点间距 | [67](67_entropy_ball_nets.md) 给单尺度熵界。设 $S=\operatorname{diam}(P)/(N^{1/3}\min_{x\ne y}\|x-y\|)$。[68](68_spread_ball_nets.md) 的三维界在未饱和区相差 $\sqrt{\ln S}$ 与 $\ln S$，四维以上已匹配。 | 确定三维对 $N,R,S$ 的联合紧阶。相距很近与表示所需的绝对位数不是同一条件。 |
| 低共度高平均度 | [29](29_last_breath_alteration_and_s3_frontiers.md)、[30](30_volumetric_paradox_and_moat_collapse.md) 讨论抽样、容器法和构型限制。[102](102_projected_ball_order.md)、[103](103_sparse_ball_incidence.md) 在对数位下限制稀疏关联，[112](112_overlap_entropy.md) 放宽了交集但仍要求投影分散。 | 原单对数下界已绕开这一途径。当 $r=\Theta(\ln N)$ 且每对点至多共属常数条 $r$ 元边时，[103](103_sparse_ball_incidence.md#L9) 在对数位下给出 $N^{1+o(1)}$ 的边数上界。去掉精度限制后，平均度能达到 $N^\delta$ 吗？也可尝试在精度受限时去掉投影分散假设。 |

<a id="c3"></a>

### C3　覆盖一段门槛最少要准备多少套样本

[圆柱面的精度下界](../docs/results.md#r12q)与[共同次序表](../docs/geometry-frontiers.md#c3)提供两个对照。前者允许任意球，后者须按指定块结构选择。 [共同次序整窗](../docs/results.md#r12n)、[部分对齐的临界保证](../docs/results.md#r12j)、[指定球冠存储](../docs/results.md#r12k)和[多项式区间联合近似](../docs/results.md#r12lp)分别计价。一般球的常数套问题仍然开放。

在给定的输入类 $\mathcal A_N$ 内计算逐门槛极值 $H(N,r)$。固定 $0<\eta<1$，令 $K_\eta(I)$ 为最小的 $k$，使存在 $P_1,\ldots,P_k\in\mathcal A_N$，每个 $r\in I$ 都有 $\max_i\tau_r(P_i)\ge\eta H(N,r)$。可按门槛选套，不能按门槛另造输入。

**统一比较。** 令 $U_I=N^{-1}\sum_{r\in I}H(N,r)$，$V_I=N^{-1}\max_{P\in\mathcal A_N}\sum_{r\in I}\tau_r(P)$。当 $V_I>0$ 时有
$$
 \eta U_I/V_I\le K_\eta(I)\le1+\lfloor\ln N/\ln(1/\eta)\rfloor.
$$
左侧对每个门槛把最好的样本换成所有样本之和。右侧把正的 $H(N,r)$ 按公比 $1/\eta$ 分组，每组只取最大门槛的最优样本。若只要求部分门槛达标，可把左侧分子的求和限于达标门槛。

对于 $I=[N^a,N^b]\cap\mathbb Z$，固定 $0<a<b<1$，综合稿第 12 章给出以下范围。

| 同一输入类内比较 | 已有下界 | 已有上界 |
|---|---|---|
| 多项式位数的平面输入，任意轴平行椭圆 | $\Omega((\ln\ln N)^{1/64})$ | $O(\ln N)$ |
| 同精度的抛物柱面输入，任意三维球 | $\Omega((\ln\ln N)^{1/64})$ | $O(\ln N)$ |
| 对偶轴平行矩形，输入是矩形，选矩形覆盖深点 | $\Omega_\eta(\ln N)$ | $O_\eta(\ln N)$ |

**已知紧阶。** [对偶矩形](../paper/geometric-transversals/chapters/12-localized.tex)对任意整数窗口 $1\le u\le v\le N$ 都满足
$$
 K_\eta([u,v])=\Theta_\eta\!\left(1+\ln_+\frac{v}{\max\{u,\lceil\log_2(2N)\rceil\}}\right).
$$
这里 $\ln_+x=\max\{0,\ln x\}$。这也给出窗口短到什么程度可以共用常数套样本的判据。

**其余情形。** 不限坐标位数，存在绝对常数 $\eta_0>0$，用[同一单位圆柱面](../paper/geometric-transversals/chapters/12-cylinder.tex)上的 $O(\ln N/\ln\ln N)$ 套样本即可同时达到自由三维球各门槛最优值的 $\eta_0$ 倍。在抛物柱面上允许球半径变化也有类似结论。这里的目标比例和编码条件与表中不同。仍需确定椭圆及抛物柱面球的套数紧阶，解除坐标预算后能否证明发散，以及自由三维能否只用常数套。可对比 [98](98_rectangle_scale_integral.md)、[126](126_tree_exclusive_packing.md)、[127](127_axis_ellipse_scales.md)、[128](128_separated_polynomial_scales.md) 的积分估计。

<a id="c4"></a>

### C4　变化的轴比范围与受限支撑

[等面积构造](../docs/results.md#r05b)已经允许相邻轴比商仅为五。任意列表的剩余问题见 [C4](../docs/geometry-frontiers.md#c4)。 [七点二比例](../docs/results.md#r05t)的临界商满足 $101/50\le g_*\le g_\circ<2.36550083843853$。剩下的有限极值问题是受限三参数族是否已经全局最优。

**固定形状已经解决。** [36x](36x_multiscale_triangle_packing.md) 解决双参数三角形、一般轴平行椭圆和三维球的单对数阶。[38jv](38jv_formal_sharp_bound_in_every_fixed_ellipse_bucket.md)、[38jw](38jw_single_ratio_and_exact_finite_extrema.md) 确定单一轴比原始强网为 $\Theta(R)$，任意固定正宽有界轴比区间为 $\Theta(R\alpha(R))$。旧 2b 的普遍线性猜想已否定。固定桶的弱网为线性，对偶强网为 $\Theta(R\ln(2+\alpha(R)))$，见 [32](32_tightening_four_pillars.md)、[38jo](38jo_transposed_tables_and_sharp_dual_nets.md)。

1. **形状与中心线的联合预算。** [129](129_uniform_ellipse_aspect_bound.md)、[130](130_uniform_dual_ellipse_aspect_bound.md)、[131](131_ellipse_aspect_review.md) 的完整区间结论已包含在[第 5 章](../paper/geometric-transversals/chapters/05-bucket.tex)的联合定理中。$R\ge2,c>1$ 时，轴比在 $[1/c,c]$ 内任取至多 $s$ 种，中心限在至多 $t$ 条水平或竖直线上，令 $U=\min\{s,t,R\}$。原始强网最坏阶为 $R[1+\alpha(U)+\min\{\ln U,\ln(1+\ln c)\}]$，对偶为 $R[\ln(2+\alpha(U))+\min\{s,\ln t,\ln R,\ln c\}]$。若比例表预先给定，[等距偏移与几何趋近](../paper/geometric-transversals/chapters/05-offsets.tex)已有紧阶。任意指定列表对相对间距的依赖仍待分类。
2. **任意窄桶。** [38jx](38jx_integral_certificates_and_arbitrarily_narrow_buckets.md)、[38jy](38jy_local_ellipses_and_exposed_convex_data.md) 保留了可任意指定的窄邻域与局部下界。允许无限精度时，正宽且宽比一致有界的区间即使随门槛收窄，也不能仅因“几乎圆”而恢复线性。若再限制精度，需跟踪桶宽与实现代价。
3. **固定支撑弧。** [38jz](38jz_one_smooth_arc_for_all_thresholds.md) 构造固定光滑弧，各门槛仍可选不同有限样本。[38ka](38ka_analytic_arcs_and_infinite_order_contact.md) 给固定实解析紧弧的线性界，以及非零曲率光滑弧线性失败所需的无限阶接触条件。可继续研究更精确的充要条件。单有无限阶接触不够，例如弧本身就是椭圆的一段。此问题与 C1 共用整个有限样本的量词不同。 [凸体边界与紧区间形状律](../paper/geometric-transversals/chapters/05-ratios.tex)已有最坏阶及曲率判据。[弧和形状律同时给定正则性](../paper/geometric-transversals/chapters/05-two-moduli.tex)时，整个类都有线性网的充要条件为 $m\ge d$ 且 $\Omega(t^{m-d}\omega(t))=O(t^p)$。一般情形取 $(d,p)=(4,2)$，无轴向切线或斜率绝对值上确界小于 3 时取 $(3,1)$。它判断整个函数类，仍可研究给定一对具体函数。
4. **平移族与形状推广。** [50](50_translates_and_lp_balls.md) 给正曲率光滑凸体平移的单对数下界，匹配上界使用有限 VC 维。三维 $\ell_p$ 单位球在 $1<p<\infty$ 为单对数阶，$p=1,\infty$ 为线性。后续可单独比较局部退化曲率、平坦片与有限精度对构造的影响，区分固定形状平移与任意伸缩。
5. **全轴仿射形状律。** [第 5 章](../paper/geometric-transversals/chapters/05-global.tex)对半轴 $\exp(g(s)\pm s)$、$g(s)=\lambda s+c$ 的所有平移给出分界。$|\lambda|\ge3$ 时两侧均线性，$|\lambda|<3$ 时对偶为完整对数，原始至少为双对数。$|\lambda|=1$ 时原始也是完整对数，其余内侧斜率的原始紧阶待定。

<a id="c5"></a>

### C5　三点球迹、有限极值与遗漏数

[十五点稳定区](../docs/results.md#x15b)内全部旧点同时扰动，再任意加入一点仍无法得到 12。这个排除与 68 个精确点对的必要条件相互独立。

写 $H_N=H(N,3)$，样本在三维，查询为有界开球。研究对象是完整球与样本的交。证书里列举一批球给出下界，不能单独给出对其余所有球的上界。

| 样本数 | 现状 | 复核入口 |
|---|---|---|
| 6 至 10 | $H_N=N-3$，特别地十点已否定 $\lfloor 2N/3\rfloor$ 上界 | [小规模证书](../lean/critical/README.md) |
| 11 至 15 | $H_N=N-4$。对所有 $N\ge11$ 均有 $H_N\le N-4$。 | [39，十一点计算机辅助上界](39_three_point_ball_extremals.md)、[52](52_lean_finite_ball_witnesses.md) |
| 16、17、18、19 | 分别为 11 或 12、12 或 13、13 或 14、14 或 15 | [57](57_nineteen_point_triples.md)、[62](62_sixteen_sign_obstruction.md) |

**最小可攻实例。** $H_{16}=12$ 要求一组真实 16 点，使每个五点子集都含有一条相对于整个样本的三点球迹。[第 7 章](../paper/geometric-transversals/chapters/07-ceiling.tex)已证明，至少 68 对点本身也必须是球迹。在恰有 68 对的情形，令 $e_j$ 为任取 $j$ 点所诱导的非球迹点对数的最大值，则 $(e_{12},e_{13})$ 仅余 $(32,36),(32,37),(33,37)$。第一种情形中，28 边十一点集至多有一个内部四度点，32 边十二点集至多有两个。含两个内部四度点的 6,111 个十一点核心已逐一复算，详见[复算范围](../docs/proof-sources.md)。即使排除全部等号情形，仍须检查超过 68 对的候选。故 $H_{16}=11$ 或 $12$ 尚未判定。

**较大规模。** [77](77_grid_corner_triples.md)、[78](78_mixed_radix_paths.md) 给出固定 $r\ge2$ 时 $N-H(N,r)=\Theta_r(N^{1-1/(r-1)})$，三点时为平方根阶。[110 式 (2)](110_threshold_profile.md#L9) 在三维球和轴平行椭圆上给出 $r\ge2$ 且 $N/r\to\infty$ 时

$$
 \ln\frac{N}{N-H(N,r)}\sim\frac{\ln(N/r)}{r-1}.
$$

[110 式 (1)](110_threshold_profile.md#L3) 还给出 $H(N,r)\sim N(1-\exp(-\ln R/r))$。当 $\ln R/(r-1)$ 有界时，式 (2) 足以把遗漏数确定到相对误差 $o(1)$。要补的是该比值发散时的小差值，尤其固定 $r\ge3$ 的首项常数或上下极限，以及同一输入能否兼顾多个门槛的精度。[43](43_finite_ball_scale_above_five_halves.md)、[54](54_moment_curve_clusters.md) 的有限窗口破 3 与 [45](45_joint_sample_threshold_bounds.md) 的增长阶已单独回答。

**保留的有限对照实验。** [35 §5](35_general_axis_ellipses_holy_grail_and_bisection_frontiers.md#L153) 从 $N=29,r=4$ 的椭圆证书 $60/29$ 出发，提出在 $45\le N\le95$、$r\in\{5,6,8\}$ 上比较指数拉伸点集上的椭圆和三维球。[33 §3](33_open_problems_and_next_frontiers_roadmap.md#L81) 还提出在统一尺度比较轴平行椭圆、三维球、三维球面上的球冠和四维半空间。分别记录固定实例的精确值、搜索所得最好下界和普遍上界。已报告的有限窗口破 3 没有完成整张对照表。

<a id="c6"></a>

### C6　空球接触、空单形与多胞体刻面

[单项式支撑构造](../docs/results.md#r14s)已在每个固定维数至少五时给出多项式级的节省。[四维分叉逆定理](../docs/results.md#r13i)只约束指定超图。全体刻面和最大面长各余数的不同问题见 [C6](../docs/geometry-frontiers.md#c6)。

令 $\alpha(Q)$ 是不包含任何完整刻面的最大顶点子集大小，横截比为 $1-\alpha(Q)/N$。这一节的 $\alpha(Q)$ 是独立数。严格空球接触要求内部无样本，边界恰含指定顶点，不能和 C5 普通开球迹互换。

- **趋近一的速度。** [104](104_pair_branch_tetrahedra.md)、[105](105_formal_branch_tetrahedra.md) 给出四维内接单纯多胞体横截比可趋于一，书面构造的独立数上界为 $(1+o(1))N\sqrt{\ln\ln N/(2\ln N)}$。[107](107_polynomial_facet_decay.md) 在固定 $d\ge5$ 给出 $O_d(N^{1-1/((d-1)^2+1)}(\ln N)^2)$。两者都是构造侧。需给普遍下界或更快的构造，特别是四维能否有多项式改进。对应 Dobbins–Lee 1.9。
- **禁止单纯形刻面。** [106](106_no_simplex_facets.md) 证明每个固定 $d\ge6$ 有所有刻面至少含 $d+1$ 个顶点而横截比趋于一的例子。原存在性问题已有答案，接着问五维、四维是否也能做到。不要把内接单纯情形的结论直接搬来。
- **接触数与门槛。** [76](76_empty_sphere_triangles.md)、[86](86_regular_empty_triangles.md) 把空球面三角形独立数的构造上界推进到 $(1+o(1))N(\ln\ln N)^2/(\ln N\,\ln\ln\ln N)$，点坐标只用对数位。最佳速度仍可研究。[32 §2.1](32_tightening_four_pillars.md#L74) 的富刻面计数常数 8 与空球线性网的规模条件分开。固定四点接触且 $\varepsilon=4/N$ 时，[104](104_pair_branch_tetrahedra.md) 已能迫使网大小接近 $N$，所以无规模条件的 $(2+o(1))/\varepsilon$ 不成立。可研究从固定接触数到大样本条件之间的转变。

<a id="c7"></a>

### C7　包络、几何实现与旧构造的剩余问题

1. **三阶 Davenport–Schinzel 词。** [38jp](38jp_depth_two_pairs_and_real_envelopes.md) 已给全实轴三次多项式包络严格胜者换名次数 $\Theta(n(1+\alpha(n)))$，以及固定桶椭圆并集复杂度和二重覆盖列对数的紧阶。[第 4 章](../paper/geometric-transversals/chapters/04-lattice.tex)还给出对数位整数系数的紧阶以及最短禁词之一 ACBCBA。此词首尾同标，强制全部三次项相同，消去三次项后不可能出现 CBCB。对长度 $m\le5$ 的三阶词，把切换点固定为 $1,\ldots,m-1$，所需的最大绝对整数系数的最坏值恰为 13。上界见 [23 个整数表](../lean/analysis/EpsNetsAnalysis/Transversals/Words/Catalogue.lean)，[下界](../lean/analysis/EpsNetsAnalysis/Transversals/Words/Height.lean)由 ABCBC 的三次相交强制。一般三阶词恰好作为整个包络词的判别仍可研究。只要求在有限横标上读出子序列需另立问题。 [一般次数的时刻极值](../docs/results.md#r04t)与[三次最大长度至 25 字母](../docs/results.md#r04m)已有答案。 对 $N$ 条有理三次式，[常数偏移匹配](../docs/results.md#r04a)已有 $(3/2-o(1))N$ 对的下界。固定单位平移时[最小所需域次数](../docs/results.md#r04d)的最坏值为 $9^m$。配对数上界另问。
2. **135 点跨层表已实现。** [29 §3.3](29_last_breath_alteration_and_s3_frontiers.md#L99) 的旧问题由[第 7 章的切换前缀构造](../paper/geometric-transversals/chapters/07-prefix-balls.tex#L10)回答。取 $q=3,d=4$，同一批有理点上同时实现 621 条三点迹、216 条四点迹以及其余查询。[X135](../docs/results.md#x135) 还给出另一套整数点。规定的三点迹需要 61 个点，该整数样本上所有至少含三点的球需要 87 个。$H(135,3)\ge87$，一般最坏值的等号未证。
3. **旧 Target 1 与 Target 2。** [38gv](38gv_affine_envelope_deletions_and_scale_free_coupled_kernels.md) 对两个耦合核给出不依赖横坐标跨度的线性结论。[38gu](38gu_corridor_cost_fragmentation_and_pocket_checks.md) 则排除了原三步口袋直接构成层流树、共振扇区总游程数无条件线性的两条中间猜想。自由全轴三次式则已有 [38jl](38jl_recursive_realization_by_full_cubics.md) 的严格有限表，[38jn](38jn_formal_proof_and_second_moment_for_full_2b.md) 与 [38jo](38jo_transposed_tables_and_sharp_dual_nets.md) 在表及其转置上给出超线性下界，再转成真实椭圆。因此普遍线性目标不能继续作为待证引理。仍可问哪些受限的系数、接触或走廊条件允许线性上界。
4. **历史证明方法。** [38ig](38ig_unique_mixed_pairs_and_cross_row_mass.md#L78) 的谱半径判据、[38ja](38ja_full_window_quadratic_exclusions_and_shared_envelopes.md) 与 [38jb](38jb_triangular_signs_on_all_retained_suffixes.md) 的二次约束仍可用来分析受限族。若某个统一估计将推出已否定的 2b 线性猜想，应在 [38jl–38jn](38jl_recursive_realization_by_full_cubics.md) 的构造上定位失效条件。详细历史见 [37](37_fat_ellipse_union_and_strong_nets.md)。
5. **十点的 20 条指定标签。** [29 §3.2](29_last_breath_alteration_and_s3_frontiers.md#L87) 以 $v_0,\ldots,v_4,a_0,\ldots,a_4$ 为标签，要求同时切出 $\{a_i\}\cup\{v_k:k\ne i,j\}$，其中 $i\ne j$。球冠可实现全部 20 条，[三维有界球最多同时实现 19 条](../docs/results.md#r07t)，即使全部十点可自由放置且允许额外球迹。四点可被球切出并不保证它们张成凸包的刻面，旧立体角论证不能排除可实现性。[32 §4](32_tightening_four_pillars.md) 的范围族严格包含用其他见证成立，不依赖这张表。
6. **七元三列。** [给定坐标的证书](../paper/geometric-transversals/chapters/07-rosters.tex)确定 49 条仿射三元组恰有 45 条可实现。其余四条的不可行性依赖这组坐标。[换点后已有 46 条](../docs/results.md#x46)，能否实现全部 49 条仍待判定。素数 $p\ge5$ 时，全部实现会把保持查询族的站点等距置换群阶限制在四以内。 [大素数与预测逆定理](../docs/geometry-frontiers.md#c7)需要全竖直标签或给定端点等额外假设。

**可迁移的新限制。** [248](248_width_normalized_switches_on_polynomial_envelopes.md) 在整轴多项式上对相对间隔的平方根求和，限制同一条词允许怎样的领先量。[250](250_relative_envelopes_of_piecewise_rational_functions.md) 对部分定义的有理函数，给相对于基线的选段界。无权三阶词的精确判别、七元三列的完全实现仍须单独解决。

<a id="crosswalk"></a>

## 旧编号与当前去向

[最初导航稿末尾四问](../paper/manuscript.tex#L917) 分别对应 A3、A4、已回答的三维球单对数下界、B5。[11](11_focs_stoc_roadmap.md) 的路径 A 对应 A2–A5，路径 B 对应 B5，路径 C 对应 A4、C1–C7，路径 D 对应 B2–B5。最初两条算法目标汇于 B1。详见[本阶段计划](136_exact_algorithm_plan.md)。旧编号按原文保留。综合稿末章的四节依次对应 C1–C3、C4 与 C7、C5–C6、A4 与 A2。其余分支仍沿用本页编号。

| [33 §2](33_open_problems_and_next_frontiers_roadmap.md#L40) | 对原题的回答 | 后续入口 |
|---|---|---|
| 1 三维球 | 已有 $\Theta(R\ln R)$，自由三维还可等半径、共切直线。[49](49_congruent_balls_tangent_to_a_line.md)、[51](51_lean_congruent_balls.md)、[108](108_interval_switches.md) | [C1](#c1) 共用样本、[C2](#c2) 位数 |
| 2 轴平行椭圆 | 2a 一般情形为单对数阶。2b 固定正宽有界桶的线性猜想被否定，上下界已匹配。[形式命题](../lean/analysis/EpsNetsAnalysis/TwoB/Question.lean) · [复核范围](../lean/analysis/checks/TwoB.md) | [C4](#c4) 有限轴比集与精度、[C7](#c7) 可实现性 |
| 3 矩形弱网 | [53](53_rectangle_piercing_and_weak_nets.md) 给出加权弱网最坏规模的上下界 $\lfloor R\rfloor$ 与 $74R$，故为线性阶。 | [C3](#c3) 研究的对偶矩形是另一对象 |
| 4 半空间首项和全尺度存在性 | 固定 $d\ge4$ 的首项为 $(\lfloor d/2\rfloor-1)R\ln R$，原提 $d/2$ 系数被排除。[44](44_halfspace_leading_constants.md)、[108](108_interval_switches.md)、[116](116_interval_review.md)。[93](93_fixed_sequence_unit_balls.md) 回答未指定三维的存在性问题。 | [C1](#c1)、[C3](#c3) |
| 5 三点的 $2N/3$ 界 | 十点反例。另问 $N-3$ 等号时，最大规模是十点。 | [C5](#c5) |
| 6 有限窗口和增长阶 | [54](54_moment_curve_clusters.md) 的 $N=66,r=10,\tau=20$ 给 $100/33>3$。[45](45_joint_sample_threshold_bounds.md) 给固定有理 $N/r=R$ 的归一化上确界随 $R$ 按 $\Theta(1+\ln R)$ 增长。 | [C5](#c5) |
| 7 欧氏导航间隙 | 高维主项已有答案，欧氏三维尚缺精确值。 | [A4](#a4) |

**统计口径。** 七项合计六项回答、一项部分回答。手册 §47.6 的第 3、4、5、6 题、Wiernik–Sharir 的存在性问题、Dobbins–Lee 1.4 和 1.6 的具体对应见 [55](55_research_review_guide.md#L35)。这些统计有重叠，不能相加。

## 后续怎样更新

在对应编号下写清输入、量词、当前最强界和下一步。出现新结论时附上证明位置，说明是否带假设，哪些由有限枚举或 Lean 验证。若旧猜想被反例否定，保留反例和可继续的受限版本。新问题用子编号追加，以免旧引用失效。原始文件按研究时期保留，[按方向索引](research_sources.md) 便于回看每条路线的推导。
