# 1089　用左右两种角度次序给整档选择同一条截线

2026-12-23 UTC · 手册第 2 问 · [单向角窗](276_a_polylogarithmic_loss_for_general_planar_weak_nets.md#wedge) · [共用分割](1088_a_common_distribution_of_partitions_for_convex_sets_spanning_a_slab.md#main) · [English proof](#english)

<a id="main"></a>

## 1　结论

平面上 $n$ 个点 $P$ 横坐标互异、无三点共线。粗竖带 $\tau$ 按横序分成 $s$ 个细条，各分界避开样本。固定 $R\ge2$，$k=\lceil n/R\rceil$，$T=\lceil\log_2(2R)\rceil$。固定 $0<\delta<1$ 和常数 $C_0\ge1$，设 $r\ge1$。对一族有限个闭凸集 $K$，作以下假设。

* $K$ 含基边 $pq$，$p,q\in P$ 分别在 $\tau$ 左右两侧。在带内从 $K\cap P$ 选了至少 $\delta k$ 个严格在基边上方的点，记为 $Q$。每个细条至多有 $k/(C T)$ 个 $Q$ 点。基边和 $Q$ 可以随 $K$ 变化。
* $K$ 内每个三角形所含的 $P$ 点少于 $h$ 个，$2sh\le\delta k/8$。
* 固定**同一份**随机分组，$P\cap\tau$ 的每组只在一个细条内。对每个 $K$，与它相遇的组数期望至多 $C_0 r$。设同组无序点对的总数在每份实现中至多 $U$。

**定理 1。** 当 $C$ 足够大且
$$
                   h\le c k/r,\qquad k/r\ge C_1,                    \tag{1}
$$
其中 $c>0$ 足够小、$C_1$ 足够大时，能用
$$
           O_{\delta,C_0}\left({U r T^2\log(2s)\over k^2}\right)     \tag{2}
$$
个点刺中全部 $K$。所有阈值常数只需依赖 $\delta,C_0$。上下反射给出同样结论。

证明有两个计数步骤。左右窗口都分档，使同一档在任意一端都能提供截线证据。分组的访问次数先在各档之间分配，再选一整档。这样同组点对的下界只损失一次该档占比。

<a id="windows"></a>

## 2　两个方向的角窗

对 $u\in Q$，把 $p$ 和所有严格更早细条内的 $Q$ 点记为 $E_u$，把 $q$ 和所有严格更晚细条内的 $Q$ 点记为 $G_u$。保留高于所有连接 $E_u,G_u$ 的弦的点，称为合格点。每细条只损失至多 $2h$ 项。事实上两组在该条内固定，其凸包上边界以一条边穿过该条。所删点都在这条边的两端与 $p,q$ 张成的至多两个三角形内。

以 $m(u,v)$ 记斜率，定义
$$
 W_u^+=\{w\in P\cap\tau:x_w>x_u,\quad m(u,q)\le m(u,w)
                  \le \min_{a\in E_u}m(a,u)\},\qquad D_u^+=|W_u^+| .
$$
把横轴方向反过来、交换 $p,q$ 得 $W_u^-,D_u^-$。为方便核验，列出正向的三件事实。

1. 若合格点 $u,z$ 所在细条严格递增，则 $z\in W_u^+$，$W_z^+\subseteq W_u^+$。事实上 $m(u,q)<m(u,z)<\min_{a\in E_u}m(a,u)$，而 $w\in W_z^+$ 在 $zq$ 上方或线上、在 $uz$ 延长线下方或线上。
2. 若竖线 $L$ 隔开 $u,z$，则对每个 $w\in W_z^+$，$uw$ 在 $L$ 上的交点位于 $uq,uz$ 两个交点之间，故属于 $K$。
3. 在任一合格子集 $A$ 内，对同一细条中 $x_u<x_v$ 的点对，$v\notin W_u^+$ 的共有至多 $3h|A|$ 对。若斜率太小，固定 $u$ 时 $v$ 位于三角形 $puq$。若斜率太大，固定 $v$ 时 $u$ 在从 $E_u$ 某点到 $v$ 的弦下方。$E_u$ 在同一细条内固定，取到 $v$ 斜率最小的一条弦，所有这类 $u$ 都在它与基边的四个端点的凸包内。

三条事实均有反向版本。特别地，沿严格不同的细条，$D^+$ 递减，$D^-$ 递增。

<a id="select"></a>

## 3　先控制访问数，再选切口

从合格点的两端各去掉 $\lceil\delta k/8\rceil$ 项。因为单个细条的上限，余下每项的两种窗口都至少有 $\delta k/16$ 项，至多 $n$ 项。各按大小的二进对数下取整分档，每侧只有 $O_\delta(T)$ 个档。若某个细条内同侧出现两个或更多档，删掉该条。每个方向至多要删 $O_\delta(T)$ 条，因为不同细条的档号跨度内部不交，删掉的每条跨度至少一。再按两个档号的有序对分型。第一项单调不增，第二项单调不减，故仅有 $O_\delta(T)$ 种类型，每条只含一种。$C$ 取足够大后仍有至少 $\delta k/2$ 项。

某类型有 $a$ 项，记包含该类型项的组数期望为 $v$。因各组只在一个细条里，$\sum v\le C_0 r$。删去 $v>4 C_0 r a/(\delta k)$ 的类型，总损失至多 $\delta k/4$。于是某一类型同时满足
$$
                 a\ge c_\delta k/T,\qquad v\le 4 C_0 r a/(\delta k) .  \tag{3}
$$
这里 $c_\delta$ 只由前面的类型数上界及 $\delta$ 决定，先定它再把 $C$ 取大，使每条至多有 $a/8$ 项。

令 $i,j,l$ 为所选类型首项、中位项、末项所在细条的下标，从一开始编号。若 $j-i\le l-j$，取 $b$ 为不超过 $l-j$ 的最大二次幂，令 $d=b\lceil j/b\rceil$。在细条 $d$ 之后切开，截线记作 $L$。因为 $j\le d<j+b\le l$，可取末项作 $z$，全部位于细条 $i$ 到 $j$ 的本型项作 $A$。它们位于紧靠 $L$ 左边至多 $3b$ 条内，因为 $d-i+1\le b+(j-i)\le3b$。在另一情形，反向编号后作同样的选择。反向时仍沿用原选中的中位项。无论哪个方向，都有 $|A|\ge a/3$，且每个 $u\in A$ 与 $z$ 在所用方向同档。此选择只用期望，未观察分组的实际结果。

<a id="charge"></a>

## 4　整档的点对下界与同一尺度的总容量

在每份分组中，设 $A$ 占据 $g$ 组。同组无序点对至少有 $(|A|^2/g-|A|)/2$ 对。用 $\mathbb E g\le v$，取期望后由 (3) 得到至少 $c'_{\delta,C_0} a k/r$ 对，这里用 (1) 吸收线性项。再去掉第 2 节第三项的坏对，仍有
$$
                \Omega_{\delta,C_0}(a k/r)
                      =\Omega_{\delta,C_0}(k^2/(Tr))                 \tag{4}
$$
对。所有这些期望都在定好的分布上计算。

按方向、$b$、$L$ 把凸集分组。每组在该线上取截段两两不交的最大子族。各组所取数之和足以刺中全族，因为闭区间贪心取最小右端点可同时给出刺点和等数的不交见证。

固定一份实现、一个方向及 $b$。任一同组点对 $(u,v)$ 按所用方向排序，若被收取，$L$ 在它之后至多 $3b$ 条处且切口下标为 $b$ 的倍数，故只有常数个可能。固定这样的 $L$ 及所用方向的单个档 $J\le D_u<2J$。在以 $u$ 为起点的固定角序中，所有被计的 $W_u$ 都是含 $v$、长度小于 $2J$ 的连续段，合起来至多 $4J$ 项。每段含 $W_z$，其大小至少 $J$。这些 $W_z$ 两两不交，否则同一条 $uw$ 在 $L$ 上命中两条不交截段。因此每档只收常数次。这里即使另一方向的档不同也使用**同一个**不交子族。

总容量至多 $O_\delta(U T\log(2s))$，先取期望再除以 (4) 即得 (2)。$\square$

<a id="english"></a>

## English proof

Assume each hull contains a base across the slab and at least $\delta k$ selected points above it, with at most $k/(CT)$ per strip. No triangle inside contains $h$ sample points. Use one distribution of groups within strips with expected group visits at most $C_0 r$ per hull and at most $U$ within-group pairs in each outcome. Under (1) and $2sh\le\delta k/8$ the piercing bound is (2).

Retain the points above every chord from strictly earlier to strictly later strips, including the two base endpoints as possible chord ends. At most $2h$ fail per strip. Use the forward window in Section 2 and its horizontal mirror. For eligible $u,z$ in strictly increasing strips, $z\in W_u^+$ and $W_z^+\subset W_u^+$. Each segment from $u$ to the latter window crosses any intervening vertical within the hull. Within one strip the bad ordered pairs of any eligible set $A$ number at most $3h|A|$, by the base triangle for each first point and the highest incoming chord for each second point.

Discard the two ends of the eligible list so both window sizes are comparable to $k$ from below. There are $O_\delta(T)$ dyadic classes in each direction. Discard strips where a class changes, at total cost $O_\delta(k/C)$ by monotonicity between strips. The two classes jointly take only $O_\delta(T)$ values. Group visits add over these types. Hence some type satisfies (3). Let $i,j,l$ be its first, median and last strip. Orient the axis so $j-i\le l-j$. Round $j$ up to the next multiple of $b$, the largest power of two at most $l-j$, allowing equality. Cut just after that strip. The last point $z$ lies beyond the cut and at least $a/3$ points through the median strip lie within $3b$ strips before it.

Convexity of the reciprocal applied to the number of occupied groups yields (4) after subtracting the bad pairs. For each orientation, scale and cut take a maximum disjoint family of intercepts. At one scale and orientation each pair can serve only a bounded number of cuts. For one cut and one forward class $[J,2J)$ the windows containing the second point cover at most $4J$ positions in angular order. Their subwindows at $z$ have size at least $J$ and are disjoint by the crossing property. Summing over forward classes and scales, then taking expectations, proves (2) by interval piercing.
