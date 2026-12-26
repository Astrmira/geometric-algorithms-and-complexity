# Geometric Transversals across Scales 的 Lean 4 证明对照

## 当前书面版本与既有形式证明

[最新对照](../../../docs/results.md)中，44 项标为核心有对应，35 项标为部分。其余条目另读书面证明。第 6 章的一般凸集弱网、第 17 章的任意固定维数切割，以及 [12 月 24 日协作材料](../../../experiments/geometry_20261224/README.md)中的新加强版均未据此新增 Lean 覆盖。引文优先用证据编号、定理名和书面标签定位。以下分日期保留各次核验范围。

## 2026-12-17 书面修订的形式证明边界

当时的总表按 142 条断言列出核心对应、部分对应或另读正文。库内旧定理的名字和量词保持不变。第 3 章的[仿射平面反例](../EpsNetsAnalysis/Handbook47/RelativeCounterexample.lean)中，`sample_lower` 给出 8q³ < 9|S|，`handbook_counterexample` 给出任意大素数、三次浅迹计数与两组指数矛盾。命名空间为 `EpsNets3D.Handbook47`。直接计数正面界、第 8 问球频率估计、保矩舍入、模预测及导航近极值的新增结论按书面证明记录。章节里已有形式证明的早期命题不自动覆盖这些加强版。

2026 年 12 月 15 日 · [总稿](../../../paper/geometric-transversals/geometric-transversals.tex) · [新增证明入口](../EpsNetsAnalysis/Transversals/All.lean) · [类型和公理查询](Transversals.lean)

当前核验范围按具体断言划分。正文第 5 章的原始强网、对偶强网和弱网分列。下文记 $R=1/\varepsilon$，整数门槛处记 $R=N/r$。 [逐项索引](../../../docs/results.md)为每个证据编号列出主文、形式声明和程序。核对加强后的结论时，请结合[补充结论与复核范围](#补充结论与复核范围)逐项判断。

- **核心有对应**指该行点明的核心断言有相应定理。其余加强版需单独核查。
- **部分**包括个别方向、较弱常数、有限构造或仍需另证前提的结果。
- **未见对应主定理**表示本轮未在库中定位到同强度的终点陈述。表内的空白不能用编译成功或数值实验填补。

## 第 6 章的证明

[第 6 章](../../../paper/geometric-transversals/chapters/06-rectangles.tex#L3)的三个上界和有限权重弱网定理见 [chapter_six](../EpsNetsAnalysis/Transversals/ChapterSix.lean#L56)。对由非空轴平行矩形组成的任意有限族，$\tau^*\le8965\nu$、$\tau\le74\tau^*$ 和 $\tau\le663410\nu$。空族也在定理范围内。有限支撑概率测度以非负权重和总质量为一表述，弱网点可在输入外。一般位置的 [W1_proved](../EpsNetsAnalysis/Transversals/ChapterSix.lean) 与 [thinning_proved](../EpsNetsAnalysis/Transversals/ChapterSix.lean) 已在库内证明。

### 从几何和概率引理到取整

1. [四次抽样 W6](../EpsNetsAnalysis/Transversals/Rectangles.lean#L47) 保留有限实权重和重复抽样。对归一化权重，四个独立样本的闭包围盒质量至少为 $\theta$ 的概率至少为 $(1-\theta)^4$。[任意投影个数的版本](../EpsNetsAnalysis/Transversals/Trimming.lean#L87) 对投影极大点的权重求导，按投影数和支撑集大小归纳。
2. [三符号解码](../EpsNetsAnalysis/Transversals/QuadScan.lean#L121) 使用不交闭矩形的几何约束。在 [scan_count](../EpsNetsAnalysis/Transversals/QuadPerm.lean#L152) 中，对无序盒族固定一个编号，每个长度 $4s$ 的点列最多对应 $3^{4s}24^s$ 个许可排列。内部四元排列的 $24^s$ 因子被保留。点值可重复，横坐标相同按下标排序。
3. [加权计数和抽样](../EpsNetsAnalysis/Transversals/QuadWeights.lean#L146) 给出无条件的 [SampleBound](../EpsNetsAnalysis/Transversals/Rounding.lean#L57)。对总稿真正使用的 $\theta=15/16$，任意整数 $m\ge0$ 可选至多 $m$ 个点，剩余打包数满足

   $$\nu_{\rm rem}^{4}\le24(12r)^4\exp\left(4-\frac{15m}{16r}\right).$$

   这里 $r\ge1$，每个输入矩形质量至少为 $1/r$。[逐次取平均](../EpsNetsAnalysis/Transversals/Sampling.lean#L85) 对固定打包大小给出所需的删减率。[W7_tail 和 W7](../EpsNetsAnalysis/Transversals/W7Rate.lean) 还覆盖每个 $0<\theta<1$ 和每个正整数 $s$。有放回抽样剩余打包数不小于 $s$ 的概率至多为 $(A/s)^{4s}$。取第一个大于 $A$ 的整数，即得一个长度为 $m$ 的正权有序样本。这里 $A$ 与正文 W7 相同，四次根写成两次平方根。
4. [取整](../EpsNetsAnalysis/Transversals/Rounding.lean#L108) 对任一可行分数解按剩余成本递归，证明了常数 74 所需的数值余量。输入为分数刺穿界和上一步已证明的 SampleBound。[弱网下界](../EpsNetsAnalysis/Transversals/Rectangles.lean#L132) 无条件成立。
5. [坐标排序](../EpsNetsAnalysis/Transversals/GeneralPosition.lean#L90) 在端点相同时先排左端点，再排右端点，同类端点按副本编号排序。[压缩和复制](../EpsNetsAnalysis/Transversals/Compression.lean#L53) 处理一般矩形、重复原件和四重复制。每对相交矩形留一个标记，用标记上的极小迹保留非包含性。大团借公共点传回原件，不交族传回对应的极小成员。
6. [整数深度推出分数刺穿](../EpsNetsAnalysis/Transversals/Depth.lean#L85) 逐步按尚欠的整数覆盖量选深点，用缺额平方和控制误差，直接证明关于可行成本下确界的结论。无需假定 LP 已有有理最优解。

### W1 的有限分布

对两个坐标的闭区间族分别要求端点互异，矩形之间没有包含，某个共同点的深度至少为 4。目标是找到共点族 $C$ 和不交族 $D$ 使 $n\le8965\,\#C\,\#D$。这正是最大深度和最大打包数所需的不等式，两个极值在有限集上取得。

证明经过 [Thinning](../EpsNetsAnalysis/Transversals/Thinning.lean#L78)。它要求一个共点族和一个选中下标集的有限分布。若 $Z$ 为选中个数、$J$ 为选中的相交无序对数，则需

$$5\,\#C\,\mathbb E Z\ge n,\qquad \mathbb E(Z+2J)\le1793\,\mathbb E Z.$$

[最小闭度贪心](../EpsNetsAnalysis/Transversals/Thinning.lean#L27) 和 [W1_of_thinning](../EpsNetsAnalysis/Transversals/Thinning.lean#L109) 已证明这些条件足够。

- [二进标签](../EpsNetsAnalysis/Transversals/W/Labels.lean)按一列计数检验构造，证明交叉次序。为避免移除次序的额外假设，[移除证据](../EpsNetsAnalysis/Transversals/W/Removal.lean)允许使用原族中的接触者，直接验证单格 $16w$、邻格 $32w$ 及[基底交叉](../EpsNetsAnalysis/Transversals/W/Base.lean)的 $64w$。
- [负载归纳](../EpsNetsAnalysis/Transversals/W/Transfer.lean)给出 $192w$ 与 $128w$ 两界。[分配](../EpsNetsAnalysis/Transversals/W/Allocation.lean)对所有尺度同时构造非负份额，证明总和一和相隔三层的转移恒等式，包含末端零份额的情形。
- [有限参数格](../EpsNetsAnalysis/Transversals/W/Slots.lean)用 $5D$ 个等权位置，正份额区间恰占 $w$ 格。[相交对的方向](../EpsNetsAnalysis/Transversals/W/Fees.lean)覆盖角、标记、同尺度、相邻及远尺度。[求和](../EpsNetsAnalysis/Transversals/W/Collect.lean)得到 $192+128+384+192=896$。[选集分布](../EpsNetsAnalysis/Transversals/W/Independent.lean)条件于格子作独立抽样，[期望](../EpsNetsAnalysis/Transversals/W/Expect.lean)包括对角项和相交对的两种次序。

## 第 9 章的证明边界

- [truncated_tail](../EpsNetsAnalysis/Transversals/SecondMoment.lean#L48) 从每一前驱成功概率下界和两两交概率上界推出截断尾部估计，适用于有限分布。具体开关表需另证这些输入不等式。
- [Refines](../EpsNetsAnalysis/Transversals/Alteration.lean#L91) 要求每个重迹都包含所列的某个 $r$ 元子集。若共列出 $J$ 个这样的子集，[alteration](../EpsNetsAnalysis/Transversals/Alteration.lean#L95) 对每个 $0\le q\le1$ 都给出大小至多 $N(1-q)+Jq^r$ 的强网。
- 采用既有的非严格阈值 [smallestStrongNet](../EpsNetsAnalysis/TightBounds.lean#L23) 定义 [H](../EpsNetsAnalysis/Transversals/Alteration.lean#L167)。若对每个 $N$ 点输入都能取 $J\le N\exp(L+t)$ 且 $L,t\ge0$，[critical_upper](../EpsNetsAnalysis/Transversals/Alteration.lean#L169) 给出

$$H(N,r)\le N\left(1-\exp(-(L+2t)/r)+\exp(-t)\right).$$

当 $t\to\infty$、$t/r\to0$ 且 $L/r\to x$ 时，[critical_asymptotic](../EpsNetsAnalysis/Transversals/Alteration.lean#L197) 给出上极限 $\limsup H/N\le1-\exp(-x)$，采用逐序列和任意正误差的陈述。

真实范围族的浅迹估计及一致相对误差上界已接入，见下文第 9 章的一致上界。开关表与几何实现的量词如下。

- [稠密版](../EpsNetsAnalysis/Transversals/Mix/Dense.lean)对任意正误差，先取充分大的 $K$，再取充分大的深度。基数为 $K\lceil(\ln K)^2\rceil$。同一张合法表同时对所有遗漏集成立，左侧只对绿色起点求和。
- [稀疏版](../EpsNetsAnalysis/Transversals/Mix/Sparse.lean)允许任意非空有限切线族，先固定表和保留集 $P$ 再量化切线与遗漏集。若 $\rho=(\ln m)^3/m$、$n=m^\ell$，则 $(|P|-\rho n)^2\le 2n$。固定 $m$ 后这比单纯的相对误差收敛更具体。
- [窗口与速率](../EpsNetsAnalysis/Transversals/SwitchLine/Scales.lean)由倾斜分布的二阶矩得到。[非均匀颜色的比较](../EpsNetsAnalysis/Transversals/Mix/Near.lean)保留一个公共子分布，允许起始分数与颜色相关。[平方和损失](../EpsNetsAnalysis/Transversals/Mix/Telescope.lean)跨块相消，[指数矩](../EpsNetsAnalysis/Transversals/Mix/Moments.lean)与[同时选择](../EpsNetsAnalysis/Transversals/Mix/AllInputs.lean)不要求同一子表的不同输出独立。
- [合法表编码](../EpsNetsAnalysis/Transversals/Wire/Chain.lean)把每次命中和排除变成严格的整数指数比较。[几何实现](../EpsNetsAnalysis/Transversals/Wire/Realize.lean)先固定互异样本，再量化任意 $b$ 个组、一个公共起点和 $b$ 个独立终点。它允许多次复制同一标签并在额外的组补点。[第一象限双轴相切椭圆](../EpsNetsAnalysis/Transversals/Wire/Oval.lean)取 $b=1$。
- [高维单位球](../EpsNetsAnalysis/Transversals/Sphere/Tables.lean)用二项式基和[正交反射](../EpsNetsAnalysis/Transversals/Sphere/Rotate.lean)代替正文的傅里叶展开。[选择函数恒等式](../EpsNetsAnalysis/Transversals/Sphere/Curve.lean)给出选定根的平方差乘积与正归一化因子。对每个 $b\ge1$，含原点的开单位球在 $2b+1$ 维可实现整张表。补零和抛物面提升给出更高维球及 $2b+2$ 维起的半空间。
- [真实样本的计数](../EpsNetsAnalysis/Transversals/Sample/Charge.lean)把任意候选网还原为各组遗漏集，总费用不超过网大小。稀疏版固定起点后，[超出均摊门槛的组少于 $b$ 个](../EpsNetsAnalysis/Transversals/Sample/SparseSum.lean)，可直接对切线求和。[稠密首项与复制](../EpsNetsAnalysis/Transversals/Sample/Max.lean)保留复制份数的取整误差。[稀疏尺度](../EpsNetsAnalysis/Transversals/Sample/Scales.lean)使用 $N/b$ 和预先指定的误差选深度，[有限开覆盖](../EpsNetsAnalysis/Transversals/Sample/Mesh.lean)在遗漏比例坐标上取切线。[孤立任意小子集](../EpsNetsAnalysis/Transversals/Sample/Tiny.lean)处理 $r\le b$，包括 $b>N$。
- [适用范围](../EpsNetsAnalysis/Transversals/Profile/Family.lean)给出每一族所需的上、下界前提。[threshold_profile 和 common_sample](../EpsNetsAnalysis/Transversals/Profile/Threshold.lean)将两侧统一到相同的非严格重迹门槛。对每个 $\delta>0$ 先选同一 $T$，再量化维数与范围族。写 $b=\lfloor D/2\rfloor-1$，当 $t\ge T$ 时，$F(1/t)$ 在 $tb\ln t$ 的 $1\pm\delta$ 倍之间。当 $N/r\ge T$ 时，$H(N,r)$ 在 $N(1-\exp(-b\ln(N/r)/r))$ 的 $1\pm\delta$ 倍之间。预先给定 $0<c\le C$ 时，可用同一份恰有 $N$ 个点的样本同时达到区间 $c\le r/(b\ln(N/r))\le C$ 内的下界。

## 第 10 章的四维固定序列和固定概率律

1. [有限直线族](../EpsNetsAnalysis/Transversals/Lines/Forcing.lean)先在一般线性超图上用一阶矩、二阶矩和加权并集界证明避开小集合的性质，再[落实到整格](../EpsNetsAnalysis/Transversals/Lines/Labels.lean)。此处保留全部地址，将未抽中的位置上移到指定直线之外，免去固定半数抽样。正文只要求绝对常数，形式化不主张同一数值常数。
2. [整数条带](../EpsNetsAnalysis/Transversals/Lines/Strip.lean)同时实现前缀与单点。[四维距离展开](../EpsNetsAnalysis/Transversals/LocalBall/Geometry.lean)给出每个测试的严格裕量 t⁵⁰。[网格舍入与分隔方向](../EpsNetsAnalysis/Transversals/LocalBall/Branch.lean)使零孩子不移动，并保留其他孩子的位数和分隔估计。
3. [地址刻度](../EpsNetsAnalysis/Transversals/Addresses/Schedule.lean)采用 16 棵树，覆盖每个 z ≥ 512。[极限](../EpsNetsAnalysis/Transversals/Addresses/Limit.lean)和[坐标](../EpsNetsAnalysis/Transversals/Addresses/Precision.lean)分别处理无限地址和有限整数地址。[球的命中关系](../EpsNetsAnalysis/Transversals/Addresses/Signs.lean)在极限中保持严格符号。所有球包含同一严格内点。
4. [奇步长](../EpsNetsAnalysis/Transversals/Addresses/Progressions.lean)的任意起点均有余数计数下界。[fixed_sequence](../EpsNetsAnalysis/Transversals/Addresses/Fixed.lean)取绝对常数 2⁻⁶⁰⁰。AllThresholds.strong 将实数计重条件接到 ⌈N/R⌉ 和开闭球的强网定义。
5. [无原子性](../EpsNetsAnalysis/Transversals/DigitalLaw/Fair.lean)由有限前缀的均匀测度给出。[概率求和](../EpsNetsAnalysis/Transversals/DigitalLaw/Series.lean)和[几乎必然的全门槛结论](../EpsNetsAnalysis/Transversals/DigitalLaw/Eventual.lean)使用所有整数样本长度与尺度的可和上界。[fixed_law](../EpsNetsAnalysis/Transversals/DigitalLaw/Sampling.lean)指定了独立乘积测度，几乎处处样本互异，且在某个依样本而定的长度以后对每个前缀成立。

## 第 10 章的三维多对数门槛

[polylog_balls_ellipses](../EpsNetsAnalysis/Transversals/Exchange/Polylog.lean)适用于含原点的三维开单位球和两轴相切的第一象限开椭圆。对每个实数 $A\ge2$ 给出一个正常数。充分大的每个 $N$ 均能在对应空间选定恰有 $N$ 个点的样本，对每个 $0<r\le(\ln N)^A$，相对门槛为 $r/N$ 的最小强网至少有 $c_A N\min(1,\ln(N)/r)$ 个点。样本允许随 $A,N$ 改变，位数未加限制。

- [成对切片](../EpsNetsAnalysis/Transversals/Exchange/Connect.lean)用两条相反方向的路径控制得分。形式化对整箱可用列直接计费，省去了匹配步骤。
- [轻箱估计](../EpsNetsAnalysis/Transversals/Exchange/Light.lean)使用支撑互不相交的事件。[置换比较](../EpsNetsAnalysis/Transversals/Exchange/Transfer.lean)以单调函数在置换轨道上的平均，把逐行固定个数的红点与独立抽样比较。
- [层间拼接](../EpsNetsAnalysis/Transversals/Exchange/Joined.lean)保留所有门槛。[指数加权](../EpsNetsAnalysis/Transversals/Exchange/Tilt.lean)控制所有可能的红点集合，先[选定布线](../EpsNetsAnalysis/Transversals/Exchange/Limit.lean)，再[选保留集](../EpsNetsAnalysis/Transversals/Exchange/Retain.lean)。最后[复制并补足样本](../EpsNetsAnalysis/Transversals/Exchange/Sample.lean)，用[参数估计](../EpsNetsAnalysis/Transversals/Exchange/Parameters.lean)覆盖全部门槛。

## 第 11 章的单门槛位数

[数据与查询格式](../EpsNetsAnalysis/Transversals/Precision/Model.lean)对分子绝对值与正分母分别要求严格小于 $2^B$。平面椭圆的两个半轴直接计费，三维球按球心及平方半径计费，数据满足 $2z=y^2$。

[椭圆](../EpsNetsAnalysis/Transversals/Precision/Oval.lean)和[球](../EpsNetsAnalysis/Transversals/Precision/Ball.lean)共用[平移与扰动](../EpsNetsAnalysis/Transversals/Precision/Copies.lean)。[分组计数](../EpsNetsAnalysis/Transversals/Precision/CloneCost.lean)允许只用部分标号，且每个标号有重数上限。[lower_both](../EpsNetsAnalysis/Transversals/Precision/Lower.lean)对所有正整数 $N$、实数 $R\ge1$ 和 $B\ge2^{24}(1+\lfloor\log_2 N\rfloor)$，在两个模型中分别给出恰有 $N$ 个不同点的样本。相对门槛 $1/R$ 下，每个强网的大小至少为 $\min(N,R(1+\ln\min(R,B)))/1024$。这里同时限制了数据和查询，常数取保守值。

[upper_either](../EpsNetsAnalysis/Transversals/Precision/Bits.lean)只要求 $B\ge1$。它分别限制输入坐标或查询参数，另一侧保留实数。对任意非空样本，网的大小至多为绝对常数乘 $\min(N,R(1+\ln\min(R,B)))$。[bits](../EpsNetsAnalysis/Transversals/Precision/Bits.lean)将上界和联合下界应用到同一样本。三维球的两项上界都要求站点满足 $2z=y^2$。

Lean 的证明保留实际站点。[截面比较](../EpsNetsAnalysis/Transversals/Slice/Compare.lean)逐个计入零点和零点之间的区间。[分组](../EpsNetsAnalysis/Transversals/Slice/Assemble.lean)保证每条迹保留至少 $1/1806$，同组禁长 32 的独占交替，每点至多参与 $1442B$ 组。[代表选取](../EpsNetsAnalysis/Transversals/Ordered/Cover.lean)对每条迹裁出等长前缀，使用样本数或查询数中的任意一个上界。[局部抽样](../EpsNetsAnalysis/Transversals/LocalSample/Tail.lean)和[修补](../EpsNetsAnalysis/Transversals/Ordered/Complete.lean)合并处理所有代表。这里的常数与正文分带证明不同。熵和分离见第 11 章补充，单门槛位数定理不包含这些结论。

## 第 12 章的多样本比较和矩形对偶

[有限比较](../EpsNetsAnalysis/Transversals/Multi/Compare.lean)中的 $K_\eta$ 是允许类中满足所有指定门槛的样本集合的最小基数。每个门槛可换所选样本和网。样本类可为无限集，最大值由整数有界性保证取得。[调和权重](../EpsNetsAnalysis/Transversals/Multi/Separation.lean)给出成功子集的质量占比。

[矩形对偶](../EpsNetsAnalysis/Transversals/RectDual/Rectangle.lean)给出较粗的套数界及[对数比值趋于一](../EpsNetsAnalysis/Transversals/RectDual/Growth.lean)。样本是 $N$ 个不同矩形，覆盖全部深度至少 $r$ 的实平面位置。上界将有限个迹压入至多 $2N+1$ 个纵序位置。[加权递归](../EpsNetsAnalysis/Transversals/Rows/Integral.lean)同时控制所有门槛，随后[恢复全部位置](../EpsNetsAnalysis/Transversals/Rows/Actual.lean)。下界用[不同的微移矩形](../EpsNetsAnalysis/Transversals/RectDual/Replica.lean)保留网格关联，再用[奇偶路径](../EpsNetsAnalysis/Transversals/RectDual/Route.lean)计数。

更强的 [Menu.sharp_menu](../EpsNetsAnalysis/Transversals/Menu/Sharp.lean) 直接给出 $1\le u\le v\le N$ 时 $K_\eta([u,v])\asymp_\eta 1+\ln_+(v/\max\{u,\lceil\log_2(2N)\rceil\})$。先固定 $0<\eta<1$，两侧常数对 $N,u,v$ 一致。[长度与预算](../EpsNetsAnalysis/Transversals/Menu/Levels.lean)使用真实矩形族的最优值。[局部门槛积分](../EpsNetsAnalysis/Transversals/Menu/Rectangles.lean)把每个样本成功的门槛合并收费，配合[半区间](../EpsNetsAnalysis/Transversals/Menu/Half.lean)给出紧阶。

[多项式位数](../EpsNetsAnalysis/Transversals/Multi/Corollary.lean)中，polynomial 已对两种真实几何样本无条件证明整个窗口的逐门槛下界。[precision](../EpsNetsAnalysis/Transversals/Multi/Precision.lean) 已接入单样本总成本估计，得到套数及调和质量结论。先前的 [missing_scale](../EpsNetsAnalysis/MissingScale.lean) 只处理满足 Internal 的递归系统。

### 第 12 章的分组估计

[树路径计数](../EpsNetsAnalysis/Transversals/TreePack/Packing.lean)只在公共前段要求独占交替有界。按后代位置数量二分，一条主链上的交替最多多出末项。[混合抽样](../EpsNetsAnalysis/Transversals/Raffle/Mixed.lean)允许同一次抽样中每个代表有自己的整数门槛，失败的代表按指数权重记账。[分组定理](../EpsNetsAnalysis/Transversals/Raffle/Groups.lean)将这两个结论合并，保留原始迹与组内标记的区别。

[三维单向门槛](../EpsNetsAnalysis/Transversals/Octant/Core.lean)采用直接计数。若每个盒子至少有 $4l$ 个标号且两两交少于 $l$ 个，则盒子数乘 $l$ 至多为总标号数。每轴删去前面严格不足 $l$ 个同向标号的位置，保留并列名次。若两盒核心相交，总有两轴的门槛同向包含，第三轴的前缀便给出至少 $l$ 个公共标号。再用[区间递归](../EpsNetsAnalysis/Transversals/Octant/Interval.lean)和[多组抽样](../EpsNetsAnalysis/Transversals/Octant/Cost.lean)处理一条区间和另两维的单向门槛。

### 第 12 章的时间窗估计

[共同尺度的选择](../EpsNetsAnalysis/Transversals/TimeGrid/Choose.lean)对超可加增量使用平方势能，一次比较父区间及其全部子区间。[限速](../EpsNetsAnalysis/Transversals/TimeGrid/Damped.lean)保留四角不等式和公共前段。[三点比较](../EpsNetsAnalysis/Transversals/TimeGrid/Cluster.lean)说明每个良好区间上的陡峭命中能用首尾两个短窗覆盖，不必再对斜率分组。

[时间分解](../EpsNetsAnalysis/Transversals/TimeGrid/Time.lean)先选出各频带的例外集 $E_i$，再量化查询和时刻。它给出 $M\sum_i |E_i|\le266|X|D$。若每个时间窗内的标记数不超过 $w$ 乘以窗宽加固定开销，则余下标记至多 $261wD/M$。[合并估计](../EpsNetsAnalysis/Transversals/TimeGrid/Integral.lean)在明确的 Schedule、Surface、Batch 和线性提升前提下给出 $\sum_i 2^i T_i \le q(522C+212800d)|X|D^2/M$。此处的 integral 是时间分解引理，真实查询仍须满足这些前提。

### 第 12 章的横纵分区

[交叉计数](../EpsNetsAnalysis/Transversals/Cross/Double.lean)在每个父块内按行列重排求和，允许空交块、关联坐标和重复标号。[同时估计](../EpsNetsAnalysis/Transversals/Cross/Steady.lean)给出所有时刻对和四元组所需的变化界与四角不等式，计入的例外数至多为 $(D^3+D^4)e^{-K}|X|$。加入[细块大小和两个方向的排名](../EpsNetsAnalysis/Transversals/Cross/Typical.lean)后，例外数至多为 $261D^4 e^{-K}|X|$。

[分组积分](../EpsNetsAnalysis/Transversals/Cross/Integrated.lean)将这些例外一次处理并构造时间分解的输入。它要求具有给定细化关系的两列分区、共享格子的命中链、短窗网，以及命中点在细块内沿至少一个指定方向的前缀都是真命中。仍需验证几何分组和这些条件，并计入大幅下降及边界情形。

### 第 12 章的代数交替、短窗和整数门槛

[代数交替](../EpsNetsAnalysis/Transversals/CurveOrder/Short.lean)允许两个单调分支共用整段曲线。按有限标号上的严格命中裕量，分别微增两个测试的常数项。两个次数至多为 $b$ 的一元多项式代入双次数至多为 $2b$ 的单项式，所得 $(2b+1)^2$ 个多项式在线性空间中有[非平凡关系](../EpsNetsAnalysis/Transversals/CurveOrder/Relation.lean)。[微扰](../EpsNetsAnalysis/Transversals/CurveOrder/Perturb.lean)保证将另两个多项式代入后结果非零。[相邻反向命中之间的交点](../EpsNetsAnalysis/Transversals/CurveOrder/Meet.lean)给出消元多项式的根，由此排除长度 $16b^2+5$ 的交替。适用条件见 Branch.shows，包含区间端点及纵向下端的限制。

[统一短窗网](../EpsNetsAnalysis/Transversals/ShortWindows/Net.lean)用每条查询自身的平移原点编码所有坏窗。固定起止时刻 $a,b$ 后，每个标号至多出现在 $2^{b-a+1}$ 个组，折扣总和按标号控制。它与横纵分区的接口是 [late](../EpsNetsAnalysis/Transversals/ShortWindows/Late.lean)。[整数门槛换算](../EpsNetsAnalysis/Transversals/BandCover/Transfer.lean)证明强网最小值与标号版本相等，并从全部频带的联合费用推出对整数门槛求和的界，因子为 2。

### 第 12 章的两套网格与固定起始层的迟段

[Ladder/Cover.lean](../EpsNetsAnalysis/Transversals/Ladder/Cover.lean) 和 [Ladder/Mesh.lean](../EpsNetsAnalysis/Transversals/Ladder/Mesh.lean) 在实直线上构造两套带符号整数层的嵌套网格，证明区间可放进其中一格、横向每个粗格最多分出 256 个细格。[Shell/Late.lean](../EpsNetsAnalysis/Transversals/Shell/Late.lean) 的 `Shell.late` 对共享起始层的一组查询合并三项开销。查询路径的大损失由望远镜求和控制。点路径的大损失比较同一细格共用的最优代表和有序网两种代价。其余点用四角积分估计。每一项都返回对原查询真迹的网。这里的前提包括给定单调分支、时间坐标、内侧余量和共同起始层。

### 第 12 章的纵向分档与内侧命中

[Pockets/Selection.lean](../EpsNetsAnalysis/Transversals/Pockets/Selection.lean) 的 `Pockets.net` 对两族层状点集挑选同档最小备用格，按穿过每个标号的备用格数求和。[Shell/Early.lean](../EpsNetsAnalysis/Transversals/Shell/Early.lean) 用它证明早段可以共用格内的一个纵坐标，三坐标包络中的每一点仍是真命中。`Shell.transition` 将中段限制在至多九个时间层。`Shell.restart` 证明纵向点数首次低于门限的格子由当前标号与点数档唯一确定。由此 [Shell/InteriorCost.lean](../EpsNetsAnalysis/Transversals/Shell/InteriorCost.lean) 的 `Shell.inside_cost` 在同一横坐标组内汇总三个阶段。仍需成立的条件含单调分支、内侧余量、横向区间内的充分判据和时间参数。

### 第 12 章的边界命中

[Rim/Offset.lean](../EpsNetsAnalysis/Transversals/Rim/Offset.lean) 按粗格内相对位置分类，深度差为 \(2b+7\)。[Rim/Query.lean](../EpsNetsAnalysis/Transversals/Rim/Query.lean) 与 [Rim/Neighbors.lean](../EpsNetsAnalysis/Transversals/Rim/Neighbors.lean) 分别估计查询路径的点数损失和标号参与的组数。[Rim/Paths.lean](../EpsNetsAnalysis/Transversals/Rim/Paths.lean) 保证不同查询共用同一格时更粗的格也相同。[Rim/Total.lean](../EpsNetsAnalysis/Transversals/Rim/Total.lean) 将边界网和内侧网合并，处理给定横坐标组中具有足够横向余量的标记。它仍以两个方向的单调分支和尺度夹逼作为前提。

### 第 12 章的端点与近端区间

[PowerSlice/Trim.lean](../EpsNetsAnalysis/Transversals/PowerSlice/Trim.lean) 证明每段只须另行处理至多四个时间层，其余标记的放大窗在两侧标记之间。[PowerSlice/Near.lean](../EpsNetsAnalysis/Transversals/PowerSlice/Near.lean) 处理紧贴横向端点和整组均满足横向限制的情形。[PowerSlice/Collate.lean](../EpsNetsAnalysis/Transversals/PowerSlice/Collate.lean) 的 `PowerSlice.collate` 对有限查询集同时选取两方向分支与刻度后汇总整个横向组。其前提 `Charted` 指明每个查询必须提供的几何性质，`Fit` 指明整个样本的参数要求。

### 第 12 章的多项式增量

[Vander/Growth.lean](../EpsNetsAnalysis/Transversals/Vander/Growth.lean) 用有限范德蒙德逆矩阵给出每项系数的尺度控制。对原点左右的增量多项式，先选横向最大项，再在纵向各非零项给出的允许尺度中取最小值。[Vander/Line.lean](../EpsNetsAnalysis/Transversals/Vander/Line.lean) 证明两标记之间保留线性不等式。[Vander/Sandwich.lean](../EpsNetsAnalysis/Transversals/Vander/Sandwich.lean) 把连续对数尺度转成网格整数层并吸收取整误差。由此 [Vander/Budget.lean](../EpsNetsAnalysis/Transversals/Vander/Budget.lean) 的 `Vander.budget` 从严格单调多项式和已选样本原点推出整组剩余命中的总成本。其 `Region` 条件包含原点位于区间内、纵向零点存在、远离横向端点，以及超过纵向上端的整列已另行处理。

### 第 12 章的秩分组与单调乘积区域

[Fan/Cut.lean](../EpsNetsAnalysis/Transversals/Fan/Cut.lean) 使用严格大于当前值的标号数作为降序秩。首个分裂把标记放入前缀和末尾子组，同坐标标号永不分离。每个标号在每层至多进入一个末尾子组和分支数个前缀。[Fan/Parts.lean](../EpsNetsAnalysis/Transversals/Fan/Parts.lean) 从子组最右端样本取得原点，分离端点、已接受部分和整列，再由介值定理为其余标记找纵向零点。[Fan/Panel.lean](../EpsNetsAnalysis/Transversals/Fan/Panel.lean) 用实际命中的极值缩小区间并分离角矩形。[Fan/Budget.lean](../EpsNetsAnalysis/Transversals/Fan/Budget.lean) 的 `Fan.piece` 汇总两方向的费用，适用条件包括单调多项式分支和给定计费参数。

### 第 12 章的多项式查询与整段求和

`Turns.integral` 对任意固定次数的两个单变量实多项式之和的严格负集，给出从 1 到样本数的最小强网总和上界。`Turns.labelled` 保留重复坐标的各个标号。证明先按差分符号及根分割，每个方向上提取单调片段，用 `Turns.strict` 接入有限维严格测试。成本显式写成 `2 * bill * N / M`，参数条件集中在 `Turns.Controls`。这一步与参数选择分别核验。

### 第 12 章的渐近参数、真实查询与发散推论

[Saving/Block.lean](../EpsNetsAnalysis/Transversals/Saving/Block.lean) 取 $z=\lfloor(\ln\ln N)^{1/64}\rfloor$，把网格高度向上取整到完整时间树叶块的倍数。[Saving/Controls.lean](../EpsNetsAnalysis/Transversals/Saving/Controls.lean) 证明所有分层、裕量及放大条件最终同时满足。[Saving/Bill.lean](../EpsNetsAnalysis/Transversals/Saving/Bill.lean) 对固定次数给出 $O(L^2z^3)$ 的费用，除以 $M=z^4$ 后得到 $O(N(\ln N)^2/(\ln\ln N)^{1/64})$ 的整数门槛总和。所有对数取自然底，常数只依赖固定次数和对数跨度中的幂次。每轴对任意两对正差比较对数，允许一整轴为常数。

[Saving/Projection.lean](../EpsNetsAnalysis/Transversals/Saving/Projection.lean) 证明任意固定次数多项式柱面上原三维球与投影测试逐迹相同。对 $B=\lfloor N^C\rfloor$ 位有理坐标，清分母给出跨度假设，无需限制查询参数。由 [Multi/Precision.lean](../EpsNetsAnalysis/Transversals/Multi/Precision.lean) 的 `precision`、`logarithmic_count` 和 `divergence` 得到正文推论的两侧套数、成功门槛的调和质量及两种模型的共同发散。

## 第 4 章的全实轴三次包络

[FullCubic/Changes](../EpsNetsAnalysis/Transversals/FullCubic/Changes.lean) 的 `envelope` 对至多 n 条次数恰为三的实多项式，给出下包络严格换名数的最大值存在及双侧界。对充分大的 n，最大值介于 nα(n)/512 和 728nα(n) 之间。换名用内部互不重叠且两端严格最低者不同的区间计数。下界接入 `TwoB.cubic_switches`，上界使用三阶差商与三阶 Davenport–Schinzel 序列界。[FullCubic/Ties](../EpsNetsAnalysis/Transversals/FullCubic/Ties.lean) 的 `finite_ties` 对至多三次的不同多项式还控制整条实轴上的全部最高并列横标，包括相切点。

## 第 7 章的两组有限尺度实例

[五十一点与一百一十五点的联合定理](../EpsNetsAnalysis/Transversals/FiniteScale/Exact.lean)分别固定样本、网和门槛。门槛为七和八时，两个整数最优值为 18、36，相应的分数最优值为 51/7、115/8。这里的 42/17 与 288/115 同时是这两个样本的归一化值和整数与分数最优值之比。未对同规模样本的最坏值断言等号。

- [五点检验](../EpsNetsAnalysis/Transversals/FiniteScale/Circuit.lean)用带符号体积消去球心和半径，对所有实开球有效。正幂差严格要求落在球内，零幂差仍可作为未命中的网点。
- [局部表](../EpsNetsAnalysis/Transversals/FiniteScale/Numbers.lean)与[跨组表](../EpsNetsAnalysis/Transversals/FiniteScale/Across.lean)用内核计算核对。避开网时，一个块同时有另一块命中便只剩四个可能的编号。对 115 点样本，若三个块同时被命中，取每块一个命中点和中间块编号 11、15 的两个网点即与判据矛盾。额外单点单独计数。[求和证明](../EpsNetsAnalysis/Transversals/FiniteScale/Totals.lean)给出整数上界。
- [整数下界](../EpsNetsAnalysis/Transversals/FiniteScale/Integral.lean)在第一例核对局部位表及平移后的完整交集，在第二例复用 [fixed_eight](../EpsNetsAnalysis/BridgeWitness.lean)。[分数最优值](../EpsNetsAnalysis/Transversals/FiniteScale/Fraction.lean)由统一赋权和对偶整数重数表两端夹住。

## 第 7 章的十九点样本

[同一坐标表的两种最优值](../EpsNetsAnalysis/Transversals/FiniteScale/Nineteen.lean)证明删除顺序给出的十九点与原始坐标表代表同一有限集。门槛为三时，该样本的整数刺穿数为 14，分数刺穿数为 19/3，二者之比为 42/19。这给出 H(19,3) ≥ 14，不决定所有十九点样本上的最坏值。

## 第 14 章的密度输入

[DHJ/Lines.lean](../EpsNetsAnalysis/Transversals/DHJ/Lines.lean) 对任意非空有限字母表和任意正密度给出有限维数，使每个达到该密度的词集都含完整组合直线。所用普通多维着色定理来自 Mathlib。密度步骤参考 [Dodos、Kanellopoulos 与 Tyros](https://arxiv.org/abs/1209.4986) 的组合方法，采用有限平均与上界下确界的论证。

[Ramsey.lean](../EpsNetsAnalysis/Transversals/DHJ/Ramsey.lean) 先稳定已有通配符的前段，再统一后段着色。[Cut.lean](../EpsNetsAnalysis/Transversals/DHJ/Cut.lean) 经由可删去的公共子空间控制合并字母后不变的集合。[Step.lean](../EpsNetsAnalysis/Transversals/DHJ/Step.lean) 排除无直线词集的正极限密度。以上结论提供组合点集，几何实现和全部刻面的核对另计。

## 第 14 章的平面投影

[WordPlane/Existence](../EpsNetsAnalysis/Transversals/WordPlane/Existence.lean) 的 `plane` 把密度定理接到实平面。给定字母数和正密度阈值，构造横坐标互异的有限点集，所有三点以上的共线集所在直线都恰有指定点数，每个点和每个达到阈值的子集分别得到整条线的覆盖和包含保证。`letters` 用有限多项式避零排除异序差比相等，再以二阶子式排除投影产生的新共线。这里还没有作平方根扰动或证明多胞体的面结构。

## 第 14 章的根式扰动和六行判据

[Radicals/Roots](../EpsNetsAnalysis/Transversals/Radicals/Roots.lean) 的 `translate` 取一个超越平移量使横坐标全正。不同一次因子的重数奇偶性排除有理函数平方，再由逐层二次扩张的 `Free.exclusion` 分离出每个根。[Radicals/Determinant](../EpsNetsAnalysis/Transversals/Radicals/Determinant.lean) 的 `nonsingular` 允许对每一行分别取常数项或根式系数。[LiftFive/Six](../EpsNetsAnalysis/Transversals/LiftFive/Six.lean) 的 `six` 使用前三行系数和后三行常数的三角结构，证明任意给定六个不同标号，只要前三个在原平面不共线，提升的六点就仿射无关。扰动量可取基域内任意非零数，最后一列已作线性坐标变换。

## 第 13 章的定量取整

[次数控制](../EpsNetsAnalysis/Transversals/Mesh/Degree.lean)给出穿过一个一般位置配置的任意仿射直线上，单个四点共面或五点共球测试至多排除十个参数。[逐坐标选择](../EpsNetsAnalysis/Transversals/Mesh/Fill.lean)每次改动一个坐标，在目标坐标的取整值起连续尝试 $10(n^4+n^5)+1$ 个整数。[取整结论](../EpsNetsAnalysis/Transversals/Mesh/Round.lean)对 $n\ge4$ 和任意实坐标输入，给出一般位置的互异整数点，每一坐标误差不超过 $n^{10}$。保留指定空球还需要构造中的单独裕量估计。

## 第 13 章的切线条件与空球

[误差估计](../EpsNetsAnalysis/Transversals/Treetop/Error.lean)用同一基数 $R\ge4$ 的幂记录参考量、实际量、差值和除法所需的下界。[四点的局部展开](../EpsNetsAnalysis/Transversals/Treetop/Jet.lean)分别保留零阶项、切向一阶项和同一片叶子内的二阶余项。三条割线用[有向余子式](../EpsNetsAnalysis/Transversals/Treetop/Minor.lean)构成线性泛函，再乘行列式统一符号。[接触与严格排除](../EpsNetsAnalysis/Transversals/Treetop/Plane.lean)分别检查其他叶子和同叶未选字母。

[统一取整](../EpsNetsAnalysis/Transversals/Treetop/Build.lean)在上述切向条件、同叶插值裕量和异叶严格间隔成立时，同时保留指定的全部严格空球。深度参数取 $1000$ 时，整数坐标绝对值不超过 $R^{8006}$。[网格](../EpsNetsAnalysis/Transversals/Treetop/Mesh.lean)及[读回误差](../EpsNetsAnalysis/Transversals/Treetop/Read.lean)包括整数化后球面提升的真实平方范数。这里的 $R$ 需要覆盖输入规模、内部参数和倒数裕量。

## 第 13 章的分支与标号

[切向递推](../EpsNetsAnalysis/Transversals/Treetop/Child.lean)把共用前缀剥离。归一化后，两条曲率余项在[相同子分支](../EpsNetsAnalysis/Transversals/Treetop/Prefix.lean)内精确不变，在[首个不同分支](../EpsNetsAnalysis/Transversals/Treetop/Leading.lean)处接近显式三次和四次模型。[同层第三个数字](../EpsNetsAnalysis/Transversals/Treetop/Trace.lean)的理想损失为 $(w-v)^2/(u^2+4uv+v^2)$。另一层的损失由两层参数之比与 $1$ 的距离控制。

[多层结论](../EpsNetsAnalysis/Transversals/Treetop/Forest.lean)对只相差一个数字的两个地址证明严格支撑，第三个地址可以任意。[同叶条件](../EpsNetsAnalysis/Transversals/Treetop/Inner.lean)使用 $U_b=B^{8(k-b)}$，标号坐标为 $(b,1/U_b,1/(BU_b)^2)$，相应层的参数为 $U_h(h-a)^2$。与书面版本一致，所有实际检验都要求严格符号。

## 第 13 章的指定点数和渐近首项

[正式命题](../EpsNetsAnalysis/Transversals/Treetop/Tetra.lean)对每个 $\eta>0$ 和所有充分大的 $n$，给出恰好 $n$ 个一般位置整数点。无四面体的集合，以及球极投影后无整张刻面的集合，大小至多 $(1+\eta)n\sqrt{\ln\ln n/(2\ln n)}$。[位数](../EpsNetsAnalysis/Transversals/Treetop/Delaunay.lean)有与误差参数无关的统一常数，证明为便于追踪显式幂次选用了很宽的界。每个坐标满足 $|z|<2^{1+200000\cdot8006(1+\lfloor\log_2 n\rfloor)}$。

[计数](../EpsNetsAnalysis/Transversals/Treetop/Count.lean)只使用恰好在一个层位不同的地址。对一对同时入选的标号，在相应层位用任意数字覆盖，得到从这些地址与数字的直积到全部地址的单射。记字母数为 $k$，每层分支数为 $m$。形式证明固定足够大的整数 $l$，取 $m=k^2l$，对有序标号对求和。在树的顶部增加若干参数为一的层来容纳多个副本，最后[删点](../EpsNetsAnalysis/Transversals/Treetop/Delete.lean)到指定规模。[有限界](../EpsNetsAnalysis/Transversals/Treetop/Finite.lean)为 $k^2l|S|\le(l+1)(k+1)n$。再按[相邻规模](../EpsNetsAnalysis/Transversals/Treetop/Threshold.lean)和[对数换算](../EpsNetsAnalysis/Transversals/Treetop/Rate.lean)得到首项。这与书面证明选用随 $k$ 增长的分支倍数有所不同。

[刻面桥接](../EpsNetsAnalysis/Transversals/Treetop/Faces.lean)使用第 14 章同一个按包含关系极大的真支撑接触集定义，证明它与四点刻面双向等价。[着色推论](../EpsNetsAnalysis/Transversals/Treetop/Color.lean)从各色类的独立数上界得到弱色数下界。

## 第 14 章的五维构造

[LiftFive/Frame](../EpsNetsAnalysis/Transversals/LiftFive/Frame.lean) 的 `frame` 同时选择词长、投影、平移和一个全局小正有理扰动量。对任意 k ≥ 6 和 0 < δ ≤ 1/2，输出五维齐次点和全部指定支撑式，保留共线集的覆盖和密度保证。[LiftFive/Large](../EpsNetsAnalysis/Transversals/LiftFive/Large.lean) 的 `Frame.five` 允许在任意至多五点上插值。[LiftFive/Hyperplane](../EpsNetsAnalysis/Transversals/LiftFive/Hyperplane.lean) 的 `Frame.full` 给出满维性，`Frame.classify` 证明每个至少有六点的支撑接触集恰是一条指定线的 k 个点。

## 第 14 章的附加坐标与刻面判据

[Polyhedral/Extra](../EpsNetsAnalysis/Transversals/Polyhedral/Extra.lean) 的 `columns` 在所有标号上逐列选择公共实坐标，每增加一列就把任意可插值点数提高一。[Polyhedral/Facet](../EpsNetsAnalysis/Transversals/Polyhedral/Facet.lean) 以仿射得分的零空间表示刻面，证明 d 维刻面至少有 d 个顶点，恰有 d 个时可插值，反过来含 d 个可插值点的真支撑面就是刻面。[Polyhedral/Maximal](../EpsNetsAnalysis/Transversals/Polyhedral/Maximal.lean) 的 `facet_iff` 在满维条件下把这一定义与极大真支撑面双向连接。

## 第 14 章的复制方向与偏差

[Copies/Rail](../EpsNetsAnalysis/Transversals/Copies/Rail.lean) 的 `rail` 把五维构造接入齐次实线性形式。对总计至多六点的两个非空集合，先选一个分别取常数且不全局恒定的向量，再同时选取竖直、水平两个方向。[Copies/Uniform](../EpsNetsAnalysis/Transversals/Copies/Uniform.lean) 的 `uniform` 由分组插值和一维核，证明固定两组接触点后归一化法向量只剩常数项自由度。[Copies/Offsets](../EpsNetsAnalysis/Transversals/Copies/Offsets.lean) 的 `offsets` 对任意有限个不同中心同时选择小偏差，排除竖直分量非零时跨两个副本的六点齐零。这里的剪切以加大中心间距代替缩小单个点块。

## 第 14 章的跨副本分析

[Copies/Separation](../EpsNetsAnalysis/Transversals/Copies/Separation.lean) 证明指定面在本块外严格分离，投影点集满维。[Copies/Winners](../EpsNetsAnalysis/Transversals/Copies/Winners.lean) 允许每个标号附加独立于副本的代价。接触点数少于副本数时，参与的副本至多两个，中心差只有五种可能。[Copies/Projected](../EpsNetsAnalysis/Transversals/Copies/Projected.lean) 的 `projected` 说明前五维投影的非零支撑若有至少六个接触点且少于副本数，接触点个数恰为 k。这里可选副本数大于目标维数，从而直接排除各副本全部并列的情形。

## 第 14 章的线段和接触集

[Segments/Refine](../EpsNetsAnalysis/Transversals/Segments/Refine.lean) 的 `lex` 先按给定线性得分最小化，再沿任意方向细分平局，并证明这样的选择能由严格端点模式实现。[Segments/Symmetry](../EpsNetsAnalysis/Transversals/Segments/Symmetry.lean) 的 `two` 由中心对称性排除至少三个点的可插值接触集。[Segments/Parallel](../EpsNetsAnalysis/Transversals/Segments/Parallel.lean) 的 `parallel` 证明在接触集上消失的线性式也在每个与支撑面平行的生成段方向上消失。

## 第 14 章的辅助多胞体

[Segments/Interior](../EpsNetsAnalysis/Transversals/Segments/Interior.lean) 用满维求值映射的左逆展开线性式，在原顶点重心附近同时容纳有限个扰动。[Segments/Radius](../EpsNetsAnalysis/Transversals/Segments/Radius.lean) 的 `block_old` 按有限个原刻面的法向量取共同半径，排除涉及额外坐标且没有辅助顶点的刻面，`extremes` 保证所有选出的辅助顶点继续暴露。[Segments/Shell](../EpsNetsAnalysis/Transversals/Segments/Shell.lean) 的 `shell` 同时给出这些性质和混合接触集上的生成段限制。

## 第 14 章无单纯形刻面的主定理

[NoSimplex/Obstruction](../EpsNetsAnalysis/Transversals/NoSimplex/Obstruction.lean) 的 `indicator` 给出混合刻面的障碍。从四个原接触点中选两对，归一化后作差，得到来自固定有限列表的方向。一个原顶点的示性函数不允许在此方向上消失。由此及投影分类，[NoSimplex/Facets](../EpsNetsAnalysis/Transversals/NoSimplex/Facets.lean) 的 `large_facets` 排除全部单纯形刻面，`join_design` 保留每条指定线对应的刻面。

[NoSimplex/Ratio](../EpsNetsAnalysis/Transversals/NoSimplex/Ratio.lean) 先为给定精度选择单块，再选足够多的副本以吸收辅助顶点数。[NoSimplex/Main](../EpsNetsAnalysis/Transversals/NoSimplex/Main.lean) 的 `no_simplex` 对任意 d ≥ 6、ε > 0 输出互异的 d 维实点，保证满维、逐点严格暴露、每个刻面至少 d+1 个顶点且每个横截集大小至少为总顶点数的 1−ε 倍。`Side` 用按包含关系极大的真支撑接触集定义刻面，`side_iff` 与齐次计算双向衔接。此定理不涉及本章的另一条单纯形速率估计。

## 附录 A 的奇偶割和分裂闭包

[附录 A](../../../paper/geometric-transversals/chapters/20-parity.tex)采用任意有限行号和顶点类型，每行是恰含三个不同顶点的有限集。右端与赋值在 $\mathbb F_2$ 上，割和目标在实数上。局部凸包只约束本行三个变量与一个残差。分裂使用两个变量组上无系数界的整数向量和任意整数截距。

- [dependency_cut 与 weight_cut](../EpsNetsAnalysis/Transversals/Parity/Odd.lean) 分别处理奇依赖和齐次系统中奇数行之和。[uniform_feasible、packing_upper 和 signed_bound](../EpsNetsAnalysis/Transversals/Parity/Distance.lean) 给出局部凸包兼容性、分数打包上界和有符号覆盖组合的总变差下界。对偶距离只须给正的整数下界。
- [Maximal](../EpsNetsAnalysis/Transversals/Parity/Maximal.lean) 将正文最大化目标乘十，以次级最大基数选择最大元。[new_seed](../EpsNetsAnalysis/Transversals/Parity/Seeds.lean) 允许等价类含多个元素。[free_many](../EpsNetsAnalysis/Transversals/Parity/Private.lean) 和 [Solvable.extend](../EpsNetsAnalysis/Transversals/Parity/Solve.lean) 在保护一个自由坐标后逐行消元。[Solvable.mix](../EpsNetsAnalysis/Transversals/Parity/Balance.lean) 用解集上的对合证明所有新坐标同时无偏。
- [rank_invariant 和 rank_local](../EpsNetsAnalysis/Transversals/Parity/Invariant.lean) 控制零钉数与新增内部行，局部系统在 $10R\le s$ 时残差可全为零。[split_box](../EpsNetsAnalysis/Transversals/Parity/Rounds.lean) 在全部奇依赖割下证明原文轮数、区间包含和严格误差界。只在 $1.9$ 倍扩张的假设下断言这些分裂闭包结论。

## 附录 A 的概率部分

[种植模型](../EpsNetsAnalysis/Transversals/Probability/Model.lean)以所有三元子集为可观察边。零假设是参数 $q$ 的独立 Bernoulli 乘积，备择下先独立抽取符号再按 $qL_e$ 条件独立抽边，定义要求每个条件概率合法。三元组密度的边缘、三阶矩和[唯一性](../EpsNetsAnalysis/Transversals/Probability/Unique.lean)均由有限和推导。

- [poly_projection 和 poly_orthogonal](../EpsNetsAnalysis/Transversals/Probability/Polynomial.lean) 验证候选投影本身属于次数至多 $D$ 的多重线性多项式空间，且残差与该空间里每个函数正交，单独处理 $q=0$。若 $\bar m/n^{3/2}\to0$，则 [low_degree](../EpsNetsAnalysis/Transversals/Probability/Sparse.lean) 证明固定 $D$ 的非常数部分的平方范数趋于零。
- [Pasch](../EpsNetsAnalysis/Transversals/Probability/Pasch.lean) 按四条边构成的集合去重。[test_null_var](../EpsNetsAnalysis/Transversals/Probability/Test.lean) 和 [test_variance](../EpsNetsAnalysis/Transversals/Probability/Variance.lean) 给出零假设精确方差与备择方差界。固定 $p$ 时，若 $\bar m/n^{3/2}\to\infty$，则 [detection](../EpsNetsAnalysis/Transversals/Probability/Detect.lean) 同时给出两类错误概率趋零。
- [isolated_many、linear_oracle 和 no_recovery](../EpsNetsAnalysis/Transversals/Probability/Recovery.lean) 证明对 $\bar m\le Cn$，零假设下孤立点的期望最终至少为 $ne^{-192C}$。即使知道其余符号，对任一指定位的错误概率也至少为 $(1-p)e^{-192C}$。前提是这里的随机实验，结论不涉及正则模型或最坏情形复杂性。

## 第 3 章的半空间上界

[S4](../EpsNetsAnalysis/Transversals/Shallow/Halfspace.lean) 对 $m>d\ge1$ 个带标号位置、$d\le K\le m$，证明至多有 $64^d(m/d)^{\lfloor d/2\rfloor}(K/d)^{d-\lfloor d/2\rfloor}$ 个不同的大小至多 $K$ 的半空间迹。允许位置重复，开闭边界同时可用。

1. [preserve](../EpsNetsAnalysis/Transversals/Shallow/Signs.lean) 保留指定的全部严格符号并使任意至多 $d+1$ 个方程可独立插值。[access](../EpsNetsAnalysis/Transversals/Shallow/Planes.lean) 证明每个迹可移到有 $d$ 个零值的非零极射线。
2. 用[归一化切片](../EpsNetsAnalysis/Transversals/Shallow/Slice.lean)线性代数替代极多胞体表述。按两种相反费用中负方向较少的一侧[编码](../EpsNetsAnalysis/Transversals/Shallow/Code.lean)，得到[支撑面计数](../EpsNetsAnalysis/Transversals/Shallow/Support.lean)。[双计数](../EpsNetsAnalysis/Transversals/Shallow/DoubleCount.lean) 对抽中全部边界且没有抽中正侧的事件精确求和。
3. [S3](../EpsNetsAnalysis/Transversals/Shallow/Halfspace.lean) 对所有 $d\ge4,\ t\ge1$ 和任意有限实权概率测度，给出强网大小上界 $t((\lfloor d/2\rfloor-1)\ln t +80d(1+\ln\ln(4t)))$。选点来自正质量支撑。使用[双样本指数矩](../EpsNetsAnalysis/Transversals/Shallow/Relative.lean)取得相对样本，按出现次数分组后[每个漏迹补一个点](../EpsNetsAnalysis/Transversals/Shallow/Layers.lean)。该证明直接使用 S4 控制双样本迹数。
4. [四维提升](../EpsNetsAnalysis/Transversals/Shallow/Lifts.lean)把 S3 接到三维球和轴平行椭圆的原始强网及其极值定义。[shrink 和 skeleton](../EpsNetsAnalysis/Transversals/Shallow/Shrink.lean) 在保号扰动后逐点缩减，得到只含 $r$ 元子集的证书。[Lifted.refines 和 Lifted.finite](../EpsNetsAnalysis/Transversals/Shallow/Refine.lean)将几何计数前提接至第 9 章的有限删点界。

## 第 2、3 章共用的二进路由与联合界

[partition](../EpsNetsAnalysis/Transversals/Grid/Partition.lean) 对前 $2q$ 列提供恰好 $q$ 条互异路径。每个完整位于前缀内的未选标号恰好被一条命中，已选标号完全避开。[strict_lower 和 integer_lower](../EpsNetsAnalysis/Transversals/Grid/Cost.lean) 允许任意删标号，保留严格实门槛和非严格整数门槛的差别。用[二段递推和对数不等式](../EpsNetsAnalysis/Transversals/Grid/Entropy.lean)证明前缀标号数 $M\ge(2q)(1+\log_2(2q))/4$，从而 [real_lower](../EpsNetsAnalysis/Transversals/Grid/Real.lean) 对所有 $t\ge4$ 给出 $t\log_2 t/8$，样本点数至多 $3t\log_2t$。

- [joint_balls 和 joint_ellipses](../EpsNetsAnalysis/Transversals/Grid/Joint.lean) 对所有 $1\le r\le N$ 证明 $M/32\le H(N,r)\le640M$，此处 $k=N/r$，$M=\min(N,k(1+\ln k))$。$H$ 定义成最小强网大小的上确界，并证明[取到](../EpsNetsAnalysis/Transversals/Grid/Fixed.lean)。
- [simultaneous](../EpsNetsAnalysis/Transversals/Grid/Omit.lean) 在 $N\ge64$ 时给出同一份样本，在所有整数门槛下均至多漏掉 $(r-1)\lceil 2N/(L-\log_2 L-3)\rceil$ 个点，$L=\log_2 N$。证明[选择时排除零层](../EpsNetsAnalysis/Transversals/Grid/Width.lean)。由 width_ratio 和 omission_three 得到三点门槛时的 $4+o(1)$ 系数。

## 第 2 章的单位球

[theorem_A](../EpsNetsAnalysis/Transversals/Congruent/TheoremA.lean) 对任意 $t\ge4$、任意球心邻域半径 $\delta>0$，给出至多 $3t\log_2 t$ 个不同样本点。即使只要求命中严格超过 $1/t$ 比例的查询，网大小仍至少为 $(t/8)\log_2 t$。定理分别量化开球和闭球，所有见证均半径为一，切于同一条直线，球心距共同内点 $(0,1,0)$ 小于 $\delta$。

[方向前缀](../EpsNetsAnalysis/Transversals/Congruent/Directions.lean)用复数乘积和弦长计算得到同块、异块间隙。[幂差公式](../EpsNetsAnalysis/Transversals/Congruent/Sites.lean)和[中心约束](../EpsNetsAnalysis/Transversals/Congruent/Centers.lean)直接作用于三维欧氏坐标。[integer_grid](../EpsNetsAnalysis/Transversals/Congruent/Bits.lean) 取原稿的统一整数倍率 $512RD^2H$，半径和坐标绝对值均不超过 $2^{32(d+1)(d+a+1)+1}$，其中 $d$ 是格深，$1\le K\le 2^a$。该结论覆盖参与路由的所有合格标号和所有查询。

## 第 8 章的固定门槛与取整

[fixed_thresholds](../EpsNetsAnalysis/Transversals/Omit/Fixed.lean) 对开球、含原点的开单位球、轴平行开椭圆和与两轴相切的开椭圆同时给出主定理。这里 $k=r-1$。左边不要求 $k$ 固定，$4<N$ 且 $k+1\le N$ 时就有
$$
 2^{-22}N^{1-1/k}\le N-H(N,k+1).
$$
右边对每个固定 $k\ge1$ 是 $(k+o(1))N^{1-1/k}$。两侧分别用[四维浅切与删点](../EpsNetsAnalysis/Transversals/Omit/Uniform.lean)和[向上取整的整基数路径](../EpsNetsAnalysis/Transversals/Omit/Product.lean)。[realize_power](../EpsNetsAnalysis/DigitPaths.lean) 使用原有累计低位余数编码，并分离出两个角差判据。[plane_test](../EpsNetsAnalysis/Transversals/Omit/Plane.lean) 用严格不等式把这套编码送到两轴相切的椭圆上。这里验证的是同一族上同强度的存在性断言，没有要求地址坐标逐项等于正文混合基数公式。

[Carries.three](../EpsNetsAnalysis/Transversals/Omit/Corner.lean) 覆盖每个正整数 $N$，按 $m+n=\lceil 2\sqrt N\rceil$ 选择两边并保留 $N$ 个点。由此四族均有 $H(1000,3)\ge937$ 和 $H(1000,4)\ge729$。正文另外列出的三点短坐标、随机置换位路径与改进常数属于独立断言。

## 第 9 章的一致上界

[Profile.uniform](../EpsNetsAnalysis/Transversals/Profile/Limit.lean) 在给定 $\delta>0$ 后先选同一个 $T$，再量化维数 $D\ge4$、范围族、$N,r$ 及 $t\ge T$。写 $b=\lfloor D/2\rfloor-1$，给出
$$
 F(1/t)\le (1+\delta)tb\ln t,\qquad
 H(N,r)\le (1+\delta)N(1-\exp(-b\ln(N/r)/r))\quad (N/r\ge T).
$$
前提 [Lifted](../EpsNetsAnalysis/Transversals/Shallow/Lifts.lean) 已对开闭半空间、开闭球和含原点的单位球[逐维验证](../EpsNetsAnalysis/Transversals/Profile/Space.lean)，平面轴平行开椭圆和两轴相切开椭圆取 $D=4$。对偶问题不套用此处的原始网极值。整数门槛的[显式误差](../EpsNetsAnalysis/Transversals/Profile/Upper.lean) 对 $N/r\ge8$ 有效。证明将 $r\le b$、$b\le r\le b\ln^2(N/r)$ 和其余情形分别交给全取、浅切删点和加权强网。

## 第 5 章的对偶强网

对偶问题以一般轴比区间和有限椭圆集为输入。每个椭圆可以单独选择开闭。命中点允许遍及整个平面。最终的最坏最小值在某个输入上取到，有限样本采用非严格的重度门槛。证明中的二进对数取整已换为自然对数，统一结论在 [dual_order](../EpsNetsAnalysis/Transversals/Dual/Maximum.lean)。

* [分区几何](../EpsNetsAnalysis/Transversals/Dual/Planar.lean) 和 [限制到任意子族](../EpsNetsAnalysis/Transversals/Dual/Hereditary.lean) 给出二元迹的遗传线性上界，常数受反 Ackermann 函数控制。幂次增长由五维线性测试和层流网格共同给出。
* [Thin](../EpsNetsAnalysis/Transversals/Thin/Net.lean) 将遗传二元迹界和九次增长界转成强网。先压低选中概率，控制小迹内二元组数，按低度顶点删点得到定长迹计数，再对保留数不足的重迹逐个补点。几何应用不依赖额外的并复杂度转浅层引理。
* [Reduce](../EpsNetsAnalysis/Transversals/Dual/Reduce.lean) 在所有分区前以四维线性测试完成相对抽样。重复出现的椭圆按位置计数，最终取像时去重。[Finite](../EpsNetsAnalysis/Transversals/Dual/Finite.lean) 给出有限表的费用，[Plane](../EpsNetsAnalysis/Transversals/Dual/Plane.lean) 对每个非空或空的可实现成员模式保留一名见证，推回所有平面查询。
* 原有 [dual_log_at_least](../EpsNetsAnalysis/TwoB/Dual.lean) 的下界见证是互异、含同一内点的开椭圆。嵌入混合边界模型时，子网限制回原族后不丢失覆盖。

## 第 19 章的平面稀疏图

[扇区证明](../EpsNetsAnalysis/Transversals/Planar/Chosen.lean)把最近点距离上的所有选择交给必选边，对其余选择给出四个方向的上界。所有比较允许原点集有等距点。

[稀疏图](../EpsNetsAnalysis/Transversals/NetGraph/Dual.lean)从不超过 $n^2+1$ 个横向剪切参数里选一个使横向斜率互异。两点的仿射得分并列且严格胜过其余点时连边。[一元消元](../EpsNetsAnalysis/Transversals/Diagram/Decide.lean)将判定化为有限个上下端点比较。[切换计数](../EpsNetsAnalysis/Transversals/Diagram/Count.lean)将边标记为每个点一个初始位置或其胜区的两个纵坐标端点之一，从而得到 $3n$ 上界。[严格前进](../EpsNetsAnalysis/Transversals/Diagram/Improve.lean)沿归一化得分提高的方向打破并列，并保留原始目标上的严格改善。

## 第 19 章的 27/17 近似

[主定理](../EpsNetsAnalysis/Transversals/NetGraph/Bounds.lean)以复数表示平面坐标。输入要求是有限指标上的坐标单射，距离比较允许平局。无向费用为度数总和的一半，[去重计数](../EpsNetsAnalysis/Transversals/NetGraph/Core.lean)从两种方向的边集分解证明了该等式。

[匹配支路](../EpsNetsAnalysis/Transversals/NetGraph/Plans.lean)为每个源点寻找基数最小的补全方案，候选数至多 $(n+1)^4$。书面证明调用最大匹配和边着色。形式证明给出另一种算法，只需反复消除长度至多十一的增广路。[有界搜索](../EpsNetsAnalysis/Transversals/Matching/Scan.lean)至多扫描 $n$ 轮，每轮至多 $n^2(n+1)^5$ 项。

[五倍界](../EpsNetsAnalysis/Transversals/Matching/Five.lean)对任意最大度至多四的比较子图成立。比较子图不必包含匹配。一个已配对点的伙伴若有两个以上自由邻居，该点向其比较图邻居各记两单位。伙伴只有一个自由邻居但与两个此类点相邻时，在满足自身没有自由邻居的条件下各记一单位。以[短增广路的排除](../EpsNetsAnalysis/Transversals/Matching/End.lean)限制这些记账量，[逐对不等式](../EpsNetsAnalysis/Transversals/Matching/Charge.lean)求和后两端相消，得到比较子图的边数不超过匹配边数的五倍。

[费用证明](../EpsNetsAnalysis/Transversals/NetGraph/Ratio.lean)将两支取较小者，与每一张可行图直接比较。搜索界针对实数算术下的有限候选表，不涉及实数输入的图灵机位复杂度。

## 第 19 章的平面无向预算

[定理 19.5](../../../paper/geometric-transversals/chapters/19-hardness.tex#L149)的第一组点 P 允许距离平局。下列声明对应这一构造。[另一组点 P*](../../../docs/results.md#r19cp)消去平局的证明和另行核验的端口表不属于此组声明。[局部性](../EpsNetsAnalysis/Transversals/Lattice/Locality.lean)把方框边界的见证推广到远处目标。[位图证书](../EpsNetsAnalysis/Transversals/Lattice/Tables.lean)使用 `decide +kernel` 检验四张实际矩阵。[计费定理](../EpsNetsAnalysis/Transversals/Lattice/Chart.lean)将逐列容量变成实数下界，并恢复每种端口选择的内部列清单。

[交替计数](../EpsNetsAnalysis/Transversals/Lattice/Alternating.lean)、[可行清单](../EpsNetsAnalysis/Transversals/Lattice/Plans.lean)和[读出下界](../EpsNetsAnalysis/Transversals/Lattice/Readout.lean)处理任意长度的导线。[四边证书](../EpsNetsAnalysis/Transversals/Lattice/Fence.lean)把闭段端点检验推到整条射线。[近邻保持](../EpsNetsAnalysis/Transversals/Lattice/Window.lean)、[模板传递](../EpsNetsAnalysis/Transversals/Lattice/Transport.lean)和[逐源拼合](../EpsNetsAnalysis/Transversals/Lattice/Mosaic.lean)处理截取、轴变换与外边界。

[Layout 的条件](../EpsNetsAnalysis/Transversals/Lattice/Frame.lean)是点集互异、行的局部证书、端口接线、奇数长度和逐列容量。[双向归约](../EpsNetsAnalysis/Transversals/Lattice/Layout.lean)从中推出任意解的读出、局部可行方案的重建、整数最优值和判定等价。[原始覆盖 LP](../EpsNetsAnalysis/Transversals/Lattice/Program.lean)以每条无向边的一个规范编号为变量。[分数下界](../EpsNetsAnalysis/Transversals/Lattice/ProgramLower.lean)与[分数上界](../EpsNetsAnalysis/Transversals/Lattice/ProgramUpper.lean)合为 `Layout.exact_lp`，给出实际 LP 的最小值。

[核验程序](../../../paper/geometric-transversals/checks/verify_planar_assembly.py)用 `--lean lean/analysis/EpsNetsAnalysis/Transversals/Lattice/Tables.lean` 从总仓根目录核对坐标到位图。任意正交画法如何实例化上述条件及多项式规模由正文证明。有限坐标枚举、两项图论起点、画法生成和位复杂度尚未端到端形式化。

[整数比较](../EpsNetsAnalysis/Transversals/Lattice/Grid.lean)把欧氏距离测试改写为平方距离比较。[布尔证书](../EpsNetsAnalysis/Transversals/NetGraph/Decision.lean)给出三种预算的验证等价，最多使用 $n^2$ 位邻接表以及 $n^3$ 个有序比较。外部起点是平面三正则独立集的 NP 完全性。

## 第 19 章的双曲三维归约

[统一归约](../EpsNetsAnalysis/Transversals/GridLift/Uniform.lean)从任意互异的整数格点出发，保留格图的闭邻域。[压缩](../EpsNetsAnalysis/Transversals/GridLift/Compress.lean)对两轴分别将已用坐标和它们的后继一起排序，坐标上界变成 $2n$。[整数扰动](../EpsNetsAnalysis/Transversals/GridLift/Sidon.lean)用 $(2n+1)i^2+i$ 标记编号，非零差决定有序点对。以同一尺度放大，平方距离的低位辨认点对，[附加源点](../EpsNetsAnalysis/Transversals/GridLift/Source.lean)到其余点的距离严格隔开两种邻接情形。[无平局](../EpsNetsAnalysis/Transversals/GridLift/Separate.lean)覆盖所有不同的无序点对。

[有理编码](../EpsNetsAnalysis/Transversals/GridLift/Code.lean)用一个正整数分母与四个整数分子表示洛伦兹双曲面上的点。每个整数绝对值有仅依赖 $n$ 的多项式上界。比较用整数叉乘，实际距离由反双曲余弦给出。[两种预算](../EpsNetsAnalysis/Transversals/GridLift/Budget.lean)使用同一组点。全有向预算加上其他行的最优值之和，增量至多 $7n$，每行至多枚举 $(n+2)^7$ 个候选。这里没有在 Lean 内重建格图支配集的 NP 完全性，亦未建立图灵机的逐步运行时间。

## 第 19 章的双曲平面转移

[二维编码](../EpsNetsAnalysis/Transversals/GridLift/Disk.lean)选择 $D=8(B+1)^2$，其中 $B$ 是整数平面坐标绝对值的上界。洛伦兹分子分母的绝对值均至多 $128(B+1)^4$。[逐图等价](../EpsNetsAnalysis/Transversals/GridLift/Transfer.lean)从相同目标处的非零整数平方距离差出发，得到每一行、每一张有向图或无向图的可行性等价。假设只禁止同目标平局。该假设并未从平面装配推出。

## 第 19 章的完全一致超图

UniformCover 对任意有限变量类型作逐行求和证明。若 2 ≤ k < v，整数值 v−k+1，LP 为 v/k，SA₂ 为 kv/(k²−k+1)，SDP₁ 为该数与 (v−1)/(k−1) 的最大值。piecewise 给出在 v = k²−k+1 的分段式，one_edge 覆盖 v = k，graph 覆盖 k = 2，gap_limit 给出固定 k 的极限 k−1。正半定条件是加入常数行列的一阶矩矩阵。下界没有把各变量强制设成相同。Moment.embed_sa 与 embed_psd 在新增变量上补零，并保持目标和约束。在嵌入的受限面上使用这些值时，必须另外核实没有遗留覆盖条件。

## 第 15 章的严格覆盖与松弛

第 15 章的平面上界和达到上确界的序列分别证明。Navigation 用源点平移后的向量定义严格覆盖，最小值由有限性及紧性取到。Sweep 每次取未覆盖的最近点，归一化后两两相隔至少 1，等号强制等长。Circle 对一般有限点集给出平面接吻数 6 和等号的最短半径正六边形。等长情形的极限 4/3 通过实向量的角参数、周期求和与正多边形得到。Halfplane 在二维实内积空间直接证明线性阈值覆盖的上界 2，包含最优值为 3 的例外分析。

薄环用原始 2m 个变量。Clones 对每个 m ≥ 2 给出有理坐标和严格距离裕量，整数值 2，LP 值 (m+1)/m。完整 SA₂ 与再要求一阶矩阵半正定的 SDP₁ 同为 2m(m²−2)/(2m³−4m²+3m−2)。下界对原始约束逐组求和，上界用保留全部列的两块矩阵。m = 3 时值为 42/25，严格小于合并相同列得到的 12/7。两者对每个 m > 2 都不同。对每个 ρ > 1，在最大与最小半径之比小于 ρ 的配置上，LP 和 SDP₁ 两种间隙的上确界都为 2。

多层模型的所有层都保留。Orbit 的平移矩曲线在 2r 维同时控制任意层间的比较，交叉测试的符号由整数多项式在整数处的值与 1/2 比较得到。形式证明先做严格实实现，再用开性和有理稠密性。dimensions 对所有 r ≥ 1、m ≥ 2r 给出有理点、整数值、LP 值和间隙。four 给出四维全部 m ≥ 4 的同一配置和 SA₂、SDP₁ 精确值。semidefinite 进一步覆盖 r ≥ 2、m ≥ 2r+1。令 k=m−r+1，精确值为 k(m+1)/(k²−k+1)，最坏间隙至少 r+1，见 large_gap。

Hyperbolic.Model 证明 Lorentz 双曲面上下坐标与 Poincaré 单位球之间的双向变换、严格比较和自覆盖。Klein 把任意源点的覆盖写成半空间，且直接给出用于命中上界的对偶版本。Scale 以一个公共有理因子转移所有欧氏比较，保持等距时的未覆盖。Plane 的两个 IsLUB 同时处理有理原点实例和任意实源点。Exterior 的 unbounded 给出任意多个只能自覆盖的有理点。

Hyperbolic.Embedding 允许输入为实坐标且落在门限上，返回双曲面有理坐标、一个额外候选、完整的交叉覆盖表、每个目标仅自覆盖和费用界。Torus.Fourth 用有理 Clifford 环面与双树的同一关联，在四维直接构造无额外候选的有理双曲实例。目标集只保留度数至少 r 的查询，所有候选均保留。证明层内相互覆盖、整数值至少 (m+2)4ᵐ/2 和 LP 至多 (m+2)4ᵐ/r，m = 3r−5。对每个 d ≥ 4，有理和实实例的间隙集合都无上界。二维算法的外部时间界与三维的常数界须分别核验。

## 第 16 章的共同首项

[定理 16.1](../../../paper/geometric-transversals/chapters/16-limit.tex#L4) 对应 [Navigation16.common](../EpsNetsAnalysis/Transversals/Result16/Statement.lean#L18)。[推论 16.2](../../../paper/geometric-transversals/chapters/16-limit.tex#L238) 对应 [Budget16.indexed](../EpsNetsAnalysis/Transversals/Budget16/Indexed.lean#L22)。包含源点的样本条件写在同文件的 `Witness` 中。分数预算限制输入实例的 LP 最优值。

定理 16.1 对恰好 N 个站点的三个最坏间隙上确界给出相对误差双边界。无预算首项为 min{(d/2) ln κ(d), ln N}，单源若带预算 w，再和 (d/2) ln w 取小。三种模型用同一个误差门槛。取 w = κ(d) 便可在同一点集得到三种无预算下界。对任意受限的 w，同一点集只保证三项均达到预算版下界。

[unrestricted](../EpsNetsAnalysis/Transversals/Result16/Statement.lean) 去掉站点数限制，在所有 N ≥ 2 上取上确界。[joint](../EpsNetsAnalysis/Transversals/Result16/Joint.lean) 给出所有 d ≥ 1、N ≥ 2 上的 Θ(min{d², ln N})，小参数也在定理范围内。[coordinates 和 bit_log](../EpsNetsAnalysis/Transversals/Result16/Bits.lean) 证明每坐标的绝对值可以用 285(⌊log₂ N⌋+1) 位表示，此数不超过 1200 ln N。符号可另用一位。

### 复制查询和二进制构造

- [exact_copy](../EpsNetsAnalysis/Transversals/Transfer16/Exact.lean) 从任意整数符号矩阵得到 r + 1 + 16b 维整数站点。只要求各行彼此不同、各列彼此不同，允许两列给出同一集合。[integral 和 fractional](../EpsNetsAnalysis/Transversals/Transfer16/Copy.lean) 分别证明整数和分数最优值精确保留。
- [escape](../EpsNetsAnalysis/Transversals/Dyadic16/Heavy.lean) 从未选标号中找出足够重的查询。[score_sign](../EpsNetsAnalysis/Transversals/Dyadic16/Score.lean) 和 [matrix](../EpsNetsAnalysis/Transversals/Dyadic16/Matrix.lean) 验证四进制系数与严格余量。[source](../EpsNetsAnalysis/Transversals/Dyadic16/Bound.lean) 对 1 ≤ k ≤ h 在 20h+2 维证明单源分数费用至多 2ᵏ、间隙至少 h(k+3)/8。
- [both](../EpsNetsAnalysis/Transversals/Dyadic16/Graphs.lean) 将 h = k 的构造补到恰好 n 个点。若 d ≥ 25k 且 n ≥ 2^(48k²)，三种间隙在同一整数样本上都至少为 k(k+3)2ᵏ / (8(2ᵏ+28))。

### 严格球面码、共享横坐标与预算

- [strict_code 和 kissing_lower](../EpsNetsAnalysis/Transversals/Sphere16/Volume.lean) 在每个正维数 l 给出至少 (4/3)^(l/2) 个距离严格大于 1 的单位向量。[spherical](../EpsNetsAnalysis/Transversals/Sphere16/Transfer.lean) 允许用任意这样的码代替符号块，在 r+1+l 维中保留整数和分数最优值。对任意给定的严格码，此步没有统一的坐标位数保证。
- [Column16.finite](../EpsNetsAnalysis/Transversals/Column16/Finite.lean) 把所有副本的横坐标限制为同一偶数。当 h(k+1)2ᵏ/4 ≤ (4/3)^(l/2) 时，2h+4+l 维的整数实例满足 W ≤ 2ᵏ 且间隙至少 h(k+1)/8。[prescribed 和 column](../EpsNetsAnalysis/Transversals/Budget16/Conclusions.lean) 将两种有限构造的结论写为单源上确界的下界。
- [insert_source](../EpsNetsAnalysis/Transversals/Budget16/Source.lean) 在坐标原点加回源点，保持两个最优值。[order](../EpsNetsAnalysis/Transversals/Budget16/Upper.lean) 对所有 d ≥ 1、实数 w ≥ 2 给出 B/20000 ≤ g₁(d;w) ≤ 500B，其中 B = d min{d, ln w}。本处不限制站点数，允许 w 固定。
- [rounding](../EpsNetsAnalysis/Transversals/Budget16/Finite.lean) 在目标数不超过 n 时，将选择数同时限制在 ⌈W ln(2n)⌉ 和 ⌈128d W log₂(2W)⌉ 以内。第一项经[独立抽样](../EpsNetsAnalysis/Transversals/Budget16/Sampling.lean)得到。第二项直接用第 3 章的半空间界和低维装球界。正文另给出了二次抽样证明。

### 八方向的有限界

[finite 和 graphs](../EpsNetsAnalysis/Transversals/Oct16/Finite.lean) 使用正文的有理数 C 和条件 8·2ᵏbk ≤ Cᵇ。在 2b+3 维中，分数费用至多 8·2ᵏ，整数费用至少 b(k+1)2ᵏ，整坐标的绝对值至多 (b·8ᵏ)⁸⁰。增加三个坐标后，可以在符合点数条件时用同一整数样本得到全图版本。

[charge_sum](../EpsNetsAnalysis/Transversals/Oct16/Charge.lean) 先核对方向表，再对所有方向词求和。[purchase](../EpsNetsAnalysis/Transversals/Oct16/Purchase.lean) 在允许查询之间平局的较宽关系上计费。[related](../EpsNetsAnalysis/Transversals/Oct16/Comparisons.lean) 将所有非负几何比较送入该关系。[encoded](../EpsNetsAnalysis/Transversals/Oct16/Integral.lean) 用一个公因子清除全部分母，证明站点互异并保留严格比较。

### 逐条覆盖约束的矩松弛

[sa_values、sdp_values 和 sos_values](../EpsNetsAnalysis/Transversals/Bernoulli16/Values.lean) 把任意可行有限覆盖矩阵上的三个最优值夹在 W 和 ℓW、2W、2tW 之间。这里 W 是覆盖 LP 值，ℓ、t 均至少为一。SoS 只含布尔等式、区间约束和逐条覆盖不等式，次数为 2t。没有额外的硬预算或子句等式。

- [conditioning](../EpsNetsAnalysis/Transversals/Bernoulli16/Condition.lean) 检验正负文字的乘积，包括概率零的事件。[projected 和 matrix](../EpsNetsAnalysis/Transversals/Bernoulli16/Projection.lean) 对接原来的二阶约束与矩阵半正定性。
- [energy_total](../EpsNetsAnalysis/Transversals/Bernoulli16/SoS.lean) 按单项式次数控制二次型。使用未归一的中心化乘积，允许变量恒为 0 或 1。[row_witnesses](../EpsNetsAnalysis/Transversals/Bernoulli16/Instance.lean) 在实际的二进制整数站点上给出显式费用。
- [navigation 和 joint](../EpsNetsAnalysis/Transversals/Bernoulli16/Navigation.lean) 先取同一组站点，再对所有阶数同时给出下界。对给定阶数，三种导航模型的最坏间隙均与原 LP 同阶。这一估计没有给出指定点数下的精确首项。

### 吻数、归一化间隙与单源位数

- [explicit_upper](../EpsNetsAnalysis/Transversals/Result16/Estimates.lean) 证明 d ≥ 4 时的上界 (d/2) ln κ(d) + 336d ln(2d)。[near 和 lower](../EpsNetsAnalysis/Transversals/Sphere16/Rate.lean) 证明 g₁(ℝᵈ)/d² 与 ln κ(d)/(2d) 之差趋于零，前者的下极限至少为 ln(4/3)/4。数值上极限另需 [Cohn–Zhao 式 (2.6)](https://arxiv.org/pdf/1212.5966#page=5) 中的球面码指数估计。`Sphere16.comparison` 把它写作显式前提。
- [linear](../EpsNetsAnalysis/Transversals/Precision16/Linear.lean) 固定相对损失 δ > 0，不指定总点数，取至多 2^(2d²) 个非源站点。[逐坐标编码](../EpsNetsAnalysis/Transversals/Precision16/Digits.lean)和[余量控制](../EpsNetsAnalysis/Transversals/Precision16/Preserve.lean)把一个站点编号分散到 d 个坐标，整数绝对值只需 O_δ(d) 位。
- [indexed 和 from_code](../EpsNetsAnalysis/Transversals/Budget16/Indexed.lean) 在同一组含原点的整数站点上给出点数、位数、分数费用和间隙。对于足够大的 d 和任一大小 L₀ 足够大的接吻构型，仅用其规模作预算就能保证间隙至少 d log₂ L₀ / 16。该推论不要求把给定的方向本身存成整数。
- [joint_octal](../EpsNetsAnalysis/Transversals/Sphere16/Octal.lean) 与 [binary_consequences](../EpsNetsAnalysis/Transversals/Result16/Corollaries.lean) 从共同首项导出八方向和二进制构造的联合下界。笔记 64 的切空间构造在正文中作为另一条证明保留，未逐行形式化。

### 共享抽样上界

[uniform_upper](../EpsNetsAnalysis/Transversals/Shared/Limit.lean) 对单源、有向总边数、无向总边数证明同一个相对误差门槛。给定任意正误差，维数、站点数和适用时的单源分数预算只需分别达到该门槛。上界对每个输入实例逐一成立，因而也约束各自的上确界。主项保留实际维数的吻数。下界和整数编码见本章后面的构造。

- [graph_iff](../EpsNetsAnalysis/Transversals/Shared/Graph.lean) 把覆盖矩阵还原成严格缩短距离。有向变量使用有序点对，无向变量只保留端点递增的一份。允许距离相等，只有严格变短才命中。
- [single_bound](../EpsNetsAnalysis/Transversals/Shared/Single.lean) 用反演、贪心吻数界及第 3 章半空间强网，单源可同时受限于分数预算、吻数和站点数。[logarithmic](../EpsNetsAnalysis/Transversals/Shared/Log.lean) 对每列覆盖至多 n 个需求的一般系统证明 ln n + 1。
- [shared_rounding](../EpsNetsAnalysis/Transversals/Shared/Round.lean) 给出正文采用的共享抽样证明。[coloring](../EpsNetsAnalysis/Transversals/Shared/Color.lean) 在轻端点同时实现各边的指定边际概率。每轮抽出的边集在每个轻端点至多有一条可用边，所有端点共用同一轮保留位。[few 和 average](../EpsNetsAnalysis/Transversals/Shared/Repair.lean) 用匹配唯一性证明相同记录共用一条补边。每个轻端点预期补边至多两条，重端点由贪心支付。所有补边合计至多四倍分数成本。该论证不需要不同端点独立。

## 第 16 章的分字开关和短系数表

[short_tables](../EpsNetsAnalysis/Transversals/Packet/Model.lean) 固定误差后，在每个充分大的字数 k 上实现输入数 n = Mᵏ、标号数 nk 的表。给定任意已购标号集，都有逐输入的避开路径满足总收益下界。对应的轴向二次式有统一正余量，参数大小至多常数的 k 次方。最终站点的整数化见 `Embedding16.encode`。

- [word_exists](../EpsNetsAnalysis/Transversals/Packet/Digit.lean) 从第 9 章的指数矩构造有限字母表。报酬只用绿色起点，传递时可计入全部起点的非负增量。
- [many](../EpsNetsAnalysis/Transversals/Packet/Many.lean) 每个字重新分配标号，输出分数传到下一字。对全部着色和有限初始分数联合取界，随后用逐行可得最高分的补数作为初值。
- [build](../EpsNetsAnalysis/Transversals/Packet/Build.lean) 由同一个进位尺度拼接输入和输出，严格验证地址匹配时的误差、地址不符时的排除，以及坐标和系数增长。

## 第 16 章的部件与整数站点

`Tower.ledger` 把各码字上的局部表合并为两条覆盖关系。每个部件的复用次数有上限，在较窄关系下给出可行分数权，在较宽关系下逐个码字计算任意整数覆盖的支出。`Embedding16.encode` 为这两个关系构造同一组整数站点。每个坐标块额外使用部件编号和二次校正两个坐标。编号不同的项由负平方抑制，匹配时校正项消去中心与偏移的交叉项。取整和区分站点的附加坐标保留正负两侧的单位余量。

`Fusion16.hardness` 将满足预算的核心扩展到恰好 N 个点。先从整数格中挑出等模的新源点，正交放置后不改变核心上正负两侧的比较。每个源点都必须单独买通向核心的边，`unique_payment` 保证一条无向边至多计费一次。分数权合并后逐边截到 1，对新源点之间的需求按三维接吻数计费。补零不改变距离。

`Polar16.light` 在额外坐标中放置二进制码。`Polar16.dense` 从接吻构型出发，把坐标分成等长的组，选出在同一组上有大投影且该投影彼此接近的方向。删除该组使每个有序对获得严格余量，随后将剩余坐标离散化。按每种中心出现的次数分拆部件，证明每个部件的拥塞上限。接吻数上下界由 `binary_kappa` 和 `volume_kappa` 给出。

[uniform_both](../EpsNetsAnalysis/Transversals/Window16/Limit.lean) 对任意相对误差给出共同门槛。任选大于门槛的维数 d、点数 N 和单源预算 w，在恰好 N 个互异整数点上同时得到三种模型的预算版下界。取 w 为该维数的吻数即得三种无预算下界。每个坐标的绝对值至多 N^285。[threshold](../EpsNetsAnalysis/Transversals/Window16/Effective.lean) 取首个达到点数上限的有效维数，[successful](../EpsNetsAnalysis/Transversals/Window16/Assemble.lean) 核验点数、余量和费用。

### 对偶椭圆

[Dual16.tables](../EpsNetsAnalysis/Transversals/Dual16/Table.lean) 把输入横坐标取倒数，为不同组分配分离的纵向偏移。水平系数的微扰保证重复标号也生成互异的开椭圆。[Dual16.sharp](../EpsNetsAnalysis/Transversals/Dual16/Table.lean) 用第 9 章阈值定理和四维半空间提升，证明在深度至少为样本的 1/R 时，对偶强网大小的最坏首项为 R ln R。

## 第 17 章的二阶矩与三维证书

[小分数值定理](../EpsNetsAnalysis/Transversals/Energy/Small.lean) 对一般有限维实内积空间的同一组候选和需求，证明当 $d\ge2$ 且 $W<d/(d-1)$ 时，整数最优值至多 $d$。证明改变了原稿的体积论证。[Balance.improve](../EpsNetsAnalysis/Transversals/Energy/Increase.lean) 从至多 $d+1$ 个点上的最大零重心二阶矩构造更大的二阶矩。[Common.center](../EpsNetsAnalysis/Transversals/Energy/Helly.lean) 和 [boundary](../EpsNetsAnalysis/Transversals/Energy/Boundary.lean) 将分离和 Helly 交点转回至多 $d$ 个选择。

[Cluster.simultaneous](../EpsNetsAnalysis/Transversals/Cluster/Limit.lean) 对每个 $m\ge1$ 同时给出欧氏三维有理点与双曲三维配置。严格覆盖完全相同，非源点数 $82m+1$，整数最优值为 3，分数最优值为 $28m/(22m-1)$，间隙趋于 $33/14$。[Cluster.integer](../EpsNetsAnalysis/Transversals/ClusterBits/Integer.lean) 另给出同样最优值的整数坐标，绝对值至多 $Cm^5$，常数与 $m$ 无关。

[数据](../EpsNetsAnalysis/Transversals/Cluster/Data.lean) 来自 [28 点证书](../../../experiments/verify_egsw28_all_m.py) 的 54 条切圆与零起序号 333 的一条普通圆。保留普通圆的严格迹为 4、5、6、17。[有限核验](../EpsNetsAnalysis/Transversals/Cluster/Certificate.lean) 与 [系数](../EpsNetsAnalysis/Transversals/Cluster/Coefficients.lean) 由内核直接归约。任意 $m$ 的点对、列分离、分数上下界、接触点裕量和取整另有一般证明，无需信任脚本输出。

## 第 17 章的上界、指派限制与深度

[三维 k-集恒等式](../EpsNetsAnalysis/Transversals/Proof17/Euler.lean)、[浅层面上界](../EpsNetsAnalysis/Transversals/Proof17/MonotoneLoss.lean)、[至多 13 点的独立集](../EpsNetsAnalysis/Transversals/Proof17/Selection.lean)和[删点引理](../EpsNetsAnalysis/Transversals/Proof17/Thinning.lean)给出导航情形所需的几何输入。[单源上确界](../EpsNetsAnalysis/Transversals/Remaining/RecordExtremum.lean)无须外部四色定理。单个实例的上界严格小于 122/25，取上确界后保留弱不等式。

若去掉覆盖数限制，[一般半空间定理](../EpsNetsAnalysis/Transversals/Proof17/Halfspaces.lean)以平面地图四色性为前提。[地图构造](../full/Maps.lean)和[独立证明](../full/Proof.lean)用锁定版本的四色定理消去该前提，得到一般半空间的 5.99、凸位置半空间及圆盘的 5.952。请在 `lean/analysis` 执行 `python -X utf8 -B full/check.py --jobs 3`。可用 `--source` 指定含锁定提交的本地 Git 仓库。[复核程序](../full/check.py)另查 15 条公理依赖。

在 28 点构造中，[共线条件](../EpsNetsAnalysis/Transversals/Proof17/LineCapacity.lean)限制每对的指派容量。[计数](../EpsNetsAnalysis/Transversals/Proof17/CountChoices.lean)得到 186,820 种指派，[侧别判据](../EpsNetsAnalysis/Transversals/Proof17/SideCriterion.lean)与[平衡测度](../EpsNetsAnalysis/Transversals/Proof17/Balanced.lean)把 72 个六元组接到[分数下界 14/11](../EpsNetsAnalysis/Transversals/Proof17/AssignmentBound.lean)。[上确界等式](../EpsNetsAnalysis/Transversals/Proof17/AssignmentLimit.lean)仅对满足这些条件且可用至多三个点覆盖的构造族给出 33/14。一般上确界仍未确定。

[层对计数](../EpsNetsAnalysis/Transversals/Proof17/LayerPairs.lean)和[浅层面下界](../EpsNetsAnalysis/Transversals/Proof17/ShallowAsymptotic.lean)用于[深度定理](../EpsNetsAnalysis/Transversals/Proof17/DeepLine.lean)。对至少两个一般位置的点，可选一对点，使经过它们的每个平面在两开侧各有至少 cm−5 个点。[常数](../EpsNetsAnalysis/Transversals/Proof17/DepthRoot.lean)满足 0.1089596426 < c < 0.1089596427。

## 第 19 章的有向归约、松弛间隙与切分

[整数嵌入](../EpsNetsAnalysis/Transversals/Proof19/IntegerModels.lean)有矩曲线与带符号投影两条构造。[欧氏](../EpsNetsAnalysis/Transversals/Proof19/ApproxEuclid.lean)和[双曲](../EpsNetsAnalysis/Transversals/Proof19/ApproxHyper.lean)的近似传递给出有限实例上的复制、成本和解的抽取。经典源问题的困难性及图灵机时间另计。[固定维数判定](../EpsNetsAnalysis/Transversals/Proof19/BudgetDecision.lean)显式使用预算不等式。无预算优化见第 18 章。

[有限域矩](../EpsNetsAnalysis/Transversals/Proof19/FieldRelaxation.lean)与[扩张构造](../EpsNetsAnalysis/Transversals/Proof19/GapFamily.lean)给出截断约束、局部化和平方正性。[固定因子](../EpsNetsAnalysis/Transversals/Proof19/PrimeGaps.lean)及[近线性层数](../EpsNetsAnalysis/Transversals/Proof19/NearLinear.lean)在同一实例上处理指定源与整张有向图。[双曲构造](../EpsNetsAnalysis/Transversals/Proof19/HyperFamily.lean)计入额外的守卫费用。[面上的松弛值](../EpsNetsAnalysis/Transversals/Proof19/FaceRealization.lean)明确要求相应变量为零。

[仿射空间族](../EpsNetsAnalysis/Transversals/Proof19/CapLimit.lean)中，概率 1/2 的见证给出极限 2，二次松弛的实际间隙趋于 3。[四次见证](../EpsNetsAnalysis/Transversals/Proof19/CoinLocal.lean)、[两组有限实例](../EpsNetsAnalysis/Transversals/Proof19/TripleSystems.lean)与[27 点实例](../EpsNetsAnalysis/Transversals/Proof19/Affine27.lean)分别给出一般可行性及表中三个整数最优值。程序输出的具体分解、分类计数与装置求解记录另由 `exp11`、`exp10b` 复算。

[必要边](../EpsNetsAnalysis/Transversals/Proof19/Essential.lean)、[切分障碍](../EpsNetsAnalysis/Transversals/Proof19/WireObstruction.lean)、[Gabriel 反例](../EpsNetsAnalysis/Transversals/Proof19/Gabriel.lean)及[严格近似界](../EpsNetsAnalysis/Transversals/Proof19/StrictBound.lean)各有单独入口。两条跨界边同时存在与分摊费用的证明相容。[每变量至多十二次的构造](../EpsNetsAnalysis/Transversals/Proof19/BoundedRows.lean)用三个双射的有限计数得到至少 2^(M/24600) 个代表，[矩阵推论](../EpsNetsAnalysis/Transversals/Proof19/MatrixBound.lean)涵盖任意域上的秩和全一矩形覆盖数。

## 第 18 章的层数与预算

[模型](../EpsNetsAnalysis/Transversals/Rank/Model.lean)中一个赋值就是选中变量的有限集。函数全定义于布尔立方体，[Low](../EpsNetsAnalysis/Transversals/Rank/Cube.lean) 是由次数不超过给定值的无平方因子单项式张成的空间。平方时按点乘，因而布尔约化自动成立。函数式可在任意阶上取值，但只有不超过 $2t$ 的矩参与约束。优化、显式预算和是否加入截断子句是三个独立选项。[level_spec](../EpsNetsAnalysis/Transversals/Rank/Level.lean) 保证首个精确层数存在，精确表示每个可行函数式的目标都不低于整数最优值。[attained](../EpsNetsAnalysis/Transversals/Rank/Value.lean) 给出取等的点质量。

- [G12–G13](../EpsNetsAnalysis/Transversals/Slots/Gap.lean) 对任意有限维非平凡实内积空间，每个固定正层数的上确界等于 LP 的上确界。用整数上取整逼近任意实权，按射线复制，保留原需求，允许新需求变弱。批次互不相交，抽取一个批次子集后每个变量至多依赖一个批次位，因此只需一元插值。每个下界由真概率律给出。[整数见证](../EpsNetsAnalysis/Transversals/Seven/Degree.lean) 对每个 $d\ge2$、每个 $n\ge7$ 均成立，最优值为 3、LP 为 $7/3$，且 $n\le455t^2$。336 点和 1,820 点还分别核对了第 3 层与第 6 层的精确有理成本或严格成本界。
- [G14–G15](../EpsNetsAnalysis/Transversals/RankUpper/Sharp.lean) 给出层数不超过 $2068\sqrt{nk}$ 的统一上界。以第二类 Chebyshev 多项式代替第一类平方商，通过端点和内点最小值剥去非负因子，全程保留次数上限。[budget_exact 和 refute](../EpsNetsAnalysis/Transversals/Rank/Budget.lean) 给出 $B+2$ 层的精确性与 $B<k$ 时 $B+1$ 层的反驳。
- G16–G18 的 [rank_complete](../EpsNetsAnalysis/Transversals/RankUpper/Sharp.lean) 联结 [worst](../EpsNetsAnalysis/Transversals/Rank/Symmetric.lean)、[Nodes.lower](../EpsNetsAnalysis/Transversals/Rank/Threshold.lean) 与 [lower](../EpsNetsAnalysis/Transversals/Nodes/Lower.lean)。对 $2\le k\le n$，最坏首个精确层数由对称实例取到，处于 $\min(\sqrt{nk},n-k+1)$ 的 $1/131072$ 倍至 $2068$ 倍之间。平方形式消去实数开方。$k=1$ 时首层精确，加入或不加入截断子句均成立。

## 补充结论与复核范围

[附录 C](../../../paper/geometric-transversals/chapters/formal.tex) 按结论说明证明前提。下表按章列出正文中需要单独辨认的加强版、条件式和有限证书。各文件在总稿增量入口下，使用 EpsNets3D.Transversals 命名空间。

| 章 | 声明与入口 | 内核检查的结论 | 仍由其他论证承担 |
|---|---|---|---|
| 3 | [Shells.projection_inj](../EpsNetsAnalysis/Transversals/Shells/Projection.lean)、[replacement](../EpsNetsAnalysis/Transversals/Shells/Threshold.lean) | 单层投影的单射性和带裕量的换层。 | 同心层的选取、取样和总计数见 [R03S](../../../docs/results.md#r03s)。 |
| 4 | [短词全轴实现](../EpsNetsAnalysis/Transversals/Words/Short.lean)、[禁词和取样](../EpsNetsAnalysis/Transversals/Words/Shortest.lean)、[系数最优性](../EpsNetsAnalysis/Transversals/Words/Height.lean) | 长度至多五的三阶词按从 1 起的连续整数切换，整数系数绝对值统一上界 13，ABCBC 迫使界达到。ACBCBA 在六个等距样本上可实现，兼有两端无界胜者则不可能。 | [R04I](../../../docs/results.md#r04i) 的渐近对数位构造及一般插入论证见正文。 |
| 5 | [Ratios.palette](../EpsNetsAnalysis/Transversals/Remaining/FreeRatios.lean) | 全部实数 R ≥ 2、整数 s ≥ 1 的最坏阶，上界含开闭两种边界，下界用严格重的开椭圆。按大小选代表，构造上包络支撑，抽样势函数修补并平移放大。 | 轴比列表可自由选取，不断言每个指定列表均有同阶下界。 |
| 5 | [Curvature.marked](../EpsNetsAnalysis/Transversals/Curvature/Marked.lean)、[Curvature.common](../EpsNetsAnalysis/Transversals/Curvature/Circle.lean) | 在交替限制及两两界下的标记计数和几何恒等式。 | 轴比种数、跨度与中心线数的[联合最坏阶](../../../docs/results.md#r05j)，以及两类预先指定列表。 |
| 5 | [Curvature](../EpsNetsAnalysis/Transversals/Curvature/)、[Critical](../EpsNetsAnalysis/Transversals/Critical/)、[Moduli](../EpsNetsAnalysis/Transversals/Moduli/)、[Tangent](../EpsNetsAnalysis/Transversals/Tangent/) | 导数符号、有限阶接触、模连续比较、三次插值判据、外侧斜率与长区间计数。 | 各形状律的几何归约与统一分类分别见 [R05K](../../../docs/results.md#r05k)、[R05M](../../../docs/results.md#r05m)、[R05G](../../../docs/results.md#r05g)。 |
| 7 | [Eleven.H_upper、H_exact](../EpsNetsAnalysis/Transversals/Remaining/ElevenTheorem.lean)、[Hull.board](../EpsNetsAnalysis/Transversals/Remaining/ElevenBoard.lean)、[七支复算](Eleven.md) | 从四维凸独立证明自由四元集及数量下界。微扰、链接排序、编号完备性、几何赋值、归结、抛物面提升、并列处理和双计数均已证明。三维任意实点集的 H(N,3) ≤ N−4（N ≥ 11），11 至 15 点取等 | 另一条边界枚举路线的候选数与历史 DRAT 记录独立复算，均非本证明前提 |
| 7 | [PrefixGrid.uniform](../EpsNetsAnalysis/Transversals/Progress/Net.lean)、[PrefixTable.sizes、simultaneous](../EpsNetsAnalysis/Transversals/Progress/Table.lean)、[PrefixBits.precision](../EpsNetsAnalysis/Transversals/Progress/Bits.lean) | 任意 q≥2 和 d≥1 的完整前缀表，端点补零、站点互异、严格命中、统一有理坐标、共同分母 H 和分子界 2H | 极小迹的计数、指定样本的最小命中数另计 |
| 7 | [Ternary.comparison](../EpsNetsAnalysis/Transversals/Remaining/Comparison.lean)、[RadonGrid.optimum](../EpsNetsAnalysis/Transversals/Remaining/Exact87.lean) | 6,561 次查询，621 个三点迹、216 个四点迹。三元表与完整表的门槛三最优值均为 61。三元表在指定整数样本上实现，该样本对全部实开球最优值为 87 | 一般采样极值 H(135,3) 只得到下界。四点迹的计数属于规定表 |
| 7 | [Deletion.optima](../EpsNetsAnalysis/Transversals/Remaining/Deletion.lean) | 保持原编号依次删 3、8、10，16 至 19 点整数最优值均为 n−5，分数最优值均为 n/3 | 特定样本上的精确值 |
| 7 | [Bands.band、endpoint](../EpsNetsAnalysis/Transversals/Remaining/BandOptima.lean) | 任意 M,t≥3，同一组 Mt 个互异整数点在所有 t≤r≤2t−2 门槛下，针对全部连续开球的整数和分数最优值及右端点比值。用两个整数尺度，独立构造每个遗漏区间，仿射恒等式排除穿过两簇的漏网球 | 第二种坐标实现。原表 54 位和显式 L 属于单独的有限计算 |
| 7 | [Columns.margins、realized](../EpsNetsAnalysis/Transversals/Progress/Columns.lean) | 15 个互异点和 25 个开球、375 个严格余量、实开球迹实现 | 仅为三列五元域表。不外推到任意素数或空球边界 |
| 7 | [Roster.all_pairs](../EpsNetsAnalysis/Transversals/Roster/Exact.lean)、[free_ceiling、exact_near](../EpsNetsAnalysis/Transversals/Roster/Freedom.lean) | 对给定 21 个整数站点判定全部 49 条。误差至多 0.98 时普通球恰实现 45 条。逐坐标误差至多 51 时，即使共用任意高度也至多 45 条。四份应力表的整数等式由内核验证。 | 较大误差时未指定必须失败的四条。任意重新布点仍待研究。分组枚举和一般素数的对称群论证另计。 |
| 7 | [Pairs.five](../EpsNetsAnalysis/Transversals/Pairs/Five.lean)、[connected](../EpsNetsAnalysis/Transversals/Pairs/Connected.lean)、[common_tests](../EpsNetsAnalysis/Transversals/Pairs/Common.lean) | 抽取三点迹、连通性、度约束与共同邻域测试。 | [十六点 68 对界](../../../docs/results.md#r07h)还使用子图枚举和终端排除，见[计算证据](../../../docs/proof-sources.md)。 |
| 10 | [Relay.trace](../EpsNetsAnalysis/Transversals/Relay/Meridian.lean)、[peel](../EpsNetsAnalysis/Transversals/Relay/Budget.lean)、[finite](../EpsNetsAnalysis/Transversals/Relay/Finite.lean) | 带误差的严格二次比较、删点时的双计数与有限关联步骤。 | 三维连续点列、全部删法、固定律与随机访问的完整量词见 [R10Q 至 R10O](../../../docs/results.md#r10q)。 |
| 11 | [GridEntropy.unit_cube_net](../EpsNetsAnalysis/Transversals/Remaining/EntropyUpper.lean)、[sharp_samples](../EpsNetsAnalysis/Transversals/Remaining/SampleBound.lean) | 任意维紧支撑概率的开闭球上界，含边界等号、同列编码、正矩、共享抽样、修补与紧致性。维数至少三时，每个熵预算的匹配下界用互异有限等权点构造。 | 固定密度的极限、任意慢收敛、分离度及整点箱是另行陈述的推论。 |
| 11 | [Marked.net](../EpsNetsAnalysis/Transversals/Marked/Net.lean)、[Darboux.uniform_slab](../EpsNetsAnalysis/Transversals/Darboux/Universal.lean)、[Pencil](../EpsNetsAnalysis/Transversals/Pencil/)、[Scroll](../EpsNetsAnalysis/Transversals/Scroll/) | 有序标记集的有限覆盖、规范化二次式的薄层、两点插值、尺度放大与公共圆处的裁剪、升维。 | 从单轴位数、提升秩或残差假设到这些条件的完整分解与指数分类见 [R11A 至 R11C](../../../docs/results.md#r11a)。 |
| 11 | [Staircase.ruled_table](../EpsNetsAnalysis/Transversals/Staircase/Rulings.lean)、[osculating](../EpsNetsAnalysis/Transversals/Staircase/Jet.lean)、[cubic、quartic](../EpsNetsAnalysis/Transversals/Staircase/Balance.lean)、[混合子式](../EpsNetsAnalysis/Transversals/Staircase/Endpoint.lean) | 给定规范化坐标极限时同步保持有限三次表。检查插值系数、接触阶估计、混合子式及[四次形变](../EpsNetsAnalysis/Transversals/Staircase/Quartic.lean)。 | [R11U、R11P、R11F](../../../docs/results.md#r11u) 的解析分片、有序计数、非阿基米德选尺度与统一拟合在书面证明中。 |
| 11 | [eleven](../EpsNetsAnalysis/Transversals/Staircase/SevenPath.lean)、[修正项](../EpsNetsAnalysis/Transversals/Staircase/Correction.lean)、[no_flat_alternation](../EpsNetsAnalysis/Transversals/Staircase/Weights.lean)、[eighth](../EpsNetsAnalysis/Transversals/Staircase/Eighth.lean) | 十一单项式的两条路径、二次小根与投影误差、四阶差商权重矛盾。给定分块后推导第八个奇异值的中档估计。 | [R11D](../../../docs/results.md#r11d) 的全局分块、微分估计及其它行的上下界构造仍需正文。 |
| 11 | [four_tubes](../EpsNetsAnalysis/Transversals/Staircase/FourTubes.lean)、[three_tubes](../EpsNetsAnalysis/Transversals/Staircase/ThreeTubes.lean)、[正交补](../EpsNetsAnalysis/Transversals/Staircase/Evaluation.lean)、[constant_net](../EpsNetsAnalysis/Transversals/Staircase/Constant.lean) | 对有限非空标号集从仿射乘积求值与低秩逼近到半径 √(30Bσ) 的覆盖。十四维系数空间内至少十个正交方程残差 ≤Dγ²，先取统一常数，再量化样本、方程和正阈值。 | [R11L](../../../docs/results.md#r11l) 要求单位球内数据，系数空间能以范数 ≤B 表示有界仿射因子的乘积。具体球面商范数取 B=2 的验证见正文。 |
| 11 | [singularValues](../EpsNetsAnalysis/Transversals/Staircase/Spectrum.lean)、[spectral_net](../EpsNetsAnalysis/Transversals/Staircase/SpectralBudget.lean)、[log_singular](../EpsNetsAnalysis/Transversals/Staircase/LogMoment.lean) | 右奇异向量的平方能量和反向界，用 Mathlib 实际奇异值。Lean 的下标从 0 开始，对应正文第 15−m 个。按原标号子集上的绝对阈值分配选点，并将对数代价转为所有正阶矩界。 | [R11N、R11J](../../../docs/results.md#r11n) 的单尺度几何界是输入。第二奇异值用对数估计。临界等分的较弱双对数估计单列于 [Critical](../EpsNetsAnalysis/Transversals/Staircase/Critical.lean)。 |
| 11 | [box_pair](../EpsNetsAnalysis/Transversals/Staircase/Secant.lean)、[paired_count](../EpsNetsAnalysis/Transversals/Staircase/Graph.lean)、[power_pair](../EpsNetsAnalysis/Transversals/Staircase/Power.lean) | 两个盒子共用仿射插值，法向舍入、局部边数合计、球心无界时保号、平方距离缩放与远心例子。 | [R11V](../../../docs/results.md#r11v) 的三维半空间浅层图界、VC 打包与抽样修复见正文。 |
| 11 | [three_quarters](../EpsNetsAnalysis/Transversals/Staircase/TopK.lean)、[support_loss](../EpsNetsAnalysis/Transversals/Staircase/Support.lean)、[mean_power](../EpsNetsAnalysis/Transversals/Staircase/MeanPower.lean) | 候选子集的四分之三命中、平行体支撑误差、孤立球帽与两尺度的指数平衡。 | [R11G](../../../docs/results.md#r11g) 的近直线打包、修复概率和整套下界样本的存在性另见正文。 |
| 11 | [Stability](../EpsNetsAnalysis/Transversals/Stability/)、[Blocks](../EpsNetsAnalysis/Transversals/Blocks/)、[Parabola](../EpsNetsAnalysis/Transversals/Parabola/) | 有限迹舍入、对数矩代价及给定概率上界下的一致尾估计，抛物参数的间距和插值步骤。 | 固定密度的等价条件、完整乘积表的最优位数和二进表次项分别见 [R11B 至 R11S](../../../docs/results.md#r11b)。 |
| 12 | [Menu.sharp_menu](../EpsNetsAnalysis/Transversals/Menu/Sharp.lean) | 对所有整数窗口的对偶矩形套数双侧紧阶，常数仅依赖目标比例。 | 圆柱面上的固定比例构造和椭圆的精度条件分开处理。 |
| 12 | [Variance](../EpsNetsAnalysis/Transversals/Variance/)、[Strip.best_error](../EpsNetsAnalysis/Transversals/Strip/Optimal.lean) | 辅助球可行性与分组横截的等价、失败时的不交障碍数，以及九行六列外幂矩阵到秩至多五的误差恰为 1/4。 | 这些结论各有局部假设。跨尺度复用需额外证明。 |
| 12 | [Parallel](../EpsNetsAnalysis/Transversals/Parallel/)、[Priority](../EpsNetsAnalysis/Transversals/Priority/)、[Heights](../EpsNetsAnalysis/Transversals/Heights/)、[Pools](../EpsNetsAnalysis/Transversals/Pools/) | 平行拷贝的比较、前缀圆盘的抽取约束、有限高度冲突、共同标号及局部代价。 | 全部随机、截短和重排结论的支撑与量词见 [R12F 至 R12E](../../../docs/results.md#r12f)。 |
| 17 | [GreedyCap.sharp](../EpsNetsAnalysis/Transversals/Remaining/DistanceGreedy.lean)、[Six.geometry、sharp](../EpsNetsAnalysis/Transversals/Progress/Greedy.lean) | 任意三维距离贪心运行相对两个最优值均至多 6，七点例子对所有平局顺序取等。两次反射、连续归一化、角点插值、区域覆盖和着色分支均在 Lean 中 | 自适应矩形证书与正文的均匀剖分独立，未把原程序的逐层计数当作前提 |
| 17 | [Kissing.spheres、small_budget](../EpsNetsAnalysis/Transversals/Remaining/KissBound.lean)、[exact_number](../EpsNetsAnalysis/Transversals/Remaining/KissTwelve.lean) | 三维单位球上距离至少一的点数最大为十二。证书包括六个勒让德核的平方和、七个一元区间、对跖帽内的两条二阶矩界、十二点取等和贪心方向到可行预算的归约 | 无外部接吻数假设 |
| 17 | [record_interval](../EpsNetsAnalysis/Transversals/Remaining/RecordExtremum.lean)、[Spatial.weighted、records_upper](../EpsNetsAnalysis/Transversals/Remaining/RecordTheorem.lean)、[Samples.envelope](../EpsNetsAnalysis/Transversals/Remaining/LayerConclusion.lean)、[Samples.tent](../EpsNetsAnalysis/Transversals/Remaining/TentConclusion.lean)、[G7](../EpsNetsAnalysis/Transversals/Remaining/LayerG7.lean)、[certified_grids](../EpsNetsAnalysis/Transversals/Remaining/RecordCatalogue.lean) | 已证加权覆盖 qK < 122/25（K ≤ 12）和 33/14 ≤ g₁(ℝ³) ≤ 122/25 的上确界区间。保留测试的微扰、独立细分抽样、删点费用、锚点分解、累计与深度估计、两轮 232 个闭区间上 7,828 个系数的符号、剩余表及导航预算 K≤12 均有证明 | 导航的 4.88 在主工程内完成。一般半空间的 5.99 与凸位置及圆盘的 5.952 另有[独立证明](../full/Proof.lean)。 |
| 17 | [Depth.segment](../EpsNetsAnalysis/Transversals/Depth/Density.lean)、[gap_three、inverted](../EpsNetsAnalysis/Transversals/Depth/Cover.lean)、[heavy_gap](../EpsNetsAnalysis/Transversals/Depth/Heavy.lean) | 以三一致五点完全超图密度至多 38477/50000 为前提，得到闭半空间线段深度 3841/50000 及整数最优为 3 时的间隙上界 138477/50000。六个重标号的上界 2 不使用密度假设。 | 书中更强的三点帽计数与 2.737482979943 以下上界另读正文。固定整数最优的估计不替代全局 4.88。 |
| 19 | [Stars.plane_fixed、plane_limit](../EpsNetsAnalysis/Transversals/Remaining/JointPlane.lean) | 任意互异欧氏平面站点，允许并列。由强制边、局部覆盖、有限交换、叶边匹配、星形族与 Voronoi 分支构图并和所有可行图比较，固定近似比为 19899/12569，统一选参可逼近 68/43 | 较短半径、机器时间与逐例严格小于 408/263 的新算法见正文。Lean 覆盖早期算法的候选表及迭代次数上界 |
| 19 | [Choice.DiskSites.approximation](../EpsNetsAnalysis/Transversals/Remaining/DiskFinal.lean) | Poincaré 圆盘上的输出可行，费用乘三不超过任意可行图费用乘五。证明包括 [带权行动态规划](../EpsNetsAnalysis/Transversals/Remaining/RowOracle.lean)、[整数势替换](../EpsNetsAnalysis/Transversals/Remaining/SinkMoves.lean)、[活跃端点计数](../EpsNetsAnalysis/Transversals/Remaining/PairTotal.lean) 和仿射比较图 | 有理输入的机器时间分析。原 LP 路线保留其单汇点取整与分支合并的条件证明 |
| 19 | [Parametric.one_bounded、full_bounded](../EpsNetsAnalysis/Transversals/Remaining/BoundedReduction.lean) | 多色团到两种有向预算的整数点集构造与双向等价。含四次测试、符号码、整数多项式标签、四平方根链、点对距离互异、近似间隙及点数、维数与坐标界 | 多色团的 W[1] 困难性与机器时间模型 |
| 19 | [CheckRows.row_family、rows_for_split](../EpsNetsAnalysis/Transversals/Remaining/UnboundedRows.lean) | 72 个置换的双向覆盖、三元公式与状态环、极大集可见性、匹配、所有平衡切分上的单位子矩阵和至少 2^(M/19200) 个代表。 | 另有 [Hard.Limited.bounded_family](../EpsNetsAnalysis/Transversals/Proof19/BoundedRows.lean) 的每变量至多十二次构造与 2^(M/24600) 下界，无须外部谱定理。 |
| 附录 A | [LongGap.linear_gap](../EpsNetsAnalysis/Transversals/Remaining/LinearGap.lean) 与 [ratio_bounds](../EpsNetsAnalysis/Transversals/Remaining/GapConstants.lean) | 从任意无自环三正则图和门槛出发，按奇长路径版归约完成填充、有限覆盖、装置、计分、三均匀三正则、单纯性及 Berge 围长证明。对同一系统的实际最优值给出线性规模、整数重量门槛、有理间隙和正底 | 三正则独立集的源间隙困难性和机器计时。第一种构造常数不同 |

## 逐章对照

| 章 | 断言与总稿位置 | 当前范围 | 代表声明 | 核对重点 |
|---|---|---|---|---|
| 1 | [原始强网的对数阶](../../../paper/geometric-transversals/chapters/01-grid.tex#L35) | 核心有对应 | [primal_tight_logarithmic](../EpsNetsAnalysis/TightBounds.lean#L72) | 三维球、轴平行椭圆、两类三角形、相切椭圆和受限球这六个谓词都有上下界。极值定义用 ≥ ε 的阈值。第 9 章的首项常数另计。 |
| 2 | [等半径和曲率](../../../paper/geometric-transversals/chapters/02-unit.tex#L3) | 定理 A 和同半径整数数据已证 | [theorem_A](../EpsNetsAnalysis/Transversals/Congruent/TheoremA.lean)、[integer_grid](../EpsNetsAnalysis/Transversals/Congruent/Bits.lean) | 正曲率凸体、一般 $\ell_p$ 球和有限半径数的加强版另计。 |
| 3 | [浅切与联合界](../../../paper/geometric-transversals/chapters/03-shallow.tex#L81)、[补充1](../../../paper/geometric-transversals/chapters/03-shallow.tex#L140) | 整数球、联合估计、同时门槛、S3 和 S4 已证 | [integer_grid](../EpsNetsAnalysis/Transversals/Short/Real.lean)、[joint_balls](../EpsNetsAnalysis/Transversals/Grid/Joint.lean)、[simultaneous](../EpsNetsAnalysis/Transversals/Grid/Omit.lean)、[halfspaces 和 shallow_half](../EpsNetsAnalysis/Transversals/Shallow/Halfspace.lean) | 对格深 $d$ 的全部标号和查询，坐标及平方半径的绝对值至多 $2^{64(d+1)^2}$，严格裕量见 signed_test。三点遗漏中更精细的常数另计。 |
| 4 | [三次曲线和椭圆的局部实现](../../../paper/geometric-transversals/chapters/04-cubic.tex#L124)、[转置与包络](../../../paper/geometric-transversals/chapters/04-cubic.tex#L139) | 三次包络两侧和局部几何实现已证 | [envelope](../EpsNetsAnalysis/Transversals/FullCubic/Changes.lean)、[cubic_hypographs_embed_in_almost_circular_ellipses](../EpsNetsAnalysis/FatEllipsesUnconditional.lean#L825)、[cubic_envelope](../EpsNetsAnalysis/TwoB/Envelopes.lean#L126)、[ellipse_union](../EpsNetsAnalysis/TwoB/Radial.lean#L234) | 可核对近圆实现、全实轴三次下包络的最坏换名数 Θ(nα(n))、上包络重合点及椭圆并边界暴露点的下界。第 5 章的全局对偶上界另有直接证明。 |
| 5 | [固定轴比与区间的原始强网](../../../paper/geometric-transversals/chapters/05-bucket.tex#L3) | 核心有对应 | [exact_order](../EpsNetsAnalysis/TwoB/Maximum.lean#L85)、[sharp_bucket](../EpsNetsAnalysis/TwoB/Sharp.lean#L53)、[net_window_steps](../EpsNetsAnalysis/TwoB/BucketNet.lean#L92) | 单轴比 Θ(R)，正宽固定区间 Θ(Rα(R))。另有混合开闭上界、严格内点下界和按二进区间个数计算的开销。 |
| 5 | [同一族的对偶强网](../../../paper/geometric-transversals/chapters/05-bucket.tex#L3) | 主定理已证 | [sharp_dual 和 dual_order](../EpsNetsAnalysis/Transversals/Dual/Maximum.lean)、[Simple.net](../EpsNetsAnalysis/Transversals/Thin/Net.lean) | 严格正宽区间、混合边界、最坏值取到，阶为 R ln(2+α(R))。上界以遗传二元迹计数和反复抽样直接证明。 |
| 5 | [同一族的弱网](../../../paper/geometric-transversals/chapters/05-bucket.tex#L3) | 主定理已证 | [sharp_weak 和 weak_order](../EpsNetsAnalysis/Transversals/Weak/Maximum.lean) | 证明严格轴比区间的最坏最小值取到，对混合开闭边界同时成立。若 2ʲl ≤ h < 2ʲ⁺¹l，界为 ⌊R⌋ 至 625(j+1)⌊R⌋。 |
| 6 | [矩形分数刺穿与加权弱网](../../../paper/geometric-transversals/chapters/06-rectangles.tex#L3)、[跨尺度计数](../../../paper/geometric-transversals/chapters/06-rectangles.tex#L105)、[分数解取整](../../../paper/geometric-transversals/chapters/06-rectangles.tex#L168) | 主定理已证 | [chapter_six](../EpsNetsAnalysis/Transversals/ChapterSix.lean)、[W7](../EpsNetsAnalysis/Transversals/W7Rate.lean) | 分数刺穿、整数刺穿、有限权重弱网与任意参数 W7。 |
| 7 | [十一点普遍上界与有限证书](../../../paper/geometric-transversals/chapters/07-eleven.tex#L7)、[十点构型](../../../paper/geometric-transversals/chapters/07-eleven.tex#L33)、[四维命题](../../../paper/geometric-transversals/chapters/07-eleven.tex#L80)、[直接证明](../../../paper/geometric-transversals/chapters/07-eleven.tex#L163) | 主结论已证 | [critical_three_ball_proof](../../critical/HuaKongLean/Campaigns/Ball3DEpsNet/Lemmas/FrontierBreakthroughs.lean#L273)、[convex_obstruction、exact_values、H_exact](../EpsNetsAnalysis/Transversals/Remaining/ElevenTheorem.lean)、[three_point_lower_bound](../EpsNetsAnalysis/ThreePointWitness.lean#L183)、[fractional_optimum](../EpsNetsAnalysis/NineteenExact.lean#L159) | 六点起的上界及九、十点的等式见独立的 critical 工程。正文通过限制十点球迹给出 6 至 10 点的下界。[整数复算](../../../paper/geometric-transversals/checks/verify_small_traces.py)使用 71 个球迹，Lean 十点证书使用 54 个。十一点命题已在 Lean 内证明。直接公式只使用反驳所需的初始子句，几何推导与归结均经内核检查。16 至 19 的指定样本结果仍与全局极值区分。 |
| 8 | [固定阈值下的遗漏数](../../../paper/geometric-transversals/chapters/08-fixed.tex#L3) | 固定门槛主定理已证 | [fixed_thresholds](../EpsNetsAnalysis/Transversals/Omit/Fixed.lean)、[Carries.three](../EpsNetsAnalysis/Transversals/Omit/Corner.lean) | 四个范围族的双侧同阶，三点门槛的精确取整上界。增长门槛时的置换位路径和其他加强构造另计。 |
| 9 | [精确首项与阈值曲线](../../../paper/geometric-transversals/chapters/09-switch.tex#L3)、[交换表](../../../paper/geometric-transversals/chapters/09-switch.tex#L27)、[同时成立](../../../paper/geometric-transversals/chapters/09-switch.tex#L143)、[临界上界](../../../paper/geometric-transversals/chapters/09-switch.tex#L208) | 首项、阈值曲线与同时门槛已证 | [threshold_profile](../EpsNetsAnalysis/Transversals/Profile/Threshold.lean)、[common_sample](../EpsNetsAnalysis/Transversals/Profile/Threshold.lean)、[范围族](../EpsNetsAnalysis/Transversals/Profile/Family.lean) | 任意维半空间、球、含原点的单位球及平面两轴相切椭圆均有接口。下界采用等价的多项式构造。 |
| 10 | [四维固定序列和固定概率律](../../../paper/geometric-transversals/chapters/10-four.tex#L1)、[补充1](../../../paper/geometric-transversals/chapters/10-exchanges.tex#L4) | 四维主定理和三维固定样本的多对数门槛已证 | [fixed_sequence](../EpsNetsAnalysis/Transversals/Addresses/Fixed.lean)、[fixed_law](../EpsNetsAnalysis/Transversals/DigitalLaw/Sampling.lean) | 任意起点、正奇步长、统一坐标位数上界、固定无原子律下几乎必然的全阈值结论。[三维球和相切椭圆](../EpsNetsAnalysis/Transversals/Exchange/Polylog.lean)有预先固定幂次的多对数门槛结论。任意连续块再删点的加强版只有部分对应，五维补充的显式常数另计。 |
| 11 | [精度、熵和分离](../../../paper/geometric-transversals/chapters/11-precision.tex#L3)、[补充1](../../../paper/geometric-transversals/chapters/11-entropy.tex#L9) | 位数主定理已证 | [upper_either、bits](../EpsNetsAnalysis/Transversals/Precision/Bits.lean) | 平面椭圆和抛物柱面上的球有 N、R、B 联合界。只限数据或只限查询均有上界，同时限两侧仍有匹配下界。熵与分离补充另计。 |
| 12 | [多个尺度需要多少份样本](../../../paper/geometric-transversals/chapters/12-samples.tex#L65)、[补充1](../../../paper/geometric-transversals/chapters/12-separation.tex#L4) | 矩形对偶命题、积分主定理和精度推论已证 | [sharp_menu](../EpsNetsAnalysis/Transversals/Menu/Sharp.lean)、[integral](../EpsNetsAnalysis/Transversals/Saving/Bill.lean)、[precision、divergence](../EpsNetsAnalysis/Transversals/Multi/Precision.lean) | 对偶矩形任意整数窗口的套数紧阶。椭圆和抛物柱面球在多项式位数下的套数发散。去除对数跨度假设、自由三维球及椭圆和柱面球的套数精确阶另计。 |
| 13 | [四维富面与内接多胞体](../../../paper/geometric-transversals/chapters/13-facets.tex#L4)、[补充1](../../../paper/geometric-transversals/chapters/13-facets.tex#L22) | 富面、整数构造与首项已证 | [tetra](../EpsNetsAnalysis/Transversals/Treetop/Tetra.lean)、 [unconditional_convexHull_4d_rich_facets](../EpsNetsAnalysis/Polytope4DEuler.lean#L2084)、[Inscribed](../EpsNetsAnalysis/BranchInscribed.lean#L35)、[facet_transversal](../EpsNetsAnalysis/BranchInscribed.lean#L167) | 两条富面不等式、任意充分大的指定点数、对数位长和独立数上界的首项系数一均有对应。四维极大真支撑面的等价已证。 |
| 14 | [无单纯形面的高维构造](../../../paper/geometric-transversals/chapters/14-polytopes.tex#L1) | 无单纯形刻面主定理已证 | [no_simplex](../EpsNetsAnalysis/Transversals/NoSimplex/Main.lean) | 任意 d ≥ 6、ε > 0 的实坐标存在性，每个刻面至少 d+1 个顶点，横截比例至少 1−ε。允许单纯形刻面的多项式速率另计。 |
| 15 | [欧氏和双曲严格导航](../../../paper/geometric-transversals/chapters/15-geometry.tex#L20)、[补充1](../../../paper/geometric-transversals/chapters/15-geometry.tex#L152)、[补充2](../../../paper/geometric-transversals/chapters/15-geometry.tex#L343) | 欧氏扫掠与多层矩曲线、双曲平面、通用嵌入和四维起无界性已证 | [Sweep](../EpsNetsAnalysis/Transversals/Navigation/Sweep.lean)、[sharp_circle](../EpsNetsAnalysis/Transversals/Circle/Sharp.lean)、[plane_both](../EpsNetsAnalysis/Transversals/Clones/Supremum.lean)、[large_gap](../EpsNetsAnalysis/Transversals/Orbit/Limits.lean)、[plane](../EpsNetsAnalysis/Transversals/Hyperbolic/Plane.lean)、[embedding](../EpsNetsAnalysis/Transversals/Hyperbolic/Embedding.lean)、[unbounded_high](../EpsNetsAnalysis/Transversals/Torus/Fourth.lean) | 薄环二阶值严格修正，多层二阶值加强。三维常数和文献算法时间另计。 |
| 16 | [跨源共享与整数间隙首项](../../../paper/geometric-transversals/chapters/16-limit.tex#L4) | 主定理及全参数同阶界已证 | [common 和 unrestricted](../EpsNetsAnalysis/Transversals/Result16/Statement.lean)、[uniform_both](../EpsNetsAnalysis/Transversals/Window16/Limit.lean)、[joint](../EpsNetsAnalysis/Transversals/Result16/Joint.lean)、[indexed](../EpsNetsAnalysis/Transversals/Budget16/Indexed.lean) | 单源分数预算、实际吻数和点数共用一个误差门槛。三项下界在同一组整数站点成立，坐标绝对值至多 N^285。 |
| 17 | [三维深度与抽样](../../../paper/geometric-transversals/chapters/17-depth.tex#L98)、[补充1](../../../paper/geometric-transversals/chapters/17-record.tex#L4) | 小值定理、上确界区间与深度界已证 | [small_value](../EpsNetsAnalysis/Transversals/Energy/Small.lean)、[simultaneous](../EpsNetsAnalysis/Transversals/Cluster/Limit.lean)、[integer](../EpsNetsAnalysis/Transversals/ClusterBits/Integer.lean) | 一般上确界位于 [33/14, 122/25]。28 点受限构造族的上确界等于 33/14。整数最优等于 3 的 2.76954 上界保留密度前提。 |
| 18 | [SoS 优化与预算反驳](../../../paper/geometric-transversals/chapters/18-rank.tex#L5)、[补充1](../../../paper/geometric-transversals/chapters/18-rank.tex#L141) | 主定理已证 | [rank_complete](../EpsNetsAnalysis/Transversals/RankUpper/Sharp.lean)、[fixed_gap](../EpsNetsAnalysis/Transversals/Slots/Gap.lean)、[in_all_dimensions](../EpsNetsAnalysis/Transversals/Seven/Degree.lean)、[refute](../EpsNetsAnalysis/Transversals/Rank/Budget.lean) | 两种子句模式、双参数阶数、显式预算和所有维数的欧氏实例。 |
| 19 | [判定、归约与近似](../../../paper/geometric-transversals/chapters/19-hardness.tex#L140)、[补充1](../../../paper/geometric-transversals/chapters/19-extensions.tex#L2)、[补充2](../../../paper/geometric-transversals/chapters/19-extensions.tex#L28) | 超图精确值、平面近似、有向间隙、端口费用和双曲归约已证 | [plane](../EpsNetsAnalysis/Transversals/NetGraph/Bounds.lean)、[exact_cost](../EpsNetsAnalysis/Transversals/Lattice/Layout.lean)、[exact_lp](../EpsNetsAnalysis/Transversals/Lattice/ProgramUpper.lean)、[uniform](../EpsNetsAnalysis/Transversals/GridLift/Uniform.lean)、[piecewise](../EpsNetsAnalysis/Transversals/UniformCover/Values.lean)、[gap_limit](../EpsNetsAnalysis/Transversals/UniformCover/Limit.lean) | 欧氏平面 68/43 加任意正误差、双曲平面 5/3 均允许距离并列。变维有向归约和代表下界见上。固定欧氏维数的常数阶判定要求显式预算。双曲三维两种预算和无平局有理编码已证。平面无向归约逐行逐列条件的几何实例化见正文。两项经典源问题的 NP 完全性及机器计时另计。 |
| 附录 A | [奇偶约束与分裂割](../../../paper/geometric-transversals/chapters/20-parity.tex#L21) | 分裂、检测、恢复及固定围长归约已证 | [split_box](../EpsNetsAnalysis/Transversals/Parity/Rounds.lean)、[rank_local](../EpsNetsAnalysis/Transversals/Parity/Invariant.lean)、[detection](../EpsNetsAnalysis/Transversals/Probability/Detect.lean)、[no_recovery](../EpsNetsAnalysis/Transversals/Probability/Recovery.lean) | 固定围长的源困难性另计。低次投影与完整恢复均以独立条件边为前提。 |

[附录 B](../../../paper/geometric-transversals/chapters/checks.tex)的独立计算与证书另行核对。[附录 C](../../../paper/geometric-transversals/chapters/formal.tex)中原有的 123 项查询单列于 [ResearchChecks.lean](../../../paper/geometric-transversals/checks/ResearchChecks.lean)。扩展清单单独重放。附录 D 是来源索引。

## 复核

在 lean/analysis 下使用项目锁定的 Lean 4.36.0 与 Mathlib。

    lake build EpsNetsAnalysis.Transversals.All
    lake env lean checks/Transversals.lean

在 Windows 下还可以运行 [lean/check.ps1](../../check.ps1)，它会同时复核原有的基础层和实数分析层。本次扩展清单含 10,693 条公理查询，逐项核对公开定理、辅助引理、条件式和含证明的构造定义。条数不代表论文结论数。检查脚本允许的公理仅为 propext、Classical.choice 和 Quot.sound。

若新增模块，应把它导入 [All.lean](../EpsNetsAnalysis/Transversals/All.lean)，在 [Transversals.lean](Transversals.lean) 中补入公开定理的公理查询，并同步记录正文结论所需的前提。分篇的冻结核验清单单独维护。
