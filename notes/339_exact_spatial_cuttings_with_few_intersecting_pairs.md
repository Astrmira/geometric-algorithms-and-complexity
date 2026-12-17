# 339　实际相交对较少时，三维零冲突切割达到目标阶

2026-12-17 · [English proof](#english) · [双侧插值](335_simultaneous_interpolation_in_actual_vertical_gaps.md#main) · [分隔递归](336_separator_hierarchies_below_a_concave_roof.md#main) · [曲面](337_the_intrinsic_surface_of_actual_triangle_intersections.md#main) · [剩余腔室](338_stopping_chambers_by_actual_lower_multiplicities.md#main)

<a id="main"></a>

## 1　以相交对数为参数

给三维空间中的 $n\ge1$ 张有标号闭三角形。以 $I,m$ 分别记有公共点的无序对数、无序三元组数，记
$$
                     R=1+n^2,\qquad N=R+m .
$$
记 $\tau_0$ 为 [151](151_handbook47_cuttings_and_exact_subdivisions.md#general) 的零冲突分割最小规模。四面体内部两两不交，覆盖全空间，开内部不遇任何输入。

**定理 1。** 有
$$
 \boxed{\displaystyle \tau_0=O\big(N+I\log^2(2+n)\big).}       \tag{1}
$$
更细地，在一般位置下令 $\gamma$ 为 [337](337_the_intrinsic_surface_of_actual_triangle_intersections.md#main) 两张完整曲面各分支的亏格之和。有
$$
 \tau_0=O\left(N+(I+\sqrt{\gamma N})\log(2+n)\right).         \tag{2}
$$
特别地，$I=O(N/\log^2(2+n))$ 时达到 $O(N)$。两张曲面均无把手时，只需 $I=O(N/\log(2+n))$。不要求每条原边的投影所遇三角形少，也不指定竖直切片中各段的相交度数分布。

这些是充分条件。对有二次多个相交对的稀疏三重交输入，还可取 [309](309_exact_spatial_subdivisions_with_an_additive_triple_term.md#exact) 和 [333](333_a_topological_obstruction_for_exact_spatial_cuttings.md#main) 的界。本文没有给出任意 $r$ 的抽样稳定性。

**后续。** [342](342_localizing_the_pair_term_to_inverse_ackermann_scales.md#main) 先在完整交叠上切片，把第 (2) 式中相交对的系数压到反 Ackermann 函数的对数。带把手的一项也有新界。

<a id="straight"></a>

## 2　外边界上只反复保留真正需要的点

在 [336](336_separator_hierarchies_below_a_concave_roof.md#main) 中，设原上界 $u$ 在外边界上能用 $P_0$ 条仿射直边表示。每段内部角度都是 $\pi$，各段端点都是红顶点。初始蓝图也只用这些边界点。红图边界可有任意额外分点。则 336 式 (1) 中的 $P\log^* M$ 可改为
$$
                            P_0\log^* M.                       \tag{3}
$$

**证明。** 蓝图只加入严格极大点等内部保护点。不加外边上的冗余红分点。分隔树从细到粗时整个外边界的高度不动，每一条省略的红边界分点处始终有原上界的值。因此 334 的最大值原理仍适用。蓝图每轮计费直接使用 $P_0$。

红图从粗到细时保留原来的 $P_0$ 个端点和所有切口的端点，切口边仍按每条原红小边计。外边界两相邻保留点间是一条直线，现有高度沿这条线仿射。删点或补入新切口端点都不改变这条边界上的函数。因而在每个子片上用 334 引理 2 时可跳过这中间的分点。检查 334 定理 1 仍按原红剖分的全部顶点做，跳过的点由未变的外边界函数保证。片内要保留的原顶点都属于该片，三角形数仍受相应 $O(q_i)$ 控制。到最小层才恢复完整底面。于是每轮边界计数至多 $P_0+O(D_{i+1})$，其余证明不变。$\square$

<a id="assembly"></a>

## 3　只处理边界腔室

先用一般位置。照 [194 §2](194_vertices_next_to_boundary_chambers.md) 区分真腔室。无界者或闭包触及输入原边者称为边界腔室。其他腔室均为有界凸多面体，每个顶点为三重交，局部重数有常数界，直接取锥合计 $O(m)$。将无界腔室限在外框内。按 [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result) 加入辅助墙，只保留在边界腔室内的格。191 的配对跨越同一真腔室内的开间隙，故两端图册均选取了完整连通分支。由 [337](337_the_intrinsic_surface_of_actual_triangle_intersections.md#main)，两图合计第一同调维数 $\beta\le4I$，亏格之和不超过 $\gamma$。

令 $m_\partial$ 为边界腔室闭包用到的三重交数，$H=1+n+I+m_\partial$。由 337 的直接拼合，每张保留图册的直边界段数及相合蓝三角形数都是 $O(H)$。为说明局部化，先在每只真三角形上沿实交段切开，只数选中面片周界。原边、交段端点及三重交处每次计常数，每条直段都有端点，实际使用的三重交必在保留的闭包。对这些面片补三角化，不必恢复其他腔室的剖分。裂缝两岸均计。各直边界段端点都是原红图中真实的角或分点，因为原未配对边上端或下端仿射、每段内部角度为 $\pi$。也可在已有直边上补入同阶的共同端点。

两图使用完整 $D_C$。按 [335](335_simultaneous_interpolation_in_actual_vertical_gaps.md#main) 选择同一红剖分及 $l_C\le b\le a\le u_C$。红图大小合计 $O(N)$，中间层在各红三角形上直接取锥。上图填 $a\le z\le u_C$，下图翻转后填 $-b\le -z\le-l_C$。每图内部只需保护 $O(n)$ 个严格极大点。用 336 和 (3)，总费用为
$$
         O\left(N+H\log^* N+
                     (n+I+\sqrt{\gamma N})\log(2+N)\right).    \tag{4}
$$

说明空间有效性。每一轮内的各个开体积逐格包含在原竖直空隙内，沿一般竖线按高度次序拼合。不同格在一般投影位置上的开间隔互不重叠。因而实际四面体的开内部也两两不交。若一只开四面体遇到输入，在其中可取真面相对内点，投影避开有限条红边和全部辅助切口。此时正位于某格的开竖直间隔，矛盾。对二维面上的内部拼接也可如此取点。取闭包覆盖整个外框，再按 151 补外部。

<a id="sum"></a>

## 4　消去三重交上的迭代对数

写 $T=\log^*N\ge1$。由 [338 推论 2](338_stopping_chambers_by_actual_lower_multiplicities.md#main) 及加权算术几何平均，有固定 $0<\eta<1$ 使
$$
   T m_\partial\le C m^{1-\eta}\big((n+I)T^{1/\eta}\big)^\eta
           \le C'\big(m+(n+I)T^{1/\eta}\big).
$$
其中 $m=0$ 时直接取零。$N=O((2+n)^3)$，对任意固定指数 $c$ 有 $(\log^*N)^c=O_c(\log(2+n))$，例如用 $\log^*N=O(1+\log\log(3+N))$ 即可。故 (4) 给 (2)。再用 $2\gamma\le\beta_1(S^+)+\beta_1(S^-)\le4I$ 以及
$$
          \sqrt{I N}\log(2+n)\le (N+I\log^2(2+n))/2
$$
得 (1)。一般退化输入用 [151 §3](151_handbook47_cuttings_and_exact_subdivisions.md#general) 取极限。有限个本来不相交的二元组和三元组均可同时保持不相交，故 (1) 的参数不增。(2) 的拓扑参数只在指定一般位置下使用。$\square$

<a id="english"></a>

## English proof

**Theorem.** For $n\ge1$ labeled closed triangles in space write $I,m$ for their numbers of intersecting pairs and triples, $N=1+n^2+m$. The minimum size $\tau_0$ of a full-space subdivision into simplices with pairwise disjoint interiors avoiding every input satisfies
$$
                      \tau_0=O(N+I\log^2(2+n)).
$$
In general position let $\gamma$ be the combined genus of the two full atlases of [337](337_the_intrinsic_surface_of_actual_triangle_intersections.md#main). Then
$$
               \tau_0=O\left(N+(I+\sqrt{\gamma N})\log(2+n)\right).
$$
In particular $I=O(N/\log^2(2+n))$ suffices for linear cost in $N$. Without handles $I=O(N/\log(2+n))$ suffices.

**Straight boundary subdivisions.** In [336](336_separator_hierarchies_below_a_concave_roof.md#main), suppose the original boundary uses $P_0$ straight segments of affine roof height, each with angle $\pi$ at all interior points. Their endpoints are red vertices and form the original blue boundary list. The red mesh may subdivide them arbitrarily. Replace the repeated charge $P\log^* M$ by $P_0\log^* M$.

Indeed, on the blue ascent omit the additional red boundary points. The entire boundary function is unchanged, so the maximum principle of 334 still compares heights at every original red vertex. On the red descent keep all $P_0$ endpoints and all endpoints of the cuts, the latter subdivided into original red edges. Between consecutive retained points on the original boundary the height remains affine. Adding endpoints at the next level or suppressing intermediate points in 334 Lemma 2 preserves that function. Again test the maximum principle on the complete red mesh. The active vertices are still from the parent red piece, so its mesh size remains $O(q_i)$. Each round uses at most $P_0+O(D_{i+1})$ boundary edges. Use the full floor at the final level.

**Assembly.** In general position process only chambers unbounded or incident in closure to an original relative boundary as in [194](194_vertices_next_to_boundary_chambers.md). The others are bounded convex polyhedra, filled by coning at total cost $O(m)$ by bounded multiplicity at true triples. Restrict to a surrounding tetrahedron. The vertical walls of [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result) split chambers, and every endpoint pairing crosses an open gap within one chamber. Thus whole components of each atlas are retained. Their combined first Betti number is at most $4I$ by 337, their genus at most $\gamma$.

Write $m_\partial$ for the number of true triples incident to the retained chamber closures, $H=1+n+I+m_\partial$. The retained straight boundary lists and compatible blue meshes have size $O(H)$. Indeed count selected patch perimeters on actual triangles slit along intersection segments. Each segment has endpoints, charged with bounded multiplicity to original corners, pair endpoints and triples used by the selected patches. Complete their triangulations with these vertices, counting both banks of a slit. The endpoints needed on unpaired sides are on the red boundary lists since each original open unpaired edge is straight of angle $\pi$ with affine height.

On the full footprints $D_C$ take the common red triangulation and the functions $l_C\le b\le a\le u_C$ of [335](335_simultaneous_interpolation_in_actual_vertical_gaps.md#main). The red meshes and the layer from $b$ to $a$ have size $O(N)$. For the upper layer with floor $a$ and the reflected lower layer with floor $-b$, only $O(n)$ strict interior maxima need protection. Apply 336 with the straight boundary estimate to obtain
$$
        O\left(N+H\log^*N+(n+I+\sqrt{\gamma N})\log(2+N)\right).
$$
On generic vertical lines the successive layers are ordered within individual gaps, whose open intervals are disjoint. This gives disjoint tetrahedral interiors. If an open tetrahedron met an input, it would contain a relative interior point of that input projecting off all red edges and artificial seams. That point would lie strictly inside an original gap, a contradiction. Closure gives coverage. Complete the exterior as in [151 §3](151_handbook47_cuttings_and_exact_subdivisions.md#general).

**Summation.** Set $T=\log^*N\ge1$. By [338](338_stopping_chambers_by_actual_lower_multiplicities.md#main) and weighted arithmetic-geometric mean,
$$
       Tm_\partial=O\left(m^{1-\eta}((n+I)T^{1/\eta})^\eta\right)
                    =O(m+(n+I)T^{1/\eta})
$$
for fixed $0<\eta<1$. Any fixed power of $\log^*N$ is $O(\log(2+n))$ as $N=O((2+n)^3)$. This proves the genus bound. Use $2\gamma\le4I$ and $2\sqrt{I N}\log(2+n)\le N+I\log^2(2+n)$ for the other one. Apply the limit in 151 to the latter, preserving every empty pair and triple under small perturbations. $\square$

For dense pairs and few triples one can still take the minimum with [309](309_exact_spatial_subdivisions_with_an_additive_triple_term.md#exact) or [333](333_a_topological_obstruction_for_exact_spatial_cuttings.md#main). The result concerns zero conflicts and does not show stability under sampling at arbitrary scales.
