# Geometric Transversals across Scales 的 Lean 4 证明对照

2026 年 12 月 13 日 · [总稿](../../../paper/geometric-transversals/geometric-transversals.tex) · [新增证明入口](../EpsNetsAnalysis/Transversals/All.lean) · [类型和公理查询](Transversals.lean)

当前核验范围按具体断言划分。正文第 5 章的原始强网、对偶强网和弱网分列。下文记 $R=1/\varepsilon$，整数门槛处记 $R=N/r$。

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

真实范围族的浅迹估计及一致相对误差上界已接入，见下文第 9 章的一致上界。匹配下界目前有以下两项有限表结论。

- [identity_layers](../EpsNetsAnalysis/Transversals/SwitchLine/Layers.lean) 构造一张 $m^\ell$ 个状态、路径长度至多 $\ell m$ 的表。给定窗口条件，[progress.succ](../EpsNetsAnalysis/Transversals/SwitchLine/Iterate.lean) 逐层传递截断尾和及实际分数。[progress.homogeneous](../EpsNetsAnalysis/Transversals/SwitchLine/Profit.lean) 假定输入律满足 uniform、报酬满足 Ready、状态非空且 $\ell\ge(\varepsilon\varepsilon^m)^{-1}$，给出扣除启动层数后的期望增益。Ready 对正期望参数要求存在合适的窗口和速率。
- [Stage.forall_marks](../EpsNetsAnalysis/Transversals/Switch/Guarantee.lean) 在指数矩、长度与参数不等式成立时，同时为所有标记及有限报酬族选出一个实现。这里的指数矩要对每个指定报酬单独验证。

**TODO** 对稠密和稀疏参数分别给出窗口、速率和指数矩，将表接入几何实现，补齐下界的参数极限与多阈值构造。目前未由这些有限表定理推出完整的 $F(1/R)\sim bR\ln R$。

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

## 第 19 章的完全一致超图

UniformCover 对任意有限变量类型作逐行求和证明。若 2 ≤ k < v，整数值 v−k+1，LP 为 v/k，SA₂ 为 kv/(k²−k+1)，SDP₁ 为该数与 (v−1)/(k−1) 的最大值。piecewise 给出在 v = k²−k+1 的分段式，one_edge 覆盖 v = k，graph 覆盖 k = 2，gap_limit 给出固定 k 的极限 k−1。正半定条件是加入常数行列的一阶矩矩阵。下界没有把各变量强制设成相同。Moment.embed_sa 与 embed_psd 在新增变量上补零，并保持目标和约束。在嵌入的受限面上使用这些值时，必须另外核实没有遗留覆盖条件。

## 第 15 章的严格覆盖与松弛

第 15 章的平面上界和达到上确界的序列分别证明。Navigation 用源点平移后的向量定义严格覆盖，最小值由有限性及紧性取到。Sweep 每次取未覆盖的最近点，归一化后两两相隔至少 1，等号强制等长。Circle 对一般有限点集给出平面接吻数 6 和等号的最短半径正六边形。等长情形的极限 4/3 通过实向量的角参数、周期求和与正多边形得到。Halfplane 在二维实内积空间直接证明线性阈值覆盖的上界 2，包含最优值为 3 的例外分析。

薄环用原始 2m 个变量。Clones 对每个 m ≥ 2 给出有理坐标和严格距离裕量，整数值 2，LP 值 (m+1)/m。完整 SA₂ 与再要求一阶矩阵半正定的 SDP₁ 同为 2m(m²−2)/(2m³−4m²+3m−2)。下界对原始约束逐组求和，上界用保留全部列的两块矩阵。m = 3 时值为 42/25，严格小于合并相同列得到的 12/7。两者对每个 m > 2 都不同。对每个 ρ > 1，在最大与最小半径之比小于 ρ 的配置上，LP 和 SDP₁ 两种间隙的上确界都为 2。

多层模型的所有层都保留。Orbit 的平移矩曲线在 2r 维同时控制任意层间的比较，交叉测试的符号由整数多项式在整数处的值与 1/2 比较得到。形式证明先做严格实实现，再用开性和有理稠密性。dimensions 对所有 r ≥ 1、m ≥ 2r 给出有理点、整数值、LP 值和间隙。four 给出四维全部 m ≥ 4 的同一配置和 SA₂、SDP₁ 精确值。semidefinite 进一步覆盖 r ≥ 2、m ≥ 2r+1。令 k=m−r+1，精确值为 k(m+1)/(k²−k+1)，最坏间隙至少 r+1，见 large_gap。

Hyperbolic.Model 证明 Lorentz 双曲面上下坐标与 Poincaré 单位球之间的双向变换、严格比较和自覆盖。Klein 把任意源点的覆盖写成半空间，且直接给出用于命中上界的对偶版本。Scale 以一个公共有理因子转移所有欧氏比较，保持等距时的未覆盖。Plane 的两个 IsLUB 同时处理有理原点实例和任意实源点。Exterior 的 unbounded 给出任意多个只能自覆盖的有理点。

Hyperbolic.Embedding 允许输入为实坐标且落在门限上，返回双曲面有理坐标、一个额外候选、完整的交叉覆盖表、每个目标仅自覆盖和费用界。Torus.Fourth 用有理 Clifford 环面与双树的同一关联，在四维直接构造无额外候选的有理双曲实例。目标集只保留度数至少 r 的查询，所有候选均保留。证明层内相互覆盖、整数值至少 (m+2)4ᵐ/2 和 LP 至多 (m+2)4ᵐ/r，m = 3r−5。对每个 d ≥ 4，有理和实实例的间隙集合都无上界。二维算法的外部时间界与三维的常数界须分别核验。

## 第 17 章的二阶矩与三维证书

[小分数值定理](../EpsNetsAnalysis/Transversals/Energy/Small.lean) 对一般有限维实内积空间的同一组候选和需求，证明当 $d\ge2$ 且 $W<d/(d-1)$ 时，整数最优值至多 $d$。证明改变了原稿的体积论证。[Balance.improve](../EpsNetsAnalysis/Transversals/Energy/Increase.lean) 从至多 $d+1$ 个点上的最大零重心二阶矩构造更大的二阶矩。[Common.center](../EpsNetsAnalysis/Transversals/Energy/Helly.lean) 和 [boundary](../EpsNetsAnalysis/Transversals/Energy/Boundary.lean) 将分离和 Helly 交点转回至多 $d$ 个选择。

[Cluster.simultaneous](../EpsNetsAnalysis/Transversals/Cluster/Limit.lean) 对每个 $m\ge1$ 同时给出欧氏三维有理点与双曲三维配置。严格覆盖完全相同，非源点数 $82m+1$，整数最优值为 3，分数最优值为 $28m/(22m-1)$，间隙趋于 $33/14$。[Cluster.integer](../EpsNetsAnalysis/Transversals/ClusterBits/Integer.lean) 另给出同样最优值的整数坐标，绝对值至多 $Cm^5$，常数与 $m$ 无关。

[数据](../EpsNetsAnalysis/Transversals/Cluster/Data.lean) 来自 [28 点证书](../../../experiments/verify_egsw28_all_m.py) 的 54 条切圆与零起序号 333 的一条普通圆。保留普通圆的严格迹为 4、5、6、17。[有限核验](../EpsNetsAnalysis/Transversals/Cluster/Certificate.lean) 与 [系数](../EpsNetsAnalysis/Transversals/Cluster/Coefficients.lean) 由内核直接归约。任意 $m$ 的点对、列分离、分数上下界、接触点裕量和取整另有一般证明，无需信任脚本输出。

## 第 18 章的层数与预算

[模型](../EpsNetsAnalysis/Transversals/Rank/Model.lean)中一个赋值就是选中变量的有限集。函数全定义于布尔立方体，[Low](../EpsNetsAnalysis/Transversals/Rank/Cube.lean) 是由次数不超过给定值的无平方因子单项式张成的空间。平方时按点乘，因而布尔约化自动成立。函数式可在任意阶上取值，但只有不超过 $2t$ 的矩参与约束。优化、显式预算和是否加入截断子句是三个独立选项。[level_spec](../EpsNetsAnalysis/Transversals/Rank/Level.lean) 保证首个精确层数存在，精确表示每个可行函数式的目标都不低于整数最优值。[attained](../EpsNetsAnalysis/Transversals/Rank/Value.lean) 给出取等的点质量。

- [G12–G13](../EpsNetsAnalysis/Transversals/Slots/Gap.lean) 对任意有限维非平凡实内积空间，每个固定正层数的上确界等于 LP 的上确界。用整数上取整逼近任意实权，按射线复制，保留原需求，允许新需求变弱。批次互不相交，抽取一个批次子集后每个变量至多依赖一个批次位，因此只需一元插值。每个下界由真概率律给出。[整数见证](../EpsNetsAnalysis/Transversals/Seven/Degree.lean) 对每个 $d\ge2$、每个 $n\ge7$ 均成立，最优值为 3、LP 为 $7/3$，且 $n\le455t^2$。336 点和 1,820 点还分别核对了第 3 层与第 6 层的精确有理成本或严格成本界。
- [G14–G15](../EpsNetsAnalysis/Transversals/RankUpper/Sharp.lean) 给出层数不超过 $2068\sqrt{nk}$ 的统一上界。以第二类 Chebyshev 多项式代替第一类平方商，通过端点和内点最小值剥去非负因子，全程保留次数上限。[budget_exact 和 refute](../EpsNetsAnalysis/Transversals/Rank/Budget.lean) 给出 $B+2$ 层的精确性与 $B<k$ 时 $B+1$ 层的反驳。
- G16–G18 的 [rank_complete](../EpsNetsAnalysis/Transversals/RankUpper/Sharp.lean) 联结 [worst](../EpsNetsAnalysis/Transversals/Rank/Symmetric.lean)、[Nodes.lower](../EpsNetsAnalysis/Transversals/Rank/Threshold.lean) 与 [lower](../EpsNetsAnalysis/Transversals/Nodes/Lower.lean)。对 $2\le k\le n$，最坏首个精确层数由对称实例取到，处于 $\min(\sqrt{nk},n-k+1)$ 的 $1/131072$ 倍至 $2068$ 倍之间。平方形式消去实数开方。$k=1$ 时首层精确，加入或不加入截断子句均成立。

## 逐章对照

| 章 | 断言与总稿位置 | 当前范围 | 代表声明 | 核对重点 |
|---|---|---|---|---|
| 1 | [原始强网的对数阶](../../../paper/geometric-transversals/chapters/01-grid.tex#L35) | 核心有对应 | [primal_tight_logarithmic](../EpsNetsAnalysis/TightBounds.lean#L72) | 三维球、轴平行椭圆、两类三角形、相切椭圆和受限球这六个谓词都有上下界。极值定义用 ≥ ε 的阈值。第 9 章的首项常数另计。 |
| 2 | [等半径和曲率](../../../paper/geometric-transversals/chapters/02-unit.tex#L3) | 定理 A 和同半径整数数据已证 | [theorem_A](../EpsNetsAnalysis/Transversals/Congruent/TheoremA.lean)、[integer_grid](../EpsNetsAnalysis/Transversals/Congruent/Bits.lean) | 正曲率凸体、一般 $\ell_p$ 球和有限半径数的加强版另计。 |
| 3 | [浅切与联合界](../../../paper/geometric-transversals/chapters/03-shallow.tex#L81)、[补充1](../../../paper/geometric-transversals/chapters/03-shallow.tex#L103) | 整数球、联合估计、同时门槛、S3 和 S4 已证 | [integer_grid](../EpsNetsAnalysis/Transversals/Short/Real.lean)、[joint_balls](../EpsNetsAnalysis/Transversals/Grid/Joint.lean)、[simultaneous](../EpsNetsAnalysis/Transversals/Grid/Omit.lean)、[halfspaces 和 shallow_half](../EpsNetsAnalysis/Transversals/Shallow/Halfspace.lean) | 对格深 $d$ 的全部标号和查询，坐标及平方半径的绝对值至多 $2^{64(d+1)^2}$，严格裕量见 signed_test。三点遗漏中更精细的常数另计。 |
| 4 | [三次曲线和椭圆的局部实现](../../../paper/geometric-transversals/chapters/04-cubic.tex#L99)、[补充1](../../../paper/geometric-transversals/chapters/04-cubic.tex#L114) | 核心有对应 | [cubic_hypographs_embed_in_almost_circular_ellipses](../EpsNetsAnalysis/FatEllipsesUnconditional.lean#L825)、[cubic_envelope](../EpsNetsAnalysis/TwoB/Envelopes.lean#L126)、[ellipse_union](../EpsNetsAnalysis/TwoB/Radial.lean#L234) | 可核对近圆实现、上包络重合点及椭圆并边界暴露点的下界。第 5 章的全局对偶上界另有直接证明。 |
| 5 | [固定轴比与区间的原始强网](../../../paper/geometric-transversals/chapters/05-bucket.tex#L1) | 核心有对应 | [exact_order](../EpsNetsAnalysis/TwoB/Maximum.lean#L85)、[sharp_bucket](../EpsNetsAnalysis/TwoB/Sharp.lean#L53)、[net_window_steps](../EpsNetsAnalysis/TwoB/BucketNet.lean#L92) | 单轴比 Θ(R)，正宽固定区间 Θ(Rα(R))。另有混合开闭上界、严格内点下界和按二进区间个数计算的开销。 |
| 5 | [同一族的对偶强网](../../../paper/geometric-transversals/chapters/05-bucket.tex#L1) | 主定理已证 | [sharp_dual 和 dual_order](../EpsNetsAnalysis/Transversals/Dual/Maximum.lean)、[Simple.net](../EpsNetsAnalysis/Transversals/Thin/Net.lean) | 严格正宽区间、混合边界、最坏值取到，阶为 R ln(2+α(R))。上界以遗传二元迹计数和反复抽样直接证明。 |
| 5 | [同一族的弱网](../../../paper/geometric-transversals/chapters/05-bucket.tex#L1) | 主定理已证 | [sharp_weak 和 weak_order](../EpsNetsAnalysis/Transversals/Weak/Maximum.lean) | 证明严格轴比区间的最坏最小值取到，对混合开闭边界同时成立。若 2ʲl ≤ h < 2ʲ⁺¹l，界为 ⌊R⌋ 至 625(j+1)⌊R⌋。 |
| 6 | [矩形分数刺穿与加权弱网](../../../paper/geometric-transversals/chapters/06-rectangles.tex#L3)、[补充1](../../../paper/geometric-transversals/chapters/06-rectangles.tex#L148) | 主定理已证 | [chapter_six](../EpsNetsAnalysis/Transversals/ChapterSix.lean)、[W7](../EpsNetsAnalysis/Transversals/W7Rate.lean) | 分数刺穿、整数刺穿、有限权重弱网与任意参数 W7。 |
| 7 | [十一点普遍上界与有限证书](../../../paper/geometric-transversals/chapters/07-eleven.tex#L7)、[补充1](../../../paper/geometric-transversals/chapters/07-eleven.tex#L43)、[补充2](../../../paper/geometric-transversals/chapters/07-eleven.tex#L109) | 部分 | [eleven_twelve](../EpsNetsAnalysis/ThresholdExamples.lean#L97)、[three_point_lower_bound](../EpsNetsAnalysis/ThreePointWitness.lean#L183)、[fractional_optimum](../EpsNetsAnalysis/NineteenExact.lean#L159) | 5 ≤ n ≤ 15 的存在性下界给出 Hₙ ≥ n−4。要得 11 至 15 的等式还需对所有配置的上界。四维十一点自由四元集的枚举与完备性未见 Lean 证明。 |
| 8 | [固定阈值下的遗漏数](../../../paper/geometric-transversals/chapters/08-fixed.tex#L3) | 固定门槛主定理已证 | [fixed_thresholds](../EpsNetsAnalysis/Transversals/Omit/Fixed.lean)、[Carries.three](../EpsNetsAnalysis/Transversals/Omit/Corner.lean) | 四个范围族的双侧同阶，三点门槛的精确取整上界。增长门槛时的置换位路径和其他加强构造另计。 |
| 9 | [精确首项与阈值曲线](../../../paper/geometric-transversals/chapters/09-switch.tex#L3)、[补充1](../../../paper/geometric-transversals/chapters/09-switch.tex#L143) | 一致上界已证，开关表有条件增益 | [uniform](../EpsNetsAnalysis/Transversals/Profile/Limit.lean)、[upper_profile](../EpsNetsAnalysis/Transversals/Profile/Upper.lean)、[identity_layers](../EpsNetsAnalysis/Transversals/SwitchLine/Layers.lean)、[switch_net](../EpsNetsAnalysis/SwitchNet.lean) | 匹配下界的稠密和稀疏随机置换表、任意维与同时门槛构造另计。 |
| 10 | [四维固定序列和固定概率律](../../../paper/geometric-transversals/chapters/10-four.tex#L1)、[补充1](../../../paper/geometric-transversals/chapters/10-exchanges.tex#L4) | 部分 | [simultaneous_scales](../EpsNetsAnalysis/CommonScales.lean#L135)、[doubling_scales](../EpsNetsAnalysis/DoublingScales.lean#L128)、[prefix_units](../EpsNetsAnalysis/PrefixSwitch.lean#L224) | 有限层、多尺度和前缀实现可用。未定位一条有界有理无限序列同时覆盖每个奇步长等差子列、长度和阈值，或固定无原子分布的几乎必然版本。 |
| 11 | [精度、熵和分离](../../../paper/geometric-transversals/chapters/11-precision.tex#L1)、[补充1](../../../paper/geometric-transversals/chapters/11-entropy.tex#L9) | 部分 | [rational_hard](../EpsNetsAnalysis/RationalWitness.lean#L77) | 已有带坐标和查询系数预算的有理困难见证。未定位 N、R、B 联合变化下含位数截断的双边最优阶。 |
| 12 | [多个尺度需要多少份样本](../../../paper/geometric-transversals/chapters/12-samples.tex#L53)、[补充1](../../../paper/geometric-transversals/chapters/12-separation.tex#L4) | 部分 | [missing_scale](../EpsNetsAnalysis/MissingScale.lean#L80)、[simultaneous_scales](../EpsNetsAnalysis/CommonScales.lean#L135) | missing_scale 对满足 Internal 的有限系统控制 certSize。总稿涉及真实几何测试的积分上界和样本数发散，仍需连接假设和结论。 |
| 13 | [四维富面与内接多胞体](../../../paper/geometric-transversals/chapters/13-facets.tex#L4)、[补充1](../../../paper/geometric-transversals/chapters/13-facets.tex#L22) | 核心有对应 | [unconditional_convexHull_4d_rich_facets](../EpsNetsAnalysis/Polytope4DEuler.lean#L2084)、[Inscribed](../EpsNetsAnalysis/BranchInscribed.lean#L35)、[facet_transversal](../EpsNetsAnalysis/BranchInscribed.lean#L167) | 富面两条计数不等式和任意精度下内接单纯四维多胞体的横截比例趋近 1 均有实质证明。指定任意充分大的 n、O(log n) 位整数点与尖锐速率尚缺同强度定理。 |
| 14 | [无单纯形面的高维构造](../../../paper/geometric-transversals/chapters/14-polytopes.tex#L1) | 未见对应主定理 | — | 缺每个固定 d ≥ 6、每个 ε > 0、每个刻面至少 d+1 个顶点且横截比例至少 1−ε 的存在性证明。第 13 章的单纯构造不满足此要求。 |
| 15 | [欧氏和双曲严格导航](../../../paper/geometric-transversals/chapters/15-geometry.tex#L20)、[补充1](../../../paper/geometric-transversals/chapters/15-geometry.tex#L152)、[补充2](../../../paper/geometric-transversals/chapters/15-geometry.tex#L343) | 欧氏扫掠与多层矩曲线、双曲平面、通用嵌入和四维起无界性已证 | [Sweep](../EpsNetsAnalysis/Transversals/Navigation/Sweep.lean)、[sharp_circle](../EpsNetsAnalysis/Transversals/Circle/Sharp.lean)、[plane_both](../EpsNetsAnalysis/Transversals/Clones/Supremum.lean)、[large_gap](../EpsNetsAnalysis/Transversals/Orbit/Limits.lean)、[plane](../EpsNetsAnalysis/Transversals/Hyperbolic/Plane.lean)、[embedding](../EpsNetsAnalysis/Transversals/Hyperbolic/Embedding.lean)、[unbounded_high](../EpsNetsAnalysis/Transversals/Torus/Fourth.lean) | 薄环二阶值严格修正，多层二阶值加强。三维常数和文献算法时间另计。 |
| 16 | [跨源共享与积分间隙首项](../../../paper/geometric-transversals/chapters/16-limit.tex#L4) | 未见对应主定理 | — | 未定位单源、全有向和无向三个模型的首项与参数一致性。 |
| 17 | [三维深度与抽样](../../../paper/geometric-transversals/chapters/17-depth.tex#L98)、[补充1](../../../paper/geometric-transversals/chapters/17-record.tex#L4) | 小值定理与 33/14 全参数下界已证 | [small_value](../EpsNetsAnalysis/Transversals/Energy/Small.lean)、[simultaneous](../EpsNetsAnalysis/Transversals/Cluster/Limit.lean)、[integer](../EpsNetsAnalysis/Transversals/ClusterBits/Integer.lean) | 贪心上界、28 点指派限制与加权半空间抽样上界另计。 |
| 18 | [SoS 优化与预算反驳](../../../paper/geometric-transversals/chapters/18-rank.tex#L5)、[补充1](../../../paper/geometric-transversals/chapters/18-rank.tex#L141) | 主定理已证 | [rank_complete](../EpsNetsAnalysis/Transversals/RankUpper/Sharp.lean)、[fixed_gap](../EpsNetsAnalysis/Transversals/Slots/Gap.lean)、[in_all_dimensions](../EpsNetsAnalysis/Transversals/Seven/Degree.lean)、[refute](../EpsNetsAnalysis/Transversals/Rank/Budget.lean) | 两种子句模式、双参数阶数、显式预算和所有维数的欧氏实例。 |
| 19 | [判定、归约与近似](../../../paper/geometric-transversals/chapters/19-hardness.tex#L140)、[补充1](../../../paper/geometric-transversals/chapters/19-extensions.tex#L2)、[补充2](../../../paper/geometric-transversals/chapters/19-extensions.tex#L28) | 完全一致超图两阶精确值已证 | [piecewise](../EpsNetsAnalysis/Transversals/UniformCover/Values.lean)、[gap_limit](../EpsNetsAnalysis/Transversals/UniformCover/Limit.lean) | 复杂性归约、位复杂度、双曲三维判定及 27/17 近似另计。平面无向强 NP 完全性在本稿明确以装配假设为条件。 |
| 附录 A | [奇偶约束与分裂割](../../../paper/geometric-transversals/chapters/20-parity.tex#L21) | 分裂、检测与恢复主结论已证 | [split_box](../EpsNetsAnalysis/Transversals/Parity/Rounds.lean)、[rank_local](../EpsNetsAnalysis/Transversals/Parity/Invariant.lean)、[detection](../EpsNetsAnalysis/Transversals/Probability/Detect.lean)、[no_recovery](../EpsNetsAnalysis/Transversals/Probability/Recovery.lean) | 适用范围见上。低次投影与完整恢复均以独立条件边为前提。 |

[附录 B](../../../paper/geometric-transversals/chapters/checks.tex)的独立计算与证书另行核对。[附录 C](../../../paper/geometric-transversals/chapters/formal.tex)中原有的 123 项查询单列于 [ResearchChecks.lean](../../../paper/geometric-transversals/checks/ResearchChecks.lean)。扩展清单单独重放。附录 D 是来源索引。

## 复核

在 lean/analysis 下使用项目锁定的 Lean 4.36.0 与 Mathlib。

    lake build EpsNetsAnalysis.Transversals.All
    lake env lean checks/Transversals.lean

在 Windows 下还可以运行 [lean/check.ps1](../../check.ps1)，它会同时复核原有的基础层和实数分析层。本次扩展清单含 2,171 条公理查询，逐项核对公开定理，含辅助引理和条件式。条数不代表论文结论数。检查脚本允许的公理仅为 propext、Classical.choice 和 Quot.sound。

若新增模块，应把它导入 [All.lean](../EpsNetsAnalysis/Transversals/All.lean)，在 [Transversals.lean](Transversals.lean) 中补入公开定理的公理查询，并同步记录正文结论所需的前提。分篇的冻结核验清单单独维护。
