# 1102　任意平面点集的弱网界 $O((R\log(2R))^{3/2})$

2026-12-23 UTC · [手册第 47 章第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [前一上界](1090_an_improved_logarithmic_factor_in_the_planar_weak_net_bound.md#main) · [端段与中段](1101_additive_count_of_width_classes_for_all_angular_types_in_a_slab.md#main) · [English proof](#english)

<a id="main"></a>

## 1　主结果

记 $f_d(R)$ 为 $\mathbb R^d$ 中任意非空有限点集对全部凸集的弱 $1/R$ 网所需最小大小的上确界。以下 $T=\lceil\log_2(2R)\rceil$。

**定理。** 对每个 $R\ge2$，
$$
                         \boxed{ f_2(R)=O(R^{3/2}T^{3/2}). }         \tag{1}
$$
同样的界适用于任意有限支撑的概率权重。

[276](276_a_polylogarithmic_loss_for_general_planar_weak_nets.md#main) 的因子是 $T^2$，[1090](1090_an_improved_logarithmic_factor_in_the_planar_weak_net_bound.md#main) 的因子是 $T^{3/2}\sqrt{\lceil\log_2(2T)\rceil}$。本篇省下后一项的平方根。比较 [下界](931_variable_digit_widths_and_a_dense_low_coordinate.md#main)，问题的主幂仍未确定。

<a id="proof"></a>

## 2　证明

沿用 [1090 第 2 节](1090_an_improved_logarithmic_factor_in_the_planar_weak_net_bound.md#proof) 的放大、一般位置扰动和常数选择，只改两处。粗带取有限外界，足以严格包住样本。用
$$
         k=\lceil n/R\rceil,\quad s=2^{\lceil\log_2(MT^3)\rceil},
         \quad r=\lceil\sqrt{RT}\rceil,\quad h=\eta k/r .
$$
把横序均分为 $B$ 个粗带，每带再均分为 $s$ 个细条。$B$ 先取充分大的常数。若所选 $k$ 元组在一带有至少 $k/100$ 项或在一条有至少 $k/(CT)$ 项，递归。用三角形强网排除凸包内有含至少 $h$ 个样本的三角形的情形，费用 $O_\eta(RrT)$。

其余每个凸包有一条**内部**粗带 $\tau$，其中至少 $k/(6B)$ 个所选样本在一条跨过整带的基边的同一侧。事实上取横序中间一半中的一条重带，每带所选项不足 $k/100$，故其左右均有可选端点。基边有严格位于带外的左右端点。按两种符号分别做。

在每条带用 [共用分割](1088_a_common_distribution_of_partitions_for_convex_sets_spanning_a_slab.md#main)，费用 $O(r^2)$。每带样本数 $N\ge r^2$ 可由放大保证。对仍未命中的凸包，分组的期望访问次数为 $O(r)$，每次实现中的同组点对数至多 $N\lceil N/r^2\rceil/2\le n^2/r^2$。现在对每个带和方向用 1101，取 $\delta=1/(6B)$。取 $C$ 足够大、$\eta$ 足够小，然后 $M$ 足够大。当 $R$ 充分大时，$s/r\to0$ 保证 $s\le r$ 和 $2sh\le\delta k/8$。$k/r$ 也可放大至所需下限。

因为 $B$ 固定，非递归费用合计为
$$
   O\left(RrT+r^2+R^{5/4}+\frac{R^2T^2}{r}\right)
                         =O(R^{3/2}T^{3/2}).                       \tag{2}
$$
递推为
$$
 f_2(R)\le B f_2(200R/B)+Bs f_2(2CT R/(Bs))+O(R^{3/2}T^{3/2}).
$$
在 (1) 的尺度下两个递归系数至多 $200^{3/2}/\sqrt B$ 与 $(2C)^{3/2}/\sqrt{BM}$。按上述顺序使二者各小于 $1/4$。充分大 $R$ 时两参数均至多 $R/2$，有界参数用初等二次界。归纳即得 (1)。实权重按 1090 第 3 节用有理近似，门槛分母改为 $2R$ 即可。$\square$

<a id="higher"></a>

## 3　向上转移

由 [277](277_slicing_spatial_weak_nets_by_a_plane.md#main) 和 [279](279_planar_transfer_for_weak_nets_in_every_dimension.md#main) 的传递，
$$
       f_3(R)=O(R^{5/2} T^{5/2}),\qquad
       f_d(R)=O_d(R^{d-1/2}T^{5/2})\quad(d\ge3).
$$
$d\ge4$ 时后一式只记录这次传递的结果，279 所引一般界在主幂上更优。

本证明涉及的两个对数计数是 1101 中按区段分配期望访问数，以及 1100 与 1095 中按角序登记单个点对。另有三角形强网的对数。这些费用分别进入 (2) 中的不同项，已没有对截线尺度的求和。

<a id="english"></a>

## English proof

For arbitrary finite planar point sets, weak $1/R$ nets for all convex sets have size $O((R\log(2R))^{3/2})$. This also holds for finite weighted support. The lower and upper bounds still have different powers of $R$.

Use the replication, perturbation and two levels of balanced vertical subdivision of 1090 with finite slab boundaries. Set $r=\lceil\sqrt{RT}\rceil$, $s\asymp MT^3$, $h=\eta k/r$. Recurse for selections with at least $k/100$ points in one of $B$ coarse slabs or $k/(CT)$ in one strip. A strong triangle net costs $O(RrT)$. Every other hull has a slab with $\delta k$ selected points to one side of a base crossing it, for $\delta=1/(6B)$. Use the guards and common distribution from 1088 in each slab. The expected number of groups visited is $O(r)$ and the total pair weight is at most $n^2/r^2$. The additive count and simultaneous piercing in 1101 cost $O(R^{5/4}+R^2T^2/r)$ per slab and side.

The nonrecursive cost is (2). The two recursive coefficients in units of $R^{3/2}T^{3/2}$ are bounded by $200^{3/2}/\sqrt B$ and $(2C)^{3/2}/\sqrt{BM}$. Choose $B$, then $C$, then $M$ so the sum is below one half. Both parameters at least halve for large $R$. The quadratic base case completes the induction. Approximate weights rationally at parameter $2R$. The transfer of 277 gives the spatial bound $O((R\log(2R))^{5/2})$.
