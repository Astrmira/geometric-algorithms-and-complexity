# 1090　平面一般凸集弱网上界中的对数因子降至 $(\log R)^{3/2}\sqrt{\log\log R}$

2026-12-23 UTC · [手册第 47 章第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [分割分布](1088_a_common_distribution_of_partitions_for_convex_sets_spanning_a_slab.md#main) · [双向选档](1089_two_angular_orders_and_one_cut_for_a_whole_type.md#main) · [English proof](#english)

<a id="main"></a>

## 1　平面点集无需坐标假设

记 $f_2(R)$ 为对任意有限非空平面点集，刺中全部含至少 $1/R$ 比例样本的凸集所需最少点数的上确界，刺点可在样本外。取
$$
       T=T(R)=\lceil\log_2(2R)\rceil,\qquad
       H=H(R)=\lceil\log_2(2T)\rceil .
$$

**定理 1。** 对所有 $R\ge2$，
$$
          \boxed{\displaystyle f_2(R)=
               O\big(R^{3/2}T^{3/2}\sqrt H\big).}                    \tag{1}
$$
有限支撑的概率权重也满足此界。与[此前的上界](276_a_polylogarithmic_loss_for_general_planar_weak_nets.md#main)相比，节省因子为 $\sqrt{T/H}$。主幂仍为 $3/2$。结合[目前的平面下界](931_variable_digit_widths_and_a_dense_low_coordinate.md#main)尚未给出紧阶。

[Rubin](https://arxiv.org/abs/1808.02686) 从竖条、角序和短边得到对任意固定 $\epsilon>0$ 的 $O_\epsilon(R^{3/2+\epsilon})$ 界。276 得到 $O(R^{3/2}T^2)$，对不同截线分别分割。这里用一份共用分布，同时改变三角形门槛和按角度选截线的次序。把分割放在截线选择之前，才能把每个凸集的访问次数分到各个角度档中。

<a id="proof"></a>

## 2　使用同一份点对预算

输入有 $n$ 个点。只需处理 $k=\lceil n/R\rceil$ 元子集 $S$ 的凸包 $K$。可任取充分大的共同复制倍数，再轻微扰动到横坐标各异、无三点共线。每个指定原凸包内的所选点的全部副本仍够门槛。有限族中每个原先空交的子族在充分小扰动后仍空交，故刺点逐一可换回原族。以下 $n,k$ 表示复制后的量，尤其 $k$ 对固定 $R$ 可充分大。

设 $B,C,M$ 是依次选取的充分大常数，取
$$
       s=2^{\lceil\log_2(MT^3)\rceil},\qquad
       r=\lceil\sqrt{RTH}\rceil,\qquad h=\eta k/r ,
$$
$\eta>0$ 是充分小的常数。将样本按横序均分进 $B$ 条粗竖带，每带均分进 $s$ 个细条，竖界均避开样本。$R$ 充分大时 $s\le r$。若某粗带含至少 $k/100$ 个 $S$ 点，或某细条含至少 $k/(CT)$ 个 $S$ 点，分别留给第 3 节的递归。先给三角形取强 $h/n$ 网，代价
$$
       O((n/h)\log(2n/h))=O_\eta(R r T).                            \tag{2}
$$
这里用的是有界 VC 维的通常网定理，亦见 [Rubin 定理 2.1](https://arxiv.org/pdf/1808.02686#page=10)。漏掉的 $K$ 内任一三角形所含样本少于 $h$ 个。

对于仍需处理的 $K$，按横序取 $S$ 的中间一半。某粗带 $\tau$ 含其中至少 $k/(3B)$ 项。因该带不足 $k/100$ 项，两侧均有 $S$ 点，可选左右基边端点 $p,q$。带内至少 $\delta k$ 项严格在基边同一侧，其中 $\delta=1/(6B)$。分开上下侧并在必要时反射。

在每条 $\tau$ 上以全部可能的基线为候选调用 1088。无三点共线保证基线避开带内点。若没有候选线，该条无需处理。带内点数 $N\ge r^2$，因为可先按 $R$ 放大样本数。将 $O(r^2)$ 个守卫点加入网中。余下每个 $K$ 满足 1089 所需的期望访问数界。每份分组中，同组点对总数至多
$$
                       U\le N\lceil N/r^2\rceil/2\le n^2/r^2 .
$$
固定 $B$ 后即可选 1089 的 $C$，再定 $M$ 和 $\eta$。因为 $s/r\to0$，有 $2sh\le\delta k/8$。由 1089 且 $\log(2s)=O_M(H)$，全部非递归费用至多
$$
   O_{B,C,M,\eta}\left(R r T+r^2+{R^2 T^2 H\over r}\right)
            =O\big(R^{3/2}T^{3/2}\sqrt H\big).                       \tag{3}
$$
这里一条粗带的全部细条合计只用了一次 $U$，对不同的二次幂尺度才重新计费。

<a id="recurrence"></a>

## 3　递推和权重

粗带、细条样本数分别至多 $2n/B,2n/(Bs)$，故
$$
 f_2(R)\le B f_2(200R/B)+Bs f_2(2CT R/(Bs))
                    +O_{B,C,M,\eta}(R^{3/2}T^{3/2}\sqrt H).
$$
两个递归参数均可在充分大 $R$ 时限制在 $[2,R/2]$。因 $T,H$ 单调，在目标函数尺度上两项系数至多为
$$
             {200^{3/2}\over\sqrt B},\qquad
             {(2C)^{3/2}\over\sqrt{BM}} .
$$
依次使它们各小于 $1/4$。有界参数用 1088 第 3 节的初等二次弱网界，按参数倍增区间归纳即得 (1)。

对实权重，在同一有限支撑上以有理概率近似，使每个子集的质量改变量小于 $1/(2R)$。在 $2R$ 处应用等权副本结论就覆盖全部原重集，费用只变常数。$\square$

<a id="higher"></a>

## 4　三维推论和更高维的范围

**推论 2。** 固定 $d\ge3$。将 (1) 代入[到平面的一步传递](279_planar_transfer_for_weak_nets_in_every_dimension.md#main) $f_d(R)\le C_d R^{d-2}\log(2R) f_2(C_d R)$，由 $T(C_dR)=O_d(T)$、$H(C_dR)=O_d(H)$ 得
$$
              f_d(R)=O_d(R^{d-1/2} T^{5/2}\sqrt H).
$$
$d=3$ 时也可直接用[截平面传递](277_slicing_spatial_weak_nets_by_a_plane.md#main)，此前同一传递给的是 $O(R^{5/2} T^3)$。$d\ge4$ 时，279 所列的 Rubin 一般界有更小的主幂，这里只说明平面估计如何传递。

<a id="english"></a>

## English proof

For every finite planar point set, all convex sets of mass at least $1/R$ admit a weak net of size
$$
       O\big(R^{3/2}(\log(2R))^{3/2}\sqrt{\log(2\log(2R))}\big).
$$
The same holds for arbitrary weights on finite support. This improves the logarithmic factor in Note 276. The exponent of $R$ is unchanged.

Use the notation above and set $r=\lceil\sqrt{RTH}\rceil$. Replication and generic perturbation allow an arbitrarily large sample in general position. Split horizontally ordered points into $B$ coarse slabs, each with $s\asymp MT^3$ balanced strips. Recurse on hulls with $k/100$ selected points in a coarse slab or $k/(CT)$ in a strip. A triangle net at threshold $h=\eta k/r$ costs $O_\eta(RrT)$. For a remaining hull, a coarse slab containing at least $k/(3B)$ of the middle half has selected points on either side. Join two such points and retain at least $k/(6B)$ points on one side of the base.

Use 1088 with all possible bases for that slab. After adding $O(r^2)$ guards the same distribution has expected group visits $O(r)$ for every remaining hull. Its entire pair budget is at most $n^2/r^2$ in each outcome. Apply 1089 separately for each side. Its hypotheses hold for sufficiently large $C$, sufficiently small $\eta$, then sufficiently large $R$, since $s/r\to0$. This costs $O(R^2 T^2H/r)$ in total over a constant number of slabs and reflections. The nonrecursive costs balance at (3). The two recursive coefficients are bounded by $200^{3/2}/\sqrt B$ and $(2C)^{3/2}/\sqrt{BM}$ respectively. Choose $B$, then $C$, then $M$, to make their sum less than one half. Bounded parameters follow from the elementary quadratic bound. Rational approximation of finite weights at doubled $R$ proves the weighted assertion.

Note 279 now gives $f_d(R)=O_d(R^{d-1/2} T^{5/2}\sqrt H)$ for fixed $d\ge3$. This improves the logarithm in the spatial bound obtained by Note 277. For $d\ge4$ the general estimate cited in Note 279 has a smaller exponent of $R$.
