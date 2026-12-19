# 858　任意放大倍数的顺序孔排都可支付，交替孔排仍保留许多环

2026-12-19 · [English proof](#english) · [前缀下界](849_dilated_staggered_holes_can_force_a_large_prefix_charge.md#main) · [开缝条件](851_opening_a_blue_contact_between_two_original_stops.md#main) · [按原行图选边](857_cuttings_after_opening_contacts_supported_by_one_group_of_columns.md#rank)

<a id="main"></a>

## 1　取一条完整的生成树

在 849 的方孔阵列中，取 $q\ge2$、$d\ge1$。仍用 $d$ 倍放大。按从下向上的顺序给中间的 $q$ 组孔行编号 $0,\ldots,q-1$。令第 $j$ 组孔的横向条编号为 $2p_j+1$，其中 $p$ 是 $0,\ldots,q-1$ 的排列。每个偶数条上下贯通，相邻的奇数条被孔分开，故最大整高列组恰是各偶数条及各奇数条的上下部分，宽度都是 $d$。

**命题 1。** 若 $p_j=j$，原行图能选恰好 $q$ 道 851 允许的蓝接触，使剩下的图是一棵树，费用为
$$
                      q(1+\log d)^4=O(P),\qquad P=(14q+2)d .
$$
这是 857 第 3 节的最小费用。常数不依赖 $q,d$。

**证明。** 每组孔行的左、右段分别记为 $L_j,R_j$。同组的重复行在每侧各成一条路径，先视为一点。上下完整区也各是一条路径。相邻组之间有 $L_jL_{j+1}$、$R_jR_{j+1}$，另有 $R_jL_{j+1}$。最后一条接触恰在偶数条 $2j+2$ 中，宽 $d$。删掉全部这 $q-1$ 条，再删下方完整区到 $L_0$ 的接触，它在第零条中。所删接触均恰跨一列组。

余下两条链在上方完整区接通，下方只接右链，得到树。展开重复行路径仍为树。原图有 $q$ 个独立环，每条合格接触的代价都相同，故所选最优。用 $(1+\log d)^4=O(d)$ 得所称费用。$\square$

所以对样本中具备这些分组和接触关系的全部分支，允许各自有不同的 $d,q$，857 的期望费用为 $O(N)$。只用周长和组宽收费，不需这些分支在空间中的投影互不交叠。849 说明同一族的前缀费用未必可用。

<a id="alternating"></a>

## 2　横向条的顺序仍然重要

取偶数 $q\ge6$，令 $p_{2i}=i$、$p_{2i+1}=q/2+i$，$0\le i<q/2$。所有列组宽度、周长、原列图秩都与第 1 节相同。

**命题 2。** 即使删掉全部 851 合格接触，仍有分支包含至少 $q-2$ 个独立环。849 的 $\Omega(q\log^4 q)$ 纯长度前缀下界也仍成立。

**证明。** 保留 $L_1,\ldots,L_{q-1}$ 构成的链和 $R_0,\ldots,R_{q-2}$ 构成的链。它们内部的重复行和同侧接续均宽至少 $3d$，因为左边避开条号零处的最短左段，右边避开末组最短右段。每对相邻孔组还有一条把孔偏左的右段连到孔偏右的左段的边，宽度是
$$
                       (2|p_j-p_{j+1}|-1)d\ge(q-3)d.
$$
它们都在所保留的两链之间。这 $q-1$ 条边及两链均无法按 851 删除，合计秩为 $q-2$。

对前缀只看第 $2i$ 组到第 $2i+1$ 组的左段接续，其中 $\lceil q/4\rceil\le i<q/2$。右头位置 $(2i+1)d$ 仍未对齐，间距至少 $2d$，可用横穿至少 $qd/2-1$，每条红缝仍长至少 $qd$。代入 849 第 1 节同一计数即可。$\square$

这里比较的是原行图上的蓝开缝与纯长度前缀两个判据，未排除先改变列组、交替做两种切开或使用几何限制的办法。尤其没有给出空间切割数的下界。

<a id="english"></a>

## English proof

Use the array of 849 at dilation $d\ge1$ with $q\ge2$ holes. Number the middle groups of rows upwards. The hole in group $j$ occurs in strip $2p_j+1$ for a permutation $p$ of $0,\ldots,q-1$. The maximal column groups are the full even strips and the lower and upper parts of the odd strips, each of width $d$.

**Increasing order.** For $p_j=j$ delete $q$ eligible blue contacts as follows. Write $L_j,R_j$ for the left and right portions of each group, contracting repeated row paths for the description. The full regions above and below are also paths. Consecutive groups have the two same-side links and one link $R_jL_{j+1}$, the latter exactly on strip $2j+2$. Delete all $q-1$ such middle links and the contact from the bottom region to $L_0$ on strip zero. Both chains join at the top and only the right chain joins the bottom. Expanding the repeated paths leaves a tree. This is optimal since the original rank is $q$ and all eligible edges have equal weight. The charge $q(1+\log d)^4$ is $O(P)$ uniformly, where $P=(14q+2)d$.

Thus all components of this form on the actual surfaces can be paid in expectation $O(N)$ by 857, even for different $q,d$ and overlapping projections. In contrast the earlier prefix charge need not be linear by 849.

**Alternating order.** For even $q\ge6$ take $p_{2i}=i,p_{2i+1}=q/2+i$. Even after all eligible deletions, keep the two chains $L_1,\ldots,L_{q-1}$ and $R_0,\ldots,R_{q-2}$. Their internal repeat and continuation contacts have width at least $3d$, avoiding the shortest outer intervals. Every adjacent pair of hole groups has an additional edge between the right portion of the more leftward hole and the left portion of the more rightward hole. Its width is $(2|p_j-p_{j+1}|-1)d\ge(q-3)d$. All $q-1$ links join these two chains. None of the named edges is eligible, and their subgraph has rank $q-2$.

For the prefix charge consider the common left interval from group $2i$ to $2i+1$ for $\lceil q/4\rceil\le i<q/2$. The right endpoints $(2i+1)d$ remain unaligned, spaced by $2d$, with at least $qd/2-1$ available crossings. Every red contact still has length at least $qd$. The counting proof of 849 gives $\Omega(q\log^4 q)$ for the length-only prefix charge. These obstructions concern the two stated criteria. No lower bound for spatial cutting size is inferred.
