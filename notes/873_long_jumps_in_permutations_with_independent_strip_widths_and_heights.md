# 873　孔的宽高可各自变化，按超出阈值的横向跳跃数收费

2026-12-19 · [English proof](#english) · [排列](858_a_uniform_bound_on_dilated_staggered_holes.md#alternating) · [反向排列](867_an_output_bound_for_holes_with_few_changes_of_vertical_order.md#inverse) · [横向费用](870_reading_a_group_cut_from_the_first_row_or_an_exposed_side.md#main) · [行图判据](872_a_cutting_bound_after_trimming_a_fixed_number_of_groups.md#rank)

<a id="main"></a>

## 1　组图上的局部次数

在 869 开缝以前，一只原组为一点，每道完整组间红接触为一边，度数按重数。设最大度为 $\Delta$。写 $u(G)$ 为以 $G$ 为第一组的未对齐端数。每个这样的端至少在一岸有继续行，故有一条红接触在此位置停止，否则蓝线还会继续。因此 $u(G)\le 2\deg(G)$。

**引理 1。** 在 $\Delta,S$ 有界的分支上，870 的预算可取 $\eta=1$ 且 $M=O_{S,\Delta}(N)$。更一般地，若每组 $G$ 的图距至多 $S-1$ 的邻域内 $u$ 之和有统一上界，也成立。

**证明。** 把每个 $W_{G,t}$ 逐组分摊。若一份来源使组 $H$ 被收宽度，则其第一组距 $H$ 至多 $S-1$。每份来源只向前走一条确定路线，给至多 $S$ 个选线，逐次穿过的组不重复。故给 $H$ 收到的次数至多
$$
                        S\sum_{\operatorname{dist}(G,H)<S}u(G).
$$
固定 $\Delta,S$ 时，该和有界。各 $d_H$ 之和就是原列数。由原周长期望得结论。$\square$

<a id="holes"></a>

## 2　非等宽、非等高的排列孔

依次排 $2q+1$ 条竖条，各自有任意正整数宽。偶数条贯通。中间的孔区从下到上分为 $q\ge2$ 层，每层有任意正整数高。第 $j$ 层只在第 $2p_j+1$ 条上缺一个整块，$p$ 为 $0,\ldots,q-1$ 的排列。孔区上下各有完整的带，高度均至少二。各原列即沿竖向的极大连续列。对固定正整数 $S$ 置
$$
                B_S(p)=\#\{0\le j<q-1:|p_{j+1}-p_j|>S\}.
$$

**定理 2。** 若 782 的两端长列曲面逐分支有上述原配对资料，且 $B_S(p)\le b$ 一致成立，则可取手册第 7 问的三维切割规模为
$$
                     O_S\big((2+b)(r^2+m(r/n)^3)\big).
$$
各分支的 $q$、条宽和层高均可各自变化。可仅对这类分支使用本估计。

**证明。** 最大整高组恰为各偶数条、各奇数条的上下段。贯通条每侧至多两条接触，余组每侧至多一条。故 $\Delta\le4$，引理 1 已给出全部横向费用。

先收缩每条重复行路径，只为计算开缝前的秩。每个孔层有左、右两段，依次连成两条链，底带和顶带分别接两链。相邻两孔层另有恰好一条跨链的蓝接触。其两头分别贴一只孔，另一行在该处继续，故未对齐端数为二。中间有
$$
                              2|p_{j+1}-p_j|-1
$$
只完整组，因为所跨各奇数条的孔在别层。这里无须比较这些组的原宽。按 872 式 (2)，跳跃不超过 $S$ 的跨链接触全部删掉。若只删这些边，展开重复路径后剩下的一圈及 $B_S(p)$ 道跨链边给出秩 $1+B_S(p)$。实际还可删去其他接触，各分支的环秩只会更小。872 即给结论。$\square$

对于 867 的反向例，$p$ 先偶后奇。取 $S=2$，只有中间跳跃可能超限，故 $b=1$ 足够。即使宽度、层高彼此没有固定比例，也只需逐分支至多两道红切口。866 控制的是逆排列的升降交替次数，这里用的是排列本身的跳距。

<a id="remaining"></a>

## 3　两个限制可以同时超出

取 $q=4h$，$h\ge3$，先把横向位置分为前后两半。用
$$
               p_{2i}=\tau_i,\qquad p_{2i+1}=2h+\tau_i,
               \qquad 0\le i<2h ,
$$
其中 $\tau$ 是排列 $\nu_{2j}=j,\ \nu_{2j+1}=h+j$ 的逆，$0\le j<h$。$\tau$ 即先偶后奇。于是从偶层到后一奇层的 $2h$ 次跳距都等于 $2h$，对每个固定 $S$，$B_S(p)$ 无界。逆排列 $\sigma$ 前半的取值为 $2\nu_i$，后半为 $2\nu_i+1$。在各半内相继差交替变号，绝对值至少 $2(h-1)$。取统一放大 $d$ 时这些中段全留，866 的 $s$ 也无界。

这一步只说明两个充分条件未覆盖所有排列。没有证明最优红蓝混合切法在该例上也昂贵。

<a id="english"></a>

## English proof

In the original group graph count complete red contacts with multiplicity. Write $u(G)$ for the number of unaligned ends whose first group is $G$. Each has a continuing unit and a red contact ending there, so $u(G)\le2\deg(G)$. Distribute every $W_{G,t}$ over the groups traversed. The number of charges at $H$ is at most $S$ times the sum of $u(G)$ at distance less than $S$ from $H$. Indeed a source follows a unique route without repetitions and supplies at most $S$ selections. A uniform bound on these neighborhood sums, in particular bounded degree at fixed $S$, gives $M=O(N)$ at $\eta=1$ since group widths sum to the original column count.

Take $2q+1$ vertical strips of arbitrary positive integer widths. Only odd strips have holes. In the central region take $q$ consecutive levels of arbitrary positive integer heights. Level $j$ misses just strip $2p_j+1$ for a permutation $p$. Full bands of height at least two lie below and above. The original columns are the maximal vertical intervals. If every component has these data and at most $b$ of the jumps $|p_{j+1}-p_j|$ exceed $S$, a cutting of size $O_S((2+b)(r^2+m(r/n)^3))$ suffices. The estimate may also be applied to these components separately.

The full strips have at most two contacts per side and the other groups at most one per side. Hence the width estimate applies with degree at most four. Contract repeated row paths to count rank. The two chains of row segments join at the top and bottom bands. Consecutive levels also have one cross contact with both ends unaligned. This contact spans $2|p_{j+1}-p_j|-1$ whole groups, since every intervening odd strip has its hole elsewhere. By 872 all such cross contacts with jump at most $S$ disappear. Keeping all other edges would leave one cycle and at most $b$ extra edges, also after expanding the repeated paths. Further deletions cannot increase component ranks. Apply 872. For evens followed by odds take $S=2,b=1$, covering the reverse example of 867 even with independent widths and heights.

For simultaneous limits let $q=4h$, $h\ge3$, let $\nu_{2j}=j,\nu_{2j+1}=h+j$ for $0\le j<h$ and $\tau=\nu^{-1}$. Take $p_{2i}=\tau_i,p_{2i+1}=2h+\tau_i$ for $0\le i<2h$. At least $2h$ jumps have length $2h$. The inverse permutation lists $2\nu_i$ then $2\nu_i+1$. Within each half the signs alternate and all differences have magnitude at least $2(h-1)$. At uniform dilation these middles survive, so the run count of 866 also grows. This is a limitation of two sufficient conditions only.
