# 452　在真段端点附近放窄挡片，保护从参考边到尾部的整段延长

2026-12-18 · [English proof](#english) · [通道截短规则](268_cuttings_from_the_channels_met_by_input_edges.md#first) · [通道紧例](450_sharp_relative_clearance_cost_in_crossed_convex_channels.md#fences) · [面片计数](451_a_quadratic_barrier_even_for_fractional_crossed_channel_walls.md#charge)

<a id="main"></a>

## 1　让其他原边都不能直达

给一条输入边 $f$，取包含它的平面 $P_f$。称 $q\in P_f$ 可从 $f$ 直达，若存在 $p\in f$，使开段 $pq$ 不遇**其他标签**的相对内部。允许 $p$ 为端点。若 $q$ 属于 [267](267_inserting_crossings_in_convex_slice_channels.md#setup) 中被 $f$ 穿过的开通道，就可直达，直接用凸性。下文的排除也覆盖这些通道的闭包，理由是构造中的阻挡均可取在真三角形的相对内部并作横截。

**引理 1。** 给 $0<c,\eta<1$ 和充分大整数 $b$。一个有界盒内有 $O(b)$ 张一般位置三角形，没有真实三重交。其中 $b$ 条指定边各有 [451 §2](451_a_quadratic_barrier_even_for_fractional_crossed_channel_walls.md#charge) 的一份表，取样区间总数按每边计为 $\Omega(b\alpha(b))$。存在同一个竖直方向开邻域，各边可独立地从中选方向，令 $P_f$ 由该方向和 $f$ 张成。对指定边 $e$ 的每个所用通道，在它向右离开 $e$ 的投影位置起，直到最后取样区间右端的**每一列开间隙**，没有一点可以从本盒其他原边 $f\ne e$ 在 $P_f$ 中直达。

这些输入有 $O(b^2)$ 个四面体的自由零冲突分割。引理给出的是对先前原边可用位置的限制，与它们实际选择的插入顺序无关。

<a id="slab"></a>

## 2　先把端点分开

在 $(x,z)$ 中用 450 的表，取 $y=0$ 为模板平面。每个带有底边 $B_g$ 和护线 $G_g$。选闭横区间 $K_g$，左端在两根界线的过零点之间，右端稍超过最后一列的取样小区间。两根界线在 $K_g$ 及其邻域内均为真段的内部。每个横标在 $K_g$ 内的其他真段端点都严格位于闭带外，且可令端点横标不等于任何 $K_g$ 的端点。若是本带自己的两根界线，它们的端点横标都在 $K_g$ 外。

用小扰动使全体平面端点横标互异，支撑无三线共点、没有两条平行、过零点互异。令端点横标还避开全部两支撑交点的横标、全部过零点。这些要求和 450 的全部严格条件相容。对各端点横标 $a$ 取很窄的两两分离的闭区间 $J_a$，$a$ 在内部。保持上述避让，并对每个 $g$ 要么 $J_a\cap K_g=\varnothing$，要么 $J_a\subset\operatorname{int} K_g$ 且该端点附近一小段支撑仍严格在带外。所有区间可留余量。

将每根模板真段做成一张支撑平行于 $y$ 轴的三角形在 $y=0$ 的截段。可在 $y=1$ 取一个顶点投影到段中点，在 $y=-1$ 取另两个投影，使两侧在 $y=0$ 穿过指定端点。令横标为 $a$ 的端点对应的侧边为 $f_a$。其投影支撑在 $(x,y)$ 平面写成
$$
                            x=a+\mu_a y .                         \tag{1}
$$
第三条边投影在 $y=-1$ 上。

取 $0<\delta<1/4$ 充分小，使 $|y|\le 3\delta$ 时每条 (1) 都落在 $J_a$ 内部，保有前述分离。取到在整个此薄层内每对带界线仍覆盖相应的 $K_g$ 及其一个邻域。每个 $y$ 截面都是模板的微扰。

<a id="shield"></a>

## 3　每端两张窄挡片

取 $H$ 严格超过所有模板三角形和受保护间隙的高度绝对值。在 $y=\pm\delta$ 这两个平面内，对每个 $a$ 各放一张窄三角形。要求其横投影严格含于 $J_a$，相对内部盖住
$$
 \{(x,y,z): y=\pm\delta,\quad
       |x-(a+\mu_a y)|\le\epsilon_a,\quad |z|\le H\}             \tag{2}
$$
其中 $\epsilon_a>0$ 可任意小。可把三角形在上下方向加长，并令每条边的横坐标差非零。挡片只需盖住这个小矩形。不同 $a$ 的挡片不相交。每个 $J_a$ 上没有两张模板支撑面相交，所以一张挡片也不能产生真实三重交。

如 451，在 $|y|<\delta/4$ 放 $b$ 张窄参考三角形。每张的边 $e_i$ 取为沿 $x$ 横贯模板的长边，位于 $y=y_i$。各张的 $y$ 投影互不相交。参考支撑先取互异、充分靠近零的水平面。可使模板与这些平面的截线横标都避开全部 $J_a$。参考三角形不碰挡片，各 $P_{e_i}=\{y=y_i\}$ 上保留表。取参考边两端在所有 $K_g$ 之外且有正间隔。

<a id="block"></a>

## 4　逐类检查可达性

先让各方向都竖直。固定参考边 $e_i$ 和一带内的待保护点 $q$。其横标在 $K_g$ 中，高度严格在本带两根界线之间。另一原边 $f$ 要直达 $q$，其**投影支撑直线**必须过 $(x(q),y_i)$。

- 其他参考三角形的长边在别的 $y$ 值。对各参考三角形的两条短侧边，投影支撑与 $y=y_i$ 的交点也要避开全部 $K_g$。具体地，把每张参考三角形的第三点取在其长边中部的一侧，使 $y$ 方向厚度比任意两个 $y_j$ 的间隔充分小。于是对 $j\ne i$ 两侧的投影延长线在 $y=y_i$ 处已远离工作区。自己的另外两边只在长边端点处相遇。
- 挡片边的投影支撑在 $y=\pm\delta$ 上，模板三角形的第三边在 $y=-1$ 上。它们都不能到达。
- 剩下 $f=f_a$。由 (1) 必有 $J_a\subset\operatorname{int} K_g$。故 $f_a$ 的标签与本带两根界线的标签不同。任取 $p\in f_a$。若 $|y(p)|\ge 2\delta$，开段 $pq$ 在 $y=\delta$ 或 $-\delta$ 横穿 (2) 的内部，因其投影留在 (1) 上。若 $|y(p)|\le 2\delta$，$p$ 位于闭带外。开段 $pq$ 必横穿一张带界三角形的相对内部，因它的 $(x,y)$ 投影全在这两张三角形共同覆盖的区域内。

以上两种阻挡都来自其他标签。特别地，即使真边的某个远处部分可能穿入本带，它从那里也不能给参考通道提供截短墙。

<a id="stable"></a>

## 5　开放性和自由分割

取 $K_g$ 时已在所需横区间两端留余量。对原先投影支撑避开保护区的边，它的平面和紧的待查区域保持正距离。对侧边 $f_a$，若 $P_{f_a}$ 仍遇到保护区，交点在有界高度及薄层内的横标仍在 $J_a$ 内部。远端阻挡在 $y=\pm\delta$ 处留有横向和高度余量，交点同两端也有间隔，取小扰动后仍横穿挡片。近端阻挡用带界覆盖区和 $p$ 严格在外，$q$ 在**扰动后**两界之间。此处不需 $q$ 到带界有统一正距离。挡片和其他参考三角形仍不进入参考边在工作盒内的切片。故对充分小的一般位置扰动和各自独立的小方向变化，结论同时成立。若 $q$ 只在别边所选通道的闭包中，取该通道内点趋近 $q$ 并从通道中一个固定的原边内点连线，横穿内部的阻挡对邻近连线仍存在，同样矛盾。

最后按 $J_a$ 的端点作垂直于 $x$ 的分片。每片使用全部模板与参考支撑面，仅在挡片所在片加上它的两张挡片支撑。片中没有三重交点。在未扰动状态，前两类支撑的任意交线都平行于 $y$，横标避开所有分片界，故只在一片内计费。挡片的片中没有两张前两类支撑相交。每片至多 $O(b)$ 张面，全部片中计入的相交对总数 $O(b^2)$，因此排列总量及取锥后的四面体总量均为 $O(b^2)$。上述不相交关系限制在有界闭片，扰动后仍成立。这同时证明了 $m=0$ 与自由分割的结论。$\square$

<a id="english"></a>

## English proof

### A local lemma for stopping rules

Let $P_f$ be a plane through an input edge $f$. Say $q\in P_f$ can be reached directly from $f$ if some $p\in f$ has the open segment $pq$ disjoint from the relative interiors of all other input labels. Allow endpoints for $p$. Every point in an open channel crossed by $f$ has this property by convexity.

For $0<c,\eta<1$ and sufficiently large $b$, there is a bounded box with $O(b)$ triangles in general position, no triple intersections, and $b$ designated edges. Each carries a table of [451 §2](451_a_quadratic_barrier_even_for_fractional_crossed_channel_walls.md#english) with $\Omega(b\alpha(b))$ test intervals. There is a common open neighborhood of the vertical from which each edge may select its own direction independently to determine $P_f$. In every relevant section through a designated edge $e$, consider **every open gap** of a used channel from the abscissa where it leaves $e$ to the right endpoint of the last test interval. No point of any such gap can be reached directly from another edge $f$ in its plane $P_f$. The box has a free zero-conflict subdivision into $O(b^2)$ tetrahedra.

### Construction

Take the planar template of [450](450_sharp_relative_clearance_cost_in_crossed_convex_channels.md#english) in $y=0$. For each strip choose a closed abscissa interval $K_g$ from between the two zeroes of its guard $G_g$ and floor $B_g$ to slightly beyond the last test interval. Both boundaries are real in a neighborhood of $K_g$. Every template endpoint over $K_g$ is strictly outside the closed strip. The strip's own floor and guard have endpoints outside $K_g$ in projection.

Perturb so all endpoint abscissae $a$ are distinct and avoid the ends of the $K_g$, all support crossings and all zeroes. Take distinct roots, no parallel supports and no concurrent triples. Choose disjoint narrow closed intervals $J_a$ with $a$ in their interiors preserving those separations. For each strip, either $J_a$ misses $K_g$ or it lies inside the interior of $K_g$ and the corresponding short piece of support is strictly outside the strip.

Realize each segment as the $y=0$ section of a triangle with support parallel to the $y$ axis. Place one vertex at $y=1$ over the segment midpoint, the other two at $y=-1$ so the sides cut out the given segment. The projected side $f_a$ through an endpoint has supporting line $x=a+\mu_a y$ in $(x,y)$. Choose $0<\delta<1/4$ sufficiently small that each such line stays in the interior of its $J_a$ for $|y|\le3\delta$, with all the stated separations. The strip boundaries still span neighborhoods of their respective $K_g$ throughout the slab.

Take $H$ strictly greater than the absolute heights of all template triangles and protected gaps. In each plane $y=\pm\delta$ add one narrow triangle per $a$ whose $x$ projection is strictly inside $J_a$. Its relative interior covers
$$
         |x-(a+\mu_a y)|\le\epsilon_a,\qquad |z|\le H
$$
for some sufficiently small $\epsilon_a>0$. This is possible by elongating the triangle above and below, keeping all edge differences in $x$ nonzero. Distinct endpoint shields are disjoint and no two template supports meet over a $J_a$.

Add $b$ narrow reference triangles in $|y|<\delta/4$ in distinct horizontal planes sufficiently close to zero. Their long edges $e_i$ at $y=y_i$ span the tables with both ends beyond the protected intervals. Their $y$ ranges are disjoint. Template intersections with reference planes avoid all $J_a$ in projection. The reference sections $y=y_i$ retain all required properties.

### Excluding other edges

First use vertical directions. For any protected $q$ on $P_{e_i}$ in strip $g$, another edge's projected supporting line would have to contain $(x(q),y_i)$.

* Other long edges are at different $y$ values. Take the third vertex of each reference triangle near the middle of its long edge, at a transverse offset sufficiently small compared with all $y$ separations. The two projected side lines then cross every other reference level far outside the working range. The designated triangle's own other sides meet this level only at the long edge's endpoints.
* Shield edges project to lines at $y=\pm\delta$. The third template edges project to $y=-1$.
* Thus only $f_a$ remains and its $J_a$ lies inside $K_g$. Its triangle is neither defining boundary of strip $g$. For any $p\in f_a$ with $|y(p)|\ge2\delta$, the open segment $pq$ crosses the relative interior of one of the two shields, because its projection is on $x=a+\mu_a y$. For $|y(p)|\le2\delta$, the point $p$ is strictly outside the closed strip. The projection of $pq$ lies wholly in the footprint of both real boundaries. Hence $pq$ crosses the relative interior of one of them.

The planes excluded by projected separation stay off the compact protected regions under small perturbations. For $f_a$ the relevant bounded-height intersections stay inside $J_a$. A far obstruction at $y=\pm\delta$ has slack in the rectangle and in its separation from both endpoints. For near points, use strict exclusion of $p$ and coverage by the two perturbed triangles. The tested $q$ lies strictly between the perturbed boundaries, with no uniform boundary clearance required. This proves the claim in an open neighborhood, for small perturbations of triangles and independent direction changes. It also excludes the closure of every other selected channel there. Otherwise join a fixed interior edge point of that channel to points in the channel approaching $q$. The transverse obstruction on the limiting segment persists for nearby segments.

### Free subdivision

Slice the box by the endpoints of the $J_a$ along $x$. In each slab use all template and reference supports and only the two shield planes in a shield slab. No three supports used there meet. Initially all pair lines among template and reference supports are parallel to $y$ and avoid the slab boundaries in abscissa. Each pair thus contributes to at most one slab. There are $O(b)$ planes per slab and $O(b^2)$ intersecting pairs in total including the shield planes. The arrangements and their conings cost $O(b^2)$. All required disjointness properties in bounded closed slabs persist under small perturbations. This proves both the zero triple count and the free upper bound. $\square$
