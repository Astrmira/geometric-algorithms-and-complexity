# 521　粗分割连通裂缝，细分割只选标签对

2026-12-18 · [English proof](#english) · [永久切口](463_extreme_contacts_for_many_permanent_cuts_on_actual_roofs.md#main) · [连接森林](520_joining_slit_components_around_crossing_segment_obstacles.md#main) · [按窗口计费](468_edge_rooms_and_the_triples_that_split_used_folds.md#main) · [原边名单](516_direct_switches_outside_a_sparse_list_at_all_sampling_rates.md#main)

<a id="main"></a>

## 1　零冲突端的几何结论

沿用 [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result) 的三维一般位置，以及两端图册。$n$ 张真三角形，$m$ 个有公共点的三元组，$X$ 为普通横穿总数，置
$$
        N=1+n^2+m,\quad L=\log_2(4+X/N),\quad W=1+\log^*(2+L).
$$
任选正整数 $d,D$，取 [516](516_direct_switches_outside_a_sparse_list_at_all_sampling_rates.md#list) 对原边的两个分割。粗多项式为 $f$，次数至多 $d$。细分割只用其无序对名单 $B_D$，大小 $O(n^2/D)$。二者无须嵌套。

对每端，选出一批保留的普通横穿。一次横穿 $v$ 由原边 $e$ 和两张真三角形确定，要求

1. 这对三角形在 $B_D$ 中。
2. 对这两张三角形中的每张 $T$，从 $v$ 沿 $P_e\cap T$ 能到达至少一个原端点，沿途闭段不遇 $Z(f)$。

记两端遗漏总数为 $E$。在每条真交段上只取 $f\ne0$ 的开区间。若在同一开区间、同一端、同一对上，某三重交点两边都有保留横穿，就计入 $M_{\rm sep}$，按不同三重交点计一次。令
$$
                  R=n(d+1)^3+n^2/d+n^2(d+1)/D+M_{\rm sep}.
$$

**定理 1。** 三维自由零冲突分割满足
$$
                 \boxed{\tau_0=O\big(N W+E+R L\big).}            \tag{1}
$$
特别是 $d=\lceil L\rceil,\ D=d^2$ 时，
$$
                    \tau_0=O\big(N W+E+M_{\rm sep} L\big).         \tag{2}
$$
没有三重交时最后一项为零。这里允许任意稠密的相交对和两端内部裂缝。这是对给定保留横穿的结论，仍须另外估计 $E$。

证明将两种用途分开。次数 $d$ 控制原端点和孔，次数 $D$ 控制要用到的三角形对数。即使同一对在粗分割中分成 $d+1$ 段也能承担。真正画在三角形里的新增切口全部是直段。

<a id="protect"></a>

## 2　两类不许碰的线段

先在一端操作。每条真交段上，对每个含保留横穿的粗开区间，在每两个相邻三重交之间（也含两端余段）检查是否有保留横穿。有则在该小段内部取一条闭区间，使全部这些保留点在其相对内部。区间端避开所有事件。只有这些区间的开部需要按 [337 §2](337_the_intrinsic_surface_of_actual_triangle_intersections.md#glue) 原来的配对拼合。两端的拼合数 $g$ 合计满足
$$
             g\le 2(d+1)|B_D|+6M_{\rm sep}.                       \tag{3}
$$
若 $f$ 沿真交段恒零，那里没有保留点。否则每一粗开区间的第一条拼合之后，每多一条都可取一个不同的介于其间的三重交。按两端和三对至多重复六次。

在每张 $T$ 中放以下障碍 $K_T$。

* 上述每一个需要拼合的闭区间，两张面各放一份。
* 固定 $e,T$，在截段两端分别把能经该端到达的保留横穿连到这个端点。每端只需最远一段。总共 $O(n^2)$ 条。

每条障碍都在 $f\ne0$ 的一个开室内，且该开室必遇 $T$ 的原边。第二类直接由定义。第一类通过其中一点的第二类障碍走到原边。若两次保留横穿在同一条 $P_e\cap T$ 上，且能通向同一端点，它们之间的整段都在障碍上。即使两端都可用，也只须按从左端能走到的前缀、从右端能走到的其余部分分配。沿每张表最多换一次端点。

<a id="tips"></a>

## 3　不许碰障碍，仍能把多数孔接在一起

在 $T$ 内画出其三边和全部真交段，交点分开，得旧图 $B_T$。连通分支数至多 $n$，因为每一条真交段都是连通的。旧图不通外框的分支必有一条真交段，其原端点在 $T$ 内。把所有在 $T$ 内的真交段原端点称为尖端。

若尖端所在的粗开室遇 $T$ 的原边，称为活跃尖端。此点本身落在另一张三角形的原边上，因此这一对在粗名单 $B_d$ 内。活跃尖端总共 $O(n^2/d)$ 个。其余尖端要么在 $Z(f)$ 上，要么在不遇 $T$ 原边的开室中。它们都不碰 $K_T$。

后一批尖端在 $\operatorname{int}T\setminus K_T$ 中只用 $O((d+1)^3)$ 个路径分支。确实，若 $f|_T$ 恒零就没有障碍。否则在其平面上将三边支撑乘入，按 [389 §3](389_polynomial_partitioning_of_direct_switches_by_original_edges.md#slices) 用 $O((d+1)^2)$ 条竖线分列。开列内只要按零图和开带分成 $O(d+1)$ 份，分界竖线本身按根和间隔分成同样多份。竖直因子所在列用其余因子来分，另保留竖直因子为零的事实。每一份都路径连通，是否在三角形内部恒定，且要么在零集上，要么整份在一个开室内。故每一份含非活跃尖端时都不碰障碍。

把非活跃尖端作为 [520](520_joining_slit_components_around_crossing_segment_obstacles.md#main) 的指定点。定理给出新增切口，总边数连同必要分点为 $O(n^2+g)$。它们不碰两类障碍，开边也不遇原图。扩充后不通各自外框的图分支数合计
$$
                  O\big(n(d+1)^3+n^2/d\big).                      \tag{4}
$$
多边形复杂度只用到真正留下的直段，不取曲线的折线逼近。

<a id="rank"></a>

## 4　在真实曲面上计数

每张三角形沿扩充图切开，按扇区分开顶点，所有二维片均保留。沿上述选出的区间作原有的两岸拼合，得到 [463](463_extreme_contacts_for_many_permanent_cuts_on_actual_roofs.md#main) 所需的 $Q$。切开后、拼合前，第一同调秩恰好是 (4) 所数的分支数。可将平面图各连通分支取细的正则邻域，在球面上每增加一个不通外框的分支，补域多一个内边界圈，见 [467 §2](467_roof_windows_with_arbitrary_triple_points.md#rank)。拼合区间远离三重交和新增切口，内部用开带相接，每条至多增加一次秩。因此 $\beta=O(R)$。

真交段及其交点的总规模是 $O(N)$。各片补成与高度相容的三角剖分，按接缝对齐两端，故 $H,P=O(N+g)$。在 (3) 的右侧很大时，实际 $g$ 也可用 $O(n^2(d+1)/D+m)$ 控制。由 $W=O(L)$，额外的 $gW$ 可入 $O(RL)$。

每个保留横穿在 $Q^\circ$ 内。红小段若两端都是保留横穿，它在一张 $T$ 上沿一条 $P_e\cap T$，开部没有真交段。两端分给相同原端点时，整段受第二类障碍保护，故开部也避开了新增切口。分给不同端点时，每个 $e,T$ 至多付一次，参见 [464 §4](464_opening_slits_by_different_convex_windows_on_each_triangle.md#red) 的相邻性。其余红小段和遗漏角按特殊点和遗漏横穿计，得 $J,V=O(N+E)$。代入 463 式 (1)，即得 (1)。

最后 $X=O(n^3)$，所以 $L=O(\log(2+n))$，$n(d+1)^3 L=O(n^2)$ 对 $d=\lceil L\rceil$ 成立。结合 (3)、(4) 得 (2)。$\square$

[组合复算](../experiments/verify_slit_connection_forests.py)在 507 张缩并表上用独立可达性检查保留的森林，将 277,333 条中间子边缩为 9,807 条。另对 500 张共用三重交标识的分隔表，检查 122,673 条拼合区间满足 (3)。抽象表只核对相应计数，不保证来自实际三角形。

<a id="english"></a>

## English proof

### Separate the degrees used for paths and for pairs

Use the general-position three-dimensional construction of [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result) and both endpoint surfaces. With $n$ input triangles, $m$ triple points and $X$ ordinary crossings, set $N=1+n^2+m$, $L=\log_2(4+X/N)$, $W=1+\log^*(2+L)$. Use two partitions of the original edge lines from [516](516_direct_switches_outside_a_sparse_list_at_all_sampling_rates.md#english). The coarse polynomial $f$ has degree at most $d$. From the fine partition keep only the graph $B_D$ of size $O(n^2/D)$. The partitions need not be nested.

Retain ordinary crossings on each surface subject to two conditions. The defining triangle pair must lie in $B_D$. Also, on each defining triangle $T$, the crossing must be connected to an original endpoint along its trace $P_e\cap T$ by a closed subsegment avoiding $Z(f)$, where $e$ generates the wall. Let $E$ count the omitted crossings. On each true fold consider the open intervals where $f\ne0$. Let $M_{\rm sep}$ count distinct triple points separating retained crossings within one such interval for the same pair and the same surface.

**Theorem.** For any positive integers $d,D$,
$$
 \tau_0=O(N W+E+R L),\qquad
 R=n(d+1)^3+n^2/d+n^2(d+1)/D+M_{\rm sep}.
$$
In particular $d=\lceil L\rceil,\ D=d^2$ give $O(N W+E+M_{\rm sep}L)$. For $m=0$ the last term vanishes. Bounding $E$ remains a separate task.

**Protected segments.** On each surface and each true fold, split every coarse open interval at triple points. On each resulting portion with retained crossings choose a closed subinterval strictly inside it, containing all these crossings in its relative interior. Avoid events at its endpoints. Keep the original pairing of [337](337_the_intrinsic_surface_of_actual_triangle_intersections.md#glue) only along these intervals. Their total number is
$$
                         g\le 2(d+1)|B_D|+6M_{\rm sep}.
$$
Indeed a fold contained in the zero set has no retained crossing. Every additional used portion of the same interval is separated from its predecessor by a distinct triple point, counted at most for two surfaces and three pairs.

In each $T$ protect each chosen closed interval and, for each $e$, the paths from retained crossings to their allowed trace endpoints. The latter take at most two segments per trace by extending from each end only to the farthest assigned crossing. Use the reachable prefix from the left first, and assign the rest to the right endpoint. There is at most one change along each trace. Every protected segment lies in an open coarse cell meeting a genuine edge of $T$. For a chosen pairing interval follow a path from a retained crossing on it. Call this union of protected segments $K_T$.

**Connecting slits.** Inside $T$ draw its boundary and all true intersection segments, splitting at crossings. The old graph has at most $n$ components and every component missing the frame contains an original end of an intersection segment interior to $T$. Call such ends tips. A tip in a coarse open cell meeting an edge of $T$ is active. The tip itself lies on an edge of the other triangle, so its pair lies in $B_d$. There are $O(n^2/d)$ active tips in total. All other tips miss $K_T$.

Inactive tips occupy only $O((d+1)^3)$ path components of $\operatorname{int}T\setminus K_T$. If the polynomial vanishes on the plane there are no obstacles. Otherwise include the three boundary lines and use the $O((d+1)^2)$ vertical cuts of [389](389_polynomial_partitioning_of_direct_switches_by_original_edges.md#slices). Each open column has $O(d+1)$ root graphs and bands. The separating vertical lines also split into $O(d+1)$ roots and intervals apiece, removing vertical factors first and recording their vanishing. Every resulting piece is path connected, has constant triangle membership in the open interior test and lies on $Z(f)$ or within one open cell. A piece containing an inactive tip avoids the protected set.

Use the inactive tips as terminals of [520](520_joining_slit_components_around_crossing_segment_obstacles.md#english). In total the new straight edges and required subdivisions cost $O(n^2+g)$. Their interiors miss the old graph, and they avoid both kinds of protected segments. The total number of enlarged graph components missing the respective frames is $O(n(d+1)^3+n^2/d)$. No polygonal approximation of the partition surfaces is needed.

**Topology and cost.** Cut each triangle along its enlarged graph, separate vertex sectors and retain every two-dimensional piece. Before gluing, the sum of the first Betti numbers is precisely the number of graph components missing the frames. This follows by taking regular neighborhoods of the graph components on the sphere as in [467](467_roof_windows_with_arbitrary_triple_points.md#rank). Each pairing interval lies away from triple points and new cuts. Gluing by an open strip contributes at most one to the rank. Thus $\beta=O(R)$.

The old graphs have total size $O(N)$. Triangulate the pieces conforming to their true heights with the indicated splits along seams. In the notation of [463](463_extreme_contacts_for_many_permanent_cuts_on_actual_roofs.md#main), $H,P=O(N+g)$. The extra $g W$ is absorbed in $O(R L)$.

All retained crossings are interior to the resulting surface $Q$. A small red edge with two retained ends runs along a single $P_e\cap T$ with no true intersection segment in its open part. If both ends are assigned to the same trace endpoint, the entire red edge is protected. Changes of assigned endpoint cost at most one per trace up to constant multiplicity by [464](464_opening_slits_by_different_convex_windows_on_each_triangle.md#red). Charge the other cases to special or omitted crossings, giving $J,V=O(N+E)$. Substitution in 463 proves the bound. Since $X=O(n^3)$ we have $n(\lceil L\rceil+1)^3 L=O(n^2)$, giving the specialization. $\square$

The [combinatorial check](../experiments/verify_slit_connection_forests.py) verifies connectivity independently on 507 contracted graphs with 277,333 intermediate and 9,807 retained edges. Another 500 tables of shared triple identifiers test the inequality on 122,673 pairing intervals. These tables test the counting step only.
