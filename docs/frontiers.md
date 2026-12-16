# 待研究方向

[研究入口](../README.md) · [逐项成果](results.md) · [C1–C7 分项结论](geometry-frontiers.md) · [原始问题与全部子问题](../notes/132_research_frontiers.md) · [按主题查笔记](../notes/research_sources.md)

每行只跟踪还需要证明、检验或设计的内容。已有构造、条件定理和界可以作为起点。下列状态均不计作已解决。

“拟开展”指列出的下一项任务尚无随仓完备结果，不能据此推断从未有人尝试。“待复核”保留已有书面推导。“已有界”仍缺匹配方向。“缺前提”明确指出条件推论的断点。“在研”列出正在研究的目标。

## A　检索与导航

| 问题 · 状态 | 已有依据 | 尚缺的结论 | 下一项工作 |
|---|---|---|---|
| <a id="a1"></a>[A1 真实向量检索](../notes/132_research_frontiers.md#a1) · **已有界** | 有噪声距离的分层精确查找、同库进度频率、多个查询律及保动作排名样本已有定理。 [R15O](results.md#r15o) · [R15F](results.md#r15f) · [R15Q](results.md#r15q) · [R15R](results.md#r15r) | 真实向量下的步数、首次分歧后的重合、协方差驱动旋转、位宽与复核门槛。 | 固定搜索策略和预算，分离合成分布的几何变量，再用保留的真实数据验证。 |
| <a id="a2"></a>[A2 平面无向严格导航的无平局版本](../notes/132_research_frontiers.md#a2) · **在研** | 平面整数点允许平局时强 NP 完全，定理 19.5 同时确定整数与分数最优。另有 O(log N) 维全无平局的三预算归约。 [R19C](results.md#r19c) · [R19V](results.md#r19v) | 消除同一目标的距离平局，进一步达到严格一般位置。双曲迁移与光滑曲面的输入模型分别处理。 | 核对扰动后失去的强制格边。为背景和核心行同时分配对偶权重，逐列检查共享容量。 |
| <a id="a3"></a>[A3 无向逼近](../notes/132_research_frontiers.md#a3) · **已有界** | 欧氏平面每个非平凡输入严格小于 408/263。双曲圆盘为 5/3。若支撑满足指定条件，加权问题可精确转成匹配。 [R19A](results.md#r19a) · [R19J](results.md#r19j) · [R19D](results.md#r19d) · [R19M](results.md#r19m) | 欧氏统一更小常数、PTAS 或逼近困难性，双曲改进及精确共享的支撑范围。 | 分析联合局部选择是否能绕开有界模板的限制。 |
| <a id="a4"></a>[A4 三维单源 LP 间隙](../notes/132_research_frontiers.md#a4) · **已有界** | 欧氏 [33/14,4.88]、双曲 [33/14,5.99]。欧氏 K=3 上界小于 2.737482979943，反演最优支撑在凸边界时至多 (3+√3)/2。 [R15](results.md#r15) · [R16](results.md#r16) · [R17L](results.md#r17l) · [R17U](results.md#r17u) · [R17G](results.md#r17g) · [R17K](results.md#r17k) · [R17B](results.md#r17b) · [R17S](results.md#r17s) · [R16I](results.md#r16i) | 两个一般精确常数。K=3 的无支撑条件极值、有限等权边界支持的其余规模，以及 5≤K≤12 能否超过 3。 | 分离贪心、特定壳层与最优值间隙，逐一核对固定 K 的证书。 |
| <a id="a5"></a>[A5 维数参数与运行时间](../notes/132_research_frontiers.md#a5) · **已有界** | 有向指定源与全图预算按维数 W[1] 困难。允许所有无序点对距离互异，归约使用 O(log k) 维。 [R15M](results.md#r15m) · [R19P](results.md#r19p) · [R19T](results.md#r19t) | 低增长维的时间与近似权衡、保留指定关联或代价的最低维数，以及无向问题的参数复杂性。 | 追踪常数维下标签与候选的可共享程度，区分固定维问题与维数随输入增长的归约。 |

## B　复杂性

| 问题 · 状态 | 已有依据 | 尚缺的结论 | 下一项工作 |
|---|---|---|---|
| <a id="b1"></a>[B1 从导航预算到一般精确判定](../notes/132_research_frontiers.md#b1) · **在研** | 同一无平局点集可承载三种预算。计数即使预算已知最优仍 #P 完全。指定逐列代表可需指数多个。 [R19H](results.md#r19h) · [R19C](results.md#r19c) · [R19S](results.md#r19s) · [R19V](results.md#r19v) · [R19N](results.md#r19n) · [R19B](results.md#r19b) | 保住至少一个最优解、允许共享中间结果且覆盖全部归约输出的确定性算法及位时间。 | 在原 3-SAT 输出图上验证每一轮仍保留一个可行解，并计入生成和筛选时间。 |
| <a id="b2"></a>[B2 带重量门槛的奇偶残差](../notes/132_research_frontiers.md#b2) · **在研** | 每个固定围长有正比例间隙。对于任意固定 0<c<1/2，Berge 围长至少 c log₂ m 的严格三正则三均匀系统，带下限的零残差判定强 NP 完全。 [RA3](results.md#ra3) · [RA1](results.md#ra1) · [RA4](results.md#ra4) | 能否在围长增长时保持统一的正间隙。另行研究纠错、保重和结构还原。 | 分离有限覆盖的层数与三正则源图的扩张代价，定量追踪间隙如何随围长变化。 |
| <a id="b3"></a>[B3 无标签种植检测与恢复](../notes/132_research_frontiers.md#b3) · **已有界** | 固定槽数二元模型在密度至多 1.192 时不可区分、极限密度至少 1.42 时可穷举检测。完整标签恢复窗口与指定保留模型下的关联恢复另有定理。 [RA2](results.md#ra2) · [RA7](results.md#ra7) · [RA8](results.md#ra8) · [RA9](results.md#ra9) · [RAQ](results.md#raq) | 精确检测转变、计算阈值、部分恢复、正则输入和稀疏保留模型的其余区间。 | 固定密度、偏置和观测方式，先写清两种分布及成功标准。 |
| <a id="b4"></a>[B4 最坏情形与种植分布之间的归约](../notes/132_research_frontiers.md#b4) · **缺前提** | 指定交换模型下，全变差最优值等于直方图菜单之外的目标质量。仍缺保解与保分布的有效归约。 [RA2](results.md#ra2) · [RAT](results.md#rat) | 同时控制支撑、总变差、完备性、可靠性和实例规模。 | 选定一个源判定和一个目标分布，逐个写出归约必须满足的概率不等式。 |
| <a id="b5"></a>[B5 非局部证书与切割复杂性](../notes/132_research_frontiers.md#b5) · **已有界** | 指定扩张及价格条件下完整分裂与 CG 的秩为 Θ(K)。两组指定全奇行割最优值为 4 和 8。 [R18](results.md#r18) · [R18B](results.md#r18b) · [RA1](results.md#ra1) · [RA5](results.md#ra5) · [XA6](results.md#xa6) | 去掉扩张和价格前提，比较 SoS 次数、预算、扩展模型及联合见证。 | 统一原始变量、预算和允许的切割，再比较界。 |

## C　离散几何

| 问题 · 状态 | 已有依据 | 尚缺的结论 | 下一项工作 |
|---|---|---|---|
| <a id="c1"></a>[C1 自由三维球的共同样本](../notes/132_research_frontiers.md#c1) · **在研** | 四维已有全门槛点列。三维有稳健对数幂窗口及固定律的双对数保证。昂贵层强迫分离块、共同预测障碍和规定位置单元下的高秩余部。 [R03](results.md#r03) · [R09](results.md#r09) · [R10](results.md#r10) · [R10Q](results.md#r10q) · [R10T](results.md#r10t) · [R10D](results.md#r10d) · [R10O](results.md#r10o) · [R12H](results.md#r12h) · [R12S](results.md#r12s) · [R12V](results.md#r12v) · [R12E](results.md#r12e) · [R12B](results.md#r12b) · [R12M](results.md#r12m) · [R12U](results.md#r12u) · [R12O](results.md#r12o) | 自由三维能否用同一 N 点样本在全部门槛达到固定比例，固定点列或固定分布能否达到完整对数。 | 在 [N^(1/3),N^(2/3)] 先检验同一样本上分离块与独立移动是否相容。 |
| <a id="c2"></a>[C2 自由三维球的精度和间距](../notes/132_research_frontiers.md#c2) · **已有界** | 平方对数位已有构造。真实距离矩、半径表及直径的上确界分类、逐点移动方程和奇异值阈值已定。 [R02](results.md#r02) · [R03S](results.md#r03s) · [R11](results.md#r11) · [R11A](results.md#r11a) · [R11R](results.md#r11r) · [R11U](results.md#r11u) · [R11P](results.md#r11p) · [R11F](results.md#r11f) · [R11D](results.md#r11d) · [R11L](results.md#r11l) · [R11N](results.md#r11n) · [R11J](results.md#r11j) · [R11V](results.md#r11v) · [R11G](results.md#r11g) · [R11C](results.md#r11c) · [R11B](results.md#r11b) · [R11M](results.md#r11m) · [R11T](results.md#r11t) · [R11Q](results.md#r11q) · [R11S](results.md#r11s) · [R11K](results.md#r11k) · [R11H](results.md#r11h) · [R11Y](results.md#r11y) · [R11X](results.md#r11x) · [R11O](results.md#r11o) · [R11Z](results.md#r11z) | 自由三维对数位达到完整对数、固定半径临界带、间隔联合阶、低共度实现及七和十方程一阶矩端点。 | 分开查询与数据位长，结合方向集中、外球测试与混合符号实现下界。 |
| <a id="c3"></a>[C3 覆盖门槛窗口所需的样本套数](../notes/132_research_frontiers.md#c3) · **已有界** | 对偶矩形任意窗口的套数紧阶已定。多项式位数的椭圆、抛物柱面和圆柱面球有发散下界。不限位数时同一圆柱面上 O(ln N/ln ln N) 套可达固定比例。 [R12](results.md#r12) · [R12R](results.md#r12r) · [R12C](results.md#r12c) · [R12F](results.md#r12f) · [R12D](results.md#r12d) · [R12P](results.md#r12p) · [R12G](results.md#r12g) · [R12Q](results.md#r12q) · [R11W](results.md#r11w) | 自由三维能否只存常数套、受限支撑去掉位数后的发散性、有限精度紧阶、三层及以上的临界联合保证。 | 注明目标比例、允许的样本支撑和比较基准，再比较逐门槛极值之和与单样本积分。 |
| <a id="c4"></a>[C4 椭圆的轴比集合、精度与支撑](../notes/132_research_frontiers.md#c4) · **在研** | 轴比种数、跨度与中心线数的联合最坏阶已定。两类预先指定的轴比表、凸边界以及一批曲率与光滑性条件已有定理。 [R04](results.md#r04) · [R05P](results.md#r05p) · [R05D](results.md#r05d) · [R05W](results.md#r05w) · [R05S](results.md#r05s) · [R05J](results.md#r05j) · [R05L](results.md#r05l) · [R05C](results.md#r05c) · [R05K](results.md#r05k) · [R05M](results.md#r05m) · [R05G](results.md#r05g) · [R05B](results.md#r05b) | 任意给定比例表、窄桶与位长、具体支撑弧的充要条件、全轴仿射律在绝对斜率小于 3 且不等于 1 时的原始紧阶。 | 固定轴比表后对照几何趋近和等距偏移两种情形，保留形状区间、斜率与正则性条件。 |
| <a id="c5"></a>[C5 有限球迹、遗漏数与过渡](../notes/132_research_frontiers.md#c5) · **已有界** | 三点门槛至 15 点已定。若 H(16,3)=12 则至少 68 个精确点对。稳定区内扰动指定 15 点后，任意加点仍至多 11。固定门槛遗漏数幂次已定。 [R07](results.md#r07) · [R07H](results.md#r07h) · [X43](results.md#x43) · [X54](results.md#x54) · [X57](results.md#x57) · [R08](results.md#r08) · [X15B](results.md#x15b) | 16 至 19 点精确值、固定门槛首项、小差值过渡、跨族同尺度对照。 | 对 68 条的情形复核剩余局部结构，同时保留更多二点迹的可能。排除等号本身不能确定 H(16,3)。 |
| <a id="c6"></a>[C6 空单形与刻面横截](../notes/132_research_frontiers.md#c6) · **已有界** | 四维内接单纯、多项式改进的 d≥5 内接单纯及 d≥6 无单纯形刻面均有趋一构造。分叉模型有近等号判据。 [R13](results.md#r13) · [R14](results.md#r14) · [R13C](results.md#r13c) · [R13I](results.md#r13i) · [R14S](results.md#r14s) | 四维多项式改进、四或五维无单纯形刻面趋一、局部极值余数与整体实现、空球接触与门槛。 | 将刻面等号和其他点的严格分离都列入证书。 |
| <a id="c7"></a>[C7 包络与有限关联表的实现](../notes/132_research_frontiers.md#c7) · **在研** | 整轴三次词最大长度至 25 字母与三阶词相同。任意时刻极值、十点最多十九条及 135 点前缀整表已定。七元三列已有 46 条。素数临界区有预测逆定理。 [R04](results.md#r04) · [R04I](results.md#r04i) · [R04W](results.md#r04w) · [R07P](results.md#r07p) · [X135](results.md#x135) · [X15C](results.md#x15c) · [X21C](results.md#x21c) · [R07G](results.md#r07g) · [R04T](results.md#r04t) · [R04M](results.md#r04m) · [R07T](results.md#r07t) · [X46](results.md#x46) · [R07R](results.md#r07r) · [R07M](results.md#r07m) · [R07F](results.md#r07f) · [R14M](results.md#r14m) · [R14V](results.md#r14v) | 整轴与固定时刻判别、26 字母起最大长度、七元三列 46 至 49、额外球迹与相变误差。 | 分清改变秩的近似预测、秩五符号与精确球实现，区分指定表和同一坐标上的全体球。 |

## 还在计划中的具体工作

- A1 的合成数据与真实数据对照、B4 的保分布归约、C5 的跨族同尺度比较各有独立问题。方案、试算和一般定理分开保存。
- [精确算法计划](../notes/136_exact_algorithm_plan.md)记录代表选择、递归成本和可传回 3-SAT 的时间目标。穷举小实例只核对相应规模。
- [原题对照](../notes/132_research_frontiers.md#crosswalk)保留旧题号。若某个子问题得到答案，只将已证明且量词相符的陈述移到结果表，继续保留其余部分。
