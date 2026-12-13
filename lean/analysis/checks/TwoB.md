# 复核完整 2b 的 Lean 4 证明

## 先核对命题

[Question.lean](../EpsNetsAnalysis/TwoB/Question.lean) 给出两条可直接读的声明，命名空间是 `EpsNets3D.TwoB`。两条结论都只用标准实数、有限集、序与四则运算写成，未使用项目的网或椭圆定义来隐藏假设。

* `question` 对 \(0<l\le h<\infty\) 证明，存在仅依赖区间的线性强网上界，当且仅当 \(l=h\)。上界只需对所有充分小的正门槛成立。椭圆为开集，轴比允许取端点，至少含 \(\varepsilon|P|\) 个点就必须命中。
* `counterexample` 对每个 \(0<l<h<\infty\)、每个实常数 \(C\) 和每个 \(\varepsilon_0>0\)，给出 \(0<\varepsilon<\min(\varepsilon_0,1)\) 和非空有限 \(P\)。每个大小至多 \(C/\varepsilon\) 的 \(N\subseteq P\) 都漏掉一枚严格重、严格位于桶内、严格含原点且对 \(P\) 无触边的椭圆。

令 \(r=1/\varepsilon\)。[Maximum.lean](../EpsNetsAnalysis/TwoB/Maximum.lean) 的 `exact_order` 直接对最坏的最小原始网大小证明匹配界。固定正宽桶为 \(\Theta_{l,h}(r\alpha(r))\)，固定单一轴比为 \(\Theta(r)\)。[Growth.lean](../EpsNetsAnalysis/TwoB/Growth.lean) 的 `invAck` 取使 `ack k 3` 不小于自变量的最小自然数 \(k\)，再加一。`ack 0 j` 等于 \(2j\)，后续层迭代前一层。[Sharp.lean](../EpsNetsAnalysis/TwoB/Sharp.lean) 的 `sharp_bucket` 对正宽桶，允许上界同时处理开闭查询，还允许下界只选包含共同内点的查询。

[CircleLower.lean](../EpsNetsAnalysis/TwoB/CircleLower.lean) 的 `Patch.local_failure` 允许把所有查询参数限制在同一枚预定椭圆的任意小邻域，且每个数据点都是被正系数线性函数唯一暴露的凸包顶点。[SmoothArc.lean](../EpsNetsAnalysis/TwoB/SmoothArc.lean) 的 `Patch.arc_failure` 先固定光滑弧再指定门槛。改变参考半轴时对原弧作对角缩放。[CarrierSeparation.lean](../EpsNetsAnalysis/TwoB/CarrierSeparation.lean) 的 `Carrier.separation` 同时证明了起点处的非解析性。

## 构建与核验

在 `lean/analysis` 目录中执行。所附 `lean-toolchain` 和两份 Lake 清单固定 Lean 4.36.0 和依赖版本。需要 Python 3.10 或更高版本。新环境首次运行需要获取依赖。如已有匹配依赖可跳过首行。首行只请求直接导入的 Mathlib 模块及其传递依赖，等价于为 `lake exe cache get` 指定这些模块名。

```powershell
python -X utf8 checks/pack_two_b.py --cache
lake build EpsNetsAnalysis.TwoB.All
lake env lean checks/TwoB.lean
lake env python -X utf8 checks/replay_two_b.py
```

* 源码包只包括目标所需的本地模块，请指定上面的构建目标。包中没有预编译的 Lean 模块。
* [TwoB.lean](TwoB.lean) 打印关键定义、定理类型和传递公理。先核对 `question` 与 `counterexample` 两条展开陈述，再核对量词、原始点子集和严格性。允许的公理为 `propext`、`Classical.choice`、`Quot.sound`。
* [replay_two_b.py](replay_two_b.py) 先单独导出 `inverse_ackermann_lower` 与 `Patch.local_lower`，检查两者都用到 `hard_size`，且各自不调用另一条几何实现的主引理。再用当前工具链的 `leanexport` 导出 49 条指定结果及依赖，核查目标和公理集合，再运行 `leanchecker`、`leanchecker-paranoid`、`lean4lean`、`nanoda_bin`、`con-leche` 和 `con-ron`。需要本地工具链提供相应可执行文件。验证程序重放同一份证明项，不代表六份独立的数学证明。

## 证明结构

| 要核对的内容 | 入口 |
|---|---|
| 递归表、切分与全实轴三次式 | [Construction](../EpsNetsAnalysis/TwoB/Construction.lean)、[Freeze](../EpsNetsAnalysis/TwoB/Freeze.lean) |
| 二阶矩、半抽样与超线性障碍 | [Nonlinear](../EpsNetsAnalysis/TwoB/Nonlinear.lean) 及其导入 |
| 真实椭圆和互异数据点 | [Embedding](../EpsNetsAnalysis/TwoB/Embedding.lean)、[FatEllipsesUnconditional](../EpsNetsAnalysis/FatEllipsesUnconditional.lean) |
| 全部门槛、开闭下界与任意小正宽桶 | [Quantitative](../EpsNetsAnalysis/TwoB/Quantitative.lean)、[Goal](../EpsNetsAnalysis/TwoB/Goal.lean) |
| 上界的重加权、有序修补和组计数 | [GuardInduction](../EpsNetsAnalysis/TwoB/GuardInduction.lean)、[OrderRepair](../EpsNetsAnalysis/TwoB/OrderRepair.lean)、[LayerBound](../EpsNetsAnalysis/TwoB/LayerBound.lean) |
| 真实椭圆的弦交叉、扇区计费和交替禁形 | [ChordEllipse](../EpsNetsAnalysis/TwoB/ChordEllipse.lean)、[SweepFan](../EpsNetsAnalysis/TwoB/SweepFan.lean)、[ArcEllipse](../EpsNetsAnalysis/TwoB/ArcEllipse.lean) |
| 任意尺度、有限迹、原始点投回与单一轴比 | [ChartLayer](../EpsNetsAnalysis/TwoB/ChartLayer.lean)、[BucketNet](../EpsNetsAnalysis/TwoB/BucketNet.lean)、[ZeroWidth](../EpsNetsAnalysis/TwoB/ZeroWidth.lean) |
| 端点逐迹等价、原胖度谓词 | [RangeBoundary](../EpsNetsAnalysis/TwoB/RangeBoundary.lean) |
| 纯整数证书、精确最值与十五点示例 | [GridHard](../EpsNetsAnalysis/TwoB/GridHard.lean)、[GridExact](../EpsNetsAnalysis/TwoB/GridExact.lean)、[GridExample](../EpsNetsAnalysis/TwoB/GridExample.lean) |
| 圆上的代换、任意小参数邻域及支撑线 | [CircleBasis](../EpsNetsAnalysis/TwoB/CircleBasis.lean)、[CircleTable](../EpsNetsAnalysis/TwoB/CircleTable.lean)、[CircleLower](../EpsNetsAnalysis/TwoB/CircleLower.lean) |
| 同一条固定光滑弧的全门槛反例 | [SmoothGlue](../EpsNetsAnalysis/TwoB/SmoothGlue.lean)、[SmoothCarrier](../EpsNetsAnalysis/TwoB/SmoothCarrier.lean)、[SmoothArc](../EpsNetsAnalysis/TwoB/SmoothArc.lean) |
| 解析上界、无限阶接触和解析性分离 | [CarrierEllipse](../EpsNetsAnalysis/TwoB/CarrierEllipse.lean)、[CarrierContact](../EpsNetsAnalysis/TwoB/CarrierContact.lean)、[CarrierSeparation](../EpsNetsAnalysis/TwoB/CarrierSeparation.lean) |

## 附加的有限算例

在源码包根目录执行。下面三项独立于 Lean。不需要这些算例来证明一般定理。

```powershell
python -X utf8 experiments/ellipse_evidence/verify_integer_2b.py --L 1000000
python -X utf8 experiments/ellipse_evidence/verify_recursive_cubic_ellipses.py
python -X utf8 experiments/ellipse_evidence/verify_local_integer_tables.py --read experiments/ellipse_evidence/local_integer_d2_m2_w1_L1000000.json
```

第一项只用整数检查十五点例子和全部最小网。第二项用有理数检查递归表和全轴三次式嵌入椭圆的真假项，可选用 `gmpy2` 加速。第三项只读整数点与整数椭圆，独立核对 12 个点、8 个查询的全部真假项及局部限制。去掉 `--read` 及其参数可重新生成这张表，指定 `--save` 和一个新文件名可保存。

在 `lean/analysis` 内执行 `python -X utf8 checks/pack_two_b.py` 可重新生成 `.lake/TwoB-lean-sources.zip`。包内 `SHA256SUMS` 对应解包后的相对路径。仅在解包目录的 `lean/analysis` 中运行 `python -X utf8 checks/pack_two_b.py --verify` 可核对解包内容与清单的一致性。清单不提供来源认证。源码包只用于复核，不包含论文、Git 历史、第三方库或其他分篇的完整源码。
