# 132　从 ANN 到计算复杂性与离散几何的待研究问题

**2026-12-13 更新**　[本阶段精确算法计划](136_exact_algorithm_plan.md) · [按主题查原始笔记](research_sources.md) · [原七项路线图](33_open_problems_and_next_frontiers_roadmap.md#L40) · [合并结果与复核范围](55_research_review_guide.md) · [维数归约候选证明](133_dimension_parameter_hardness.md) · [完整分裂的线性轮数](134_linear_split_rank.md)

研究从一个构图问题开始。给定数据点和边数预算，能否让每个源点对每个样本目标都至少有一步严格靠近目标的选择？有向图允许逐源求最小覆盖，进而引出了半空间、整数间隙和证明复杂性。研究覆盖的极值又产生了强网、包络和多胞体问题。回到实际检索，还要处理量化误差、搜索路径和样本外查询。

**怎么读。** 本页按研究对象安排 17 组问题。编号对应这次盘点，组内的子问题可以独立推进。状态只表示我们手头的证据。已回答的原题、推翻的猜想、尚缺的一步和另提的加强版分开列出。

## 本阶段先做什么

**主攻 [B1](#b1) 的最坏情形精确判定。** 具体目标是对任意最大度至多三的简单图，找出能保住最优顶点覆盖的少量局部选择，同时把每个递归子问题缩小一个固定比例。它可以直接联系到 3-SAT。研究不依赖平面装置拼接、种植检测或几何强网的后续问题。

| 工作 | 下一次要交付的结果 | 独立复核 |
|---|---|---|
| [B1.1 归约](136_exact_algorithm_plan.md#transfer) | 核对 $M$ 个子句到 $9M$ 个图顶点，再到至多 $21M+2$ 个几何点的规模和三种预算 | [135](135_navigation_transfer.md) 为候选证明。重点检查无向边共用、去平局和反向还原 |
| [B1.2 精确算法](136_exact_algorithm_plan.md#batch) | [Petersen 图](136_exact_algorithm_plan.md#pilot) 的最小代表数为 2。先在连通非二部三正则图上找至少需要 3 个的例子，同时研究怎样避免枚举全部后续选择 | [分批选择核验](../experiments/verify_exact_batches.py) 已有路径与环公式和两个方向的切分对照 |
| [B1.3 失败条件](136_exact_algorithm_plan.md#limits) | 在连通非二部三正则图上检验换组能否避开指数级代表数 | 固定切分分离仍成立。[新的立方码族](../experiments/frontier_followup/b1-all-split-representatives/README.md)证明任何极大独立集与平衡切分的显式代表表都可需指数规模；这不妨碍只保一组全局最优 |
| [B1.4 时间界](136_exact_algorithm_plan.md#time) | 把分组、生成、筛选和递归的全部费用换回子句数，先争取改进确定性 $2^{O(M/\sqrt{\log M})}$ 基准 | 分别记录受限图族、任意 3-SAT 和全体 NP 的结论 |
| [B5 表示与证明](#b5) | 复核导航多面体的扩展下界，另求次线性残差目标的分裂轮数 | 描述全部最优解和计算最优值分开研究 |

**可独立推进。** [A1](#a1) 真实检索、[A2](#a2) 平面无向拼接、[A5](#a5) 维数归约复核继续保留。[B2](#b2) 研究最坏情形的固定间隙，[B3](#b3) 可先固定 $p=0.52$、密度 4，[B4](#b4) 另核对分布归约。几何线优先 [C1](#c1) 自由三维球同一样本和 [C2](#c2) 位长。短题可选 [A4](#a4) 三维常数、[C4](#c4) 有限轴比集、[C5](#c5) 的 $H_{16}$ 或 [C6](#c6) 刻面横截速度。

## 全部方向

| 编号 | 研究对象 | 当前还缺什么 |
|---|---|---|
| [A1](#a1) | 真实向量检索 | 路径长度、动态候选、量化与复核策略 |
| [A2](#a2) | 平面无向精确判定 | 任意规模统一拼接，或独立算法与归约 |
| [A3](#a3) | 平面无向逼近 | 欧氏 PTAS 与困难性，双曲改进 |
| [A4](#a4) | 单源覆盖的三维 LP 常数 | 欧氏与双曲精确值、点对深度 |
| [A5](#a5) | 维数与运行时间 | W[1] 候选证明的独立复核、增长维数的算法权衡 |
| [B1](#b1) | **当前主线**　从严格导航预算到 3-SAT | 精确归约复核、分批选择的生成算法、能传回原问题的最坏时间界 |
| [B2](#b2) | 重量受限的奇偶判定 | 高围长、严格双正则与固定比例间隙同时成立 |
| [B3](#b3) | 无标签种植检测 | 线性密度下的多项式强检测、统计阈值与计算阈值 |
| [B4](#b4) | 平均情形与最坏情形 | 保持分布与成功率的归约 |
| [B5](#b5) | 非局部证书及证明复杂性 | 分裂轮数与残差的关系、松弛次数与间隙的联合规律 |
| [C1](#c1) | 自由三维球，同一样本 | 全部门槛、固定点列、分布版本 |
| [C2](#c2) | 自由三维球，单个门槛 | 对数位精度、点间距和重叠结构 |
| [C3](#c3) | 多套样本的代价 | 椭圆、柱面球、对偶矩形的套数紧阶 |
| [C4](#c4) | 轴平行椭圆 | 有限轴比集、精度与支撑弧限制 |
| [C5](#c5) | 球迹的有限极值 | 16 至 19 点、遗漏数常数与门槛过渡 |
| [C6](#c6) | 空单形与刻面横截 | 最优速度、禁止单纯形刻面后的最低维数 |
| [C7](#c7) | 包络与有限表实现 | 三阶词、十点的 20 条标签与 135 点跨层表 |

## A　导航图、近似搜索与维数

<a id="a1"></a>

### A1　实际搜索的决策稳定性

**查询与存储同时收紧。** [常度数导航](../experiments/frontier_followup/a1-linear-degree-exact-retrieval/README.md)在加性误差下以线性边支持精确查询；[相对向量误差](../experiments/frontier_followup/a1-relative-vector-navigation/README.md)模型给均匀立方体查询期望常数次精确读数，不适用于任意相对标量评分。

**分支推进。** [有向 kNN 的自适应误差与精确终止](../experiments/frontier_followup/robust-knn-trajectory/README.md)给可核验的路径上界：满足覆盖与邻域条件时，舍入可改变整个中间路径而不损失真实最近邻；均匀立方体样本上保证次线性评分。对真实嵌入、剪枝图和一般 Beam Search 的外推仍待证。

早期论文 *When Does Low-Bit Quantization Preserve the Decisions of Vector Search?* 第 11 节第 27 页留下以下三问。该文及其原始数据不随本仓分发。已有分析将比较翻转分为真实间隔小和差分误差大两种来源，用共享端点协方差及精确运行回放联系建图决策与邻居表变化。

1. **路径长度。** 能否从表征几何预测一个有用的路径长度上界？先固定搜索规则、入口、查询分布和停止条件，再把比较风险沿路径累积。要说明该界在哪些分布上优于直接按候选总数求和。
2. **自适应候选。** Beam Search 的后续候选由先前比较决定。先把两次运行耦合到第一处分歧，再区分首次分歧概率、分歧后重新会合、最终召回损失。固定候选排序的结果不能直接覆盖自适应过程。
3. **量化设计。** 能否从预采样协方差选旋转、位宽和精确复核门槛？固定内存和距离计算预算，分开记录比较翻转、邻接表变化、召回及搜索工作量。参数选择与验证使用不同样本。

**实验顺序。** 先在可调的合成分布中分别改变内在维数、各向异性、密度、间隔及位宽，保留精确运行对照。再在保留的真实嵌入上检验迁移。可借用 [67](67_entropy_ball_nets.md) 的单尺度熵和 [68](68_spread_ball_nets.md) 的间距比作为候选解释量。两篇的球强网定理本身没有证明任何检索性能保证。

<a id="a2"></a>

### A2　二维无向最少边可导航图的精确复杂性

**局部任意有理价仍可精确。** [有价代表基](../experiments/frontier_followup/a2-rational-option-basis/README.md)在归一化普通剩余匹配边价格有界时支持任意有理局部选项价与顶点偏移，不要求双胞类型少。一般所有价格位复杂度精确仍开放。

**三行完整笛卡尔模型的 k-only 随机 FPT。** [单侧删除与外代数筛](../experiments/frontier_followup/a2-all-port-exterior/README.md)处理所有端口与任意相互依赖：多项式有界整数价精确、一般有理价有随机相对误差近似；任意二进制大整数价的位复杂度精确算法、以及非笛卡尔模型仍开放。

**任意有理价的四端口精确算法。** [带价双胞类型压缩](../experiments/frontier_followup/a2-weighted-twin-ports/README.md)在残余图有有界种类可删带价顶点时给确定性 FPT，允许密集和环状相互作用；不等同于一般仅按 k 参数化。

**任意拓扑的两端口碰撞。** [彩色完美匹配归约](../experiments/frontier_followup/a2-two-port-colored-matching/README.md)给有界整数价的随机化精确 FPT、一般有理价的近似方案；[三／四端口实构造](../experiments/frontier_followup/a2-forced-three-four-port/README.md)分别达到 k=5、6 的必要界，不被该归约覆盖。

**匹配因子压缩。** [碰撞块因子树](../experiments/frontier_followup/a2-collision-factor-tree/README.md)在有界主图树宽或满足端口条件的因子森林中保留精确最优；真实几何中可有任意多独立强制碰撞块。一般仅按 k 参数化仍开放。

**两个例外点不可能发生共享后缀碰撞。** [相邻例外点证书](../experiments/frontier_followup/a2-neighbor-live-collisions/README.md)进一步把匹配调用减至 $O(\log N)$；三个例外点[可被真实严格需求强制发生碰撞](../experiments/frontier_followup/a2-forced-k3-shared-cut/README.md)。

**任意间距三行：只枚举发生冲突的列间隙。** [精确算法](../experiments/frontier_followup/a2-cut-collision-compression/README.md)把共享后缀的枚举因子由 $N^k$ 降到 $N^{\lfloor k/2\rfloor}$（另有参数因子和多项式开销）。有两个例外点时只需线性次数的匹配求解；不碰撞的最优归属是 FPT 子类，一般情形仍未定。

**三行可按例外数精确求解。** [例外象限与原边匹配](../experiments/frontier_followup/a2-three-row-exception-matching/README.md)允许任意有理边价与间距，无间距比限制；不推出一般三行多项式。

**两行不要求间距比。** [按行压缩的精确扫描和两行匹配](../experiments/frontier_followup/a2-row-profile-and-thin-matching/README.md)证明任意间距两行可多项式精确求解，并降低一般直积扫描指数。

**无权直积网格普遍精确。** [轴向边数和唯一性](../experiments/frontier_followup/a2-cartesian-cardinality-and-local-gaps/README.md)不再要求全局间距分离；部分网格交错布局虽达到轴松弛下界，却不满足全导航。另给新的权重与局部间距条件。

**轴向匹配的精确边界。** [任意直积网格与角菜单](../experiments/frontier_followup/a2-axis-menu-exact/README.md)给出轴向松弛和等价判据；分隔间距适用，9 点反例阻止一般松弛给出有限带权近似。

**推广到非圆情形。** [常宽曲线与凸包边界最远见证](../experiments/frontier_followup/a2-antipodal-convex-arcs/README.md)仍可有权精确求解，同圆无权树若存在也是唯一的。一般平面未解。

**新的精确子类。** [任意同圆点集与严格 Robinson 序](../experiments/frontier_followup/a2-cocircular-weighted-exact/README.md)允许任意非负有理边权和长候选边；一般平面仍开放。

**受限精确算法。** [加权整数窄条](../experiments/frontier_followup/a2-weighted-integer-strip/README.md)按条高与异常源 FPT，允许任意长边；[接近匹配预算](../experiments/frontier_followup/a2-exact-near-matching-budget/README.md)按超额支付为 XP。

**独立复核。** [互惠支付匹配证书](../experiments/frontier_followup/bend-exact-matching-certificate/README.md)不用求解器钉住原弯道四态 [10,9,9,9]；统一接缝仍开放。

**全长度直线装置。** [原始直导线四种端状态](../experiments/frontier_followup/straight-wire-all-lengths/README.md)严格给出 \([k,k-1,k-1,k-1]\)，不再只依赖有限长度求解；把物理外边视作删除完整端约束仍需单独论证。

**分支反例。** [原直线导线固定切口](../experiments/frontier_followup/planar-wire-cut-interface/README.md) 留下两条不可用行包含消去的跨缝变量，否定了字面单端口分解。有限局部性和自适应选缝给出一条修补路线，但不证明代价等价或全局困难性。

**原归约有条件，精确分类仍待完成。** 在平面整数点集上，问能否用至多 $K$ 条无向边满足每个有序点对的严格下降要求。验证给定边集可以逐对检查。无向边能让两端同时获益，逐源最优值相加不能求无向最优值。

[10](10_2d_undirected_np_hardness.md) 和 [15 §2](15_route1_low_dim_dichotomy.md#L106) 保存局部装置、网格和去平局方案。综合稿第 19 章将一般归约写成条件命题，所缺条件在这里完整列出。

1. 对任意平面三正则图，给出多项式时间、坐标幅度多项式有界的装配。去掉强制边后，每个顶点组件和导线组件只通过各端口的一个布尔边变量相接。
2. 固定端口后，顶点内部最少代价为 $C_H-\mathbf 1_{111}$，含端口边的导线最少代价为 $k_e+1+\mathbf 1_{11}$。两类基准可从装配计算，端口不重复计费。
3. 证明所有远处候选都可去除或替换而不增加代价，并证明拼接没有产生额外需求。先在直线、转角、枢纽接缝枚举全部端口赋值，再给出与导线长度和整图大小无关的论证。一个更便宜的跨组件解足以否定相应装置，但不能否定问题的 NP 困难性。
4. **分别处理推广。** 整格允许平局、严格一般位置、有理双曲平面各自需要衔接。严格比较迁移不能替代去平局证明。一般光滑曲面还要声明输入编码和精确比较模型。

也可另造归约或给精确算法。相关实现见 [无向覆盖](../src/undirected_nav.py) 和 [局部装置](../src/undirected_gadgets.py)。双曲三维**有向**判定的网格归约不使用此接口。

<a id="a3"></a>

### A3　无向图的逼近

**兼容叶可共享。** [付费星交换](../experiments/frontier_followup/a3-shared-leaf-exchanges/README.md)给严格小于 19899/12569 的保证，固定精度下达到 68/43+ε；不是 PTAS。

**最新欧氏逼近。** [稠密奇块与星交换](../experiments/frontier_followup/a3-dense-block-exchange-approximation/README.md)给严格小于 $5076/3203$ 的保证，不是 PTAS。

**双曲平面改进。** [加权局部覆盖和配置 LP](../experiments/frontier_followup/a3-hyperbolic-configuration-sinks/README.md)给出确定性逼近 48/(29−1/e)，低于 12/7；不是 PTAS。

**分支改进。** [星与七点块的多项式算法](../experiments/frontier_followup/a3-star-block-approximation/README.md)将欧氏平面保证从 27/17 改为严格小于 311/196；双曲情况与最优比仍开放。

- **欧氏平面。** [13](13_path_a_algorithms_and_eth.md#L43) 的 $12/7$ 已由 [15 §3](15_route1_low_dim_dichotomy.md#L165) 的 $27/17$ 改善。保留原问题的后半段，能否进一步压低常数、得到 PTAS 或证明 APX 困难？可先分析一个顶点参加多条互惠边时的最小补全代价。匹配只使用一次互惠，允许多次要控制冲突。
- **双曲平面。** 现有 $12/7$。检验欧氏证明中剩余度数上界能否由其他局部结构替代。不能直接搬用欧氏吻数。
- **已有障碍。** [平行线例子](../paper/manuscript.tex#L833) 限制一类分隔论证。六个等距最近邻成正六边形是平面单源最优出度为六的必要条件。反向不成立，在半径一的正六边形两相邻方向之间补一个半径 $6/5$ 的点即可同时服务两个目标。$27/17$ 只用正向及强制无向边后的剩余度数上界，不依赖 A2。

<a id="a4"></a>

### A4　欧氏与双曲三维的精确 LP 间隙

**任意加权欧氏三维支撑、整数最优为 3 时，LP 间隙至多 2.76954。** [三元超图与线段深度](../experiments/frontier_followup/a4-segment-depth-good-triples/README.md)允许非凸支撑；不适用于所有整数预算。

**双曲共振。** [精确曲率的四阶谐波](../experiments/frontier_followup/a4-hyperbolic-shell-resonance/README.md)给双侧线性 LP 下降，而几乎处处非共振半径的平滑均值零扰动是二阶。一般 3D 最坏比不由此决定。

**近球壳的精确曲率。** [光滑径向壳的 LP 二阶响应](../experiments/frontier_followup/a4-smooth-shell/README.md)给整数值 6 与任意光滑扰动的二阶公式，并不决定全局极值。

**分支复核进展。** [欧氏上界降至 \(122/25=4.88\)](../experiments/frontier_followup/euclidean-3d-gap/README.md)：用未命中测试的并集质量控制末尾补全，再作全区间有理证书。三维下界及双曲上界不变；精确间隙仍开放。

$g_1$ 为有限非空单源需求上整数最优出度除以单位费用分数最优值的上确界。当前范围为

$$
 \frac{33}{14}\le g_1(\mathbb R^3)\le4.90,\qquad
 \frac{33}{14}\le g_1(\mathbb H^3)\le5.99 .
$$

| 子问题 | 当前边界和下一步 |
|---|---|
| 欧氏下界 | [47](47_egsw28_all_m_certificate.md) 给全参数证书，[58](58_egsw28_orientation_limit.md) 排除只在该 28 点构造里重新分配端点和权重。要换构型并证明作为候选的目标点不能廉价替换。旧稿问整数最优值至少四时能否使比值超过 3。[42 §5](42_euclidean_three_dimensional_gap.md#L158) 将必要条件提高到至少五。若比值超过 3 且最优值为四，则分数值小于 $4/3<3/2$，至多需要三点，矛盾。 |
| 欧氏上界 | [42](42_euclidean_three_dimensional_gap.md) 的 6 是按距离贪心的最坏比值。[63](63_halfspace_sampling_gap.md)、[69](69_anchor_moment_halfspaces.md)、[114](114_navigation_records.md) 将最优解间隙上界逐步降到 4.90。下一步用自诱导覆盖中候选和需求来自同一点集的限制。 |
| 双曲三维 | [09](09_hyperbolic_blowup_and_3d_33_14.md) 的下界与 [115](115_poisson_halfspace_nets.md) 的一般三维半空间强网上界之间仍有空间。区分一般候选、凸位置及有理双曲表示。[113](113_disk_records.md) 的 5.952 依赖凸位置。 |
| 点对深度 | [61](61_plane_depth_sweep.md) 对有内点的点集给出双侧平面深度至少 $0.1089596426\ldots\,n-O(1)$ 的点对。能否提高保证或匹配构造？区分经过两点的平面与包含两点的半空间。[原稿](../paper/manuscript.tex#L924) 提出由 EGSW 平面深度猜想推导 $(3+\sqrt3)/2$ 的条件下界，需核对深度定义和提升。该值未计入已证常数。 |

**已答部分。** [07](07_2d_exact_gap_theorem.md) 给出单圆周 $4/3$、欧氏及双曲平面 2。双曲四维起间隙无界，见 [14](14_path_c_h4_and_3d_balls.md)。[40](40_quadratic_euclidean_self_cover.md) 与 [111](111_navigation_leading_terms.md) 将欧氏高维阶定为 $\Theta(d^2)$，单源主项为 $(d/2)\ln\kappa(d)$，其中 $\kappa(d)$ 是吻数。在 $d,N$ 一起趋于无穷时，[111 式 (1)–(2)](111_navigation_leading_terms.md#L3) 给单源、全图有向和全图无向的共同首项 $\min\{(d/2)\ln\kappa(d),\ln N\}$。单源限制分数费用至多 $w\to\infty$ 时还需和 $(d/2)\ln w$ 取最小。固定低维的精确值须另求。

<a id="a5"></a>

### A5　维数参数化、精确算法与近似过渡

**去平局完成。** [全图有向归约](../experiments/frontier_followup/a5-tie-free-directed-hardness/README.md)在 O(log k) 维整数坐标上保留困难性，且所有点对距离不同。

**分支审计。** [独立证明复核及等距反例](../experiments/frontier_followup/dimension-audit/AUDIT.md) 验收原允许等距的两种归约，并给出所有距离互异的指定源版本。全图一般位置仍待证，直接套用 135 的破平局会把明确否例变为是例。[SH 条件下界](../experiments/frontier_followup/dimension-sh/README.md) 另给维数前置成本与输入指数的权衡。以下保留原盘点。

**候选证明待独立复核。** 固定维数的欧氏有向问题可以枚举。枚举中输入规模的指数随 $d$ 变化。FPT 则要求 $f(d)L_{\rm in}^{O(1)}$，其中 $L_{\rm in}$ 是输入位长。[定理 13.4](13_path_a_algorithms_and_eth.md#L87) 的条件时间下界限制了 $f$ 的部分增长率。

- [133](133_dimension_parameter_hardness.md) 从 $k$ 色团推导 W[1] 困难性。整数点，允许平局，移动必须严格改善距离。指定源维数 $10+8\lceil\log_2(k+1)\rceil$，全图有向再用六维。核对未选副本的约束、等模新源之间的严格比较、全图预算相差一的余量及整数位长。
- [核验程序](../experiments/verify_dimension.py) 枚举 4,190 张多色图，其中 14 张另计算全图最优值。优先独立检查一般证明。参数填充至 $d=O(\log\log N)$ 与逼近方案推论分别审阅。即使归约通过，非 FPT 结论仍以 $\mathrm{FPT}\ne\mathrm{W[1]}$ 为条件。
- **仍可攻。** 在 $d=o(\log N)$ 指定增长律下，分别求精确时间与可达近似比。以 [13](13_path_a_algorithms_and_eth.md#L66) 的 LP 抽样和一般贪心给出的 $O(\min\{d^2,d\ln(2+\operatorname{OPT}_s),\ln N\})$ 单源保证作基线，分开允许任意 $f(d)$、给定增长率及统一多项式算法。这里的加强问题要求参数化归约保持所有距离互异。[135](135_navigation_transfer.md) 的候选构造允许维数随总点数取对数，并未获得只依赖参数的维数界。LP 间隙只限制以该松弛值为基准的保证。
- **指定关联的最小实现维数。** [04](04_crucible_verdict.md#L78) 还问高围长扩张器在多低的维数仍能保留覆盖间隙。先固定超图族、可添加的辅助点、坐标精度及所需保留的比值。分别求实现整张表、仅保留最优费用、仅保留间隙的最低维数。对照 [08](08_3d_4d_gap_phase_transition.md)、[12](12_path_b_sos_and_moment_embedding.md) 的嵌入。

## B　复杂性、奇偶约束与种植检测

<a id="b1"></a>

### B1　从导航预算到 P 与 NP

**分支证据。** [二十点 dodecahedral 图](../experiments/frontier_followup/cubic-representatives/b1_batching_cubic.md) 的 \(q_{\min}=3\) 覆盖全部 10,350 种合法切分；另在连通三正则非二部无孪生图族上给出坏切分指数下界和好切分线性生成。[完整三正则图枚举](../experiments/frontier_followup/cubic-minimum-census/generation.md)进一步排除所有更小的连通、非二部、无重复开邻域实例，所以 20 是这个限定类的最小阶。它们不证明一般最坏运行时间界。

**长期目标。** 给定二进制编码的整数点集和边数预算，判定是否存在满足要求的图。这与检查一张给定图、求一般近似最近邻或在固定维数枚举有区别。[01](01_conway_theorem9_anatomy.md)、[12](12_path_b_sos_and_moment_embedding.md) 与[早期导航稿](../paper/manuscript.tex) 记录了由覆盖到几何的归约。

**当前选择。** [计划 136](136_exact_algorithm_plan.md) 把精确求解拆为以下两种目标。给含 $M$ 个三文字子句的输入，只判定其编码图能否用 $5M$ 个顶点覆盖全部边，就能判定原公式。若能求任意最大度至多三图的最小覆盖，还能让递归子图直接留在同一输入族。前者的关键是预算和承诺范围，后者的关键是最优值和规模的递推。

**首个技术问题。** 取极大独立集后，余图只含路径和环。把独立集分为两批，对第二批每种选择，找出第一批所有并列最优选择。能否用少量代表命中这些最优集合，并在同样的时间界内生成它们？每个子问题至多保留原图的 $7/8$ 个顶点。在每个节点非递归工作量均为多项式的前提下，多项式个子问题给出 $\mathsf{NP}\subseteq\mathsf{QP}$，常数个则给出 $\mathsf P=\mathsf{NP}$。**这两种保证均未得到。** 命中每一种后续选择是充分条件，若代价过高，可改为只保住一个全局最优解。

**归约边界。** [135](135_navigation_transfer.md) 给出距离互异的对数维单源、全图有向和全图无向归约候选证明，尚需独立复核。它保持加法误差。固定费用会掩盖乘法差距，不能从这条归约直接推出任意常数逼近困难性。下表保留原始研究目标。

| 原始尝试 | 什么结果才回答原目标 | 目前的限制 |
|---|---|---|
| 精确求解 | 在包含困难归约像的 $d=O(\log N)$ 欧氏有向问题上给统一确定性多项式算法。$2^{O(d)}\operatorname{poly}(L_{\rm in})$ 足够 | 固定维枚举的指数依赖 $d$。任意 FPT 前置函数在对数维代入后也未必是多项式 |
| 绝对常数逼近 | 对整个相应输入族给统一常数因子、多项式时间、严格可行的输出，并核对该常数对应的困难维数 | 维数相关因子、放松导航谓词、只对典型输入有效的算法均不够 |
| 算法下界 | 对一般确定性多项式时间算法给出足以分离复杂性类的无条件论证 | 归约只给出困难性。举出 LP、SoS、切割、频谱或局部算法的反例都没有达到这个范围 |

另一入口是 [15 §1](15_route1_low_dim_dichotomy.md#L43) 的双曲三维有向问题，使用有理 Lorentz 坐标和精确比较。若要由受限输入族的算法推出 P = NP，须先核对一个 NP 完全问题的多项式归约是否落在该输入族中。随机检测算法还须说明随机性和错误概率如何处理。此处没有选定 P 与 NP 关系的结论。

<a id="b2"></a>

### B2　重量受限的最坏情形奇偶判定

**分支结论。** [严格双正则、固定围长的正比例残差间隙](../experiments/frontier_followup/parity-regular-gap-and-saturation/README.md) 可在同一固定重量比例下成立，常数随指定围长变化。原两种零残差装置的饱和区间也已分类：二部源在第一个奇数门槛就是旧仿射猜想的反例。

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

**下一步分四项。**

1. 在同一族上实现严格双正则、任意预定固定围长，以及常数 $0<a<b$ 下区分 $D\le am$ 和 $D\ge bm$ 的困难性。写清常数是否依赖围长。双正则强制 $m=n$，不可再要求 $m=4n$。
2. [22 的任意固定围长归约](22_strict_biregular_wl_blind_hardness.md#L130) 目前用 $2k$ 与 $2k+2$ 分开两侧，该保证除以 $m$ 后趋零。先检查能否引入源图独立数的线性差距，同时控制端口基线与图规模。围长随输入增长需要另外核算装置大小。
3. 单独复核 [22 的零残差等式](22_strict_biregular_wl_blind_hardness.md#L114) 的最大有效重量范围。文中未割边端口开关直接覆盖到 $W_{\rm base}+3k-\alpha(G)$，足够覆盖所用独立集判定预算。原拟延至 $W_{\rm base}+3k+\alpha(G)$。当前陈述已限于可达区间。要恢复原范围须补出达到下界的赋值，或给出某个门槛的反例。区分优化 NP 困难和判定 NP 完全。
4. **能否还原源图。** 严格双正则已排除只看度数的拆解。可在打乱编号后单独研究割点、桥和全局关联能否揭示源图。[20 命题 20.4](20_kikuchi_concentration_and_high_girth_hardness.md) 限制了直接换用无桥立方对偶的方案。还原源图后仍需解出源问题。与 [B4](#b4) 要求逼近指定分布的任务分开。

<a id="b3"></a>

### B3　只观察无序超边时的强检测与恢复

**临界擦除恢复概率公式推广到 $c\ge1.503$。** [补偿泊松化与碰撞占用统计](../experiments/frontier_followup/b3-compensated-collision-bootstrap-1503/README.md)完整通过重叠拟合、33 层自举、达到及保持；未证明更低密度不可能，也不是多项式时间标签恢复。

**报告压缩可直接优化真实因子亲和度。** [切线与区间动态规划](../experiments/frontier_followup/b3-factor-tangent/README.md)给单调下降法和精确最优对照，未降低已证密度线。

**原临界擦除恢复概率公式此前适用到 $c\ge1.514$。** [固定深度拟合和自举证书](../experiments/frontier_followup/b3-critical-erasure-bootstrap-1514/README.md)维持原分布及极限假设；未给出更低密度的不可能性。

**恢复概率的精确公式降至 c≥1.515。** [条件类型拟合与 30 层有理自举](../experiments/frontier_followup/b3-critical-erasure-bootstrap-1515/README.md)将拟合改进推过了局部收缩阈值；不涉及算法效率。

**拟合起点的精确密度降至 1.51。** [条件真类型界](../experiments/frontier_followup/b3-conditional-true-type-fitter/README.md)不改变算法输入，在分析中条件化真边类型即可达到 .629；不等于 1.51 已达到局部收缩或精确恢复。

**精确统计极限降至 c≥1.53。** [28 输出、25 层有理自举](../experiments/frontier_followup/b3-critical-erasure-bootstrap-153/README.md)达到同一高置信收缩区；不涉及算法效率。

**统计极限推进到 c≥1.57。** [19 层有理证书](../experiments/frontier_followup/b3-critical-erasure-bootstrap-157/README.md)结合更锐的 Hellinger 曲率界，证明该范围内的临界擦除恢复概率极限；不涉及计算效率。

**统计极限推进到 c≥7/4。** [17 层有理自举](../experiments/frontier_followup/b3-critical-erasure-density-bootstrap/README.md)将同一临界擦除极限推广到固定 c≥1.75。

**临界擦除的统计极限。** [树实验 Hellinger 收缩](../experiments/frontier_followup/b3-critical-erasure-tree-limit/README.md)对固定密度 c≥4 合拢真实的无标签重建上下界，给出可有效逼近的常数；不是高效推断算法。

**密度 4 新区间。** [四态擦除证书](../experiments/frontier_followup/b3-critical-erasure-four-symbol-bracket/README.md)给出 0.5544749503 < κ < 0.5544752524。[末层分位报告](../experiments/frontier_followup/b3-terminal-quantile-channels/README.md)证明分位区间支配，并给出随机拆分优于一切三态确定方案的精确例子。

**置信度上界再收紧。** [有限 Blackwell 网格](../experiments/frontier_followup/b3-critical-confident-genie/README.md)在密度 4 给出 $\kappa<0.55447531$，与三态构造合得不足 $9.6×10^{-7}$ 的区间。

**密度 4 的擦除临界系数：** [三态导出](../experiments/frontier_followup/b3-critical-erasure-ternary-report/README.md)把无标签重建的可达 κ 提高到 0.55447435 以上；此前上界 0.55447540 不变。

**精确找回原超边的擦除阈值。** [双点投影的临界恢复定理](../experiments/frontier_followup/b3-critical-pair-erasure/README.md)给出阈值 n(1−h)²，并钉住无种植模型的临界成功率；不是标签恢复。

**全输入度数记录不够。** [任意预定近均匀的 o(√n) 批次](../experiments/frontier_followup/b3-degree-history-square-root/README.md)即使保留所有带标签顶点度数也不能区分种植和空模型；不排除使用原始边的全输入算法。

**线性访问下界。** [任意交错星查询与槽查询](../experiments/frontier_followup/b3-linear-star-barrier/README.md)需线性访问才有非消失检测优势；半径接近 log₍₂₄₎n 的纯局部标签估计仍失败。不排除全输入高效算法。

**精确恢复的统计阈值。** 原始有放回模型在 m/(n log n)=0.54016991… 有[尖锐阈值](../experiments/frontier_followup/b3-sharp-exact-recovery/README.md)，下方的[误标指数](../experiments/frontier_followup/b3-sharp-hamming-exponent/README.md)为 1−1.85126934…a。不解线性密度高效强检测。

**解空间的 SoS 障碍。** [自然标签窗口加残差约束](../experiments/frontier_followup/b3-sos-hard-window/README.md)在高概率没有真实见证的随机输入上仍有线性次数伪解，不排除其他检测方法。

**全图消息传递边界。** [单点独立信念的小簇更新](../experiments/frontier_followup/b3-cluster-basin/README.md)的次线性种子放大因子至多 2+o(1) 且紧，不排除联合或其他全图算法。

**读取下界。** [混合自适应查询](../experiments/frontier_followup/b3-adaptive-stars/README.md)在原始固定密度模型须读 Ω(n^(2/3)) 次才有非消失优势；不限制已读全量的算法。

**分支推进。** [条件化二阶矩](../experiments/frontier_followup/b3-conditioned-detection/README.md)把有放回模型的不可能区推进到密度 1.192；全边型穷举从 1.42 可强检测，密度 4 的匹配解误标不超过 2.29632%+o(1)，不是高效算法。[泊松折叠转移](../experiments/frontier_followup/b3-poisson-transfer/README.md)在同密度从独立边转到固定抽次，已有 Pasch 算法由此覆盖 m≫n^{3/2}。

[16.1](16_path_d_beyond_sos_and_hyperbolic_barriers.md#L277) 与 [17 §7](17_noisy_parity_and_kikuchi_dichotomy.md#L161) 的问题是当隐藏标签偏置 $p>1/2$ 固定、边数为线性量级时，能否只看三元边，令随机侧误报与种植侧漏报都趋于零。先研究 $p=13/25$、密度 4。强检测、恢复部分标签、恢复全部标签、输出任意合格见证是四个不同目标。

| 生成器 | 已有证据 | 待解问题 |
|---|---|---|
| 各候选边条件独立，期望边数 $\bar m$ | [17](17_noisy_parity_and_kikuchi_dichotomy.md#L71) 在已知基准概率且 $\bar m/n^{3/2}\to\infty$ 时有 Pasch 强检测。[20](20_kikuchi_concentration_and_high_girth_hardness.md#L14) 另给经验中心化谱法在 $\bar m\ge C(p)n^{3/2}\log n$ 的高概率恢复推导。[独立复核](../experiments/noisy_detection_p052/note17_independent_review.md) 解释线性密度下孤立点对精确恢复的阻碍。 | 求线性密度强检测、部分恢复和中间密度阈值。复核高密度推导中的经验中心化、切片依赖、交叉拟合和对数损失。 |
| 固定抽取 $m$ 次，有放回，允许整边重复 | [固定边数实验与信息论证明](../experiments/noisy_detection_p052/README.md) 在 $p=0.52,m=4n$ 下已有穷举证书的渐近区分保证。有限代数搜索加局部纠错在 384 点盲测中检出 3/64。 | 构造有渐近成功保证的多项式方法，或证明指定模型下界。证明适用的检测界能否从独立边模型转移。固定边数无放回须另证。 |
| 保度交换对照 | 保持度数的有限步边交换给出实验对照 | 若要改成理论零假设，须给出精确分布或混合保证。不能把有限步对照当作均匀生成器。 |

**低次方法已有加强。** [两种模型的补充推导](../experiments/parity_weight/linear_density.md) 把独立边模型的计数损失改为 $\sqrt D$。在 $\bar m=4n$ 时，度数 $D\le\alpha(p)n$ 的似然投影给出均值分离障碍。这里的 $\alpha(p)>0$ 是依赖偏置的常数。有放回模型的相关界先限制到典型标签事件，转回原生成器需要统计量有一致幅值界。不能从该结论排除任意非线性读出。

**可分开的理论目标。** 按 $p$ 和密度求信息论阈值，再研究统计查询、低次多项式、SoS、有限域联合检验及一般多项式时间的阈值。复现实验先固定生成器、输入公开信息与见证阈值，报告两类错误。使用真实标签做的局部纠错实验只回答初始化需要多准。

<a id="b4"></a>

### B4　平均情形和最坏情形的归约

**分支推进。** [秩与支持集障碍](../experiments/frontier_followup/b4-rank-transfer/README.md)排除当前填充族的低秩编辑和单起始形状的少量端点交换，不排除一般分布归约。

目前没有从 [B2](#b2) 或双曲三维的网格实例到 [B3](#b3) 的保困难度归约。相同的密度、相似的残差或局部不可区分性都不保证输出分布正确。

- **需要的方向。** 若希望借检测算法解决最坏情形判定，要从最坏情形输入生成检测实例。正反两侧分别写出分布、总变差或其他足够的误差界，以及调用次数和最终成功率。反方向归约应另立命题。
- **先处理可识别结构。** 检查顶点度数、短环、桥、填充分量和已知反编译算法是否区分归约输出与目标分布。只要一个统计量能区分，就应定位失效的分布主张。
- **结论边界。** [16 的修订说明](16_path_d_beyond_sos_and_hyperbolic_barriers.md#L8) 已撤回由单个代数缺陷、有限实验直接推出稀疏 LPN、Goldreich 生成器、Feige 假设或 P 与 NP 等价的说法。这些联系需逐一给出归约。

<a id="b5"></a>

### B5　非局部证书、切割轮数与凸松弛

**小目标。** [分裂轮数与加权余量](../experiments/frontier_followup/b5-small-target-weighted-rank/README.md)给出 K−1 轮 CG 上界，在相应扩张族上配 Ω(K)。

**分支进展。** [独立复核及加权最优面加强](138_navigation_transfer_independent_review.md)：私叶构造的全部最优解投影到原顶点覆盖多面体；仅微增旧点原点边费用即可传回旧覆盖值。

| 分支 | 已有结果 | 可检验的下一问 |
|---|---|---|
| 导航图的线性扩展复杂性 | [135 §4.2](135_navigation_transfer.md#extension) 尝试用坐标面保留顶点覆盖多面体，再由有界度独立集下界推出 $2^{\Omega(N/\log N)}$。挂叶构造还给出已知最小值的最优解凸包例子。 | 独立复核截面、投影和点数膨胀，分清所有可行解、所有最优解、单个固定费用求值以及一般算法的区别。 |
| 长奇偶依赖 | [06](06_nonlocal_global_weapons.md)、[17 §2](17_noisy_parity_and_kikuchi_dichotomy.md#L36)、[19](19_pasch_certificates_and_zero_diamond_steiner.md) 给出短构型与长依赖的不同表现。对偶距离为 $L$ 时，相应局部凸包加奇依赖割允许代价 $m/L$ 的分数点。 | 在无短证书的稀疏实例上，能否用可生成或可分离的全局证书认证固定正比例残差？有重量门槛时单独检查。 |
| 谱和代数 | [16](16_path_d_beyond_sos_and_hyperbolic_barriers.md) 包括模 $p$、SoS 与 AIP 的指定耦合、谱及条件核恢复。[射影商提升](../experiments/parity_weight/pasch_lift/README.md) 分开了 Pasch 打包与单一最大特征值的能力。 | 找到在长依赖、带噪和重量约束同时出现时仍稳定的可计算量。明确观察模型并用已知反例测试。 |
| CG 与完整分裂 | [早期模型](../experiments/parity_weight/pasch_lift/cg_rounds.md)、[21](21_extended_cg_rounds_and_quotient_lifts.md)、[23](23_split_closure_and_disjunctive_barriers.md) 依次处理 CG、受限支撑与任意分裂。[134](134_linear_split_rank.md) 将固定比例目标的任意联合分裂轮数下界从 $\Omega(\sqrt m)$ 提高到 $\Omega(m)$。 | 若需要认证的比例趋于零，最优轮数是多少？在任意支撑下能否像有界支撑一样保护 $[2/s,1-2/s]^m$ 达线性轮？须区分一个分数点被切掉、整个盒子失效与松弛最优值改善。 |
| 几何 LP、SA、SDP 和 SoS | [02](02_slashline_b_hierarchies.md)、[12](12_path_b_sos_and_moment_embedding.md)、[40 §7](40_quadratic_euclidean_self_cover.md#L165) 处理低阶、固定次数和若干增长层数。[46](46_fixed_dimension_sos_rank.md) 证明固定 $d\ge2$ 欧氏单源无预算优化的最坏精确次数为 $\Theta_d(\sqrt n)$。固定次数且不限样本量时，单源最坏间隙仍等于 $g_1(\mathbb R^d)$。[59](59_symmetric_cover_exact_rank.md) 对一般单位费用覆盖、整数最优值 $k\ge2$ 给出精确次数的最坏阶 $\Theta(\min\{\sqrt{nk},n-k+1\})$。 | 同时令 $d,n,D$ 增长，求最坏间隙与精确次数的联合界，分别研究单源、全图有向、无向和双曲模型。区分固定次数、给定近似比与完全精确。 |
| 附加的几何有效不等式 | [03](03_geometric_cuts_anatomy.md)、[04](04_crucible_verdict.md) 的自覆盖闭包、极点对偶与谱不等式在有限构型上的效果不同。 | 能否用可多项式分离的割统一改进某个维数区间的保证？分别证明普遍有效性、分离算法和相对基础松弛的改进，特别检验高围长稀疏例。 |

**补记 134 的适用条件。** 此前的独立复核稿留在工作目录，现已整理入仓。对每组不超过 $s$ 行的三元方程，要求接触的变量数至少为行数的 $1.9$ 倍。模型只含局部奇偶凸包和全部奇矛盾覆盖割。若 $s=\Theta(m)$、$n=O(m)$、整数最优值至少为固定的 $\varepsilon_0m>0$，则在原 $(x,z)$ 空间允许任意整数方向，认证这一目标的轮数仍为 $\Theta_{\varepsilon_0}(m)$。证明在同号系数足够多时共同取整少数坐标，其余情形转回有界支撑。综合稿第 20 章仍为较早的平方根版本。此结论没有加入 [B2](#b2) 的重量约束。

**证据分层。** [独立脚本](../experiments/verify_note23.py) 核验十点例的有限证书及共同取整算术。原有界乘子搜索不足以确认整轮存活。坐标析取的逐方向见证也不直接给出 Lovász–Schrijver 矩阵所需的联合见证。一般轮数推导见 [134](134_linear_split_rank.md)，仍值得单独复核。

**不能混用的模型。** 显式加预算 $S\le K$ 的不可行判定可在 $K+1$ 层推出矛盾。无预算优化没有这条局部化约束。这里 $n$ 在单源模型中不含源点，层数和多项式总次数也要分开。原始覆盖、扩展耦合、预置全部奇依赖割的模型各自保留定义。

## C　强网、几何实现与极值

这里 $N$ 是输入规模，$r$ 是查询至少包含的样本数，整数门槛时记 $R=N/r$，一般写 $R=1/\varepsilon$。$\tau_r(P)$ 表示从 $P$ 中选点命中所有重查询的最小大小，$H(N,r)$ 是给定范围族中该量的最大值。$\alpha$ 表示逆 Ackermann 函数。

<a id="c1"></a>

### C1　自由三维点集能否同时支持所有门槛

**完整共切数字点集的中高门槛。** [全查询球上界](../experiments/frontier_followup/c1-full-grid-all-balls/README.md)证明，笔记 49 的完整未复制点集在 `k≥C log N` 时，即使允许任意球心、任意半径，强网也只需 `O(N/k)`；多项式门槛带同阶。此结论不排除自由点集或改变点权与复制方式。

**单阈值已解决。** [笔记 49](49_congruent_balls_tangent_to_a_line.md) 给出普通最坏情形的完整对数阶，甚至只用与同一直线相切的单位球，强于预印本 v1 的双对数下界。此处的开放问题是同一套点集同时覆盖阈值。新的[外球字典分离](../experiments/frontier_followup/c1-contact-dictionary/README.md)说明固定阈值下，绝对接触只需两个外球，而相对幂差即使允许任意外球也可能需要指数规模的字典。

**当前（12-14）：** [共核有理点列](../experiments/frontier_followup/c1-common-core/README.md)在任意固定多项式区间同时实现双对数下界。对这条点列，[即便使用全部三维球](../experiments/frontier_followup/c1-allball-axial/README.md)，区间内最弱门槛也只有双对数。任意自由三维点集的统一单对数目标仍开放。

**独立障碍。** [六点、四方向条带表](../experiments/frontier_followup/c1-strip-sign-rank/README.md)符号秩为 6，拒绝任何通用三维球转换。特定条带子族和自由点集全门槛问题仍开放。

**分支部分结果。** [多项式门槛的一条固定点列](../experiments/frontier_followup/ball-thresholds-and-precision/C1.md) 给出 \(\Omega((N/r)\ln\ln N)\) 同时下界，尚非逐门槛匹配阶。

**核心问题。** 是否有绝对常数 $c>0$，使每个充分大的 $N$ 都能先选一组互异点 $P_N\subset\mathbb R^3$，对全部整数 $1\le r\le N$ 同时有

$$
 \tau_r(P_N)\ge c\min\{N,(N/r)(1+\ln(N/r))\}?
$$

每个门槛可以重新选网。要求共用的是输入点集。只要求任意大的 $N$ 已是有意义的弱化。若无法共用一组，可先研究 [C3](#c3) 的有界套数。

- **已知正面。** [36y](36y_simultaneous_ball_scales_on_one_point_set.md) 给多个指定尺度。[41](41_simultaneous_strong_nets.md)、[65](65_paired_ball_scales.md)、[66](66_universal_ball_sequence.md)、[75](75_strips_and_four_dimensional_scales.md)、[93](93_fixed_sequence_unit_balls.md) 从五维到四维单位球，已可用一条对数位有理点列覆盖全部门槛，并有无原子分布版本。手册原存在性目标不指定三维。
- **三维范围。** [79](79_shared_digit_paths.md)、[99](99_permuted_digit_paths.md)、[100](100_shared_permuted_paths.md) 研究共用低门槛样本。[110](110_threshold_profile.md) 在固定临界比例窗口共用样本得到首项。[117](117_shared_polylog_thresholds.md) 对每个预先固定的 $A$，可用一组点覆盖 $1\le r\le(\ln N)^A$。常数与点集可以依赖 $A$，不能改成随 $N$ 增长的幂。
- **已排除的构造。** [82](82_multitree_scale_obstruction.md) 限制两族层状块的乘积表，[83](83_multitree_sharpness.md) 给相应模型的紧例，[98](98_rectangle_scale_integral.md) 研究固定矩形表。[118](118_interval_scale_budget.md)、[119](119_sparse_digit_scale_obstruction.md) 限制区间开关与数字表。[120–123](120_all_balls_on_digit_samples.md) 分别覆盖特定数字样本上的表外球和允许碰撞的地址。[124–128](124_one_sided_information.md) 推进到受限三角形、椭圆和多项式柱面。每一步都要保留原来的支撑、查询或精度假设。
- **建议先做。** 固定 $I=[N^{1/3},N^{2/3}]\cap\mathbb Z$。尝试给同一自由三维样本在整个 $I$ 上的下界，或证明每个候选都在某个门槛跌至逐点最优值的消失比例。若有构造，再问能否使用单位球、对数位前缀的固定无限点列，以及一个固定无原子分布的几乎必然前缀结论。

<a id="c2"></a>

### C2　自由三维球的精度、间距与低共度构造

**直接压缩的障碍。** [两种等面积椭圆轴比](../experiments/frontier_followup/c2-two-ellipse-score-barrier/README.md)已足以排除正行列重权后保留完整分数的三维球表示，并有量化残差下界。不排除只保留符号的转换。[三直轨九球](../experiments/frontier_followup/c2-three-rail-width/README.md)另给该窄弦模型的精确下确界，约束直轨方案，不约束一般自由点集。

**分支部分结果。** [自由球关联表的双向位长转移](../experiments/frontier_followup/ball-thresholds-and-precision/C2.md) 将数据端与查询端的短位表示存在性联系起来；有边界非命中时允许统一微缩球，未构造新的短位困难表。

**单门槛。** 允许按 $R$ 改变输入，要求 $N=\Theta(R\ln R)$。能否用 $O(\log N)$ 位的数据坐标、球心及半径参数得到 $\Omega(R\ln R)$ 强网下界？分别记录数据端与查询端位长、半径或半径平方的编码。逐项实现某张指定表比实现同阶横截数要求更强。

| 子方向 | 已有结果 | 还可以做什么 |
|---|---|---|
| 短坐标 | [48](48_short_integer_ball_grid.md)、[49](49_congruent_balls_tangent_to_a_line.md) 给自由三维平方对数位构造。[109](109_short_interval_tables.md) 的半空间对数位结果依赖不同的实现。 | 尝试非平行中心或不同关联表。[85](85_parallel_ball_grid_precision.md)、[90](90_parallel_centers_arbitrary_radii.md) 的必要性依赖平行中心和指定表，不能当作一般下界。 |
| 支撑和查询限制 | [71](71_radius_counts_on_a_cylinder.md) 处理柱面共切球的半径种数。[72](72_grid_precision_obstruction.md)、[73](73_bit_bounds_for_cylinder_and_ellipses.md) 给柱面球、轴平行椭圆的精度限制。相应规模下对数位只达双对数阶。 | 去掉曲面支撑，单独核对第三坐标提供的自由度。双切椭圆的少点迹位数另见 [80](80_two_arms.md)、[81](81_two_tangents_precision.md)。 |
| 密度与点间距 | [67](67_entropy_ball_nets.md) 给单尺度熵界。设 $S=\operatorname{diam}(P)/(N^{1/3}\min_{x\ne y}\|x-y\|)$。[68](68_spread_ball_nets.md) 的三维界在未饱和区相差 $\sqrt{\ln S}$ 与 $\ln S$，四维以上已匹配。 | 确定三维对 $N,R,S$ 的联合紧阶。相距很近与表示所需的绝对位数不是同一条件。 |
| 低共度高平均度 | [29](29_last_breath_alteration_and_s3_frontiers.md)、[30](30_volumetric_paradox_and_moat_collapse.md) 讨论抽样、容器法和构型限制。[102](102_projected_ball_order.md)、[103](103_sparse_ball_incidence.md) 在对数位下限制稀疏关联，[112](112_overlap_entropy.md) 放宽了交集但仍要求投影分散。 | 原单对数下界已绕开这一途径。当 $r=\Theta(\ln N)$ 且每对点至多共属常数条 $r$ 元边时，[103](103_sparse_ball_incidence.md#L9) 在对数位下给出 $N^{1+o(1)}$ 的边数上界。去掉精度限制后，平均度能达到 $N^\delta$ 吗？也可尝试在精度受限时去掉投影分散假设。 |

<a id="c3"></a>

### C3　覆盖一段门槛最少要准备多少套样本

**分离圆柱臂。** [部分命中与容量](../experiments/frontier_followup/c3-separated-arm-capacity/README.md)对无限制全局跨度仍控制跨臂贡献；不覆盖任意圆柱点集。

**样本套数。** [圆柱上界](../experiments/frontier_followup/c3-cylinder-menu/README.md)为 O(log N/loglog N) 套覆盖全部门槛的固定比例；[固定圆柱有理位长下界](../experiments/frontier_followup/c3-circular-bit-menu-lower/README.md)与它尚未匹配。

**分支部分结果。** [共同线序、可任意拼接的区间层模型](../experiments/frontier_followup/common-order-sample-menu/README.md) 得到多项式门槛带的极值与最少样本菜单的容量判据。[临界门槛的常数和同指数双样本障碍](../experiments/frontier_followup/common-order-critical-scale/README.md)也可精确给出。 两个具体临界门槛的[最优单样本比例](../experiments/frontier_followup/common-order-critical-joint/README.md)为 \((7+3\sqrt3)/22\)。不声称这些查询组合能由三维球或椭圆全部实现。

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
| [对偶轴平行矩形](../experiments/frontier_followup/c3-dual-rectangle-menu/README.md)，输入和选取对象均为矩形 | $\Omega_\eta(\ln N)$ | $O_\eta(\ln N)$ |

**可推进。** 比较逐门槛上确界的和与同一样本的积分上界，追踪 [98](98_rectangle_scale_integral.md)、[126](126_tree_exclusive_packing.md)、[127](127_axis_ellipse_scales.md)、[128](128_separated_polynomial_scales.md) 中的对数损失。另问去掉椭圆坐标跨度限制后 $K_\eta$ 是否仍发散。对偶矩形的套数紧阶现已确定；同一证明给出任意整数门槛窗的紧阶，但全门槛积分的全部对数损失和比例参数依赖仍未解决。对自由三维球，能否只用常数套样本也是独立问题。

<a id="c4"></a>

### C4　变化的轴比范围与受限支撑

**凸边界上的轴平行椭圆。** 点侧限于任一凸集边界，即使轴比任意，原始与对偶强网的[最坏阶](../experiments/frontier_followup/c4-convex-ellipse-carriers/README.md)分别是 $\Theta(R\alpha(R))$ 和 $\Theta(R\ln(2+\alpha(R)))$。上界对每条凸边界成立，下界取支撑中的最坏情形。对偶只覆盖指定支撑上的深点，不要求覆盖全平面。[附录](../experiments/frontier_followup/c4-convex-ellipse-carriers/supports.md)另给出水平线支撑的紧阶与光滑弧的轴向平坦接触条件。

**指定表进展。** [五倍相邻间距](../experiments/frontier_followup/c4-prescribed-spacing/README.md)已足够产生原始强网的双对数型下界；不是任意指定表的紧界。

**分支结论。** [有限轴比数的原始强网紧阶](../experiments/frontier_followup/finite-ellipse-palette/README.md) 解决了不限制跨度、允许选择至多 \(s\) 个轴比时的最坏阶：\(\Theta(R[1+\ln\min(s,R)])\)。固定给定调色板的间距依赖和限制跨度下的联合紧界仍开放。

**固定形状已经解决。** [36x](36x_multiscale_triangle_packing.md) 解决双参数三角形、一般轴平行椭圆和三维球的单对数阶。[38jv](38jv_formal_sharp_bound_in_every_fixed_ellipse_bucket.md)、[38jw](38jw_single_ratio_and_exact_finite_extrema.md) 确定单一轴比原始强网为 $\Theta(R)$，任意固定正宽有界轴比区间为 $\Theta(R\alpha(R))$。旧 2b 的普遍线性猜想已否定。固定桶的弱网为线性，对偶强网为 $\Theta(R\ln(2+\alpha(R)))$，见 [32](32_tightening_four_pillars.md)、[38jo](38jo_transposed_tables_and_sharp_dual_nets.md)。

1. **完整区间与有限轴比集。** 对任意 $R\ge2$、$c>1$ 和整个 $[1/c,c]$，[129](129_uniform_ellipse_aspect_bound.md) 给出原始强网 $\Theta(R[\alpha(R)+\min\{\ln R,\ln(1+\ln c)\}])$，[130](130_uniform_dual_ellipse_aspect_bound.md) 给出对偶强网 $\Theta(R[\ln(2+\alpha(R))+\min\{\ln R,\ln c\}])$。统一常数与参数无关，含 $c=\ln R>1$ 的情形。独立复核见 [131](131_ellipse_aspect_review.md)。这两条是书面证明。若只允许有限个轴比，取决于完整邻域的下界不再直接适用。下一步研究有限轴比集的基数及间距如何影响最坏阶。
2. **任意窄桶。** [38jx](38jx_integral_certificates_and_arbitrarily_narrow_buckets.md)、[38jy](38jy_local_ellipses_and_exposed_convex_data.md) 保留了可任意指定的窄邻域与局部下界。允许无限精度时，正宽且宽比一致有界的区间即使随门槛收窄，也不能仅因“几乎圆”而恢复线性。若再限制精度，需跟踪桶宽与实现代价。
3. **固定支撑弧。** [38jz](38jz_one_smooth_arc_for_all_thresholds.md) 构造固定光滑弧，各门槛仍可选不同有限样本。[38ka](38ka_analytic_arcs_and_infinite_order_contact.md) 给固定实解析紧弧的线性界，以及非零曲率光滑弧线性失败所需的无限阶接触条件。[定理 B](../experiments/frontier_followup/c4-convex-ellipse-carriers/README.md)在对数凸 Denjoy–Carleman 权序列下给出类级分界：类内每条紧弧均有线性强网当且仅当该类准解析。在非准解析类内，两条端点各阶导数全同、各与每枚椭圆边界仅有限交的弧仍可一条线性、另一条超线性。单条光滑弧的充要判据仍开放。此问题与 C1 共用整个有限样本的量词不同。
4. **平移族与形状推广。** [50](50_translates_and_lp_balls.md) 给正曲率光滑凸体平移的单对数下界，匹配上界使用有限 VC 维。三维 $\ell_p$ 单位球在 $1<p<\infty$ 为单对数阶，$p=1,\infty$ 为线性。后续可单独比较局部退化曲率、平坦片与有限精度对构造的影响，区分固定形状平移与任意伸缩。

<a id="c5"></a>

### C5　三点球迹、有限极值与遗漏数

**当前（12-14）：** [普遍下界已升到 66 个精确二点迹](../experiments/frontier_followup/c5-h55-k4-exterior31/README.md)，适用于原 16 个互异点、阈值 3、最小强网为 12 的设定，包括退化构型。55 条缺边已全部排除。若恰有 54 条缺边，[每个八点子图至多有 17 条缺边](../experiments/frontier_followup/c5-h54-eight-site-cap17/README.md)。66 尚无实现。以下较早条目记推导历史。

**$H_{59}$ 三钻石的高连接分支已排除。** [精确有限核验](../experiments/frontier_followup/c5-h59-three-diamonds-dense-high/README.md)排除块间总边数 19–21 且余部有 3 或 4 条边；低连接分支仍开。

**K4-free 的 $H_{59}$ 不允许两钻石间 8 条连接边。** [唯一核心与反证计数](../experiments/frontier_followup/c5-h59-e8-analytic/README.md)不限制打包数；在最大打包数为二时，[另一证书](../experiments/frontier_followup/c5-h59-two-diamonds-small-joins/README.md)进一步只留 6 或 7 条。

**$H_{59}$ 三个不交钻石的余部不能独立。** [精确边界](../experiments/frontier_followup/c5-h59-three-diamonds-sparse/README.md)：内部块间总边数若为 20 或 21，余下四点至少有三条边。未排除一般 $H_{59}$。

**H59 的无四团分支必须打包 2 至 3 个菱形。** [每块都有相离菱形](../experiments/frontier_followup/c5-h59-every-diamond-paired/README.md)与[四块互不相交排除](../experiments/frontier_followup/c5-h59-four-diamonds/README.md)合起来；还不是 62 条的普遍下界。

**H59 的无菱形类排除。** [有限覆盖证书](../experiments/frontier_followup/c5-h59-diamondfree-closure/README.md)继续缩小 61 条球迹的可能等号类；含菱形的一般情形仍需处理。

**C5 下界提高到 61，H60 全部排除。** [完整证书](../experiments/frontier_followup/c5-h60-complete-closure/README.md)覆盖 23 种含四团的标签剖面，结合此前无四团排除，证明原 16 点、最小强网为 12 的模型至少有 61 条精确二点球迹；尚不知 61 是否可达。下列较早条目保留为推导历史。

**含四团的 H60。** [两四团不共边](../experiments/frontier_followup/c5-h60-k4-linear-overlap/README.md)已解析排除；[四种规范标记](../experiments/frontier_followup/c5-h60-k4-four-rosters/README.md)有精确排除证书。含四团的大类仍未关闭。

**无四团的 H60 已排除。** [剩余图穷举与 K4,4 终局](../experiments/frontier_followup/c5-h60-k4-free-closure/README.md)闭合五、六边接缝，结合[四边排除](../experiments/frontier_followup/c5-h60-join-four-residual-first/README.md)，得到该类至多 59 条缺失，即至少 61 个真实二点轨迹；含四团的 H60 仍开放。

**等号结构再收紧。** [无四团时最多两块不相交菱形](../experiments/frontier_followup/c5-h60-three-diamonds/README.md)；[剩余八点的邻接容量](../experiments/frontier_followup/c5-h60-residual-congestion/README.md)排除两个四交边的正亏损情形。有四团时[排除全部共享同一锚的双附着标签](../experiments/frontier_followup/c5-h60-shared-anchor-k4/README.md)。未到普遍 61 条。

**16 点、最小强网为 12 时至少有 60 条精确二点球迹。** [无条件证书](../experiments/frontier_followup/c5-universal-60/README.md)包括退化布局；[等号结构](../experiments/frontier_followup/c5-h60-deeper-structure/README.md)把余下的无四团情形限制到菱形之间有 4–6 条交边。能否达到 60，尚未解决。

**16 点、最小强网为 12 时的下界升至 59 条。** [四团与无四团两类有限排除](../experiments/frontier_followup/c5-universal-59/README.md)涵盖退化布局；存在性仍开放。

**16 点、最小强网为 12 时至少有 58 条精确二点球迹。** [新的有限排除](../experiments/frontier_followup/c5-universal-58/README.md)不假设一般位置；此类配置是否存在仍开放。

**无条件 56 边。** [任意 16 点、无一般位置假设](../experiments/frontier_followup/c5-universal-56/README.md)：需 12 点强网则至少 56 条完整两点球迹。H16 仍未定。

**缺失点对的空间结构。** [全球迹补全](../experiments/frontier_followup/c5-completion-flips/README.md)至多三项；三项把点对连线钉在唯一三角形内部。一般位置且补图含 K4 时需要 56 边，无条件仍为 55。

**普遍下限提升。** [任意 16 点极值样本](../experiments/frontier_followup/c5-universal-pair-floor/README.md)若需 12 点强网，则完整两点球迹图至少 55 边；不需要一般位置或四色条件。自由点集的 H16 仍未决。

**全局必要条件及几何排除。** [16 点样本的完整两点球迹图](../experiments/frontier_followup/c5-exact-pair-graph/README.md)最小度至少 5，排除共面和共球样本；若图可四色着色，满维至少 51 边，一般位置至少 54 边。自由布局仍开放。

**排除整族扩展。** [原 15 点锐例的所有 16 点扩展](../experiments/frontier_followup/c5-no-fixed-fifteen-extension/README.md)都存在 5 点独立集，故强网至多 11；不决定全局 H16。

**分支局部排除。** [四点球见证的完备性与五个近点邻域](../experiments/frontier_followup/ball-trace-clone-obstruction/README.md)：对于指定的十五点锐例，在这五个明确邻域中增加一点，仍有 \(\tau_3\le11\)；不决定其他扩展，更不决定全局 \(H_{16}\)。

写 $H_N=H(N,3)$，样本在三维，查询为有界开球。研究对象是完整球与样本的交。证书里列举一批球给出下界，不能单独给出对其余所有球的上界。

| 样本数 | 现状 | 复核入口 |
|---|---|---|
| 6 至 10 | $H_N=N-3$，特别地十点已否定 $\lfloor 2N/3\rfloor$ 上界 | [小规模证书](../lean/critical/README.md) |
| 11 至 15 | $H_N=N-4$。对所有 $N\ge11$ 均有 $H_N\le N-4$，所以原预印本 7.3 已答。 | [39，十一点计算机辅助上界](39_three_point_ball_extremals.md)、[52](52_lean_finite_ball_witnesses.md) |
| 16、17、18、19 | 分别为 11 或 12、12 或 13、13 或 14、14 或 15 | [57](57_nineteen_point_triples.md)、[62](62_sixteen_sign_obstruction.md) |

**最小可攻实例。** $H_{16}=12$ 要求一组真实 16 点，使每个五点子集都含有一条相对于整个样本的三点球迹。已有一张通过局部条件的符号表被十条不等式排除。寻找其他可实现表，或对全部表给出排除证明。一个不可实现表没有证明 $H_{16}=11$。

**较大规模。** [77](77_grid_corner_triples.md)、[78](78_mixed_radix_paths.md) 给出固定 $r\ge2$ 时 $N-H(N,r)=\Theta_r(N^{1-1/(r-1)})$，三点时为平方根阶。[110 式 (2)](110_threshold_profile.md#L9) 在三维球和轴平行椭圆上给出 $r\ge2$ 且 $N/r\to\infty$ 时

$$
 \ln\frac{N}{N-H(N,r)}\sim\frac{\ln(N/r)}{r-1}.
$$

[110 式 (1)](110_threshold_profile.md#L3) 还给出 $H(N,r)\sim N(1-\exp(-\ln R/r))$。当 $\ln R/(r-1)$ 有界时，式 (2) 足以把遗漏数确定到相对误差 $o(1)$。要补的是该比值发散时的小差值，尤其固定 $r\ge3$ 的首项常数或上下极限，以及同一输入能否兼顾多个门槛的精度。[43](43_finite_ball_scale_above_five_halves.md)、[54](54_moment_curve_clusters.md) 的有限窗口破 3 与 [45](45_joint_sample_threshold_bounds.md) 的增长阶已单独回答。

**保留的有限对照实验。** [35 §5](35_general_axis_ellipses_holy_grail_and_bisection_frontiers.md#L153) 从 $N=29,r=4$ 的椭圆证书 $60/29$ 出发，提出在 $45\le N\le95$、$r\in\{5,6,8\}$ 上比较指数拉伸点集上的椭圆和三维球。[33 §3](33_open_problems_and_next_frontiers_roadmap.md#L81) 还提出在统一尺度比较轴平行椭圆、三维球、三维球面上的球冠和四维半空间。分别记录固定实例的精确值、搜索所得最好下界和普遍上界。已报告的有限窗口破 3 没有完成整张对照表。

<a id="c6"></a>

### C6　空球接触、空单形与多胞体刻面

**同一 30 线、390 站点面板的自由最小维数是 4，而非循环构型的 6。** [精确缝合构造与平面图下界](../experiments/frontier_followup/c6-noncyclic-exact-dimension4/README.md)保留全部原始关联；不是任意面板的四维上界。

**四重交点的循环编码有欧拉判据。** [30 条真实直线](../experiments/frontier_followup/c6-euler-quadruples/README.md)给循环编码恰需六维的面板，不排除任意非循环嵌入用更少维数。

**有限二重／三重关联。** [平面图判据与真三重交点](../experiments/frontier_followup/c6-finite-pair-triple-classifier/README.md)分类带私有单点的二重面板，并构造精确四维 99 点实例，说明保序限制和任意有限编码有本质差别。

**六标签平面序的精确判据。** [四纤维反例](../experiments/frontier_followup/c6-four-fiber-nonlinear/README.md)在保凸序平面或独立二次分数类要求五维；[平面序判据](../experiments/frontier_followup/c6-planar-cycle-classifier/README.md)给出裸关联面板在四维可实现的充要条件，任意三个循环序都可实现。一般编码仍开放。

**任意有限编码的尺度下界。** [鲁棒边界打包](../experiments/frontier_followup/c6-finite-robust-packing-cyclic/README.md)给出接触体积与余量的定量权衡，并闭合循环多胞体模型的维度；一般放弃鲁棒性的有限维度仍开放。

**有限仿射纤维也有紧维数。** [显式整数面板](../experiments/frontier_followup/c6-finite-affine-fiber/README.md)证明 $3s+2$ 是允许任意共享仿射纤维后立体投影的最坏情形维数；任意非线性有限编码未定。

**连续精确支撑与有限符号数据分离。** [拓扑下界与进位编码](../experiments/frontier_followup/c6-shared-support-scalarization/README.md)证明 c 通道 s 次多项式束的连续支撑维数恰为 $(c+2)(s+1)-1$；有限有理数据可压为 $3s+2$ 维，未定一般最优维数与独立数速度。[有限压缩的稳定性边界](../experiments/frontier_followup/c6-finite-support-uniform-regularity/README.md)说明，低于连续门槛不能同时保持统一连续模与固定原坐标距离下的正裕量。

**13 维双线性构造。** [实有理刻面构造](../experiments/frontier_followup/c6-bilinear-scroll-facets/README.md)将该维度无完整刻面集上界的分母从 42 改到 124/3。

**多项式束降低维数和指数。** [d≥3s+2 的新构造](../experiments/frontier_followup/c6-polynomial-pencil-facets/README.md)在 d=8 将指数分母从 50 降至 22.5，高维家族线性而非二次；与图平面方案取强者。

**高维截面构造。** [多维图平面升举](../experiments/frontier_followup/c6-graph-plane-facets/README.md)给固定 d≥9 的更快构造侧衰减；d=9 的指数分母从 65 变 29，坐标仍对数位。

**链模型的精确界。** [有序链宽度](../experiments/frontier_followup/c6-chain-width/README.md)给组合模型的最优宽度与选对依赖的边界，不是任意 Delaunay 剖分结论。

**分支推进。** [不平衡分叉的放宽模型](../experiments/frontier_followup/c6-adaptive-gates/README.md)允许不同叶大小与端点自选编号对，仍得到相同首项障碍；不是实际 Delaunay 剖分的通用障碍。[依对侧选对的严格空四面体](../experiments/frontier_followup/c6-partner-dependent-star/README.md)在单分叉实现在该模型之外的几何构造，跨层组合仍开放。

**分支进展。** [每对一层树证书的精确独立数](../experiments/frontier_followup/facet-method-boundaries/TREE.md) 给出该方法的首项障碍；[五维维修限制](../experiments/frontier_followup/facet-method-boundaries/FIVE.md) 只计含辅助顶点的刻面，不数辅助点；[高维瘦格](../experiments/frontier_followup/facet-method-boundaries/GRID.md) 改善对数因子，不变幂次。

令 $\alpha(Q)$ 是不包含任何完整刻面的最大顶点子集大小，横截比为 $1-\alpha(Q)/N$。这一节的 $\alpha(Q)$ 是独立数。严格空球接触要求内部无样本，边界恰含指定顶点，不能和 C5 普通开球迹互换。

- **趋近一的速度。** [104](104_pair_branch_tetrahedra.md)、[105](105_formal_branch_tetrahedra.md) 给出四维内接单纯多胞体横截比可趋于一，书面构造的独立数上界为 $(1+o(1))N\sqrt{\ln\ln N/(2\ln N)}$。[107](107_polynomial_facet_decay.md) 在固定 $d\ge5$ 给出 $O_d(N^{1-1/((d-1)^2+1)}(\ln N)^2)$。两者都是构造侧。需给普遍下界或更快的构造，特别是四维能否有多项式改进。对应 Dobbins–Lee 1.9。
- **禁止单纯形刻面。** [106](106_no_simplex_facets.md) 证明每个固定 $d\ge6$ 有所有刻面至少含 $d+1$ 个顶点而横截比趋于一的例子。原存在性问题已有答案，接着问五维、四维是否也能做到。不要把内接单纯情形的结论直接搬来。
- **接触数与门槛。** [76](76_empty_sphere_triangles.md)、[86](86_regular_empty_triangles.md) 把空球面三角形独立数的构造上界推进到 $(1+o(1))N(\ln\ln N)^2/(\ln N\,\ln\ln\ln N)$，点坐标只用对数位。最佳速度仍可研究。[32 §2.1](32_tightening_four_pillars.md#L74) 的富刻面计数常数 8 与空球线性网的规模条件分开。固定四点接触且 $\varepsilon=4/N$ 时，[104](104_pair_branch_tetrahedra.md) 已能迫使网大小接近 $N$，所以无规模条件的 $(2+o(1))/\varepsilon$ 不成立。可研究从固定接触数到大样本条件之间的转变。

<a id="c7"></a>

### C7　包络、几何实现与旧构造的剩余问题

**当前（12-14）：** [任意字母表和深度的整张换位表](../experiments/frontier_followup/c7-all-q-d-thresholds/README.md)：对每个 $q,d$，同一套三维有理点用严格开球实现整张 $R(q,d)$ 查询表，对所有门槛同时成立。原 135 点实例的 621 个指定三元组和 216 个指定四元组因此同时实现；另有 [20 KB 独立整数见证](../experiments/frontier_followup/c7-int32-621/README.md)验证 621 个三元组。此结果不声称任意球的迹都在指定表上，也不直接给出新的渐近组合下界。以下条目仅记录早期受限方法和界。

**已实现族的横截数。** [有限精确值](../experiments/frontier_followup/c7-q3-d4-r3-tau61/README.md)：135 点上的 621 个指定三元组恰需 61 点命中，因此该点集的三点门槛强网至少 61。[全参数渐近曲线](../experiments/frontier_followup/c7-two-regime-transversal-profile/README.md)：固定字母表、深度增长时，指定族的归一化横截数有两个区间及匹配构造。这里的横截上界只针对指定族，不能当成所有球的上界。 [高门槛奇偶修正](../experiments/frontier_followup/c7-threshold-parity-correction/README.md)补齐接近全层时的相对渐近常数。

**正投影区不能一直延至极点。** [精确的正分母加反演反例](../experiments/frontier_followup/c7-positive-projective-counterexample/README.md)在最小分母 $2^{-56}$ 新增迹 $(53,80,107)$，但[同一坐标也严格丢失原有迹](../experiments/frontier_followup/c7-projective-pole-retention/README.md)，未达到 551。

**固定 550 迹布局的正投影图扩至整个多面体的 $65535/65536$ 位似缩放。** [统一证书](../experiments/frontier_followup/c7-positive-chart-65535/README.md)适用于全部归一化分母 $d_i\ge2^{-16}$，并允许后续 Möbius 变换；无下限的极薄边界带仍未覆盖。

**550 布局至少要有 13 个点离开任意一个给定平面或球面。** [耦合平面割面的额外支付](../experiments/frontier_followup/c7-face-coupled/README.md)把原先的八离群点障碍提高到十二离群点；不排除一般 551。

**九离群点的逐标签限制。** [精确亏损公式](../experiments/frontier_followup/c7-nine-label-deficit/README.md)说明要到 551 至少两枚内层离群点，要到 553 则恰四枚且不能有指定投影冲突；仅必要条件，不是构造。

**九离群点与射影障碍。** [层与相邻配对判据](../experiments/frontier_followup/c7-nine-outlier-types/README.md)给九离群点模型上界 553；[完整射影盒证书](../experiments/frontier_followup/c7-550-projective-full-cube/README.md)排除 550 构型在分母为正的 ±1/3 射影参数盒内（含可把部分点推任意远的极限）补回 71 条缺失球迹。一般 551 仍未解决。

**反演同族仍无新球迹。** [Möbius 证书](../experiments/frontier_followup/c7-550-no-inversion/README.md)证明当前 550 构型经共同仿射条件数≤8261 再任意 Möbius 变换仍不能补回 71 条缺失球迹。

**平面／球面障碍。** [共同平面图证书](../experiments/frontier_followup/c7-global-planar-cosphere/README.md)给至多 513；[允许八个离群点](../experiments/frontier_followup/c7-plane-sphere-outliers/README.md)仍至多 549。[曲面亏格证书](../experiments/frontier_followup/c7-surface-genus/README.md)迫使任何支撑 550 条的连接图具有至少 6 的可定向亏格或至少 9 的 Euler 亏格。任意三维的 551 仍开放。

**整族仿射形变障碍。** [各向异性证书](../experiments/frontier_followup/c7-550-affine-anisotropy/README.md)证明条件数不超过 8261 的共同仿射变换不能补回 71 个缺失球迹，球心可任意重选；更极端、目标特定的变换能各自补回，但没有同一构型实现 551。

**550 布局有严格局部屏障。** [179 个有理阻断证书](../experiments/frontier_followup/c7-550-local-exact-frontier/README.md)排除坐标扰动至多 $2^{-98}$（载体单位）时新增任何一条目标迹，即使可重选全部球心和半径；不是全局上界。

**同一布局 550/621，012 与 234 均全满。** [严格整数见证](../experiments/frontier_followup/c7-550-full-both/README.md)保留旧迹；[删除松弛](../experiments/frontier_followup/c7-550-deletion-relaxation/README.md)的精确最少删除数为 25。这不是搬动 25 点即可在原问题实现全部。

**同一布局 544/621，234 层全满。** [四个微小高度变化](../experiments/frontier_followup/c7-544-two-middle-full-234/README.md)在 540 布局上净增四条，旧迹全保留。[纯中层数的独立取舍](../experiments/frontier_followup/c7-middle-pareto/README.md)：536 布局含四条 123，533 布局含五条。[对 544 布局直接复核](../experiments/frontier_followup/c7-544-moving-site-lower/README.md)：实现全部仍至少要搬 25 个点。

**要从固定 540 布局实现全部 621，至少搬动 25 个点。** [互不相交的重心障碍](../experiments/frontier_followup/c7-540-moving-site-lower/README.md)不限制新球心或半径；不是全局布局上界。

**同一布局 540/621，首次加入两个 123 层迹。** [只搬动两个 M2 点](../experiments/frontier_followup/c7-two-middle-540/README.md)保留全部 324 个原端点球见证；81 个负判只针对该布局。

**同一布局 536/621。** [变更宏块布局与三层有向高移](../experiments/frontier_followup/c7-macro-536/README.md)保留全部 324 个端点迹，另实现 212 个非端点迹；85 个负判只针对该固定布局。

**141 条同步实现。** [双线加离线中层](../experiments/frontier_followup/c7-141-mixed-off-line/README.md)保留指定层 2 的 108 条，同时增加层 1 的 18 条和层 3 的 15 条；完整表未解。

**移出端点直线后的单一布局覆盖 529/621。** [15 个中层点改变高度](../experiments/frontier_followup/c7-off-carrier-529/README.md)仍保留全部 324 个端点迹；完整布局上界仍开放。

**固定的完整端点布局恰好覆盖 516/621。** [任意球心与半径的完整精确分类](../experiments/frontier_followup/c7-516-exact-layout/README.md)排除了余下 105 个迹在这一组坐标上的可行性；不是任意布局的上界。

**另一单一 135 点布局已覆盖 513/621。** [保留全部端点迹并加入 189 个非端点迹](../experiments/frontier_followup/c7-513-three-traces/README.md)通过 69,255 个严格符号检查。[双线承载中层的结构障碍](../experiments/frontier_followup/c7-middle-carrier-obstruction/README.md)保证该拓扑至少漏掉 27 个，完整构造仍开放。

**全部 324 个指定端点三元迹已实现。** [有符号中心微偏移与单侧投影](../experiments/frontier_followup/c7-all-324-endpoint/README.md)在同一组 135 点上完成，逐项验证 43,740 个严格距离条件；完整 621 三元迹仍开放。

**指定中层 108/108 已实现。** [逐块重排与双线中点](../experiments/frontier_followup/c7-layer2-complete/README.md)在同一 135 点布局实现全部指定层 2 端点三元迹；两条端点直线若还承载所有中层点，仍不可能完成 324 个端点三元迹。

**自由投影构造。** [135 点上实现指定的 90/108 个中层三元迹](../experiments/frontier_followup/c7-free-projections-middle/README.md)，超过精确投影家族上限 81；中层无限制布局和其他层组合尚不完整。

**中间层的投影障碍。** [真实 108 个三元关联](../experiments/frontier_followup/c7-projection-middle-obstruction/README.md)中，精确投影的斜直线中心至少漏 27 个；标准中心小扰动仍至少漏 18 个。自由投影未排除。

**非正交积网格突破。** [斜仿射端层](../experiments/frontier_followup/c7-r343-skew-endpoint-geometry/README.md)允许全部 729 种端点配对；完整 135 点中间层仍待构造。

**实际 135 点表的结构障碍。** [独立旋转的两端正交积网格](../experiments/frontier_followup/c7-r343-endpoint-product-obstruction/README.md)至多实现 233 种端层配对而表要求 324；自由布局仍开放。

**分支结论。** [全轴三次式包络的最短反例](../experiments/frontier_followup/cubic-envelope-words/README.md) 是 `ACBCBA`，恰可在六个固定横标严格取样，却不能成为整个实轴的包络词。两端同胜者时已有充要分类；不同端点的一般判定仍开放。 对指定的球面径向相对单纯形，[无共同投影极点](../experiments/frontier_followup/radial-simplex-pole-obstruction/README.md) 的障碍允许任意严格内点，而[自由十点的新证明](../experiments/frontier_followup/ten-point-ball-obstruction/README.md)不再要求径向构型，排除了全部 20 条。

1. **三阶 Davenport–Schinzel 词。** [38jp](38jp_depth_two_pairs_and_real_envelopes.md) 已给全实轴三次多项式包络严格胜者换名次数 $\Theta(n(1+\alpha(n)))$，以及固定桶椭圆并集复杂度和二重覆盖列对数的紧阶。新题是给定一个具体三阶词，如何判定它是否可由全轴三次式实现？必须说明要求恰好实现整个词，还是只在有限横标上读出子序列。先求最小不可实现词或一个充分条件。
2. **换位字跨层表。** [一般有理构造](../experiments/frontier_followup/c7-all-q-d-thresholds/README.md)已完成前述 135 点实例及任意字母表、深度的整张指定表。相关后续问题是坐标精度、非换位字族与可转移的渐近横截下界；这不改变 C1 的逐门槛下界结论。
3. **旧 Target 1 与 Target 2。** [38gv](38gv_affine_envelope_deletions_and_scale_free_coupled_kernels.md) 对两个耦合核给出不依赖横坐标跨度的线性结论。[38gu](38gu_corridor_cost_fragmentation_and_pocket_checks.md) 则排除了原三步口袋直接构成层流树、共振扇区总游程数无条件线性的两条中间猜想。自由全轴三次式则已有 [38jl](38jl_recursive_realization_by_full_cubics.md) 的严格有限表，[38jn](38jn_formal_proof_and_second_moment_for_full_2b.md) 与 [38jo](38jo_transposed_tables_and_sharp_dual_nets.md) 在表及其转置上给出超线性下界，再转成真实椭圆。因此普遍线性目标不能继续作为待证引理。仍可问哪些受限的系数、接触或走廊条件允许线性上界。
4. **历史证明方法。** [38ig](38ig_unique_mixed_pairs_and_cross_row_mass.md#L78) 的谱半径判据、[38ja](38ja_full_window_quadratic_exclusions_and_shared_envelopes.md) 与 [38jb](38jb_triangular_signs_on_all_retained_suffixes.md) 的二次约束仍可用来分析受限族。若某个统一估计将推出已否定的 2b 线性猜想，应在 [38jl–38jn](38jl_recursive_realization_by_full_cubics.md) 的构造上定位失效条件。详细历史见 [37](37_fat_ellipse_union_and_strong_nets.md)。
5. **十点的 20 条指定标签。** [29 §3.2](29_last_breath_alteration_and_s3_frontiers.md#L87) 以 $v_0,\ldots,v_4,a_0,\ldots,a_4$ 为标签，要求同时切出 $\{a_i\}\cup\{v_k:k\ne i,j\}$，其中 $i\ne j$。球冠可实现全部 20 条，三维有界球已有 19 条的联合见证。**已解：即使允许重新放置全部十点和额外球迹，最多也只能实现 19 条。** [证明](../experiments/frontier_followup/ten-point-ball-obstruction/README.md)用五核心点的 Radon 方向和四条迹推出球面严格凸性矛盾。四点可被球切出并不保证它们张成凸包的刻面，旧立体角论证不能排除可实现性。[32 §4](32_tightening_four_pillars.md) 的范围族严格包含用其他见证成立，不依赖这张表。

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

**统计口径。** 七项合计六项回答、一项部分回答。[三维球预印本原三问](https://arxiv.org/abs/2612.15139v1) 7.1 对应 1 与 2a，7.2 对应 2b，7.3 对应第 5 项后续的 $N-3$ 等号问题，三问均有项目内答复。手册 §47.6 的第 3、4、5、6 题、Wiernik–Sharir 的存在性问题、Dobbins–Lee 1.4 和 1.6 的具体对应见 [55](55_research_review_guide.md#L35)。这些统计有重叠，不能相加。

## 后续怎样更新

在对应编号下写清输入、量词、当前最强界和下一步。出现新结论时附上证明位置，说明是否带假设，哪些由有限枚举或 Lean 验证。若旧猜想被反例否定，保留反例和可继续的受限版本。新问题用子编号追加，以免旧引用失效。原始文件按研究时期保留，[按方向索引](research_sources.md) 便于回看每条路线的推导。
