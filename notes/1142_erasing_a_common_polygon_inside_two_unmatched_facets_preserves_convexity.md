# 1142　在两张不对齐的面内删去整只小多边形，合并后仍凸

2026-12-24 UTC · [截面的三维拼接](1141_the_convex_hull_of_two_ordered_sections_and_the_laminarity_of_consecutive_prisms.md#facets) · [改配额的费用](1122_local_refinement_at_a_finer_quota_charges_the_inverse_ackermann_factor_only_on_rims.md#local) · [English proof](#english)

<a id="main"></a>

## 1　改在全部人工分面上找可删的截面

下面的引理不要求有竖直方向，也不要求相邻原格共形。设 $\mathcal P$ 是三维紧凸多胞体的有限族，满维且开部不交。取一族闭三角形 $S$。指定若干可用原格 $P$，要求在每一只里，$S$ 的任何三角形的相对边界都不碰**闭** $P$。采用相对于原格的通常一般位置，支撑平面不含格顶点，实交线不碰格棱，三片公共点不在格面上。相对内部指在该对象的仿射包内取内部。

在每只可用原格内按 $S$ 切开，得到凸小格。若三角形碰闭格，则它在闭格中的部分就是整个支撑平面截面。确实截面连通且其中没有三角形的边界，又一般位置排除了在闭格上仅支撑接触。支撑平面虽过格但三角形不接触时，完全不用该平面。

设两可用原格 $P,P'$ 的面 $F,F'$ 在同一平面上有相对开重叠。过重叠部中避开 $S$ 的一点 $y$，在各自面内用 $S$ 的实际截线分割。含 $y$ 的小多边形取闭包，分别为 $D,D'$。若
$$
                 D\subset\operatorname{relint} F,\qquad
                D'\subset\operatorname{relint} F',                 \tag{1}
$$
就把这里的一次邻接列为可删。同一对小格给同一份邻接。

**定理 1。** 凡满足 (1)，就有 $D=D'$。它是紧邻两只小格的完整公共面。以小格为点、可删邻接为边所得的图是森林。任选其中一些边，每个连通分支的小格并都是闭凸多胞体。其支撑面片可从原小格表中取，不新增切平面。对所有合并体求和，面数不超过合并前的总面数。

<a id="equal"></a>

## 2　两边实际截线相同的地方

在整个公共开部内，双方对 $S$ 使用同一套实际截线。在两只开多边形中从 $y$ 向任一平面方向看，若两只闭多边形的退出距离不同，先退出处必仍在另一只的开部。由 (1)，先退出者只能遇到 $S$ 的实际截线。该截线在另一边也出现，矛盾。故距离在每向相同，得 $D=D'$。

在每只原格内，截线间的一块面片从内部稍向内走，所有样本符号不变。该片是唯一紧邻小格的完整面。沿每条边，给出该边的另一支撑必为一张样本片的平面，两岸在它的同侧。这一点用的是 (1) 的**严格**包含。

<a id="induct"></a>

## 3　删去任意子集

先合并沿一张完整面 $D$ 相接的小格 $B_1,B_2$。取 $D$ 各条边对应的共同样本半空间之交 $E$。两只小格都在 $E$ 中，且在公共平面 $\Pi$ 上恰有 $E\cap\Pi=D$。所以从一格到另一格的线段与 $\Pi$ 相遇时必在 $D$ 内。分成两段用凸性，得到并集凸。若线段就在 $\Pi$ 内，直接用 $D$ 的凸性即可。

还要保证后续每一张待删面依然完整。在同一小格上的不同可删面互不相交，连边界也不碰。它们在不同原格面各自的相对内部，同一小格在同一支撑上只有一面。现在归纳保持以下性质。

* 每一分支均凸，每张尚未处理的邻接面在其两侧分支上各是**原样的完整面**，各边的相邻样本支撑仍在，使用相同的内侧。
* 同一分支上全部待删面两两不交。

设沿 $D$ 合并。另一待删面 $F_0$ 在第一只体上与 $D$ 不交，合并后仍有原来的整张面及其邻近的局部边界。确实第二只体与第一只只在 $D$ 接触，两者紧且 $F_0$ 与第二只体严格分离。凸性把这份局部支撑变成全局支撑。若同平面上还有新增面点，把它与 $F_0$ 的相对内点相连，就会在 $F_0$ 边界外任意近处增加面点，与局部不变矛盾。其各边的相邻支撑也因局部不变而仍为支撑。两边带来的其他待删面仍不交，因为两旧体只交在 $D$。这证明归纳步骤。

若有圈，先沿圈删到剩一条边。最后的两个端点已在同一凸体中，却要在同一张完整面两侧各有内点，与支撑性矛盾。等价地，最后一次合并前若两旧体还共用另一张待删面，就已与交集恰为 $D$ 矛盾。故邻接图为森林。边界取自原有面，合并只可能去掉整面或接长同平面部分，面数断言随之成立。$\square$

这给出一个局部判据。检查一张面时可以完全不画对岸格的棱。后文分别估价两岸不能通过 (1) 的点。

<a id="english"></a>

## English proof

In each eligible parent every contacting sample triangle fills its plane section. The actual traces agree in the overlap of two parent facets. Starting at a shared point outside the sample, the first exit from either clipped face cell must hit an actual sample trace if the cell avoids its parent facet boundary. When both do, this proves equality. The common polygon is a complete facet of both adjacent small cells.

The supporting halfspaces of its edges are the same on both sides. Their intersection cuts its plane in precisely the polygon. A segment across the two cells therefore passes through their common facet, proving convexity of the union. Any other designated facet of either cell stays a positive distance from the join. Its local boundary remains unchanged. Convexity preserves the entire supporting facet, since an added coplanar point would extend the facet locally along a segment. The adjacent supports persist as well. Induction allows any subset of the joins. A cycle would require two bodies joined at one such facet to share another, which is impossible. Only old supporting planes remain.
