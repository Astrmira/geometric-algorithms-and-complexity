# B2 研究支线（dot 分支）

[首页](../README.md) · [主仓研究导读](README.md) · [B2 原有问题](frontiers.md#b2) · [证明笔记](../notes/dot-b2/README.md) · [复算](../experiments/b2_dot_20261227/README.md) · [批次目录](../experiments/b2_dot_20261227/batches.md) · [全量文件清单](b2-dot-manifest.tsv)

本页把 dot 的独立研究线接入 main 新版目录，不更改专著、主仓已有结论或结果编号。当前同步 main 快照 `b69b44cc8451970ee9d3cdbc9da36983d96c1a45f9e855bcbe3823baffb6cb34`。原始研究档案保留在 [dot-research/np-bpp](../dot-research/np-bpp/)，快照 382 批次、5774 个批次文件（另有两份历史索引/说明），约 58.72 MB。逐项证明、有限复算、条件算法、反例和失败尝试分别保留，不能把文件数当成定理数。旧档案索引是历史快照；本页及批次表是本次完整整理后的入口。

**KEEP 精确判定范围订正（02:00 UTC）：** 固定偶值材料后，真实 C 行恰选一固定总重量，A/B 奇校验的仿射系统就足以保证全物理精确解。故此前伪森林匹配不是新的精确可行性易解性；其真正作用是精确加权近缺陷、未匹配证书和条件优化。固定付费翻转后的精确判定同样可用 GF2 消元。[订正](../dot-research/np-bpp/2026-12-28T0200Z/proofs/graph-audit-actual-row-colored-native-B2-KEEP-exact-feasibility-GF2-count-balance-scope-correction-fixed-paid-release-syndrome-hitting-addendum-20261227.md)。独立 480 基线、6980 固定翻转检查零差。

## 研究问题与当前状态

B2 的原始问题是简单 3-均匀、3-正则超图上的带重量门槛奇偶判定，固定有理围长系数和固定正比例间隙应分别表述。对原始关联矩阵 A，合法补集的精确零残差等价于二值逐行恰好一个选中（重量 N/3）。全 1 向量给出奇校验仿射原点。若 GF(2) 核维数 d，完全枚举的时间为 2^d poly(N)。因而 d=O(log N) 时是确定性多项式，d=O(log² N) 时是确定性准多项式；条件必须对输入保证。一般高围长输入目前的已证确定性精确上界仍是 2^{O(N/log N)} poly(N)，不等于准多项式。

**尚未证明** NP⊆BPTIME(n^{O(log n)}) 或 NP⊆BPP；以下不计入 main 的正式断言表，也不作为专著新定理或发布版声明。

## 按研究方向读

| 方向 | 目前已有的限定结论 | 证据入口 |
| --- | --- | --- |
| 随机高围长模型 | 单一植入精确解族、无植入固定间隙 NO 族，分别经修复保持 O(log N) GF(2) 核；有独立审计。输入模型高概率成立，求解器确定性；不是任意 NP 归约。 | [单一植入](../dot-research/np-bpp/2026-12-27T1440Z/proofs/graph-audit-native-random-single-planted-exact-cover-uniqueness-near-target-entropy-rank-light-loggirth-blind-poly-20261227-proof.md) · [固定间隙 NO](../dot-research/np-bpp/2026-12-27T1440Z/proofs/graph-audit-native-random-unplanted-fixedgap-NO-rank-light-loggirth-paired-unique-planted-blind-poly-distinction-20261227-proof.md) |
| 归约与核压缩的边界 | Petrank 有界 3DM 间隙的线性规模 B2 底座；三套对偶覆盖两种结果均可能。逐子句私有辅助变量的仿射包络会保留线性维数，阻碍直接核压缩。 | [归约底座](../dot-research/np-bpp/2026-12-27T1420Z/proofs/graph-audit-native-Petrank-exact-once-gap3DM-tripartite-subdivision-three-port-zero-cubic-connected-base-compiler-loggirth-composition-20261227-proof.md) · [秩障碍](../dot-research/np-bpp/2026-12-27T1440Z/proofs/graph-audit-native-local-clause-gadget-affine-hull-parity-rank-obstruction-canonical-codewords-shared-coupling-20261227-proof.md) |
| 原生秩分解与奇偶改进 | 固定 N1836 真实控制：所有者环约束矩阵秩 298、零度 219，146 个列 matroid 分块，最大 min(秩,零度)=6，合法误差 285→110；必须合并后 89 块、38/66 物理域兼容，仍非全局精确。 | [分块证明与记录](../dot-research/np-bpp/2026-12-27T1432Z/proofs/c4-benign-native-primal-owner-syndrome-actual-fundamental-matroid-components-min-rank-nullity-factor-character-CE-nonbasis-witness-modulator-N1836-control-20261227-proof.md) · [必要合并](../dot-research/np-bpp/2026-12-27T1444Z/proofs/c4-benign-native-primal-owner-block-phase-gauge-forced-fusion-and-radius1-constant-witness-15ary-coarsening-exact-acquisition-N1836-proof-20261227.md) · [原生环路回收](../dot-research/np-bpp/2026-12-27T1516Z/proofs/c4-benign-native-primal-actual-odd-kernel-circuit-pair-XOR-component-closure-boundary-rank-random-exposure-global-minimum-certificate-N9-proof-20261227.md) |
| 全局存在性约束 | 最近多数的真目标可选出满足真实专属子句条件与全变量真匹配的代表（仅存在性），旧 NAE 伪点被排除；仍未证明低残差普适。 | [联合规范化](../dot-research/np-bpp/2026-12-27T1500Z/proofs/B2-native-source-actual-joint-nearest-majority-canonical-unique-minority-match-provider-flow-phase-profile-and-local-optimal-chart-NAE-universal-exclusion-proof-20261227.md) · [原目标矩约束](../dot-research/np-bpp/2026-12-27T1440Z/proofs/B2-native-source-actual-global-quadratic-signed-hybrid-action-LP-conditional-matching-provider-pair-chart-NAE-feasible-prefix-barrier-proof-20261227.md) |
| 局部菜单与非局部组合 | 真实分区的行覆盖 matroid 联合/收缩、实际匹配、门电路回收与割证书在可验证条件下精确保持存在性或目标值。 | [matroid 模块](../dot-research/np-bpp/2026-12-27T1452Z/proofs/c3-source-actual-row-coverage-matroid-union-contraction-exact-compositional-module-circuit-projected-clauses-20261227-proof.md) · [真实电路回收](../dot-research/np-bpp/2026-12-27T1500Z/proofs/B2-ordinary-source-actual-global-acyclic-functional-gate-consistency-retraction-reachable-exterior-loss-charge-unweighted-exact5-fanoutone-highwidth-20261227-proof.md) |
| 整数重建 | 饱和有符号行格、偶数类配对时可精确重建，非任意源。 | [整数格精确条件](../dot-research/np-bpp/2026-12-27T1516Z/proofs/b2_native_actual_source_saturated_signed_row_count_lattice_dual_normal_pairing_exact_NAE_raw_connected_balanced_cubic_macrograph_fullrank_linear_lean_family_20261227-proof.md) |
| 难源对照 | 固定 SATLIB ID0 编译后 7194 三元组，颜色变动秩 873，固定局部替代库仅去 21、余 852；未作任意解/NO 断言。 | [固定证据与范围](../dot-research/np-bpp/2026-12-27T1500Z/proofs/graph-audit-source-Petrank-3DM-fixed-ID0-actual-projection-local-recourse-stabilizer-bank-measured-residual-rank-20261227-proof.md) |

## 继续研究的新证据（未收入正式断言）

- [真实整数行商类的全局转移与确定性期望界](../dot-research/np-bpp/2026-12-27T1540Z/proofs/b2_native_actual_source_integer_row_quotient_class_count_transfer_global_deterministic_CE_near_proportional_dual_ray_DP_primal_and_large_single_class_linear_lean_family_20261227-proof.md)，以及[压缩精确目标与总曲率检查](../dot-research/np-bpp/2026-12-27T1540Z/proofs/b2_native_actual_source_integer_quotient_transfer_compressed_exact_physical_deficit_bijunctive_and_total_context_submodular_gauge_DP_recognition_primal_20261227-proof.md)。已验证大单一商类实例；并非任意输入具备该结构。
- [同一真实高围长局部陷阱的全局秩轻量解法](../dot-research/np-bpp/2026-12-27T1540Z/proofs/graph-audit-native-same-linear-packing-trap-five-bucket-entropy-rank-light-repair-blind-poly-exact-escape-proof-20261227.md)：局部交换障碍可以与特定随机族的盲多项式解法同时成立；不是通用复杂性下界。

- [整数图循环格的饱和 TU 结构](../dot-research/np-bpp/2026-12-27T1544Z/README.md)：局部真实转移和精确 NAE 条件，独立核验；[全局带奇偶约束的最小割与有向颜色修复](../dot-research/np-bpp/2026-12-27T1555Z/README.md)：条件解法及边界对照，C4 已独立核对相关两个证明。实际删边二分化集合、剩余奇偶秩、颜色计数与可交换性仍须在输入上获取，未证明普适小界。

- [全局整数转移与低秩精确求解](../dot-research/np-bpp/2026-12-27T1559Z/README.md)、[两组原始输入独立复算](../dot-research/np-bpp/2026-12-27T1608Z/README.md)：剩余违约 7→3 和 11→7，仍为近解/UNKNOWN。真实有向转移的 [主可达集精确判据与条件算法](../dot-research/np-bpp/2026-12-27T1615Z/README.md) 已独立核验，前提是每步转移在实际输入上已获得全态证书；同批保留低秩、宽度、matroid 条件及方法边界。一般输入的结构参数仍未给出所需上界。

- [机械转移证书、树宽/秩与方法边界](../dot-research/np-bpp/2026-12-27T1621Z/README.md)，[原生奇校验缺陷转移和长循环复算](../dot-research/np-bpp/2026-12-27T1626Z/README.md)：18 行原生样例的两步消除，以及固定长度 5/11/23 的全局宏替换均有独立复算；[偏置局部引理、整数框架与终端转移分配](../dot-research/np-bpp/2026-12-27T1633Z/README.md)保留了一般性条件、真实反例和更严格的适用范围。没有将局部可行方案的证书获取推广到任意输入。

- [无预置转移库的固定核转移获取与完整 N18 检查](../dot-research/np-bpp/2026-12-27T1638Z/README.md)、[混合域匹配与缺陷束](../dot-research/np-bpp/2026-12-27T1642Z/README.md)：实际证书可机械识别；未加 B1 固定条件的 N18 全图不存在固定全局三缺陷消除证书，故合适守卫条件仍关键。
- [当前原归约像 Petrank 结构](../dot-research/np-bpp/2026-12-27T1648Z/README.md)和[主 RAL 见证块概率律/合法权重构造](../dot-research/np-bpp/2026-12-27T1654Z/README.md)：同步副本的真值与子句选择坐标，严格区分直接分裂编译方案和 main 的随机间隙归约；真实单子句 1,395 点基表独立复算 D=12 或 0。普适证书获取仍是未证核心，不能把消去重复坐标等同于求解一般 SAT。

- [主 RAL 归约像的保连通修复与方法边界](../dot-research/np-bpp/2026-12-27T1708Z/README.md)、[备用随机归约与完全精确解对应](../dot-research/np-bpp/2026-12-27T1712Z/README.md)（已独立核验，非一般 SAT 求解）。[实际循环极化秩复算](../dot-research/np-bpp/2026-12-27T1716Z/README.md)给出方法特定的结构限制；[加权线性局部极限候选、非线性局部最优映射和原子范数](../dot-research/np-bpp/2026-12-27T1724Z/README.md)用于探索跨领域工具，其中候选归约像盲解析需满足文中条件。即使恢复硬源，也未得到普适准多项式算法。

## 跨领域新路线（2026-12-28 用户方向）

- [见证计数的傅里叶—Pfaffian 恒等式与交叉秩获取](../dot-research/np-bpp/2026-12-27T1735Z/README.md)：真实小源有独立精确复算，条件性秩算法已审查；不是假定交叉修正秩普适小。
- [实际颜色余链、Stokes 与离散凸交换](../dot-research/np-bpp/2026-12-27T1739Z/README.md)、[曲面整数同调类与匹配插值](../dot-research/np-bpp/2026-12-27T1743Z/README.md)：梯形及环面真源复算，测量拓扑结构；不可外推任意实例。
- [交叉修正同调秩、碰撞熵和原子消去](../dot-research/np-bpp/2026-12-27T1747Z/README.md)：同调交叉配对联系符号计数，随机估计的参与比及加权原子修复是新的条件性工具。小亏格本身不是普适结构，仍须找到广泛有用的低秩或低方差规律。

- [全局顺序余链修正与碰撞熵实际对照](../dot-research/np-bpp/2026-12-27T1752Z/README.md)、[有符号匹配低方差与复分析空腔证书](../dot-research/np-bpp/2026-12-27T1756Z/README.md)；[真实端口拓扑、有限代数和配分函数保持](../dot-research/np-bpp/2026-12-27T1800Z/README.md)、[自由楔商空间精确最小秩](../dot-research/np-bpp/2026-12-27T1808Z/README.md)。固定真实小源中商维4、最小循环秩2 的双线性字符计数已独立复算，完整松弛最小秩也为2（实际全局顺序实现另证）。这些跨域工具仍需要普适或足够广的低参数结构，不等同于原 NP 目标闭合。

新增跨域证据：[符号方差、代数接口和克隆扩张](../dot-research/np-bpp/2026-12-27T1820Z/README.md)、[独立负权计数复算与字符对偶](../dot-research/np-bpp/2026-12-27T1823Z/README.md)、[秩权重变换、D4 二次障碍与固定盲测](../dot-research/np-bpp/2026-12-27T1826Z/README.md)。负权路径载体在 r=8、P=70 的相对二阶矩差约 10^-17.28，绝对值化的分区比约 10^46.58，仍是容易的结构化族。D4 网络高商空间维数但只有一个二次障碍，可精确计数；一般输入没有小障碍保证。固定盲测的相位分组反而使实际坏子句从20增加到28，按负结果保留。

进一步的结构研究：[带符号 Wick 局部超匹配与 Kuratowski 障碍](../dot-research/np-bpp/2026-12-27T1831Z/README.md)、[原生 Mal'tsev、仿射码与多扇区拓扑](../dot-research/np-bpp/2026-12-27T1835Z/README.md)、[扩域矩阵束和有符号四重态](../dot-research/np-bpp/2026-12-27T1839Z/README.md)、[非线性同时翻转](../dot-research/np-bpp/2026-12-27T1843Z/README.md)、[非交换算子代数、Hensel 提升、Fourier 局部律与有符号矩](../dot-research/np-bpp/2026-12-27T1847Z/README.md)。高源围长平衡 exact5 的原始修正矩阵具有 Ω(n/log n) 秩下界（针对特定原始修正方法，非求解复杂度下界）；实际独立控制发现简单平移轨道不足，释放一个单例组件可在严格小例中恢复精确解。带符号五次矩证书可在均值无增益的小例中确定性取得真实零缺陷。所有正结论仍适用于经过验证的结构或条件，不是普适 NP 算法。

近期真正原生语义压缩与分析证书：[成对 NAE 匹配、原生 majority、缺陷 Hensel 提升和超可积桥](../dot-research/np-bpp/2026-12-27T1853Z/README.md)、[gain-graphic 成组源、实际 C6 反例及带符号森林](../dot-research/np-bpp/2026-12-27T1857Z/README.md)、[真实 N45 秩4奇偶压缩](../dot-research/np-bpp/2026-12-27T1904Z/README.md)、[真实 N405 联通压缩、谱滤波与重叠 NAE4](../dot-research/np-bpp/2026-12-27T1908Z/README.md)、[私有图精确加权投影和原生森林代价](../dot-research/np-bpp/2026-12-27T1912Z/README.md)。N405 原生三正则低围长控制核维95，16384 个核心状态独立复算得60 个精确核心解；另一个真实平衡 exact5 构造720变量1200行，经私有星状图剥离找回16个 NAE6 区并实际求解为零缺陷。超可积桥表明总随机变量次数 O(log n) 的严格正期望证书给出逆多项式成功概率，不需要数值裕量下界，但尚无一般存在性。固定 ID0 奇偶策略与仿射扩张仍保留实际矛盾核，不是源问题 NO。所有结果保留适用范围，未证明普适 NP 准多项式或 BPP。

进一步：[高围长类型提升、有限域 holonomy、精确 min-plus provider](../dot-research/np-bpp/2026-12-27T1918Z/README.md)、[原生掩码的张成空间半衰和实际 alias 根分支](../dot-research/np-bpp/2026-12-27T1925Z/README.md)、[真实含 NO 的加权 NAE 定理、谱折叠与双旗](../dot-research/np-bpp/2026-12-27T1930Z/README.md)、[真实盲 Fano 解析、掩码均匀律边界与实际秩容量](../dot-research/np-bpp/2026-12-27T1934Z/README.md)、[实际 Walsh 等周与加法关系译码](../dot-research/np-bpp/2026-12-27T1938Z/README.md)。真实 Fano 单模块960/1600 平衡 exact5，配对 YES/NO 最优实际缺陷分别0/1；从原始物理行盲找回别名/保护因子，两个混合填充 NO 模块真实最优2，由行不交的内在矛盾下界和实际回填上界独立验证。原生掩码张成覆盖在可测限制秩 c 下只需约 c+log N 个掩码，但全-span 限制秩与均匀 masked-law 在特定高围长提升构造族有严格方法障碍。上述真实 NO 固定差距依然是结构类而非 NP-hard 归约，普适结果未证。

近期研究：[真实非均匀掩码、加法能量与根矩阵结构](../dot-research/np-bpp/2026-12-27T1945Z/README.md)、[固定差距 Fano hub 基例与单方向加法折叠](../dot-research/np-bpp/2026-12-27T1950Z/README.md)、[真全词间隙熵转移与 DM/Whitney 获取](../dot-research/np-bpp/2026-12-27T1956Z/README.md)、[分数物理修正与真实支持下界](../dot-research/np-bpp/2026-12-27T2000Z/README.md)、[符号 NAE 行列式、近似 Fourier 平移与联合物理改进](../dot-research/np-bpp/2026-12-27T2005Z/README.md)。随机类型提升的全词固定间隙熵估计经独立核查通过，配合已有 rank-light 验证使既有结构化 YES 也有结构化固定差距 NO 的高围长族成为真实目标；尚无本次大规模随机提升复算，也非普适解法。条件性加法频谱能量若在所有未决分支保持 K=O(1)，单方向合并给确定性多项式递归；原始有界度全布尔立方的频谱不能直接满足这类条件。真实 NAE Pólya 行列式在可签名图上提供精确软配分数，有限 Fano NO/YES 独立枚举一致；不要把可签名性推广到任意源。继续只声称经过验证的条件与实测，不把其等同于原 NP 普适目标。

## 证据与核验

- [所有证明记录](../notes/dot-b2/proof-index.tsv)按主题标签、批次和原始路径列出。标签用于查阅，并不表示已完成或经过最终审定。
- [实验、输入与结果索引](../experiments/b2_dot_20261227/replay-index.tsv)保持脚本和相应实际行数据的名字；[完整批次目录](../experiments/b2_dot_20261227/batches.md)分别列出原始批次 README、校验文件。
- [仓库完整文件清单](b2-dot-manifest.tsv)为本次 Git 快照（路径、大小、Git blob SHA-256）；每个原始批次另有内容 SHA256SUMS。研究证明的独立审查、失败/UNKNOWN、构造假设和有限对照在相应原件中说明。

追加研究：[实际 Jacobian/拟阵交、相关 NAE 行列式与分数重铺](../dot-research/np-bpp/2026-12-27T2010Z/README.md)、[基不变稳定代数、真实重铺线性增益及精确物理差距](../dot-research/np-bpp/2026-12-27T2015Z/README.md)。条件性方法的有限独立复算已通过；未建立一般结构定理。

继续推进：[宏块重铺、不可逆中性释放](../dot-research/np-bpp/2026-12-27T2020Z/README.md)、[异常列宽与相关行列式的条件准多项式算法](../dot-research/np-bpp/2026-12-27T2022Z/README.md)、[替代平面命中与二次轮廓获取](../dot-research/np-bpp/2026-12-27T2024Z/README.md)、[宽二锚点、证书秩障碍与分数间隙获取](../dot-research/np-bpp/2026-12-27T2026Z/README.md)。在真实环形有限控制中，原始平面命中下界随模块数增长，而替代重铺命中秩为 2；已独立检查 577,584 次物理行。仍未证明一般输入满足任何上述有利参数或比较族。

新增：[相关 SCC 标记传递与物理端口结构](../dot-research/np-bpp/2026-12-27T2029Z/README.md)、[递归 SCC 层次与付费重铺参数分离](../dot-research/np-bpp/2026-12-27T2031Z/README.md)、[混合 STAR/TOP 确定性拟阵交](../dot-research/np-bpp/2026-12-27T2034Z/README.md)、[有限域辛形式局部仿射像与端口分隔](../dot-research/np-bpp/2026-12-27T2035Z/README.md)、[自动正态向量拟阵分块及虚拟常量平衡](../dot-research/np-bpp/2026-12-27T2037Z/README.md)。全局重铺命中秩即使在易解真实 YES 上也可能线性；实际直和分块可在相应族恢复局部常秩，不推出普适性质。

继续：[局部选项拟阵与高阶布局障碍](../dot-research/np-bpp/2026-12-27T2040Z/README.md)、[平面标记矩、无模板有限域获取与临界树广播](../dot-research/np-bpp/2026-12-27T2042Z/README.md)、[Pasch 重铺和整格饱和新增奇偶约束](../dot-research/np-bpp/2026-12-27T2044Z/README.md)、[全局等向几何和单切换阈值图](../dot-research/np-bpp/2026-12-27T2046Z/README.md)、[安全固定生成新分块与循环气体采样](../dot-research/np-bpp/2026-12-27T2048Z/README.md)。临界树广播证明依赖提供的带噪真实解观测，显式常数极小，仅为渐近结论；不是目标未知的通用算法。方法障碍仍不能作为一般复杂度下界。

重点进展：[固定 N40320 原始诊断](../dot-research/np-bpp/2026-12-27T2101Z/README.md)、[完整原始数据、精确有理 LP 与整格证书](../dot-research/np-bpp/2026-12-27T2104Z/README.md)、[独立复算全部物理 CNF 与精确 NO 反证](../dot-research/np-bpp/2026-12-27T2112Z/README.md)。真实秩448→307、巨块352→115；所有 133 反证节点/154 单位推导和96小块117504次物理行检查独立通过，明确只证明无精确解，不是固定间隔 NO。另有[普适平衡 exact5 源 XOR 选择法的自动对数深度与条件推进](../dot-research/np-bpp/2026-12-27T2115Z/README.md)，缺乏有利概率尾界，仍非一般结论。

后续硬例研究：[rank2 加权基与物理证明边界](../dot-research/np-bpp/2026-12-27T2120Z/README.md)、[局部矩阵与原生命题边界](../dot-research/np-bpp/2026-12-27T2122Z/README.md)、[N40320 完整实数零空间商图与左奇偶证明负载](../dot-research/np-bpp/2026-12-27T2125Z/README.md)、[合法近似实测与48区域真实菜单](../dot-research/np-bpp/2026-12-27T2130Z/README.md)、[高源围长采样、Witt 分解与 Brickman 实数局部凸性](../dot-research/np-bpp/2026-12-27T2132Z/README.md)、[真实库存的谱算法失败、二次矩一致性与外部约束投影](../dot-research/np-bpp/2026-12-27T2135Z/README.md)。原始库存精确 NO 已证明；真实可行的合法近似上界和各种方法的失败证书均保留。固定间隔 NO 及普适 NP 结论仍未证明。

新的真实硬例合法上界：[固定贪心方向前缀的全部分支与独立物理复算](../dot-research/np-bpp/2026-12-27T2139Z/README.md)、[实际矛盾核心修复与直接付费行组得到 D=96 的完整证据](../dot-research/np-bpp/2026-12-27T2146Z/README.md)。N40320 当时独立核验的合法上界 W=13440、D=Q=96（约0.238%）。这是有限实例上界，不能作为固定间隔下界或普适算法。另一个源层松弛选择法的普适采样组件尚不能推出有用真解概率。

后续新增的原始研究批次继续保存在 dot 分支原档案路径；整理时只更新支线索引，不影响 main 的正式编号与出版边界。

## 21:52–21:59 UTC 补充

[21:52 批次](../dot-research/np-bpp/2026-12-27T2152Z/README.md)与[21:59 批次](../dot-research/np-bpp/2026-12-27T2159Z/README.md)独立核验 N40320 合法 W=13416、D=Q=72（约0.179%）。其最优性只在指定带符号根读出图且非巨型组件精确的限制下成立。另一条独立实数仿射消元证明从 1680 点真实商图机械恢复三变量八种符号约束，八种源模式全部无法精确满足；固定零模式回填同样得到 D=72。独立实际物理复算覆盖全部 40320 行。原始输入精确 NO 仍不等于固定正间隔 NO。私对角/形式三角关系、额外奇偶秩与 2SAT SCC、松弛分布的局部下降和有限差分边缘取得条件性进展；并未获得普适小参数保证。

## 22:05–22:10 UTC 补充

[22:05 批次](../dot-research/np-bpp/2026-12-27T2205Z/README.md)与[22:10 批次](../dot-research/np-bpp/2026-12-27T2210Z/README.md)新增实仿射投影闭包、设计矩阵秩估计、匹配端口分解与严格松弛概率边界。N40320 的固定三条高频线取商后，独立复算得到 24 单元类型、8 个彼此不相交的秩2平面，额外线性关系秩为0。48 个实际拥有物理行的局部块中，132 个精确 twin 菜单经过实际奇偶及权重筛选，仅四个活跃选项待验证；独立完整枚举 768 个局部赋值，442368 行检查均排除了活跃的精确扩展。故每个 576 行全精确块强制零激活及暴露位全零。此为实际局部结构和有条件秩压缩，不是普适结构，也不证明固定正间隔。源层特定松弛采样的严格连通高围长反例表明，能够高效采样仍未必有足够真近解概率。

## 22:15–22:19 UTC 补充

[22:15 批次](../dot-research/np-bpp/2026-12-27T2215Z/README.md)、[22:19 批次](../dot-research/np-bpp/2026-12-27T2219Z/README.md)。真实连通三正则 45×45 严格反例：穷尽 45 个一元、990 个二元和 14190 个三元实仿射局部投影，实数局部闭包不能再增加等式；实际 15 行的 GF(3) 求和迫使三个端口比特相同，两个新实数等式将自由维数 6 降至 4。独立复算及独立直接 64 个实数自由比特赋值验证 9 个真解。一般跨域闭包与群代数覆盖、局部林结构来源的虚拟设计秩等仍缺普适压缩保证。

固定 N40320 的 48 个实际块再获三条物理模3身份，排除单行缺陷；独立完整 30 个已排除活跃模式的 GF2/F3 不同物理行指纹折半枚举共 9858441 次检验：22 个在松弛中最小标签数2、1 个为4、7 个严格排除到4（下界5）；不把标签候选当作真实物理词。17600 个实际行检查核验 C3 五种子闭包控制的高阶单项式；仅限制图中的非线性协同，不能当作一般 SAT 下界。N40320 固定正间隔 NO、普适 NP 准多项式及 BPP 仍未证明。

## 22:25–22:30 UTC 补充

[22:25 批次](../dot-research/np-bpp/2026-12-27T2225Z/README.md)与[22:30 批次](../dot-research/np-bpp/2026-12-27T2230Z/README.md)将跨域闭包推广至全部素数幂的整数格投影。严格三元整数格局部菜单独立检查三维立方体的全部255个非空子集：低秩格均饱和，仅两个满秩奇偶四面体指数2；固定单位与别名之后，剩余非平凡三元真实整数格菜单为符号精确一选或奇偶型。直接原始线性/模关系的拓扑证明支持下界指数于围长；这不约束任意非线性推导。低围长循环 K3,3 实例在长度3/9/27下独立复算实数与GF2零度均2，而新素数19/87211有额外有限域核；不能把全局余核的扭结误作特定有解仿射系统的局部投影限制。另有四行林结构的布尔扩展与无界整数扩展严格区别、N18 真实 Fano 支线双分支验证（5/4 个精确解）、N36跨模实际物理负载256状态核验及条件性的非线性奖励结构算法。仍无普适 NP 准多项式、BPP 或固定正间隔结论。

## 22:35–22:40 UTC 补充

[22:35 批次](../dot-research/np-bpp/2026-12-27T2235Z/README.md)、[22:40 批次](../dot-research/np-bpp/2026-12-27T2240Z/README.md)。原生整数格距离、能量钳位、钝角超基与正交整数消去转化为有条件的凸张力图割。N12 真实连通三正则整数可行但无二值解独立穷尽4096字；N21真实连通三正则核维数8、自然基符号三角障碍，经正交消去余下 Gram=[[8,−4],[−4,8]]，独立穷尽2^21字得48个真解。独立真实N300 graphic载体核维数96、300行精确真词均通过；仅保持所给有界出现单调NAE3源承诺的间隔，不提供源的复杂度下界、普适求解或增长围长性质。C4 测得 cographic 包树、C3 非线性支持收缩、B4 签名出现度二格投影/原生锥与NAV 按行约束证明代价，均明确条件和失败边界。Graph 实际四行路径13个基的下/上层级配额拟阵严格例及确定性匹配后端，不能把其原始度二实例视作超出普通匹配的求解范围。B2通用固定正间隔及 NP 两个全称目标未证明。

## 22:45–22:50 UTC 补充

[22:45 批次](../dot-research/np-bpp/2026-12-27T2245Z/README.md)、[22:50 批次](../dot-research/np-bpp/2026-12-27T2250Z/README.md)。原生奇校验图中的实际加权缺陷线性化为真实材料权重。可定向低亏格 graphic 图的对偶 cycle 超图余维2g，独立复算 K5 旋转系统添0/1/5/10三角形、余维4恒定。B4有向环局部整数格学习任意宽度<m均停滞而全局只有二值两解，独立 m4/5/6 共93/386/1586个局部子集与整数主上集基验证。N231真实连通三正则严格格载体核71、66个正交方向与5个保留方向，独立核验真整数格饱和、H/S精确、30个远方向的总结秩3；四个汇总二值词各44独立私对选择，实际真解数2^46。该结构是解析有条件控制，不替代对通用小总结秩的证明。另有分支森林48边界字/三种真实交换组、最优匹配面及Hall代价条件、树上无目标非线性禁子句和测得反馈参数下的场方程证明代价算法。普适NP及固定正间隔问题仍未解决。

## 22:55–23:00 UTC 补充

[22:55 批次](../dot-research/np-bpp/2026-12-27T2255Z/README.md)、[23:00 批次](../dot-research/np-bpp/2026-12-27T2300Z/README.md)。已证明 graphic→cographic 超图逆拓扑关系，最小余维 r 与欧拉亏格 γ 满足 r≤γ≤2r；精确顶点拆分变分式和局部链接圈改进条件，不是普适小亏格结论。C7 对偶格余数与仿射割线PSD证书在严格连通低围长N84K载体上给出整数精确最小能量12K；固定K1全部物理行与Gram独立验证，常数型同一证书库存在严格性能差距。该载体另有直接常数间隔证明且独立审核，不是高围长B2的一般解。NAV有条件全部模数最小物理证明库及K+1复合模数，Graph 局部真NOR、单调不动点、仿射安全更新稳定像，均是实际条件模型。B4保留原始同一有限对照中的斜率次序失败（564/1296与1234/4096）和纠正后零失败；非通用凸凹条件求解，未声称全体精确一选可解。C3平衡覆盖与实际冲突矩阵边界仍限定表示。NP 两个全称包含关系和一般高围长固定间隔仍未证明。

## 23:05–23:10 UTC 补充

[跨领域结构路线图：可解条件与仍缺全称步骤](../dot-research/np-bpp/2026-12-27T2305Z/synthesis/cross-domain-structural-criteria-and-unresolved-universal-step-20261227.md)，[23:05 批次](../dot-research/np-bpp/2026-12-27T2305Z/README.md)、[23:10 批次](../dot-research/np-bpp/2026-12-27T2310Z/README.md)。新增真实低亏格获取和精确半边拆分基础、凸张力割线对偶等号证书、对称仿射优势规则主秩动态约简（独立验证64种代数矩阵、1920场景、16384初态，非真实物理载体断言）、可证正式格形/曲率范围优化。N42真实连通三正则YES：真实秩29、核13，格证书等于二值目标半径，推出一个真实全目标整数坐标固定，余维12；独立验证256真词，未宣称严格超越一切局部闭包。独立条件逻辑：原生树局部响应与试验图上的均匀配额、匹配表示并不等价于全称解法。跨数域以及图拓扑压缩条件的机械获取仍无普适保证，通用准多项式及BPP结论保持开放。

## 23:15–23:20 UTC 补充

[23:15 批次](../dot-research/np-bpp/2026-12-27T2315Z/README.md)、[23:20 批次](../dot-research/np-bpp/2026-12-27T2320Z/README.md)。E7 Delaunay 正交构型的新严格方法边界：原始27点/45三元组独立兼容集最大6而精确需要9，3303个不超过三元的整数格投影闭包均稳定。独立E8最短根检查得到56个实际接触点；独立真实N945原生低围长载体945行、27实际连通云、45上下文三份、真实整数可行及伪向量行和与矩身份全部核验，基础真实仿射秩21。主体证明指出全标量整数割线PSD证书与不超过三元整数格闭包/紧精化联合的明确方法限制；完整标量/虚拟读出紧精化的关键证明第5–6节已由两条独立研究线审核通过（实物行及格算术另经独立复算）。高阶联合型谱、分支及更多非线性信息均未排除，不能视为算法普适下界。另有符号对称方向 Fourier/Walsh 精确计数与机械取得、原始图秩一证书价控制（24个实际预算最低支持复算通过）、多尖端拓扑圆盘面分块、条件TTSP次水平集DP/FPTAS、实际局部动态和多头闭包算法。普适准多项式、BPP 与通用高围长固定间隔问题仍未解决。

## 23:25–23:30 UTC 补充

[23:25 批次](../dot-research/np-bpp/2026-12-27T2325Z/README.md)、[23:30 批次](../dot-research/np-bpp/2026-12-27T2330Z/README.md)。E7严格方法边界继续精化：独立穷尽17550个四元投影，1350秩3有6个二值形态、16200秩4有16个，整数格闭包均无损。真实低维联合格投影的任意秩≤3情形利用低维钝角超基转化为标量割线，因此仍然受同一伪矩阻碍；紧最优联合图张力多面体的整数仿射 hull 保持评价格。另一方面，同一个N945物理载体的秩6聚合联合投影确实严格突破：独立验证真实聚合最小平方距离160，伪矩120；实际配对割线贡献120，加3/4联合投影贡献160×3/4，得到240>二值半径210，精确能量30，由实际整数词达到。关键证明独立同行审核通过。这是方法的精确层次区分，在一般秩4/5类别与普适高围长目标仍有未解步骤；没有证明通用高维联合证书可获取。

其他条件结构包括真正原子代码求和树的虚拟边位胶合、受测树边界区域的差分区响应、非线性激活多头规则安全削减、Steiner 单反馈物理掩码互斥分批，以及高阶证明包瓶颈摘要的因子误差。保持原始物理成本和合法字核验，不把局部菜单的复杂性当成原始问题复杂性。

## 23:35–23:40 UTC 补充

[23:35 批次](../dot-research/np-bpp/2026-12-27T2335Z/README.md)、[23:40 批次](../dot-research/np-bpp/2026-12-27T2340Z/README.md)。E7 原评价格上，依据经典 Erdahl 非负整点二次型锥及低于6维无非平凡完美Delaunay椭球的定理，秩≤5联合仿射下界仍受伪矩阻碍；秩6直接精确分离，同行审核通过。固定80730个五元HNF投影全部格包稳定，真实非原始5投影指数2（独立奇偶16菜单核验）。进一步区别 **联合紧格包精化**：全部3352个真正常法向平坦集完成，秩≤4均稳定、秩5有36个指数损失；按预定首例实际15标签的秩5紧联合最优字格包施加新奇偶约束，随后新的实际合法标量读出与秩5框架精确得到240对210的平方范数证书，整数能量E30可达。第一例与全平坦集关键证明独立审查，原始评价格直接秩≤5障碍与精化后的严格突破不矛盾。低于等于4的紧联合格包保持评价格，仍有精确组合方法边界；不外推到任意层数的其他算法或高围长输入。另有N90真正模4而非各质域的固定物理配置矛盾（独立262144组第一副本系数检验，未声称全N90最小支持），K3软所有者重匹配原384变量640行独立真实D0（旧全图翻转D6），及低亏格布局、目标接触秩、多端口整数差区条件算法。通用固定间隔、NP准多项式和BPP仍未证明。

## 23:45–23:50 UTC 补充

[23:45 批次](../dot-research/np-bpp/2026-12-27T2345Z/README.md)、[23:50 批次](../dot-research/np-bpp/2026-12-27T2350Z/README.md)。有限阿贝尔格胶合定理刻画局部整数格限制传递到另一投影的精确指数（包括仿射偏移、对偶方向、斜率下界变化），独立枚举7905个二维同余限制通过。在同一低围长E7固定物理载体中，秩5紧联合格包精化后，新的标量读出可配合有符号资源重配，最终只用非负加权标量证书得到精确E30K；秩5仍用于获取整性信息，不能省略。实际六点菜单可完整获取64种仿射二值读出，其中32种不在原字典中。另有自由+有限挠群切口接口动态规划、局部仿射纤维的列拟阵宽度继承、整数线性截面在扩展图上的严格阻碍与非线性多数修复、带整数折点的有符号配对凸目标最邻近立方体性质，以及2SAT全局可行菜单约简后的精确子模规约（独立四变量30,928个规约检查通过）。固定K3参考紧的所有者重配逐行复算D6→0，低分裂秩的面布局获得条件准多项式组合算法。仍非通用高围长固定间隙算法或NP包含关系。

## 23:55–00:00 UTC 补充

[23:55 批次](../dot-research/np-bpp/2026-12-27T2355Z/README.md)、[00:00 批次](../dot-research/np-bpp/2026-12-28T0000Z/README.md)。完整布尔平坦集整数仿射格包的低秩边界：秩≤4的整数格更新仅是实仿射交集（包括秩降），无额外有限指数损失；秩5的先前低围长E7构造是此机制首个严格反例。四维的4368个五点单纯形分类、336个非单位行列式例的全部整数仿射布尔函数与格包均经独立精确复算。固定六读出模型的所有38个秩≤3平坦集稳定，秩4却降实维2，普通实线性松弛全维；不声称整数割平面下界。另一方面，抽象Walsh单纯形在全格包稳定时，秩3虚拟读数仍可生成指数大小字典，固定16点独立生成65536个函数；非实际物理载体、非任意算法下界。整数切口接口短正合序列精确表达细化跨切口新增秩与挠群；C4实际连通Fano细化保留全部精确词而同标签cycle superchart剩余秩≥N/210，限定方法。另有箱积分格非线性整数回填、完整所有者图表存在性等价（非机械求解）、2SAT强逻辑调制子双符号足迹刻画。既有高围长普适确定性上界与NP包含关系状态不变。

## 00:05–00:15 UTC 补充

[00:05 批次](../dot-research/np-bpp/2026-12-28T0005Z/README.md)、[00:10 批次](../dot-research/np-bpp/2026-12-28T0010Z/README.md)、[00:15 批次](../dot-research/np-bpp/2026-12-28T0015Z/README.md)。低秩闭包层次推进到了真实正三次连通物理实例：N=63K(n+1)的低围长YES族，实际固定物理读数的秩<n闭包始终保持L_*整数子图表，秩n真正钉住最后一个聚合位；方法边界，不是任意求解算法下界。固定N504详细数据，独立全2^17底座枚举六个真二值词，一共3528实际行检验及模65521秩355，保留整数反见证也满足全部物理行。隐式仿射布尔评价字典查询经完整硬币方向分组、TU流与有限指数例外周期获得条件性精确算法，独立余类三角例638个查询全过；任意给定降秩子图表的扩展查询可表达子集和或精确覆盖，不是全局枚举或通用下界。真实立方图流近字整数回填上界O(D log(N/D))（测得扩张等条件），固定N90合法D6修复平方距离12精确；指定typed iid lift上的均匀熵/Hellinger多数近似输运是另一条件机制。C4低维支撑拆点严格比较，C3旗标拟阵、层状计数与tropical Plücker四点树度量给出互补的封顶目标优化后端，B4链上条件化保留测得强调制子而一般反例仍在。通用高围长固定间隙和NP包含关系未证明。

## 00:20–00:25 UTC 补充

[00:20 批次](../dot-research/np-bpp/2026-12-28T0020Z/README.md)、[00:25 批次](../dot-research/np-bpp/2026-12-28T0025Z/README.md)。实际固定正间隙 NO 闭包方法边界从低物理围长底座，经指定typed iid熵间隙和同类型修复，严格扩展到连通正三次对数RAW围长库存；实际合法奇偶缺陷D≥N/[3(1426636800000)^2]，重复稳定整数子图表保持于全部原始固定坐标秩≤g_source−2闭包更新，阈值Ω(log N)。积分证明独立审查通过，源普通2CNF是容易的；仅指定无分支固定库推理方法边界，非任意算法下界。C4真rank2子图表最小拆点剩余秩用同色非桥交换和图拟阵奇偶优化精确求得，9064例与完整有限搜索相合；独立法向分量直和和电路字典的组合表达另有条件结果。Graph余类共享储备、路径流/自适应割及odd spindle分离、平面对偶Tjoin和有界亏格+固定负奇点数的查询都有实际参数条件；有界亏格margin网格证书不是原问题NO。C3实际N300权重控制中参考紧校正克服所有锚树的停滞，加权缺陷4→2但未加权2不变。B4偏序奇偶纤维的2CNF精确认定、NAV低重叠必要奇偶约束的Tjoin最近投影皆非通用完整修复。NP准多项式随机时间和NP⊆BPP继续未证。

## 00:30–00:35 UTC 补充

[00:30 批次](../dot-research/np-bpp/2026-12-28T0030Z/README.md)、[00:35 批次](../dot-research/np-bpp/2026-12-28T0035Z/README.md)。整数查询中，先获得实可行的总溢出小于1的解，再利用实际TU整数优化将溢出精确降零；有界亏格上舍入网格与分数周期区间截断形成条件性新证书。固定小例真实基础储备不可行而实溢出1/10/整数溢出0，独立复算。相关余类T-join优化进一步避免彼此独立最坏扰动。一般给定抽象单纯形的奇偶流查询已含经典困难问题（小容量仍然如此），非原生B2下界。C7严格接受条件下可从真实原始签名重建某些2CNF编译族并精确求解，说明前述固定库闭包障碍不阻止其他算法；OR3选择器森林底座和高RAW围长固定间隙族的同类局部闭包边界另行证明，源随机存在不是一般NP归约。NAV真实相干区域三端口提升和分数Shearer条件的整数近似回填，N468控制独立验证私有相位距离任意重复词至少72、D6近词全物理行修复、平方距离2、结果不同于预定构造。C3实际互斥端口匹配/局部化两种条件后端达真实固定控制D3→1，B4多奇偶约束的结构化SP与秩XP精确识别，C4通用电路容量组合有限归约均保留参数边界。普遍目标仍未证明。

## 00:40–00:45 UTC 补充

[00:40 批次](../dot-research/np-bpp/2026-12-28T0040Z/README.md)、[00:45 批次](../dot-research/np-bpp/2026-12-28T0045Z/README.md)。OR3源图完整森林仿射布尔读数字典扩展至实际物理配对纤维与重复子图表：完整独立书面审计通过，五个固定局部整数菜单穷尽30/94/108/88/160个函数，零缺失/多余/局部化错误。因此在该真实高RAW围长固定间隙NO族中，秩k满足4k<源Berge围长时，还允许由实际测试布尔菜单自适应合成仿射布尔新读数，都无法排除非空L_*。限定该推理机制，不是任意算法、虚拟非线性或割平面下界。给定抽象偶数核心的星形图可用二进制容量bmatching精确查询，深度2树已含经典奇偶流困难族；星形加固定额外流秩的例外可由固定奇数割约束、参数投影及固定维整数规划精确求解。固定秩1样例的三个参数各355912个奇数割子集独立复核，均最小1。C4容量配对拟阵的GF2 Pfaffian系数与截断环行列式后端，B4机械模块树/近SP与分隔器实控制，C3参考安全收缩（实际N165精确D0，N75严格证书损失且存在平局解），NAV真实整线性投影端口三元组覆盖的高围长维数边界（例外端口≤15倍真实零空间）皆是有明确结构条件的子结果。通用NP准多项式随机时间与NP⊆BPP仍未证明。

## 00:50–00:55 UTC 补充

[00:50 批次](../dot-research/np-bpp/2026-12-28T0050Z/README.md)、[00:55 批次](../dot-research/np-bpp/2026-12-28T0055Z/README.md)。对真实OR3高RAW围长固定间隙NO族的局部偶奇律，利用正交私有选择器/配对残差构造正定伪协方差，所有真实整数标量割线与秩≤5直接联合仿射下界均伪有效。随后对偶格短投影、最近平面、Schur协方差与Banaszczyk覆盖给出增长秩边界；高斯Poisson二阶矩进一步严格证明120t³<源Berge girth时的直接联合仿射下界均伪有效，双独立审核通过。限定直接下界证书族，不主张联合最优格包、任意虚拟函数、所有算法或NP下界。Graph DPV强分离格点期望时间在测得额外净秩O(log²L/loglogL)时提供条件随机准多项式查询，多块星形及有界容量hub覆盖参数互补，均非任意实例。C4分级稀疏容量/目标因子半群行列式系数与signed非单调k条件，C3文字命中掩码跨度、对偶列拟阵平坦集与规范最大跨度最小费用匹配，以及B4局部同syndrome弱化外部需求核压缩，都具明确实际参数/可行性条件。NAV两精确父词坐标混合的实际匹配实例常量D6仍可h0，单个整数回填距离却为对数尺度；非线性回填需要单独真实需求割条件。普适NP目标仍未证明。

## 01:00–01:05 UTC 补充

[01:00 批次](../dot-research/np-bpp/2026-12-28T0100Z/README.md)、[01:05 批次](../dot-research/np-bpp/2026-12-28T0105Z/README.md)。增长秩直接联合仿射下界的高斯Poisson证明进一步利用新增私有参数组对实际投影残差的方差贡献，把触及森林预算降到96t²<源girth，平方根对数规模的秩障碍经独立完整审核通过。严格紧SPD联合块必须选择完全部短跨度，局部奇偶森林布尔词的整数仿射包投影保留实秩、指数整除2的幂；同行独立审核通过，但全局多次紧格包不保证保持整数格，局部奇偶方程合取可能不一致。单实际OR3局部奇偶支持的32个整性仿射二值读数与全满足菜单20个之差，说明不能把伪紧读数当成全菜单Boolean限制。C4接受Pf系数标记和Hankel湮灭子商代数、GF(2^97)巨大带符号范围的少禁止值筛选为条件精确系数机制。C3真正容量1部分/全部token incidence的参考紧赋值拟阵匹配，固定N117/N144控制真实D3→1，代理不保证原目标全局最优。Graph奇数边Euler/Tjoin内点修复是确切可核验充分结构；NAV真实匹配expander两父词一致错位最优O(Q/γ)及分离缺陷0界（同行审核通过），两父词虚拟需求割仍需实际核验；匹配区域三元割分类给出低围长局部条件，不外推高围长。B4固定syndrome需求宽2投影识别可解与宽3的3CNF-UNSAT等价是抽象投影边界。普遍NP目标未证。

## 01:10–01:15 UTC 补充

[01:10 批次](../dot-research/np-bpp/2026-12-28T0110Z/README.md)、[01:15 批次](../dot-research/np-bpp/2026-12-28T0115Z/README.md)。实际OR3高RAW围长固定间隙NO族的完整紧资源证书机制：指定局部森林全支持概率微扰保留PSD、实际每行等式和物理二值对角矩，若整个正权紧资源恒等式由秩t的真实联合下界等构成且g>192t²+2，各参与块在完整局部满足菜单上均紧；其真正联合最小整数格包及允许的菜单仿射新读数合成和后续迭代仍保留非空L_*。全证明独立审查PASS；独立四子句链控制16个微扰集/77个局部概率律/4624个配对矩比较零差。仅完整紧资源机制，不适用于孤立联合块或任意推理。NAV-C7实际高围长密边界相干区域的真Boolean非线性一致性/回填与大部分三元关系无真实线性见证为独立审核的局部结果，非全局求解器。Graph残余有向流薄森林、奇边trail配对、Walsh中性类及低slack真实割约束均限定可核验条件，B4私有syndrome耗尽后的区域组合在512固定对照精确重放，C4正规/图拟阵奇特征Pfaffian截断Taylor准确筛选，C3真实容量3全使用代理改进N150加权6→1但代理最小2，均非普适源优化。NP准多项式随机时间与NP⊆BPP尚未证明。

### 2026-12-28 01:25 UTC 增量

- 实际固定间隙、正三次、连通高原始围长的 OR3 像存在次数 Ω(N^{1/(C+1)}) 的 SoS 方法障碍。由短边界 XOR Fourier 伪期望沿三次实际选择器及物理成对云多项式映射转移，图线独立审计通过；不是一般求解器下界。[证明](../dot-research/np-bpp/2026-12-28T0125Z/proofs/B2-native-actual-highRAWgirth-fixedgap-OR3-XOR-short-boundary-Fourier-SoS-equivalence-pseudo-polydegree-positive-cubic-selector-pair-cloud-typed-lift-method-obstruction-proof-20261228.md)。
- 实际密端口非线性区域组合、光谱近似分块可核验条件，局部真实菜单和全局协调仍有区别。C4 整数值多项式固定因子归一化可低次数计算真二元配对拟阵 jet，并由 108 个整数网格检查独立复算；高估值严格例会正确地无当前层见证。Graph 局部切割收缩及 C3 混合救援掩码仅在各自可验证条件下成立。

全局 B2 准多项式、NP⊆BPTIME(n^{O(log n)}) 和 NP⊆BPP 尚未证明。

### 2026-12-28 01:40 UTC 增量

- 在任意固定 a<1 情形，缩小实际类型覆盖的层数仍可保证原生固定间隙和对数围长，显式 SoS 次数下界 Ω(N^a)；系数依赖 a，非线性次数或一般算法下界。独立审计及有限类型换边检查通过。[证明](../dot-research/np-bpp/2026-12-28T0135Z/proofs/B2-native-actual-highRAWgirth-fixedgap-small-polynomial-sheet-iid-typed-lift-per-incidence-disjoint-cycle-donor-tail-nonseparated-repair-near-linear-SoS-degree-proof-20261228.md)。
- 实际可验证行三着色的 3DM/B2 转为仅容量1/2的奇偶流。直接强健割收缩不能非平凡压缩，而保留原有偶值材料的限制修复恰等价于函数伪森林匹配模式和2SAT。独立有限检查 120 个小库存、1440 个基线；实际高围长三覆盖正例，仅限制求解，不把 KEEP NO 当成一般 NO。[证明](../dot-research/np-bpp/2026-12-28T0140Z/proofs/graph-audit-actual-row-colored-native-B2-cap-one-two-parity-flow-half-material-functional-exchange-pseudoforest-two-mode-2SAT-exact-KEEP-repair-highgirth-three-cover-proof-20261227.md)。
- C3 真实缺陷下界的缺失类动态秩条件及其线性秩反例、C4 奇素数指纹与特征二群代数及全异匹配展开、B4 全局隐藏坐标消元和内在切口秩、NAV 共规范中值菜单的最小不一致优化，均按各自适用前提归档；多数封闭菜单的零不一致判定自身已是2SAT，不要求共规范。没有一般结构保证。

### 2026-12-28 01:50 UTC 增量

- 实际高围长正三次区域可实现九态 GF(3) 算术表；非多数封闭、非 GF2 仿射，实际两侧固定间隙控制已独立审查通过。完整区域表和可验证类别边界集合是算法前提，非任意原始库存解析。[证明](../dot-research/np-bpp/2026-12-28T0145Z/proofs/B2-native-actual-highgirth-robust-finite-positive-template-macroregion-dense-port-equality-link-retraction-nine-state-Z3-addition-packet-categorical-column-support-bundle-recognition-GF3-two-sided-fixedgap-control-proof-NAV-C7-20261228.md)。
- 实际 ranklight OR3 角色盲解析的固定真实库存 N2856 精确 W952 D0；N2268 非目标2CNF 明确 UNKNOWN。近回填独立复算真实缺陷6→合法奇偶缺陷12/真实缺陷18。一般度数/秩与解析完整性无保证。[证明](../dot-research/np-bpp/2026-12-28T0150Z/proofs/B2-native-actual-ranklight-OR3-selector-role-blind-raw-parser-heavy-zero-branch-exact-alias-parity-equivalence-private-pair-menu-source-projection-weighted-odd-near-backfill-legal-trim-proof-20261228.md)。
- 三态硬洞有序次模识别的本地穷举 262144 表/8640108 order tests 与实际短围长三次载体验证通过；有限代价无洞识别及阈值最小割为已有技术。C4 可符号化拟阵菜单与二元混合符号配对后端明确限定在可认证菜单，已有 KKR even Δ-matroid edge-CSP 可处理更广的显式可行性类；不宣称新的普适易解性。
- 真实行着色 KEEP 受限加权缺陷精确化为未匹配半材料证书、仿射约束及条件冲突搜索，作者固定复算340基线/19207子集。C3 聚合 LP 动态秩和组宽折衷、C7 活动综合征提供者拟阵交真控制（图线审计通过）、NAV 统一 J 光谱近似分块（非精确解析，不能保证端口质量）。普适准多项式随机时间仍未证明。

### 2026-12-28 02:00 UTC 增量

- 原生 A 列拟阵若可验证为图拟阵，奇校验最小重量直接转化为图上的 T-join，非一般算法；有真连通高宽 Berge3（非对数围长）固定间隙正反族，两项有限正反控制全复算。[证明](../dot-research/np-bpp/2026-12-28T0200Z/proofs/c3-native-actual-graphic-parity-column-matroid-Tjoin-exact-odd-weight-backfill-cubic-pair-connected-highwidth-true-legal-gap-YES-NO-proof-20261228.md)。
- C4 正代价局部律 LP 通用紧支持交，配合已核验的符号化拟阵或广义拟阵虚拟基，保证达到实物最优值。900/660 行普通 OR3 真缺陷均精确25，包含可变基大小与非平凡增广；只对可核验紧面结构，不是一般积分性。
- C7 活动支撑一侧均匀奇偶下的 cographic Hall 真源求解器已审计通过，后续全同号互补 A、平衡 B 的匹配及额外注入为另一限定正结果；任意混号 A 不可直接重定向。C3 平面守卫源 T-join 已独立固定脚本复算；Graph 受限 KEEP 加权路径/环缺陷预算算法、正的受限缺陷且全局 YES 的高围长控制，非全局 NO。NAV 实际光谱结构获取及 C7 原始秩轻角色解析已独立证明审查通过。

一般 NP⊆BPTIME(n^{O(log n)}) 与 NP⊆BPP 尚未证明。

### 2026-12-28 02:10 UTC 增量

- 实际原生核读数图拟阵（不同于上一节 A 列图拟阵）可表示奇重量的 signed Ising，核验曲面嵌入及同调标签再经 Pfaffian 随机精确后端。两个 genus1 实际短围长反/正例独立脚本复算，K7 全198440合法词最小缺陷3，K333 真精确重量9。图性/亏格前提不能推广。[证明](../dot-research/np-bpp/2026-12-28T0210Z/proofs/c3-native-actual-graphic-readout-matroid-Ising-verified-genus-homology-labeled-Tjoin-port-matching-Walsh-Pfaffian-randomized-exact-K7-K333-proof-20261228.md)。
- NAV 真实高围长原始物理端口尺度多数平滑与反射守卫双球面谱识别，目标是实际边界/子类型而非精确区域和模式ID；语义识别要求原共享材料至少接入两个原区域。C7 固定匹配环 DP 4096 全控（240 个固定失败仍全局可满足）与 KKR 已知 coverable Δ-matroid 专门判别。C4 通用紧双对偶 parity-bit even Δ 数学证书，经已有 KKR 约束精确求解可达 LP 最优检测；紧系统 NO 不等于原问题 NO。普通 OR3 660/705 行复算最优25，非 KKR 实装声称。
- B4 已知 STP 理论内的可验证 SCC 传输及精确支持闭包，五态短围长真实立方载体，六组原始行验证。Graph 受限 KEEP 两前驱比较秩与实际别名商对奇偶缺陷优化，真实高围长非零受限值仍可能全局 YES；该别名图法在高围长只能接受独立小因子，诚实边界记录。

### 2026-12-28 02:20 UTC 增量

- 在实际原生矩阵 A 的增广目标列 [A|1] 可核验为正则拟阵时，符号化 TU 的根回路最小 L1 验证给出奇校验最小重量精确 LP。严格非图拟阵 A 但增广正则的 N27/N81 短围长真载体，以及 A 正则但增广非正则的 K7 Fano 反例，均独立审计通过。未运行一般 TU 签名/LP 后端；有限控制验证给出的证书。[证明](../dot-research/np-bpp/2026-12-28T0220Z/proofs/c3-native-actual-augmented-target-regular-matroid-TU-rooted-circuit-LP-exact-odd-weight-split-apex-monodromy-highwidth-N27-N81-Fano-negative-proof-20261228.md)。
- C7 已知 KKR 后端结合真 2SAT 区域的实际边界精确投影；满足 bijunctive Δ 的隐式成对关系恰可分解为强制位、隔离符号别名对、符号 AMO 团。完整审计、65808 个至4元非空关系全复算；实际 N108 巨区边界18、九个真蕴涵。无固定边界大小前提仅限已验分解，不是普适分解。[证明](../dot-research/np-bpp/2026-12-28T0220Z/proofs/B2-source-actual-bijunctive-delta-matroid-complete-signed-alias-isolation-AMO-clique-classification-implicit-pair-projection-no-boundary-cap-hybrid-KKR-giant-balanced-zone-proof-20261228.md)。
- C4 已知 KKR 最小不一致标记，两辅助奇偶目标精确得到实际紧菜单不一致数，真局部松弛代价和斜率给物理修复上下界。独立66个控制/2750464 因子侧实际枚举零差，奇环 J=(2,1)；完整局部软代价域与可核验紧菜单为前提。Graph 实际低重量像空间的图商和线性余维受限界；无别名时余维线性，非普适压缩。NAV 阈值舍入对原始语义型端口恢复改进，尚无完整模式划分。C3 图读数亏格同调后端已独立审计通过。

### 2026-12-28 02:30 UTC 增量

- 原生 ranklight OR3 盲解析再接实际 grouped exact5 角色符号恢复、普通匹配+额外 Hall 匹配：固定实际 N19152 源9/15，全19152真物理行满足，W6384；原初匹配源缺陷3、额外匹配3纠正，独立复算。另一 N2856 原始 OR3 有效但不满足 grouped exact5，明确 UNKNOWN。仅实测结构类。[证明](../dot-research/np-bpp/2026-12-28T0230Z/proofs/B2-native-actual-ranklight-blind-OR3-to-grouped-exact5-scope-recognition-canonical-sign-restoration-matching-nonlinear-extra-backfill-N19152-exact-composition-proof-20261228.md)。
- NAV 实际构造高围长 raw 的抗编辑 Gram SDP 模式聚类和物理重复频次解析、双向近似源 gap 保持，两部分独立证明审查 PASS；根另以72个有限投票控制、112128 forward 与15520 reverse赋值复算误差界。不是实际 raw SDP 实验或已解源。此前双球面守卫语义校正也经独立审计通过。[证明](../dot-research/np-bpp/2026-12-28T0225Z/proofs/B2-native-actual-raw-robust-adversarial-mode-cloud-SDP-unit-Gram-spreading-expander-Poincare-healthy-center-ball-clustering-frequency-source-incidence-parser-two-way-approximate-gap-decoding-proof-NAV-C7-20261228.md)。
- C4 实际着色二部匹配的全简单环单色根转移强条件可经多项式 TU 认证，并利用已知 M-convex 性饱和，N135 高色秩26 真实正例；非一般低秩。C7 真成对投影结构删除 FPT 在 N117 边界21 区域一个根使两分支可分解。C3 实际同类型秩安全2/3/4 换边局部完备二分，阻塞常矩阵精确损失1，独立有限4165 S/394385 置换，非普适安全换边。Graph 全局付费第三选项奇偶商与实际合法修剪，非错误商不可达才是真精确 NO；受限带权 KEEP 原问题全局 YES 的 NP-hard 方法边界。NAV 真隔离守卫 pinned GF2 鲁棒定理不保证在任意噪声恢复图上求解。

一般 NP⊆BPTIME(n^{O(log n)}) 与 NP⊆BPP 尚未证明。

### 2026-12-28 02:40 UTC 增量

- C7 真有理仿射等读数结构解析；可验证的完整实核重复图表不需 GF2 近半分布分支。固定 N1680 模素数秩1177+503独立整数核向量证书，845040 实际整积验证，1014 真等价类无零，W560 全精确。非任意 lift 接受、近词可离开实线性等式。[证明](../dot-research/np-bpp/2026-12-28T0240Z/proofs/B2-native-actual-real-affine-ranklight-OR3-selector-role-blind-alias-parser-no-GF2-nearhalf-required-exact-force-menu-source-projection-N1680-certified-rational-kernel-control-proof-20261228.md)。
- B4 完整与四个真实行平面的稀疏三阶射影识别、实测 H-coset 重数低重量完整性证书。小真实短围长立方对照与分析性的既有 ranklight 高围长转移；固定 N40320 巨核诚实阴性，243不同非零法向、128实际行平面，504相交平面三维跨度仅2行平面，零合格，未重新求解/调参。[负例](../dot-research/np-bpp/2026-12-28T0235Z/proofs/b4-fixed-N40320-projective-panel-structural-rejection-20261228.md)。
- C4 实际 native 局部颜色匹配真菜单/加权槽位拟阵交：连通短围长强制 NO 构造任意物理字 Q≥t/2，法律重量 D≥2Q/3≥N/45，接受局部近词 D=N/10。C3 真实同类型换边付秩后不同类型补偿的代数恢复，几何安全需实测供体。Graph 最大自由对纯二元余综合征秩确算、全局枚举不强于原始核；实际小分量与合法近修剪可用。NAV 近似源词和观测守卫 GF2 一致时可实际回填真近词（已独立审计），非自动噪声一致性或源求解。C7 观测签名 exact5 修复仅有明确同类损伤对齐前提。Graph 真实零极化奇次仿射结果在前17库存无额外秩，连接 Fano21 行首轮严格常量矛盾，非任意迭代或高围长障碍。

### 2026-12-28 02:50 UTC 增量

- C4 真原生 A/B 着色匹配构造可扩至同尺寸任意可核验三边连通三次二部图 Γ；在实测低额外核/Fourier 偏差条件成立的高围长 lift 中，实际法向重数、稳定子、常量传播给出盲两侧真精确区分。继承 IID 全词间隙和有条件接受保证，较大 e≤⌊log₂L/16⌋ 的傅里叶扩展在继承条件下以高概率通过，非一般输入性质；独立 Graph/NAV 审计通过，同尺寸 N150 真实基底与 e3/e4 合成频次算术复核（非新实际 lift）。[扩展](../dot-research/np-bpp/2026-12-28T0250Z/proofs/c4-benign-native-AB-arbitrary-3edgeconnected-Gamma-same-size-paired-greedy-disjoint-star-fixedgap-NO-and-Fourier-multidimensional-heavy-coset-highprob-ranklight-acceptance-addendum-20261228.md)。
- NAV 实际全跨区域共享的三重算术模板、可编辑误差控制的盲模式/变量频次及私有度标记，精确 GF3 束和相反右端键值计数。特定构造族的高概率盲双侧区分，不要求输入语义分区；独立两线证明审计通过，未跑新 raw 库存。[证明](../dot-research/np-bpp/2026-12-28T0250Z/proofs/B2-native-actual-all-cross-highgirth-Z3-macroregion-triplicated-template-integral-port-allocation-raw-mode-frequency-equality-component-degree-marker-blind-arithmetic-contradiction-distinction-proof-NAV-C7-20261228.md)。
- C3 循环覆盖的 Fourier 秩保持/既有围长翻倍精确 YES/NO 保持，已独立审计；有意小抖动训练分布同时保持秩与围长却压低合法间隙（N2406 固定控制 D78，基础 Dmin2/6）。不把秩保持当间隙保持，也不说全均匀随机失败。B4 真行平面因子核、给定巨型剩余结构 K3,8 核维19，只是结构复查而非新优化，对有限新载体验证。Graph Fano 合法 D=10N/63（m可整除9）和任意词 q-star 密度/右逆系数校正限定证书，不能推成普适下界。C7 J1 真守卫的有限深度传播+盒LP鲁棒修复以提供守卫近似标签为前提，不能直接组合大 J 几何识别。

一般 NP⊆BPTIME(n^{O(log n)}) 与 NP⊆BPP 仍未证明。

### 2026-12-28 03:00 UTC 增量

- C3 确定性逐位 3 幂循环覆盖，对每个实际边的最后约化电压约束分组，利用每次至少两种秩安全选择进行半衰；解析证明多项式规模从低围长到对数围长的 **精确** YES/NO 保持（不保持固定正间隙）。NAV、C7 独立审查与根证明复核通过；固定 NO N6→162,g≥8，YES N9→729,g≥12 全物理验算。另有三倍围长解析加强未做同类三倍数值测试。图列拟阵、图读数、增广正则条件在纤维常数核下保留；不能据此推出主承诺或普适 NP 结论。[证明](../dot-research/np-bpp/2026-12-28T0255Z/proofs/c3-native-actual-deterministic-digitwise-3power-cyclic-rank-preserving-edge-local-voltage-halving-polynomial-loggirth-exact-lift-structural-matroid-transfer-proof-20261228.md)。
- NAV 原始构造高围长三状态全跨置换包和鲁棒近似源图：已知 Unique Games SDP 舍入用于结构化源固定间隙，Graph/C7 独立全审核，根 972 实际模板行检查；随机置换高源围长 NO 不靠局部小矛盾。无一般 NP 难源或通用 B2 求解器。[证明](../dot-research/np-bpp/2026-12-28T0300Z/proofs/B2-native-actual-all-cross-3state-permutation-packet-degree-marked-blind-noisy-source-chart-fixedgap-unique-games-Gaussian-Gram-rounding-growing-source-girth-control-proof-NAV-C7-20261228.md)。
- C4 任意混合 A/B 实际法向支撑稳定子、真假局部平面识别、全 odd 字上的带权 T-join 最优独立审计通过，N45/60/150 复算 Q0/3/3，合法修剪 D0/2/2；不是所有合法字最优。测量基底扩张时将正的线性 odd 最优转为所有字固定间隙的证书（待审）。C3 全均匀循环固定基底谐波反例仅 p→∞，不是多项式增长基底或全独立置换间隙否定。B4 任意二端口压缩匹配、Graph Witt 线性物理证书子集与森林秩下界，C7 稀种子 guard funnel 独立审计（参数耦合未闭合）。

### 2026-12-28 03:10 UTC 增量

- NAV 固定有限非空关系语言的正 onehot 有标记通用模板、全跨高围长物理实现和盲近似逆；可保留真实源 gap 到原生，以及与源最优的双向近似关系。固定发生次数三的条件可由带等式环的有界发生次数源完成（常数损失），但原始硬源问题仍然存在；C7 近似逆 §§4–6 独立审核通过。根四个显式有限模板的空/常量/相同支持和 1788 物理行复算。不是任意原始 B2 解析或一般 NP 求解器。[证明](../dot-research/np-bpp/2026-12-28T0305Z/proofs/B2-native-actual-universal-fixed-finite-relation-positive-onehot-selector-template-degree-marker-all-cross-highgirth-raw-approximate-inverse-noisy-source-optimum-two-way-robust-backend-transfer-proof-NAV-C7-20261228.md)。
- C4 全支撑稳定子实际有符号阶段分解及加权匹配，真实 N88 非零阶段最优 odd Q4 对零阶段 Q10，全16384 odd words/1441792 行检查。B4 终端可选匹配的普遍有符号别名及跨枢纽容量树压缩，C3/C4独立审核，根65808支持集及真实新立方控制；别名类大小≤2 和初等 flip 图完整查询；联合可测条件阶段≤N、每阶段分支2^b，无普适小b。[B4证明](../dot-research/np-bpp/2026-12-28T0305Z/proofs/b4-matching-universal-terminal-signed-alias-capacity-tree-nonlocal-line-hub-equality-compression-growing-cubic-region-proof-20261228.md)。
- C3 奇数纤维且秩保持的 coset-majority 修复充分条件可转移固定间隙；但所有单位综合征均小修复在大围长时受严格下界阻碍，单位综合征可能非法律词，不能推出法律专用修复不可能。Graph 真实混合 A/B 所有词 Lagrange 精确匹配条件及最大 packing 3倍法律奇偶近似，N45真实固定控制，非一般最优。C7 稀种子路径条件识别的误差耦合仍未闭合；Graph F4 supplied-chart 混合二次蕴涵，拟造 N24 实物违反法向重数守恒，明确未构造成功。

### 2026-12-28 03:20 UTC 增量

- C3 在既有全 IID 高围长固定间隙/秩轻/双侧均匀模式结论下，额外一维核可经清洁远距离同池非 series-class 秩提升精确补偿；实际短 base cycle 给 series-class 大小≤Lg0/G，从而保持连通性、围长、+2 行级真间隙误差和完整精确重复核。常数接受概率，NAV、B4、C7 独立证明审查通过；未运行高指数实际 lift，根独立36个小覆盖8190对实际 rank 条件和连接、52979平衡联合轮廓、显式 series 反例控制。[证明](../dot-research/np-bpp/2026-12-28T0315Z/proofs/c3-native-actual-full-iid-fixedgap-loggirth-exact-rank-both-shore-uniform-mode-same-pool-series-class-connectivity-rank-up-compensation-proof-20261228.md)。
- C3 已接受 IID lift 的均匀法律词线性-对数稳定性，足够近的法律词可用无原始纤维标签的实际 GF2 读数类别多数投票纠正为真精确，阈值量级 L/log n。C7/NAV legal modulus审计通过；不保证找到近词。[近到精确](../dot-research/np-bpp/2026-12-28T0320Z/proofs/c3-native-actual-full-iid-exact-rank-blind-physical-readout-class-majority-near-word-legal-exact-correction-raw-source-dictionary-free-proof-20261228.md)。
- NAV 真 forcedzero 标记中性逻辑和正三次 occurrence clouds，经精确秩、固定 gap 的 IID lift 构成任意固定有限语言的构造像精确原始逆解析；实际 N25284 固定基底原始矩阵恢复1204逻辑行、28中心、原3行，真词2个与50568物理检查，独立 Graph §§1–6/C3 §§4–6 审查通过。非新实际巨量 lift 或一般源算法。[证明](../dot-research/np-bpp/2026-12-28T0320Z/proofs/B2-native-actual-parity-neutral-forcedzero-sixrow-tag-unique-logical-normals-occurrence-cloud-cubic-exact-rank-fixedgap-lift-blind-exact-source-inverse-legal-backfill-proof-NAV-C3-B4-20261228.md)。
- C4 两阶段稳定子实际 N90 两真精确分支和 target-safe 孤点选择性 pin；条件继承 ranklight 高围长，无超过完整UP保证。Graph actual allforced singleton deficiency FPT、混合只在测量组件度有限时有条件 FPT。C7稀种子 funnel 的精确吸收分析改善边界错误相对种子质量，独立 Graph PASS，最终端对端误差参数仍未闭合。

一般 NP⊆BPTIME(n^{O(log n)}) 与 NP⊆BPP 尚未证明。

### 2026-12-28 03:30 UTC 增量

- C3 奇宽精确秩 lift 的局部化直和，实仿射与 2-primary、SOS/SA exact-one 次数保持投影/提升以及给定 mod4 行计数的零和解与真实纤维可选位。C7独立审核通过，条件输入是已知行计数轮廓，非无约束轮廓搜索。独立补充真环形短围长 N21/63/105 全实秩、GF2 核3/7/11，旧 K7 det576，后续饱和核安全混域图表定理正在整理，非本批声明。[证明](../dot-research/np-bpp/2026-12-28T0325Z/proofs/c3-native-actual-odd-width-full-iid-exact-rank-localization-two-primary-true-real-affine-weighted-LP-degree-preserving-SOS-SA-prescribed-mod4-row-count-zero-sum-pin-decoder-proof-20261228.md)。
- Graph 实际已测 raw 商常值物理词的精确合法重量上限奇偶优化，带两个整数资源的匹配/Pfaffian 插值和同一随机标记回填；N45 完整商词262144 对照，W15 D4；任意合法真最优2，严格不能等同。[证明](../dot-research/np-bpp/2026-12-28T0330Z/proofs/graph-audit-raw-actual-quotient-constant-legal-capped-parity-two-resource-perfect-matching-bivariate-Pfaffian-exact-one-sided-backfill-proof-20261228.md)。
- B4 实际加权三标签以上表示容量 pin，严格真立方短围长载体，密度/成对折叠未固定中心而容量能固定，根实际控制均精确，C3/C7独立审计通过。C4 E相位仿射族横跨限制；真实 Fano/AB 配对 YES／NO 基底任意词 Q charge 及继承 ranklight 高围长分析，待审。NAV 精确构造逆解析的 blind legal near 源译码及非严格改进回填 Hamming 界独立C3审计通过，非初始近词获取。状态专属标记F5构造（C3后两节审计）限定既有高围长非局部可解源像。C7稀种子实局部响应参数归一化的 guard LP 误差深度无关，NAV 独立审计；绝对端口规模和最终 source gap 耦合未闭合。

### 03:35–03:45 UTC: 跨域核、类型反演与局部近似
- C3 整数饱和核/实际 Bockstein 半行，将二元精确合法候选安全限制在真实可提升的空间；K7 核维数6→0，旧固定 NO 控制。不能作为通用小核保证。
- NAV 九倍 simple-cloud 的完整类型还原，N2709 固定复算所有细纤维。双向硬 SOS/SA 指标约束证书给出定量次数转移，C7 独立通过；不含软间隙或一般算法。
- B4 保护重法向近词控制 N3171/8253/20391；C4 终端缺陷权重修补 N3540；均复算原矩阵，仍缺通用误差界。Graph 完整混合 A/B 细纤维和两 N45 真物理 packing；独立验证不存在精确覆盖，限制为特定结构的基底重复词。全部证据见 [0335Z](../dot-research/np-bpp/2026-12-28T0335Z/README.md) 与 [0345Z](../dot-research/np-bpp/2026-12-28T0345Z/README.md)。

### 03:50–03:55 UTC: 误差尺度与缺陷参数
- C3 旧 K7 真物理合法词 D6→D4 半行/分量控制；NAV 中性标签底座整数像饱和（不是任意 raw 全素数结果）。C7 随机四倍 funnel 真角色漏识别累计误差的统一条件化估计，根审计通过；错误角色选择未解决。
- Graph 混合 A/B all-clean 上界2k、付费 dirty block 的 N^{O(k)} 真基底精确算法；全强制型借助连通 patch 和颜色编码达到随机 2^{O(k)}poly(N)，只对验证图的基底/重复词。N45 两实际基底证明最小合法缺陷2；不等于任意 lifted 词最优。四端口完整局部签名资源条件的反例独立复算。
- NAV/C3 固定 tiny δ 每纤维稀疏非零 syndrome 线性膨胀，隔离编辑后保留；实际合法 D≤cL/ln(en) 才能精确 class-majority，Hamming≤32D。无初始近词获取。
- C4 真材料权重所有者保留不变量、span pin 与 SFM rank/mass 参数；原 N3540 同一固定控制 32768 枚举，W1163 物理修补后不变、D57。见 [0350Z](../dot-research/np-bpp/2026-12-28T0350Z/README.md)、[0355Z](../dot-research/np-bpp/2026-12-28T0355Z/README.md)。

### 04:00–04:05 UTC: 精确目标化简、非局部工具和反例
- Graph 真 A/B 基底的合法奇偶目标精确等于 D*=2(t−s)，s 为实际 request packing 最优。23 个局部 Pareto 状态、8704 外部上下文、合法全权重与两级 rounding 独立 C4 与根审计；原 N45 两结果 D2。混合 clean-good component 的 measured Δ patch 也有随机 FPT，但本等式更直接。一般 s 未知是否多项式，任意 lift 最优不等同重复词。
- NAV 中性 tag 构造的 odd-weight 目标精确约简到原始行失配，W=N/3+(2cL/3)Q_F，真私有相位表独立复算。非局部 source packet move 不保证一般输入最优，也不是合法 parity D 的全局等式。
- C7 actual guard pair graph 确认及 terminal sink 集已知时 chip-firing odometer 恢复层高、额外 sink 的 O(t) 影响，真实结构前提必需。固定 toy 结果独立复算，不是 raw acquisition。
- B4 bent Walsh 在真固定7224/11193两控制全部16相位均实现统一 signed coset 消去；原不分相位已有 exact 解，不声称实际解质更好。C3 strict local trap 正比坡度与小核八候选全局易解对照，NAV 低温局部 Gibbs 方法边界，不是全局复杂性下界。C4 collision-generated structural rank 后门仍条件化。见 [0400Z](../dot-research/np-bpp/2026-12-28T0400Z/README.md) 与 [0405Z](../dot-research/np-bpp/2026-12-28T0405Z/README.md)。

### 04:10–04:15 UTC: 非局部图连接、合法能量和解析条件算法
- NAV 整个 low-cloud fiber trim 给出 canonical 合法词 D=2cLQ_F 精确，source cost 非局部移动 O(L) 且真实合法；不声称 global legal optimum 关系。Graph 请求打包 gain arborescence、根叶配额和独立 reconvergence/conflict relaxation 反例，仍未解决一般 vertex-disjoint merge。
- C7 兼容缺失/多余 sink 的 chip-firing 条件恢复，固定 toy 逐一复算；正二项式 NB 球滤波指数压低 near−3 频段，T,t=O(log(1/η))，Graph 审计通过。原始 guard rows 与终端 partition 获取尚未证。
- C4 connector span 条件 FPT 和动态 parity-region 拓扑，doubled ports 的 H cycle rank β 可确定性 2^β 匹配，森林不需分支；根独立 reduced topological rank 对照。C3 growing-rank local trap 的 unique heavy normal 易解全局对照；未知有利 signed phase span 的短和候选完备搜索，需 k,r 小，稳定子非必需。
- B4 true block-Gibbs 分区函数解析条件算法，每个 prefix 及 q,qr 都须有 zero-free corridor 证明；真 rational Taylor replay 和 mean CE 验收。粗 direct high-temp/entropy 仅 trivial mass，实际低温零点与条件化障碍，不是通用 FPTAS。见 [0410Z](../dot-research/np-bpp/2026-12-28T0410Z/README.md)、[0415Z](../dot-research/np-bpp/2026-12-28T0415Z/README.md)。

### 固定构造快速复算：YES 与 UNKNOWN 区别
- [自包含 Node/BigInt 脚本](../dot-research/np-bpp/2026-12-28T0230Z/artifacts/c7-actual-blind-raw-N19152-balanced-K33-OR3-grouped-scope-sign-restoration-matching-extra-exact-all-rows-N2856-group-reject-fixed-replay-20261228.js) · [独立复算 JSON](../dot-research/np-bpp/2026-12-28T0230Z/independent/c7-actual-blind-raw-N19152-balanced-K33-OR3-grouped-scope-sign-restoration-matching-extra-exact-all-rows-N2856-group-reject-fixed-replay-20261228-root-rerun.json)。脚本构造两个固定样本、执行盲识别和结构验证；N19152 实际 W6384、19152 行全部满足，`PARSED_AND_VERIFIED_YES`；N2856 OR3 识别通过但分组/根符号平衡条件未满足，`PARSED_OR3_GROUPED_UNKNOWN`。04:22 UTC 独立重跑 JSON 完全一致。此脚本不是任意输入矩阵 CLI，UNKNOWN 不是 NO。

### 04:20–04:25 UTC: 结构参数优化与实际源取得
- C4 利用 Lovász complete splitting-off 最小化 closed parity region 的 direct terminal wiring 残余秩，偶 hub 可直接、奇 hub 借必要虚拟 reservoir 后删去恢复原自由端口；根独立穷举五个 reduced incidence topology 109 maximal pairings，公式完全一致，不声称任意小 rank。
- Graph 一次 merge 双 gammoid/exterior FPT，带界 corridor cut 多 merge，重叠 c 允许零 segment 的严格条件算法。旧 N45 实际 path linkability 独立验证；一般 middle linkage 未知。C3 未知有利 span 短和完备性主兜底实际独立 abstract 251886 relation checks；近周期 deficit/密度采样仍条件。
- NAV STAR Hamming menu k-submodular，真实有限值 BLP 对满足条件的语言精确优化；主论文依据核对，root 独立 256/128/512 local checks 及两组576 order pairs。C3 3-state degree≤3 每 slice 仅一 forbidden 进行 target-free defect route 真下降，固定 N9 logical 19683 starts 达≤1、all19683 RHS exact test；仅该类，不是一般源。
- B4 rare-departure low-temperature nonnegative residual 真实条件 Gibbs corridor，固定 K33/K4 profile exact rational replay 严格但很小 mean gain；已显式排除 generic fixedgap。C7 certified Q quarantine 若全部错误 row endpoints 已认证则 active neighbor 精确，仍缺普遍小 Q。见 [0420Z](../dot-research/np-bpp/2026-12-28T0420Z/README.md)、[0425Z](../dot-research/np-bpp/2026-12-28T0425Z/README.md)。

### 04:30–04:35 UTC: 已验证 A/B 基底的单指数参数优化
- Graph 行列式颜色编码、排列函数图 pseudoforest DP，随机 2^{O(k0 log(k0+1))} poly(N) 对整个验证 mixed A/B BASE 精确合法目标，初始单项匹配缺口 k0；无需中间秩或分隔。B4/C4 独立通过，根验证 dense determinant sum。更强 GF2 directed-tree/cycle component subset DP 已冻证并根独立验证五组 GF256 控制，复杂度 2^{O(k0)}poly(N)（或 pair-budget pmax），单指数 proof C4 与 B4 独立均通过。不是任意 lift/任意 B2；一般 k0 未证小。
- NAV 未知共用 idempotent fractional polymorphism strong backdoor, Helly core 和 actual source BLP；异质 forbidden cap、directed owner SCC 的目标取得证书均条件化。C3 mincut alpha expansion v2 exact fixed P10→4→0，NAV 审计通过，mask/overwrite premise 必需。
- C4 closed parity region pin exponent、测量分量递归/linked wire SFM，以及 doubled 独立 high labels 最小 sum-pin exponent=允许的 hub FVS，deg3 graphic parity、weighted FVS近似/9^k 条件后端。不保证小 κ。
- C7 实际全局 hard-real center 与 coordinate interval exact role/Q certificate，完整 ext pins 时 singleton，噪声下全体 L1 tube、Auerbach width 的 d 参数、typed role-star LP；不能从总 L1 推通用小 Q。B4 real-stable support、负相关局限与 true legal covariance bound 方法反例，不是一般随机算法下界。见 [0430Z](../dot-research/np-bpp/2026-12-28T0430Z/README.md)、[0435Z](../dot-research/np-bpp/2026-12-28T0435Z/README.md)。

### 04:40–04:45 UTC: 更一般参数算法、全局源约化及几何证书
- Graph 任意显式选项 arity 的 unit-owner/resource packing 以 singleton resource deficiency 为参数随机 2^{O(k)}poly，根独立 GF256 ordered-port subset convolution 四组控制。直接 MaxSAT copy 映射仍线性缺口，非一般 native B2 归约。
- C3 commuting idempotent gate 最大安全同步支撑、盲 duplicate fiber 精确 Potts 保值、permutation holonomy 的 orbit/SCC 最小 equivariant image；NAV 独立后者证明通过。另有 alpha arbitrary-table hull 真实 repair ξ/η 测量证书，NAV 审核通过；无 generic 小误差。
- NAV 有界 connected variable-packet forall-context recourse cert 和有向 SCC 严格下降重启；analytic singleton trap 可由六变量 packet 走出，expander 反例说明一般可能需要线性 packet，即使该源 EQ/BLP 易解。
- C4 hub articulation whole-region packet tree 和二标签 adhesion 的虚 parity3 非线性子问题响应，局部 residual rank，非统一小参数；B4 rational planar rainbow/anchored direct exact-one Gram 条件 rounding，固定 N9 两组 replay 完全 match，K4 grouped YES 阻碍 uniform rainbow SDP，不是 exact-one anchored general low rank；C7 typed-star oriented ext incidence 守恒，给定独立 prior forecast 下 guard membership error O(u) 无 depth 扩张，未解决普遍小 Q/terminal roles。见 [0440Z](../dot-research/np-bpp/2026-12-28T0440Z/README.md)、[0445Z](../dot-research/np-bpp/2026-12-28T0445Z/README.md)。

### 04:50–04:55 UTC: 商结构 full cover 与量子上下文性反例
- Graph 任意需求区域的 full owner/resource cover FPT，明确多选含旧单资源时保留两方向、循环可用；actual odd readout (normal,offset) quotient exact existence，q1 机械 Hall skeleton 与 Almost2SAT 近覆盖，仍需小 residual incidence/完整局部库。GF4 L3 fixed N27 rank23、9 classes、W9 D0 根复算（仅 bounded girth）。另有真正 Θ(logN) 2-group cover rank-invertible exact NO 不具 proper quotient（无 fixedgap）；以及已证 actual A/B 配对 loggirth 固定间隙模型 full quotient 无 q1 候选，说明不是普遍性质。
- **B4 Peres Kochen–Specker** 精确 Q√2 33 rays+24 completion、40 contexts、35-node Boolean UNSAT 证书，独立根构造/验算；21× occurrence-cloud proper cubic repeated rank3 anchored Gram R0 与实际原题 fixed positive gap NO 可同时成立，同类型 full-IID loggirth gap transfer 条件下仍成立，C3+NAV 独立审计通过，未运行大 lift。它排除只靠低 rank3/zero energy 判真，非通用算法下界。另有独立 minimal triad forced-zero gadget control，general compiler 待审。
- C7 chronological immutable height and all equal-height orientations 的 premature+blocked true coverage joint entropy（不把 F logP 当常数），NAV 独立 §§1–6 PASS；每 good primitive 可吸收 poly(t) 误差，集中坏 primitive 未证。C3 partial deterministic context state automata/min image向量及 directed cone 2SAT oracle，NAV 两证明独立审核通过；NAV 局部 transformation monoid AC zero 和 affine sublevel map Gaussian oracle，限定结构源。C4 verified higher-adhesion Walsh child cost 虚 XOR exact，NAV 审核通过，measured gate/width，非普遍低界。见 [0450Z](../dot-research/np-bpp/2026-12-28T0450Z/README.md)、[0455Z](../dot-research/np-bpp/2026-12-28T0455Z/README.md)。

- 0500Z / 0505Z：固定 rank-3 KS 强制零构造说明给定低秩证书不自动简化一般 B2；实际高秩 N27 投影不变量闭包、3-partite 匹配菜单与仿射颜色秩、全局 LP 支持作用域修正、条件 Walsh 消息和物理回填、真实核幅值解析及对称轨道约简。见 [0500Z](../dot-research/np-bpp/2026-12-28T0500Z/README.md)、[0505Z](../dot-research/np-bpp/2026-12-28T0505Z/README.md)。所有正结论保留原假设；未证明普遍 NP 准多项式或 BPP。

- 0525Z / 0530Z：固定 N585 真三正则矩阵，独立秩 580、整数核 5 维、三个 144 行守卫组件；1024 局部菜单真实状态仅三种。S3 张量秩拼接与奇宽度秩安全 lift 只在已证明模块条件下成立。原始高围长 3-partite AB 颜色仿射秩下界及特定环状机械商逃逸并存；另一条半正定布尔矩路径的 rank-jump 2 抽象反例（非原生立方一热 NO）。见 [0525Z](../dot-research/np-bpp/2026-12-28T0525Z/README.md)、[0530Z](../dot-research/np-bpp/2026-12-28T0530Z/README.md)。

- 0535Z–0545Z：任意阶精确布尔矩秩增量≤1 可交换投影完成及完整截断概率律，满活性缺陷秩的推广精确 iff；均限定给定精确 PSD 矩，不能代替一般 SDP 可行性取得。固定 N24 真三正则秩缺陷 RS/SK 独立复算 192 行；固定 N45 count-marginal LP 四个原始/对偶精确等值 1、2，coherent cover 保留量；N40320 6235 仅 ambient ideal quotient；全局 SOS improving map 与实际 normal 群取得、对称轨道约简仍有明确输入条件。见 [0535Z](../dot-research/np-bpp/2026-12-28T0535Z/README.md)、[0540Z](../dot-research/np-bpp/2026-12-28T0540Z/README.md)、[0545Z](../dot-research/np-bpp/2026-12-28T0545Z/README.md)。

- 0550Z / 0555Z：给定精确布尔矩的 collective leakage 核与饱和指示约束，泄漏核维1的强制有理扩展、精确表示 iff，均独立复算；真实 affine Veronese 二次缺陷≤1或零三阶 prolongation 的确定性多项式有限商代数 YES/NO 求解器，不需 SDP，条件本身未普遍成立。实际传递/运输、对称块 mincut、count-parity Tjoin 仍明确限定；未证明通用 NP 准多项式或 BPP。见 [0550Z](../dot-research/np-bpp/2026-12-28T0550Z/README.md)、[0555Z](../dot-research/np-bpp/2026-12-28T0555Z/README.md)。

- 0600Z–0610Z：固定真实 N585 不用目标字，两套独立 finite algebra 实现（有理精确与固定素数校验），Macaulay degree4 满秩70/70，V56→3，W195 原始585行通过。真实 GF2 odd triples 在原始未固定 chart 加三条虚拟布尔约束到二次 full rank15，V6→3；同实例 GF2 zero pins 已可 d5→d2/full rank，所以不是已有 affine saturation 后的新增优势。实际 pair UP 固定612测试无秩增益。结构条件下的 QP（free-pair graph、small nonzero third symbol、pin/rank cover）、精确计数与严格路径高正则性方法边界都保留原假设。见 [0600Z](../dot-research/np-bpp/2026-12-28T0600Z/README.md)、[0605Z](../dot-research/np-bpp/2026-12-28T0605Z/README.md)、[0610Z](../dot-research/np-bpp/2026-12-28T0610Z/README.md)。无一般 NP inclusion.

- 0615Z–0625Z：实源 N585 直接 GF2 odd chart 有限代数求解 V26→3，非齐次三阶 leading bank K=3，所有物理行通过；测量三阶自由符号熵界条件 P s=O(log³ input)、QP log⁶；RP²/球面同调符号收缩 60/23 精确秩，Vandermonde 多查询；严格短围长 native cubic GF2/UP 后线性奇偶 rank gain 三重审计，但非一般算法；N40320 巨型 GF2 三阶符号232945 是方法边界。见 [0615Z](../dot-research/np-bpp/2026-12-28T0615Z/README.md)、[0620Z](../dot-research/np-bpp/2026-12-28T0620Z/README.md)、[0625Z](../dot-research/np-bpp/2026-12-28T0625Z/README.md)。仍无普适 NP 准多项式/BPP 证明。

- 0630Z–0640Z：确定性小整数 query slice-rank cover、实际 Lorentzian disjoint stress、私有相位精确投影；实际 N585 sparse character operator D16/S+S28、W·D rank25、V3精确解；既有 N40320 giant 非齐次一遍增加192二次但无 unary，真实 chart 大残余方法边界。部分字符 H profile cover、局部 normal-space 稀疏菜单计数、verified loggirth lift与完整 Walsh port结构有限条件；任何全真解 cube 保留法本身可有巨大符号/ring。见 [0630Z](../dot-research/np-bpp/2026-12-28T0630Z/README.md)、[0633Z](../dot-research/np-bpp/2026-12-28T0633Z/README.md)、[0635Z](../dot-research/np-bpp/2026-12-28T0635Z/README.md)、[0640Z](../dot-research/np-bpp/2026-12-28T0640Z/README.md)。仍无普适 NP inclusion.

- 0645Z–0655Z：真实 N585 从空字符字典逐步添加 {1,4}，D={0,1,4} 即闭合，精确有理解原始585行。转向 fixedgap promise 的物理预算：真实 readout clamp、paid pair/私有 phase、signed cross-tail min-plus、weighted 2SAT/VC half-core、robust partial profiles；真物理 N567 D12、N1995 D20、N2100 精确无解但近 D4（不属于固定间隙 NO）；实际取消校准 N3423/N14637均 D12，factor3 attenuation实际 D3。见 [0645Z](../dot-research/np-bpp/2026-12-28T0645Z/README.md)、[0650Z](../dot-research/np-bpp/2026-12-28T0650Z/README.md)、[0655Z](../dot-research/np-bpp/2026-12-28T0655Z/README.md)。所有预算、低符号、可分解条件须实测/证明，仍无一般 NP inclusion.

- 0700Z–0720Z：真实 factor3 近误差 D3，初级标签 LP/阈值产品菜单实际行支付，signed nonlinear/spectral/numerical rank预算法；真实 6k 循环块 exact D*=N/6，N42s socket chain H1=(Z/9)^s 且真实 legal D/N≥1/63、root s2/3/4实际 gradient复算，N27 H1=0 整数填充/三组精确字；局部谱、拓扑/cochain方法限制、真 odd 检测/有限代数仍限定结构。见 [0700Z](../dot-research/np-bpp/2026-12-28T0700Z/README.md)、[0705Z](../dot-research/np-bpp/2026-12-28T0705Z/README.md)、[0715Z](../dot-research/np-bpp/2026-12-28T0715Z/README.md)、[0720Z](../dot-research/np-bpp/2026-12-28T0720Z/README.md)。无普适 NP inclusion.

### 07:50 UTC 更新
实根图与 ADE：可验证整数根度量下反射闭包、分类和完整实核精确多项式求解；近整数 Gram 可用三行零和/锚点 SPD 复原。独立复算固定 E8 轨道失败（236/240 互异行，实核维数24），证明反对称三分区必有偶核额外维数；非反对称四行六材料补丁则构造真实 N84，实核维数8、GF2 核维数15、W28、逐行精确。KS 几何给固定间隙的真实短围长正三次底座，真实局部轴独立、零线能量 Gram；排除普适局部低秩/闭包。另有原生 GF2 高阶行 motif 非枚举取得、条件 entropy Tjoin 近修复、weighted TV entropy 低秩条件及稠密真 YES 反例、实际基下分块 LP 证书限制。参阅 [0725Z](../dot-research/np-bpp/2026-12-28T0725Z/README.md)、[0730Z](../dot-research/np-bpp/2026-12-28T0730Z/README.md)、[0735Z](../dot-research/np-bpp/2026-12-28T0735Z/README.md)、[0740Z](../dot-research/np-bpp/2026-12-28T0740Z/README.md)、[0745Z](../dot-research/np-bpp/2026-12-28T0745Z/README.md)、[0750Z](../dot-research/np-bpp/2026-12-28T0750Z/README.md)。普适 NP 包含关系仍未证明。

### 08:25 UTC 更新
整数求值格完整多项式 HNF/对角 Möbius 闭包（实际仿射格而非布尔像），同一 Z7 模9精确缺陷下界和模2诚实失败；进一步实际整数目标求交并模2投影反复降秩收紧，K6 cone 两轮判 NO，Fano fan 真固定点反例、随后一阶字符平移模3排除。根度量扩展为分类无关的 Cartan 整数可行→布尔范数下降，以及局部好根/BC 稀疏整数基、坏行付费；真正独占 E8 的 M8 原生 N144 独立复算，单位根式秩8，W48 全行精确；D5 N60 制造严格非普通图式。三条合流：固定实际 bad pins、整数格可行、正交根下降和有条件熵查询进展（实际近字不必留在辅助GF2分支）；已独立审计。另有实际 graphic matroid parity 获取 opposite pair forest、度2 Euler 条件、匹配树与私有余量的高围长联合条件近修复，层级实核基序与实际奇偶菜单及直接风险 LP 失效边界。参阅 [0755Z](../dot-research/np-bpp/2026-12-28T0755Z/README.md)、[0800Z](../dot-research/np-bpp/2026-12-28T0800Z/README.md)、[0805Z](../dot-research/np-bpp/2026-12-28T0805Z/README.md)、[0810Z](../dot-research/np-bpp/2026-12-28T0810Z/README.md)、[0815Z](../dot-research/np-bpp/2026-12-28T0815Z/README.md)、[0820Z](../dot-research/np-bpp/2026-12-28T0820Z/README.md)、[0825Z](../dot-research/np-bpp/2026-12-28T0825Z/README.md)。均为限定算法和方法边界；一般 NP 包含关系未证。

### 08:55 UTC 更新
联合根度量与熵查询的任意子空间条件 QP 完全取得及实际初始任意 SPD 失败族；同一剪切族由可验证二值等价安全重参数化并机械取得 type-A 度量。进一步六模式 simplex 的真实核心31条投影根线超 rank5 有限根系最大25，真实目标张满原始仿射空间（必要 force pins 后），从而排除任意后续全目标仿射收缩与初始联合比较器，非求解器下界。实核未知非坐标平面打击可由实际随机二元查询机械取得，真实 pair-plane 族的最优打击数等价坐标顶点覆盖。原生全局锚点图拟阵奇偶匹配、残余一元权重DP和固定间隙常数宽度矛盾分支（仍为亚指数）；真实三坏边 odd 输入的 GF2 激活 2SAT 参数化。离散 q-bank、局部 Lyapunov LP、加权核投影/Cartan 高围长 Moore 支持界。实际整数风险联合格证书、非坐标 real plane bank 整数 residue tree-cut 交集DP、树源尖锐三分之一近恢复/反馈行调制。参阅 [0830Z](../dot-research/np-bpp/2026-12-28T0830Z/README.md)、[0835Z](../dot-research/np-bpp/2026-12-28T0835Z/README.md)、[0840Z](../dot-research/np-bpp/2026-12-28T0840Z/README.md)、[0845Z](../dot-research/np-bpp/2026-12-28T0845Z/README.md)、[0850Z](../dot-research/np-bpp/2026-12-28T0850Z/README.md)、[0855Z](../dot-research/np-bpp/2026-12-28T0855Z/README.md)。全称 NP 准多项式或 BPP 尚未证明。

### 09:35 UTC 更新
实际二次布尔系统的低混合控制秩收缩：给定足够大共同各向同性低控制子空间后，固定 guard、左核投影使剩余系统仍为二次、准确非线性回填；加权 shrunk-subspace 矩阵单位张量及 ITCS2017 Cor8(2) 在 GF2 原域的确定性取证，精确低控制结构的多项式条件取得，需各递归节点均保证比较器。全实际低控制与全有效二次关系空间的反例；存在保持型仿射/多项式开关收缩（非全目标保留）和独立 guard 导数空间压缩，原生实际秩1方向全局最大银行多项式拟阵交取得，K333 真实 YES 链秩1银行为零且全目标仿射张满。GF2 局部秩连通修正采用单选行秩增长种子闭包（不依赖实际支持大小）和坏类型分解；原始合法近字常数缺陷仍可线性远。伴随 *-代数正交最佳框架含特征2自伴幂等提升（有效商分解 Las Vegas），加权 shrunk filtration 分离；真实整数解 residue/Gram 能量最优 DP 及严格条件支持秩缩减。参阅 [0900Z](../dot-research/np-bpp/2026-12-28T0900Z/README.md)、[0905Z](../dot-research/np-bpp/2026-12-28T0905Z/README.md)、[0910Z](../dot-research/np-bpp/2026-12-28T0910Z/README.md)、[0915Z](../dot-research/np-bpp/2026-12-28T0915Z/README.md)、[0920Z](../dot-research/np-bpp/2026-12-28T0920Z/README.md)、[0925Z](../dot-research/np-bpp/2026-12-28T0925Z/README.md)、[0930Z](../dot-research/np-bpp/2026-12-28T0930Z/README.md)、[0935Z](../dot-research/np-bpp/2026-12-28T0935Z/README.md)。均为限定证明；全称 NP 准多项式或 BPP 仍未证明。

**09:40–09:55 UTC 新增：** 二次跨切口秩与实际图树宽的任意线性坐标下界（保留指定极化边张成的条件）；独立空间与私有/共享方程的稀疏校正；秩二导数银行的 matroid parity；实际近坐标字典的完整有限取得与低秩 2SAT 一致性；局部谱网格、全平衡最大森林的强反例；整数格正交与判别群粘合；仿射和非仿射陪集菜单计数，完整复算；短围长共享行对的精确折半与高围长直接适用障碍。[0940Z](../dot-research/np-bpp/2026-12-28T0940Z/README.md) · [0945Z](../dot-research/np-bpp/2026-12-28T0945Z/README.md) · [0955Z](../dot-research/np-bpp/2026-12-28T0955Z/README.md)。均为条件结构或严格方法边界；没有全称 NP 准多项式或 BPP 的证明。

**10:00–10:15 UTC 新增：** 近坐标字典 4^{b-a} 的 FPT 取得与稀疏三角关系求解，原始实际 pin bank 秩≤b−a；不要求完整公共各向同性的私有/共享二次稀疏校正、指定 Z 的低秩私有导数全局取得及稳态秩边界；四选项非仿射菜单的条件精确计数、公共各向同性及三角/块式逆判据；固定宽度的有限域/有限幺半群因子及实际边付费；秩预算稠密平坦获取；二层反对称核筛选、多层行相干多数、设计三层覆盖精确反例和多重扭曲的可识别条件。有限脚本按原件复算，[1000Z](../dot-research/np-bpp/2026-12-28T1000Z/README.md) · [1005Z](../dot-research/np-bpp/2026-12-28T1005Z/README.md) · [1010Z](../dot-research/np-bpp/2026-12-28T1010Z/README.md) · [1015Z](../dot-research/np-bpp/2026-12-28T1015Z/README.md)。条件性或严格方法边界；全称 NP 准多项式或 BPP 尚未证明。

**10:20–10:40 UTC 新增：** 真物理横截逆映射与自适应二次测试树，精确字符边际、非线性重控制及特定舍入反例；有界生成元导数字母表下共享秩短依赖的消去（独立审计全固定秩版本），任意函数空间的存在性推广及高极化秩反例；实际未知字典与锚点的 LP 双对偶物理质量随机 FPT 取得（条件 RP），无通用比较器保证；差异仿射包、暴露最小面与部分重接线、精确法定重量和有符号物理代价界；三部 Latin 的完整真目标族、原图高导数秩边界；实际奇素数 deck 的 Sylow 共轭检测和三边连通私有对图相对 Rado 条件。详见 [1020Z](../dot-research/np-bpp/2026-12-28T1020Z/README.md) · [1025Z](../dot-research/np-bpp/2026-12-28T1025Z/README.md) · [1030Z](../dot-research/np-bpp/2026-12-28T1030Z/README.md) · [1035Z](../dot-research/np-bpp/2026-12-28T1035Z/README.md) · [1040Z](../dot-research/np-bpp/2026-12-28T1040Z/README.md)。全称 NP 准多项式和 BPP 仍未证明；不将结构例子或有限复算作为普适保证。

**10:45–11:05 UTC 新增：** 条件奇循环/奇阶正规覆盖群的随机多项式／准多项式盲取得（Frobenius 与有界度图同构）；加权均衡与核平衡商的 PSD 定量近似；整数真实核的模3三稀疏中心化与频率获取、SNF 整数见证的实核符号分拆、4e 合法修复及双侧图检验反例；未知字典付费比较器确定性秩密度剥离与原始稀疏生成元分支 2^{O(k log(k+1))}poly；非线性零风险的真实语义方程获取、相邻 Hamming 层的严格二次包络障碍、F4/标量最小 AMO/EO 方程秩；真实差异向量的二元仿射/零蕴含/有限域零隔离与实际基影响。详见 [1045Z](../dot-research/np-bpp/2026-12-28T1045Z/README.md) · [1050Z](../dot-research/np-bpp/2026-12-28T1050Z/README.md) · [1055Z](../dot-research/np-bpp/2026-12-28T1055Z/README.md) · [1100Z](../dot-research/np-bpp/2026-12-28T1100Z/README.md) · [1105Z](../dot-research/np-bpp/2026-12-28T1105Z/README.md)。均需所列前提，无对一般 NP 的已证明准多项式或 BPP 上界。

**11:10–11:30 UTC 新增：** 固定奇素域射影字典及付费行获取，GF2/GF3 同时确定性五幂高围长精确提升与实数重复核、受保护素数幂局部化 Smith 因子及重复右端整数可解性；特征整除宽度时的幂零链环指数／仿射一致性权衡及实际第一接缝拟阵交最优取向；正锥／严格符号区域／多数所有者 DAG 及可验证区间、网络路径三相合法舍入；核投影等价分区、有效平均谱秩网格和局部标记联合尾部／因子DP；GF8、GF128 三块最低二次语义秩和其他受限构造边界；真实双／三不交精确词和供给奇字的最优不交 MaxCut 响应。见 [1110Z](../dot-research/np-bpp/2026-12-28T1110Z/README.md) · [1115Z](../dot-research/np-bpp/2026-12-28T1115Z/README.md) · [1120Z](../dot-research/np-bpp/2026-12-28T1120Z/README.md) · [1125Z](../dot-research/np-bpp/2026-12-28T1125Z/README.md) · [1130Z](../dot-research/np-bpp/2026-12-28T1130Z/README.md)。均为经过验证的精确结构/方法边界或条件算法；无对一般 NP 的已证明准多项式或 BPP 上界。

**11:35–11:50 UTC：** 实际双域秩差与全仿射饱和 Fourier 标签（逻辑有限复算）、受测实际锚点整数格和 TU/双模结构、零风险支持两仿射片分解（固定短围长物理复算）、正交核投影三组锚点盲获取与部分第三组的有理 Krylov 唯一性、带权近图拟阵抽取和稠密二次近似。均为条件结构或有限复算；不构成普适准多项式或 BPP 上界。见 [1135Z](../dot-research/np-bpp/2026-12-28T1135Z/README.md) · [1140Z](../dot-research/np-bpp/2026-12-28T1140Z/README.md) · [1145Z](../dot-research/np-bpp/2026-12-28T1145Z/README.md) · [1150Z](../dot-research/np-bpp/2026-12-28T1150Z/README.md)。

**11:55–12:10 UTC：** TU 三相整数分解、付费材料回填及真实固定间隙 base 对照；普通仿射计数和二次特征计数下的支持集最细分解与对数 guard；最优秩密度抽样、跨域桥接、局部锚点子模切分及层次分区；非正交秩二平面提取、近似正交局部性障碍的逃逸；带权稠密/低宽/条件分隔混合后端。条件与适用范围见各批次。仍无普适 NP 准多项式或 BPP 证明。见 [1155Z](../dot-research/np-bpp/2026-12-28T1155Z/README.md) · [1200Z](../dot-research/np-bpp/2026-12-28T1200Z/README.md) · [1205Z](../dot-research/np-bpp/2026-12-28T1205Z/README.md) · [1210Z](../dot-research/np-bpp/2026-12-28T1210Z/README.md)。

**12:15–12:30 UTC：** 高围长真实关联图的谱非局域化与 ℓ₁ 零空间条件性精确修复、反例 D=2 且 Hamming 距离 N/3；非正交推断轴与局部双值域、分布式可二元化菜单、异构字段秩归属；低度支持回缩、局部算术采样与无任意仿射查询的条件提取；跨域树粘合与任意分组切口、带权高阶多项式和子模强后门。均按证明与条件保留，无普适 NP 准多项式或 BPP 证明。见 [1215Z](../dot-research/np-bpp/2026-12-28T1215Z/README.md) · [1220Z](../dot-research/np-bpp/2026-12-28T1220Z/README.md) · [1225Z](../dot-research/np-bpp/2026-12-28T1225Z/README.md) · [1230Z](../dot-research/np-bpp/2026-12-28T1230Z/README.md)。

**12:35–12:50 UTC：** 确定性高围长实数 ℓ₁ 修复的平稳符号流与 skinny-tree 独立 10% 污染保证、混合擦除；具有统一边扩张的 D=2、Hamming N/3 真 YES 反例；完整三元行空间的混合界面约束与富平面必要闭包；跨域模式图的盲分组、树宽与实际付费平面菜单；语义切口秩及张量计数、子模代理下界与奇偶限制、耦合相位势函数获取。仅为有明确假设和可审计结构的结论，仍无普适 NP 准多项式或 BPP 证明。见 [1235Z](../dot-research/np-bpp/2026-12-28T1235Z/README.md) · [1240Z](../dot-research/np-bpp/2026-12-28T1240Z/README.md) · [1245Z](../dot-research/np-bpp/2026-12-28T1245Z/README.md) · [1250Z](../dot-research/np-bpp/2026-12-28T1250Z/README.md)。

**12:55–13:10 UTC：** 通用实际秩二三态分支 3^{⌊d_R/2⌋} 的精确算法（仍非准多项式）；盲局部因子预测的实际三模式障碍；目标无关部分种子与连续近整数能量间隙；真实 affine 相位势函数的整体漂移、零余项单位字典精确直和分类；语义支撑单边骨架、正则线态实数 TU、加权稀疏端口拟阵配对以及子模全局抵消与局部 LP。均为有明确假设或实际验证的结论，无普适 NP 准多项式/BPP 证明。见 [1255Z](../dot-research/np-bpp/2026-12-28T1255Z/README.md) · [1300Z](../dot-research/np-bpp/2026-12-28T1300Z/README.md) · [1305Z](../dot-research/np-bpp/2026-12-28T1305Z/README.md) · [1310Z](../dot-research/np-bpp/2026-12-28T1310Z/README.md)。

- 1315–1330 UTC：真实线态拟阵分支宽度的二值接口、测量格/紧框架割线 LP、单位均匀 Fourier 律严格分类、非 Fano 膨胀器反例与正指标面板逃逸、限定 SOS 迁移、双拟阵簇交及固定间隙保重量舍入（D≤3E）。均为具有限定前提或有限核验的证据；未取得普适准多项式/BPP 证明。见 [1315Z](../dot-research/np-bpp/2026-12-28T1315Z/README.md) · [1320Z](../dot-research/np-bpp/2026-12-28T1320Z/README.md) · [1325Z](../dot-research/np-bpp/2026-12-28T1325Z/README.md) · [1330Z](../dot-research/np-bpp/2026-12-28T1330Z/README.md)。

- 1335–1350 UTC：固定间隙分数能量界、测量有效宽度的条件多项式算法、单侧高斯支撑宽度求解、局部宽度和跨行付费补偿、加权超边树分解、真实 N40320 重复商空间的负对照（原始 LP 超时，16 个半整数支撑点径向停滞，付费分解和投影排序未超过此前 D72）。条件与范围分别记录，不构成普适 NP 准多项式/BPP 证明。见 [1335Z](../dot-research/np-bpp/2026-12-28T1335Z/README.md) · [1340Z](../dot-research/np-bpp/2026-12-28T1340Z/README.md) · [1345Z](../dot-research/np-bpp/2026-12-28T1345Z/README.md) · [1350Z](../dot-research/np-bpp/2026-12-28T1350Z/README.md)。

- 1355–1370 UTC：傅里叶混合位移/非材料虚拟约束、高斯投影排序、确定性两两独立 Maurey 候选枚举、秩 2/3 收缩获取、固定终端树 Lovász 全局付费 LP、精确重复质量不变性与全部近解投影输出障碍。旧 N40320 的 159 个真实奇环及原始正/负库存稀疏投影负对照完整复算。所有复杂度结论均限定测量条件或已证特定结构，无普适准多项式/BPP 证明。见 [1355Z](../dot-research/np-bpp/2026-12-28T1355Z/README.md) · [1360Z](../dot-research/np-bpp/2026-12-28T1360Z/README.md) · [1365Z](../dot-research/np-bpp/2026-12-28T1365Z/README.md) · [1370Z](../dot-research/np-bpp/2026-12-28T1370Z/README.md)。

- 1375–1390 UTC：实际 N40320 配对原始奇校验图表：GF2 全秩验证、傅里叶非负指标 LP 精确必需一元钉扎，YES449→337→307 与 NO448→307；实际 531 标签和 224 关系秩，宽度3精确消元分别得到 W13440,D0 与严格不可行（不代表固定比例间隙）。YES 再经 rank3 扩展指标库缩至296维/宽度2，再获实际精确解。独立有理数复核、输入与生成字、证书完整保留。仍无普适低宽或 NP 准多项式/BPP 证明。见 [1390Z](../dot-research/np-bpp/2026-12-28T1390Z/README.md)。

- 1395–1400 UTC：配对实际 N40320 的完整奇校验空间精确最优化。NO 通过 181 相容低惩罚分支得到 Q3=72，独立复核；进一步无需 LP 与预抽取标签，原始 YES 机械识别全平移枢纽（碰撞816对，b736→17）枚举两相位，NO 直接消元，精确 W13440/13488。NO 非负 DP 松弛指标证书 1088 原子、最大秩8、1696 个 Fourier 系数精确验算。真实合法间隙（任意非奇输入）仍未证明；高斯见证实际拥塞控制失败、另一 N40320 转置库存宽度超限、较大旧库存超时均保留。理论新结果包含完整/近似周期递归压缩、组件分裂树、鲁棒转移的严格子线性证书边界。见 [1395Z](../dot-research/np-bpp/2026-12-28T1395Z/README.md) · [1400Z](../dot-research/np-bpp/2026-12-28T1400Z/README.md)。

- 1405–1410 UTC：YES 完整原始奇校验空间双模式保护证书（3074 正原子、3904 系数、错误模式 Q4≥30936），以及实际 NO 原始物理空间合法缺陷下界。完全放开共享标签，D=1 经左零空间排除，546624 可行的 D=2 综合征逐一用独立标签重量下界筛查；唯一残留精确仿射纤维 W_min=13494，有独立正 Fourier 证书。故该库存真实合法 D_min∈[3,72]，共享标签放宽模型中最优 D72；不代表固定比例间隙。新条件解法含确定性 Vandermonde 延拓最优付费循环预算、bicircular 分量、低维活性 Fourier/加性能量捕获、广义固定奇偶边界 Pfaffian 多资源签名；另有全立方体低秩证明系统与局部树宏变换障碍。见 [1405Z](../dot-research/np-bpp/2026-12-28T1405Z/README.md) · [1410Z](../dot-research/np-bpp/2026-12-28T1410Z/README.md)。

- 1415–1420 UTC：实际原题 N40320 合法见证改进至 W13440,D64（上界），先前真实下界3不变。原始转置库存之前宽度超限/无交换对称；加权完整三元正常碰撞分块后只有272 小块、全部物理行≤3块，GAC及精确投影后最大324表项，实际 W13440,D0。更大 N58800 既有 YES/NO 配对从15680维用相同获取法分块，YES W19600,D0全行核查；NO 3808次域删除、1680次三元投影拆分、10521次变量投影后矛盾，独立显式元组复算。holdout 两个宽度上限及有限条件分支均 UNKNOWN。四个原始库存压缩二进制输入及字节级恢复校验完整保留。派生 YES296维多线性稀疏目标分解75叶、8748叶相位求得精确字，转置非线性模板为射影三态与标量修饰，条件结构而非普适。见 [1415Z](../dot-research/np-bpp/2026-12-28T1415Z/README.md) · [1420Z](../dot-research/np-bpp/2026-12-28T1420Z/README.md)。

- 1425–1430 批次：实际 N40320 转置三阶 Boolean Macaulay 完整识别17个非线性射影秩一块，逐行查询方向精确分类。派生 N40320 YES296 维的148个分量均经显式图、对偶图及平面旋转重建；两轮 series-pair 耳结构证明及独立重量谱给最少 W13440、精确解数 3·2^212。N58800 原 UNKNOWN holdout 从二态区域精确投影取得158个非平凡边界表、836条二元禁配，28轮全部剥离280三态模式，反向恢复 W19600,D0，逐条物理行独立复核；原 YES/NO 兄弟两种剥离均停滞（保留负对照，不重新判NO）。另有重叠高极秩多锚点的射影多项式矩阵束上同调消元、独立审查及 F4 方法边界；联合付费秩扩散 LP 与非锚光谱混合结构获取均属条件方案。见 [1425Z](../dot-research/np-bpp/2026-12-28T1425Z/README.md) · [1430Z](../dot-research/np-bpp/2026-12-28T1430Z/README.md)。普适 NP 包含仍未证明。

- 1435–1440 批次：原 N58800 兄弟库存盲找回 168 变量/280 子句的严格5次出现 3SAT，进一步通过32对私有变量、16组三元半立方和三个二元 SCC 模式，归为仅3自由位，8个组合 YES1/NO0；独立复算与物理 YES 回填。此证据揭示原测试基准过易。固定16个无填充随机正则源对照全部无双胞胎/四重支持，14个局部剥离0、2个仅剥离1。真实编译第一个 N58800 盲恢复原源的带符号同构，旧结构剥离 UNKNOWN；有限受限翻转求得实际 W19600,D0。源侧12个严格符号锥整数证书、4个正整数应力与满秩证书证明锥为零但四源均SAT；只是已知线性 autarky 方法边界。另有跨素数布尔函数高阶差分 CRT 精确锐界、实低次数 junta 目录，以及原 N40320 派生148三角树秩2精确 LP 证书20个必要相位。见 [1435Z](../dot-research/np-bpp/2026-12-28T1435Z/README.md) · [1440Z](../dot-research/np-bpp/2026-12-28T1440Z/README.md)。普适 NP 准多项式/BPP 仍未证明。

- 1445–1450 批次：抽取后的实际24变量56子句 NO 核由局部平衡闭包取得22个 Čech 生成元，独立6009路径状态核实拓扑证书；同支持有理数加权缺陷下界1/4，独立精确多项式恒等验证，整数源缺陷≥1。直接原生 N9/N12 六个预定低围长控制，以五个禁止模式及拓扑选择的局部支持生成非负模式恒等式；四个NO下界17/10、11/7、3/2、52/27，整数真实坏行≥2等于独立穷举最优，合法D≥2；YES下界0只是不排除。N9完整收费LP86403变量时间耗尽，去重627模式后得到严格证书。随机正则源28例23直接严格锥与5单子句几何后门，实测均SAT、不推广分布或最坏情况；严格有理应力构造的线性后门障碍也保留。其它条件性跨域成果含 GF3 非布尔二次偏置与Schur补、混合布尔多态操作WNU获取、虚拟秩2/更高秩矩阵/拟阵方法边界及自动守卫消元。见 [1445Z](../dot-research/np-bpp/2026-12-28T1445Z/README.md) · [1450Z](../dot-research/np-bpp/2026-12-28T1450Z/README.md)。普适 NP 准多项式/BPP 仍未证明。

**本轮：** N2115 原生稀疏三次证书经全词追踪及独立压缩复算，实际合法 D≥2、不是固定比例间隙；圆几何共同阈值舍入定理给出统一转化，但局部非凸优化没有全局保证。N2115 实测合法 D20（相较有限域坐标 D461），N40320 圆优化 D72 未优于已有 D64。源端少数端点诱导闭包15/16实测SAT，1 UNKNOWN；混合多态操作、原生矩阵应力、完全投影守卫均是条件性。见 [1455Z](../dot-research/np-bpp/2026-12-28T1455Z/README.md) · [1460Z](../dot-research/np-bpp/2026-12-28T1460Z/README.md)。普适目标仍开放。

**后续：** 规范七标签多态算子识别全部投影独占标签，条件强后门；全目标虚秩松弛的高围线密拟阵边界（非一般算法下界）。实际源端对偶Horn/SCC完整最小菜单获取2688变量、2551穷举对照，固定28例验证SAT但无分布或最坏保证；有明确可满足根菜单反例。原生小例规范二次着色所有者证书四NO全取得Q≥2并独立全词验算、两YES无证书，非固定比例间隙。圆景观角度转化的角点负曲率及共同内点黄金比例限制。见 [1465Z](../dot-research/np-bpp/2026-12-28T1465Z/README.md) · [1470Z](../dot-research/np-bpp/2026-12-28T1470Z/README.md)。普适目标仍开放。

**后续：** 原生 N2115 GF3 齐次消元独立双实现确认 407→172（235新仿射约束），下一轮无秩下降，非普适低秩。指定随机五度均匀配置（任意固定符号计数、条件为 proper/distinct）高概率对数可达，完整菜单多项式获取，不是随机SAT求解。混合多态的全局障碍核心联合付费/固定、守卫升维宽度的多项式bicriteria获取均保留条件；实际16个N168冲突修复最大深度3，strict 1/3/10块反例修复成功。B4 N63有限精确回填4096，外代数应力获取存在抽象独立集障碍，圆非均匀局部极小艰难性不是一般算法下界。见 [1475Z](../dot-research/np-bpp/2026-12-28T1475Z/README.md) · [1480Z](../dot-research/np-bpp/2026-12-28T1480Z/README.md)。普适 NPC 的原输入规模亚指数界不能直接由 B2 高围线 N 规模亚指数算法推出；准多项式/BPP 仍开放。

**最新实测：** 原生 N2115 真实法向量合并407个二元别名/235个不同方程，三模式CSP18节点与二元21节点独立精确NO；N40320 GF2别名817/512，15和21节点独立精确NO（非固定gap）；同规格YES1634/1904、222节点，W13440、40320行实际逐行D0。三例N58800更难控制：28561别名/17920方程，holdout 7454节点YES，另一YES和NO都在10万节点cap UNKNOWN，进一步符号关系压缩至18648变量仍未知。GF2/GF3 Sym² 在N2115实际无额外pins、仅常数乘子。任意仿射升维宽度、确定性同时坐标、稳定全仿射X/π精确最小割均有条件性定理。见 [1485Z](../dot-research/np-bpp/2026-12-28T1485Z/README.md) · [1490Z](../dot-research/np-bpp/2026-12-28T1490Z/README.md) · [1495Z](../dot-research/np-bpp/2026-12-28T1495Z/README.md)。不声称任意NP实例亚指数、QP或BPP普适上界。

**最新：** 原生N2115 705条候选方向机械识别149个独立实对称反射，149/235行组二模式；NO搜索19节点未优于18。真正不变读出降维172→23、109读出张满23，两种独立顺序全枚举2^23 profile得严格NO（不是固定gap）。局部GF3闭合包235个、所有408实际字符覆盖，最大overlap树468、额外syndrome δ64，直接DP不利。原始多数规范3SAT-5的类型2均匀分支期待总copy≤2n/3，包含任意循环的严格leak telescope，16固定控制实际9.29–27.69；确定性implicit CE近构造不保证普适小缺陷。GF2 rank2 坐标quotient的共享anchor将有条件边界O(k²)改成O(k)，若隐藏k=O(logN)则确定性P（暂无普适k）。守卫/仿射残余rank SFM等条件性机制。见 [1500Z](../dot-research/np-bpp/2026-12-28T1500Z/README.md) · [1505Z](../dot-research/np-bpp/2026-12-28T1505Z/README.md) · [1510Z](../dot-research/np-bpp/2026-12-28T1510Z/README.md) · [1515Z](../dot-research/np-bpp/2026-12-28T1515Z/README.md)。普适目标仍开放。

### 2026-12-28T1520Z–1555Z：坐标边界、直接对称消除及更广的条件后端

- 原生行逐个核查的同型标签对称与直接 twin 材料删除，迭代显式 pin 数有高围长 Moore 型界；不能推成一般低秩。衍生 N40320 类型/行银行四个独立最小核心的坐标边界秩恰为 4；固定 16 相位中的首个合法全 40320 所有者回填 D=0；不等于原始输入的普适边界。
- 固定基底 LP 给条件代价/秩四倍界；显式表的混合 guard-majority 压缩 prime implicate bank 无需全枚举；真实 owner disagreement Rayleigh 证书及低度独立行方法反例。
- 有限群代数 Pfaffian 方法可抽取匹配或代表线性 matroid parity 的低度残余 syndrome support，条件于可隔离的 support 和可获得的对象族；随机 fingerprint 通过真实对象验证保持单侧正确。没有一般原生 B2 嵌入保证。
- 精确 TT 根策略条件后端、各方法的严格表示边界均留档。不声称普适 NP 准多项式或多项式算法。

批次：[1520Z](../dot-research/np-bpp/2026-12-28T1520Z/README.md) · [1525Z](../dot-research/np-bpp/2026-12-28T1525Z/README.md) · [1530Z](../dot-research/np-bpp/2026-12-28T1530Z/README.md) · [1535Z](../dot-research/np-bpp/2026-12-28T1535Z/README.md) · [1540Z](../dot-research/np-bpp/2026-12-28T1540Z/README.md) · [1545Z](../dot-research/np-bpp/2026-12-28T1545Z/README.md) · [1550Z](../dot-research/np-bpp/2026-12-28T1550Z/README.md) · [1555Z](../dot-research/np-bpp/2026-12-28T1555Z/README.md)。

### 2026-12-28T1600Z–1625Z：可机械获取条件多项式/准多项式结构与方法边界

- 完整策略二次符号的 Gauss/Walsh 阻尼：根组例外参数与 projective product modes 具有严格条件多项式加法估计；没有普适低缺陷法则。
- 任意隐式 rank≤2 allowed-syndrome 局部因子的 P4 混合标签判定可归约普通 2SAT，标签齐全后直接 Gaussian/guard/majority/XOR 精确后端。根复算 113 万余小表标签。任意低 rank 因子条件 FPT 扩展，同列/2-group 对称性，固定 k 非 XOR 轴可机械寻找联合 basis/标签（k=O(logN) 给 QP）。共同标签不存在时是 UNKNOWN，不是 NO。
- 机械 owner-relay acquisition：衍生 N756 实际产品商和所有者行缺陷 150→0（候选状态15、局部 excess2），独立三次中继 rank+5，实际全756行 W252/D0；所有中间兼容性重新检查，advertised deficiency 不单调。N588 已零缺陷。短围长 canonical controls，非新独立 raw。
- Hall incidence cycle 模型普适转化，但任何真 YES 有线性维删除 cube 和固定重量交换 cube，低度精确隔离、平方律、低秩有限域必要预过滤受严格方法边界；并非所有算法下界。抽象 quadratic adjoint/algebra 非线性 shear 拆分存在严格控制，原始 rank2 active 共同正交拆分不能优于 normal matroid，少数 shear 有 width 变化界。
- Horn 上层语义盒、证明命中、熵条件与 affine policy cylinder 搜索；对显式子空间族共同坐标基的纯线性代数增量 P 判定，86,160 独立有限检验。没有一般小预算或普适 NP 包含证明。

批次：[1600Z](../dot-research/np-bpp/2026-12-28T1600Z/README.md) · [1605Z](../dot-research/np-bpp/2026-12-28T1605Z/README.md) · [1610Z](../dot-research/np-bpp/2026-12-28T1610Z/README.md) · [1615Z](../dot-research/np-bpp/2026-12-28T1615Z/README.md) · [1620Z](../dot-research/np-bpp/2026-12-28T1620Z/README.md) · [1625Z](../dot-research/np-bpp/2026-12-28T1625Z/README.md)。

### 2026-12-28T1630Z–1640Z：小虚拟乘积超额、双侧匹配与真实低阶支持证书反例

- 已给定 dual exact/near-legal 时，彩色完美匹配、付费行与成本门槛精确转移；二分成本限制仿射 syndrome 通过最小成本匹配和奇偶双图最短路确定性取得。N12 固定36近dual控制 rank0四组、rank1三十二组，真实合法 D3/6。没有普适 dual 获取或小 rank 定理。
- 非闭合有限代数包机械匹配：N651/N1092 的原始物理标签和完整乘积关系产生精确 menu6/8。全 Q 不闭合，但 W/Q 虚拟超额恰为1，枚举 GF3 三个值加公共规范左本征支持即完全恢复原始解。逐一验证3906/8736行。不证明一般小超额。
- 二次实际策略 Gauss 低组合谱阈值、可达合法仿射 syndrome 概率与有限组编辑、验证度数的高阶平移周期取得，以及低度支持多项式机械稀疏/随机约束与任意外部赋值的局部响应，均为条件结构算法。
- **真实固定源反例**：[1640Z 证书](../dot-research/np-bpp/2026-12-28T1640Z/README.md)。既有两份 N120,m200 proper degree5 带符号 OR3 源，实际 Horn least-policy negative row 约束矩阵 D1/D2 满秩89/3905、76/2841。独立相反 pivot 验证全部6911个真实冲突策略与1382200实际原始行；5000采样秩未满、预先重复同类proof box失败，后用实际 witness 定向分支获取全秩。严格排除这些策略表述的非零度≤2好解支持多项式；不是整个 SAT 源无解（有大量真 SAT policy）、不是 NP 下界、不排除更高阶或 rechart。

批次：[1630Z](../dot-research/np-bpp/2026-12-28T1630Z/README.md) · [1635Z](../dot-research/np-bpp/2026-12-28T1635Z/README.md) · [1640Z](../dot-research/np-bpp/2026-12-28T1640Z/README.md)。

**最新 1645–1665Z：** 两份固定 n120 源的混合策略语义周期商下界 15552/31104，独立验证原始行；GF7 压缩 Fourier 支持下界 8928/8897，独立反序 DFT 及同步闭包复算。新归约端以 21× 编译器提供三组精确对偶覆盖，固定合法缺陷 δ/189，继承既有高围长 IID 归约的间隙保证，得到有明确三颜色的三正则二分图彩虹匹配目标；这是归约结构而非通用求解器。K4 实际短围长固定控制 N840/N1596 的共享虚拟字符局部 rank2 可机械取得，仍无通用参数界。[1665Z](../dot-research/np-bpp/2026-12-28T1665Z/README.md)。
