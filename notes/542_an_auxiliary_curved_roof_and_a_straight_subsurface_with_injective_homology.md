# 542　曲边屋面只作见证，直边子曲面的同调可以单射进去

2026-12-18 · [English proof](#english) · [叶室](540_a_tree_of_constant_degree_edge_partitions_with_short_leaf_descriptions.md#main) · [受困腔室](541_stopping_in_nonconvex_rooms_by_euler_characteristic_of_the_plates.md#sum) · [四边形](533_contracting_the_quadrilateral_faces_between_marked_seams.md#main) · [完整截面](537_cutting_an_active_roof_by_complete_plane_sections.md#plane)

<a id="main"></a>

## 1　先在曲边子曲面内算拓扑

取 540 的深度 $k$、叶室和选定横穿，以及 541 的 $B_k=(1+k)^2 2^{-k}n^2$、$v_*$。记 $N=1+n^2+m$，遗漏横穿数 $E$，沿用 537 的 $e(S)=\sum_U(\beta_1(U)-1)_+$。

**定理 1。** 在真实的两端图册上可以取 [463](463_extreme_contacts_for_many_permanent_cuts_on_actual_roofs.md#main) 允许的直边子曲面 $Q$，满足
$$
 \begin{aligned}
                e(Q)&=O(B_k+v_*),\\
                H+P&=O(N),\qquad J+V=O(N+E).
 \end{aligned}                                                     \tag{1}
$$
每个选定横穿在 $Q^\circ$ 内。这里 $H,P$ 只计直边剖分和边界，$J,V$ 只计丢失保证的红小段和角。结论对非凸甚至不连通的叶室成立。

<a id="curved"></a>

## 2　控制活跃板的负转角

在每只叶室按 541 取闭的活跃板。只用这些板，在实际相交的各小段上按 337 作上端屋面，下端翻转。开部仍是局部平面投影，边界允许有曲线。各板的原始边界复杂度之和以及活跃相交小段数，在按三重交分段**以前**合计 $O(B_k)$，见 540、541。下面证明全部初始屋面的第一同调秩之和也是 $O(B_k)$。

为算转角，可以在每张板上对曲边作任意细的内接折线替代。保留所有相交小段的端点和原边界角。可以保持每条交段在板内的相接关系。确实，截线在曲边处横截，固定接点后充分短的邻接弦仍位于原有两侧。接点邻域之外，用紧性把不相交的部分分离。在一条正则光滑弧的小邻域中沿切线方向单值，足够细的折线保持弧和边界圈的次序。所需替代可分别在每张板内作，按原先的扇区和直交段接合，拓扑不变。这里构造抽象曲面，折线的细分数不用于最后填充。

每张板在投影平面上这些弦的总绝对转角为 $O((1+k)^2)$，与细分数无关。对相邻两个有向边向量，方向圆上使二者点积符号不同的单位向量总弧长为两边较小转角的两倍。固定一般方向，在每段原光滑弧上按次序看各弦在该方向投影的正负。每次变号之间有导数零点，因为各小弦的符号可以由其参数开区间内的一处导数取得。不同相邻变号使用不同的零点。整个边界上的变号数由原分段数和一般线性函数的临界点数控制，均见 540 第 4 节。沿方向圆积分即得转角界。非竖直板的投影是仿射同构，不改变上述临界点计数的适用性。

在相交小段端点处，代替原边界转角的扇区只另付常数。曲边与真交直线相接处即使两板同时结束也如此。每个三重交按 337 只给完整内圈及凸边界角，不给负转角。用 [337 第 4 节](337_the_intrinsic_surface_of_actual_triangle_intersections.md#negative) 的逐分支支撑方向与欧拉公式，得到所称第一同调秩上界。这个计算不把三重交数乘进初始拓扑预算。

<a id="passive"></a>

## 3　被动板可以只占支撑截面的一部分

每室先只取活跃屋面中含选定横穿的完整分支。在这些分支上，三个活跃标签给出的内顶点合计 $O(v_*)$，因为 541 已把紧邻的活跃腔室定位到相应名单里。

沿其余所有真三角形在这些分支上的**实际**截痕切开，不把被动板接回去。按 540，被动标签的原边不碰该室闭包。即使某个支撑平面与室的交不连通，沿每一条实际截痕走，直到屋面边界之前都没有自由端点。穿过已拼合的真棱时仍为一条连续弧，因在横穿处被动三角形为完整局部平面。不同截痕在屋面内部只有普通横穿，不经过活跃三重交。截痕在原边界的终止也横截且互异，这里用 540 选水平时避开所有真三重交和交段端点。

由一个被动标签给出的闭截痕若围成盘，取**该标签支撑高度的仿射延拓** $h$。$u-h$ 在盘边界为零，盘内必有正最大值或负最小值，只可能在活跃内顶点达到。此处并不需要该板覆盖盘内部。于是 [537 引理 1](537_cutting_an_active_roof_by_complete_plane_sections.md#main) 仍适用。仅保留切开后有选定横穿的完整分支，记两端总和为 $\widetilde S$，则
$$
                             e(\widetilde S)=O(B_k+v_*).          \tag{2}
$$
它的开内部嵌入真实两端曲面，所切开的岸各自留在边界。在 540 保证的闭红小段上，除两头以外只经过一张活跃板的开部，不碰真实交段或室边界，故全段在 $\widetilde S^\circ$ 内。

<a id="straight"></a>

## 4　把必须保住的点和线段装进直边区域

对同一端，在每条室内活跃相交小段上，按室内**全部真实三重交**分段。每一开段内若有选定横穿，就在里面取一条闭标记段，使相应各点都在其相对内部。取一般端点，避开事件。所有标记段合计 $O(B_k+m)$，因为每个真三重交在叶室间不重复。标记段的两岸在 $\widetilde S$ 上按原来规则拼合，整条标记段都在其内部。

每张原三角形每端只画一份平面图。包括三边、所有真交段及本三角形各活跃截片的原始边界。允许曲边。不同室的截片闭包彼此分离，按需合并共用的外框。全体图中不通各自外框的分支合计 $O(n^2+B_k)$，直接数原交段和额外边界圈即可。按 540 取非例外的两端选定红小段作连线。开部不碰该图，端点处只有标记段的支撑直线。互不相交及接点指定侧的论证同 534 第 2 节。

应用 533。该篇的平面计数只画直的标记段和连线。恢复其他障碍时只用到有限图的连通性、标记段附近直通以及闭集分离，所以对额外的曲边一样成立。得到直边区域 $Q_0$，沿标记段接回。其边界规模和相容剖分规模均为 $O(N)$。它保住所有选定横穿及除 $O(N)$ 条以外的上述连线。每个保留的四边形沿标记段落在指定侧，开部不遇板边界或交段，由连通性全在相应片内。窄带可以取得足够小，故
$$
                              Q_0\subset\widetilde S^\circ .
$$
各保留区按扇区构成紧子曲面。矩形窄带盖住拼合端点周围的各自半侧，拼合后端点为边界点。这里还不能从包含关系直接推断第一同调单射。

<a id="fill"></a>

## 5　只补不通外边界的部分

在 $\widetilde S$ 中沿 $\partial Q_0$ 切开。将 $Q_0$ 外**不接触 $\partial\widetilde S$** 的每个补分支连同自身边界加入 $Q_0$，得 $Q$。这些补分支都在 $\widetilde S^\circ$，所以 $Q$ 仍是内部紧子曲面，且 $\partial Q$ 是 $\partial Q_0$ 的整圈子集。

对 $\widetilde S$ 的每个连通分支 $S$，有
$$
                        H_1(Q\cap S)\longrightarrow H_1(S)
                  \quad\text{为单射}.                             \tag{3}
$$
用相容三角化和 $\mathbb F_2$ 系数。若 $Q\cap S$ 中一条闭链在 $S$ 中界出二维链，该二维链在每个剩余补分支内的面系数恒定，因为内部边不在闭链上。每个这样的分支都接触 $S$ 的边界，那里边的系数为零，故整个补分支的系数为零。于是原链已在 $Q\cap S$ 中界出。由 (3)，$Q\cap S$ 各片的第一同调秩之和至多 $\beta_1(S)$。若有非零秩，取超出一的部分时至少可扣一。因此 $e(Q)\le e(\widetilde S)$。

最后核对新增部分的确能用少量直边。$Q$ 在实际屋面的内部，边界只剩 $Q_0$ 的直边圈，不接触曲线切口。把边界画回真实屋面，开边都在真面内，遇真棱只在已记端点处。与全部真交段和三重交一起分开扇区，总直线图规模 $O(N)$。每个开片在 $Q$ 内外的归属固定，按直边三角化即可，故 $H+P=O(N)$。旧的特殊角、遗漏横穿、540 的例外和第 4 节失去的连线给 $J+V=O(N+E)$。结合 (2)、(3) 得 (1)。$\square$

<a id="price"></a>

## 6　边界只需按真正分开的标记段付费

记 $g$ 为第 4 节的标记段数，两端合计。还可以得到
$$
                     P=O(B_k+g),\qquad
                     g=O(B_k+v_*+t),                            \tag{4}
$$
$t$ 数室内恰有两个活跃标签的三重交。后一个不等式直接数标记段所在开段的两个端点。三个活跃标签的端点属于所选活跃分支的闭包，已计入 $v_*$。被动标签则计入 $t$。每个三重交只在一只叶室中，按两端和三对重数有界。

前一个不等式只须把 533 第 3 节的粗估计换为被挡候选面数。候选四边形的边界全部在同一个活跃截片开部。若内部遇到该板的裁剪边界，就完整困住一条边界圈，共 $O(B_k)$ 次。若未遇到，整只四边形都在这个截片中。若仍被挡，它包含一整个真交段，故包含另一标签的原边点。另一标签在该室必活跃，计这样的点只需按活跃相交对的有界倍数收费，合计 $O(B_k)$。因此 $Q_0$ 的边界规模为 $O(g+B_k)$。第 5 节只删整圈，保留的直边开部没有新的真交点，不用补分点。得到 (4)。

[二元链复算](../experiments/verify_room_completion.py)在方格盘、两孔方格盘和一孔及两孔环面上检验第 5 节。938 个子曲面中有 402 个在回填前包含映射的核非零。合计补入 738 个分支后，全部包含映射的核为零，仍有 331 个子曲面的第一同调秩超过一。核的维数用全部三角形边界矩阵的秩、删去子曲面各边所在行后的秩与子曲面自身边界矩阵的秩独立算出。此项只核对回填。

<a id="english"></a>

## English proof

**Curved witnesses and a straight subsurface.** Use the depth $k$, rooms and retained crossings of [540](540_a_tree_of_constant_degree_edge_partitions_with_short_leaf_descriptions.md#english), and $B_k=(1+k)^2 2^{-k}n^2,v_*$ of [541](541_stopping_in_nonconvex_rooms_by_euler_characteristic_of_the_plates.md#english). Write $N=1+n^2+m$ and $E$ for the omitted count. There is a straight subsurface $Q$ on the two actual endpoint atlases as allowed in [463](463_extreme_contacts_for_many_permanent_cuts_on_actual_roofs.md#english), containing every retained crossing in its interior, with
$$
       e(Q)=O(B_k+v_*),\qquad H+P=O(N),\qquad J+V=O(N+E).          \tag{1}
$$
Here $e$ sums $(\beta_1-1)_+$ by component. Rooms may be nonconvex and disconnected.

**Initial topology.** Form roofs using just the active clipped plates and their actual intersections in each room as in [337](337_the_intrinsic_surface_of_actual_triangle_intersections.md#english), reversing heights at the lower end. Before subdivision at triples, the total initial boundary complexity and number of active pair segments are $O(B_k)$ by 540 and 541. We claim the total first Betti number is also $O(B_k)$.

For the turning argument alone replace the curved boundary pieces by sufficiently fine inscribed polygons on each plate. Keep pair endpoints and old corners. At a transverse contact sufficiently short chords at the contact stay on the required sides of the intersection line. Off small contact neighbourhoods disjoint compact pieces are separated. A regular arc is locally a graph along its tangent. Thus sufficiently fine chords preserve the order on arcs and loops, and the same straight intersection segments and sectors can be joined in the abstract surface without changing its topology. The number of these chords will never enter a filling count.

On a projected plate the total absolute turning of the approximating boundary is $O((1+k)^2)$ independently of the fineness. The set of unit directions on which two consecutive oriented edge vectors have opposite signs of their scalar products has length twice the smaller turning angle. For a generic direction each sign along successive chords on a smooth arc occurs as the sign of the derivative of the projected coordinate at some interior parameter of that chord. Each sign change therefore uses a distinct derivative zero. The total number of changes is controlled by the number of original pieces and the critical points from 540, since projection is an affine isomorphism on each plate. Integrating over directions gives the claim. At pair endpoints the new sectors add bounded turn per endpoint, also when both plates end at the clip boundary. Triples give only a full interior link and convex boundary sectors. The supporting-direction and Euler argument of 337 therefore bounds the total first Betti number by $O(B_k)$.

**Passive cuts.** First keep only active components carrying retained crossings. Their full interior links total $O(v_*)$ by 541. Cut each along the actual traces of the other triangles without attaching the new plates. Inactive edges miss the room closure. Even when a plane section has several components, each actual trace has no free endpoint in the roof interior and continues through every joined crease it crosses. The traces avoid active vertices, have only ordinary double crossings in open faces and terminate transversely at distinct boundary points by the level choices of 540. If a closed trace bounds a disk, extend that plate's affine height $h$ over the projection. The difference $u-h$ vanishes on the rim and has a positive maximum or negative minimum at an active interior vertex. The plate need not cover the disk. Thus the topological lemma of [537](537_cutting_an_active_roof_by_complete_plane_sections.md#english) applies. Take the union $\widetilde S$ of the resulting components containing retained crossings. Then
$$
                         e(\widetilde S)=O(B_k+v_*).             \tag{2}
$$
Its interior embeds in the actual roofs. The guaranteed elementary red edges of 540 lie in this interior, since their open parts stay on a common active plate and meet neither a true intersection nor a room boundary.

**Straight core.** On each active pair segment in a room split at all true triples. On each open portion with retained crossings take a closed mark containing them in its relative interior and avoiding events at its ends. There are $O(B_k+m)$ marks since room interiors are disjoint. Glue the prescribed banks as in the actual roof. Each whole mark is interior to $\widetilde S$.

On each original triangle per end draw one graph of the frame, all true intersection segments and the initial boundaries of all its active clips, allowing curved edges. Room closures are separated. Merge shared frame pieces as needed. Across all drawings there are $O(n^2+B_k)$ components off the frames, by counting original segments and added boundary loops. Use the nonexceptional elementary red edges with both endpoints retained as connectors. They have disjoint open parts, distinct endpoints and the prescribed banks as in [534](534_removing_the_boundary_multiplier_from_the_two_partition_cutting_bound.md#english).

In [533](533_contracting_the_quadrilateral_faces_between_marked_seams.md#english) the initial planar graph uses only straight marks and connectors. The remaining obstacles require only connectivity of the finite graph, straight passage near each mark and compact separation, so the added curved edges are allowed. Join the resulting straight regions along the marks. The resulting compact subsurface $Q_0$ has straight boundary and triangulation of size $O(N)$, retaining all the marked crossings and missing only $O(N)$ more connectors. An open quadrilateral starts on the selected bank and meets no true cut or clip boundary, so stays in the required patch by connectedness. Take narrow enough collars. The joined marks have boundary points at the ends of their collars, with sectors recorded separately. We have $Q_0\subset\widetilde S^\circ$. Inclusion alone would not imply an injection on first homology.

**Filling complementary components.** Cut $\widetilde S$ along $\partial Q_0$ and adjoin to $Q_0$ all closed complementary pieces missing $\partial\widetilde S$. The result $Q$ is still compact in the interior and its boundary consists of whole boundary circles of $Q_0$. For each component $S$ of $\widetilde S$ the map
$$
                          H_1(Q\cap S)\longrightarrow H_1(S)
$$
is injective. On a compatible triangulation over $\mathbb F_2$ suppose a cycle in $Q\cap S$ bounds a two-chain in $S$. On each remaining complement component its faces have equal coefficients across all interior edges. That component reaches the original boundary, where the coefficient must be zero. Thus the cycle already bounds in $Q\cap S$. The component ranks in $Q\cap S$ sum to at most $\beta_1(S)$, with at least one subtraction if any rank is positive. This gives $e(Q)\le e(\widetilde S)$.

Finally $Q$ is interior to the actual roof, with only straight boundary circles left. Open boundary edges stay in true faces and meet creases only at recorded endpoints. Draw these boundaries with all true intersections and triples, separating sectors. The whole straight graph has size $O(N)$. Membership in $Q$ is constant on each open piece. Triangulating the included pieces gives $H+P=O(N)$. The original special angles, omitted crossings, exceptions of 540 and lost connectors give $J+V=O(N+E)$. With (2) this proves (1). $\square$

**Boundary refinement.** Let $g$ be the number of marks over both ends and $t$ the number of triples with exactly two active labels in their rooms. Then
$$
                      P=O(B_k+g),\qquad g=O(B_k+v_*+t).          \tag{4}
$$
Count the two ends of the event-free portion carrying each mark. An endpoint from three active labels belongs to a chosen active component closure and is charged to $v_*$. The other triples cost $t$, with bounded multiplicity.

For the first bound use only blocked candidates in the count of 533. Each candidate boundary lies in one active plate interior. If the interior meets its clip boundary, an entire boundary loop is trapped, costing $O(B_k)$ in total. Otherwise the whole quadrilateral is inside that plate. If blocked, it contains a complete true intersection segment and hence an original edge point of another label, necessarily active in the room. Each active pair has boundedly many such original endpoints, costing $O(B_k)$ in total. Thus $Q_0$ has boundary size $O(g+B_k)$. Completion deletes whole circles only. Surviving open sides have no new true events requiring subdivision.

[A binary chain check](../experiments/verify_room_completion.py) tests completion alone on a disk, a disk with two holes and tori with one or two holes. Of 938 subsurfaces, 402 have nonzero inclusion kernel before completion. Filling 738 components in total makes every kernel zero, with 331 first Betti numbers still above one. Kernel dimensions are computed from ranks of the full triangle boundary matrix, its projection to edges outside the subsurface and the boundary matrix of the subsurface.
