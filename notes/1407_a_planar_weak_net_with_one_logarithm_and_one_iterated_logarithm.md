# 1407　任意平面点集的弱网降至 $O(R^{3/2}\log R\log\log R)$

2026-12-24 UTC · 手册第 2 问 · [前一上界](1102_a_three_halves_logarithmic_power_for_weak_nets_in_the_plane.md) · [平面下界](1237_a_planar_weak_net_lower_bound_by_choosing_free_positions_on_each_line.md) · [竖线合并](1405_joining_records_above_a_vertical_cut_removes_the_angular_scale_charge.md#path) · [横距分段](1406_horizontal_intervals_and_a_cap_on_the_total_weight_starting_at_one_label.md#main) · [English proof](#english)

<a id="main"></a>

## 1　上界

用 $f_2(R)$ 表示对非空平面点集、所有凸集、门槛 $1/R$ 的最坏最小弱网大小。令
$$
          T=\lceil\log_2(2R)\rceil,\qquad
          H=\lceil\log_2(2T)\rceil.
$$

**定理。** 对 $R\ge2$ 有
$$
                      f_2(R)=O(R^{3/2}T H).                          \tag{1}
$$
结论也适用于有限支撑的概率分布。相对 1102 省去因子 $\sqrt T/H$。上下界的 $R$ 主幂仍有差距。

## 2　递推中只改两处

采用 [1090 的复制、扰动和两层分带](1090_an_improved_logarithmic_factor_in_the_planar_weak_net_bound.md#proof)。只需刺中 $k=\lceil n/R\rceil$ 元选择的凸包。复制后扰动到横坐标互异且无三点共线，可让 $k$ 对固定 $R$ 充分大。每个原选择的所有副本依旧够重，原本空交的有限子族在充分小扰动后仍空交，故刺点可以换回。

设 $B,C,M$ 为依次选取的充分大常数。按横序均分成 $B$ 个有界粗带，每带均分为
$$
                  s=2^{\lceil\log_2(MT^3)\rceil}
$$
个细条。遇到某粗带中有至少 $k/100$ 个所选标号、或某细条中有至少 $k/(CT)$ 个所选标号，分别递归。

第一处改动是取 $r=\lceil\sqrt R\,H\rceil$ 和 $h=\eta k/r$。用三角形的有界 VC 维强网，以 $O_\eta(Rr T)$ 个点命中所有含至少 $h$ 个输入标号的三角形。其余每个待处理凸包在横序中间一半的某带有至少 $k/(3B)$ 项，而每带不足 $k/100$ 项。取该带外侧左右各一所选点作基边端点，带内有至少 $\delta k$ 个所选点在同侧，$\delta=1/(6B)$。上下两方向分开处理。

对每带使用 [共用分组](1088_a_common_distribution_of_partitions_for_convex_sets_spanning_a_slab.md)，候选基线取全体可用点对。每带样本数 $N\ge r^2$ 可由放大保证，$s\le r$ 对充分大的 $R$ 成立。费用 $O(r^2)$，未命中的凸包期望访问至多 $C_0r$ 组，同组点对总权
$$
                U\le N\lceil N/r^2\rceil/2\le n^2/r^2.
$$
第二处改动是现在直接调用 1406。定好 $B$ 后选它要求的 $C$ 和 $\eta$，再定 $M$。由 $L=\log_2 s=O_M(H)$，非递归费用共为
$$
        O\left(R r T+r^2+R^{5/4}+{R^2 T H^2\over r}\right)
                    =O(R^{3/2}TH).                                \tag{2}
$$
两类递归项为 $B f_2(200R/B)$、$Bs f_2(2CTR/(Bs))$。在 (1) 的单位下，系数分别至多 $200^{3/2}/\sqrt B$ 和 $(2C)^{3/2}/\sqrt{BM}$。依次选常数使各小于 $1/4$，两参数也至多为 $R/2$。有界参数用初等二次界，归纳即得。实权重按 $2R$ 作有理近似。$\square$

<a id="cost"></a>

## 3　还有哪些损失

在 (2) 最后一项中，$T$ 来自离粗带边界的横距档数。两个 $H$ 分别来自沿树找到左右均有记录的截线，以及每一层各使用一次同组概率。第一项中的 $T$ 则来自三角形强网。这里没有沿角度次序重复使用任何记录。

<a id="english"></a>

## English proof

For arbitrary finite planar inputs the weak $1/R$ net size for all convex ranges is $O(R^{3/2}TH)$, where $T=\lceil\log_2(2R)\rceil$ and $H=\lceil\log_2(2T)\rceil$.

Use replication, perturbation and the two balanced subdivisions from 1090. A selection concentrated to fraction $1/100$ in one of $B$ slabs or $1/(CT)$ in one of $s\asymp MT^3$ strips per slab is handled recursively. Set $r=\lceil\sqrt R\,H\rceil$ and $h=\eta k/r$ for $k=\lceil n/R\rceil$. Use a strong triangle net at cost $O(RrT)$. Every remaining selection has a slab with at least $k/(6B)$ selected points above or below a base crossing it, by considering the middle half in horizontal order.

The common partition of 1088 costs $O(r^2)$ guards per slab. It gives expected occupancy $O(r)$ and total pair weight at most $n^2/r^2$. Apply 1406 separately to the two orientations. The nonrecursive cost is (2). The recursive coefficients are at most $200^{3/2}/\sqrt B$ and $(2C)^{3/2}/\sqrt{BM}$. Choose $B$, then $C$ and $\eta$, then $M$, making both coefficients below one quarter. The two recursive arguments at least halve for large $R$. This proves (1) by induction. Rational approximation at $2R$ handles real weights.
