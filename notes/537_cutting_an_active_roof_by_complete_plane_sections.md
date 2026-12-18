# 537　完整平面截面切开屋面，只按原有回路和原有内顶点收费

2026-12-18 · [English proof](#english) · [真实屋面及转角](337_the_intrinsic_surface_of_actual_triangle_intersections.md#turn) · [按腔室选择](536_triples_on_selected_chambers_of_arbitrary_convex_plates.md#main) · [早先的分隔三重交](468_edge_rooms_and_the_triples_that_split_used_folds.md#main)

<a id="main"></a>

## 1　每个圆环都可以单独扣去一次

设 $S$ 是有限张紧多边形曲面之并，连通分支都有边界。记
$$
         e(S)=\sum_{U\in\pi_0(S)}(\beta_1(U)-1)_+
             =\sum_{U\in\pi_0(S)}(-\chi(U))_+ .
$$
这里同调取 $\mathbb F_2$ 系数。圆盘和圆环的贡献都为零。下面用到的屋面都有取向。

**引理 1。** 在 $S$ 内部标出有限点集 $V$。沿有限批简单闭曲线和两端在边界的恰当嵌入弧切开，曲线和弧避开 $V$，彼此只在内部两两横穿，端点互异。若每条在 $S$ 中围出圆盘的闭曲线所围圆盘都含有 $V$ 中的点，则切开后所得 $S'$ 满足
$$
                           e(S')\le e(S)+|V| .                    \tag{1}
$$
任取若干完整连通分支仍成立。曲线数、横穿数以及同一标记周围的嵌套层数均不出现。

**证明。** 在各标记处挖去两两分离、避开全部曲线与弧的小开盘。这一步每盘最多增加一。依次切开，若本条曲线已被前面几条截断，就沿各段恰当嵌入弧切。仍闭合的曲线不可能在此时围出圆盘。否则这个盘全部远离当前边界，映回原曲面给出一个无标记的盘。

沿这种闭曲线切开，欧拉示性数之和不变，且不切出圆盘，故 $e$ 不增加。沿恰当嵌入弧切开时，欧拉示性数增加一，至多变为两片。圆盘切成两只盘。其余情形至多切出一只盘，代入 $(-\chi)_+$ 仍不增加。最后补回所挖小盘也不增加 $e$。$\square$

<a id="plane"></a>

## 2　为什么一组真三重交足以作标记

在开凸多面体 $C$ 内取一批活跃板，即把一般位置的部分真三角形裁在 $C$ 内并取闭包。只留有面积者。允许 $C$ 无界或为全空间。假设裁剪位置一般，交段开部及三重交符合 536，原相交对的端点和三重交不落在裁剪边界。对上下端分别按 337 构造活跃板屋面，先只画活跃板之间的真交段，按两面取小的一侧接合，下端先翻转。

任选一端的一些完整连通分支，合记为 $S$。每个内顶点只数三个活跃标签拼出完整内圈的副本，个数记为 $v(S)$。现在用任意多张其他真三角形切开 $S$，要求每一张在 $C$ 内要么不出现，要么给出其支撑平面的完整截面。切到哪里就沿该截痕断开，**不把新板贴回去**。记所得为 $S'$。

**定理 2。** 若 $I$ 是 $C$ 内活跃板的相交对数，则
$$
                  e(S')\le e(S)+v(S)\le 2I+v(S).               \tag{2}
$$
特别地，一对活跃板之间可以出现任意多次第三张非活跃板造成的分隔。它们不会逐次出现在右边。若活跃板内部没有三重交，则所有闭截痕无须任何标记。

**证明。** 不妨作上端。先看未切的屋面。内点、边界扇区和投影按 337 处理。裁剪处一条真交段可能同时到达两板边界。两张板在该点各给一个平角，被交段分成两部分，接合指定两岸后只得到边界扇区。普通两板交段的原端点与 337 相同。两种端点的扇区总角均至多 $3\pi$，其中只有接合的扇区可能大于 $\pi$。每个端点的负转角绝对值至多 $2\pi$。单板多边形角均凸，三重交只给一个完整内圈及若干凸边界扇区。故按 [337 第 4 节](337_the_intrinsic_surface_of_actual_triangle_intersections.md#negative) 的逐分支转角估计，全部第一同调秩至多 $2I$。

把 $S$ 的上述内顶点全部标记。给一张新增板，支撑高度 $h$ 在投影平面仿射。截痕为屋面高度 $u$ 与 $h$ 相等处。完整截面条件排除屋面内部的自由端点。横穿一条拼合棱时，$u-h$ 在棱上有非零方向导数，两张面各有一条截痕到达，故在曲面上仍为一条弧。另一对没有拼合的岸上各按边界记。截痕避开内顶点以及已有的边界角，一般位置下异板截痕只在开面内正常横穿。这样确实只产生引理 1 中的曲线和弧。沿裁剪边界如有端点，取由开部延伸到的极限。

若一条闭截痕在 $S$ 上围成盘，$u-h$ 在盘边界为零。它在每个开面上都是非常数仿射函数，故在盘内部有正的最大值或负的最小值。极值点不能在开面内，也不能在拼合棱的开部，因为沿棱方向导数非零。故盘内一定有标记。这里在屋面本身取极值，完全允许整盘投影有重叠。应用引理 1 即得 (2)。$\square$

<a id="scope"></a>

## 3　为什么只保留超出一的部分

一个内顶点周围可以有很多互不相交的截痕。例取上界 $\min(x,y,-x-y)$ 在原点附近的图面，取多个不同小正数 $t$，用水平面 $z=-t$ 切开。每条截痕是一条三角形闭线。相邻两条之间各留一个圆环，第一同调秩之和随截面数增加，式 (2) 左侧却为零。对有限多层可微扰水平面，保持所有严格嵌套。故若在 (2) 中直接改用各片第一同调秩之和，将没有同样的界。

这个例子也说明，只改写欧拉公式还不够。必须证明在实际填充费用中，能免去每个连通分支的第一个回路。

[有理坐标复算](../experiments/verify_passive_sections.py)用 122 份输入独立重建活跃交段和三重交，含 312 个同时裁在两板边界的交段端点。两端及逐次插入截面的 988 次核对共涉及 20,686 个切后分支，其中 747 个秩为一、162 个秩超过一。另有单峰十二层嵌套和双峰分离截面两种指定构造，均计入上述总数。

<a id="english"></a>

## English proof

**Cutting an active roof by full plane sections.** For a compact polygonal surface with boundary in every component set
$$
          e(S)=\sum_{U\in\pi_0(S)}(\beta_1(U)-1)_+
              =\sum_{U\in\pi_0(S)}(-\chi(U))_+ .
$$
Use homology over $\mathbb F_2$. We work with orientable surfaces.

**Topological lemma.** Mark a finite interior set $V$. Cut along simple interior closed curves and properly embedded arcs, all avoiding the marks, with distinct endpoints and only transverse double crossings in the interior. Suppose that every disk bounded by one of these curves in $S$ contains a mark. Then
$$
                             e(S')\le e(S)+|V|.                    \tag{1}
$$
One may keep any collection of whole components of the cut surface.

Remove small disjoint open disks around the marks, missing all cuts. Each costs at most one. Cut successively, treating a curve broken by previous cuts as proper arcs. Any remaining closed curve bounding a disk would bound an unmarked disk in the original surface, since the disk misses the current boundary. Thus cutting a whole closed curve preserves total Euler characteristic and creates no disk. A proper arc increases total Euler characteristic by one, producing at most two components. It cuts a disk into disks, and in any other case creates at most one disk. Neither operation increases $e$. Restoring the punctures cannot increase it either. This proves (1).

**Application.** Clip a subfamily of triangles to an open convex polyhedron $C$ and take the closures of the portions with positive area as the active plates. Allow unbounded $C$, including the whole space. Assume generic clipping as in [536](536_triples_on_selected_chambers_of_arbitrary_convex_plates.md#english), avoiding original intersection endpoints and triples. Form one of the two intrinsic roofs of [337](337_the_intrinsic_surface_of_actual_triangle_intersections.md#english) using only the active plates. Work with the minimum after reversing heights for the lower end. Take any collection $S$ of its components. Let $v(S)$ count the full interior links at active triples. Now cut $S$ along the traces of any other input triangles that give complete plane sections in $C$, without attaching any new sheets. If $I$ counts intersecting active pairs then
$$
                     e(S')\le e(S)+v(S)\le 2I+v(S).               \tag{2}
$$

At a clipped intersection endpoint both plates can end simultaneously. Each then contributes a straight angle split into two sectors, and the prescribed gluing gives boundary sectors only. At an original endpoint the description in 337 applies. In either case the total angle is at most $3\pi$ and only the joined sector can be reflex, costing at most $2\pi$ in negative turn. Plate corners are convex. A triple gives one full interior link and convex boundary sectors. The componentwise turning argument of 337 gives total first Betti number at most $2I$.

Mark the full interior links on $S$. For a new plane with affine height $h$ the trace is given by $u-h=0$, where $u$ is the original height on the active roof. The full-section condition excludes free interior endpoints. Along a glued crease $u-h$ has nonzero directional derivative, so the two traces on the incident faces join in one arc. On the separate unglued banks one obtains boundary endpoints. General position excludes marks and old corners and allows only ordinary double crossings in open faces. At the clipping boundary use the limits from the interior.

If a closed trace bounds a disk on $S$, the difference $u-h$ vanishes on its rim. On each open face it is a nonconstant affine function. Hence it has a positive maximum or a negative minimum in the disk interior. This cannot occur on an open face or in the relative interior of a crease by the nonzero derivative there. A marked vertex lies inside, even if the disk projection overlaps itself. Apply (1). $\square$

For the graph of $\min(x,y,-x-y)$ near the origin, cuts $z=-t$ with distinct small positive $t$ give nested triangular loops. Consecutive loops bound annuli. Small generic perturbations preserve any finite such example. The sum of ordinary first Betti numbers is unbounded with one interior vertex, whereas all these annuli have $e=0$. Thus the subtraction in (2) matters for the filling argument.

The [rational check](../experiments/verify_passive_sections.py) uses 122 inputs, including 312 pair endpoints simultaneously clipped on both plates. Across 988 choices of end and prefix of cuts it checks 20,686 components with 747 of rank one and 162 of higher rank. The inputs include a twelve-level nest and two disjoint caps on the same component.
