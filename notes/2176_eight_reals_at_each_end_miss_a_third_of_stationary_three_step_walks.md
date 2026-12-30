# 2176　两端各存八个实数，平稳三步路的预测至少漏掉三分之一

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2135](2135_seven_private_entries_on_one_end_of_a_three_step_walk.md) · [2172](2172_unbounded_fixed_private_dimension_on_a_subgraph_of_full_exponent.md) · [2173](2173_normalizing_endpoint_data_for_many_simultaneous_predictions.md) · [2174](2174_directed_intersections_of_gradient_spaces_on_a_single_row.md) · [2175](2175_a_sharp_two_dimensional_bound_for_ordered_intersecting_spaces.md) · [有限核验](../experiments/handbook_20261223/ordered_gradient_spaces_and_stationary_walks.py)

<a id="main"></a>

<a id="s1"></a>

## 1　有方向的同时命中

假设平面一般凸集弱网的上极限主幂为 $3/2$。在 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) 的早图上考虑
$$
                             p,i,q,j .
$$
给起点 $P=(x_p,y_p)$ 及它另存的 $a$ 个任意实数，给末行 $J=(s_j,b_j)$ 及它另存的 $b$ 个任意实数。$a,b$ 任意固定。给 [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md#s1) 的短式预算及合格门槛，允许预给 $m^{o(1)}$ 组固定维公共实参数。称能逐路选公式和参数组预测 $s_i$ 至该误差的路为成功路。允许代参后非零的一元式检验归一化小值，也允许目标为 $x_q$，按 [2129](2129_three_private_entries_against_any_fixed_number_on_a_three_step_path.md#s1) 换成短读即可。

置
$$
            d=\mathcal D(\lfloor a/2\rfloor,\lfloor b/4\rfloor),
            \qquad t=d+1 ,
$$
其中 $\mathcal D$ 见 [2175](2175_a_sharp_two_dimensional_bound_for_ordered_intersecting_spaces.md#s1)。对一个中心行 $i$，取 $t$ 个有序角 $(i,p_h,j_h)$，要求
$$
                      p_h,i,p_k,j_k\quad (1\le h<k\le t)             \tag{1}
$$
全部成功。则满足条件的记录数至多
$$
                            m^{3+2t-\sigma},                        \tag{2}
$$
某个 $\sigma>0$ 固定。这里按全部中心行求和。若只要 (2)，甚至允许每个位置单独给两份存储，如 [2173](2173_normalizing_endpoint_data_for_many_simultaneous_predictions.md#s1) 所述。

**证明。** 反设满幂。去掉重复点及立即回退，固定有限多箭头各自的公共参数组，只损失次幂因子。用 [2173](2173_normalizing_endpoint_data_for_many_simultaneous_predictions.md) 和 [2174](2174_directed_intersections_of_gradient_spaces_on_a_single_row.md) 保留满幂记录。对每行把这些记录视为 $t$ 个角集合的乘积里的一个子集。可在每个位置各取三份，使任意每处取一份都给出留下的记录，且每个位置的任意两份都满足 [2174](2174_directed_intersections_of_gradient_spaces_on_a_single_row.md#s3) 的横截条件。

具体地，先留 $m^{3-o(1)}$ 条中心行，每行都有 $m^{2t-o(1)}$ 份记录。取其中一行，在各位置的角集合上独立均匀取样，记录概率为 $m^{-o(1)}$。把第一位置的变量复制成三份，要求每份成立，其余变量共用。对给定其余变量的成功概率取三次方再平均，至少为原概率的三次方。逐位置做完，所需概率至少为原概率的 $3^t$ 次方。各位置每对角不横截的概率有固定幂节省，故可以同时排除。于是同一位置取三份，位置间任意交叉取法都保留 (1)。

按 [2174](2174_directed_intersections_of_gradient_spaces_on_a_single_row.md#s4) 在这些有限份矩阵上去掉前两列。所得每份出发、到达空间维数分别至多 $\lfloor a/2\rfloor,\lfloor b/4\rfloor$。每处两份的和空间横截，较早位置任一出发空间与较晚位置任一到达空间有交。这违反 [2175](2175_a_sharp_two_dimensional_bound_for_ordered_intersecting_spaces.md) 的上界。$\square$

<a id="s2"></a>

## 2　从同时命中到单路概率

先按任一最大原子为 $m^{-3+o(1)}$ 的分布抽中心行 $i$。在给定 $i$ 后，两次独立按同一个分布抽角 $(i,p_1,j_1),(i,p_2,j_2)$，要求每种角的条件概率至多 $m^{-2+o(1)}$。只检验
$$
                            p_1,i,p_2,j_2 .
$$
有固定 $\eta>0$ 使
$$
                \Pr(\text{成功})\le 1-\frac1d+O(m^{-\eta}).         \tag{3}
$$
因为 (2) 给 $t$ 份角全部按顺序成功的概率一个固定幂节省。取 $K=\lceil m^\kappa\rceil$ 份条件独立的角，$\kappa>0$ 足够小，则以 $1-O(m^{-2\kappa})$ 的概率，所有递增 $t$ 元子序列都不能全部成功。在这 $K$ 个位置间连边，前者向后者成功就连一条无向边。若无 $t$ 团，则边数至多 $(1-1/d)K^2/2$。可把单位总权先均匀放在顶点上，反复把两个不相邻顶点的权重合并到邻居权和较大的一端，边上权积和不减。最后至多 $d$ 个顶点有权，由平方和下界即得。用期望边数等于 $\binom K2$ 乘单次成功率便证 (3)。这一步各位置使用同一预测规则，包括同一套逐标号存储。

<a id="s3"></a>

## 3　平稳抽样与等权计数

从均匀的一面旗 $p,i$ 出发，每一步等概率选一个邻居，就得到本图的平稳三步路，从点端起步。等价地按度数正比抽 $i$，每份角先均匀选 $p_h$，再在它的邻居中均匀选 $j_h$。图中各度数为 $m^{1+o(1)}$，故满足第 2 节假设。对偶倒序时抽样律不变，读数目标可换成 $x_q$。所以可取
$$
        d=\min\big\{\mathcal D(\lfloor a/2\rfloor,\lfloor b/4\rfloor),
                    \mathcal D(\lfloor b/2\rfloor,\lfloor a/4\rfloor)\big\}.
$$
特别地，

* 一端至多七项时 $d=1$，恢复 [2135](2135_seven_private_entries_on_one_end_of_a_three_step_walk.md) 的幂次节省。
* $8\le a,b\le11$ 时 $d=3$，成功率至多 $2/3+O(m^{-\eta})$。
* 任意固定 $a,b$ 都给出与 $m$ 无关的失败比例下界，允许固定幂衰减的误差。

平稳路的每条具体路径权重为 $1/(|E|\deg i\deg q)$。若不要求图正则，全体路径逐条等权时未必是这种分布。由两种概率的比值为 $m^{o(1)}$，至少仍有 $m^{6-o(1)}$ 条失败路。此结论可以直接用原早图。[2172](2172_unbounded_fixed_private_dimension_on_a_subgraph_of_full_exponent.md) 则可在一张满幂子图上使成功数本身有固定幂节省。两端给定的是全部存储的维数。若每条路可另从长表中查几项，不能直接在 (3) 中把总维数换成查询次数。
