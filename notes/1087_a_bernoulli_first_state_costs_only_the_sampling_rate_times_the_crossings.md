# 1087　一次随机起步，全部被保留上层只付横穿总量乘抽样率

2026-12-23 UTC · [红接触抽薄](581_thinning_red_seams_by_splitting_only_the_ends_of_blue_contacts.md#thin) · [实际状态](838_an_insertion_touches_only_the_two_sides_of_one_red_contact.md#main) · [恢复位置](1084_averaging_the_rim_cost_over_every_internal_wall_of_a_wide_rectangle.md#tail) · [端价](1085_pricing_each_unselected_ordinary_switch_in_its_own_raw_side.md#average) · [上层切割](1086_cutting_arbitrary_disjoint_wide_roof_layers_at_the_target_cost.md#sum) · [English proof](#english)

<a id="main"></a>

## 1　跳到任意预定时刻

在 1066 的原曲面上，每条红接触以固定概率 $\lambda\in[0,1]$ 独立入选，独立于所有几何资料。按 838 第 1 节形成当前矩形。在每条原蓝接触上只保持首末入选内部横穿之间的配对，少于两道就不保持。在行内只在入选红接触和边界断开。

**定理 1。** 从原真实高度 $U$ 到这批矩形各自的四角图 $V_K$ 的全部正体积，存在满足标记回避及原冲突预算的四面体切割，总数期望
$$
        \boxed{\displaystyle O\big(N+\lambda X_0\big),\qquad
        X_0=r^2[1+\alpha(\lceil r\rceil+2)].}                   \tag{1}
$$
可以从这份状态继续按 838 插入剩余红接触。尤其可一步处理独立随机次序中优先数至多 $1/[1+\alpha(\lceil r\rceil+2)]$ 的部分，期望 $O(N)$。该结论也适用于 $\lambda=0,1$。前者没有厚层，后者仍留有 1068 的原列复原。

<a id="credit"></a>

## 2　一个横穿负责一份起步矩形

给每只正体积块记 $w$ 列和 $h\ge2$ 行。其两道外墙都是入选的原红接触，中间 $w-1$ 道原分隔均未入选。确实其中有一条正在配对的蓝线穿过整宽，而这种配对在两外墙以外仍有原蓝接触。沿任一使用的行，$w+1$ 道红墙相异。给定几何资料及一条行上的 $w+1$ 个连续位置，必要事件的概率为
$$
                    \lambda^2(1-\lambda)^{w-1}.                   \tag{2}
$$
指定一条穿过该行的内部横穿和两道外墙后，所给行至多在一只相应块中，不用再枚举上下两端或高度。

沿用 1086 式 (2)–(6) 的一次性费用。只需证明
$$
 \mathbb E\sum_{K}\big[(h_K+f_K)(1+x_K)^2+
                   \omega(V_K)^2+T_K\big]\le C\lambda X_0 .       \tag{3}
$$
在 $f_K$ 中略去原边碰到 $Y_K$ 的标签也足够，1086 式 (4) 已用 $x_K$ 对这些标签每只付一次。以下作此约定。$T_K$ 仍在排除实际原端及上下图终止之后计。

对 $W=2^j\ge2$ 的一档，取 1084 两类内部位置。按该篇作删纯和独立观察，以位置、方向以及外墙对作为名字。每名要另满足 (2)，颜色独立于大小表、完整矩形的可实现性检验和删纯恢复。小表给出的两个外墙位置只需在补回后使用。在每一份补回资料中，外墙与该处的行、局部扇区固定了在该行上的两个位置。即使多种高度都可能，(2) 只需乘一次。把 $\lambda^2(1-\lambda)^{w-1}$ 在本档放大至 $C\lambda^2 e^{-\lambda W/2}$。重复 1084 式 (3)，得
$$
 \mathbb E\sum_{W\le w_K<2W}(h_K+f_K){\bf1}_{x_K\ge u}
       \le C X_0 W\lambda^2 e^{-\lambda W/2}e^{-u/8}.            \tag{4}
$$
此处对 $u=0$ 也用同一式，所以积尾不再出现 $\log W$。

对 1085 式 (2) 中的两端价，不需删样。给定几何资料，固定 $q$ 在 $K$ 的一条内部红分隔上。沿所用行挑两道外墙，有 $O(W^2)$ 种位置。每组用 (2)，各价平方除以内部分隔数再合计。由 1085 式 (1)，其期望仍至多为 (4) 的右端取 $u=0$。对 $T_K$ 在每个实际横穿上取相同行读法。固定真实高度上的开隙和红单位，取其紧邻的行，横穿位于该红分隔上。在给定高度处即使还须沿竖线找上界，也只有一个紧贴的真屋面。沿这一行仍只有 $O(W^2)$ 种位置并用同一条件。按 1086 式 (7) 除以内部分隔数，期望有同样估计。

<a id="one"></a>

## 3　宽为一时不用内部分隔

宽一块在一根原列内部。改在左外红侧（任取一侧即可）上作完全相同的三种计数。

* $h-1$ 条内蓝线各有一个普通换面。每条横贯子行的弦在外侧也有实际横穿；前面略去了原边碰层的标签。不能是标记墙主。遇端线的闭接触按 1086 的非横贯端点费用计，或按一般位置处理。
* 两个端价就在这一外侧，沿它到负端的追弦证明未用内侧性。
* 贯穿交段在外侧的实际交点严格位于上下图之间，且不是实际原端。因此也可按 1075 计。

每处固定所用一侧，原行和列位置唯一。按 1066 保住原列及相邻支撑，给定换面或读回相邻换面后，另一岸在常数个出入侧之内。用 1071 检验未知蓝端，适用 (4) 的 $W=1$ 版本，调整绝对常数即可。其余两项也只乘入选两侧的概率 $\lambda^2$。

最后，$0<\lambda\le1$ 时
$$
        \sum_{j\ge0}2^j\lambda^2 e^{-\lambda 2^j/2}
                              \le C\lambda .
$$
由此得到 (3)。1086 第 4 节只用一次全局费用，即得 (1)。$\square$

<a id="scope"></a>

## 4　哪些量仍可能大

在一条 $w_b$ 横穿的蓝接触上，设入选数为 $a_b$。这次付清的高度单位总数按 $\sum_b(a_b-1)_+$ 计。未付的两端则还要插入其余红接触。前一项的总期望至多 $\lambda\mathbb E\sum_b w_b$。这个计算不能使后两段的横穿总数也变成同一数量，更不能把 (1) 对很多时刻重复求和。

<a id="english"></a>

## English proof

Independently retain every red contact at rate $\lambda$ and form the state of Note 838. In every positive-volume block the exterior red separators are both retained and the $w-1$ internal ones are absent. Along any participating row these separators are distinct. Thus each fixed choice of exterior positions requires the independent event (2), regardless of all possible vertical extents.

In the recovery of Note 1084 multiply the tail estimate for each name by (2). After restoring the data, the two exterior positions on the given row are unique. The event uses no geometric sampling bits. This yields (4) even at zero threshold and removes the logarithm from its integral. For the lower graph endpoint prices and for through pairs, fix the actual position before sampling the red contacts. There are $O(W^2)$ choices of exterior separators and at least a constant times $W$ positions to average over for each block of width comparable to $W$. Use Notes 1085 and 1086. At width one use an exterior separator itself, excluding rim hits already counted separately. Its other side has boundedly many recovery choices and the two retentions cost $\lambda^2$. The dyadic sum costs $O(\lambda)$. Apply the single global account of Note 1086. This pays the top volume down to the sampled state only.
