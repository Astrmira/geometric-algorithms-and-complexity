# 561　每个分支可以在弦长和横穿密度中取小

2026-12-18 · [English proof](#english) · [永久切口](463_extreme_contacts_for_many_permanent_cuts_on_actual_roofs.md#pin) · [各格内分隔](383_controlling_both_interpolation_meshes_before_coarsening.md#split) · [无内部折点的曲面](560_a_straight_subsurface_with_no_internal_fold_vertices_and_few_branches.md#main)

<a id="main"></a>

## 1　两个不同的局部代价

在 463 的三维一般位置下，取两端任意一对嵌入原两端曲面的紧直边子曲面 $Q$，同一端的不同连通分支不相接。本篇再要求每个连通分支 $U$ 的真正折棱都是互不相交的直段，两端在边界，开部在内部。按扇区计，边界在全部折棱端点处分段。取以下数量。

* $P_U$ 为这些仿射边界直段数。$c_U$ 计原红格图与边界的相遇，含相交、相切、重合两端及所遇红顶点，按入射次数计。原红图按 [191](191_gluing_caps_after_shortening_vertical_walls.md#sides) 同步，无格内对角线，普通横穿处直通。
* $d_U$ 为 $U^\circ$ 内原红格图顶点的角次数。$p_U$ 计其中 [335](335_simultaneous_interpolation_in_actual_vertical_gaps.md#links) 在这一端为原顶点固定的内点。$X_U$ 计内部普通横穿。记 $R_U=1+P_U+c_U+d_U$。
* 在一只原红格内，取开部在该格开部及 $U^\circ$ 中的任一一般直弦，用 $\kappa_U$ 记它能横穿的真正折棱的最大数。这里允许任意短的子段，不要求一直走到格边。若无横穿就取零。
* 记 $j_U=(\beta_1(U)-1)_+$，并令
$$
 a_U=2+X_U/R_U,\qquad
 \ell_U=\log_2(4+\min\{\kappa_U,X_U/R_U\}),\qquad
 w_U=1+\log^*(2+\ell_U).
$$
迭代对数取二进，到不超过二时停止。

**定理 1。** 记 $N=1+n^2+m$，用 463 的 $J,V$ 计真正丢失保证的原红小段和角。则
$$
 \boxed{\displaystyle
 \tau_0=O\left(N+J+V+\sum_U
  \left[R_U+(p_U+j_U)\ell_U+
             \min\{P_U w_U,\ d_U\ell_U\}\right]\right).}         \tag{1}
$$
若一分支内只出现 $a$ 个不同的真高度平面，则 $\kappa_U\le a-1$。确实沿格内直线真实高度凹，每次横穿使斜率严格下降。同一仿射式不能重现。另有 $\kappa_U\le P_U$，因为每条折棱都要用边界端点。

(1) 的最后一项容许一条很长的带有很多普通横穿，只要其中少有红顶点。$c_U$ 只付一次，不作为内部红顶点使用。

<a id="cut"></a>

## 2　临时切口按本分支密度重选

在 $U$ 上用原红格边和真折棱作交叠。原红边在每个内顶点或边界接触处分开，按连续的直行段计，数量为 $O(R_U)$。真折棱有 $O(P_U)$ 条。除原红角、边界接触、折棱端点和普通横穿外，无需新的顶点。此处沿用 463 的原交叠约定，非普通的原指定点已列为红顶点，沿重合段只看端点。故交叠大小为 $O(R_U+X_U)$。在各原投影格内把属于 $U$ 的区域逐片三角化，服从上述交叠。每只三角形上真实高度仿射。原格内是一张平面图，即使有孔或在一个点接触也能按扇区作线性规模剖分。

取 $q_U=\lceil a_U^6\rceil$。按 [383 第 2 节](383_controlling_both_interpolation_meshes_before_coarsening.md#split) 逐格对上述三角形的平面对偶图分组，每组至多 $q_U$ 片，组间切边数为
$$
             b_U=O\left((R_U+X_U)/\sqrt{q_U}\right)
                 =O(R_U/a_U^2).                                  \tag{2}
$$
不同 $U$ 分开操作。没有跨原格分组，也不必要求投影到同一位置的两端使用一样的组。

做 [463 第 2–3 节](463_extreme_contacts_for_many_permanent_cuts_on_actual_roofs.md#separate) 的永久指定，另把这些临时切边的端点指定到真高度。两类指定在各自整张原图册上同时处理。临时边的两端指定后整条等高。每格的抬高、两端顺序和中间体积仍按 [340](340_independent_cuts_on_the_two_endpoint_surfaces.md#hull) 处理。总费用 $O(N+J+V+\sum R_U)$。沿原红小段规定外部最早和最晚接触仍然足够。

<a id="local"></a>

## 3　正厚度三角形的内部顶点和横穿都可逐片计算

保留正厚度新红三角形。按 463 第 4 节，它们的开部在 $Q^\circ$ 内，且每只都在一个原格内。新红剖分只用原格顶点和两类指定点。因此一只 $U$ 收到的内部顶点至多 $d_U+2b_U$。永久指定点全在 $Q^\circ$ 外。在 $U$ 边界上，落于此处的原格顶点、边界分段点及永久指定的红边接触点合计 $O(P_U+c_U)$。所有落在同一原红小段上的其他分支接触，不会在 $U^\circ$ 内制造指定点。

用 [463 第 4 节](463_extreme_contacts_for_many_permanent_cuts_on_actual_roofs.md#zero) 在等高区域重画红图。分界沿等高直边走，不能横穿真折棱。只用已保留的顶点、边界分段点和折棱端点，逐片按平直边剖分即可。若接触处要同步分点，点仍来自所列集合。开部没有真折棱顶点。由平面片计数，或由欧拉公式和 $\beta_1(U)=O(P_U)$，得到大小 $O(R_U)$ 的红图，内部顶点数 $O(d_U+b_U)$。这里的拓扑界可直接把真折棱和边界画回各真面，用各平面片的直边数线性三角化。若按切缝记录同一边界点的多个副本，仍按相应扇区计数。内部严格极大点只可能来自 $p_U$ 和临时端点，证明同 463 第 3 节。

一只正厚度红开三角形全部位于一个临时组内，因为等高切边挡住它的开部。每条边与真折棱的普通横穿数为 $O(q_U)$，可在开三角形内平行移入很短距离，由一条一般直段见证所有有限个横穿。每只旧三角形与该段相遇至多一个区间。同一个见证也给出 $\kappa_U$ 界。等高三角形无横穿。故用新红图对真折棱所得普通横穿至多
$$
                    O(R_U\min\{q_U,\kappa_U\}).                    \tag{3}
$$
红图顶点本身按角计，已在 $O(R_U)$ 中。两张图的边界都保持原来的 $P_U$ 条仿射直段，额外直行分点无须改记为固定点。

<a id="choice"></a>

## 4　每个分支独立取小

**直接剥离。** 用上述新红三角形为底格，只画真实折棱。特殊角总数 $O(R_U)$，内部特殊点数 $O(d_U+b_U)$。用 [332](332_paths_between_marks_and_the_remaining_homology_rank.md#main)、[330](330_opening_exceptional_faces_without_paying_for_every_hole.md#main) 及 [334 第 3 节](334_tilted_maxima_and_removing_interior_constraints.md#cost) 的末步填充，得到
$$
            O(R_U+(j_U+d_U)\ell_U).
$$
这里用 $\log_2(2+\min\{q_U,\kappa_U\})=O(\ell_U)$，由 (2) 得 $b_U\ell_U=O(R_U)$。对 $h=O(R_U)$ 有 $h\log_2(1+R_U/h)=O(R_U)$，$h=0$ 时取零。每个分支的第一圈只付 $O(\ell_U)=O(R_U)$。直接剥离时不引入蓝色剖分的内部辅助顶点。

**先删点。** 改用 [308 引理 2](308_charging_roof_complexity_once_in_a_two_color_atlas.md#mesh) 及 [383 第 4 节](383_controlling_both_interpolation_meshes_before_coarsening.md#blue) 的小蓝图。由 (3)，两图大小 $M_U=O(R_U)$，相遇对数加 $M_U$ 为 $O(R_U(1+\min\{q_U,\kappa_U\}))$。保护集只需在 $p_U$ 所计的点和内部临时端点中保留仍为峰的点，可在蓝图中保留。代入 [387](387_iterated_logarithm_cost_for_boundary_vertices_on_a_surface.md#main) 得
$$
            O(R_U+(p_U+j_U)\ell_U+P_U w_U).
$$
确实，若 $M_U<R_U$，额外的 $\log_2(1+R_U/M_U)$ 乘 $O(M_U)$ 可被 $O(R_U)$ 吸收，迭代对数的上浮同样如此。第一圈和临时端点同前。对相同的两层，每个分支任选一种填充，取小就给出 (1)。$\square$

<a id="english"></a>

## English proof

In the spatial setting of 463 use compact polygonal subsurfaces $Q$ embedded in the actual endpoint surfaces. Distinct components at the same end are disjoint. On each connected component $U$, all genuine folds must be disjoint straight intervals with both ends on the boundary and open parts in the interior. Split the affine boundary sides at all fold ends. Use the following counts.

* $P_U$ counts the resulting sides. $c_U$ counts incidences of the original synchronized red cell graph with this boundary, including tangencies, endpoints of overlaps and red vertices there. Use 191, without diagonals inside cells. Red edges continue through ordinary switches.
* $d_U$ counts original red vertex corners inside $U$, and $p_U$ counts the interior vertices fixed there on account of input or frame vertices in 335. Write $X_U$ for the ordinary switches inside and $R_U=1+P_U+c_U+d_U$.
* Let $\kappa_U$ be the largest number of genuine folds crossed transversely by any generic straight segment whose open part is in $U^\circ$ and the interior of a single original red cell. A subsegment suffices. Set the maximum to zero if there are no crossings.
* Put $j_U=(\beta_1(U)-1)_+$ and
$$
 a_U=2+X_U/R_U,\qquad
 \ell_U=\log_2(4+\min\{\kappa_U,X_U/R_U\}),\qquad
 w_U=1+\log^*(2+\ell_U).
$$
Iterate binary logarithms until reaching at most two.

**Theorem.** With $N=1+n^2+m$ and $J,V$ of 463,
$$
 \tau_0=O\left(N+J+V+\sum_U
  \left[R_U+(p_U+j_U)\ell_U+
             \min\{P_U w_U,\ d_U\ell_U\}\right]\right).
$$
If only $a$ distinct height planes occur in a component, then $\kappa_U\le a-1$. On a segment in a cell the roof is concave, so its slope drops strictly at every true crossing and no affine formula recurs. The fold ends also give $\kappa_U\le P_U$.

**Temporary cuts.** Overlay the original red graph with the folds on $U$. Before ordinary crossings the red graph has $O(R_U)$ pieces, by cutting at red vertices and boundary contacts. There are $O(P_U)$ folds. In the original overlay convention of 463 the other incidences are the ordinary crossings, with special original points already recorded in the red graph and overlaps represented by their ends. Triangulate this overlay separately inside each original projected cell, using $O(R_U+X_U)$ triangles, each with affine true height. This is planar inside a single cell, including holes or separated sectors.

Use the planar dual separators of 383 §2 inside each original cell on this triangulation. With $q_U=\lceil a_U^6\rceil$, form groups of at most $q_U$ triangles, cutting
$$
            b_U=O((R_U+X_U)/\sqrt{q_U})=O(R_U/a_U^2)
$$
edges. Work separately on each component. Use the permanent prescriptions of 463 §§2–3 and also prescribe true height at the endpoints of all these temporary edges. Make the prescriptions simultaneously on each original atlas. The temporary edges then have true height throughout. The lifts, order of the two ends and filling of the middle layer cost $O(N+J+V+\sum R_U)$ by 340 and 463. Extreme contacts on each elementary red edge still suffice for the permanent prescriptions.

**Local size.** Keep the positive-thickness red triangles from the lift. Each open triangle is in a single original cell and in $Q^\circ$ by 463 §4. Their vertices come only from original cell vertices and the two kinds of prescriptions. Thus on $U$ they use at most $d_U+2b_U$ interior vertices. All permanent prescriptions are outside $Q^\circ$. The original vertices on the boundary, boundary breakpoints and permanently prescribed red contacts there total $O(P_U+c_U)$.

Redraw the equality regions as in 463 §4. The interfaces consist of straight equality edges that cannot cross true folds transversely. Triangulate the flat pieces with the retained vertices, boundary breakpoints and fold ends. Any points needed for conformity come from the same sets. This gives $O(R_U)$ red triangles with $O(d_U+b_U)$ interior vertices. Here $\beta_1(U)=O(P_U)$ by triangulating the flat parts of the true roof using the folds and boundary alone. Only the $p_U$ original exceptions and the temporary endpoints can be interior tilted peaks by 463 §3.

A positive-thickness open red triangle lies in a single temporary group since it cannot cross an equality cut. All transverse fold crossings in the interior of one of its edges can be witnessed at once by shifting a subsegment very slightly into the triangle. A generic such segment meets each old triangle in at most one interval. This gives both the $O(q_U)$ and the $\kappa_U$ bounds per edge. A triangle of equality gives no ordinary crossings. The new red mesh therefore has
$$
                     O(R_U\min\{q_U,\kappa_U\})
$$
ordinary crossings with the genuine folds. Extra straight boundary subdivisions do not count as fixed corners.

**Two fillings of the same layer.** First use the new red triangles as base cells and only the genuine folds as blue edges. There are $O(R_U)$ special corners and $O(d_U+b_U)$ interior special points. Apply 332, 330 and the terminal filling of 334 §3 to get
$$
                      O(R_U+(j_U+d_U)\ell_U).
$$
Indeed $\log_2(2+\min\{q_U,\kappa_U\})=O(\ell_U)$, $b_U\ell_U=O(R_U)$ and $h\log_2(1+R_U/h)=O(R_U)$ for $h=O(R_U)$, with zero contribution at zero. One cycle per component costs $O(\ell_U)=O(R_U)$. No auxiliary interior blue vertices enter this direct bound.

Alternatively use the small blue mesh of 308 Lemma 2 and 383 §4. The two meshes have total size $M_U=O(R_U)$ and their number of intersecting open triangle pairs plus $M_U$ is $O(R_U(1+\min\{q_U,\kappa_U\}))$. Protect the remaining peaks among the original exceptions and interior temporary endpoints, retaining them also in the blue mesh. Apply 387 to get
$$
                O(R_U+(p_U+j_U)\ell_U+P_U w_U).
$$
When $M_U<R_U$, the extra $\log_2(1+R_U/M_U)$ times $O(M_U)$ is absorbed by $O(R_U)$, as is the increase in the iterated logarithm. The first cycle and the temporary endpoints are handled as above. Both fillings have the very same upper and lower functions. We may choose independently on each component, proving the theorem. $\square$
