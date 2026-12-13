# 十五点与一百一十五点下界的 Lean 4 证书

研究笔记 52，2026-12-12。这里核验[笔记 39](39_three_point_ball_extremals.md)的整个十五点下界与[笔记 43](43_finite_ball_scale_above_five_halves.md)中超过 $5/2$ 的有限实例。两项都用原始三维实数开球定义。计算部分由 Lean 内核直接规约，整数运算采用任意精度。

## 1. 十五点证书

[ThreePointWitness.lean](../lean/analysis/EpsNetsAnalysis/ThreePointWitness.lean) 的两个定理分别是

* `fifteen_site_obstruction` 给出一个大小为 15 的实点集 $P$，对每个 $A\subseteq P$、$|A|\ge5$，存在一个实数开球满足 $|B\cap P|=3$ 且 $B\cap P\subseteq A$。
* `three_point_lower_bound` 对所有 $5\le n\le15$，给出一个大小为 $n$ 的点集，其中任取少于 $n-4$ 个点，都会漏掉某个恰有三个样本点的开球。对 $11\le n\le15$，这就是精确值所需的下界。

Lean 数据采用同一个十五点列表。从 Python 找到的 178 个三点迹中抽出 122 个，并为这些迹另求较小的有理球心和平方半径。每个球只用五个整数表示。每条迹的全部成员由距离直接算出。最优化程序如何找到这些参数不影响证明。

精确值的另一方向 $H_n\le n-4$ 依赖笔记 39 的凸包和符号枚举。Lean 在这里检查的是下界。

## 2. 115 点证书

[BridgeWitness.lean](../lean/analysis/EpsNetsAnalysis/BridgeWitness.lean) 的 `threshold_eight` 给出一个 115 点实样本，使任意少于 36 个点的选择漏掉一个含恰好八点的开球。`above_five_halves` 直接使用仓库里的通常强网定义和实数门槛 $8/115$，推出每个强网 $S$ 满足
$$
                       (8/115)|S|>5/2 .
$$

* 在原来 645 条局部迹中取 172 条。一组 19 点中如果省下至少 14 点，又没有省下任何完整八点迹，那么省下的集合只能是那组指定的 14 点。它包含第一坐标大于 44553 的所有点。
* 六个平移副本的局部球只命中各自的块。证明通过第二坐标的距离界排除跨组接触，再用平移前后的距离恒等式转移局部迹。
* 内核计算全部 15 个组间球及 6 个通往公共点的球在全样本上的迹。每个球都含八个点，且其迹只用相应组的指定端部或公共点。
* 将末尾单点也当一组。六个大组各可省下至多 14 点，省下 14 点就漏掉整个指定端部。任意两组都不能同时省下各自的整个端部。故总共至多可省 $6\cdot13+1=79$ 点。

这样完整的下界验证只用了 $6\cdot172+21=1053$ 个球。笔记 43 的连续上界和分数最优值另有几何证明和整数脚本。

## 3. 计算如何连接到数学结论

[FiniteBallTables.lean](../lean/analysis/EpsNetsAnalysis/FiniteBallTables.lean) 把 $n$ 个点的全部子集视为 $2^n$ 个位置，一个自然数的每一位记录相应子集是否满足某个条件。递归拆分时，低半部对应当前点未被省下，高半部对应当前点被省下。

一个球的表标出完全含有其迹的省点集。所有球的表逐位取或，再与“至少省下 $k$ 点”的表比较。`trace_or_exception` 证明通过比较的实例中，任意足够大的省点集都包含某个球迹，或者属于显式例外表。`index_eq` 证明编号相同意味着过滤出的列表相同。最后用仓库原有的 `scaledToContinuousBall_iff` 把整数判定提升为实际开球，再核验迹的基数和包含关系。

## 4. 复核

在 `lean/analysis` 中以仓库固定的 Lean 4.36.0 运行

~~~sh
lake exe cache get
lake build EpsNetsAnalysis.ThreePointWitness EpsNetsAnalysis.BridgeWitness
lake env lean checks/FiniteBalls.lean
~~~

[审计入口](../lean/analysis/checks/FiniteBalls.lean)输出四个定理的完整类型及公理依赖。四项均只有 `propext`、`Classical.choice`、`Quot.sound`。新增的三个证明模块和审计入口均与实际编译检查的文件逐字节相同。
