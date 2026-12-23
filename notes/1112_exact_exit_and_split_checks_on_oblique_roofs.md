# 1112　用斜折线和有理直段逐个检查出口、选行和两段上界

2026-12-23 UTC · [必须留下出口](1106_an_unscaled_exponential_rim_budget_for_arbitrarily_disjoint_complete_layers.md#exit) · [选行](1109_selecting_whole_rows_at_actual_exits_and_controlling_the_inner_graph.md#main) · [两段](1110_a_linear_arrangement_price_for_any_disjoint_complete_roof_layers.md#incidence) · [范围](1111_wide_disjoint_layers_at_the_exact_reciprocal_width_rate.md#scope) · [复算程序](../experiments/handbook_20261223/ordered_exits.py) · [English proof](#english)

<a id="main"></a>

## 1　两个独立的计算

在 $0\le x\le1,\ 0\le y\le h$ 上取
$$
       U(x,y)=\min_{0\le j<h}\{j(j+1)-(2j+1)y+c_j x\}.
$$
$c_j$ 是 $[-3/8,3/8]$ 内的 $1/32$ 的整数倍。第 $j$ 道内折线的方程是 $y=j+(c_j-c_{j-1})x/2$，互相有严格正距。四角图由枚举四个提升点中的三点、取通过它们且不低于剩下一点的全部支撑平面、再取逐点最小值给出。

对一条实际有限直段，程序先只取整层中的实际端点、外红侧横交点和真实上沿交点，记下各自所在行。另做一次独立检测。对每只连续行区间的四角图，逐条代入直段参数，检验高度严格低于所有上支撑、严格高于至少一个下图支撑、投影落在开四边形内的参数集是否非空。全程用有理数。对每一次实际命中，原出口表在它的行区间中必须非空。

全体切法有 $2^{h-1}$ 种。只查一条直段所能命中的子层数的最大值，可以令 $M_0=0$，按
$$
       M_j=\max_{i<j}\left(M_i+
       {\bf1}_{\{\text{命中第 }i\text{ 至第 }j-1\text{ 行组成的层}\}}\right)
$$
逐步求出。另将出口按行排序，取六种权重，按 1109 的规则取每组最便宜的一处，检查所选蓝线总价、逐段原边量及全部段的原边量。

<a id="counts"></a>

## 2　数值和它们能说明什么

高度为 $4,6,8,11$，各三组，共 1920 条有理直段。开部端点、红侧横交和上沿横交分别记录 854、883、317 次。72 组选行都满足 1109 的确定性不等式。全部直段有 $M_h\le2$，其中 32 条达到二。所以在允许任意相邻行分段的直线问题中，不能把二直接写成一。

只检验局部几何和选行的确定性部分。这里没有生成完整三角形输入的抽样图册，不据此断言 1105 的指数矩或全空间切割的渐近阶。

<a id="english"></a>

## English proof

The program forms oblique creases of a concave piecewise affine graph on a rectangle. It enumerates all upper supports through three lifted corners of each consecutive subinterval. One calculation lists physical exits on the original layer. An independent calculation clips the entire test segment against the strict inequalities for each sublayer. A longest path recurrence maximizes the number of visited sublayers over every partition into consecutive rows. Of the 1920 rational segments, 32 attain two and none exceeds two. There are 72 tests of the weighted row selection. This checks deterministic assertions on finite data only.
