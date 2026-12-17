# 445　从原边拐一次可达的间隙，只封固定比例仍可能超二次

2026-12-18 · [English proof](#english) · [逐窗净空](444_relative_clearance_above_many_parallel_floor_segments.md#main) · [原边上的直接可见性](163_visible_edge_walls_and_segment_envelopes.md#model) · [穿过通道](268_cuttings_from_the_channels_met_by_input_edges.md#first)

<a id="main"></a>

## 1　对四面体的额外要求

在大四面体内取三维零冲突分割。允许悬挂节点和任意附加顶点。对原边 $e$ 的一个开子段，取不平行于它的方向 $v$，在两者张成的平面 $P$ 中用坐标
$$
                     p=e(x)+zv
$$
表示，$x$ 是原边的仿射参数。在这段横区间内取一根竖线，考察两个相邻真实障碍之间的有界开间隙。要求障碍是横截的输入三角形内点。

称这个间隙可达，若对其中每一点，都能从该段原边出发，先沿 $v$ 或 $-v$，再走一段直线到达。路径留在该横区间内，除起点外不遇任何输入。两段中允许一段退化。**只看真实输入**，不把先前辅助墙当作障碍。

给定 $0<c\le1$，额外要求在几乎每根竖线上，每个这样的可达间隙都至少有 $c$ 比例的长度落在输出四面体的边界并里。可以用任意多个互不相邻的小段，位置任选。

**定理 1。** 固定正整数 $k$。任给 $h\ge1$、充分大的 $b$ 和 $0<c\le1$，存在 $n=\Theta_k(hb)$ 张一般位置三角形，真实三重交数为零，满足

1. 有 $O_k(n^2)$ 个四面体的零冲突分割。
2. 若还要满足上述长度要求，总共最多用 $k$ 个方向，每条边最多在 $h$ 个内点换向，则需要
$$
                         \Omega_k(n^2\alpha(b))
$$
个四面体。方向和换向点可依赖完整输入。常数与 $c$ 无关，构造可依赖 $c$。

即使取 $h=1$、只关心一个公共方向，允许比例随规模趋零也没有统一二次保证。这里计的是输出四面体，允许不同窗口共用同一张面。

<a id="charge"></a>

## 2　在一张平面内给面片计数

用 [444](444_relative_clearance_above_many_parallel_floor_segments.md#three) 参数 $c/2$ 的表。在每窗中用略小的闭区间 $J$ 包住全部取样点及其小开邻域。记下方直段为 $B$，上方下包络为 $u$。假设 $J$ 上的开带 $B<z<u$ 为所查可达间隙，上下支撑由横截 $P$ 的真实三角形给出，相应截段都延伸到 $J$ 两端以外。设共有 $w$ 个窗口、$q$ 个取样邻域。

取 $P$ 指定一侧的四面体中平放在 $P$ 上的三角面。面开内部两两不交。事实上同侧两只四面体若在面内覆盖同一小圆盘，稍向内移就有共同内点。除有限条非共面交线及低维面外，四面体边界并落在 $P$ 上的点都由这些同侧面覆盖。这是因为在一般面点沿所取一侧逼近，分割有限且覆盖该侧。因此几乎每根竖线上的长度可只看这批三角面。

每个取样邻域内选一个一般横标，要求长度条件成立，避开顶点、竖边及上下支撑的换线。必有一张面，在该列的开带中覆盖了高于 $B+(c/2)(u-B)$ 的内部点。其开面不能碰到横截输入的相对内点，否则真三角形的一侧进入四面体内部。故该开面限制在 $J$ 的开竖条中后，因凸而连通，整块都在开带内。于是该列面片的上沿是一条非竖直边，取值在
$$
                         [B+(c/2)(u-B),u]
$$
内。把该列记给这条边。

一条边若没有横跨整个 $J$，它的一个投影端点就在 $J$ 内。因窗口分开，每边至多在两个窗口有这样一笔费用，每窗至多收两个横标，由 444 式 (2) 得到。

在同一 $J$ 上，横跨全窗且收到过费用的上沿，在开窗内上下次序不变。否则两条上沿相交，两张三角面在交点的下方有公共内部。它们在全窗上都不高于 $u$，故对记给这些边的所有横标，都可改用最高一条。再按 444 式 (2)，**全部跨窗边合计**在本窗至多收两个横标。以 $F$ 记所用同侧面数，得到
$$
                            q\le 12F+2w.                         \tag{1}
$$
这里不按每个窗口重新数所有横跨的边。

<a id="space"></a>

## 3　用三角形给出这些间隙

先固定方向为 $z$ 轴。取 $b$ 条上方线段的 444 构造，放在 $(x,z)$ 平面，所有上段从 $z=0$ 出发。在每窗内另放一条水平底边，横区间严格包含 $J$ 且严格含于原窗。保留底边左侧的一小段空位。各窗口中有 $u>B>0$。支撑直线可取无三线共点。水平底边可以轻微倾斜，全部有限严格关系不变。每份表有
$$
                  w=O(b),\qquad q=\Omega(b\alpha(b)).
$$
常数独立于 $c$，因为 444 只按比例调整实数间距。

将每条线段作三角形在 $y=0$ 上的底边，第三点取在 $y=1$，投影到 $(x,z)$ 为底边中点。正的充分小 $y$ 上，截段是略缩短的原段。所有取样邻域、$J$ 及左空位都可预先选在离支撑端点有正距离处。于是小范围内同时保留所需的在场名单和间距。

在 $z=-1$ 放 $A=hb$ 条沿 $x$ 的参考长边，取互异的上述小正 $y_i$，各作一张很窄的水平三角形，横向互不接触。每条长边横跨 $2h$ 份沿 $x$ 平移、严格分开的表，每份各有专属的开横区间。取 $P_i=\{y=y_i\}$。在每窗底边左侧的空位取 $x_0$。由参考边先竖直到达 $B(x_0)$ 的仿射延长线上方、$u(x_0)$ 下方的一点。这条路畅通。再向 $J$ 中任一间隙内点连线，仍在 $B$ 的仿射延长线上方和凹的 $u$ 下方。两段都留在专属横区间中。这证明一次转向可达，横坐标甚至单调。正下方的底边挡住了从目标列直接上来的路径。

<a id="directions"></a>

## 4　同时容许几种方向

上述证据在参考方向附近以及输入顶点的充分小扰动下保持。具体地，用 $e(x)+zv$ 的坐标跟踪截段。所有相关面横截，窗口留有空白，端点与取样点有间距。可先把取样邻域缩小到闭包仍满足严格三点比较的程度。第一段路径所在列可以固定，第二段只用上包络的凹性和仿射底边。第一段离开自身原边时与其支撑横截。其他参考三角形有正间隔。故可取同一个方向开邻域，适用于有限多个参考边和窗口。

取 $2k+1$ 根单位向量作为不同副本的竖轴，任意三根线性无关。存在 $\rho>0$，每个单位方向至多与两根轴的内积绝对值小于 $\rho$。这是对每个三元组在单位球面上取最大绝对内积的正最小值，再对有限个三元组取小。每份沿本轴压扁充分多。凡绝对内积至少 $\rho$ 的方向，逆变换后作为无向直线都在上述开邻域中。仿射变换保持列内长度比例和两段路径。将各份放入互相分离的盒内。所用 $k$ 个方向必同时适合其中一份。取稍有余量的压扁程度，可在紧方向集上一致扰动。

在这份内，每条参考边至少有 $h$ 份表的专属区间内部没有换向点。对同一边、同一方向的这些表一起用 (1)。不同参考边可扰动为两两异面，故不会得到同一个 $P$。同一边至多使同一平面计 $k$ 次。每只四面体只有四个面，遂得
$$
                   \Omega_k(A h b\alpha(b))=\Omega_k(n^2\alpha(b)).
$$

最后，分开各盒，在每盒内先用水平面把参考三角形都隔在下部。上部只在各表自己的横区间内启用该表的全部支撑。每区内起初没有三张支撑共点，因它们是平面直线的平行延伸。下部的参考三角形可先逐一微移到不同高度，保持所有下界条件。各有界闭区域内无三支撑共点是开条件，可再取一般位置。用整张支撑面作排列并取锥，每区有 $r$ 个支撑时费用 $O(1+r^2)$，因为在各平面内的截线没有内部交点。各份合计 $O_k(1+A^2+hb^2)=O_k(n^2)$。这些固定盒的外部可用常数个平面处理。$\square$

**适用范围。** [247](247_relative_clearance_along_input_edges.md#walls) 只从原边直接出发。[268](268_cuttings_from_the_channels_met_by_input_edges.md#first) 在真截段端点处竖切，只选开内部被原边穿过的凸通道。本构造底边两端的竖切封住上方的间隙，原边不穿过它。定理 1 没有排除在这类较小通道上做相对近似，更没有给无额外规则的手册第 7 问提供反例。

<a id="english"></a>

## English proof

### 1. A fractional wall condition

Consider a zero-conflict partition of a large tetrahedron into tetrahedra, with extra vertices and nonconforming interfaces permitted. On an open part of an original edge $e$ take a nonparallel direction $v$. In the plane they span use coordinates $p=e(x)+zv$ with $x$ affine on the edge. In each column consider a bounded open gap between consecutive transverse input hits in triangle interiors. Call it accessible if every point of it can be reached from this part of $e$ by first moving parallel to $v$ in either sense, then along a straight segment. Stay in the given open range of $x$ and meet no input except at the start. Either step may degenerate. Only real obstacles count.

Fix $0<c\le1$. Require, in almost every column, that the union of output boundaries cover at least fraction $c$ of the length of each accessible gap. The covered parts may be arbitrarily scattered.

**Theorem 1.** Fix a positive integer $k$. For $h\ge1$, sufficiently large $b$ and any $0<c\le1$ there are $n=\Theta_k(hb)$ triangles in general position with no triple intersection admitting a zero-conflict partition of size $O_k(n^2)$. Under the extra condition, allowing at most $k$ directions in all and at most $h$ changes per edge, a partition needs
$$
                          \Omega_k(n^2\alpha(b))
$$
tetrahedra. The choices may depend on the input. The constants are independent of $c$, while the coordinates may depend on it.

### 2. Charging facets without double counting across windows

Use the tests of [444](444_relative_clearance_above_many_parallel_floor_segments.md#three) for $c/2$. In each window take a smaller closed interval $J$ around the test neighborhoods. Write $B$ for the line of the floor, $u$ for the upper envelope boundary given by the minimum of the active lines. Assume the open band between them over $J$ consists of the required accessible gaps. Its defining sections of transverse input triangles extend beyond both ends of $J$. Let $w$ count the windows and $q$ the test neighborhoods.

Take triangular output facets lying in the section plane $P$, incident to tetrahedra on one specified side. Their relative interiors are disjoint, since two tetrahedra on that side above the same open disk would overlap. Apart from finitely many lines and lower-dimensional pieces, these facets cover the part of the output boundaries in $P$. To see this, approach a generic point of a coplanar facet from the specified side and use finiteness and coverage. Therefore these facets suffice for measuring covered lengths in almost every column.

Choose a generic abscissa in each test neighborhood, avoiding vertical edges, vertices and switches, with the length condition in force. A facet interior meets the gap above $B+(c/2)(u-B)$ there. No facet interior in $P$ can meet the relative interior of a transverse input triangle, since part of the triangle would enter the open tetrahedron. The open facet clipped to the open strip of $J$ is convex and connected, so all of that clipped set lies in the open band. Its upper edge at the chosen column is nonvertical and has value in $[B+(c/2)(u-B),u]$. Charge the test to this edge.

A charged edge failing to span $J$ has a projected endpoint in $J$. Each edge does this in at most two windows and receives at most two tests per such window by (2) of 444. The charged upper edges spanning a whole window have a fixed vertical order there. A crossing would give overlapping facet interiors just below it. All stay at or below $u$, so the highest of them satisfies the test inequality at every column charged to any of them. Together they receive at most two tests in that window. With $F$ facets this gives
$$
                              q\le12F+2w.                        \tag{1}
$$

### 3. Realization by triangles

First take the vertical direction. In $(x,z)$ use the construction of 444 with $b$ upper segments starting on $z=0$. In each window add a horizontal floor segment with projection strictly containing $J$ and strictly inside the window, leaving room to its left. We have $u>B>0$. Make the supporting lines free of triple concurrences, tilting floors slightly if necessary. Each copy has $w=O(b)$ and $q=\Omega(b\alpha(b))$, uniformly in $c$.

Use each segment in $y=0$ as the base of a triangle whose third vertex at $y=1$ projects to the segment midpoint. At sufficiently small positive $y$, the segments are slightly shortened. All tests, the intervals $J$ and some space to the left of each floor can be chosen with margins to the relevant endpoints. At $z=-1$ use $A=hb$ long reference edges parallel to $x$ at different such $y_i$, each bounding a thin horizontal triangle with disjoint transverse extent. The edges run across $2h$ translated copies of the table in strictly separated open horizontal ranges.

In $P_i=\{y=y_i\}$, choose $x_0$ in the free space just left of the floor within its window. Go vertically up from the reference edge to a point above the affine extension $B(x_0)$ and below $u(x_0)$. The column is clear. The segment from there to any gap point over $J$ stays above the floor line and below the concave $u$. Both steps stay in the assigned range, even with nondecreasing $x$. The floor blocks direct ascent in the target column.

### 4. Direction choices and the unrestricted partition

These witnesses persist in an open neighborhood of the vertical direction and under small perturbations of the vertices. In the coordinates $e(x)+zv$, the sections are transverse, the windows have margins, and even the closures of the shrunken test neighborhoods have strict chord comparisons. The first leg uses a fixed free column, leaving the reference triangle transversely. The second leg uses only concavity and the affine floor. All other reference triangles have positive separation. Take a common neighborhood for the finitely many windows and edges.

Use $2k+1$ copies with unit vertical axes any three of which are linearly independent. There is a $\rho>0$ such that each unit direction has absolute inner product below $\rho$ with at most two axes. Minimize the largest absolute inner product for each triple on the unit sphere and take the least of those positive minima. Compress each copy sufficiently along its axis. Every direction with absolute inner product at least $\rho$ then pulls back into the designated neighborhood as an unoriented direction. Affine maps preserve both the path condition and the length ratios in each column. Put the copies in disjoint boxes. One copy works for all chosen directions. Slack in compression permits uniform perturbation on the compact sets of directions.

For each reference edge in this copy at least $h$ tables have no direction change inside the assigned interval. Apply (1) jointly to all such tables for each edge and direction. Perturb reference lines to be pairwise skew so different edges cannot produce the same section plane. A plane is counted at most $k$ times for one edge. Each tetrahedron has four facets. This yields $\Omega_k(Ahb\alpha(b))$ tetrahedra.

For the unrestricted partition separate the boxes and split each horizontally above its reference triangles and below all the other triangles. In the upper part use a separate slab for each table. The supporting planes there are parallel extensions of planar lines with no three concurrent. The reference triangles below may first be moved to slightly distinct horizontal levels. Absence of a common point of three supports in each assigned bounded closed region persists under small perturbations, giving general position simultaneously with the lower bound. Use whole support planes within the regions. With $r$ planes the clipped arrangement and coning cost $O(1+r^2)$ since the section lines on each plane have no interior crossings. A constant number of planes handles the exterior of the boxes. The cost is $O_k(1+A^2+hb^2)=O_k(n^2)$. $\square$

[247](247_relative_clearance_along_input_edges.md#walls) addresses direct clearance. [268](268_cuttings_from_the_channels_met_by_input_edges.md#first) cuts vertically at true section endpoints and selects only convex channels intersected in their interiors by the edge. The cuts at the floor endpoints isolate the present upper gap from the edge. Theorem 1 leaves that restricted case and unrestricted Handbook Problem 7 open.
