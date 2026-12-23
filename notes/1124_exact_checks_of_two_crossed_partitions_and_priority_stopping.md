# 1124　两份交错分段的截面、有向红拆和插入时钟的有理核验

2026-12-23 UTC · [局部次序](1113_width_discount_for_a_fixed_roof_position_and_for_a_fixed_exterior_carrier.md#orders) · [新缝第三](1114_a_summable_rim_moment_over_every_width_of_the_entire_insertion_sweep.md#first) · [两套分段](1116_two_independent_partitions_of_the_same_roof_and_their_cheaper_common_part.md#facets) · [下降方向](1118_a_parent_partition_with_no_logarithm_in_the_rim_terms.md#red) · [时钟](1121_stopping_the_priority_sweep_at_an_arbitrary_rate_bounds_both_ends.md#early) · [复算程序](../experiments/handbook_20261223/crossed_graphs.py) · [English proof](#english)

<a id="main"></a>

## 1　按次序算一次，再按时刻两侧的子集算一次

固定宽度 $1\le w\le7$。程序枚举 $w+1$ 个位置的所有相对次序，合计 46,232 种。两外侧最早的概率为 $2/[w(w+1)]$。另指定一处内部位置为第三名时，概率为 $2/[(w-1)w(w+1)]$，这里 $w\ge2$。

对 $t=1/13,3/5,1$，再枚举时刻 $t$ 以前的位置子集。若大小为 $j$，枚举所得子集的单份权为 $t^j(1-t)^{w+1-j}$。其内部和补集内的次序均匀独立。按两外侧中出现几处，直接算满足次序限制的排列比例。限制第二名或第三名晚于 $t$ 后，所得总概率同原概率乘 $\Pr\{\operatorname{Bin}(w+1,t)<k\}$ 完全一致，其中 $k$ 是所选的名次。

<a id="cuts"></a>

## 2　取低图和逐条裁剪

取 1112 中 $h=5$ 的斜折面，斜率依次为
$$
                -1/4,\quad 1/8,\quad -1/32,\quad
                   3/8,\quad -3/32 .
$$
从每个连续区间的四个提升角独立求上支撑。把 16 种整行分段作有序配对。在 $x=a/6,\ y=b/8$ 的 $7\times41$ 个点上核验拼接图与全部上支撑的最小值一致。再用全部新面及内部确有新分界的旧叶面取最小值，逐点与 $\min(F,G)$ 比较。256 对里有 110 对在这批点上相互都有严格较高的位置。

沿 $x=1/2$ 作红拆。两个孩子的四角图在这批点上均不高于旧图，其中 117 点严格下降。故估算红拆扫过的体积时，不能只看旧图以上的原边量。

另取 48 条有理直段，对每条、每对分段逐一按仿射不等式求参数开区间。每个新段 $J$ 分别检测是否存在位于它的开投影内且满足 $V_J<z<F$ 的点。命中零个、一个、两个新段的次数依次为 9,487、2,796、5，合计 12,288。这里计新段，尚未沿底图对角线细分。

这些计算检验局部恒等式和有限构型。它们没有生成最坏情形输入，不能代替 [实际交对](1120_a_reduction_to_repeated_red_exits_of_pairs_with_many_observers.md#main) 的余项估计。[两种配额](1123_a_two_quota_bound_with_only_the_high_multiplicity_red_pair_term_at_the_old_scale.md#main) 仍是充分条件。

<a id="english"></a>

## English proof

The program checks 46,232 local orders and then counts the subsets arriving before three fixed times. It recomputes the joint probabilities of the required relative order and a late second or third arrival. For a roof of five rows, 110 of the 256 ordered pairs of partitions have both strict comparisons on the rational grid. Only old leaves cut by a new divider are needed when taking the lower of the two graphs. A red split strictly lowers the old graph at 117 grid points. Direct clipping in the segment parameter gives 9,487, 2,796 and 5 cases of zero, one and two visited new intervals. These finite checks do not bound the remaining repeated pair term.
