# 391　按代价选择真实折棱，逐分支计算回路和换面

2026-12-17 · [English proof](#english) · [切开后的回路](390_slits_and_the_graph_of_true_folds_without_triple_points.md#main) · [独立切口](340_independent_cuts_on_the_two_endpoint_surfaces.md#main) · [格内分隔](383_controlling_both_interpolation_meshes_before_coarsening.md#main) · [局部填充](387_iterated_logarithm_cost_for_boundary_vertices_on_a_surface.md#main)

<a id="main"></a>

## 1　每条折棱有自己的切开费用

三维一般位置，$m=0$，$N=1+n^2$。固定 [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result) 的方向、次序及所有原凸格 $C$。在 [335](335_simultaneous_interpolation_in_actual_vertical_gaps.md#main) 的两张完整图册上独立选择 [390](390_slits_and_the_graph_of_true_folds_without_triple_points.md#main) 的折棱集合 $D^+,D^-$ 作永久切口。去掉这些拼合，保留所有平面片。以下对两个图的全部分支 $U$ 求和。外框的常数张盘也计入，视为无折棱。

对每条折棱 $e$，令 $x_e$ 为沿它与原格边的普通横穿数，只在该图册这条折棱上计数。原格边包括同步分点，不含格内插值用的对角线。非普通交会采用 190 的例外点计数，合计 $O(N)$。置
$$
          C_D=\sum_{\pm}\sum_{e\in D^\pm}x_e,\qquad
          X_U=\sum_{e\in E(U)}x_e .
$$
$X_U$ 只数保留折棱，$\sum_U X_U+C_D=O(n^2(1+\alpha(n+2)))$。各分支再取以下参数。

* $P_U$ 为真正边界直段数，含永久切口两岸，沿直线且高度仿射的半平面边界合并。
* $H_U$ 为所属各平面片周界边数之和，在拼合前计，含两端内部的裂缝两岸。只按原三角形顶点及真交段端点分点。$\beta_U$ 为 [390 式 (1)](390_slits_and_the_graph_of_true_folds_without_triple_points.md#main) 的秩。
* 在每只 $D_C$ 内沿本侧永久切口分成小多边形，按格边同步分点。$R_U$ 为分给该分支的小多边形边数之和，含分点。令 $N_U=1+R_U+H_U$。

设
$$
 A_U=2+X_U/N_U,\quad L_U=\log_2 A_U,\quad W_U=1+\log^*(2+L_U).
$$

**定理 1。** 任意上述切口选择都给出
$$
 \boxed{\displaystyle
     \tau_0=O\left(N+C_D+
       \sum_U\min\{X_U,\ \beta_U L_U+P_U W_U\}\right).}          \tag{1}
$$
特别地，折棱全切时 $C_D$ 可能很大。保留图的一棵生成森林只能去掉图回路项。反过来，在没有保留换面的分支上，即使有很多裂缝，附加项仍为零。

<a id="proof"></a>

## 2　同一原格里的两个分支可以选不同参数

**永久切口。** 先说上端。没有三重交时，$u_C$ 的真实折棱在每只凸多边形 $D_C$ 内是一批互不交叉的直弦。确实，开部内只可能有真实平面限制上界，一条真折线若在内部终止就需第三张上界面。原边竖墙落在格的支撑面上，不能给出内点终止。一般位置排除折棱和格边重合。永久切口因此把每个 $D_C$ 分成若干凸多边形，称为子格。各子格开部属于单一分支。永久切口两岸只在真实交段端点处有必要作为新边界拐点，穿过旧格边时整条仍是高度仿射的直线。于是
$$
       \sum_U(P_U+H_U+\beta_U)=O(N),\qquad
       \sum_U N_U=O(N+C_D).                                      \tag{2}
$$
第二式使用 190 的原格边界总量和切口分段数。永久切口若穿过原格边，切口端点和格边同时分点，常数重计。两种颜色之间不取共同细分。

**临时切口。** 在每个子格内用上界的最大仿射片细分，保留原格边分点及所有折棱端点，补成三角形。分给 $U$ 的三角形共 $O(N_U+X_U)$ 只。每条保留折棱的分段由其普通横穿和原有顶点控制。若在原有非普通顶点经过，这一出现已计入边界分点或 $H_U$。在每只子格的三角形对偶图上执行 [383 §2](383_controlling_both_interpolation_meshes_before_coarsening.md#split) 的平面分隔，组大小取 $q_U=\lceil A_U^6\rceil$。各分支新增临时切口小边数
$$
                   d_U=O((N_U+X_U)/\sqrt{q_U})=O(N_U/A_U^2).
$$
同样处理下端。

**一起选插值。** 将永久切口及临时切口同时交给 [340](340_independent_cuts_on_the_two_endpoint_surfaces.md#main)。仍在每个**原格**上取上凸壳及下凸壳，故中间体积只付 $O(N+C_D+\sum_U d_U)=O(N+C_D)$。两套切口都达到相应真实边界。只接回临时切口。永久切口已经等高，开体积不必跨过它。

须核对子格内不会因其他分支额外付费。真折棱上的切口整条处在凸壳上，凸壳的真折线不能横穿它的开部。可沿切口剖分。新顶点只来自原格分点、永久切口端点和临时切口端点。临时切口在原格边开部增加同步点时，若非永久切口端点，其相邻图册扇区属于同一分支。在永久切口端点上本来已按各侧计入。子格的边界点保留共线分点即可。因此给 $U$ 的红图只用 $O(N_U+d_U)$ 只三角形。

原插值的内部红峰分给 $U$ 的数目记为 $s_U^0$，只数切开后仍在内部的，$\sum_U s_U^0=O(n)$。由 [383 §3](383_controlling_both_interpolation_meshes_before_coarsening.md#lift) 的抬高证明，$U$ 内需保护的点数至多 $s_U^0+2d_U$。永久切口端点全在新边界。每只红开三角形属于一个临时组。按 [383 §4](383_controlling_both_interpolation_meshes_before_coarsening.md#blue) 以这些三角形作底格，重选小蓝图。两图三角形数 $O(N_U)$，开三角形相遇对数 $O(N_U A_U^6)$。所用计数只涉及本分支，因为永久切口没有开体积穿越。

**两种末步。** 以 $O(N_U)$ 的共同上界代入 [387](387_iterated_logarithm_cost_for_boundary_vertices_on_a_surface.md#main)，总费用在 $U$ 上为
$$
           O(N_U+\beta_U L_U+P_U W_U+s_U^0 L_U).
$$
这里 $d_U L_U=O(N_U)$，且 $\sum_U s_U^0 L_U=O(n\log(2+n))=O(N)$。也可直接在每只子格上填充。以上端为例，新下层为凹的上壳，先以两图的平面交叠逐片填充会受内部对角线影响。为在 $X_U$ 小时免掉这项，**事先决定**对这个分支把第一份细分中的全部内部小边都作为临时切口，取代分隔。这样每只三角形的三个顶点和三边都到达真实上界。其内部上界仿射，由凹性新下层也处处到达它。实际只增加 $O(N_U+X_U)$ 个点边，全在本分支。没有剩余体积，也不用计这些点的峰。其余分支的估计原样成立。各分支预选两者中费用较小者，用 (2) 汇总。按 [339 §3](339_exact_spatial_cuttings_with_few_intersecting_pairs.md#assembly) 覆盖外部即可。$\square$

<a id="active"></a>

## 3　只看仍有普通换面的分支

记 $H_*=\sum_{U:X_U>0} H_U$，$X_*=\sum_U X_U$。由 $\beta_U+P_U=O(H_U)$，$W_U=O(L_U)$ 和凹性，
$$
 \boxed{\displaystyle \tau_0=
       O\left(N+C_D+H_*\log_2(2+X_*/H_*)\right).}              \tag{3}
$$
$H_*=0$ 时最后项取零。若两端仍有普通换面的分支共来自 $q$ 个不同的真实三角形标签，则 $H_*=O(n q)$，因为每张三角形上至多有 $n-1$ 条交段。由 $h\log(1+N/h)=O(N)$ 得
$$
            \tau_0=O\left(N+C_D+nq\log_2(2+\alpha(n+2))\right).
$$
这里要数这些分支里的所有标签，仅数被横穿的那几条折棱的两端标签可能漏掉同分支的大片区域。

这给出一种充分条件。若能以 $C_D=O(N)$ 的费用把绝大部分平面片周界留在没有换面的分支上，具体达到 $H_*=O(N/\log(2+\alpha(n+2)))$，就有目标阶。一般输入、三重交以及任意冲突门槛仍需另证。

<a id="english"></a>

## English proof

Assume three-dimensional general position, no triple points and $N=1+n^2$. Fix the direction, order and original convex cells $C$ of [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result). In the two full endpoint surfaces of [335](335_simultaneous_interpolation_in_actual_vertical_gaps.md#main), choose independently sets $D^+,D^-$ of true folds to cut permanently. Remove these gluings in the graphs of [390](390_slits_and_the_graph_of_true_folds_without_triple_points.md#main). Take all components $U$ on both sides including isolated pieces and the frame disks.

Let $x_e$ count ordinary crossings of a fold $e$ with original cell edges on its own surface. Internal interpolation diagonals are excluded. Nonordinary events count $O(N)$ in total by 190. Let $C_D$ sum $x_e$ over the cut folds and $X_U$ sum $x_e$ over retained folds in $U$. Their total is $O(n^2(1+\alpha(n+2)))$.

In component $U$, let $P_U$ count genuine straight affine boundary segments including both banks of permanent cuts, merging straight subdivisions with half-plane neighbourhoods. Let $H_U$ count boundary sides of the constituent planar pieces before gluing, including both banks of slits, subdivided only at original vertices and true intersection endpoints. Let $\beta_U$ be the rank in 390. Split each projected polygon $D_C$ by the permanent cuts on this side. Let $R_U$ be the total number of sides of resulting subpolygons in $U$, counting synchronized subdivisions. Set
$$
 N_U=1+R_U+H_U,\quad A_U=2+X_U/N_U,\quad
 L_U=\log_2 A_U,\quad W_U=1+\log^*(2+L_U).
$$

**Theorem 1.** Every such choice gives
$$
       \tau_0=O\left(N+C_D+
              \sum_U\min\{X_U,\ \beta_U L_U+P_U W_U\}\right).
$$
A component with no remaining crossings has zero surcharge even if it has many slits. Cutting every fold may have high cost $C_D$.

**Proof.** Describe the upper surface. Inside each $D_C$ the true folds of $u_C$ are disjoint straight chords. In the open polygon only actual supporting planes can delimit the roof. A fold ending inside would require a third roof plane. Walls through original edges lie on supporting planes of the cell and cannot give interior terminations. General position precludes coincidence of a fold with a cell side. The permanent cuts divide each polygon into convex subpolygons, each with its open interior in one component. At a crossing with an old cell edge the new boundary continues along a straight affine segment. Using 190 gives
$$
            \sum_U(P_U+H_U+\beta_U)=O(N),\qquad
            \sum_U N_U=O(N+C_D).
$$
The second estimate includes the subdivisions of both the cut and the old cell edge. The two surfaces are never jointly refined.

Subdivide each subpolygon by maximal affine roof patches and triangulate, keeping original subdivisions and fold endpoints. In $U$ there are $O(N_U+X_U)$ triangles by counting pieces of each remaining fold. Nonordinary events are already counted at cell boundary vertices or in $H_U$. Within each subpolygon use the planar separators of [383, §2](383_controlling_both_interpolation_meshes_before_coarsening.md#split) with group size $q_U=\lceil A_U^6\rceil$. This adds $d_U=O((N_U+X_U)/\sqrt{q_U})=O(N_U/A_U^2)$ temporary cut edges. Treat the lower surface independently.

Use [340](340_independent_cuts_on_the_two_endpoint_surfaces.md#main) once for all permanent and temporary cuts. The upper and lower hulls are still taken over each **original cell**. The middle volume thus costs $O(N+C_D+\sum_U d_U)=O(N+C_D)$. Both types of cuts reach their true endpoints in height. Rejoin the temporary cuts only. There is no open volume across a permanent cut on the corresponding side.

Each cut lies entirely on the new hull. No genuine hull crease can cross its relative interior transversely. Triangulate along the cuts. New vertices come only from old subdivisions and cut endpoints. When a temporary endpoint adds a synchronized point inside an old cell edge, the two adjacent sectors belong to the same component unless it is already a permanent cut endpoint. At such endpoints the sectors were counted separately. The red mesh in $U$ therefore uses $O(N_U+d_U)$ triangles.

Write $s_U^0$ for the original interior peaks still interior in $U$, with $\sum_U s_U^0=O(n)$. By [383, §3](383_controlling_both_interpolation_meshes_before_coarsening.md#lift) at most $s_U^0+2d_U$ points need protection. Permanent cut endpoints lie on the new boundary. Each open red triangle stays in one temporary group. Apply [383, §4](383_controlling_both_interpolation_meshes_before_coarsening.md#blue) inside $U$ to recover the smaller blue mesh. The two meshes have $O(N_U)$ triangles and $O(N_U A_U^6)$ open intersecting triangle pairs. These estimates involve only $U$.

Using the common size budget $O(N_U)$ in [387](387_iterated_logarithm_cost_for_boundary_vertices_on_a_surface.md#main) gives
$$
             O(N_U+\beta_U L_U+P_U W_U+s_U^0 L_U),
$$
since $d_U L_U=O(N_U)$. The last term sums to $O(n\log(2+n))=O(N)$. There is also a second option chosen **before** constructing the hulls. In selected components, take all internal edges of the initial subpolygon triangulation as temporary cuts in place of the separators. All vertices reach the true roof. It is affine on each triangle, so concavity forces the new lower layer to coincide with it throughout. This costs $O(N_U+X_U)$ in the middle, leaving no volume and no peaks to count in this component. The other components keep their estimates by the synchronization argument. Preselect the cheaper option per component, sum and complete the exterior as in [339, §3](339_exact_spatial_cuttings_with_few_intersecting_pairs.md#assembly). $\square$

**Corollary.** Put $H_*=\sum_{X_U>0}H_U$ and $X_*=\sum_U X_U$. Since $\beta_U+P_U=O(H_U)$ and $W_U=O(L_U)$, concavity gives
$$
            \tau_0=O\left(N+C_D+H_*\log_2(2+X_*/H_*)\right)
$$
with the last term zero when $H_*=0$. If all components with remaining crossings together involve $q$ distinct triangle labels, then $H_*=O(nq)$ since each triangle has at most $n-1$ intersection segments. Using $h\log(1+N/h)=O(N)$ gives
$$
            \tau_0=O(N+C_D+nq\log_2(2+\alpha(n+2))).
$$
Count all labels in these components. Counting only the endpoints of the crossed folds could miss large regions. This is sufficient for the target order when $C_D=O(N)$ and $H_*=O(N/\log(2+\alpha(n+2)))$. General control of these quantities, triple points and arbitrary conflict thresholds require further arguments.
