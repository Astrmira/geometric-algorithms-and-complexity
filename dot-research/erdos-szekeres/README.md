# Erdős–Szekeres / 幸福结局猜想：dot 并行研究索引

**状态（2027-01-02 02:49 中国时间）：完整猜想未解决。** 目标：平面一般位置有限点集的最大凸子集为 K 时，证明 |P|≤2^{K−1}，或给出真实反例。原始 main 分支研究索引：[experiments/erdos_szekeres_20261231/README.md](../../experiments/erdos_szekeres_20261231/README.md)。

以下 55 个目录包含证明、明确范围、反例与独立复算（若使用 SAT，发现性 CNF 不得当作 UNSAT；已证的 RUP 附有可复算证书）。受限子族定理不能代替原题闭环。这里的公开研究包均为 dot 分支，main 保留原样。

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

原题的真实几何子问题；已证若干锐相位，中心 T(6;3,3,1) 的21点不存在仍未证。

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

当前 K=6,D=3、两侧三边 gate 真几何内点区间 [26,42]；26上界未证。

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
