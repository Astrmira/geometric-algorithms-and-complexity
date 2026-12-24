# 1250　先在平面选大楔形，再只对选出的中心加密方向

2026-12-24 UTC · 手册第 2 问 · [分割与有限扰动](279_planar_transfer_for_weak_nets_in_every_dimension.md#menu) · [弦上指定点](1249_two_local_slope_scales_put_a_prescribed_chord_point_in_a_small_hull.md#main) · [English proof](#english)

<a id="menu"></a>

## 1　两种不同精度

取 $R$ 充分大，$E=\exp\sqrt{\log(2R)}$，三维表 $P$ 有 $n>R^2$ 项，$k=\lceil n/R\rceil$。取 [1248](1248_a_directed_edge_count_for_balancing_transverse_offsets_at_a_chord.md#main) 的一般位置。固定任意小常数 $\lambda>0$ 和任意大常数 $J$。下面的选择只看输入，不看欲刺中的 $k$ 项 $S$。例外情形以若干输入子表上的弱网递归处理，子表大小为 $N$、绝对门槛为 $m$ 时，递归参数为 $N/m$，不足门槛的子表略过。

**引理 1。** 付出以下两批递归后，可取大小均为 $E^{O(1)}$ 的候选表，具有下述性质。这里始终假设 $\operatorname{conv}S$ 还未被递归网命中。

1. 至多 $s=\lceil E^2\rceil$ 次，参数至多 $C_\lambda R/\sqrt s$。所得一张表 $Z\subseteq P$ 命中 $xy$ 平面内由至多 $100$ 条直线的符号定义、含至少 $\lambda k$ 项 $S$ 的每个范围。
2. 给定至多 $E^{C_0}$ 个实数排序，每个排序可只用 $P$ 的一个子表。取 $t=\lceil E^{C_0+2J+10}\rceil$。再付至多 $E^{C_0} t$ 次递归，参数至多 $C R E^J/t$。每个排序所得代表表命中其中所有含至少 $k/E^J$ 项 $S$ 的区间。排序可以使用第一步已选定的 $Z$。

**证明。** 在 $xy$ 用 [279 第 2 节的单形分割](279_planar_transfer_for_weak_nets_in_every_dimension.md#menu)，至多 $s$ 块，每块至多 $4n/s$ 项，块的标号位于相应单形的相对内部，一条直线严格跨过至多 $C_{\rm sp}\sqrt s$ 个单形。对每块递归，门槛 $\lambda k/(200 C_{\rm sp}\sqrt s)$。每块选一个代表进入 $Z$。若一个符号范围内有 $S$ 项而相应代表不在其中，必有一条定义直线严格跨过该块的单形，由相对内部可知等号情形也成立。这些块共贡献小于 $\lambda k/2$ 项。

对第二步，每个排序按连续秩分至多 $t$ 块，每块至多 $\lceil n/t\rceil\le2n/t$ 项。每块取一个代表并按门槛 $k/(3E^J)$ 递归。至多两个边界块不能贡献所求代表。参数界随之成立。$\square$

<a id="chart"></a>

## 2　只须两条窄带

只要 $\lambda$ 充分小，第一张表就能给出 $E^{O(1)}$ 个候选坐标系及成对子表。其中至少一对各有 $\ge c_0 k$ 个 $S$ 标号，常数 $c_0>0$ 与 $\lambda$ 无关，且坐标满足
$$
                     -.001\le x\le0,\qquad 1\le x\le1.001 .          \tag{1}
$$

**证明。** 取 $m=10^8$，将 $S$ 按横坐标分为 $2m+1$ 个尽可能等大的连续段。奇数段的横坐标闭区间各含一项 $Z$，得到 $m+1$ 个分隔值，相邻者之间至少有 $c_0 k$ 项，其中 $c_0=1/(4m+4)$。取相邻值差最小的区间和距它最远的一端区间。必要时反射，平移，使前者为 $[-d,0]$，后者始于 $L$，则 $L\ge(m/2-2)d$。以 $h=L/2000$，用射影变换
$$
   (x,y,z)\longmapsto
      \left(\frac{x(L+h)}{L(x+h)},\frac{y}{x+h},\frac{z}{x+h}\right).
$$
立即得到 (1)。列举 $Z$ 的四个端点和反射选择，保留满足间距要求的情形即可。可再用 $x\mapsto1-x$ 互换两侧。

只在这两个区间内保留输入，并以所保留 $S$ 的像的凸包为目标。分母在它们的凸包上为正，线段被双射到线段；命中点取逆像就在原目标内。预存网点中不在像域的略过。投影到 $xy$ 的直线符号在定义域中拉回仍为直线符号，增加区间限制只需常数条。特别地，第一步仍可为任意事后选取的中心命中大角区间或两个角区间的并，同时加上常数条线性限制。第二步可用在**已选出**的坐标系与 $Z$ 中心的对侧斜率排序上；这些排序总数仍为 $E^{O(1)}$。$\square$

<a id="rec"></a>

## 3　递归费用

若此外每个节点只需 $R^2 E^{O(1)}$ 个点，整个三维界仍为 $R^2 E^{O(1)}$。确实，令 $F(R)=R^2 E^D$。第一批递归总费用与 $F(R)$ 的比，在用 $F$ 作归纳上界时至多
$$
       C_\lambda^2\exp\left(D\left[
       \sqrt{\log(2C_\lambda R/\sqrt{s})}-\sqrt{\log(2R)}\right]\right).
$$
方括号趋于 $-1/2$，选 $D$ 充分大使比值小于 $1/4$。第二批只用 $E$ 单调就给 $O(E^{C_0+2J}/t)<1/4$。取 $D$ 也大于其余成本的固定指数。对充分大的 $R$ 子参数至多为 $R/2$。有界的 $R$ 用 [277 定理 1](277_slicing_spatial_weak_nets_by_a_plane.md#main) 的有限上界，增大统一乘数即可。这里不要求第一步命中 $k/E^J$ 规模的任意楔形，只有固定中心的第二步要求这份精度。

<a id="english"></a>

## English proof

Let $n>R^2$, $k=\lceil n/R\rceil$, $E=\exp\sqrt{\log(2R)}$. Assume general position as in [1248](1248_a_directed_edge_count_for_balancing_transverse_offsets_at_a_chord.md#main). Fix a small constant $\lambda>0$ and a large constant $J$. For an unknown $k$-subset $S$ assume that its hull escapes the following recursive nets. A sublist of length $N$ and absolute threshold $m$ uses parameter $N/m$ and is omitted if too short.

First apply the planar simplicial partition of [279 §2](279_planar_transfer_for_weak_nets_in_every_dimension.md#menu) to the $xy$ projections with $s=\lceil E^2\rceil$. At most $s$ blocks have at most $4n/s$ labels each in the relative interior of their simplex. Each line crosses at most $C_{\rm sp}\sqrt s$ simplices. Recurse in each block at threshold $\lambda k/(200 C_{\rm sp}\sqrt{s})$, with parameter at most $C_\lambda R/\sqrt s$. One representative per block gives $Z$. Every range defined by signs of at most 100 lines containing $\lambda k$ labels of $S$ meets $Z$: blocks where a member and the representative disagree require a strict crossing by relative interior, and contribute less than $\lambda k/2$ in total.

For at most $E^{C_0}$ orderings of sublists, possibly based on $Z$, split each into at most $t=\lceil E^{C_0+2J+10}\rceil$ consecutive blocks of size at most $2n/t$. Recurse at threshold $k/(3E^J)$ with parameter at most $C R E^J/t$. One representative per block meets every interval with at least $k/E^J$ labels of $S$, since at most two boundary blocks interfere.

For $m=10^8$ split $S$ in $x$ order into $2m+1$ nearly equal groups. Use $Z$ in the closed spans of the odd groups as separators. Each intervening interval contains at least $c_0k$ labels with $c_0=1/(4m+4)$, independently of sufficiently small $\lambda$. Take a shortest interval and the more distant end interval. Reflect and translate so they are $[-d,0]$ and an interval starting at $L\ge(m/2-2)d$. The displayed projectivity with $h=L/2000$ gives (1). Enumerate four separators and reflections, including switching sides by $x\mapsto1-x$. Restrict to these two sublists and the hull of the retained images of $S$. The map is a segment bijection on the original hull, so inverse images of hits are valid, discarding candidates outside the image chart. Planar affine signs pull back to affine signs there. The first selection thus handles large angular ranges at arbitrary centers, whereas the second can handle smaller angular intervals at every **selected** center in every chart.

If extra costs per node are at most $R^2E^{O(1)}$, the same form bounds the total. For $F(R)=R^2E^D$ the first recursive sum divided by $F(R)$ is bounded by the displayed expression in §3, whose square-root difference tends to $-1/2$. Choose $D$ large. The second ratio is $O(E^{C_0+2J}/t)$ by monotonicity. Both ratios are below $1/4$ for large $R$, with subparameters at most $R/2$. Choose $D$ above the fixed local exponent and enlarge a common multiplier for bounded parameters using [277](277_slicing_spatial_weak_nets_by_a_plane.md#main). $\square$
