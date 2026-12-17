# 343　实际墙图只用对向的两个邻点就够

2026-12-17 · [English proof](#english) · [双侧重心插值](335_simultaneous_interpolation_in_actual_vertical_gaps.md#main) · [真面的扇区](337_the_intrinsic_surface_of_actual_triangle_intersections.md#glue) · [独立切口](340_independent_cuts_on_the_two_endpoint_surfaces.md#main)

<a id="main"></a>

## 1　从三点支撑改成一条直线

使用 [335](335_simultaneous_interpolation_in_actual_vertical_gaps.md#main) 的一般位置、完整 $D_C$、共同格边分点及两端配对。每个格只留原格边，不加内部点和对角线。各图册内部顶点 $p$ 的格边邻点中，取所有满足 $p\in(x,y)$ 的对向点对 $x,y$，记为 $\mathcal D(p)$。定义
$$
       T_{p;xy}(a)=
       \frac{|p-y|a(x)+|p-x|a(y)}{|x-y|}.
$$

**定理 1。** 各自固定 335 的原边界和至多 $O(n+1)$ 个内部点，取原上、下端值。其余内部点可以独立解
$$
       a(p)=\max_{xy\in\mathcal D_+(p)} T_{p;xy}(a),\qquad
       b(p)=\min_{xy\in\mathcal D_-(p)} T_{p;xy}(b).             \tag{1}
$$
每式有唯一解。每个原格角上的两份解满足 $l_C\le b\le a\le u_C$。还可将各个原格的 $a$ 顶点值延成凹面，$b$ 顶点值延成凸面，仍在全格有序，在本侧图册连续。两端之间总共只需线性于格边总数的四面体。每个非固定内点均有一条经过它的短直线，延拓高度沿这条线仿射。

式 (1) 没有要求和 335 中允许全部重心组合的解相同。这里使用实际墙图在原边附近的延伸。对任意三角剖分，内部星形邻域可以没有一对相反射线。

<a id="diameter"></a>

## 2　为什么对向点对能看见障碍

在上图册沿用 $U(p)=u_C(p)$ 与 $I(p)=\max_{C\ni p}l_C(p)$。每个内点的扇区覆盖一圈，由通过投影点的至多两条竖直墙支撑线分开。格为凸多边形，每个扇区角度不超过 $\pi$。若只有一条支撑线，就是一对相反方向。若有两条，至少使用三条射线，或使用一对相反射线。仅用两条不相反射线会有一角超过 $\pi$。所以 $\mathcal D_+(p)$ 非空。一般位置下每点最多两对。下图亦然。

由原上端局部凹，(1) 的最大算子 $F$ 满足 $F_p(U)\le U(p)$。证明
$$
                              F_p(I)\ge I(p).                    \tag{2}
$$
在非固定内点取 $h=I(p)<U(p)$。若高度由外框下端达到，外框下界在整个投影上凸且处处不高于各格下端，任意相反小边上的两个邻点就给出 (2)。这包括没有加竖直墙的外框折线。若有一张输入真面的相对内部在该空间点达到 $h$，它含整张投影小圆盘。取任意一对相反格边。沿每条短射线，该真面的仿射高度被至少一个入射格的下界支配，与 [335 §3](335_simultaneous_interpolation_in_actual_vertical_gaps.md#obstacle) 的开格比较相同。$I$ 在小边上的线性插值又支配该格的凸下界。两侧取等距点平均，再由小边的线性插值得 (2)。

余下的情形中，$h$ 由一条真边 $e$ 的内部给出，没有任何完整贯穿真面在该点取此高度。原顶点早已固定。由一般位置，其余真面不能也以另一条原边经过此空间点。需证明 $e$ 的两侧投影射线在本张上图册中都是格边。

取 $h<z<U(p)$。在竖线上 $(h,U(p))$ 内没有任何真面，包括只到其边为止的真面。否则从那张真面的内部逼近，在这圈扇区中至少有一个格的下端更高，与 $h=I(p)$ 矛盾。故沿 $e$ 上足够近的两段，从原边高度直至 $z$ 没有其他真面截断。这由其余有限张真面为闭集并且在 $h$ 处也缺席得到。除去 $p$ 后这两小段的投影也不遇其他竖直墙支撑线。按 [166 §2](166_three_stage_cutting_with_ordered_vertical_gaps.md#scheme)，在处理 $e$ 时，$P_e$ 上从 $e$ 向 $z$ 的相邻开带必在所加墙内。其他墙无论先后，都不截掉这两段。取 335 的高度 $z$ 水平小截面，正看到这两条相反格边。沿真面所在一侧作前段的比较即得 (2)。下图把高度翻转。

<a id="order"></a>

## 3　两端仍有序

用 (2) 和反向障碍估计从 $U,L$ 同时单调迭代。和 [335 §4](335_simultaneous_interpolation_in_actual_vertical_gaps.md#joint) 一样，若同一格角任一端固定，或开间隔内有另一真面，两端次序由各自的障碍界保证。否则两圈在中间高度的截面有完全相同的格及小边，故对向点对逐一对应。小边格角的上轮次序推出下一轮次序。取极限得 (1)。逐点比较两份解的最大差，沿取等的对向点对传播，选一般线性函数最大的并列点便得唯一性。也可用 335 的两份线性规划，只需列出每点至多两条插值不等式。

同一格的任一整条直边上，$a$ 在每个分点不低于两邻点的弦。非固定点由 (1)，固定点由原上端凹且邻点不高于原上端。故边上插值凹。逐格取所有抬高点的上壳，边上值不变。$b$ 同理取下壳。任何位置用同一组多边形顶点重心权重，$b$ 的加权平均不超过 $a$ 的，两个壳自然有序。总费用和直线上的取等由 [340](340_independent_cuts_on_the_two_endpoint_surfaces.md#main) 的取壳及取锥论证得到。$\square$

<a id="line"></a>

## 4　格边可以更少标记

若一个内部点只有两条相反格边射线且不固定，它在 (1) 必取等。沿整段这样的连续分点都可略去并在最后内插，等式和不等式都只涉及两端的线性插值。若有三条射线，沿直通一对也必取等。四条射线时至少有一对取等。存在一个选择，把每个非固定内点指定给一条直通线，在线上此处没有高度折点。直通线可以在遇到别的指定方向时终止。这不保证终止关系无圈，也不保证这些线与原屋面折线的总交点数线性。

<a id="english"></a>

## English proof

**Theorem.** In general position use the full polygons $D_C$ of [335](335_simultaneous_interpolation_in_actual_vertical_gaps.md#main), with synchronized sides and no triangulation diagonals or interior Steiner points. At an interior vertex let $\mathcal D(p)$ consist of pairs of side neighbors $x,y$ with $p\in(x,y)$, and $T_{p;xy}$ denote linear interpolation at $p$. Fix the boundary values and the $O(1+n)$ extra interior points of 335. The remaining equations
$$
       a(p)=\max_{xy\in\mathcal D_+(p)} T_{p;xy}(a),\qquad
       b(p)=\min_{xy\in\mathcal D_-(p)} T_{p;xy}(b)
$$
have unique solutions on the respective endpoint surfaces. Each vertex copy satisfies $l_C\le b\le a\le u_C$. There are continuous extensions on the respective atlases, concave for $a$ and convex for $b$ within each polygon, preserving the order. Each free interior vertex has a short straight segment through it along which the corresponding extension is affine. The middle layer costs linearly many tetrahedra in the side count. The solution need not coincide with that for all barycentric combinations in 335.

**Visible diameters.** A full turn around an interior vertex has convex sectors bounded by rays on at most two wall lines. Thus at least one and at most two opposite pairs occur. Two nonopposite rays alone would leave an angle greater than $\pi$. Let $F$ be the upper maximum operator. As in 335 put $U=u_C$ and $I(p)=\max_{C\ni p}l_C(p)$. Local concavity gives $F_p(U)\le U(p)$. We claim $F_p(I)\ge I(p)$ at every free interior point.

Write $h=I(p)<U(p)$. If the frame floor attains $h$, it is convex on the projected frame and lies below every cell floor, so any opposite pair works even at an uncut frame crease. If an input sheet reaches the spatial point at height $h$ in its relative interior, take any opposite pair. Along each sufficiently short ray some incident cell has its floor at least the affine height of this sheet. Indeed it cannot enter a cell's open gap, and one may approach the ray from within that sheet. Linear interpolation of $I$ dominates the convex floor of the cell along its side. Average at opposite equidistant points and use linearity on both small edges to obtain the claim.

Otherwise $h$ occurs in the relative interior of an original edge $e$. Original corners were fixed. By general position no other original edge passes through the same spatial point. Fix $h<z<U(p)$. No true sheet meets the open interval $(h,U(p))$ even at its own boundary, since approaching such a sheet from its interior would give a higher incident floor. All other closed sheets are also absent at $h$ in this case. Thus along two sufficiently short portions of $e$ on either side of the point, the segment from $e$ to $z$ remains unobstructed. Off $p$ these portions avoid all other projected wall lines. When $e$ is processed by [166 §2](166_three_stage_cutting_with_ordered_vertical_gaps.md#scheme), both open bands incident to those portions toward $z$ must receive the wall. In the horizontal slice at $z$ from 335 this gives both opposite side rays in the very same upper star. Use the previous comparison approaching along the side covered by the original sheet. This proves the claim. Reverse heights below.

**Ordering and extension.** Iterate from the true endpoints. The two obstacle bounds give monotonicity and ordering at any copy with a fixed endpoint or with a true sheet in the open interval, exactly as in [335 §4](335_simultaneous_interpolation_in_actual_vertical_gaps.md#joint). Otherwise both stars have the same polygons and side subdivisions at a common intermediate height, so the opposite pairs match and preserve order at the next step. Pass to the limit. For uniqueness propagate a positive maximum difference to both neighbors of a maximizing pair and choose the largest tie under a generic linear functional. This is impossible. The linear programs of 335 now use at most two interpolation inequalities per free vertex.

On a straight polygon side each upper value dominates the chord of its two neighbors, by the equation or by the original roof at a fixed point. Hence the interpolated side is concave. The upper hull over each polygon leaves it unchanged. Likewise use the lower hull below. Using the same convex weights at any projected point proves ordering of the hulls. Cone the middle as in [340](340_independent_cuts_on_the_two_endpoint_surfaces.md#main). $\square$

A free vertex with two opposite rays can be suppressed and restored by interpolation. With three rays the unique through line takes equality. With four at least one does. Assigning such lines to the free vertices does not imply acyclicity of their dependencies or a linear bound on roof crossings.
