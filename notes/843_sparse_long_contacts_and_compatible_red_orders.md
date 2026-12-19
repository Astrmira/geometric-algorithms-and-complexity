# 843　同一排宽孔上的三种判据和第一条红缝的限制

2026-12-19 · [English proof](#english) · [按行打开](827_the_sharp_three_dimensional_bound_with_bounded_cycle_rank_per_component.md#rank) · [固定截短](835_sharp_cuttings_with_bounded_cycle_rank_after_short_blue_contacts_are_removed.md#main) · [插入费用](841_paying_for_the_swept_layers_of_an_arbitrary_red_order.md#main) · [长度矩](842_a_fourth_log_moment_on_blue_contacts_for_spatial_cuttings.md#moment)

<a id="main"></a>

## 1　环数与横穿次数均无界

以下只用抽象方格曲面。取整数 $t\ge2$，$q=t^2$，宽度 $W=(2q+1)t$，高度 $2h+1$。将横向分为等宽 $t$ 的条，编号 $0,\ldots,2q$。在每条奇数条上删去正中行的 $t$ 格。孔均高一。周长为
$$
                      P=2W+2(2h+1)+2q(t+1).
$$

**命题 1。** 当 $h=t^2$ 时，有如下性质。

1. 对任意固定 $k,s$，充分大的 $t$ 处，835 的行图有一个独立环数 $q$ 的分支。
2. 整道红接触的任意反馈集长度之和至少 $qh$，且即使允许随机选，一条完整行的期望穿缝数也至少 $q/2$。
3. 蓝接触满足 $\sum_b\log^4(2+w_b)=o(P)$，故有 $T_\pi=O(P)$ 的插入次序。

**证明。** 每只偶数条原有一排从底到顶的完整列，每只奇数条有上下两排列。压缩各排列内部的路径后，相继的两只偶数条间由两条途径相连，产生一个独立环。全图秩为 $q$。纵向截短固定 $k$ 后，所有接触仍在。上下完整区各有 $h-2k$ 行，中间有 $2k+1$ 行只在偶数条上有格。所有非空蓝接触宽度至少 $t$，按 835 的行列秩等式得第 1 项。

截短前每道红接触至少长 $h$，任一反馈集至少要取 $q$ 道。任取下方及上方完整行各一条，两条路径的并包含全部红接触。故两行穿缝数之和至少 $q$，取期望即可。这里 $qh/P=\Theta(t)$。

上下完整区内部有 $2(h-1)$ 条宽 $W$ 的蓝接触。中间行与这两区各有 $q+1$ 条宽 $t$ 的接触。故
$$
    \sum_b\log^4(2+w_b)
     =2(h-1)\log^4(1+W)+2(q+1)\log^4(1+t)
     =O(t^2\log^4(2t))=o(t^3).
$$
用 842 式 (2) 即得第 3 项。$\square$

<a id="limit"></a>

## 2　拉高后，甚至最好的次序也不能让现有费用界线性

改取 $h=t^3$。此时 $P=\Theta(t^3)$。第一道加入的红接触无论怎么选，都贯穿至少 $h$ 条宽为 $W$ 的完整行。此时所有旧块就是原行，因而
$$
                       \min_\pi T_\pi\ge
                           h(1+\log W)^3
                              =\Omega(P\log^3 t).
$$
这部分费用有一个可直接核对的特点。初始行图就是一张仿射面，沿红缝拆开以后两个孩子仍是同一张仿射面。每一步这种拆分的**实际扫出体积为零**。因此仅靠优化次序不能让 841 中这个上界对所有曲面线性，后续可以从区分零体积红拆与其后真正发生的多行归并入手。删掉第一步的计算费用本身并不支付它相邻的蓝并。这里没有空间输入下界。

<a id="english"></a>

## English proof

This comparison concerns abstract arrays. For integer $t\ge2$ take $q=t^2$, width $W=(2q+1)t$ and height $2h+1$. Divide the width into strips of $t$ columns numbered from zero. Delete the middle row within each odd strip, leaving $q$ holes of height one. The perimeter is $P=2W+2(2h+1)+2q(t+1)$.

For $h=t^2$ the long-contact criterion of 835 has a component of rank $q$ after any fixed trims $k,s$ for sufficiently large $t$. Indeed contract each horizontal path of full-height columns in an even strip and each upper or lower path in an odd strip. Two consecutive even strips have two paths between them, producing one independent cycle each. A fixed vertical trim preserves all contacts. The upper and lower full regions have $h-2k$ rows each. Only even strips remain in the central $2k+1$ rows. All nonempty blue contacts have width at least $t$. Apply the rank equality of 835.

Before trimming, every red contact has length at least $h$ and any feedback set has at least $q$ members. A full row above and one below the holes together traverse all red contacts. Even with a random feedback set at least one of these two rows has expected crossing count at least $q/2$. Also $qh/P=\Theta(t)$.

There are $2(h-1)$ blue contacts of width $W$ and $2(q+1)$ of width $t$. Their fourth log sum is $O(t^2\log^4(2t))=o(P)$. By 842 some order has $T_\pi=O(P)$.

Now take $h=t^3$, so $P=\Theta(t^3)$. Any first red contact crosses at least $h$ full rows of width $W$. These are the initial blocks. Consequently $\min_\pi T_\pi\ge h(1+\log W)^3=\Omega(P\log^3 t)$. Yet every initial row is affine and remains so on splitting. These splits sweep zero volume. The lower bound concerns the charge in 841, and eliminating the split charge alone would still leave the associated blue merges. No spatial lower bound follows.
