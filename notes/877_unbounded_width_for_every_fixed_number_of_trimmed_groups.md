# 877　给定截短组数时的最大宽度，以及同时限制所有固定尺度的一个排列族

2026-12-19 · [English proof](#english) · [前缀费用](867_an_output_bound_for_holes_with_few_changes_of_vertical_order.md#inverse) · [路径双向界](875_ordered_obstacles_and_the_path_cost_of_opening_a_rectangle.md#main) · [孔块偏序](876_covering_holes_by_chains_after_whole_group_trimming.md#main)

<a id="main"></a>

## 1　精确最大值

取 $S\ge1$，记 $c=\lceil S/2\rceil$。在 $q\ge2$ 个孔的所有排列上有
$$
 \boxed{\displaystyle
              \max_p w_S(p)=
              \begin{cases}
                 0,&q\le S+c+1,\\
                 \left\lceil (q-2c)/(S+1)\right\rceil,
                                      &q\ge S+c+2 .
              \end{cases}}                                      \tag{1}
$$

**证明。** 由 876，内部块的全部孔编号都在 $[c,q-1-c]$。当 $q\le S+c+1$ 时，任一这样的编号到任意其他编号的距离都不超过 $S$。故一只全在此范围的非空块不可能与外面的编号断开。编号零又不在此范围内，因而没有内部块。

从一条反链的每只块任选一个孔。它们的编号两两至少差 $S+1$，否则投影相交。这个整数间隔上的装填数就是 (1) 第二行，给出上界。

取 $q\ge S+c+2$，先用
$$
                   c,\ c+(S+1),\ c+2(S+1),\ldots
$$
直到不超过 $q-1-c$ 的最后一个。若写了至少两个编号，下一项写零。若只写了一个，下一项写 $q-1$。两种情况下这一跳都超过 $S$。剩下任意填完。前列各自为内部单块，投影两两不交。更晚的块不能参与它们之间的向上路径，故已构成所需反链。$\square$

<a id="all"></a>

## 2　同一份数据适用于许多尺度

对 $q=2^t$，取 $p_j$ 为把 $j$ 的 $t$ 位二进制表示倒序所得的数，保留前导零。对 $1\le S<q$ 及大于 $S$ 的最小二次幂 $D$，有
$$
                             w_S(p)\ \ge\ q/D-2 .                \tag{2}
$$

**证明。** 前 $q/D$ 项恰由 $D$ 的所有小于 $q$ 的非负倍数组成。它们之间没有相邻短跳。略去第一项和最后一项，剩下的每项都是单块，且距横向两个极端都足够远。它们的投影两两不交。早于这些块的首项、晚于它们的末项及后续部分均不能作为其间可达路径的中介。故 (2) 成立。前列不足三项时右端非正。$\square$

因 $S<D\le2S$，这族数据对所有 $S\le q/8$ 同时有 $w_S(p)\ge q/(4S)$。各层高度至少二时，固定 869 的蓝开缝，即使选红反馈集允许随机化，875 的路径下界仍为 $q/(8S)$。另取统一宽度和高度 $d=t$，上下整带各高 $qd$，则 867 的未对齐前缀费用与周长之比至少为 $\Omega(t^3)$。两项均在同一排列上比较。

这是对**指定截短规则之后、统一处理所有图路径**的限制。不能由此断言 872 的真实交线中有大量这样的路径，也不能让定理 872 中依赖 $S$ 的常数在任意增长的 $S$ 下保持不变。

<a id="english"></a>

## English proof

For fixed $S\ge1$ put $c=\lceil S/2\rceil$. Every horizontal index in an interior block lies in $[c,q-1-c]$. If $q\le S+c+1$, every such index is within $S$ of every index, so a nonempty block contained there could never be separated from the rest. Index zero lies outside. Otherwise choose a representative from each block of an antichain. Distinct representatives differ by at least $S+1$, since otherwise the projections meet. Packing the integer interval gives the second upper bound in (1).

Start the permutation with the progression $c+j(S+1)$ up to $q-1-c$. If it has two or more terms follow it by zero, and if one term follow it by $q-1$. The jump exceeds $S$ in either case. Complete the permutation arbitrarily. The initial terms form singleton interior blocks with pairwise disjoint projections. No later block can mediate reachability between them. This attains (1).

For $q=2^t$ take the permutation reversing all $t$ binary digits. For $1\le S<q$ let $D$ be the least power of two greater than $S$. The first $q/D$ terms are all nonnegative multiples of $D$ below $q$. Drop the first and last of these. Every remaining term is a singleton interior block and their projections are disjoint. Earlier and later terms cannot mediate any directed path between them. This proves (2). Hence simultaneously for $S\le q/8$ the width is at least $q/(4S)$. With level heights at least two, (1) of 875 gives worst expected path cost at least $q/(8S)$ under any random feedback set after the specified blue openings. At common dilation $d=t$ and outer heights $qd$, the unaligned prefix objective of 867 also exceeds perimeter by a factor $\Omega(t^3)$. These are limitations on two criteria. The graph paths used for the lower bound need not occur as spatial intersection segments.
