# 1239　同一中心的双向径向余量把平面弱网费用降到近线性

2026-12-24 UTC · 手册第 2 问 · [任意原点的距离档](369_uniform_control_of_distance_bins_about_every_origin.md#main) · [截平面](277_slicing_spatial_weak_nets_by_a_plane.md#product) · [English proof](#english)

<a id="main"></a>

## 1　不知道中心也可预取网

取平面上的 $n$ 个标号，允许重合。给定 $0<k\le n$ 和 $0<\sigma\le1/2$，写 $r=n/k$，$E(r)=\exp(\sqrt{\log(2r)})$。

**定理 1。** 可以预取至多
$$
              C r\,\sigma^{-1}\log(2/\sigma)\, E(r)^C              \tag{1}
$$
个点，命中下列全部凸集 $D$。存在一个点 $z$ 和至少 $k$ 个标号 $q$，使
$$
       q-\sigma(q-z),\quad q+\sigma(q-z)\ \in D.                    \tag{2}
$$
$z$ 可以因 $D$ 而异，可以在 $D$ 外。网不需要知道它。

**证明。** $k<16$ 取全表。否则固定一个非恒定仿射坐标 $u$，用 [369 定理 1](369_uniform_control_of_distance_bins_about_every_origin.md#main)，门槛 $K=\lfloor k/8\rfloor$，外部参数取 $16r$。此网若尚未命中 $D$，以事后给出的 $u(z)$ 为原点，满足 (2) 的项中仍有至少 $3k/4$ 项，占据至多 $E(r)^{O(1)}$ 个带符号的二进档，零值单列。这里用到 (2) 蕴含 $q\in D$。

每个非零档按倍率 $1+\sigma/4$ 细分。因此能留下至少 $c k\sigma/E(r)^{C_0}$ 项，或都在同一直线上，或反射并平移 $u$ 后有
$$
            u(z)=0,\qquad d\le u(q)\le d(1+\sigma/4)
$$
且 $d>0$。每一条 (2) 的线段都横跨这两条边线，因为 $(1-\sigma)(1+\sigma/4)\le1$。在每条边线上，把这些线段的交点沿线取两个极端。至多四个极端的凸包在 $D$ 内，包含全部留下的 $q$。零值情形沿直线取两端即可。

四点凸包至多分成两个闭三角形，允许退化。因此只须再预取门槛 $c k\sigma/(2E(r)^{C_0})$ 的三角形强网。有限 VC 维的强网界给出 (1)，已吸收 $\log(2r)$。$\square$

<a id="segment"></a>

## 2　若运动平行

若 (2) 改为各 $q$ 可沿一条固定但未知的平行方向移动，而只保证绝对长度，则不能直接套用 (1) 中的无量纲参数。这里真正用到的是沿同一束直线的相对余量。以下稍强的版本仍成立。

**推论 2。** 对每个有资格的 $q$，可把 (2) 的两端分别改为 $q-\sigma_q^-(q-z)$ 和 $q+\sigma_q^+(q-z)$，其中 $\sigma_q^\pm\ge\sigma$。也可对每个 $D$ 取任意仿射坐标系来陈述 (2)。第一点由线段包含，第二点由仿射组合不依赖坐标系。取网时仍只需一个预定坐标 $u$。

<a id="english"></a>

## English proof

Let $n$ planar labels be given, with repetitions allowed. Put $r=n/k$ for $0<k\le n$ and $E(r)=\exp(\sqrt{\log(2r)})$. For $0<\sigma\le1/2$ one can choose
$$
            O\big(r\sigma^{-1}\log(2/\sigma) E(r)^C\big)
$$
points hitting every convex set $D$ for which at least $k$ labels $q$ satisfy
$q-\sigma(q-z),q+\sigma(q-z)\in D$ for a common center $z$. The center need not belong to $D$ and need not be given in advance.

Take all labels if $k<16$. Otherwise apply [369, Theorem 1](369_uniform_control_of_distance_bins_about_every_origin.md#main) to one fixed nonconstant affine coordinate $u$ at threshold $\lfloor k/8\rfloor$ with external parameter $16r$. Every qualifying label belongs to $D$. If the first net misses $D$, at least $3k/4$ qualifying labels lie in $E(r)^{O(1)}$ signed dyadic bins about $u(z)$, including a separate zero class. Split the nonzero bins geometrically at ratio $1+\sigma/4$. Some class contains at least $c k\sigma E(r)^{-C_0}$ qualifying labels. A zero class lies in a segment in $D$. Otherwise translate and possibly reflect $u$ so that $u(z)=0$ and all retained coordinates belong to $[d,(1+\sigma/4)d]$, $d>0$. Every permitted segment crosses both boundary lines of the strip. The two extreme intersections on each line span a quadrilateral, possibly degenerate, contained in $D$ and covering the retained labels. One of two closed triangles in it covers at least half these labels. Add a strong net for triangles at this threshold, including degenerate triangles. The finite VC dimension bound gives the stated cost. Longer permitted segments on either side work by inclusion. The radial condition is affine invariant. $\square$
