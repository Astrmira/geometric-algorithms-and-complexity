# 466　一个窗口内的少数面，按真横穿数给出紧界

2026-12-18 · [English proof](#english) · [无横穿时的弦](464_opening_slits_by_different_convex_windows_on_each_triangle.md#shape) · [切开带孔的面](337_the_intrinsic_surface_of_actual_triangle_intersections.md#glue)

<a id="main"></a>

## 1　不用数所有穿窗线段

在凸 $c$ 边形 $U$ 内画有限多条闭直线段，允许两端在边界的整弦、一端在内的段和两端在内的段。取一般位置，端点各异，段内交点均为两段的横穿，边界上的端点不在角上。开面指 $U^\circ$ 去掉全部段后的连通分支。任选 $h$ 张不同开面，计它们的全部边界游走长度 $p$，按小边侧计，桥可用两次。记

* $t$ 为这些游走用到的线段中落入 $U^\circ$ 的原端点数。只要用到一条段的一部分，就计这条段在内部的全部原端点，每点只计一次；
* $j$ 为 $U^\circ$ 内的真横穿数，可以只数两条支撑段都被这些游走用到的横穿。

**定理 1。** 令 $a=c+h+t$，则
$$
                    \boxed{p=O\big(a+\sqrt{a j}\big).}             \tag{1}
$$
当 $t=0$，即使 $U$ 是三角形，这两个量级都不能统一减少。$j$ 可以远小于段数的平方。下文用一次平面凸集覆盖，把不同选中面的费用分开。

<a id="expand"></a>

## 2　把选中面装入互不重叠的三角形组

在全排列中，每个内部自由端点从本段沿直线向前延长到第一次遇到边界、原段或已作的延长段为止，逐端点处理。可以先把画直段的支撑取一般位置。若有额外的支撑共点，在保留原排列的前提下微扰。原横穿的角都是凸角。自由端点的整周角被分成两个平角，延长段停在一条开边上时只增加小于 $\pi$ 的角和一个平角。因此细分后各开面是凸多边形。具体说，每个边界分量按面在左走，转角均非负，不可能有内圈。若仍有不触外边界的连通分支，取其一般线性函数的唯一最高点，所有入射方向在开半圆中，与各角至多平角矛盾。连通平面图上每圈有界面游走总转角为 $2\pi$，故去掉直行点就是凸多边形。

一次延长只在原端点所属开面中走，至多多一片。所选开面细分成 $q\le h+t$ 个凸多边形。取各片的闭包 $F_i$。临时延长所给的直行分点不必另计。每只 $F_i$ 的同一直边上不可能有许多个原横穿，因为横穿处的每个角都严格小于 $\pi$。原边界端点处的相邻角也如此。原内部自由端点处即使成为直行点，额外费用合计只有 $O(t)$。因此
$$
                       p\le O(t)+\sum_i |\partial F_i| ,
$$
右端按去掉直行点后的边数计。

用 [Edelsbrunner、Robison 和 Shen 的凸覆盖定理](https://doi.org/10.1016/0012-365X%2890%2990147-A)，将 $F_i$ 分别放在内点不交的凸多边形 $B_i\subseteq U$ 中，满足
$$
                        \sum_i|\partial B_i|=O(c+q).
$$
为说明接触情形，先把各片向内点缩少许，使闭包两两分离。$q\ge3$ 时原定理给总边数至多 $6q-9$ 的覆盖。$q=1,2$ 时用窗口本身或一条分离线。与 $U$ 相交时，新增角可以计给覆盖多边形的边与 $\partial U$ 的交点，或计给严格在某一覆盖多边形内的 $U$ 的角。前者每边至多两个端点，后者每角只计一次。故仍是 $O(c+q)$。在紧窗口内沿子列令各顶点收敛，去掉重复和直行点。包含关系和内部不重叠都保持，因每片有内部，极限不退化。

<a id="triangle"></a>

## 3　同一角被切掉多次就要有真横穿

把 $B_i$ 各自三角化，得到合计 $b=O(a)$ 只内点不交的三角形。与剖分边共线重叠的 $F_i$ 边合计 $O(b)$，因为每个凸 $F_i$ 在同一直线上至多有一条边。临时延长段沿途不被后画的延长段穿透。即使有后来者到此为止，全部被选片内的临时边侧总数为 $O(t)$。只需查其余由原段支撑的边。每条选一只本组开三角形 $\Delta$，使其内部含该边位于原段上的一段开部。

若原段在 $\Delta$ 内不是整弦，它有一个端点在 $\Delta^\circ$。同一开三角形只负责一个凸片，每条原段在这片至多给一条边。所有这样的指派至多 $t$ 次。对余下每只 $\Delta$，设指派了 $k_\Delta$ 根整弦。按弦两端所处的两条三角形边以及保留 $F_i$ 的一侧分至多六组。端点在角上时可在相邻边中任选一条，使两端所选边不同。

同组的两弦若在开三角形内不相交，则向两条所选边的公共角截下的部分嵌套。保留方向又相同，较松的约束不可能在开三角形内仍支撑 $F_i$ 的一段开边。故每组内两两真横穿。每个横穿只在一只开三角形内，因而
$$
       \sum_\Delta\left(k_\Delta^2/12-k_\Delta/2\right)\le j .
$$
对每只三角形也可写成 $k_\Delta=O(1+\sqrt{j_\Delta})$，其中 $j_\Delta$ 为其内部的上述真横穿数。求和用柯西不等式即得 (1)。$\square$

<a id="sharp"></a>

## 4　整弦的例子

取直角三角形 $x,y\ge0,\ x+y\le1$。在每个尺度 $s=10^{-i}$，$1\le i\le h$，取 $k$ 个互异的 $u\in(1,2)$，画弦
$$
                           y=2s/u-x/u^2 .
$$
它在两轴上的截距分别为 $2su,2s/u$。不同尺度的弦完全分开。相同尺度两弦的截距倒序，所以全部相交。每根弦在点 $(su,s/u)$ 处是严格凸函数 $s^2/x$ 的切线，其他同尺度弦严格在该点下方。故每根都在这组弦的上包络出现。取每组上方、下一组较大尺度弦下方的面，最外组直接取到斜边。每组供给一张有至少 $k$ 条边的不同面。于是
$$
              t=0,\qquad j=h\binom{k}{2},\qquad p\ge hk .
$$
取 $k=1$ 给线性项，令 $k$ 增长给根号项。这个紧例只针对窗口中的面边数，不直接给出三维分割下界。

<a id="english"></a>

## English proof

In a convex $c$-gon $U$ draw straight segments in general position, allowing endpoints on the boundary. Take $h$ open faces. Count their edge sides, including both sides of bridges when used, by $p$. Among the segments used even in part by these walks, let $t$ count original endpoints in the open window and $j$ count pair crossings in that window. Then for $a=c+h+t$,
$$
                        p=O(a+\sqrt{a j}).
$$

Extend each interior free end straight ahead until it first hits the window boundary, a segment or an earlier extension. Generic perturbation preserving the original arrangement avoids incidental degeneracies of supports. Each sector now has angle at most $\pi$. In particular no graph component misses the outer boundary, since at its unique highest point for a generic functional the incident rays would lie in an open semicircle. Each bounded face walk of this connected plane graph has total turn $2\pi$ and turns only one way, so it bounds a convex polygon. Only ends originally in the selected faces send extensions into them. This gives $q\le h+t$ convex pieces $F_i$, taken closed. An original crossing or a segment end on the window boundary has strictly convex incident sectors. Thus on counting sides without straight subdivisions, $p\le\sum_i|\partial F_i|+O(t)$.

Enclose the pieces in convex polygons $B_i\subseteq U$ with disjoint interiors and $O(c+q)$ sides altogether. Indeed, shrink the pieces slightly about interior points and apply [Edelsbrunner, Robison and Shen](https://doi.org/10.1016/0012-365X%2890%2990147-A) to these disjoint compact sets. Their theorem gives at most $6q-9$ sides for $q\ge3$. Use a separating line or the window itself for smaller positive $q$. Clip to the window. Each covering edge contributes at most two endpoints of intersection with the window, and each window vertex strictly inside a covering polygon is charged only once. Take convergent subsequences of the resulting vertices as the shrinkage vanishes. The full-dimensional limits contain the original pieces and still have disjoint interiors.

Triangulate the enclosures separately, giving $b=O(a)$ triangles. Sides of the corresponding $F_i$ overlapping a triangulation edge cost $O(b)$ by convexity. Temporary extensions cost $O(t)$ since each new one ends at its first obstacle. For every other side supported by an original segment, choose an open triangle of its enclosure meeting an open part on that segment. A segment failing to span the chosen triangle has an endpoint inside it. This costs at most $t$ in total, since each open triangle serves a single convex piece and a segment supports at most one of its sides.

At a triangle $\Delta$ group the $k_\Delta$ remaining chords by the two triangle sides where they end and the half-plane containing the selected piece. Use the common corner of the two sides to distinguish the half-planes. At a vertex choose incident sides so that the two chosen sides are different. In each of the at most six groups the chords cross pairwise in the open triangle. Otherwise the parts cut off toward the common corner would be nested, and the weaker constraint could not support an open side there. Hence $k_\Delta^2/12-k_\Delta/2\le j_\Delta$ for the relevant crossings in that triangle. The open triangles are disjoint, so summation and Cauchy–Schwarz prove the bound.

For sharpness take the triangle $x,y\ge0$, $x+y\le1$. For each $s=10^{-i}$, $1\le i\le h$, use $k$ chords $y=2s/u-x/u^2$ with distinct $1<u<2$. Intercepts $2su,2s/u$ are oppositely ordered within a scale and separated between scales. These are tangents to $s^2/x$ at $(su,s/u)$, so each appears on the upper envelope of its group. The face just above each group and below all larger scales has at least $k$ sides. Thus $t=0$, $j=h\binom{k}{2}$ and $p\ge hk$. This concerns planar face complexity only.
