# 1137　梯形出口、最少步数和有空位的有序表的有限核验

2026-12-24 UTC · [两道外墙](1125_a_linear_sum_of_squares_for_pairs_below_any_spliced_roof.md#side) · [剩余类](1127_a_bounded_height_window_for_every_unpaid_actual_pair_in_the_sweep.md#proof) · [最少步数](1129_convex_shortcuts_make_the_walk_bound_exponential_in_the_number_of_links.md#short) · [有序表](1132_the_number_of_complete_paths_on_one_carrier_grows_linearly_with_the_length_cap.md#map) · [复算程序](../experiments/handbook_20261223/strip_paths.py) · [English proof](#english)

<a id="main"></a>

## 1　沿一张侧面取有理截段

在坐标 $0\le x\le h$ 上用 $z=x(h-x)$ 的整数点定义上沿，整段下弦为零。第 $i,j$ 两点间的弦为 $(h-i-j)x+ij$。对 $h=3,6,11,18$ 各取 48 份分段，每份取 70 条有理截段。先按截段自己的横坐标区间、底弦及上弦直接求是否有实交。再分别查底弦、实际原端和两条竖边的证据。命中 4,613 次，三类各自单独足以作证的情形都出现过。另对各分段枚举模数 $1$ 至 $2h$ 的全部剩余类，每个内位置恰被取一次，每段长度不超过模数。

## 2　允许一条观察线被跳过多次

用 $i=0,\ldots,11$ 的直线
$$
              y=2ix-i^2+c,\qquad
                 c\in\{3/4,8/5,13/4,23/3,22\}
$$
分别构造五张表。只取抛物线整数点折线上方的交点。对九种初始标号子集，按有向半平面的符号把所有横穿分入闭凸室，等号可分两侧。每室中任两横穿若在一张共同截线上，便允许直走一步。广度优先搜索从每个点取到每个可达目标的一条最短路。

共核对 42,304 条有向非空路径，最长 10 步。路径开段共跳过 141,406 个横穿，其中有 13,876 条路径含重复跳过的标号。每条直线遇到的最小、最大步号之差均不超过二。实际开段跳过者不在初始标号中，不同被跳过标号数至少为被跳过次数的三分之一。

## 3　有序对应可以反向，也可以只在部分点上有定义

每份表取 24 个有序块，每块 24 个位置。将像块次序打乱，允许每块单独翻转，指定一部分块为终点，并随机略去部分对应。逐点直走至首次终止、无定义或达到长度上限。只给确实终止的记录取出发点的区间包。核对所有不同完整记录的区间包两两不交，数目不超过有向块数乘长度上限。再对同一批位置独立取第二份表，核对成对记录数不超过两表记录数之和。

64 对表各取六个长度上限，共 384 组核验，累计 38,804 个共同位置，最长完整记录为 24 步。上述数值来自有理数计算和整数比较，没有生成完整的三维切割，也不估计 [一般输入的重复项](1136_the_two_quota_estimate_with_empty_ordered_strips_on_both_actual_faces.md#main)。

<a id="english"></a>

## English proof

The script compares direct clipping with three kinds of certificates for 4,613 trapezoid contacts. In arrangements of twelve lines it computes 42,304 nonempty minimum-link walks, skipping 141,406 ordinary crossings. Repeated labels do occur. The indices of all links meeting a single line differ by at most two. Finally, 384 comparisons of two ordered partial maps test both the interval-hull property and the additive bound on paired complete records. This verifies finite instances only.
