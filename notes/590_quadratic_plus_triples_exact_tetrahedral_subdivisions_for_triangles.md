# 590　三维三角形的零冲突分割只需二次项加三重交数

2026-12-18 · [English proof](#english) · [手册第 7 问](151_handbook47_cuttings_and_exact_subdivisions.md#sparse) · [前一上界](570_removing_the_mixed_triple_loss_in_exact_spatial_subdivisions.md#main) · [截线](589_a_disk_cut_system_on_actual_plates_with_summable_logarithmic_widths.md#main)

<a id="main"></a>

## 1　精确端

**定理 1。** 给定空间中 $n\ge1$ 张有标号的闭三角形，令 $m$ 为具有公共点的无序三元子族数。存在覆盖空间、开内部两两不交的闭四面体分割，每只四面体的开内部都避开全部输入，四面体总数满足
$$
                         \boxed{\tau_0=O(n^2+m).}                  \tag{1}
$$
外部使用通常的无界单形。可以添加点，不要求相邻单形在公共面上使用同一剖分。分割只按开内部冲突，不能由此推出面相合三角化或二叉空间分割的同阶界。

这是 [151 命题 2](151_handbook47_cuttings_and_exact_subdivisions.md#sparse) 在三维的结论，因而也给出 $r=n$ 所需的界，在这一端甚至可把每格容许的一个冲突降到零。小于 $n$ 的一般 $r$ 仍需控制样本外冲突。高维未在这里处理。

<a id="choose"></a>

## 2　哪些切口要达到真实高度

先在三维一般位置的大四面体内证明。固定竖直方向和原边次序，取 [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result) 的凸格与 [191](191_gluing_caps_after_shortening_vertical_walls.md#sides) 的同步墙边。用 [335](335_simultaneous_interpolation_in_actual_vertical_gaps.md#main) 的完整投影多边形和两端有序插值。两端各自取朝外为正的高度，下端翻转。原高度记为 $u$，本端插值以下称为下层。$N=1+n^2+m$。以下费用均按两端合计。

在 589 的 $Q$ 上用原墙轨道和森林外截线 $\gamma_i$，应用 [587](587_cutting_a_surface_by_first_visits_to_transverse_tracks.md#main)。由 589，轨道数和截线数均为 $O(N)$，$\sum_i\log_2(2+q_i)=O(N)$。故有

* 截线子段 $H$，段数及与全部原墙的相遇次数均为 $O(N)$；
* $T=Q_H$ 上沿原墙的正常弧 $R$，每条两端在 $H$ 上，开部不遇 $H$、$\partial Q$ 或原同步顶点，切开 $R$ 得盘；
* $T$ 上其余截线段 $\mathcal D$，张成相对一维同调。对 $l_\delta=|\delta^\circ\cap R|$ 有
$$
                    \sum_{\delta\in\mathcal D}\log_2(2+l_\delta)=O(N).       \tag{2}
$$

只对 $H$ 和 $Q$ 内部以外的部分要求下层达到 $u$。尤其不把 $R$ 横穿真正折棱之处也钉住。

<a id="pin"></a>

## 3　实际抬高，保留原墙上的仿射性

每端在完整原图册上指定如下点取 $u$ 的值。

1. $Q$ 内部以外的一切原交叠顶点，含外框给出的屋面。
2. $\partial Q$ 及 $H$ 的所有端点、拐点、必要分点，与原墙的全部相遇点。边界遇真正折棱已经分段。把 $H$ 的各选中段端点都列入，包括后来并入较长直段的分点。

第 1 项由 589 和 190 至多 $O(N)$ 次角，第 2 项也只有 $O(N)$ 次。此处只数原墙，不数穿过原临时三角剖分对角线的次数。按 [340 第 2–4 节](340_independent_cuts_on_the_two_endpoint_surfaces.md#raise)，上、下图册独立地在各自原格边上加点、使直边取值凹、取上凸壳。写新下层为 $b$。原格上 $b$ 凹且不超过 $u$。两端不会交错，夹住的中间凸体合计可按 $O(N)$ 只四面体填完。新下层可以保留原墙，不必保留原对角线。

在每只原格的每个真仿射片上，$Q$ 内部以外的多边形块全部顶点已指定。边界遇原格边已分段，遇真折棱也已分段。因此在整个外部有 $b=u$。同样沿 $H$ 的每一小段都由弦不等式得到等高。这里用的是 [463 第 2 节](463_extreme_contacts_for_many_permanent_cuts_on_actual_roofs.md#pin) 的等高论证，本次可以列入全部边界和红图的交点。**不加临时分隔**。在 $Q$ 内部，允许减去仿射函数后仍可能成为 $b$ 严格极大点的顶点，除在 $H$ 上的外，至多 $O(1+n)$ 个。确实未升高的极大点传回原插值，未指定但升高的点有一条取等的对向弦，指定点在切开后已全在边界或外部。用 335 的原极值界即可。

$\partial Q$ 和 $H$ 的各段上 $b=u$ 仿射。它们不会横穿本格上壳的真折线，可在各仿射片内用作约束边作三角剖分。只需原上壳顶点、已列入的点和原墙边，规模 $O(N)$。切回 $T$ 时保留所有内部原墙，包括零厚度区里的墙。**每一条 $R$ 都在一条原同步墙边上**，它的开部不遇第 1、2 项的任何点。340 沿每个格的支撑边给出的恰是相邻分点间的线性插值。两岸沿本端原配对同步，另一端加点不传来。故 $b$ 在每条 $R$ 上仿射，即使 $u$ 在上方换过许多次真面。$R$ 端点都是已登记的 $H$ 接点，必要时沿墙再分开。

<a id="finish"></a>

## 4　先取上层，再在盘内填充

在 $T$ 上给 $u$ 另画一份蓝剖分。保留真折棱、边界、$\mathcal D$ 和上节仍在内部的所有可能严格峰，不画原墙。真折棱和 $\mathcal D$ 不在内部相遇。它们的端点均在边界，内部新增顶点只需这些峰。按 589 的真面三角化，在切口处分开扇区，加入指定点和必要的边界分点。两图总规模 $M=O(N)$，蓝内点 $z=O(1+n)$。

由 (2) 和 [588 定理 1](588_filling_over_affine_cut_arcs_using_a_second_relative_generating_family.md#main)，两端剩下的费用为
$$
          O\big(N+(1+n)\log_2^2(2+N)\big)=O(N)
$$
因为 $m\le\binom n3$。每个原格的原竖线区间按顺序由上端、中间、下端分配。跨格的填充只用本端实际配对。取一般投影点时所有这些开区间互不相交，全部在一个真正空隙内。故各四面体的开内部互不相交。它们也避开输入。具体地，在配对墙处，只要高度严格夹在剩余两层之间，墙两侧都在同一真实空隙内。真面只能在高度端点，墙接头处同理由 [335 第 2 节](335_simultaneous_interpolation_in_actual_vertical_gaps.md#links) 的内部扇区成立。或者若有输入进入某只开四面体，该输入的相对开片也进入，投影含一个开集，与一般竖线上的分配矛盾。有限闭体的并含稠密集，故覆盖大四面体。

按 [151 第 3 节](151_handbook47_cuttings_and_exact_subdivisions.md#general) 作一般位置极限。原来无公共点的三元组在充分小扰动下仍无公共点，故三重交预算不增加。丢弃退成低维的极限四面体，满维极限仍覆盖且内部不交。原输入若进入极限单元内部，保留相同凸组合的扰动点也会进入近似单元内部，矛盾。外部加常数只无界单形，证明 (1)。$\square$

<a id="remaining"></a>

## 5　与任意参数切割的区别

若 $n/r$ 为固定有界量，直接用 (1) 即达 $O(r^2+m(r/n)^3)$。若 $n/r$ 无界，抽一个期望大小为 $r$ 的样本，(1) 保证样本的精确分割期望规模为 $O(r^2+m(r/n)^3)$。要沿这条途径解决三维任意参数，还须对某种选择的分割控制
$$
       \mathbb E\sum_\Delta (r\,w_S(\Delta)/n)^3.
$$
横截弧、生成森林和下层插值均可依赖整个样本。仅由四面体的几何维数或上式的单元个数，不能得出这一冲突矩。是否能直接给高冲突区域分配局部重建费用，是与 (1) 分开的下一问。

<a id="english"></a>

## English proof

**Theorem.** For $n\ge1$ labeled closed triangles in space let $m$ count unordered triples with a common point. There is a covering by closed tetrahedra with disjoint interiors, all interiors avoiding the input, of size
$$
                               O(n^2+m).
$$
Allow Steiner points, the usual unbounded simplices outside a bounding tetrahedron, and nonmatching subdivisions of common faces. This establishes the spatial exact requirement of Proposition 2 in Note 151, including the end $r=n$ with zero conflicts. The general sampling parameter and higher dimensions require separate arguments.

First take general position in a bounding tetrahedron. Fix the viewing direction and original edge order. Use the convex cells of Note 190, synchronized wall edges of Note 191, and the ordered interpolation on the complete projected polygons in Note 335. Orient each end upward in its own coordinates, reversing the lower end. Write $u$ for the true roof. Put $N=1+n^2+m$ and sum all costs over both ends.

Apply Note 587 to the subsurface $Q$, wall tracks and rejected-bridge sections $\gamma_i$ of Note 589. There are $O(N)$ tracks and sections with $\sum_i\log_2(2+q_i)=O(N)$. Obtain $O(N)$ selected section intervals $H$ meeting the original walls a total of $O(N)$ times. On $T=Q_H$ the resulting proper arcs $R$ run on walls, end on $H$, and avoid $H$, $\partial Q$ and original synchronized vertices in their interiors. They cut to disks. The remaining section arcs $\mathcal D$ span relative first homology, with
$$
                 \sum_{\delta\in\mathcal D}
                    \log_2(2+|\delta^\circ\cap R|)=O(N).
$$

On the complete end atlas prescribe true heights at all original overlay vertices outside the interior of $Q$, including the outer roof. Also prescribe the endpoints, corners and necessary subdivisions of $\partial Q$ and $H$, including all contacts with original wall edges, all boundary crossings of true creases and all selected interval ends even when consecutive intervals merge. There are $O(N)$ incidences by Notes 589 and 190. Ignore crossings with temporary interpolation diagonals.

Apply Sections 2–4 of Note 340 independently to the two ends. Add points to the wall lists on the given end, enforce concavity on straight sides and take the upper hull in each cell. The new floor $b$ is concave in each original cell and at most $u$. The two floors remain ordered and their convex middle bodies cost $O(N)$ tetrahedra. Keep original walls and discard temporary diagonals. Within each true affine piece of each cell all vertices of the polygonal parts outside the interior of $Q$ have been prescribed. Hence $b=u$ there by the argument of Section 2 of Note 463. On $H$ the same follows from the chord inequality. No temporary separators are added. Only $O(1+n)$ interior vertices of $T$ can be strict maxima of $b$ after affine tilting. Unraised maxima were maxima for the original interpolation, covered by Note 335. Raised unprescribed vertices have a tight chord through them. All prescribed vertices have been exposed or removed.

The straight pieces of $\partial Q$ and $H$ have affine $b=u$, so cannot cross a true bend of the cell hull transversely. Include them in straight triangulations of the flat pieces using only the hull vertices, prescribed points and original wall edges. This takes $O(N)$ triangles. Retain every original wall on restriction to $T$, including in zero gaps. Each arc of $R$ is contained in one synchronized wall edge and has no prescribed point in its interior. The construction of Note 340 on a supporting side gives exactly linear interpolation between consecutive subdivisions. The two banks on this end are synchronized and additions on the opposite end do not propagate here. Thus $b$ is affine on each entire arc of $R$, regardless of the number of roof switches above. Its ends are registered contacts with $H$.

On $T$ triangulate $u$ separately, keeping true creases, boundary, $\mathcal D$ and the remaining possible strict peaks. Do not impose the wall drawing on this mesh. True creases and remaining section arcs have boundary endpoints and disjoint interiors. Use the true plates of Note 589 with the sectors opened at cuts, adding the prescribed peaks and required boundary subdivisions. Both triangulations together have size $M=O(N)$, with $z=O(1+n)$ upper interior vertices. Note 588 now bounds the remaining cost by
$$
                  O(N+(1+n)\log_2^2(2+N))=O(N)
$$
since $m\le\binom n3$.

On generic vertical lines the upper, middle and lower intervals partition each original cell interval in order. Only actual end pairings are used across cells. All open intervals are disjoint and inside true gaps, so tetrahedron interiors are disjoint. A triangle entering any open tetrahedron would have a relatively open patch there whose projection contains an open set, impossible by the generic lines. Finite closed coverage of a dense subset covers the bounding tetrahedron.

Finally take the general-position limit of Section 3 of Note 151. Previously empty triples remain empty for sufficiently small perturbations, so the budget does not increase. Drop degenerate limiting cells. Full-dimensional limits still cover with disjoint interiors. A conflict in a limiting interior would persist by keeping the same convex combination of input vertices. Add the constant number of exterior simplices.

When $n/r$ is bounded this already has size $O(r^2+m(r/n)^3)$. On a sample of expected size $r$ drawn independently, the exact cost has this expectation as well. For unbounded $n/r$ the analogous bound on the expected sum of $(r w_S(\Delta)/n)^3$ is a further requirement of the sampling approach. The choice of forest, sections and floor interpolation may depend on the whole sample.
