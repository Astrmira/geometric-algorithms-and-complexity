# 1115　按一批的实际宽度合计所有叶图，远处分界仍有折扣

2026-12-23 UTC · [分批](838_an_insertion_touches_only_the_two_sides_of_one_red_contact.md#bank) · [整批图](936_counting_actual_pairs_once_in_a_whole_blue_merge.md) · [弦价](1065_one_bottom_chord_replaces_the_sign_test_on_every_anchored_rectangle.md#main) · [逐名恢复](1072_a_full_batch_rim_price_registered_once_at_every_removed_divider.md#tail) · [原边矩](1114_a_summable_rim_moment_over_every_width_of_the_entire_insertion_sweep.md#main) · [English proof](#english)

<a id="main"></a>

## 1　实际宽度和延长宽度分开取

固定 1113 的一次蓝并，$D$ 为实际宽度，$K$ 为整批根，叶区间 $J$ 是刚完成红拆、未作蓝并时的各块。写 $h_K$ 为叶数，与根所含原行数不同。沿用 1072。权 $\omega$ 只计非真标号，按 $p+{\bf1}_{i\in L}$ 计闭接触。记 $d_J=\omega(V_J)$，$d_K=\omega(V_K)$。

**定理 1。** 有固定 $c>0$，对所有二进宽度 $W$，
$$
 \mathbb E\sum_{K:\,W\le D<2W}
       \left(e^{c d_K}+h_K e^{c x_K}
                        +\sum_{J\ {\rm 叶}}e^{c d_J}\right)
                                                   \le C N .    \tag{1}
$$
这里没有说对 $W$ 求和后仍为 $O(N)$。对红拆，直接有旧块同档的 $\mathbb E\sum_K e^{c(x_K+d_K)}\le CN$，见 1065、1072。

<a id="width"></a>

## 2　只需从旧的一份计数中保留一个坐标

根的入边及两外端价直接由 1072，1065 给出 $d_K$。对于每个被撤分界 $z$，它原先登记的档为 $L_0\le D+\delta_z<2L_0$，其中 $L_0\ge W$ 是二的幂，$\delta_z$ 是到原接触端的距离。以下一律在实际宽度 $W\le D<2W$ 中看。固定 $z$ 用到的原端记录和侧别，满足两档的候选位置对不超过
$$
                          C W L_0.                              \tag{2}
$$
确实第二坐标和第一坐标的差就是 $D$，第一坐标是 $\delta_z$，均沿已指定同一行或蓝线上的原标尺读。每一对的必要优先数次序概率至多 $C/L_0^2$，给定几何后按 1072 第 2 节计算。故对每个分界的原端价 $D_z$，有
$$
  \mathbb E\sum_{z\ {\rm 两档}}e^{c D_z}
                                   \le C N\, W/L_0.            \tag{3}
$$
侧别常数种都可保留。

在小表中，不能把原距离直接当作小表距离。对 1072 第 3 节只做以下改动。对同一个恢复名字的两只指定位置，从原端到第一位置不超过 $2L_0$ 原单位。**从第一位置到第二位置最多 $2W$ 原单位**。每段各自用 1067 引理 1，沿真折线紧邻的同侧间隙读，不跨新的端或新行。第一位置至多 $O(L_0)$ 种，给定第一位置后第二位置至多 $O(W)$ 种。若起点在分界另一侧，按原来的局部入射取固定一侧。两段均由同一条原蓝接触提供。恢复时保住所用位置上的原列和侧墙，因此第二次读取可从已保住的第一位置重新开始。

这就使 1072 式 (2) 中分界的两位置名字数由 $O(N L_0^2)$ 改为 $O(N W L_0)$，尾因子不变。仍然先对恢复候选做 1071 空迹检验，后乘原位置的次序概率，不条件于候选成功。故对整批 $x_K$ 按分界重复登记，以及该分界给出的两个孩子的 $x_I,x'_I$，每一种都有
$$
               \mathbb E\sum_{z\ {\rm 两档}} e^{c y_z}
                                   \le C N\,W/L_0 .            \tag{4}
$$
同一分界的两孩子可以不同宽度延长的疑虑由 839 的选树消除。两孩子所用的延长距离均为此处分界的 $\delta_z$。该步只需保持这棵树用于**计费**，无须逐个填它的内部节点。

<a id="leaves"></a>

## 3　每道分界只给两张叶图作端点

每批有 $h_K-1$ 道分界，故根和 (4) 合计控制 $h_K e^{c x_K}$。每张叶图有 936 式 (1) 的两份端名单与两份入边量。端名单用 1065 取代，每个外端只指一叶，每个分界至多指相邻两叶。每叶是自己父分界的一个孩子。取 (3)、(4) 并对 $L_0\ge W$ 求和，因 $\sum W/L_0=2$，把常数项相加时缩小指数率便得 (1)。$\square$

<a id="english"></a>

## English proof

Fix the actual dyadic width $W$ of a whole merge. An internal divider is normally registered at extended width $L_0$ given by the width plus its distance to the original contact end, rounded down to a power of two. The two original positions have only $O(W L_0)$ possibilities and the necessary order has probability $O(L_0^{-2})$. This handles the fixed endpoint prices. In the smaller table restart the reading from the first retained position. Note 1067 gives $O(L_0)$ choices for the first position and then $O(W)$ for the second. The same exponential tail as in Note 1072 now costs $O(NW/L_0)$ for the whole root registered at the divider and for both actual and extended child loads. Each leaf uses two endpoint prices and the two loads at its parent divider. Every separator borders at most two leaves. Summation over extended widths proves (1).
