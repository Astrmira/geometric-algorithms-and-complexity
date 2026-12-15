# 三维球强网的 Lean 4 形式化

工程分为两层。`EpsNets3D` 只使用 Lean 4.36.0 核心库，负责几何实现、有限概率、证书和整数参数。`analysis` 使用锁定版本的 Mathlib，负责实数、有限点集、自然对数和右侧下极限。两层的最终定理使用下表中的符号名。未列出的论断不因工程编译通过而自动获得形式化证明。

## 几何总稿

[总稿 Lean 对照和后续目标](analysis/checks/Transversals.md)逐章标出已证明的陈述、条件式和缺口。新增入口为 [Transversals.All](analysis/EpsNetsAnalysis/Transversals/All.lean)，对应[独立核验清单](analysis/checks/Transversals.lean)。总仓的检查脚本会重放这些证明，已发布分篇的导入清单维持原样。

第 4 章的 [Words](analysis/EpsNetsAnalysis/Transversals/Words/) 核验最短禁词、六点取样和短词在指定整数切换点下的系数最优界 13。第 7 章的 [Roster](analysis/EpsNetsAnalysis/Transversals/Roster/) 核验指定站点的 45 条正例、4 条排除和逐坐标误差不超过 51 时的公共高度上界。[Pairs](analysis/EpsNetsAnalysis/Transversals/Pairs/) 证明十六点枚举的几何约束。第 12 章 [Menu.sharp_menu](analysis/EpsNetsAnalysis/Transversals/Menu/Sharp.lean)给出对偶矩形任意门槛区间的紧阶。第 17 章 [Depth.gap_three](analysis/EpsNetsAnalysis/Transversals/Depth/Cover.lean)保留超图密度前提。[逐项结果表](../docs/results.md)可跳转至其余单项声明。

## 运行

在 Windows PowerShell 中运行 `./check.ps1`。脚本构建两层、运行证书契约检查并审核列出的定理。若清单缺项，或任何输出的定理依赖标准三项之外的公理（包括证明占位符），脚本会报错。首次运行需要联网取锁定的 Mathlib 及其依赖。只需有限证书且已选好相同版本的工具链时，在本目录运行 `lake build` 和 `lake env lean checks/Certificates.lean` 即可。

两个工程的工具链标识均为 `leanprover/lean4:v4.36.0`。已有同版本本地别名 `local-v4.36.0` 时，脚本会沿用它。两层源码均已采用 Lean 4.36 原生 `module` 模块声明格式，跨层合建无格式迁移警告。

## 三维球与轴平行椭圆的强网定理

分篇使用[独立定理清单](../publications/strong-epsilon-nets-3d-balls/v2/Axioms.lean)和[最小依赖映射](../paper/arxiv/bundle.py)。下文的同一底集、多尺度、胖度、刚性和其他证书属于总工程，均不进入本篇附件。

从 [TightBounds](analysis/EpsNetsAnalysis/TightBounds.lean) 的 `primal_tight_logarithmic` 开始核对。以下名称都在 `EpsNets3D` 下。写 $F(\varepsilon)$ 表示对非空有限实点集取最小强网大小的上确界，$\lg$ 为以 2 为底的对数。对每个实数 $0<\varepsilon\le 1/2$，六个范围族分别满足

$$
\frac{\lg(1/\varepsilon)}{9\varepsilon}
\le F(\varepsilon)
\le \frac{24576\,\lg(1/\varepsilon)}{\varepsilon}.
$$

六族为双参数开三角形、带 $4y\le b$ 且 $1\le a<2$ 的截断三角形、一般轴平行开椭圆、水平半轴为 1 且下切线为横轴的轴平行开椭圆（竖直半轴至少 1）、三维有界开球，以及下面列出的受限开球。每一族的下界允许点集依赖阈值。`StrongNet` 使用严格重范围，`StrongNetAtLeast` 使用非严格重范围，二者都要求网点取自输入。下界对严格阈值成立，上界对非严格阈值成立。`TightLog` 采用通常的非严格极值定义。

### 主证明与实现细节

| 要核对的结论 | Lean 入口及其量词 |
|---|---|
| 二进关联表 | [`BinaryGrid.Represents.bound`](analysis/EpsNetsAnalysis/BinaryGrid.lean) 的数据是 $M_d=(d+3)2^d/4$ 个标记行（$d\ge1$），查询是 $4^d$ 个单位格。`paths_cover`、`separated` 和 `Represents.inj` 分别给出避开网点的覆盖、行分离和实际布点单射。 |
| 三类几何实现 | [`BinaryGrid.primal_logarithmic`](analysis/EpsNetsAnalysis/BinaryPrimal.lean) 逐族给出见证。两种三角形共享平面点集，两种椭圆共享另一个平面点集，两种球共享三维点集。`FiniteWitness` 中通过 [`Represents.vc_two`](analysis/EpsNetsAnalysis/BinaryVC.lean) 验证 VC 维恰为 2 的对象是选定的有限迹族。 |
| 上界 | [`SampleBound.trace_growth_to_net`](analysis/EpsNetsAnalysis/SampleSwaps.lean) 对有重复的样本按位置计数。[`Growth.net`](analysis/EpsNetsAnalysis/SampleUpper.lean) 给出 $8192(\lg(1/\varepsilon)+2)/\varepsilon$。[`GrowthGeometry.lean`](analysis/EpsNetsAnalysis/GrowthGeometry.lean) 证明实际连续族所需的迹数界。 |
| 球的限制与精度 | 对任意 $\delta>0$，[`Restricted` 和 `tangent_unique`](analysis/EpsNetsAnalysis/BinaryBalls.lean) 要求所有球与横轴相切、包含 $(0,0,1)$ 且半径在 $(1-\delta,1)$ 内。构造中的全部数据满足 $2z=y^2$。[`rational_grid`、`rational_hard`](analysis/EpsNetsAnalysis/RationalWitness.lean) 在选择深度前固定一个只依赖 $\delta$ 的 $m$。取 $n=128(m+1+8^d)$，数据、球心和平方半径都可写为 $z/2^n$，其中 $z$ 为整数且 $\lvert z\rvert\le 2^{2n}$。平面参数见 [`planar_bits`](analysis/EpsNetsAnalysis/BinaryBits.lean)。 |

与笔记 36x 对照时，Lean 使用[按二进数位递归的间距](analysis/EpsNetsAnalysis/BinaryScales.lean)，取 $\sigma_j=2^{-4\cdot8^j}$、$X=A-\sigma_j^3/4$、$Y=B\sigma_j^2$。椭圆点为 $(X,Y^2)$，球点再按 `lift` 提升。证明逐项给出同一张关联表的等价关系，坐标公式与原笔记和独立枚举脚本有区别。结论不依赖脚本输出。

### 同一个底集与指定点数

- [`Substitution.simultaneous_scales`](analysis/EpsNetsAnalysis/CommonScales.lean) 允许任意有限正深度序列。对序列的每个切分 $l,d,r$，同一组叶点在 $\varepsilon=1/(\mathrm{mass}(l)2^d)$ 时满足 $2\lvert N\rvert\ge\mathrm{mass}(l)M_d$。`mass` 为行数连乘。球、椭圆分别有自己的底集。
- [`doubling_scales`](analysis/EpsNetsAnalysis/DoublingScales.lean) 取 $2,4,\ldots,2^k$，得到 $k$ 个不同阈值。`den_strict`、`count_bounds` 和 `milestones` 分别验证分母严格递增、点数的双指数界和每档 $\varepsilon\lvert N\rvert\ge \lg(1/\varepsilon)/24$。另有 [`prescribed_size`](analysis/EpsNetsAnalysis/PrescribedSize.lean)，对每个 $0<\varepsilon\le 1/4$ 及所有充分大的指定点数给出系数 $1/32$。
- [`Internal`](analysis/EpsNetsAnalysis/InternalTests.lean) 允许各节点独立选择深度，要求兄弟子树叶数相同。只对这些节点引入的测试，[`Internal.integral_bound`](analysis/EpsNetsAnalysis/TestIntegral.lean) 证明最小强网大小在 $(0,1]$ 上的积分至多 $2\lg n$。[`missing_scale`](analysis/EpsNetsAnalysis/MissingScale.lean) 对任意 $a,b>0$，在充分大的树上找到 $\varepsilon\in[a\lg n/n,1/4]$，使相应大小严格小于 $b\lg(1/\varepsilon)/\varepsilon$。这一限制不适用于额外的几何查询。

### 椭圆的不同约束

| 条件 | 已证结论 |
|---|---|
| 固定下切线和水平半轴 $A$ | [`TangentBucket.bucket_net`、`bucket_lower`、`fixed_net`](analysis/EpsNetsAnalysis/TangentNets.lean) 对竖直半轴在 $[B,2B]$ 的单桶给出线性强网及匹配阶下界，对 $[A/c,cA]$ 给出 $O((1+\lg c)/\varepsilon)$。证明直接使用 [`Alternation.incidence`](analysis/EpsNetsAnalysis/NoAlternation.lean) 和 [`Sparse.net`](analysis/EpsNetsAnalysis/SparseLinear.lean)。 |
| 任意固定的近圆窗口 | [`NearCircle.realisation`](analysis/EpsNetsAnalysis/NearCircleCubic.lean) 使所有椭圆包含原点且 $1\le a/b\le 1+\eta$。对任意 $\eta>0$ 和 $0<\varepsilon<1$，[`all_epsilon_lower`](analysis/EpsNetsAnalysis/NearCircleNets.lean) 给出 $2\lceil 2/\varepsilon\rceil-4$，总入口 `near_circle_liminf` 给出 $\varepsilon F(\varepsilon)$ 的下极限至少 4。每次查询选择两簇。该有限查询族的横截数是 $2(K-1)$，分数横截数是 $Kq/(2(q-1))$，后式要求 $K,q\ge 2$。 |
| 允许胖度 $c\ge 1$ 变化 | [`BinaryGrid.aspect_lower`](analysis/EpsNetsAnalysis/BinaryAspect.lean) 给出 $\varepsilon F_c(\varepsilon)\ge (1+\min\{\lg(1/\varepsilon),\lg(1+\lg c)\})/224$，其中 $0<\varepsilon\le 1/4$。总入口 `aspect_liminf` 先固定 $c$ 再取下极限。 |

### 固定胖度的一般轴平行椭圆（完整 2b）

一般固定胖度的族同时允许水平半轴和下切线高度随查询变化。令 $r=1/\varepsilon$。对每个 $0<\varepsilon<1$，公共轴比固定时最坏最小网大小为 $\Theta(r)$。对每个固定的 $c>1$，轴比在 $[1/c,c]$ 内时为 $\Theta_c(r\alpha(r))$，其中 $\alpha$ 为逆 Ackermann 函数。任意有界正宽轴比桶 $0<l<h<\infty$ 都有同一最坏阶。上面的近圆常数下界对小规模仍有独立意义。

- [直接展开的题面](analysis/EpsNetsAnalysis/TwoB/Question.lean) 中 `question` 给出线性上界的精确分界，`counterexample` 给出量词取反后的严格几何见证。
- [精确阶与最坏值](analysis/EpsNetsAnalysis/TwoB/Maximum.lean) 的 `exact_order` 和[胖度版本](analysis/EpsNetsAnalysis/TwoB/RangeBoundary.lean) 的 `fat_exact_order` 都证明最坏值可取到。[整数证书](analysis/EpsNetsAnalysis/TwoB/GridHard.lean) 只用整数及有限集表述反例。
- [光滑弧上的反例](analysis/EpsNetsAnalysis/TwoB/SmoothArc.lean) 的 `Patch.arc_failure` 对全部门槛先固定一条光滑弧。[解析上界](analysis/EpsNetsAnalysis/TwoB/CarrierEllipse.lean) 的 `Carrier.analytic_linear` 对固定实解析紧弧上的全部轴平行椭圆成立。[接触条件](analysis/EpsNetsAnalysis/TwoB/CarrierContact.lean) 的 `Carrier.contact` 说明非零曲率的固定光滑弧上，单桶线性界失败需要真实椭圆与弧无限阶接触。
- 以上声明位于 `EpsNets3D.TwoB` 下。请按[专用复核方法](analysis/checks/TwoB.md)指定 `EpsNetsAnalysis.TwoB.All` 构建并重放。这批结果未纳入前述分篇的打包清单。

### 诱导子表、逐列错误和重新布点

本节使用 `DenseGrid` 命名空间，查询按原列标计数，保留的子表中真项与假项都必须一致。

- [`real_density`](analysis/EpsNetsAnalysis/BucketSpread.lean) 对任意目标深度 $h\ge 1$ 和实密度 $0<\delta\le 1$ 给出删行保列的充分条件。常数 `C h` 与 `K h` 定义在 [`InducedTable.lean`](analysis/EpsNetsAnalysis/InducedTable.lean)。
- [`noisy_density` 与 `noisy_forbidden`](analysis/EpsNetsAnalysis/NoiseGeometry.lean) 同时处理保留至少 $\delta4^d$ 个列标、删行和每列错项。若 $d\ge4C_h(\lg(1/\delta)+2)$，删行比例与每列漏认数除以 $d$ 均至多 $(\delta/2)^{4^h}/(4K_h)$，每列可额外错添至多 $2^{\lfloor d/(2h+1)\rfloor}$ 项。`missed`、`extra` 在原标签集上计数，已删的行可先补回原值。`Fits` 只要求在未删行上实现。错添界通过 [`safe_extract`](analysis/EpsNetsAnalysis/SafeExtract.lean) 的投影排除证明。
- 固定禁表的证明由 [`BlockCount.polar`](analysis/EpsNetsAnalysis/BlockCount.lean)、[`visit_unique`](analysis/EpsNetsAnalysis/WordShift.lean)、[`no_pole`](analysis/EpsNetsAnalysis/PoleObstruction.lean)、[`gather`](analysis/EpsNetsAnalysis/Gather.lean) 和 [`no_two_fat`](analysis/EpsNetsAnalysis/ForbiddenGrid.lean) 给出。先排除共享内点，再从端层完全二部图找到共享内点的稠密子族，全程无需假设一般二胖椭圆有线性强网。
- [`metric_form`、`Many.metric_count`、`metric_rigidity`](analysis/EpsNetsAnalysis/GridMetric.lean) 使用 $q=(a/b)^2$，对应二次项 $x^2+qy^2$。存在绝对整数 $L\ge1$，当 $d\ge L$ 时，覆盖完整表所需的区间 $[s,2s]$ 数量严格大于 $2^{\lfloor d/L\rfloor-1}$，各区间允许独立重布全部点。任何单次实现中都有两列的度量系数之比严格大于 $2^{2^{\lfloor d/L\rfloor}}$。`actual_grid` 给出每个深度的一份真实实现。这里的常数只用于存在性证明。

### 原稿补充数据的几何证书

- [`SupplementData.lean`](analysis/EpsNetsAnalysis/SupplementData.lean) 收录 11 点和 12 点样本及各球的有理见证。[`Supplement.verified.inventory`、`eleven_twelve`](analysis/EpsNetsAnalysis/ThresholdExamples.lean) 验证分别有 81 和 97 条互异的真实三点迹，每条迹都在全样本上核对，每个五元子集至少含一条。对所有三维有界开球，在阈值 $3/11$ 和 $3/12$ 下所需网点分别至少为 7 和 8。下界只使用这些已验证球，未断言已列尽全部可能迹，也未断言这两个下界达到极值。
- [`Supplement.fractional_empty19`](analysis/EpsNetsAnalysis/EmptyMatching.lean) 对全部实空球的至少四点边界迹证明分数命中最优值为 $19/4$。将 12 个支持球按对偶权重的四倍重复后共有 19 项。逐球验证内部无点和边界含四点，逐点验证总重数为四。与原稿 10 个实心开球的分数证书分开核对。
- [独立三点球迹工程](critical/README.md) 的两项审计单列，未计入下文的两层清单。精确列举所有可能迹的实验统计仍由原枚举程序复核。

## 原稿定理的含义

| 论文对象 | 可直接核对的 Lean 结论 |
|---|---|
| 定理 32.2b 的论文原式 | [`manuscript_theorem_32_2b`](analysis/EpsNetsAnalysis.lean) 在非空有限实点集上取最小强网的整数大小，再取最坏点集的上确界 F(ε)，最后乘以 ε/ln ln(1/ε) 并从右取下极限。三个范围族都给出下界 1，采用含点数至少 ε·&#124;P&#124; 的阈值。 |
| 三维有界开球与平面轴平行开椭圆，定理 32.2b | [`real_balls_and_ellipses_liminf`](analysis/EpsNetsAnalysis.lean) 对实数 ε 从正侧趋零取 `Filter.liminf`，下界为 1。归一化极值 `worstNormalizedNet` 对有限输入点集取上确界，对取自输入的强网取下确界，使用自然对数。 |
| 同一定理的平面轴平行矩形 | [`real_rectangles_liminf`](analysis/EpsNetsAnalysis.lean) 对有界开矩形给出同一界。 |
| 全尺度难例 | [`all_small_epsilon_finsets`](analysis/EpsNetsAnalysis.lean) 先给定任意实系数 a < 1，再对每个充分小的实数 ε 构造非空有限点集。任意强网 N 满足 a·ln ln(1/ε) ≤ ε·&#124;N&#124;。重范围的条件为含点数严格大于 ε·&#124;P&#124;，[`real_standard_threshold_liminf`](analysis/EpsNetsAnalysis.lean) 另导出通常的非严格阈值（至少 ε·&#124;P&#124;）下三个范围族的下极限，并显式排除空输入。 |
| 对偶三维有界开球，定理 1.1(2) | [`dualNode_no_three_shattered`、`dualNode_two_shattered`、`dual_3d_balls_set_cover_and_vcdim_two`、`dual_3d_balls_eps_net_lower_bound_strict`、`dual_3d_balls_eps_net_lower_bound` 与 `dual_3d_balls_arbitrary_size_perturbation`](analysis/EpsNetsAnalysis/DualBalls.lean) 端到端实现有理 Cantor–Clifford 环面球极投影有界开球族与有理查询点集 Q⊂ℚ³，完整证明精确对偶 VC 维数 = 2、重查询 Set Cover r/2 整性间隙、0<ε≤1/24 全连续尺度 (1/2560)·ln(1/ε) ≤ ε·&#124;N&#124; 对偶下界以及任意样本容量 n≥m 的同心有理微扰复制。 |
| 有限球迹、空球折叠、无限平移与四面体分解 | [`exact_continuous_H6_H7_H8_theoremF`、`exact_continuous_H9_boundsF` 与 `holy_grail_continuous_3d_balls_ladderF`](EpsNets3D.lean) 及 [`n19r4_empty_balls_exact_tau_7F`、`n25r6_confined_lower_boundF`](EpsNets3D/ExtraCertSoundness.lean) 完整认证七组整数实例（含 5 ≤ H₉ ≤ 6 与 P₁₉,₄ 空外接球从 τ=10 坍缩至 τ_empty=7）。[`universal_r2_ball_bound`、`infinite_translates_54_25_lower_bound`、`quadratic_absorbing_ball_perturbation_identity`、`general_position_ball_tetrahedral_decomposition` 与 `rational_tetrahedral_ball_perturbation`](analysis/EpsNetsAnalysis/TetrahedralAndTranslates.lean) 进一步证明普适 r=2 上界 2−2/N < 2、任意 t≥1 分离平移族 P_t（&#124;P_t&#124;=25t）达成 ε·&#124;N&#124; ≥ 54/25，以及一般位置三维点集开球迹的四面体外接球充要分解与二次项对消有理微扰。[契约检查](checks/Certificates.lean) 覆盖三点反例与七组输入点无重。 |
| 二胖与一般 c-胖轴平行椭圆弱网及准均匀强网，定理 32.1a | [`all_two_fat_real_weak_net` 与 `all_cfat_real_weak_net`](analysis/EpsNetsAnalysis/Ellipses.lean) 给出全连续族存在性；[`direct_cfat_weak_net_poly_candidates`](analysis/EpsNetsAnalysis/Ellipses.lean) 无需外部候选列表或非构造 `sInf`，直接由输入点集的四点包围盒代理圆盘贪心剥离，输出大小至多 625·M·⌊n/r⌋（M≥1 且 c²≤2ᴹ）且击中全体不可数连续重 c-胖开椭圆的弱网，并给出候选圆盘评估次数上界 M·(⌊n/r⌋+1)·n⁴（未建立实数运算的图灵机位复杂度模型）。[`two_fat_grid625_cell_contained` 与 `quasi_uniform_cfat_strong_net`](analysis/EpsNetsAnalysis/Ellipses.lean) 证明微格整胞内含性质和有条件的强网界。每桶要求半宽 δ 的方盒至多含 κ 个样本；对半径 R≥16δ 的四点代理圆盘及与之共享样本且内部样本跨度至少 R 的重椭圆，须有一个非空微格与样本包围盒的交包含于椭圆。强网大小仍至多 625·κ·M/ε。[正例与强网实例](analysis/EpsNetsAnalysis/LocalSampling.lean) 覆盖任意长水平整数点列的所有阈值（κ=3），也覆盖未重标度的二维整数方格在至多漏一个点的阈值下的情形（κ=9）。同文件的 `squareMesh_large_proxy_round` 验证 65×65 方格、阈值 4224 时存在重代理盘，且每一颗都进入微格分支。 |
| c-胖轴平行开椭圆对偶 ε-网下界，定理 32.1b | [`pach_tardos_lemma_2_1`、`cfat_dual_net_lower_bound_strict` 与 `cfat_dual_net_lower_bound`](analysis/EpsNetsAnalysis/DualEllipses.lean) 完整形式化 Pach–Tardos 引理 2.1（坏兄弟剪枝与四元字母表纤维错排双射）及 Base-32 多尺度护城河平移嵌入，对任意 c≥1 与 0<ε≤1/32 构造非空有限 c-胖开椭圆族 F，证明任意严格或非严格阈值对偶 ε-网 N⊆F 均满足 (1/72)·min(1+ln c, ln(1/ε)) ≤ ε·&#124;N&#124;。 |

## 全尺度桥接

1. [`all_qary_strips_realized_by_3d_ballsF`](EpsNets3D/ProbabilisticLimInf.lean) 对一张数字表先固定二维与三维点集，再同时实现所有前缀与纵区间。三个范围族均给出逐标号的双向判定。输入标号到几何点的映射是单射。
2. [`double_log_with_multiplesF`](EpsNets3D/ProbabilisticLimInf.lean) 重新实例化有限概率定理。把样本量、候选网预算及相应计数参数同时乘以正整数，仍能得到由互异点组成的见证。
3. [`uniform_reciprocal_hard`](analysis/EpsNetsAnalysis/Scales.lean) 让调用者指定实数倒尺度 x。证明选取相邻层并向下取整放大倍数，得到严格关系 n < xr 和系数 p/(p+40)。p 可任意大。调和数和自然对数的比较也在本层证明。
4. [`hard_sample_to_finsets`](analysis/EpsNetsAnalysis/GeometricNets.lean) 将布尔掩码的计数转为有限集合的基数。[`self_strong_net`](analysis/EpsNetsAnalysis/NetDefinitions.lean) 确保每个正阈值下取极小的域非空。

## 其他定理及其边界

- **定理 14.6 的三维空球边界。** [`all_empty_ball_boundaries_strong_net`](analysis/EpsNetsAnalysis/EmptyBalls.lean) 给定互异实三维点和 ε>0，输出取自输入的网，击中所有内部无样本且边界含至少 εn 个样本点的球。nε³≥9 时网大小至多 3/ε。对任意 η>0，若 nε³η(1+η)≥2(2+η)²，则至多 (2+η)/ε。证明在五维齐次坐标内排除三个不可比球迹的三个公共点，从有限重迹中选极小元，再用 [`k33_finite_ranges`](analysis/EpsNetsAnalysis/Incidence.lean) 双计数。计数上界适用于互不包含的不同迹，强网则覆盖所有重迹。
- **定理 32.2a 的无条件四维 Euler 关系、富维面上界与 Gale 穷尽性。** [`unconditional_rich_facets_of_4d_vertices` 与 `unconditional_convexHull_4d_rich_facets`](analysis/EpsNetsAnalysis/Polytope4DEuler.lean) 通过四维超平面排布相对开凸集交错维数和归纳与二维脊面边界斜率极值，从 ℝ⁴ 中**任意**满维有限点集（允许含凸包内部冗余点）**无条件**导出四维 Euler 关系 f₀ − f₁ + f₂ − f₃ = 0、脊面双计数 ∑_F r_F = 2f₂、每面三维 Euler 关系 k_F − e_F + r_F = 2 以及二次富维面上界 ∑_F k_F(k_F−3) ≤ 2n(n−3) 与 #{F : k_F ≥ r} ≤ 2n(n−3)/(s(s−3)) ≤ 8n(n−3)/r²（不再以 Euler 或脊面关系为前提）。[`moment4_complete_gale_exhaustiveness`、`sharp_constant_eight_polytope4D`、`trigMoment4Curve_on_S3_complete_gale`、`no_common_stereographic_pole_on_S3` 与 `trigMoment4Curve_no_common_stereographic_pole`](analysis/EpsNetsAnalysis/MomentCurveS3.lean) 进一步对一切 n≥5 证明多项式四维矩曲线与单位球面 𝕊³ 内接三角矩曲线的全体三维暴露维面**精确穷尽于** n(n−3)/2 个 Gale 四面体迹，并证明 𝕊³ 上不存在任何异于顶点的公共球极投影极点同时位于全部维面闭外球冠之外。
- **定理 32.1b 与定理 1.1(2) 的对偶多尺度构造。** 基础层 [`base32_dual_moat_fatness_and_separationF`](EpsNets3D/FatEllipseWeakNet.lean) 提供代数域上的胖度 32ᵈ 与局部严格分离；分析层 [`DualEllipses.lean`](analysis/EpsNetsAnalysis/DualEllipses.lean) 打通了 Pach–Tardos 引理 2.1 与 c-胖椭圆实数对数双分支下界 `(1/72)·min(1+ln c, ln(1/ε)) ≤ ε·|N|`，[`DualBalls.lean`](analysis/EpsNetsAnalysis/DualBalls.lean) 则打通了三维有界开球对偶族的精确 VCdim = 2、重需求 Set Cover r/2 间隙与全连续尺度单对数下界 `(1/2560)·ln(1/ε) ≤ ε·|N|`。
- **总稿第 11 章的移动方程与间隔。** [Staircase](analysis/EpsNetsAnalysis/Transversals/Staircase/) 的 34 个模块在总稿清单中有 137 次公理查询。[常数网](analysis/EpsNetsAnalysis/Transversals/Staircase/Constant.lean)从仿射乘积有界、系数维数 14 和至少十条正交方程的逐点二次残差推到原标号强网。[数值秩](analysis/EpsNetsAnalysis/Transversals/Staircase/LogMoment.lean)与[平均残差](analysis/EpsNetsAnalysis/Transversals/Staircase/MeanPower.lean)分开验证，几何输入详见[对照表](analysis/checks/Transversals.md)。
- **第 19 章平面无向预算。** [Lattice](analysis/EpsNetsAnalysis/Transversals/Lattice/) 核验四张核心矩阵的原始和对偶权重、任意导线长度的上下界、局部坐标变换和方框证书，并由逐行逐列条件推出原图整数与分数最优值、预算等价。坐标重建及一般装配的证明范围见[笔记 137](../notes/137_planar_undirected_half_charges.md)。
- **定理 32.4 的几何分离层级与公理审计清单。** [`checks/Certificates.lean`](checks/Certificates.lean)（基础层 19 条）与 [`analysis/checks/Axioms.lean`](analysis/checks/Axioms.lean)（分析层 222 条）及 [总稿清单](analysis/checks/Transversals.lean)（10693 条）由 [`check.ps1`](check.ps1) 自动核对，总计 **10934 次公理查询**，允许的依赖为 `propext`、`Classical.choice`、`Quot.sound`。查询可能重叠。一般半空间和圆盘的四色定理依赖由[独立入口](analysis/full/check.py)另查 15 条。另见[复核步骤与范围](../docs/verification.md)。另需注意，`direct_cfat_weak_net_poly_candidates` 形式化的是确定性纯函数的候选代理圆盘评估次数上界 M·(⌊n/r⌋+1)·n⁴，未建立实数算术的图灵机位复杂度模型。

- [统一鞍面提升](analysis/EpsNetsAnalysis/UniformSaddle.lean) 对任意避开边界的有限实点集与有限轴平行椭圆族给出共同的正有理尺度，保持全部关联。有理输入时，提升点、球心与半径平方均为有理数。
- [25 点球迹清单](EpsNets3D/BallInventory.lean) 认证 838 个互异的六点迹，逐球检查完整交集及开板条约束。横截数下界只用其中 780 个；全部可能迹的穷尽性另由分仓的整数枚举复核。
