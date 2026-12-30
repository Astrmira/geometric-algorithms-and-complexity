# 按研究问题查笔记

[查看当前问题、已知边界与下一步](132_research_frontiers.md) · [旧编号与当前去向](132_research_frontiers.md#crosswalk)

**2,418 篇编号笔记**按主要用途分成 10 份专题表，每篇在分表中只列一次。表中的实验、旧界和未完成的尝试按撰写时的状态记录。查当前结论请先读[逐项结果](../docs/results.md)。

| 专题 | 篇数 | 范围 |
| --- | --- | --- |
| [平面弱网与高维传递](index/weak-nets.md) | 696 | 第 2 问的构造、上界和临界点线表，含特殊输入和高维推论。 |
| [弱网的深度判据与改进界](index/depth.md) | 430 | 第 2 问近期的平面上下界、半平面深度、首次弯曲与形式级数。 |
| <a id="单形切割与真实相交"></a>[单形切割与真实相交](index/cuttings.md) | 257 | 第 7 问的一般证明、任意冲突门槛和逐维估计。 |
| [三维切割的墙、路径与接触](index/walls.md) | 557 | 第 7 问三维构造中的反例、补充条件与结构限制。 |
| <a id="检索几何与可导航图"></a><a id="从近似计数到距离排名与压缩"></a>[检索几何与可导航图](index/navigation.md) | 38 | 导航图的几何与复杂性、近似计数、排名和压缩。 |
| <a id="复杂性与证明系统"></a>[复杂性与证明系统](index/complexity.md) | 20 | 预算判定、层级松弛、受限归约和证明复杂性。 |
| <a id="共享样本位数与尺度"></a><a id="相对近似与逆定理"></a><a id="绝对近似与支撑几何"></a>[共享样本与近似计数](index/samples.md) | 61 | 位数、尺度、保矩、相对近似、绝对近似与支撑几何。 |
| <a id="三维球与椭圆强网"></a><a id="有限极值与多胞体"></a>[强网、有限极值与多胞体](index/strong-nets.md) | 71 | 三维球、椭圆强网、球迹与多胞体刻面的上下界。 |
| <a id="固定轴比研究的完整推导链"></a>[固定轴比的推导链](index/aspect.md) | 285 | 按 38 系列笔记追溯固定轴比问题的局部构造与证明。 |
| <a id="原问题与复核"></a>[原问题与复核](index/questions.md) | 3 | 早期问题、题号对照和专题复核。 |

也可[按编号读研究沿革](index/history.md)，或查阅[旧表的固定版本](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/1f1938df8759b1ba22194a8904923fd0293b3c0d68866d6639d71ac1b42533ae/notes/research_sources.md)。

- [A1](132_research_frontiers.md#a1) 的直接问题出自量化稳定性论文第 11 节，67、68 是可以尝试借用的几何结果。
- [B4](132_research_frontiers.md#b4) 将 B2 的最坏情形与 B3 的生成分布放在一起比较。尚未有保难度归约，关联材料分列在两组。
- 想先读固定轴比的最终证明，可直接看 [37 的阅读顺序](37_fat_ellipse_union_and_strong_nets.md)。38 系列按研究顺序另列，便于查找中途的技术问题。

## 编号之外的证据

| 方向 | 入口 | 阅读范围 |
|---|---|---|
| [手册近似问题](../docs/monograph-plan.md#handbook) | [相对近似](../experiments/verify_relative_approximations.py) · [球的绝对近似](../experiments/verify_ball_approximation.py) | 有限实例、积分恒等式和编码的算术复核 |
| [切割与比较](../docs/handbook/problem-7.md) | [局部切割](../experiments/verify_local_cuttings.py) · [进步比例](../experiments/verify_progress_frequencies.py) | 三维、四维的凸格和混合顶点，反演、源点复用、经验矩和整数格胞 |
| [部分切割](../docs/handbook/problem-7.md) | [整数核验](../experiments/verify_chamber_derivatives.py) | 子样本插入、维数递推、降秩交点和禁形枚举 |
| [嵌套截面](../docs/handbook/problem-7.md) | [伪弦核验](../experiments/verify_pseudochord_zones.py) · [端点核验](../experiments/verify_endpoint_lifetimes.py) | 圆盘配对、三角面翻转、删样可达性、条件概率和时间递推 |
| [A5](132_research_frontiers.md#a5) | [整数核验](../experiments/verify_dimension.py) | 具体多色图上的精确比较 |
| [B1](132_research_frontiers.md#b1) | [导航归约核验](../experiments/verify_navigation_transfer.py) · [分批选择核验](../experiments/verify_exact_batches.py) | 整数距离、有向与无向最优值、路径与环的奇偶公式、切分对照 |
| [B2](132_research_frontiers.md#b2) | [纠错与重量](../experiments/parity_weight/README.md) · [四状态](../experiments/parity_weight/four_state_reduction.md) | 另一路最坏情形构造及源式还原 |
| [B3](132_research_frontiers.md#b3) | [固定抽取次数](../experiments/noisy_detection_p052/README.md) · [独立边复核](../experiments/noisy_detection_p052/note17_independent_review.md) · [低次界](../experiments/parity_weight/linear_density.md) | 分开查信息论证书、实验与模型限制 |
| [B5](132_research_frontiers.md#b5) | [射影商提升](../experiments/parity_weight/pasch_lift/README.md) · [CG 轮数](../experiments/parity_weight/pasch_lift/cg_rounds.md) | 先看原模型，再看扩展模型。另见[分裂算术与十点证书](../experiments/verify_note23.py) |
| [C4](132_research_frontiers.md#c4) | [椭圆证据](../experiments/ellipse_evidence/README.md) · [2b 形式化](../lean/analysis/checks/TwoB.md) | 历史试验与最终强网定理 |
| [C5](132_research_frontiers.md#c5) | [三点球迹](../experiments/three_point_balls/) · [小规模证书](../lean/critical/README.md) | 下界见证与普遍上界分开核查 |
| [C6](132_research_frontiers.md#c6) | [有限支撑点集版](../lean/analysis/EpsNetsAnalysis/BranchInscribed.lean) | 与书面定量速度的范围有别 |
