# Erdős–Szekeres / 幸福结局猜想：dot 并行研究索引

> **2027-01-02 审计更正：** [no4cap 类型定义及依赖审计](./20270102-no4cap-type-definition-correction-audit/) 提供真实几何反例。五份较早的长零锚链／信用势资料已加 CORRECTION.md：撤回其自动几何充分性，只保留逐项实际核验时的条件性结论。最新半单位界、单缺位和混合双缺位定理的实际转折证明仍保留。完整 ES 与 W 未被这些反例否定。
> **后续进展：** [完整更正版两缺位定理](./20270102-no4cap-complete-corrected-two-vacancy-theorem/) 已独立复查并证明全部 n1≥2D 的情形；444,023 次实际聚合复算完全一致。该结论不依赖被撤回的长零锚杯链推断。



**状态（2027-01-02 07:15 中国时间）：完整猜想未解决。** 目标：平面一般位置有限点集的最大凸子集为 K 时，证明 |P|≤2^{K−1}，或给出真实反例。原始 main 分支研究索引：[experiments/erdos_szekeres_20261231/README.md](../../experiments/erdos_szekeres_20261231/README.md)。

以下 270 个目录包含证明、明确范围、反例与独立复算（若使用 SAT，发现性 CNF 不得当作 UNSAT；已证的 RUP 附有可复算证书）。受限子族定理不能代替原题闭环。这里的公开研究包均为 dot 分支，main 保留原样。

## 概率、流与链长

这条线把原始加权不等式改写为离散路径分配；目前全局不等式仍开。

- [混合边际概率严格归约为等容量情形](./2027-01-01-uniform-capacity-reduction/)
- [非均匀整数价格严格归约为统一价格](./2027-01-01-uniform-dual-cost-reduction/)
- [全覆盖匹配等价形式；已证若干受限类](./2027-01-01-full-cover-matching-and-increments/)
- [n≤7 全允许换序类精确枚举](./2027-01-01-allowable-reversal-exhaustive-flow/)
- [中点 braid 不变性；真实9点极端 braid 固定最优覆盖反例](./2027-01-01-braid-middle-transfer-extreme-counter/)
- [任意真实点集与允许换序图，n/3≤q≤n/2 时可选流增量 F(2q)−F(q)≥n−q；小 q 未证](./2027-01-01-unconditional-high-q-path-increments/)
- [全局价格倍增、临界路径切集捷径的真实反例](./2027-01-01-dual-recurrence-and-critical-cut-obstructions/)
- [完整 Kraft 码谱的精确紧合并](./2027-01-01-complete-prefix-tight-transport/)
- [不完整码谱的缺码损失界](./2027-01-01-near-complete-prefix-hole-charge/)
- [缺前缀熵约束；特殊 D=2 界](./2027-01-01-reverse-prefix-global-hole-constraint/)
- [真实同缺口修复及 rank-two 单位注入；多缺口仍开](./2027-01-01-common-gap-cup-repair-rank-two-charge/)

- [任意长真实选中路径的常数拆分收益反例](./2027-01-01-constant-cost-gap-bank-obstruction/)

- [所有旧可选路径最优解都无法独立拆分的真实9点反例](./2027-01-01-all-optimal-independent-split-counter/)
- [固定旧最优解独立拆分失效的8点反例](./2027-01-01-optimal-cover-independent-split-counter/)

## 归一化字、hinge 与跨 bank 补偿

局部组合归约逐步强化，但必须进行真实几何的联合证明；多种局部容量猜想已被反例排除。

- [精确前缀森林和 D=2 endpoint saturation](./2027-01-01-prefix-forest-and-hinge-saturation/)
- [真实 allowable 层联合约束及两种短模式](./2027-01-01-joint-layer-and-cross-cap-obstructions/)
- [规范删除影与多头 token Hall](./2027-01-01-normalized-deletion-shadow/)
- [局部 pure orbit 反例与条件 sibling bank 界](./2027-01-01-pure-orbit-and-sibling-bank-compensation/)
- [精确 weight-two run component 划分；真实局部容量超额无界](./2027-01-01-run-components-and-unbounded-local-overload/)
- [纯后缀特定权类至少损失一位](./2027-01-01-pure-suffix-owner-loss/)
- [真实8点证明纯后缀三位 bank 至多7为锐，6上界失败](./2027-01-01-pure-suffix-seven-owner-sharp/)
- [四种分割/hierarchy 局部证明捷径真实反例](./2027-01-01-four-proof-shortcut-obstructions/)

- [D=2 所有 F_i≤2 的完整异额系数定理与锐构造（Baek 推论）](./2027-01-01-cap-bounded-heterogeneous-coefficients/)

- [D2真实无4-cap任意标签完整系数](./2027-01-01-actual-no4cap-arbitrary-label-coefficients/)
- [简化满cup证法及D3 signed累计失败反例](./2027-01-01-no4cap-simplification-and-d3-boundary/)

## 双方向 sector 与零锚点

原题的真实几何子问题；已证若干锐相位，中心 T(6;3,3,1) 高度≤2 已证锐20；任意高度的21点不存在仍未证。

- [逐项系数：相邻零锚 E 间距≤2 的完整不等式](./2027-01-01-zero-anchor-gap-two-coefficients/)
- [混合侧 gap3 的完整子情形](./2027-01-01-anchor-boundaries-and-mixed-gap-three/)
- [d≤1 的 layered 子族精确上界与构造](./2027-01-01-sector-d1-layered-exact/)
- [height2 含隔离点锐界及 affine layered obstructions](./2027-01-01-sector-height-two-exact-and-affine-obstruction/)
- [一般 C-order 层高与隔离预算的精确高 surplus 相位，低 surplus 猜想开放](./2027-01-01-d1-height-isolated-sharp-phase/)
- [实际17点 height2 正周期，排除完整周期势捷径](./2027-01-01-sector-height-two-periodic-obstruction/)
- [必要几何 CNF 生成器 21标签；真实20下界验证，未有UNSAT](./2027-01-01-sector21-exact-cnf-discovery/)
- [基于已知低半径精确界的额外 rank-cardinality cuts；未有UNSAT](./2027-01-01-sector21-necessary-rank-capacity-cuts/)

- [固定20点全平面新增点精确排除，22,301 区域](./2027-01-01-sector-fixed20-insertion-exclusion/)

- [中央sector高度2含孤立点的必要CNF分支（未证UNSAT）](./2027-01-01-sector21-height-two-isolated-cnf/)
- [225真实20点非layered极值样本和饱和刚性猜想（未证）](./2027-01-01-sector20-extremal-mutations-rigidity-conjecture/)

## Gate、连续扫掠与旋转

当前 K=6,D=3、两侧三边 gate 真几何内点区间 [26,38]；26上界未证。

- [全部严格可分前缀扫掠及 winding 障碍](./2027-01-01-separating-sweep-winding/)
- [真实内点两圈 winding](./2027-01-01-gates6-inner-winding-obstruction/)
- [42 真实内点上界；原整数约束及 RUP](./2027-01-01-gates6-exact-42-inner-upper/)
- [真实26内点+6外点，推广 C(K,D−1)+C(K,D+1)−4](./2027-01-01-gates-middle-26-physical-construction/)
- [固定 gate 真实Q9 flexible consecutive trim UNSAT；九单删见证](./2027-01-01-fixed-gate-q9-flexible-trim-obstruction/)
- [同一真实点集三组 opposite gates 都使该证明方法失败](./2027-01-01-all-opposite-gate-trim-obstruction/)

- [39真实内点上界：632基础核、1512对称核及紧凑穷尽证书](./2027-01-01-gates6-exact-39-inner-upper/)

## Copoint、外代数与奇数层

目前锐 m≤3 计数只对 h=K；所有固定奇数层已有多项式上界，普适锐二项式猜想未证。

- [奇多数子空间引理与正交秩界；ξ≤K 假](./2027-01-01-copoint-exterior-majority/)
- [非对称两表弱配对可降低具体六点反例的维数](./2027-01-01-asymmetric-copoint-representations/)
- [恰3 copoint 的同锚三角形真实热带闭包等价](./2027-01-01-three-copoint-tropical-closure/)
- [经典XES的精确奇二项式分布；所有层的锐下界](./2027-01-01-xes-odd-binomial-copoints/)
- [h=K 时 m3 内点≤C(K,3)，锐](./2027-01-01-sharp-m3-hull-triple-injection/)
- [固定锚有序关系与低余点着色](./2027-01-01-fixed-anchor-order-and-low-copoint-coloring/)
- [任意真实 h≤K，m≤3 点数≤h+C(3K−2h,3)](./2027-01-01-universal-cubic-low-copoint-bound/)
- [任意 r 的双色盘奇数层计数，m≤3≤2K+3C(K,3)](./2027-01-01-two-palette-graded-copoint-count/)
- [真实 K7 的简单 rank-gap compression 反例](./2027-01-01-two-palette-rank-gap-counter/)


- [任意 copoint 一圈循环对应真实凸 clique](./2027-01-01-arbitrary-copoint-one-wrap-clique/)
- [真实 h=K=16 四圈65实体正循环，排除一般 offset](./2027-01-01-copoint-multiwrap-positive-cycle/)

- [奇数真实凸包子集强/弱两种Hall猜想的反例，均已撤回](./2027-01-01-odd-hull-hall-two-counterexamples/)

## 后续增补（截至 03:17）

原幸福结局猜想仍未解决；采用指定的 379/382/387/389 理论为研究前提，其中已有可核验的 379 张量限制构造和刚性结论。

- [真实无4-cap所有高价格加权定理（t≥5）](./2027-01-01-actual-no4cap-all-high-cost-weighted/)
- [规范 gate 条件因果及精确七种双点标号](./2027-01-01-canonical-gate-conditional-causality/)
- [中央sector刚性候选的真实20点反例](./2027-01-01-central-saturation-rigidity-counterexample/)
- [D-shift删除边界及反例](./2027-01-01-d-shift-deletion-boundaries/)
- [二值价格逐项系数定理](./2027-01-01-elementary-binary-cost-coefficients/)
- [等式插入饱和等价归约](./2027-01-01-equality-insertion-saturation-equivalence/)
- [39内点上界独立RUP复算附录](./2027-01-01-gates39-independent-rup-addendum/)
- [分级cup-cap锐界与单相满度匹配](./2027-01-01-graded-cupcap-singleton-phase-matching/)
- [无4-cap选中路径插入收益无界](./2027-01-01-no4cap-unbounded-path-insertion-gain/)
- [固定预算1投影Kraft](./2027-01-01-pinned-budget-one-projective-kraft/)
- [反向前缀扩大头部缺码收费](./2027-01-01-reverse-expanded-head-hole-charge/)
- [固定20点单点投影稳定性](./2027-01-01-sector20-one-site-projection-stability/)
- [虚拟奇码相位Hall猜想（尚未证明）](./2027-01-01-virtual-phase-majority-hall-conjecture/)
- [XES虚拟相位精确编码双射](./2027-01-01-xes-virtual-phase-code-bijection/)
- [二值等式表任意一般位置插入饱和定理](./2027-01-02-binary-equality-insertion-saturation/)
- [共同对边gate多分区匹配](./2027-01-02-common-opposite-gate-matching/)
- [双视图相容投影Kraft及混合G≤2](./2027-01-02-compatible-projective-kraft-mixed-budget-two/)
- [等式价格降阶区间资源与Hall（固定stock条件）](./2027-01-02-equality-deprice-interval-resource/)
- [gate共享码弦交叉与重叠精确公式](./2027-01-02-gate-thrackle-code-overlaps/)
- [K6 opposite gate 真几何38内点上界](./2027-01-02-gates6-exact-38-inner-upper/)
- [379欧氏张量价格与区间资源：实际限制、刚性及定量角差](./2027-01-02-interval-resource-euclidean-tensor/)
- [非刚性20点给定stock全仿射插入排除](./2027-01-02-nonrigid20-all-affine-insertion-exclusion/)
- [相位positroid与外代数匹配等价形式](./2027-01-02-phase-positroid-exterior-equivalence/)
- [固定凸内点锐质量与嵌套预算2](./2027-01-02-pinned-convex-sharp-mass-and-nested-two/)
- [379交点关系筛选与全局Hall张量；未证全局Hall](./2027-01-02-spectral-intersection-hall-filter/)
- [379相位零价格复制与严格顺序过滤](./2027-01-02-spectral-phase-zero-copy-order-filter/)

## 03:27 增补

- [奇码凸交叉彩虹分解与379常价过滤](./2027-01-02-copoint-cyclic-thrackle-rainbow/)
- [固定gate外向rank拼接真实9点反例](./2027-01-02-copoint-nearest-gate-rank-counter/)
- [各奇级Pfaffian精确支持与有效最高奇级](./2027-01-02-copoint-phase-pfaffian-odd-support/)
- [D3任意二元shift降阶真实反例](./2027-01-02-d3-arbitrary-shift-counterexample/)
- [真实无4-cap方向性克隆及短价格扩张](./2027-01-02-directional-short-cost-clones/)
- [单侧中轨偏序的关联代数与dim≤2几何分类](./2027-01-02-middle-poset-incidence-factorization/)
- [归一化最小反例唯一Hall微单位缺口与近星张量](./2027-01-02-minimal-violation-critical-hall/)
- [真实无4-cap任意零/高价格混合（t≥6）](./2027-01-02-no4cap-high-gaps/)
- [固定真实20点整个保凸射影轨道扩张排除](./2027-01-02-nonrigid20-projective-orbit-exclusion/)
- [379工具的三条严格方法局限](./2027-01-02-spectral-method-boundaries/)
- [随价格变化的真实cap profile高价格充分条件](./2027-01-02-variable-cap-high-cost-weighted/)

## 03:38 增补

- [相容G2旧等式表任意插入饱和](./2027-01-02-compatible-g2-equality-saturation/)
- [主仓库中心corona p=0 对所有K的全Hall匹配](./2027-01-02-corona-central-hall/)
- [一个近中央27占位纯秩独立RUP排除（含完整证书）](./2027-01-02-gates27-one-swap-rank-certificate/)
- [无限饱和d1构型无普通M/M投影](./2027-01-02-infinite-saturation-nonrigidity/)
- [中轨高度2、无孤点G2锐质量](./2027-01-02-middle-height-two-no-isolation/)
- [中轨完备任意分层G2锐质量](./2027-01-02-middle-ordinal-sum-budget-two/)
- [实际无4-cap任意零/≥5价格混合完全闭合](./2027-01-02-no4cap-high-right-tail-closure/)
- [小预算锚隙全部等式插入饱和](./2027-01-02-small-pinned-gap-equality-saturation/)

## 03:45 增补

- [外冠Ferrers角点精确copoint及全K均匀1 corona Hall](./2027-01-02-corona-outer-corner-uniform1/)
- [d1完整Pascal系数等价与非归一化路径/二分容量对偶](./2027-01-02-d1-weighted-sector-matching-dual/)
- [中央一孔稳定性全部2488轨道及18个可复用禁核（完整RUP）](./2027-01-02-gates-one-hole-stability/)
- [实际无4-cap全部价格≥3任意异额加权界](./2027-01-02-no4cap-cup-splice-high-weighted/)

## 04:02 增补

- [射影copoint边楔可见性与换chart精确突变](./2027-01-02-copoint-projective-wedge-chart-mutation/)
- [整个非负参数corona构造族真实相位Hall双射](./2027-01-02-corona-full-phase-hall-bijection/)
- [固定20+任意d1单点增入完整加权系数排除](./2027-01-02-d1-all-insertion-weighted-exclusion/)
- [d1两层孤立点到sink精确加权点覆盖归约](./2027-01-02-d1-height-two-isolated-sink-cover/)
- [两次增点后100个实际完整Pascal等式profile](./2027-01-02-d1-two-insertion-pascal-profiles/)
- [全局gate端点类别两个精确秩切割（RUP）](./2027-01-02-gate-endpoint-class-rank-cuts/)
- [gate端点闭包与精确2SAT、真实全中央压缩反例](./2027-01-02-gate-endpoint-closure-2sat/)
- [d1两层孤立点简单分组实际8点反例](./2027-01-02-height2-isolated-partition-refutation/)
- [中轨链真实内见证的3/2和3/4锐容量](./2027-01-02-middle-chain-inner-witness-capacity/)
- [无孤立二层旧等式构型孤立插入饱和](./2027-01-02-middle-height-two-equality-isolated-insertion/)
- [无孤立二层旧等式构型非孤立插入饱和（合并得全插入）](./2027-01-02-middle-height-two-equality-nonisolated-insertion/)
- [任意完整中轨分层外加一个严格内孤点G2上界](./2027-01-02-middle-ordinal-plus-one-inner-budget-two/)
- [无4帽行势扩展至选定价格1及尾部0](./2027-01-02-no4cap-row-potentials-low-price-addendum/)
- [无4帽行势全D异额价格≥2纯解析定理](./2027-01-02-no4cap-row-potentials/)
- [纯中轨链等式任意插入饱和](./2027-01-02-pure-middle-chain-equality-saturation/)

## 04:17 增补

- [D3任意重优化单位质量删除降阶真实反例](./2027-01-02-d3-deletion-arbitrary-reoptimization-counter/)
- [多帽真实簇构造及删除半径N−K锐界](./2027-01-02-deletion-radius-multiblock-obstruction/)
- [中央两孔稳定性完整1,074,556标号情形](./2027-01-02-gates-two-hole-stability/)
- [独立虚相位补全Hall猜想（未证；复制相位反例）](./2027-01-02-independent-virtual-phase-completion-conjecture/)
- [任意完整中轨分层旧等式任意插入饱和](./2027-01-02-middle-ordinal-equality-full-insertion/)
- [无4帽低价格U-only松弛实际反例](./2027-01-02-no4cap-u-only-cost-one-counter/)
- [无4帽有界价格全部D,r的锐数量公式](./2027-01-02-no4cap-uniform-sharp-count/)
- [相容/无孤立二层/完整分层按位前缀Kraft及一般系数等价](./2027-01-02-pinned-prefix-profile-strong-kraft/)
- [锚定等统一价格克隆保中轨twin类](./2027-01-02-pinned-uniform-cost-preserves-middle-twins/)
- [射影有利chart归约锐有限与无限反例](./2027-01-02-projective-chart-reduction-sharp-obstructions/)
- [分离斜率杯组任意异额加权全界与等式族](./2027-01-02-slope-separated-cup-groups-weighted/)
- [热带lex积法则，真实三角凸包m3立方阶下界](./2027-01-02-tropical-lex-product-law/)

## 04:33 增补

- [递归前缀森林正逆定理，普适归约被真实九点等号反例推翻](./2027-01-02-cap-budget-prefix-forest/)
- [固定真21点全平面第二插入完整系数排除](./2027-01-02-d1-fixed21-all-second-insertion/)
- [d1高K饱和层必要结构与边界真实轨](./2027-01-02-d1-saturated-layer-structure/)
- [中轨高度2共位tag外代数系数定理](./2027-01-02-g2-common-position-tags/)
- [任意高度2核心和严格内孤点完整异额系数定理](./2027-01-02-g2-height-two-inner-skew-set-pairs/)
- [高度2核心多严格内孤点质量与终端保持](./2027-01-02-g2-height-two-many-inner-isolates/)
- [一般帽预算向量计数上界与真实下界](./2027-01-02-general-cap-vector-count/)
- [非均匀热带树精确K≤8普查与全K立方downset上界](./2027-01-02-nonuniform-tropical-tree-downset/)
- [全分层等式严格外插入简化证明](./2027-01-02-ordinal-equality-outer-insertion-saturation/)
- [任意真实G2 min(A,B)≤2常价锐界及条件ETV归约](./2027-01-02-pinned-constant-profile-baek-etv/)
- [递归斜率分离任意帽预算异额加权锐包络](./2027-01-02-recursive-separated-weighted-envelope/)

## 04:43 增补

- [饱和边界端点解析交错机制](./2027-01-02-d1-boundary-endpoint-interval/)
- [中央满层6/10标号真实必要profile精确双枚举](./2027-01-02-d1-central-boundary-profile/)
- [中央h≤2必要占型排除17,355,697/18,662,592，剩余非物理解](./2027-01-02-d1-central-h2-ideal-occupancy-screen/)
- [任意a,b满源汇加孤点实际凸界及占型恒等式](./2027-01-02-d1-full-rank-boundary-dual/)
- [实际22点六bad包含极大，全部22,604插入符号胞腔](./2027-01-02-gate-sixbad-inclusion-maximal/)
- [真实嵌套11/12内点六bad与263安全插入](./2027-01-02-gate-sixbad-insertion-chain/)
- [十feature优先序精确trace 1,696,320类](./2027-01-02-gate-ten-feature-trace-classes/)
- [十feature三种严格RUP禁核，含五标号](./2027-01-02-gate-threshold-priority-smallcores/)
- [一般K,D gate端点闭包与精确中央2SAT](./2027-01-02-general-gate-endpoint-closure/)
- [任意真实高度2 G2中心预算(3,3)锐20及费用≤5](./2027-01-02-middle-height-sensitive-etv/)
- [全K真实三角凸包锐候选下界，热带树立方主常数1/6](./2027-01-02-nonuniform-tropical-tree-sharp-lower-all-k/)
- [任意中轨高度两head二分精确外代数充分证书](./2027-01-02-two-head-defect-bipartite/)
- [head defect染色界与有序整数区间证书](./2027-01-02-two-head-defect-level-interval/)
- [独立双向路径分数松弛实际五/七点反例](./2027-01-02-two-sided-score-relaxation-counter/)

## 04:52 增补

- [可负担行前缀降阶精确条件与真实七点反例](./2027-01-02-affordable-row-prefix-reduction/)
- [单坏根分裂热带树锐上界与异常叶剪除（一般剪除仍猜想）](./2027-01-02-copoint-tree-exceptional-inflation-pruning/)
- [热带三序共同区间与任意模板替换，真实三点binary profile反例](./2027-01-02-copoint-tropical-modular-substitution/)
- [满增广边界s≥1精确子族与临界轨](./2027-01-02-d1-augmented-boundary-critical-tracks/)
- [全参数满边界coatom轨真实凸界](./2027-01-02-d1-coatom-critical-track/)
- [实际低价极端斜率克隆严格充分条件](./2027-01-02-extreme-clone-cost-one-conversion/)
- [全严格内孤点严格质量缺口](./2027-01-02-g2-inner-isolated-strict-deficit/)
- [1500新增任意padding V2真几何禁核](./2027-01-02-gate-h3-new-v2-cores/)
- [十feature完整物理SAT等价及430万条正控，27仍开放](./2027-01-02-gate-threshold-complete-cnf/)
- [任意K,D阈特征trace计数与渐近m!/e](./2027-01-02-general-gate-threshold-traces/)
- [头部角色子空间等价证书与实际余可比猜想（未证）](./2027-01-02-head-role-subspace-repair/)
- [逆向head-rich精确路径松弛与真实等号stabbing反例](./2027-01-02-reverse-head-rich-hinge-relaxation/)

## 04:59 增补

- [真实三元模板全分类及二/三元层次自适应整格上界，主常数1/6](./2027-01-02-copoint-ternary-adaptive-simplex-packing/)
- [中央d1实际满源/汇任意K锐20+6(K−6)，原扇区欠满仍开放](./2027-01-02-d1-full-central-boundary-closure/)
- [真实等号六点否定最大费用兄弟删除](./2027-01-02-equality-binary-pruning-obstruction/)
- [真实等号六点否定任意最大费用点对线段替换](./2027-01-02-equality-segment-pruning-obstruction/)

## 05:07 增补

- [任意真实热带三类扩张容量精确三链阈值公式O(N³)](./2027-01-02-copoint-arbitrary-tropical-threshold-three-chain/)
- [中央K6 n21 h2 m≤2全排除，14完整RUP证书](./2027-01-02-d1-central-h2-two-outer-rank-proof/)
- [实际均匀order-type模块凸性精确合成](./2027-01-02-gate-module-exact-composition/)
- [极大虚拟及抽象行分数与零费用反例](./2027-01-02-maximal-row-score-reduction/)
- [真实mass2等号中轨匹配射影分组代价k−1无界](./2027-01-02-middle-component-projective-equality-obstruction/)
- [任意k个组件射影连续分组代价k−1无界](./2027-01-02-middle-component-projective-obstruction/)

## 05:14 增补

- [全部真实三角凸包全三copoint内点上界K³/3+O(K²)](./2027-01-02-copoint-arbitrary-tropical-two-pair-upper/)
- [匹配等号活跃矩形刚性和所有伙伴合并反例](./2027-01-02-matching-equality-active-rigidity/)
- [三种实际相位配色路线反例，完整21点决策树见证](./2027-01-02-pinned-negative-phase-color-routes/)
- [HSS精确同步扫描、异额逆秩删除与分级前缀分配等价](./2027-01-02-reverse-synchronized-rank-erasure/)

## 05:22 增补

- [三色测度体积打包与分数着色/正交秩线性缺口反例](./2027-01-02-copoint-fractional-volume-orthogonal-gap/)
- [完整54路径自适应阈值树真实锐26内点，32点真见证](./2027-01-02-gate-adaptive-tree-exact-26/)
- [任意多元非凸商的精确加权正常锥合成](./2027-01-02-gate-multiway-normal-profiles/)
- [匹配等号源汇次序、唯一活跃伙伴、费1的精确等价（普适猜想已被反例推翻，见增补）](./2027-01-02-matching-equality-source-prefix-conjecture/)
- [异额协调秩删除最短路、任意真降阶定量重定时](./2027-01-02-reverse-coordinated-erasure-retiming/)
- [真实虚拟最大行共同帽见证与跨行低价限制](./2027-01-02-virtual-row-common-cap-witness/)

## 05:33 增补

- [实际热带三色图任意域非对称minrank线性差距](./2027-01-02-copoint-all-field-minrank-linear-gap/)
- [全部实际m3二角色参数锐容量与九点压缩反例](./2027-01-02-copoint-two-role-sharp-capacity/)
- [实际D2 hinge二分置换结构及任意多分量](./2027-01-02-d2-hinge-permutation-components/)
- [连续泛型双门无标签层次深度锐9，全26外角序](./2027-01-02-gate-continuous-hierarchy-depth-nine/)
- [一般帽预算高min费用任意D一致锐渐近](./2027-01-02-general-cap-high-cost-asymptotics/)
- [实际中轨匹配重叠数k−1锐界与mass7/4族](./2027-01-02-matching-sharp-many-overlaps/)
- [最大行低价猜想29,256,800必要符号表有限验证](./2027-01-02-maximal-row-min-one-signotope-controls/)
- [一个外孤点mass2真实族重叠无界且无相容分组价支配](./2027-01-02-one-outer-isolate-equality-many-overlaps/)

## 05:44 增补

- [共同帽见证持续条件下严格跨行偿债](./2027-01-02-conditional-row-compensation/)
- [中央K6 h≤2 m4–6完整几何必要CNF和独立RUP](./2027-01-02-d1-central-h2-four-to-six-global-rank-proof/)
- [中央K6全部h≤2锐20完整闭合，m3七组证明补足](./2027-01-02-d1-central-h2-three-outer-short-proof/)
- [平衡完美匹配置换图及孪生膨胀真D2等号实现（全图类后续见下）](./2027-01-02-d2-hinge-equality-realization/)
- [实际D2 hinge图类恰全无孤点二分置换图](./2027-01-02-d2-hinge-exact-graph-class/)
- [固定外角序3/3连续任选斜率无标签二叉层次锐26](./2027-01-02-gate-continuous-balanced-profile-exact-26/)
- [一般帽预算精确尾部和递归上界强化](./2027-01-02-general-cap-exact-tail-recursive-upper/)
- [真mass2无孤点匹配任意多活跃重叠，旧源前缀猜想被推翻](./2027-01-02-matching-equality-sharp-many-active-overlaps/)

## 06:00 增补

- [规范最小E一单位松弛及真实9点双行补偿反例](./2027-01-02-canonical-minimum-e-slack-and-row-obstructions/)
- [热带真实incoming poset逐层锐容量](./2027-01-02-copoint-incoming-poset-layer-capacity/)
- [热带真实饱和crop与单向module等价](./2027-01-02-copoint-saturated-crop-oneway-module/)
- [全a,b真实双轨源汇边界及同型重数凸界](./2027-01-02-d1-two-track-full-boundary-bridge/)
- [全部无孤点二分置换图真实D2等号实现](./2027-01-02-d2-hinge-all-equality-graphs/)
- [真实二叉层次亦出现中央路径压缩反例](./2027-01-02-gate-hierarchy-central-obstruction/)
- [全泛型外角序3/3二叉层次统一锐26，真实几何转移](./2027-01-02-gate-outer-angular-transfer/)
- [十个rank cell深度放松锐10但真几何χ7反例](./2027-01-02-gate-rank-cell-depth-ten-relaxation/)
- [原始三门各一的真实三角根商及任意连续二叉后代锐26](./2027-01-02-gate-ternary-012-exact-26/)
- [真实一个外孤点等号族任意新增孤点精确G=3](./2027-01-02-outer-isolate-equality-isolated-saturation/)
- [任意真实中心秩码严格匹配扩张，质量1+普通Kraft](./2027-01-02-universal-ordinary-rank-code-wrapper/)

## 06:12 增补

- [单向单色链graft独立锐容量（后续已加强全packing）](./2027-01-02-copoint-oneway-monochromatic-chain-cardinality-extension/)
- [全部任意元两色真macro容量体积超可加及递归闭合](./2027-01-02-copoint-weighted-two-color-macro-full-capacity-volume-closure/)
- [中央K6 h3 n21欠满≤1完整排除，六RUP及可重建二进制证书](./2027-01-02-d1-central-h3-deficit-one-exact/)
- [中央K6 h3 δ2必要分类55160→710→389，全部blocking证书](./2027-01-02-d1-central-h3-deficit-two-optional-screen/)
- [D2 dyadic星森林真实必要费界、抽象锐cap、有序BPG DP](./2027-01-02-d2-hinge-dyadic-star-fee/)
- [角归一充要与真实22点不可比门边界](./2027-01-02-gate-angularization-boundary/)
- [真实前缀锚归约、全局信用反例及有限圆整rank猜想（一般版已被真实反例推翻）](./2027-01-02-prefix-anchor-credit-and-rounded-rank-conjecture/)

## 06:21 增补

- [单向skew外积秩5真见证突破旧双向rank≥6障碍](./2027-01-02-copoint-one-sided-skew-subspace-rank-five-witness/)
- [中央h3 n21欠满2完整排除，195案全独立RUP及可重建包](./2027-01-02-d1-central-h3-deficit-two-complete-exact/)
- [任意n高度的十一个真实类型双轨纯解析禁型](./2027-01-02-d1-eleven-type-coupled-track-obstruction/)
- [真D2全等号任意完整碰撞星及完全二部子族锐系数](./2027-01-02-d2-exact-collision-full-star-forests/)
- [所有真实BPG等号对数费用实现，与抽象锐cap相差≤4 bit](./2027-01-02-d2-hinge-logarithmic-fee/)
- [真实七点单零锚推翻通用碰撞质量及poor质量截断](./2027-01-02-d2-one-zero-overlap-cap-counterexample/)
- [真四中心门序001122任意连续二叉后代锐26](./2027-01-02-gate-quaternary-001122-exact-26/)
- [固定终点入杯rank≤2圆整命题已证，一般命题真实19点反例](./2027-01-02-rounded-prefix-lowrank-and-general-counter/)

## 06:30 增补

- [任意元两色真joint可达计数downset及连续反阻断体超可加](./2027-01-02-copoint-actual-count-anti-blocking-two-color-superadditivity/)
- [稀疏Monge-LCS精确容量oracle O(N(G+1)log N)，非基数界](./2027-01-02-copoint-sparse-monge-capacity-oracle/)
- [高右端完整二部负边子族D2全系数及尖锐重叠上确界](./2027-01-02-d2-one-zero-high-terminal-exact-coefficients/)
- [全方向五个混合外角类精确图谱14/22/22/22/26](./2027-01-02-gate-all-hull-first-five-exact-atlas/)
- [leading width2条件前缀分配和真实Hall、分数覆盖反例](./2027-01-02-leading-width-two-trie-obstructions/)
- [全局tight DAG点割降阶的充分归约（普适mincut≤2已被真实反例推翻）](./2027-01-02-tight-dag-vertex-cut-retiming/)

## 06:39 增补

- [第二种真三色all-one混合体积定理，全部真三元macro强闭合](./2027-01-02-copoint-allone-ternary-mixed-volume/)
- [第一种真三色all-two三元任意反阻断体体积超可加](./2027-01-02-copoint-alltwo-ternary-anti-blocking-volume/)
- [全参数缺槽链矩形债与真实outer antichain闭合](./2027-01-02-d1-word-vacancy-debt-antichain/)
- [任意无孤点二部负边高端D2全系数，异步scan](./2027-01-02-d2-high-terminal-arbitrary-bpg-partial-scan/)
- [混合外角2,12/18全连续锐26及mask等价](./2027-01-02-gate-all-hull-12-18-exact-atlas/)
- [任意真实单向uniform module二叉树与分离实现严格等价](./2027-01-02-gate-one-sided-module-separated-realization/)
- [leading width2异额与d1零surplus扇区严格双向等价](./2027-01-02-leading-width-two-sector-equivalence/)
- [分离杯族真实tight-DAG最后record割定理](./2027-01-02-separated-tight-dag-record-gateway/)

## 06:49 增补

- [唯一四根one-way-prime中心循环棱柱注入体积超可加](./2027-01-02-copoint-four-center-cyclic-prism/)
- [真实四根宏观分类29类，其中5个双向prime及1个单向prime](./2027-01-02-copoint-four-macro-real-classification/)
- [真实outer子库存rank递归与共享缺槽强制杯帽](./2027-01-02-d1-outer-core-recursion-shared-slot/)
- [任意前置孤点高端D2全horizon系数，shared扫描](./2027-01-02-d2-high-terminal-leading-isolates-shared-scan/)
- [D2额外帽约束incoming ideal二元重复精确计数与真实反例](./2027-01-02-d2-sector-incoming-ideal-binary/)
- [外部公开成果（非我方）：Baek laced cups猜想5及启发](./2027-01-02-external-baek-laced-cup-context/)

## 07:15 增补

- [任意D极端零锚双侧纯cap层全系数定理](./2027-01-02-arbitrary-d-extreme-zero-pure-cap-levels/)
- [任意D前置孤点个体亏费≤1分配（大horizon）及真实头码反例](./2027-01-02-arbitrary-d-pure-cap-leading-single-deficit/)
- [真实2734根凸盒子族所有二分体积递归反例](./2027-01-02-copoint-adaptive-binary-partition-physical-counter/)
- [all-two真三色三元单轴单调注入，所有单调权重](./2027-01-02-copoint-alltwo-ternary-dominating-injection/)
- [第三个四元prime反向循环双shear单调注入](./2027-01-02-copoint-four-constant-extra-fiber-cycle/)
- [第四个四元prime循环隐式Jacobian与互补偿付真体积定理](./2027-01-02-copoint-four-cyclic-jacobian-volume/)
- [第二个四元prime双shear真实坐标支配注入](./2027-01-02-copoint-four-split-cycle-double-shear/)
- [已证任意子体macro统一尾分布及单调可分矩超可加](./2027-01-02-copoint-tail-superadditive-monotone-moments/)
- [两色任意元及center4单调运输加强，all-one特例](./2027-01-02-copoint-two-color-center-monotone-transport/)
- [中央h3 δ3必要筛885390→1858，完整独立blocking证明](./2027-01-02-d1-central-h3-deficit-three-necessary-screen/)
- [通用common-small双轨交错区间及缺槽债](./2027-01-02-d1-common-small-interlaced-ladders/)
- [任意实际极端零锚radial二部负边全系数，无高端假设](./2027-01-02-d2-extreme-zero-radial-bipartite-direct/)
- [额外帽D2扇区F+G改进及等号条件](./2027-01-02-d2-sector-universal-F-plus-G/)
- [真实三任意宏观中心distinct balanced012、mixed内部锐26](./2027-01-02-gate-macro-ternary-012-sharp-26/)
- [真实非共同中心proper-node二叉模块锐26，完整全方向图谱](./2027-01-02-gate-proper-binary-module-sharp-26/)
- [真实no4cap可见弦非交叠树与upper backbone分裂rank](./2027-01-02-lower-visible-tree-backbone-cap-split/)
- [实际无4帽任意D且费用混合1/2全weighted锐界闭合](./2027-01-02-no4cap-cost-one-two-weighted/)
- [抽象全交错缺槽债不足反例（非实际几何）](./2027-01-02-sector-all-interlaced-vacancy-obstruction/)
- [实际部分outer incoming/global outgoing互补与向上空槽运输](./2027-01-02-sector-outer-upward-transport/)
- [真实12点mincut5/2否定普适单步预算降阶](./2027-01-02-tight-dag-single-step-real-counter/)

## 07:29 增补

- [全部29种真实四元及以下宏观类型锐计数/体积闭合](./2027-01-02-copoint-all-four-macro-count-volume-closure/)
- [首个真正五元单向prime任意子体支配注入](./2027-01-02-copoint-five-prime-peripheral-center-shear/)
- [第五个四元双向prime双shear支配注入](./2027-01-02-copoint-four-nested-pair-double-shear/)
- [150个严格矛盾核心跨亏额复用，独立复算](./2027-01-02-d1-central-cross-deficit-core150/)
- [中央h3 δ3全部1858分支严排，完整证书](./2027-01-02-d1-central-h3-deficit-three-complete-exact/)
- [双头连续行高费指数偿债与费用1极值刚性](./2027-01-02-double-head-run-high-debt/)
- [无double-tight孤点二部负边异向skew exterior界](./2027-01-02-sector-bipartite-no-double-tight-skew-tags/)
- [任意嵌套区间强制路径精确正常型](./2027-01-02-sector-forced-nested-path-normal-form/)

## 07:45 增补

- [无限极小不可加性三重秩序反例，逐点删除整数实现](./2027-01-02-copoint-additive-rank-infinite-minimal-trades/)
- [真实任意元双源全序中心支配输运](./2027-01-02-copoint-arbitrary-two-source-total-center-transport/)
- [第二个五元单向prime任意子体支配注入](./2027-01-02-copoint-five-prime-second-nested-shear/)
- [第三个五元单向prime任意子体支配注入](./2027-01-02-copoint-five-prime-third-nested-shear/)
- [329种真实五元宏观完备分类，67个双向prime及3个单向prime](./2027-01-02-copoint-five-root-exact-rank-classification/)
- [循环Jacobian all-low条件下单调输运加强](./2027-01-02-copoint-four-jacobian-scoped-monotone/)
- [真实负边轨道交叉、Radon直线分离及精确两池合并](./2027-01-02-d1-crossed-rails-radon-order/)
- [端点二择真几何凸桥，δ4 51026→39364](./2027-01-02-d1-endpoint-dichotomy-bridge/)
- [传播秩域的起终点凸桥，δ4 39364→28617](./2027-01-02-d1-propagated-rank-endpoint-bridge/)
- [任意forward标号free27必要CNF，真26全SAT控制（非上界）](./2027-01-02-gate-free-forward-sat-encoding/)
- [真实任意双锚库存七层秩域压缩（非全局上界）](./2027-01-02-gate-global-mask-block-compression/)
- [指定真实32点阶型不可再添一点，完整RUP证书](./2027-01-02-gate-specific-order-type-extension-obstruction/)
- [无四帽真实点分裂质量守恒与异费1归一化](./2027-01-02-no4cap-mass-preserving-clones/)
- [任意真实正边分层块数锐界及饱和任意子体拼接](./2027-01-02-sector-layered-all-block-counts/)
- [Pascal 分区猜想 P 与直线版本 PL（PL 已被推翻）](./2027-01-02-sector-pascal-line-partition-conjecture/)
- [24点反驳PL，任意固定复杂度分隔均不足](./2027-01-02-sector-pascal-line-separator-refutation/)

## 08:13 增补

- [压缩LCS临界图精确倍增与线性染色/分数染色差](./2027-01-02-copoint-critical-support-blowup-chromatic-gap/)
- [正交表面Scarf循环阻挡及真实可见绕行定理](./2027-01-02-copoint-scarf-cyclic-blocker-detours/)
- [弱序区间三阶段排序网等价与更强计数猜想（未证）](./2027-01-02-copoint-weak-order-interval-three-stage-bridge/)
- [400原始矛盾核心跨亏额，δ4余22205](./2027-01-02-d1-central-cross-deficit-core400-increment/)
- [δ4完整初始分类及344核心交集，余22533](./2027-01-02-d1-central-deficit4-combined-frontier/)
- [中央h3 δ4无outer全部18镜像严格排除](./2027-01-02-d1-central-h3-deficit4-m0-complete/)
- [中央h3 δ5无outer全部40镜像严格排除，整个无outer子族闭合](./2027-01-02-d1-central-h3-deficit5-m0-complete/)
- [δ5无outer完整候选缩至80/40](./2027-01-02-d1-central-h3-deficit5-m0-frontier/)
- [三池actual秩序合并，v6r/v8完整独立复算](./2027-01-02-d1-middle-interval-three-pool-merge/)
- [任意h单缺口提取及自由标号SAT的抽象阶型完备性](./2027-01-02-gate-block-sign-chirotope-completeness/)
- [严格投影等价半规模SAT重构，无全局求解结论](./2027-01-02-gate-exact-half-size-sat-compression/)
- [712个局部双点型全部真正整数实现](./2027-01-02-gate-physical-two-center-712-atlas/)
- [完整严格分裂方向及双侧二元重新定时判据](./2027-01-02-no4cap-all-side-clone-retiming/)
- [费用{1,3}任意D加权锐界完整有限证书](./2027-01-02-no4cap-cost-one-three-weighted/)
- [全部费用至少2时统一1/4差，D1锐7/4](./2027-01-02-no4cap-min2-quarter-gap/)
- [严格有限min2差额与任何全无损归一化不可行](./2027-01-02-no4cap-min2-strict-slack/)
- [安全高侧分裂与后缀二元调节](./2027-01-02-no4cap-retimed-high-side-clone/)
- [任意D、最高费用不受限的分离费用字母表定理](./2027-01-02-no4cap-separated-cost-alphabet/)
- [精确几何符号分裂与真实低费立即进展反例](./2027-01-02-no4cap-symbolic-clone-search/)
- [完整占据秩类型及饱和B子库存的插入不可能](./2027-01-02-sector-b-census-insertion-saturation/)
- [循环rank-word Hall 猜想、周期组局部定理及非循环反例](./2027-01-02-sector-cyclic-rank-word/)
- [单缺槽重复类型精确链结构（一般仍开放）](./2027-01-02-sector-one-vacancy-duplicate-chain/)

## 08:39 增补

- [临界彩虹三角的两个精确满射与非注入真实反例](./2027-01-02-copoint-critical-triangle-corner-surjection/)
- [循环LCS加权层状排列下界（一般猜想开放）](./2027-01-02-copoint-cyclic-critical-triangle-weighted-layered-lower/)
- [中央h3 δ4恰一个外层的543代表完整第二轮证书](./2027-01-02-d1-central-h3-deficit4-m1-complete/)
- [高δ恰一个外层完整候选与151组独立目录](./2027-01-02-d1-central-h3-deficit56-m1-frontier/)
- [两阶段负边转移精确凸桥真实11型障碍](./2027-01-02-d1-two-stage-track-transfer/)
- [四簇同时球心约束T-join精确判据与无界真实反例](./2027-01-02-four-cluster-cube-tjoin-obstruction/)
- [四簇独立两球最优之和指数超额（同时球心可行）](./2027-01-02-four-cluster-min-pair-capacity-gap/)
- [弦符号SAT严格投影等价压缩至754488子句](./2027-01-02-gate-chord-only-sat-compression/)
- [任意h弦类型与双视点圆构造（Dobbins–Lee已有结果，独立精细化）](./2027-01-02-gate-general-chord-types-and-two-viewpoint-circle/)
- [全部平衡三proper宏观根型锐26，真实20个最大构造](./2027-01-02-gate-macro-all-balanced-ternary-sharp-26/)
- [严格安全分裂的全局最小预算紧约束路径障碍](./2027-01-02-no4cap-clone-tight-path-obstruction/)
- [真实行后缀预算下降与最小反例正债归约](./2027-01-02-no4cap-row-suffix-reduction/)
- [重复类型反链锐归约与向上Hall猜想](./2027-01-02-sector-antichain-vacancy-hall/)
- [任意外层缺槽零超额税的精确缺槽上界](./2027-01-02-sector-global-outer-vacancy-tax/)
- [归一化删行列与外层内型反链的真实向上Hall](./2027-01-02-sector-normalized-upset-outer-antichain/)
- [唯一缺失外钩真实几何排除](./2027-01-02-sector-one-vacancy-outer-hook-closure/)
- [混合类缺槽债、记录点分层与保持cap的删点](./2027-01-02-sector-terminal-record-vacancy-debt/)
- [恰两个内点的保向/合并镜像精确Burnside计数](./2027-01-02-two-interior-exact-burnside-count/)


## 09:00 增补

- [真加性三块上界反例（T 上界被严格推翻，真实计数体未反驳）](./2027-01-02-copoint-critical-triangle-actual-cyclic-block-counter/)
- [临界三角秩截断直方图（辅助上界现已反驳）](./2027-01-02-copoint-critical-triangle-rank-truncation-histogram/)
- [双向 Hall 真实反例](./2027-01-02-d1-bidirectional-hall-refutation/)
- [中央 h3 δ5 一外层全85组复验](./2027-01-02-d1-central-h3-deficit5-m1-complete/)
- [中央 h3 δ6 一外层全66组复验；至多一外层完整闭合](./2027-01-02-d1-central-h3-deficit6-m1-complete/)
- [真实不可约切分反例](./2027-01-02-no4cap-irreducible-cut-counter/)
- [任意高费混合下完整低质量行摊还](./2027-01-02-no4cap-low-mass-full-rows/)
- [至多两个费用3点加权锐界，任意D](./2027-01-02-no4cap-single-cost-three/)
- [真实五内点全单删可实现的11标签最小非实化签名](./2027-01-02-opposite-gate-five-inner-minor-minimal/)
- [652个四内点禁配及192严禁模式，公开分类独立复算](./2027-01-02-opposite-gate-physical-four-inner-guards/)
- [192禁配投影等价稀疏编译（全局未决）](./2027-01-02-opposite-gate-physical-guard-compiler/)


## 09:09 增补

- [任意子体精确多项式阈值分解（计数体算法，非ES上界）](./2027-01-02-copoint-arbitrary-child-polynomial-threshold-factorization/)
- [任意宏观子体一宽度侵蚀锐界](./2027-01-02-copoint-arbitrary-macro-box-one-width-erosion/)
- [proper-parent余额恒等式与face-closure精确归约](./2027-01-02-copoint-face-closure-proper-parent-surplus-reduction/)
- [三方向极端rank≤2完整局部Hamming上界](./2027-01-02-multidirection-anchor-two-triple/)
- [任意高费用的低权等号饱和定理](./2027-01-02-no4cap-universal-low-equality-saturation/)
- [12标签真全部单删实现的不可实化极小签名](./2027-01-02-opposite-gate-six-inner-minor-minimal/)
- [单源孔异常平台的强制B边与全cap连接](./2027-01-02-sector-exceptional-source-cap-connector/)
- [单孔普通重复双型排除（后续完整闭合依赖）](./2027-01-02-sector-one-hole-bottom-chain-closure/)


## 09:17 增补

- [原计数体代数Jacobian/64字典序rank猜想与精确非消零桥](./2027-01-02-copoint-direct-count-coefficient-jacobian/)
- [饱和M池真内部双秩等式与20必要阶型](./2027-01-02-d1-saturated-middle-rank-catalogue/)
- [行列式比值流的组合证书提升，29→31单位行](./2027-01-02-opposite-gate-compositional-circuit-lift/)
- [任意upset至多一边界缺位完整解析闭合](./2027-01-02-sector-single-vacancy-complete-closure/)


## 09:40 增补

- [真实正系数多项式的三nilpotent resolvent迹恒等式](./2027-01-02-copoint-direct-clique-trace-nilpotent-resolvents/)
- [模组同度混合严格否定一般Jacobian rank与height（真实tight盒反例）](./2027-01-02-copoint-generic-jacobian-height-module-collapse-counter/)
- [18根非box全单删plateau反例](./2027-01-02-copoint-plateau-nonbox-module-counter/)
- [全部二角色单根权泛Jacobian满秩定理](./2027-01-02-copoint-two-role-single-root-jacobian-theorem/)
- [中央h3 δ4双外层全部116组2454代表根独立复验](./2027-01-02-d1-central-h3-deficit4-m2-complete/)
- [饱和中层20签名全部整数真实实现](./2027-01-02-d1-saturated-middle-realization20/)
- [一般k-role非完全依赖图稀疏编译及十二五内点guard](./2027-01-02-general-k-role-physical-motif-compiler/)
- [任意D、所有费用{1,2,3}完整加权无四帽定理](./2027-01-02-no4cap-full-max3/)
- [最高费二染归约真实9/13点反例](./2027-01-02-no4cap-maxfee-coloring-counter/)
- [最高费删除backward状态稳定性锐界](./2027-01-02-no4cap-maxfee-deletion-stability/)
- [任意T≥3双cusp同时否定两个merge方向](./2027-01-02-no4cap-maxfee-merge-counter-family/)
- [固定证书分裂pivot-free整数循环流算法](./2027-01-02-opposite-gate-exact-integral-circuit-flow/)
- [对置两门投影坐标单调链完整正常形](./2027-01-02-opposite-gate-projective-normal-form/)
- [13标签全单删真实且31→33单位证书组合提升](./2027-01-02-opposite-gate-seven-inner-minor-minimal/)
- [异类边界孔对角侵蚀分离任意多孔定理](./2027-01-02-sector-diagonally-separated-mixed-vacancies/)
- [源孔饱和类多孔detour及不相邻双孔部分闭环](./2027-01-02-sector-saturated-source-multi-hole/)
- [同侧分离反链任意多边界孔UA定理](./2027-01-02-sector-separated-single-side-vacancy-antichain/)
- [二缺位Boolean corner cylinder与Johnson邻接归约](./2027-01-02-sector-two-vacancy-corner-cylinders/)
- [秩≤2的任意半圆三方向局部cube界，任意K](./2027-01-02-three-directions-rank-two-all-K/)


## 09:58 增补

- [任意维轴平移剩余类单调补偿注入](./2027-01-02-copoint-universal-axis-shift-residue-compensation/)
- [中央两洞A余型双案完整RUP与纯几何](./2027-01-02-d1-central-twohole-residual-a-exact/)
- [中央两洞B余型双案完整RUP与纯几何](./2027-01-02-d1-central-twohole-residual-b-exact/)
- [实际四方向秩2局部球交无界反例](./2027-01-02-four-direction-rank-two-unbounded-counter/)
- [混合角向多方向高阶内球修正定理](./2027-01-02-mixed-rank-two-joint-corrected/)
- [tight首点的低费后缀至少半单位余量](./2027-01-02-no4cap-tight-first-low-suffix/)
- [8内点固定六hull删除最小（非任意删点最小）](./2027-01-02-opposite-gate-eight-inner-fixed-hull-minimal/)
- [7个具体9内点避七固定hull删除最小例](./2027-01-02-opposite-gate-nine-inner-lex-minimal/)
- [固定六hull对置门局部可实化无有限深度（不固定K）](./2027-01-02-opposite-gate-unbounded-local-realizability-obstruction/)
- [局部侵蚀图任意多孔分离定理](./2027-01-02-sector-erosion-local-vacancy-graph/)
- [任意多孔坏顶点与坏分量定量局部税](./2027-01-02-sector-local-vacancy-defect-capacity/)
- [汇孔+外孔结构归约与B/饱和消除](./2027-01-02-sector-sink-outer-two-hole-dual-reduction/)
- [源孔+外孔B所有尺寸解析排除](./2027-01-02-sector-source-outer-residual-b-complete/)
- [源孔+外孔结构归约与饱和消除](./2027-01-02-sector-source-outer-two-hole-reduction/)
- [源或汇+外孔A全解析排除；整类两孔UA闭合](./2027-01-02-sector-source-sink-outer-residual-a-complete/)


## 10:05 增补

- [真实加权盒计数体的分数链覆盖LP严格等价，69004有限精确cover](./2027-01-02-copoint-direct-weighted-box-fractional-chain-cover/)
- [正pair-cell圆图精确表示与真实诱导C5否定perfect捷径](./2027-01-02-copoint-pair-cell-circle-graph/)
- [低费中性行跨锚与指数携带组部分机制](./2027-01-02-no4cap-neutral-dense-row-crossings/)
- [late高收费组完整分段不重叠半单位偿还](./2027-01-02-no4cap-tight-segment-high-charge/)
- [实际同侧五方向反例，全部31缩球子集条件仍不足，混合定理无损](./2027-01-02-same-side-five-joint-unbounded-counter/)


## 10:15 增补

- [中央h3亏额7双外点证明投影排除14690新类](./2027-01-02-central-h3-d7m2-proof-projection/)
- [最早局部全权重补偿反例](./2027-01-02-copoint-earliest-block-shift-local-tax-counter/)
- [Monge支撑角任意规模单位插入正定理](./2027-01-02-copoint-earliest-unit-insertion-monge-corner/)
- [中央h3亏额7双外点完整必要前沿](./2027-01-02-d1-central-h3-deficit7-m2-frontier/)
- [中央h3亏额7满源汇427镜像类全闭](./2027-01-02-d1-central-h3-deficit7-m2-fullsource-complete/)
- [B跨越至超满低行门控支付](./2027-01-02-no4cap-crossing-overfull-gate/)
- [tight传播低行3/4亏额](./2027-01-02-no4cap-tight-propagating-threequarter/)
- [32标签抽象避七、任8内点实化](./2027-01-02-opposite-gate-32-abstract-no-seven-local-eight/)
- [同侧角序区间局部球交修复](./2027-01-02-same-side-angular-interval-rank-two/)
- [混合非外双孔饱和重复类闭合](./2027-01-02-sector-mixed-nonouter-saturated-two-hole/)


## 10:28 增补

- [已知三方向necklace精确界的独立真实几何证明](./2027-01-02-canonical-triple-common-one-independent-geometric-proof/)
- [三角色Greene/RSK顶层代理同时无界反例](./2027-01-02-copoint-all-role-greene-top-slice-unbounded-gap/)
- [真实六根单投影互换压缩的精确能垒8](./2027-01-02-copoint-local-swap-energy-barrier/)
- [15模板任意同时扩张九家族锐容量32完整证书](./2027-01-02-opposite-gate-15-template-sharp-32-blowup/)
- [饱和秩局部性与单点删除线性双向损失](./2027-01-02-saturated-rank-deletion-locality/)
- [混合普通候选alternate-choice精简](./2027-01-02-sector-mixed-ordinary-pair-alternate-choice/)
- [任意大库存外孔双孔局部分量闭合](./2027-01-02-sector-two-hole-outer-component-localization/)


## 10:43 增补

- [common(1,1,2)任意参数加性界及边界反例](./2027-01-02-canonical-triple-common-112-additive-gap/)
- [完整秩锥必要约束及BDD整个分支架构](./2027-01-02-central-h3-complete-cone-witness-bdd-base/)
- [O20480整外层点对1812类严格排除](./2027-01-02-central-h3-d7m2-cone-bdd-O20480/)
- [near-full首17组独立复算和1078类依赖重用](./2027-01-02-central-h3-d7m2-nine-source-first17/)
- [EX379直接链格供给张量操作等价](./2027-01-02-copoint-EX379-direct-cell-wire-operational-equivalence/)
- [嵌套调色板整数覆盖与EX379实际路线](./2027-01-02-copoint-nested-palette-integer-cover-and-EX-route/)
- [最小预算反例全窗口15/8债界](./2027-01-02-no4cap-min-budget-window-debt/)
- [明确32抽象点任意第33点扩张排除](./2027-01-02-opposite-gate-32-arbitrary-extension-saturation/)
- [统一二次rank2行前缀必要式及16.36倍压缩](./2027-01-02-opposite-gate-compact-row-prefix-extension/)
- [七个具体模板的锐独立家族容量](./2027-01-02-opposite-gate-seven-template-independent-caps/)
- [任意多源孔饱和最大宽度和相邻刚性](./2027-01-02-sector-many-source-saturation-maxwidth-rigidity/)
- [真实负cap克隆模型及精确匹配诊断](./2027-01-02-sector-negative-clone-exact-physical-model/)
- [低斜率二叉克隆架构有限参数精确DP](./2027-01-02-sector-negative-clone-low-binary-exact-dp/)
- [最大宽源孔饱和初始连段闭合](./2027-01-02-sector-saturated-source-initial-run/)


## 11:01 增补

- [五个新整外层点对独立复核证书（累计六代表）](./2027-01-02-central-h3-d7m2-five-new-bdd-branches/)
- [88组near-full完整独立压缩证书和14670排除](./2027-01-02-central-h3-d7m2-nine-source-groups17-87-complete/)
- [中央部分middle的158必要模式](./2027-01-02-central-partial-middle-necessary-pattern-palette/)
- [局部容量与circle冲突图精确等价、线性界](./2027-01-02-copoint-local-capacity-circle-conflict-decomposition/)
- [全局部容量1三森林直接计数定理](./2027-01-02-copoint-local-one-three-forest-direct-bound/)
- [弱forest拆分的circle graph障碍及真20点](./2027-01-02-copoint-weak-forest-splitting-circle-equivalence/)
- [单点扩张精确模块计数SAT目标](./2027-01-02-exact-one-local-module-count-objective/)
- [统一秩3抽象单点扩张二次GP完全等价](./2027-01-02-exact-quadratic-rank-three-single-element-extension/)
- [RUP原始行依赖压缩和独立核验工具](./2027-01-02-forward-rup-original-row-trimming/)
- [双向中轨inversion闭包及高格精确收费](./2027-01-02-middle-two-sided-inversion-rank-separator/)
- [三个抽象32全prime、任意扩张饱和](./2027-01-02-opposite-gate-three-abstract-prime32/)
- [真实整数32无proper内部模块](./2027-01-02-real-proper-prime32-saturated/)
- [任意最大宽源孔饱和全互补分支闭合](./2027-01-02-sector-saturated-source-all-complementary/)


## 11:12 增补

- [任意d的中轨秩区间、d列标签、统一加性界](./2027-01-02-arbitrary-middle-d-rank-interval-additive/)
- [中央K6 h3 亏额7 m2 全闭11整分支严格证书](./2027-01-02-central-h3-d7m2-complete-all11-bdd/)
- [真实全prime32个例任意33扩张饱和证书](./2027-01-02-genuine-real-prime32-arbitrary-extension-saturation/)
- [真实整数全prime32无内部模块几何证据](./2027-01-02-genuine-real-prime32-geometry/)
- [全局单参考GP及三次混合完备层](./2027-01-02-global-reference-gp-mixed-completion/)
- [实际最优列区间Hall账本反例](./2027-01-02-no4cap-column-interval-hall/)
- [任意费用native-row紧末前驱指数势定理](./2027-01-02-no4cap-native-row-penultimate-barrier/)
- [尖锐邻紧锚间隙1−2^-n定理](./2027-01-02-no4cap-tight-anchor-gap-sharp/)
- [两不可比纯源孔互补型普通对手排除](./2027-01-02-sector-incomparable-source-complement-ordinary/)
- [两邻源孔饱和最后残余归约](./2027-01-02-sector-saturated-source-adjacent-last-residue/)
- [满小型最大普通竞争者闭合](./2027-01-02-sector-saturated-source-full-small-maxordinary/)


## 11:45 增补

- [任意d改进角壳误差系数3](./2027-01-02-arbitrary-middle-d-refined-corner-shell/)
- [亏额6首四整分支7872类证书](./2027-01-02-central-h3-deficit6-m2-first-four-bdd/)
- [亏额6精确426万→42948必要前沿](./2027-01-02-central-h3-deficit6-m2-frontier/)
- [经典极值真实点集二次秩联合见证](./2027-01-02-classical-extremal-rank-witness-quadratic/)
- [两种单条偿债猜想真实反例](./2027-01-02-common112-one-strip-compensation-counterexamples/)
- [protected微簇伸展和权宽度](./2027-01-02-common11d-protected-angular-stretch-width/)
- [局部容量one-tail精确计数体结构](./2027-01-02-copoint-local-capacity-one-tail-direct-body/)
- [仅一个局部容量1森林完整单位体积界](./2027-01-02-copoint-one-forest-direct-exact/)
- [单森林单调权阈值层运输定理](./2027-01-02-copoint-one-forest-monotone-layer-transport/)
- [加权叶盒精确词典替换](./2027-01-02-copoint-one-forest-weighted-leaf-box/)
- [两个局部容量1森林完整单位体积界](./2027-01-02-copoint-two-forest-direct-exact/)
- [重复类型cover-surjective局部秩定理](./2027-01-02-cover-surjective-rank-locality/)
- [固定旧坐标两点任意联合插入精确几何](./2027-01-02-exact-fixed-coordinate-two-point-insertion/)
- [非同构第二真实全prime32及饱和](./2027-01-02-genuine-real-prime32-second-nonisomorphic/)
- [通用入出秩联合锐见证及小维修复](./2027-01-02-joint-incoming-outgoing-sharp-rank-witness/)
- [任意费用早障跨gap实际全尺寸子类](./2027-01-02-no4cap-early-attained-barrier-complete/)
- [真实prime32整个平面固定点插入最小凸七1](./2027-01-02-real-prime32-full-plane-fixed-insertion-sweep/)
- [可比类型B完整锥局部秩保持](./2027-01-02-sector-comparable-only-complete-cones/)
- [满小源孔剩余上锥精确入秩结构](./2027-01-02-sector-saturated-source-full-small-upper-cone/)
- [一般秩理想最小见证锐ab+1](./2027-01-02-sharp-minimum-rank-witness-size/)

- [射影凸性的 GF(2) 精确六局部性；33点真实图覆盖及两类32点刚性](20270102-projective-six-local-chart-cover/proof.md)

- [真实九点射影图覆盖整数/分数/打包间隙](20270102-projective-chart-lp-gap/proof.md)

- [任意内理想 ribbon-rook 支撑债务与局部最短路](20270102-arbitrary-inner-ribbon-rook-debt/proof.md)

- [单森林 EX379 无催化精确限制及单角色分数染色](20270102-one-forest-ex379-fractional-decomposition/proof.md)

- [混合多空位单类饱和完整闭合（a≥3，h≥3）](20270102-mixed-multihole-saturation-complete/proof.md)

- [a=2 边界补全，单类饱和适用于所有维数](20270102-mixed-saturation-a2-boundary/proof.md)

- [真实32点全部26单删双插入排除，紧凑原行RUP](20270102-prime32-all26-joint-insertion-compact/proof.md)

- [实际零和几何缺失度阈值 DAG 与加权单纯形对偶](20270102-missing-degree-sector-cut-duality/proof.md)

- [分布式高重数的阶梯矩约束](20270102-row-rise-zero-support-moment/proof.md)

- [no4cap 矩形信用势与超尾补偿](20270102-no4cap-rectangle-credit-units/proof.md)

- [no4cap 双行皆超尾的加权扩展](20270102-no4cap-rectangle-both-tail/proof.md)

- [真实任意长跨行迟延阶梯](20270102-no4cap-unbounded-carry-ladder/proof.md)

- [带权端点双向角秩区间](20270102-weighted-angular-two-sided-rank-interval/proof.md)

- [实际对角债与小外参数改进](20270102-common112-diagonal-debt-small-outer-improvement/proof.md)

- [不安全端点带权上界与混合秩分离](20270102-unsafe-weighted-mixed-rank-separator/proof.md)

- [近饱和全强制源空位的真实闭合与残余](20270102-near-saturated-source-mandatory-frontier/proof.md)

- [共享角色的真实扇区横向 Ferrers 定律](20270102-sector-shared-chain-uniform-role/proof.md)

- [未证猜想：真实平面切点体积与共同原点配对体打包](20270102-plane-body-and-sector-packing-conjectures/conjectures.md)

- [三个真实旧30删对的二元签名容量二](20270102-old30-three-exact-pair-color-capacities/proof.md)

- [中央 h3 且亏额6恰双外型全部42948候选闭合](2027-01-02-central-h3-deficit6-m2-complete/README.md)

- [无正循环三点序型时真实平面体完全相等](20270102-plane-exactness-cyclic-motif/proof.md)

- [实际平面可行性精确SCC区间判据](20270102-plane-feasibility-scc-dual/proof.md)

- [任意参数低二叉负克隆构造显式锐界](20270102-low-binary-negative-clones-exact-arbitrary-parameters/proof.md)

- [任意下闭体循环三宏簇平面体积补偿](20270102-plane-cyclic-motif-downset-compensation/README.md)

- [真实平面成对投影与精确通用宏簇组合](20270102-plane-pair-projection-generic-macro-composition/proof.md)

- [任意混合符号低斜率物理簇的精确端点秩](20270102-arbitrary-mixed-low-slope-cluster/proof.md)

- [混合二叉全负克隆的ETV积分锐界](20270102-all-clone-integrated-etv-mixed-parents/proof.md)

- [真实行列Hall充电模型被7点反例证伪](20270102-no4cap-global-grid-hall-counterfamily/proof.md)

- [真实三轴Hall模型的任意尺度反例族](20270102-no4cap-three-axis-grid-counterfamily/proof.md)

- [真实33点逐对充分性反例及局部9符号禁配](20270102-physical33-three-insertion-higher-arity/README.md)

- [全四点任意实权箱体的平面体积极射线证明](20270102-plane-four-root-arbitrary-real-box-fan/proof.md)

- [双纯秩余量下混合克隆旗标ETV积分界](20270102-mixed-flags-integrated-etv-pure-slack/proof.md)

- [保持原parent强制全克隆的真实无限反例](20270102-fixed-parent-all-clone-normalization-refutation/proof.md)

- [加强长角窗的紧折叠图精确判据](20270102-common11d-tight-fold-long-lift/proof.md)

- [任意角门及多方向物理簇组合](20270102-angular-gated-cluster-composition/proof.md)

- [七点局部真实禁配图谱及锐9符号下界](20270102-local-seven-physical-forbidden-sign-atlas/proof.md)

- [四阶源型任意下闭体平面补偿](20270102-plane-four-source-downset-compensation/proof.md)

- [任意长有列支撑的加权单元](20270102-no4cap-arbitrary-length-column-supported-units/proof.md)

- [单/双/任意长可接纳单元统一分段](20270102-no4cap-unified-admissible-unit-segmentation/proof.md)

- [射影角度合并精确数及交比退化亏额](20270102-angular-projective-chamber-count-exact/README.md)

- [任意正parent前缀码精确G及凸约束反例](20270102-universal-prefix-G-and-low-trie-obstruction/proof.md)

- [固定经典20parent六外型完整克隆普查与66真极值](20270102-full-outer-classical-negative-clone-census/README.md)

- [含入秩Z的F解析ETV积分式](20270102-integrated-etv-incoming-F-pure-cap-slack/proof.md)

- [四阶双源型两个符号任意下闭体补偿](20270102-plane-four-double-source-downset-compensation/proof.md)

- [四阶返源型两个符号任意下闭体补偿](20270102-plane-four-return-source-downset-compensation/proof.md)

- [真实双侧三元方向障碍及细簇精确卷积](20270102-twin-line-bilateral-physical-thin-cluster/README.md)

## 2027-01-02 — further independently reviewed packets

- [2027-01-02-central-h3-deficit5-m2-complete](./2027-01-02-central-h3-deficit5-m2-complete/)
- [20270102-common112-A3-exact13-complete-rup](./20270102-common112-A3-exact13-complete-rup/)
- [20270102-fixed-coordinate-realization-complexes](./20270102-fixed-coordinate-realization-complexes/)
- [20270102-fixed-coordinate-unbounded-obstruction-arity](./20270102-fixed-coordinate-unbounded-obstruction-arity/)
- [20270102-fixed-coordinate-weighted-path-capacity](./20270102-fixed-coordinate-weighted-path-capacity/)
- [20270102-general-d1-right-bank-etv-reduction](./20270102-general-d1-right-bank-etv-reduction/)
- [20270102-general-plane-positive-boundary-flux](./20270102-general-plane-positive-boundary-flux/)
- [20270102-no4cap-fee1-saturation-runs](./20270102-no4cap-fee1-saturation-runs/)
- [20270102-no4cap-single-fee1-defect](./20270102-no4cap-single-fee1-defect/)
- [20270102-plane-all-four-macro-downset-closure](./20270102-plane-all-four-macro-downset-closure/)
- [20270102-plane-arbitrary-cyclic-three-block-flux](./20270102-plane-arbitrary-cyclic-three-block-flux/)
- [20270102-plane-four-straddled-modules-compensation](./20270102-plane-four-straddled-modules-compensation/)
- [20270102-plane-positive-motif-arbitrary-one-block](./20270102-plane-positive-motif-arbitrary-one-block/)
- [20270102-sector-general-d-graded-bank-exact-etv-law](./20270102-sector-general-d-graded-bank-exact-etv-law/)
- [20270102-sector-general-graded-bank-linear-slack-etv](./20270102-sector-general-graded-bank-linear-slack-etv/)

## 2027-01-02 — canonical transport and finite sector proofs

- [2027-01-02-central-h3-deficit4-m3-complete](./2027-01-02-central-h3-deficit4-m3-complete/)
- [20270102-fixed-coordinate-realization-count-limits](./20270102-fixed-coordinate-realization-count-limits/)
- [20270102-plane-all-loop-critical-active-transport](./20270102-plane-all-loop-critical-active-transport/)
- [20270102-plane-critical-arc-rainbow-formula](./20270102-plane-critical-arc-rainbow-formula/)
- [20270102-plane-discrete-canonical-flux-pivots](./20270102-plane-discrete-canonical-flux-pivots/)

## 2027-01-02 — continued exact geometric and transport research

- [2027-01-02-central-h3-deficit4-m4-complete](./2027-01-02-central-h3-deficit4-m4-complete/)
- [20270102-elementary-two-direction-cup3-sharp](./20270102-elementary-two-direction-cup3-sharp/)
- [20270102-extreme-old-anchor-compression-pair-topology](./20270102-extreme-old-anchor-compression-pair-topology/)
- [20270102-fixed-label-complex-block-sign-count](./20270102-fixed-label-complex-block-sign-count/)
- [20270102-no4cap-double-record-kraft](./20270102-no4cap-double-record-kraft/)
- [20270102-no4cap-full-run-half-debt](./20270102-no4cap-full-run-half-debt/)
- [20270102-no4cap-two-defects-one-tail](./20270102-no4cap-two-defects-one-tail/)
- [20270102-ordinary-etv-comparable-path-census-obstruction](./20270102-ordinary-etv-comparable-path-census-obstruction/)
- [20270102-plane-critical-endpoint-rank-single-nonloop](./20270102-plane-critical-endpoint-rank-single-nonloop/)
- [20270102-plane-single-nonloop-ladder-uncross-ledger](./20270102-plane-single-nonloop-ladder-uncross-ledger/)
- [20270102-prime32-fixed28-all25-second-deletions](./20270102-prime32-fixed28-all25-second-deletions/)
- [20270102-relative-realization-exponential-components](./20270102-relative-realization-exponential-components/)
- [20270102-sector-arbitrary-b-common-small-core-sharp](./20270102-sector-arbitrary-b-common-small-core-sharp/)
- [20270102-sector-arbitrary-b-nonwide-lowest-y-sharp](./20270102-sector-arbitrary-b-nonwide-lowest-y-sharp/)
- [20270102-sector-full-positive-chain-insertion-rigidity](./20270102-sector-full-positive-chain-insertion-rigidity/)

## 2027-01-02 — further structural results, exact refutations, and correction

- [20270102-common111-moving-longest-H-omission-full-row-failure](./20270102-common111-moving-longest-H-omission-full-row-failure/)
- [20270102-common11d-max-convex-H-prefix-rank-layer-reduction](./20270102-common11d-max-convex-H-prefix-rank-layer-reduction/)
- [20270102-common11d-unrestricted-period-counterexamples](./20270102-common11d-unrestricted-period-counterexamples/)
- [20270102-no4cap-type-definition-correction-audit](./20270102-no4cap-type-definition-correction-audit/)
- [20270102-pair-projection-three-linear-pieces](./20270102-pair-projection-three-linear-pieces/)
- [20270102-plane-nonloop-endpoint-proxy-transport](./20270102-plane-nonloop-endpoint-proxy-transport/)
- [20270102-relative-realization-link-universality-three-shared-labels](./20270102-relative-realization-link-universality-three-shared-labels/)
- [20270102-relative-three-labels-unbounded-components](./20270102-relative-three-labels-unbounded-components/)
- [20270102-sector-bank-transport-and-layer-conjectures](./20270102-sector-bank-transport-and-layer-conjectures/)
- [20270102-sector-complete-boundary-census-all-slack](./20270102-sector-complete-boundary-census-all-slack/)
- [20270102-sector-full-Pascal-chain-all-slack-sharp](./20270102-sector-full-Pascal-chain-all-slack-sharp/)
- [20270102-sector-inversion-matching-virtual-sweep-obstruction](./20270102-sector-inversion-matching-virtual-sweep-obstruction/)
- [20270102-sector-terminal-negative-pair-arbitrary-recoloring-obstruction](./20270102-sector-terminal-negative-pair-arbitrary-recoloring-obstruction/)
- [20270102-six-orientation-endpoint-choice-refuted](./20270102-six-orientation-endpoint-choice-refuted/)

## 2027-01-02 — equivalences, corrected full finite-fee class, and further exact structural work

- [20270102-common11d-global-H-words-critical-diagonal-cut](./20270102-common11d-global-H-words-critical-diagonal-cut/)
- [20270102-no4cap-complete-corrected-two-vacancy-theorem](./20270102-no4cap-complete-corrected-two-vacancy-theorem/)
- [20270102-ordinary-etv-arbitrary-rank-partition-refuted](./20270102-ordinary-etv-arbitrary-rank-partition-refuted/)
- [20270102-ordinary-etv-rank-grade-split-obstructions](./20270102-ordinary-etv-rank-grade-split-obstructions/)
- [20270102-ordinary-etv-rank-word-deletion-decomposable-theorem](./20270102-ordinary-etv-rank-word-deletion-decomposable-theorem/)
- [20270102-ordinary-etv-rank-word-deletion-hall-conjecture](./20270102-ordinary-etv-rank-word-deletion-hall-conjecture/)
- [20270102-plane-single-deletion-volume-rigidity-counterexample](./20270102-plane-single-deletion-volume-rigidity-counterexample/)
- [20270102-plane-unit-replacement-Hall-equivalence](./20270102-plane-unit-replacement-Hall-equivalence/)
- [20270102-plane-unit-weighted-equivalence-safe-clone-contraction](./20270102-plane-unit-weighted-equivalence-safe-clone-contraction/)
- [20270102-plane-weight-chamber-extremal-lattice-obstruction](./20270102-plane-weight-chamber-extremal-lattice-obstruction/)
- [20270102-relative-realization-link-universality-two-shared-labels](./20270102-relative-realization-link-universality-two-shared-labels/)
- [20270102-sector-arbitrary-b-single-wide-min-sharp](./20270102-sector-arbitrary-b-single-wide-min-sharp/)
- [20270102-sector-initial-bank-full-first-column-sharp](./20270102-sector-initial-bank-full-first-column-sharp/)

## 2027-01-02 — finite reductions, exact decoders, and sharp saturated subclasses

- [20270102-actual-chain-max-ray-arithmetic-obstructions](./20270102-actual-chain-max-ray-arithmetic-obstructions/)
- [20270102-common112-finite-frame-general-side-debt-role-census](./20270102-common112-finite-frame-general-side-debt-role-census/)
- [20270102-common112-flexible-endpoint-side-debt](./20270102-common112-flexible-endpoint-side-debt/)
- [20270102-common112-weighted-H-frame-finite-large-b-reduction](./20270102-common112-weighted-H-frame-finite-large-b-reduction/)
- [20270102-ordinary-etv-split-box-deletion-decoder-downset-rigidity](./20270102-ordinary-etv-split-box-deletion-decoder-downset-rigidity/)
- [20270102-sector-arbitrary-b-sharp-cap-only-census](./20270102-sector-arbitrary-b-sharp-cap-only-census/)
- [20270102-two-carrier-antichain-tour-resource-upper](./20270102-two-carrier-antichain-tour-resource-upper/)
- [20270102-two-carrier-run-compressed-link-resource](./20270102-two-carrier-run-compressed-link-resource/)
- [20270102-two-direction-cup3-saturated-low-grid-sharp](./20270102-two-direction-cup3-saturated-low-grid-sharp/)

## 2027-01-02 — exact Hall staircase and endpoint reduction, internal vacancy compensation

- [20270102-common112-exceptional-order-phase-path-debt](./20270102-common112-exceptional-order-phase-path-debt/)
- [20270102-copoint-endpoint-restricted-Hall-equivalence](./20270102-copoint-endpoint-restricted-Hall-equivalence/)
- [20270102-no4cap-weak-gap-saturation-reset](./20270102-no4cap-weak-gap-saturation-reset/)
- [20270102-one-carrier-two-face-cover-link](./20270102-one-carrier-two-face-cover-link/)
- [20270102-ordinary-etv-downward-canonical-deck-combination-refutation](./20270102-ordinary-etv-downward-canonical-deck-combination-refutation/)
- [20270102-plane-replacement-Hall-staircase-separation](./20270102-plane-replacement-Hall-staircase-separation/)
- [20270102-two-direction-cup3-internal-low-hole-bound](./20270102-two-direction-cup3-internal-low-hole-bound/)

## 2027-01-02 — shared deficiency budget and exact refined frame

- [20270102-common112-exact-witness-refined-frame-bounded-integer-cone](./20270102-common112-exact-witness-refined-frame-bounded-integer-cone/)
- [20270102-copoint-fractional-joint-singleton-coupling-obstruction](./20270102-copoint-fractional-joint-singleton-coupling-obstruction/)
- [20270102-no4cap-separated-mixed-defects](./20270102-no4cap-separated-mixed-defects/)
- [20270102-two-direction-cup3-deficient-low-transport](./20270102-two-direction-cup3-deficient-low-transport/)
- [20270102-two-direction-cup3-joint-low-deficiency-transport](./20270102-two-direction-cup3-joint-low-deficiency-transport/)

## 2027-01-02 — actual spine exchange, loop-frontier bounds, terminal three-vacancy and prefix potential

- [20270102-no4cap-three-terminal-weak-missing-p](./20270102-no4cap-three-terminal-weak-missing-p/)
- [20270102-no4cap-weak-prefix-retiming-potential](./20270102-no4cap-weak-prefix-retiming-potential/)
- [20270102-ordinary-etv-geometric-boundary-spine-exchange](./20270102-ordinary-etv-geometric-boundary-spine-exchange/)
- [20270102-plane-unit-loop-frontier-pairbox-bound](./20270102-plane-unit-loop-frontier-pairbox-bound/)

## 2027-01-02 — 06:41 UTC six-lane checkpoint

- [Frontier summary: established subfamilies, exact controls, unresolved global steps](./20270102-0641-frontier-checkpoint.md)
- [20270102-two-direction-cup3-one-low-Pb-hole-anchor-bound](./20270102-two-direction-cup3-one-low-Pb-hole-anchor-bound/)

## 2027-01-02 — necessary structures of smallest plane-count counterexamples

- [20270102-copoint-minimal-counterexample-alternative-graphs](./20270102-copoint-minimal-counterexample-alternative-graphs/)

## 2027-01-02 — canonical two-bit blocker reduction and complete one-column deficiency cases

- [20270102-no4cap-canonical-two-bit-blockers](./20270102-no4cap-canonical-two-bit-blockers/)
- [20270102-two-direction-cup3-any-single-low-column-hole](./20270102-two-direction-cup3-any-single-low-column-hole/)
- [20270102-two-direction-cup3-paired-complete-column-conflict](./20270102-two-direction-cup3-paired-complete-column-conflict/)

## 2027-01-02 — complete one-hole class, exact H-window automata, and single-junction plane count

- [20270102-common112-arbitrary-full-row-orders-at-equality](./20270102-common112-arbitrary-full-row-orders-at-equality/)
- [20270102-common112-bounded-slack-H-spine-automaton](./20270102-common112-bounded-slack-H-spine-automaton/)
- [20270102-common112-full-row-interval-transfer](./20270102-common112-full-row-interval-transfer/)
- [20270102-common112-hinge-zero-interior-debt](./20270102-common112-hinge-zero-interior-debt/)
- [20270102-copoint-endpoint-cover-trees-reciprocal-triangular-graph](./20270102-copoint-endpoint-cover-trees-reciprocal-triangular-graph/)
- [20270102-copoint-minimal-unit-strict-boxes-stage-gap-transversals](./20270102-copoint-minimal-unit-strict-boxes-stage-gap-transversals/)
- [20270102-no4cap-cup-only-backward-formula](./20270102-no4cap-cup-only-backward-formula/)
- [20270102-plane-single-junction-branch-pair-coloring](./20270102-plane-single-junction-branch-pair-coloring/)
- [20270102-two-direction-cup3-punctured-low-grid-P0-prefix](./20270102-two-direction-cup3-punctured-low-grid-P0-prefix/)
- [20270102-two-direction-cup3-single-fullheight-source-hole](./20270102-two-direction-cup3-single-fullheight-source-hole/)
- [20270102-two-direction-cup3-zero-one-low-deficiency-complete](./20270102-two-direction-cup3-zero-one-low-deficiency-complete/)

## 2027-01-02 — geometric rank transport and tropical threshold topology

- [20270102-copoint-tropical-degree-threshold-topology](./20270102-copoint-tropical-degree-threshold-topology/)
- [20270102-ordinary-etv-rank-window-transport-geometric-substitution](./20270102-ordinary-etv-rank-window-transport-geometric-substitution/)
