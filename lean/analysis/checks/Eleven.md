# 第 7 章十一点定理的内核证明

[正文第 7 章](../../../paper/geometric-transversals/chapters/07-eleven.tex) · [最终声明](../EpsNetsAnalysis/Transversals/Remaining/ElevenTheorem.lean) · [总稿核验清单](Transversals.lean)

## 结论与量词

在命名空间 `EpsNets3D.Transversals.Eleven` 中，`convex_obstruction` 对任意十一点的四维实向量族只要求 `ConvexIndependent ℝ v`。它给出一个四元集，其中的任何三元组都不能被仿射函数从整个点集严格切出。`convex_multiplicity` 给出一般凸位置下自由四元集总数的下界。两条结论均允许非一般位置。

`lifted_obstruction` 把结论用于三维点集的抛物面提升。`all_samples` 从任意 N ≥ 11 个不同实点中选出 N−4 个，命中所有含至少三个样本点的实开球。`exact_values` 同时给出 11 ≤ N ≤ 15 的下界见证，上下界相合。`H_upper` 与 `H_exact` 直接使用全书的极值函数 H 和非严格门槛。`multiplicity` 在提升后给出同一个数量下界，即总数乘以 330 至少为 C(N,4)。这几个终点均不再要求调用者给出 `ElevenObstruction` 或求解器正确性。

## 复现

从总仓的 `lean/analysis` 目录执行。使用 `lean-toolchain` 指定的 Lean 4.36.0、仓库锁定的 Mathlib、Python 3.11 或更新版以及 Lean 二进制目录中的 CaDiCaL。Python 只需标准库。保留总仓的相对路径以便读取[公式生成程序](../../../experiments/three_point_balls/direct_sat.py)。

```powershell
$env:LEAN_NUM_THREADS = '2'
lake build EpsNetsAnalysis.Transversals.Remaining.ElevenTheorem
lake build EpsNetsAnalysis.Transversals.All
lake env lean checks/Transversals.lean
```

第一条构建含全部七个分支。若只需核查一个分支，可先执行 `lake build EpsNetsAnalysis.Transversals.Resolution.Case3.Conclusion`。后两条用于核对全书增量声明的类型与公理依赖。类 Unix 系统先执行 `export LEAN_NUM_THREADS=2`。并发度可按内存调整。首次构建会生成约 336 MB 的提示文件，另需为证明项、Mathlib 和编译中间文件预留磁盘空间。本次七支验证模块的 .olean 系列文件合计约 9.1 GB，实际占用取决于工具链和文件系统。构建如被中断，可用同一命令继续。全量公理检查会读取大型证明文件，请依次运行各项核验。同一工作区执行总库脚本时无需再并发执行增量检查。

[Maker](../EpsNetsAnalysis/Transversals/Resolution/Maker.lean) 在各分支缺少 `.lake/eleven/<m>/parts` 时自动调用 [prepare_eleven.py](prepare_eleven.py)。要单独复核某一分支的提示和摘要，可运行下列命令，输出目录与构建缓存分离。

```powershell
lake env python -B -X utf8 checks/prepare_eleven.py 6 --cache .lake/eleven-review
```

省去数字可复算七支。指定 `--lrat 文件` 时须给出分支号和该直接公式的二进制 LRAT 提示。缓存文件不受 Lake 的源码依赖追踪。若要以另一组提示重新核验全部证明，请使用干净的构建目录。只有 Lean 构建成功并核对最终声明后，才能将其计作证明。

## 从坐标到矛盾

1. [凸位置与限制](../EpsNetsAnalysis/Transversals/Remaining/ElevenConvex.lean)用有限凸包的严格分离得到每个顶点的暴露函数。[一般位置微扰](../EpsNetsAnalysis/Transversals/Remaining/ElevenLift.lean)同时保留严格切割和单点暴露。因而足以排除每个四元集都含一个可切三元组的一般位置反例。
2. [棱的链接](../EpsNetsAnalysis/Transversals/Remaining/ElevenWheel.lean)给出最大链接大小 3 ≤ m ≤ 9 及循环次序。[跨面换点](../EpsNetsAnalysis/Transversals/Remaining/ElevenReach.lean)证明总能给下一个点编号。[规范编号](../EpsNetsAnalysis/Transversals/Remaining/ElevenBoard.lean)覆盖旋转、反向、交换棱端点及剩余顶点的贪心命名。证明只要求每个反例有一种允许的编号。
3. [几何赋值](../EpsNetsAnalysis/Transversals/Remaining/ElevenMeaning.lean)解释行列式符号、面、切割和辅助变量。[输入证明](../EpsNetsAnalysis/Transversals/Resolution/Derive.lean)逐条推导反驳实际使用的初始子句。例如 `Resolution.m6_realized` 从 m = 6 的几何条件构造满足赋值。这里 `Resolution` 是 `EpsNets3D.Transversals` 的子命名空间。
4. [归结规则](../EpsNetsAnalysis/Transversals/Resolution/Core.lean)证明两个前提在同一赋值下成立时归结结果也成立。[分块回放](../EpsNetsAnalysis/Transversals/Resolution/Worker.lean)以此前的块为前提生成证明项，按顺序消去这些前提，得到 `Resolution.m6_unsat` 等七个矛盾。求解器、Python 和 Lean 元程序只负责找证明或生成项。每个定理声明都通过 Lean 内核的类型检查。
5. [七支合流](../EpsNetsAnalysis/Transversals/Remaining/ElevenValence.lean)排除所有反例。[任意样本](../EpsNetsAnalysis/Transversals/Progress/Seven.lean)处理并列和四点全被命中的情形，最后应用已有的整数见证。

这里核验的是正文的直接布尔证明。独立的边界枚举、候选数和历史 DRAT 检查是另一条复算记录。直接证明不使用那张计数表，也无需假定每一个抽象可满足赋值都能由点集实现。

## 本次回放的规模

采用工具链内的 CaDiCaL 2.1.2 和启用对称性约束的公式。对二进制 LRAT 中的单位传播提示逆向取依赖，再按实际需要的文字收缩。初始子句只计最终推导使用的部分。推导行可包含多步二元归结，末行为空子句。

| 最大链接大小 m | 初始子句 | 推导行 | 二元归结步 | 推导批次 |
|---:|---:|---:|---:|---:|
| 3 | 55 | 52 | 116 | 1 |
| 4 | 805 | 213 | 1,749 | 1 |
| 5 | 43,864 | 31,516 | 892,557 | 6 |
| 6 | 205,770 | 714,436 | 45,269,121 | 302 |
| 7 | 164,595 | 401,902 | 18,031,913 | 121 |
| 8 | 75,466 | 68,948 | 1,858,137 | 13 |
| 9 | 26,031 | 26,370 | 380,666 | 3 |
| **合计** | **516,586** | **1,243,437** | **66,434,259** | **447** |

以下为 `prepare_eleven.py` 输出的分支号及 SHA-256。摘要按文件名排序，依次散列文件名、一个零字节和文件内容，覆盖 `terms`、`inputs`、`parts` 与各个 `.trace`。它们用于比对复算数据，定理不以任何摘要等式为前提。

```text
3  b8039dc2b2ffb14a9484fdd7749332767a1dced9877b2c025f1648e80f269726
4  4ae1043c89a41c982dc80dab49e48da76f2a6550d4741e5f1a29443b601f8226
5  bb787409c02fa55a73b763015dd437515b89495f18a4c4fd00bfcfcad1a70f96
6  f77b909193c44c037da4a25a0ec41943ed1bc71ce65f06bf9fb11738cf822cc8
7  28d39eeebcfc1dd49148a78c7f268ae220fb7c0c6c885584215594fd473a3949
8  6c8c247d5a1def1e803f7ac40786e6e4dcdff26d7f51feb0b47e250590a12d3b
9  edfc4d9bc5f346f9cc273e196cfbc72c62c1a8b7e6df9e57a9523f6ce8d87792
```
