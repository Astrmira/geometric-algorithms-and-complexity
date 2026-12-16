# 256　原边上的连续选择和一个多项式可算的切割判据

2026-12-16 · [完整截段](188_unbroken_traces_across_convex_cells.md) · [线性规划](189_prices_for_intercepting_traces.md) · [抽取父格](253_cheap_sampled_parents_for_a_second_cutting.md) · [随机通道](255_exact_weights_for_continuous_gaps_between_sampled_segments.md)

<a id="interval"></a>

## 1　消去沿原边移动的点

沿用 255 的平面模型，固定一条不竖直的参考段 $e$，不把 $e$ 作为障碍。取 $Q$ 为其他一条截段、两条相交截段的凸包，或任意预定的紧凸多边形。定义
$$
 P_e(Q)=\Pr\{Q\subset C,\ C\cap e\ne\varnothing
                  \text{ 对某个开通道 }C\}.
$$
用全部可能的真段与 $e$ 的相交点、全部可能的端点竖线与 $e$ 的相交点，把 $e$ 切成至多 $3N+1$ 个开区间。每个区间取一个内部代表点 $x_1,\ldots,x_h$，沿 $e$ 排序，避开任何真交点横坐标。仍先假定一般位置。给 $X\subseteq e$ 记 $Q_X=\operatorname{conv}(Q\cup X)$。

**定理 1。** 有精确等式
$$
 \boxed{P_e(Q)=\sum_{j=1}^h F(Q_{\{x_j\}})
                     -\sum_{j=1}^{h-1}F(Q_{\{x_j,x_{j+1}\}}).}      \tag{1}
$$
每项 $F$ 都按 [255 定理 1](255_exact_weights_for_continuous_gaps_between_sampled_segments.md) 用同一份原始段表计算。各算一次即得 $O(1+N^3\log(2+N))$ 次有理运算的直接算法，允许 $Q$ 的边数为常数。此式也精确计算每种样本大小的计数。

**证明。** 在任一具体样本中，$Q$ 或者进不了任何开通道，或者只在一个开通道 $C$ 内。后一情形中 $C\cap e$ 沿 $e$ 是相对开区间，非空就包含一个代表点。原因是它的端点只能属于所列截点或 $e$ 的原端点。该区间所含代表点连续。$Q$ 与一组代表点共同落在某个开通道中，当且仅当其凸包落在其中。故样本对右端的贡献是一个连续段的点数减相邻对数，恰等于左端指标。逐样本取期望即可。不要求这些事件相互独立，也不支付沿原边的候选位置个数。

对真正的参考切片 $P_e^v$，一条真截段在 $e$ 处开缝后可用含临界端点的闭段作 $Q$。作障碍时仍取**未开缝的每标签一段**。与 $Q$ 相交的标签全部强制缺席，包含给出 $Q$ 的标签。其余标签避开 $Q$ 的端点横坐标等偶然巧合是有限个一般位置要求。若 $Q$ 本身已碰到 $e$，也可直接计算 $F(Q)$。

<a id="scale"></a>

## 2　不用先算相邻面的期望就能选尺度

现在同一方向 $v$ 作两次切割。采用 [253](253_cheap_sampled_parents_for_a_second_cutting.md) 的 $B,q=r/B$ 和 $B$ 个候选尺度，$t=s/n$。对每条原边 $e$ 的开缝段 $z$，记 $d_z$ 为原切片中与它相交的其他标签数。定义有理数
$$
 H_s=\frac1{n^2}\sum_e\sum_{z:\,d_z>0}
                 t d_z\left(1-\frac{t}{2B}\right)^{d_z-1}.
$$
选择 $H_s$ 最小的一层。则 [253 式 (1)、(2)](253_cheap_sampled_parents_for_a_second_cutting.md) 对这层成立。

**证明。** 在 [184 §1](184_harmonic_single_faces_and_all_visible_edges.md) 对 $t/2$ 的标记概率估计中保留二项幂，接上 [162 §2](162_sampled_slice_zones_and_false_supports.md) 的删样得 $D_s/(ns)\le C_i(1+H_s)$，其中 $D_s$ 是 253 §2 的量。对 $d\ge2$，求和项至多 $td\exp(-td/(4B))$，全部候选尺度的和为 $O(B)$，见 184 式 (3)。$d=1$ 时几何求和至多二。总段数至多 $6n^2$，故最小的 $H_s=O(1)$，足以使用 253 余下的证明。小 $r$ 可如该文直接处理。

<a id="test"></a>

## 3　把随机父格换成原段表上的数

取一般位置的三维输入。固定 $v$，用上节的 $t$。对每个 $e$，把其自身标签预定缺席，并给所有其他标签各自独立的概率 $t$。在 $P_e^v$ 中对每条候选开缝段 $z$ 和每对相交段 $a=\{z,u\}$ 定义
$$
       b_z=(1-t)P_e(z),\qquad
       b_a=(1-t)P_e(\operatorname{conv}(z\cup u)).
$$
最初的截段图可用 [185 §3](185_sharp_average_cuttings_and_intermediate_degrees.md) 的中等次数和低度剥离，也可用全部段。记 $\gamma=1+\alpha(\lceil r\rceil+2)$。每张图求下面线性规划，变量都非负。
$$
 \mathcal P_e=\max\left\{\sum_a y_a:
                 y_a\le p b_a,\quad
                 \sum_{a\ni z} y_a\le\gamma b_z\right\}.             \tag{2}
$$

**定理 2。** 三维实际单形切割的最小大小满足
$$
         \boxed{\tau\le O_i\left(r^2+mp^3+p^2\sum_e\mathcal P_e\right).}
                                                                    \tag{3}
$$
筛选时常数可再依赖所用的固定筛选参数。有理输入、一般有理方向和有理 $r$ 下，(2) 两类容量和最优值均可在多项式时间求出。该算法给出上界判据，不要求枚举随机三维父格，也不声称已从线性规划输出最小三维分割。

**证明。** 对每个开父格与 $P_e^v$ 的开截面，里面既没有抽中真段，也没有入样段端点发出的直接竖线。这是 [255 §5](255_exact_weights_for_continuous_gaps_between_sampled_segments.md) 的必要条件。故在 [253 式 (4)](253_cheap_sampled_parents_for_a_second_cutting.md) 中一条完整留存段的概率不超过 $b_z$。若一对相交段都留存，它们的开父格相同，凸性和到访条件把其概率控制在 $b_a$。这两个上界已经计入 $i(e)$ 没有入样的概率。

(2) 的对偶是用顶点和边覆盖每条边，顶点的价格为 $\gamma b_z$，边的价格为 $p b_a$。将每个不小于 $1/3$ 的变量取一，其他取零，得到至多三倍的整数解。在看样本前就指定哪些顶点单列、其余哪些边按交点计。实际留存后，单列指定顶点的期望价至多相应的顶点价格，余下交点的期望价至多相应的边价格。按 [189 式 (1)](189_prices_for_intercepting_traces.md) 的单面合并和 253 §5 的条件期望得到 (3)。

$N\le n$，每张切片只有二次多个候选对，切片至多 $3n$ 张。把 (1) 用到各项已经足够证明多项式界。求 $H_s$ 及求各容量时出现的二项幂次数都为 $O(n)$。采用整数阶梯形式的 $\alpha$ 时，只需比较截断到 $\lceil r\rceil+2$ 的整数表。线性规划的规模和输入位长也都是多项式量级。

## 4　可以接续的两种检验

- 在同一方向下，[254 的逐层删除](254_repeatedly_exposing_hidden_edge_walls.md)检测线段直接起的墙。这里还精确计入整个凸包到原边的连接。若改换第二方向，仍可对目标内任意固定的非竖直线段，另取它与第一方向张成的平面，用 255 计算这一段的 $F$ 作为上界。此时不能直接套用 (1)，因为原边未必在这个平面内。
- 若三维题面失败，则对 [237 的稀疏序列](237_sparse_log_budget_reduction_for_actual_cuttings.md) 及任意逐例选取的一般方向，(2) 的权重总和除以 $n^2$ 必趋于无穷。即使某些完整段留存概率很小，只要它们很多，也仍须按实际权重求和。反过来，(2) 大只说明这个上界不足，不能得到任意四面体分割的下界。

[实际枚举](../experiments/verify_continuous_channels.py)对 14,112 个样本的原边取代表点，逐个比较是否至少含一个代表点与式 (1) 的逐样本值，其中 547 个样本有符合要求的非空到访区间。
