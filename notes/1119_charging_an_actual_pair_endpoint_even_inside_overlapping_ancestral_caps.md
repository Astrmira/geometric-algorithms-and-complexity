# 1119　实际交段走到原端，即使还在旧上层里也只收一次量级

2026-12-23 UTC · [真空隙](1071_one_interior_crease_tests_both_unknown_blue_ends.md#main) · [开父体上的间隔](1107_all_actual_face_crossings_on_a_rim_gap_survive_adaptive_restriction.md#main) · [次序](1113_width_discount_for_a_fixed_roof_position_and_for_a_fixed_exterior_carrier.md#orders) · [原边](1114_a_summable_rim_moment_over_every_width_of_the_entire_insertion_sweep.md#first) · [English proof](#english)

<a id="main"></a>

## 1　允许在真正扫到它以前就使用这个端点

沿用 1114 的整轮操作。蓝并用根 $B=K$，红拆用两只孩子 $B=K_1,K_2$，宽度都记母操作的 $w=w_K$。定义
$$
       E_B=\sum_{\{i,j\}\subseteq[n]\setminus R}
            \mu_i\mu_j\,\#\{\text{实际交段 }T_i\cap T_j
                                            \text{ 在 }Y_B\text{ 中的原端}\}.
$$
原端指实际有限交段本身的端点，不包括与真面、四角图或墙相遇而新产生的端点。$\mu_i=p+{\bf1}_{i\in L}$。一般位置下一个原端来自一条原边与另一实际片的横交。

**定理 1。** 对任意固定 $\delta<1$，
$$
                   \boxed{\displaystyle
            \mathbb E\sum_B w^\delta E_B=O_\delta(N).}          \tag{1}
$$
$Y_B$ 可以是祖先、后代在内的整批闭层，未要求这些体积不重叠。特别不需要在每个实际交段原端控制插入时刻以前已有几道分隔。

<a id="gap"></a>

## 2　出口及其所在真间隔

仍只列三种实际原边出口。顶点按它相邻的两条原边分别列，记所用原边为 $e$。真面命中处带上沿原边的两个方向，另外两种出口也可取两向。在 $e$ 上列实际真交点，忽略原边本身的标号。对出口位置 $\xi$ 取紧邻该位置的真间隔，若位置不在真交点上，就用含它的间隔。记 $z_\xi$ 为在该间隔中实际与 $e$ 相交的其他非真标号总权。

对**全部可能出口索引**，不要求实际出现在某层，存在 $c>0$ 使
$$
                    \mathbb E\sum_\xi p e^{c z_\xi}=O(r^2).    \tag{2}
$$
事实上，顶点只须给定 $e$，真面交点给定真面和 $e$，红侧横交点给定标记墙主和 $e$。在固定输入中这些条件已把位置固定。墙主作为索引只取其竖平面，不要求某批或某墙片出现。先给定至多两个标签的身份。对其余标签从该位置向原边两端同时读。每一方向到第一张真面为止，按 1107 中概率至少 $p$ 的几何间隔和失败中至多 $p$ 的纯标记条件概率，有统一指数矩。一个已固定的其他标号另加至多二。两向用 Cauchy 即可。对 $3n$ 条原边按可作索引的 $O(1+|R|+|L|)$ 项枚举，固定支撑身份的概率按原分布乘回，得到 (2)。不曾条件于某一间隔在整份几何中是被选中的间隔。

<a id="proof"></a>

## 3　沿原边回到出口，不沿两片的交线延长

原端在 $Y_B$ 中时其原边主人不能在 $L$。所以主人在权积中的一份恰为 $p$。从原端沿这条原边作 1106 的非降追踪，走到一份出口。全程在 $Y_B$ 中，上沿以下没有真面，终点至多第一次遇真面。因此原端所用的另一标号就在该位置指定的 $z_\xi$ 中。原端若碰到边界，按实际出口或由固定定义标签以外的一般位置处理。即使另一标号是纯标记并参与墙的构造，也只需先固定除原边主人外的全部几何；与已固定片的交点不会落在边界支撑上，除非整片重合。整片与墙或四角图重合由非竖直性和 1116 第 4 节排除，与真上沿重合也不可能。

同一原边和另一片只有一次实际相交。故逐层有
$$
               E_B\le\sum_{\xi\in\Xi(B)}p z_\xi .
$$
对红拆两孩子及蓝批根，在每一档 1113 及 1114 的新缝计数给每份固定索引有界的条件预期重数。将 (2) 乘此重数，得各档的总指数预算 $O(N)$。去掉指数后按 1114 的三个出口有 $O_\gamma(NW^{-\gamma})$，任取 $\gamma<1$。像 1117 引理 1 那样插值，取 $\delta<\gamma$，得 (1)。$\square$

<a id="english"></a>

## English proof

Use the whole blue root and the two red children, always indexed by the width of the operation. Attach to each physical exit on an input edge the mass of nonreal crossings in the adjacent true gap on that edge. Specifying an input vertex, an edge versus a true face or an edge versus a marked vertical carrier fixes the position using at most two labels. The remaining crossings up to the first real face have a uniform exponential moment in each direction. The total exponential budget over these indices with weight $p$ is quadratic.

Every original endpoint of a pair in a complete layer has an unmarked edge owner of weight $p$. Follow that edge toward a physical exit. No true face can intervene, so the other label is counted on the attached gap. Apply the uniform multiplicity per width and the first-moment discount of Note 1114. Interpolation yields every width exponent below one, despite overlapping complete layers.
