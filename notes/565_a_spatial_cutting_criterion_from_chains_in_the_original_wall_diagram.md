# 565　按原墙图中的直链覆盖计费

2026-12-18 · [English proof](#english) · [开桥选择](562_an_optimized_bridge_cut_bound_for_mixed_triples.md#main) · [弦条件](563_exposing_interior_vertices_on_straight_cuts_with_a_chord_above_the_floor.md#main) · [指定方向](564_preserving_a_chosen_straight_direction_through_simultaneous_height_prescriptions.md#main)

<a id="main"></a>

## 1　原格图上可事先检查的条件

取 562 的三维一般位置、$N,X,L,D,E$ 以及任意断桥选择 $F$，$Z_F=\sum_{e\in F}z_e$。取相应的两端直边子曲面 $Q$。使用 **191 同步后的原红格图**，不画格内对角线。先按 564 在完整的两端格图上选择方向，再把格图限制到 $Q$。触及边界就分段。若有重合边，仅取开部在 $Q^\circ$ 内的部分作下列选择。

取原红格图在 $Q$ 中任意一批边 $\Gamma$。允许在 $Q$ 的边界和 $a$ 个内部结点处起止、分叉、转弯或横交。其余经过的每个内部红顶点必须是自由点，且恰有两条选中的相反射线，沿该点的所选方向直通。用 $h$ 计两端 $Q^\circ$ 内不在 $\Gamma$ 上的原红顶点数。图可为空，不要求覆盖每一个点。

**定理 1。** 每一组这样的选择给出
$$
 \boxed{\displaystyle
 \tau_0=O\big(N+E+Z_F+D L^2+a L+h\log_2(2+L)\big).}               \tag{1}
$$
这里的结点不必是输入几何的顶点。只在一条直链上经过的内部红顶点不计入 $a$ 或 $h$。特别地，可以在各个分支上直接指定互不相交的、从边界到边界的链，此时 $a=0$。

按 [543](543_an_unrestricted_triple_count_in_the_reduction_to_fixed_degree_inner_zones.md#balance) 取 $k=\lceil C\log_2(2+L)\rceil$，使 $D L^2=O(N)$。例如 $C=8/\eta$ 足够，$\eta$ 如 541。则 [558](558_fixed_degree_linear_zones_and_a_smaller_spatial_subdivision_bound.md#spatial) 给出
$$
 \tau_0=O\left(N+n^2\mathcal A(L)
                 +\min_{F,\Gamma}\{Z_F+a L+h\log_2(2+L)\}\right).   \tag{2}
$$
其中 $\mathcal A(x)=1+\alpha(\lceil x\rceil+2)$。当断桥总权线性、$a=O(N/L)$、$h=O(N/\log_2(2+L))$ 时，这里没有混合三重交的额外损失。若实际 $E=O(N)$，再用 (1) 即得三维精确端的目标。以上是充分条件。

<a id="lift"></a>

## 2　永久与临时指定会怎样打断原链

设
$$
        A=2+X/N,\qquad M_0=N+E+Z_F,\qquad S_0=1+n+N/A^2.
$$
由 [562 第 2 节](562_an_optimized_bridge_cut_bound_for_mixed_triples.md#boundary)，原红图与 $Q$ 边界的实际接触数以及 463 的 $J+V$ 都是 $O(M_0)$。在两端作 [463 第 2 节](463_extreme_contacts_for_many_permanent_cuts_on_actual_roofs.md#pin) 的永久指定。也可把所有原红格边与 $Q$ 边界接触处都指定，在重合部分取各小段端点。这些点全在 $Q^\circ$ 外。

同时按 [383 第 2 节](383_controlling_both_interpolation_meshes_before_coarsening.md#split) 在每只**完整原格**对真交叠分组，取 $q_0=\lceil A^6\rceil$，临时切边总数 $O(N/A^2)$。指定其端点。使用 [564](564_preserving_a_chosen_straight_direction_through_simultaneous_height_prescriptions.md#proof) 的单方向方程和逐格取壳处理全部指定。按 463 的凹性比较，$Q^\circ$ 外两端各自等高。临时切边也整条等高。中间体积、本轮红剖分及额外指定的总费用 $O(M_0)$。取一端，用 $b$ 表示抬高所得的高度。内部峰合计 $O(S_0)$。

若有临时端点落在 $\Gamma$ 的开直链上，只在此处把链分开，增加 $O(N/A^2)$ 个结点。从每条旧链一个端点直到另一个端点，所有未指定中间点都是 564 所保住的直通点，故分开后的每条链上 $b$ 仿射。这里需要在完整格边上先做线性插值，再限制到 $Q$。指定点虽然可能影响很远处的点值，却不要求在那里再打断直通等式。

<a id="red"></a>

## 3　重画等高区时仍保留原墙

用 [463 第 4 节](463_extreme_contacts_for_many_permanent_cuts_on_actual_roofs.md#zero) 保留正厚红三角形。重画等高部分时，格内辅助对角线可以撤掉，**保留所有原格边在 $Q$ 中的部分**。这仍只需 $O(M_0)$ 个三角形。

确实，原格边从一开始就在本端取壳的剖分中，每条小边上 $b$ 仿射。若一条小边的开部有一点等高，则 $u-b$ 在这条边上凹且非负，故整条等高。等高小边不能在开部横穿真折棱。它和等高区分界也不横交，因为二者都由取壳后的剖分给出。与 $Q$ 边界的原格边接触已计入 $O(M_0)$，其余按 463 的分界端点和边界分段处理。重合时只取必要端点。这样的平直平面片可用所列顶点三角化。

所以重画后的内部红顶点仍只来自原格顶点和临时端点。分界与真折棱只能在分界端点相接或沿棱重合，折棱本身没有内端点。直链图在新红图中确实是由整条小边组成的。由上节，它满足 563 的弦条件，内部结点 $a+O(S_0)$，未经过的内部红顶点至多 $h+O(S_0)$。临时分组还保证新红边和真正折棱的普通横穿数 $X'$ 为 $O(M_0 A^6)$，用 [561 第 3 节](561_local_fillings_by_the_shorter_of_chord_length_and_switch_density.md#local) 的开三角形见证即可。

<a id="finish"></a>

## 4　代回两层填充

设 $M$ 为 563 的规模。若 $Q$ 为空，以上已结束。否则 $M=O(M_0)$。由 560 及删桥不增度数，
$$
                   \gamma\le j=O(D),\qquad \gamma+j=O(M).
$$
第一式用每个有边界的可定向分支 $\beta_1=2\gamma_U+b_U-1$，$b_U$ 是边界圈数。将 [563 式 (5)](563_exposing_interior_vertices_on_straight_cuts_with_a_chord_above_the_floor.md#scale) 代到两端。局部对数
$$
        L'=\log_2(2+X'/M)
              =O\big(L+\log_2(1+M_0/M)\big).
$$
额外对数和它的平方乘 $O(M)$ 都只有 $O(M_0)$。所有实际内部点数和拓扑数本来都为 $O(M)$，故可先吸收这笔上浮，再用 $S_0 L=O(N)$。后者由 $L=O(\log(2+n))$ 及 $L/A^2=O(1)$ 得到。于是费用为 (1)。$\square$

这个判据与 562 的按桥取小可以分别使用。长直链的好处在于即使其通过的每座桥里都有很多内点，也能把它们一次露到边界。一般墙图的取等方向能否串成足够少次中断的长链，尚未证明。

<a id="english"></a>

## English proof

Use the spatial setting and the parameters $N,X,L,D,E$ of 562. For any bridge deletion set $F$, write $Z_F=\sum_{e\in F}z_e$ and take the resulting surfaces $Q$ at both ends. Use the original synchronized red graph of 191, without cell diagonals. Choose directions on the full graphs by 564, restrict them to $Q$ and split when meeting its boundary. Use only portions with open parts in $Q^\circ$.

Select a subgraph $\Gamma$ of these red edges. Allow ends, turns, branches and crossings on the boundary of $Q$ and at $a$ interior nodes. At every other visited interior red vertex require a free vertex and precisely two opposite selected rays along its chosen direction. Write $h$ for the number of interior original red vertices missed by $\Gamma$, summed at both ends.

**Theorem.** Every such choice gives
$$
         \tau_0=O(N+E+Z_F+D L^2+a L+h\log_2(2+L)).
$$
An interior vertex simply traversed along a chain is charged neither to $a$ nor to $h$. For disjoint proper chords we may take $a=0$. At depth $k=\lceil C\log_2(2+L)\rceil$ with, for example, $C=8/\eta$ from 541, we have $D L^2=O(N)$ by 543. Consequently by 558,
$$
 \tau_0=O\left(N+n^2\mathcal A(L)
                 +\min_{F,\Gamma}\{Z_F+a L+h\log_2(2+L)\}\right)
$$
where $\mathcal A(x)=1+\alpha(\lceil x\rceil+2)$. In particular $Z_F=O(N)$, $a=O(N/L)$ and $h=O(N/\log_2(2+L))$ suffice to remove the mixed-triple loss. If the actual $E$ is also $O(N)$ the exact spatial target follows.

**Lift.** Put $A=2+X/N$, $M_0=N+E+Z_F$ and $S_0=1+n+N/A^2$. By 562 §2 the actual contacts of the red graph with the boundary of $Q$, and $J+V$ of 463, are $O(M_0)$. Use the permanent prescriptions of 463 §2, optionally prescribing all cell-edge contacts with the boundary, using endpoints for overlaps. These points are outside $Q^\circ$.

Simultaneously use 383 §2 on the true overlay inside each full original cell, with $q_0=\lceil A^6\rceil$. Prescribe the endpoints of the $O(N/A^2)$ temporary cut edges. Use the chosen-direction equations and cell hulls of 564 for all prescriptions. Concavity as in 463 gives equality outside $Q^\circ$ and on the temporary edges. The middle volume and the two red meshes with prescriptions cost $O(M_0)$. Write $b$ for the resulting lifted function on one end. The total number of interior tilted peaks is $O(S_0)$.

Break a chain when a temporary endpoint lies in its interior. This adds $O(N/A^2)$ nodes. Every remaining intermediate vertex retains its straight equality from 564, so $b$ is affine on each resulting chain. Interpolation is performed on the full graph before restriction to $Q$. A prescription can change values far away without breaking the remote equalities.

**Retaining the walls.** Preserve the positive-thickness red triangles as in 463 §4. Redraw the equality regions without auxiliary cell diagonals but retaining all original cell-edge portions in $Q$. This still needs only $O(M_0)$ triangles. Indeed each elementary edge of the lifted mesh on a cell side is affine for $b$. If equality holds in its relative interior then the nonnegative concave difference $u-b$ on the edge is identically zero. Such an edge cannot transversely cross a true fold in its interior. Nor can it cross an equality interface, since both come from the lifted mesh. Actual contacts with the boundary of $Q$ are already counted. Other incidences are interface endpoints or boundary subdivisions as in 463. Use the necessary endpoints on overlaps. Triangulate the resulting flat pieces with the listed vertices.

Thus interior red vertices still come only from the original graph and temporary endpoints. A true fold has no interior endpoint and meets an interface only at an interface endpoint or in an overlap. The chains are genuine unions of edges of the new mesh. They satisfy 563 with at most $a+O(S_0)$ interior nodes and $h+O(S_0)$ missed interior red vertices. The temporary grouping also gives $X'=O(M_0 A^6)$ ordinary crossings of the new red edges with true folds by the open-triangle witness of 561 §3.

**Filling.** If $Q$ is empty the work is done. Otherwise its size $M$ in 563 is $O(M_0)$. By 560 and monotonicity of degrees under bridge deletion, $\gamma\le j=O(D)$ and $\gamma+j=O(M)$. Use $\beta_1=2\gamma_U+b_U-1$ for a connected orientable surface with $b_U\ge1$ boundary circles. Apply 563 (5) at the two ends, with
$$
             L'=\log_2(2+X'/M)=O(L+\log_2(1+M_0/M)).
$$
The extra logarithm and its square times $O(M)$ are both $O(M_0)$. Apply this first to the actual interior and topology counts, all $O(M)$, then use $S_0L=O(N)$ since $L=O(\log(2+n))$ and $L/A^2=O(1)$. This proves the theorem. $\square$

This test is independent of the bridge cost optimization of 562. A single straight chain can expose many vertices even when each bridge is expensive to cut. It remains to control how often such chains have to stop in an arbitrary wall diagram.
