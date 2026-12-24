# 1240　把锚点单形的一条弦送到截平面上

2026-12-24 UTC · 手册第 2 问 · [删行与单形](277_slicing_spatial_weak_nets_by_a_plane.md#product) · [双向径向余量](1239_an_almost_linear_planar_net_when_every_selected_label_can_move_toward_and_away_from_one_center.md#main) · [English proof](#english)

<a id="main"></a>

## 1　射线上的精确倍率

在三维取平面 $H=\{x=0\}$。对于 $a=(-\alpha,u)$ 和 $b=(\beta,v)$，$\alpha,\beta>0$，写 $p(a,b)=[a,b]\cap H$，在平面坐标下即 $(\beta u+\alpha v)/(\alpha+\beta)$。

**引理 1。** 设 $a$ 在左侧闭单形 $T$ 内。若 $a$ 到 $H$ 的高度 $\alpha$ 与每个顶点的高度之差的绝对值至少为 $h>0$，则存在同一个 $z\in H$，对每个 $b$ 及 $q=p(a,b)$，投影 $p(T,b)$ 包含
$$
   q-\frac{h\beta}{\alpha(\alpha-h+\beta)}(q-z),\qquad
   q+\frac{h\beta}{\alpha(\alpha+h+\beta)}(q-z).                    \tag{1}
$$
特别地 $h<\alpha$。

**证明。** 将 $a$ 的重心表示按高度低于和高于 $\alpha$ 分作两组。两组均有正权。两组各自的重心连成的线段过 $a$，其高度区间包含 $[\alpha-h,\alpha+h]$。直线延长与 $H$ 交于 $z$，在此坐标下可写作 $a(t)=(-t,z+t w)$。于是
$$
                p(a(t),b)-z=\frac{t}{t+\beta}(v-z+\beta w).
$$
代入 $t=\alpha,\alpha\pm h$ 即得 (1)，也包括 $q=z$。$\square$

<a id="spread"></a>

## 2　只要两侧都分到常数个有间隔的高度组

取任意给定的三维 $n$ 个标号，实门槛 $0<k\le n$，$r=n/k$，$E(r)=\exp(\sqrt{\log(2r)})$。写 $c>0$ 为 [277 第 3 节](277_slicing_spatial_weak_nets_by_a_plane.md#product) 在全表上的保留比例，固定整数 $t>8/c$。

**定理 2。** 预给 $H$、尺度 $L$ 和 $0<\eta\le1/2$。可以预取 $H$ 内的
$$
        O\left(r^2 E(r)^C\,\eta^{-2}\log(2/\eta)\right)             \tag{2}
$$
个点，处理如下全部凸集 $K$。在两侧各有 $t$ 组 $K$ 中的输入标号，每组至少 $k$ 项，高度都在 $[\eta L,L]$ 内，同侧不同组之间的任意两个高度相差至少 $\eta L$。组不必连续，也不必事前给出。

**证明。** 每组恰取 $\lceil k\rceil$ 项，组成两侧的 $A,B$。全表截点均在 $D=K\cap H$ 内。由 277，必要时交换两侧，有左侧的单形 $T$ 含至少 $c|A|$ 个 $A$ 标号，且有 $B'\subseteq B$，$|B'|\ge c|B|$，满足
$$
                      p(T,b)\subseteq D \quad (b\in B').
$$
从 $T$ 中剔除与某顶点高度差小于 $h=\eta L/3$ 的位置，再限制高度在 $[\eta L,L]$。每个顶点至多排除一个组。所余标号至少 $(c-4/t)|A|>c|A|/2$。

两侧均预取门槛 $ck/2$ 的强网，范围为闭单形与至多五个平行闭带的并集之交。允许低维，这些范围有绝对有界的 VC 维。费用各为 $O(r\log(2r))$。其中有一个锚点 $a$ 在所余部分，未必在 $K$ 内。由 (1)，全部 $b\in B'$ 的截点关于同一个 $z$ 有双向相对余量，至少为
$$
           \frac{h\beta}{\alpha(\alpha+h+\beta)}
                       \ \ge\ \frac{\eta^2}{9}.
$$
取每个预选锚点与整个对侧的截点表，按 [1239](1239_an_almost_linear_planar_net_when_every_selected_label_can_move_toward_and_away_from_one_center.md#main) 以 $ck$ 和 $\sigma=\eta^2/9$ 预取平面网。表不足门槛时跳过。它必命中 $D$，总费用为 (2)。交换两侧时反转 $x$ 使用同一证明。$\square$

<a id="local"></a>

## 3　保留实际高度比

若 $T$ 中能保留下高度 $\alpha$ 的锚点，且弦在两边各有至少 $\lambda\alpha$ 的高度余量，而对侧有 $\beta\ge\mu\alpha$，$0<\lambda,\mu\le1$，则 (1) 可直接给 $\sigma=\lambda\mu/3$。仅仅把一侧分成许多倍率分离的组尚不足以使用这一简化。若实际给出弦的那侧远得多，$\mu$ 仍可趋零。两侧的选择由 277 给出，不能事先指定。

<a id="english"></a>

## English proof

Let $H=\{x=0\}$ in three-space. For $a=(-\alpha,u)$ and $b=(\beta,v)$ on strictly opposite sides write $p(a,b)=[a,b]\cap H$. Suppose $a$ belongs to a simplex $T$ strictly on the left, and its altitude differs from every vertex altitude by at least $h>0$. Split a barycentric representation at altitude $\alpha$. Both groups have positive weight. The chord joining their two barycenters contains $a$ and spans all altitudes from $\alpha-h$ to $\alpha+h$. Write its line as $a(t)=(-t,z+t w)$ with $z\in H$. Since
$$
              p(a(t),b)-z=\frac{t}{t+\beta}(v-z+\beta w),
$$
the image of the chord contains the two points in (1), for the same $z$ for all $b$.

Fix the constant $c$ of [277, Section 3](277_slicing_spatial_weak_nets_by_a_plane.md#product) for a full table and an integer $t>8/c$. Let $r=n/k$, $E(r)=\exp(\sqrt{\log(2r)})$. Given $H$, $L>0$ and $0<\eta\le1/2$, the cost (2) suffices to hit all convex $K$ having $t$ groups on each side, each with at least $k$ labels in $K$, with altitudes in $[\eta L,L]$ and with any two altitudes from distinct groups on the same side differing by at least $\eta L$.

Select $\lceil k\rceil$ labels per group. All crossings lie in $D=K\cap H$. After exchanging sides if necessary, 277 gives a simplex $T$ containing a $c$ fraction of the selected left labels and projecting into $D$ from each of a $c$ fraction of the selected right labels. Discard from $T$ points whose altitudes are within strictly less than $h=\eta L/3$ of a vertex altitude and restrict to $[\eta L,L]$. Each vertex removes labels from at most one group. More than a $c/2$ fraction of the selected left labels remain. A strong net at threshold $ck/2$ for simplices intersected with a union of at most five parallel closed slabs thus supplies an anchor $a$. This class has bounded VC dimension even with degenerate simplices. The anchor need not belong to $K$.

For all retained right labels the smaller relative allowance in (1) is at least $\eta^2/9$. For each of the $O(r\log(2r))$ possible anchors on either side apply [1239](1239_an_almost_linear_planar_net_when_every_selected_label_can_move_toward_and_away_from_one_center.md#main) to the table of projections of all opposite labels, at threshold $ck$ and relative allowance $\eta^2/9$. Omit tables below threshold. The union costs (2) and hits $D$. With two-sided altitude slack $\lambda\alpha$ and $\beta\ge\mu\alpha$, $0<\lambda,\mu\le1$, formula (1) gives relative allowance $\lambda\mu/3$. A bound on $\mu$ cannot be inferred from separation on the anchor side alone. $\square$
