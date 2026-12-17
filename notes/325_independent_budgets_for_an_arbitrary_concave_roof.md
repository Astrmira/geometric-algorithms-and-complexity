# 325　任意凹屋面和任意朝向的下片，两个冲突预算的紧阶

2026-12-17 · [English proof](#english) · [柱形屋面和同时下界](324_one_disjoint_input_for_all_cutting_scales.md#input) · [闭多边形的分层](226_thinning_closed_polygons_below_a_fixed_roof.md#result) · [完整标签](229_full_columns_below_a_roof_and_true_intersections.md#local)

<a id="main"></a>

## 1　去掉柱形和下片平行条件

在三维空间给 $u$ 张上片和 $v$ 张下片，均为有标号、非竖直的闭三角形。对一个包含所有投影的矩形上的凹函数 $F(x,y)$，上片全在图像上，下片全在图像上或以下。各开单元的两类冲突预算分别为非负整数 $A,B$。写
$$
               U=u/(A+1),\qquad V=v/(B+1).
$$

**定理 1。** 在下片的投影开内部两两不交的族上，内点不交单形切割的最坏最小规模为
$$
                  \boxed{\Theta(1+U+V\log(2+U)).}                 \tag{1}
$$
只要求覆盖也是同阶。每对 $u,v$ 的下界同时适用于全部 $A,B$，可以要求所有输入两两不交且下片的闭投影两两不交。上界允许上片有任意多重合，$F$ 也不必分片仿射。

下界用 [324](324_one_disjoint_input_for_all_cutting_scales.md#main) 的同一构造，最后作其中的剪切。两类的地位不对称。当上片预算很宽时，每张下片不必再付关于下片总量的对数。

**更一般的上界。** 只看下片。记 $I$ 为投影开内部有公共点的无序对数，$d$ 为开投影最大深度，$J$ 为同一开投影点名单内三维原片真实相交的无序对数的最大值，$m_-$ 为真实相交三元组数。设 $b=B+1$，$G=1+V+I/b^2$。令 $t$ 为 §2 的外屋面所用平面数，$D=1+\min(t,V)$。有上界
$$
 \boxed{O\!\left(
   t+G\left(\log(2+DV/G)+d/b+J/b^2\right)+m_-/b^3\right),\qquad
                    t=O(1+U).}                                   \tag{2}
$$
(1) 中 $d\le1$，$I=J=m_-=0$。给定一份输入，若能直接选用更少的外支撑，也可用实际的 $t$ 代入。

<a id="dual"></a>

## 2　在平面参数空间取网，每个顶点只漏少量上片

上片所在平面写成 $z=h_i(x,y)=a_i x+b_i y+c_i$。因 $F$ 凹且在一整个非退化三角形上等于 $h_i$，故 $F\le h_i$ 在全矩形上成立。否则将一个违反点与该三角形内部点相连，在靠内部点处就会违反。可以用全部这些平面取小代替 $F$，扩大矩形使全部输入投影严格在框内。无上片时直接取一个足够高的常平面。

取 $a=\lfloor A/4\rfloor+1$。在三维参数点 $(a_i,b_i,c_i)$ 上，用[半空间线性强网](https://arxiv.org/abs/1410.3154)选 $O(1+u/a)$ 个标号，使每个含至少 $a$ 个点的开半空间都被选中。相同点按重数，允许重复时可按 [224](224_affine_separators_from_halfspace_nets_and_obstructed_chords.md#packing) 的有限迹处理。若 $a>u$ 可只取一个平面，空表用上述常平面。以所选 $t$ 个平面取小，记作 $F^+$。它仍支配所有输入。

**断言。** 任何闭四面体 $\sigma$，只要在框内且 $z\le F^+$，其开内部最多遇 $A$ 张上片。

对每个顶点 $(x,y,z)$，满足 $h_i(x,y)<z$ 的参数点落在一个没有网点的开半空间里，所以至多 $a-1$ 个。若四面体开内部遇到上片，一定有某个顶点在这张上片的支撑平面严格上方。四个顶点合计至多 $4(a-1)\le A$。判据只使用四面体的位置，后续可改变剖分。

在大框内从 $F^+$ 到框顶直接按其仿射片及投影三角化。凸体的面边顶点总数为 $O(t)$，这里上、下片均无冲突。余下步骤不用再检查上片。

<a id="primal"></a>

## 3　在原空间取网，减少要和下片交叠的屋面片数

若 $t\le 1+V$，直接用 $H=F^+$。否则，在全部 $3v$ 个下片顶点上取半空间强网，使每个含至少 $b$ 个顶点的开半空间被命中，网点数为 $O(1+V)$。$b>3v$ 时可用空网。在矩形四角补四个同高低点，高度严格在全部输入和全部 $F^+$ 以下、框底以上。取网点与低点的凸包的上边界为 $H$。它是定义在全矩形上的凹折面，$H\le F^+$，共有 $O(1+V)$ 个面和边。即使所有网点为空也有四角处的平面。

**两屋面之间。** 从矩形框底到 $H,F^+$ 的两个实体是嵌套凸多胞体。用 [Chazelle–Shouraboura 定理 2.1](https://link.springer.com/content/pdf/10.1007/BF02570716.pdf#page=6) 在线性规模内分割壳层，有公共面时按 [225 §2](225_sharp_cost_between_a_concave_roof_and_a_terrain.md#upper) 收缩内体并取极限。此处只需 $O(t)$ 只四面体。

任取壳层的一只满维四面体。它的开内部和内凸体不交，故有一个**开半空间**包含该开内部并避开内凸体。由凸分离可取，等号平面不能穿过开内部。该开半空间没有下片网点，只能含至多 $B$ 个下片顶点。每张进入开内部的下片至少有一个顶点在这个半空间里。所以所有壳层四面体都已满足两类预算。论证不要求分割算法把每只四面体指定到一张内体的面上。

两个情形现在都有 $O(D)$ 个屋面边和顶点。$H$ 以上均已处理，余下只算 $H$ 以下的下片。特别地，选过下片网时，每个 $H$ 的仿射支撑面上方严格违规的下片标签至多 $B$ 个。未选下片网时根本没有下片超过 $H$。

<a id="sample"></a>

## 4　以新的屋面复杂度重新计算下片费用

下面给出使用 226、227、229 所需的参数核对。先固定两张屋面。每张下片裁到 $z\le H$ 后投影得凸多边形 $P_i$，以 $z=h_i^-$ 表示下片高度。在一般位置下
$$
              \sum_i|\partial P_i|=O(v),\qquad
              \sum_i\#(\partial P_i\text{ 与屋面真折线的普通横穿})
                                      = O(vD).                     \tag{3}
$$
第一项中，若 $H=F^+$，未裁掉任何部分。否则，除了原来的三边，在每张屋面仿射面上，每个违规标签至多给一条裁边，新增合计 $O(B(1+V))$。有下片网且 $b\le3v$ 时此数为 $O(v)$。若 $b>3v$，用空网及四个低点，所有 $P_i$ 都为空。第二项只用原投影边与屋面直边的交点。两只多边形的边界相交次数有常数界，原边与凸周界交至多两次，两条新增边相遇则在 $h_i^-=h_j^-$ 上还等于凹函数 $H$，见 [227 §3](227_cuttings_for_triangles_on_and_below_a_concave_roof.md#foot)。这样的相交只向 $I$ 收费。

对下片以 $p=1/b$ 抽取完整的 $P_i$，屋面固定。沿用 [226 定理 1](226_thinning_closed_polygons_below_a_fixed_roof.md#result) 的特殊角总度和普通横穿数，分别记为 $M,X$。在 $p$ 和 $p/2$ 都有
$$
            \mathbb E M=O(D+pv+p^2 I)=O(G),\qquad
            \mathbb E X=O(pvD)=O(VD).
$$
取 $q=\max(1,VD/G)$，两种入样率都用这个参数。226 的正厚层成本期望为 $O(G\log(2+VD/G))$，末步成本期望为 $O(G)$。前者只计开内部与下片的冲突，后者先计开投影与 $\partial P_i$ 的冲突。每类都有同阶的 $1+(p w)^3$ 总和期望界，其中 $w$ 取各自的冲突数。这是 [227 §4](227_cuttings_for_triangles_on_and_below_a_concave_roof.md#moment) 的删样存留和补回估计，因 $P_i$ 已固定，不会因抽样而重新裁边。

正厚层对违规单元按下片支撑平面补切。末步按 [229 §3](229_full_columns_below_a_roof_and_true_intersections.md#apply) 先补切周界冲突，再对完整进入的标签用真实相交计数。后一批的每张片在子四面体内都是完整截面，数目及其实际交对至多为 $d,J$，实际三重交在所有子四面体开内部合计至多为 $m_-$。当 $B\ge2$ 时用 $\lfloor B/2\rfloor,\lceil B/2\rceil$ 分别补切，尺度同 $b$ 差常数。$B=0,1$ 时两批都取精确排列即可。末步总计
$$
                 O\big(G(1+d/b+J/b^2)+m_-/b^3\big).
$$
所有补切都在 $F^+$ 以下。§2 的判据不需要把上片冲突再分给另一个步骤。

一般位置只须扰动下片，可先在原投影内略收缩，再向下略移，保持相对每个固定支撑平面的非违规标签仍不违规。继续微扰可同时保持全部原有空交及投影包含，故 $I,d,J,m_-$ 不增。用固定屋面，按 [151 §3](151_handbook47_cuttings_and_exact_subdivisions.md#general) 取顶点极限，返回原输入。框外无冲突。至此得到 (2)。$\square$

<a id="english"></a>

## English proof

**Theorem.** Take $u$ nonvertical triangles on the graph of a concave function on a rectangle in the plane and $v$ nonvertical triangles below or on that graph. The open simplex allowances are $A$ top and $B$ bottom conflicts. Write $U=u/(A+1)$ and $V=v/(B+1)$. If the bottom projection interiors are pairwise disjoint, the worst minimum size for both a simplicial cutting and a cover is (1). For every $u,v$ one disjoint input realizes the lower bound for all allowances, with the closed bottom projections disjoint. This follows from the sheared construction of Note 324.

We prove the more general upper bound (2). Among the bottom triangles let $I$ count pairs with overlapping open projections, $d$ be maximum open projection depth, $J$ be the maximum number of true intersecting pairs on a list of open projections containing the same point, and $m_-$ count triples with a common point. Put $b=B+1$, $G=1+V+I/b^2$, and $D=1+\min(t,V)$ with the outer support count $t$ below.

**Dual net.** Each top affine plane $h_i(x,y)=a_i x+b_i y+c_i$ supports the graph from above. A violation would propagate along a segment to the interior of the triangle by concavity. Replace the graph by the minimum of all these planes, on a larger rectangular frame if needed. In the absence of top triangles take a high constant plane.

Use a [linear halfspace net in three dimensions](https://arxiv.org/abs/1410.3154) on the parameter points $(a_i,b_i,c_i)$ to meet every open halfspace containing at least $a=\lfloor A/4\rfloor+1$ points, counting multiplicity. Open traces on a finite list can be preserved by a small threshold shift, and repeated points by finite perturbation. Take $t=O(1+u/a)$ supports and let $F^+$ be their minimum, taking just one support if $a>u$ or the high plane for an empty family. This roof dominates the input.

Any tetrahedron in the frame below or on $F^+$ has at most $A$ top conflicts. At each vertex the parameter halfspace corresponding to $h_i(x,y)<z$ avoids the net, so it contains at most $a-1$ labels. Every top triangle hitting the open tetrahedron has some vertex of the tetrahedron strictly above its supporting plane. The four counts suffice. Above $F^+$ triangulate up to the box top at cost $O(t)$ using its affine pieces, with no conflicts.

**Primal net.** If $t\le1+V$ put $H=F^+$. Otherwise take a linear halfspace net on the $3v$ bottom vertices hitting all open halfspaces with at least $b$ occurrences. Use the empty net when $b>3v$. Add a low point at each of the four frame corners, all at a common height below the inputs and the whole outer roof, above the box bottom. Let $H$ be the upper hull of this set. Then $H\le F^+$ and $H$ has complexity $O(1+V)$.

The two hypographs down to the box bottom are nested convex polytopes. Apply [Chazelle and Shouraboura, Theorem 2.1](https://link.springer.com/content/pdf/10.1007/BF02570716.pdf#page=6) to triangulate the intervening shell in $O(t)$ tetrahedra, taking a limit from strict nesting as in Note 225 if needed. The open interior of each tetrahedron is disjoint from the inner polytope. An open separating halfspace contains that entire interior and misses the polytope, hence misses the primal net. It contains at most $B$ bottom vertices. Each bottom triangle meeting the interior contributes at least one such vertex. No assignment to a particular inner facet is needed.

We are left with a fixed roof $H$ of complexity $O(D)$. Each of its upper supporting planes has at most $B$ strictly violating bottom triangles, or no violations at all if $H=F^+$.

**Sampling below the reduced roof.** Clip each bottom triangle to $z\le H$ and project to a convex polygon $P_i$. In general position their total edge count is $O(v)$. In addition to original edges there is at most one new clipping edge per violating label per facet. This adds $O(B(1+V))=O(v)$ if the primal net was used and $b\le3v$. When $b>3v$ and the primal step was used the polygons are empty. In the other case $H=F^+$ no clipping loss occurs. Only original sides can give ordinary crossings with roof folds, totaling $O(vD)$. By Note 227 §3, each pair of polygon boundaries crosses constantly many times. Two new sides can meet only where both heights agree with the concave roof along their equality line. Each crossing pair is charged to $I$.

Sample fixed polygons at rate $p=1/b$. With the notation of Note 226 the expected special degree sum is $O(D+pv+p^2I)=O(G)$, and the expected ordinary crossing count is $O(pvD)=O(VD)$, also at rate $p/2$. Use $q=\max(1,VD/G)$ at both rates. By Note 226 the removed layers and the terminal cells cost in expectation $O(G\log(2+VD/G))$ and $O(G)$, respectively. The survival and restoration estimate of Note 227 §4 gives the same two bounds on the respective sums of $1+(pw)^3$. Here $w$ counts actual bottom conflicts for the layers and polygon boundary conflicts in the open projection for the terminal cells. All clipping polygons were fixed before sampling.

Refine excessive layer conflicts by plane cuttings. In the terminal cells first handle the boundary conflicts, then the complete sections as in Note 229 §3. At most $d$ complete planes and at most $J$ actual intersecting pairs arise inside each subcell. The true triples summed over open subcells cost at most $m_-$. For $B\ge2$ use allowances $\lfloor B/2\rfloor,\lceil B/2\rceil$, both comparable to $b$. For $B=0,1$ take exact arrangements in both stages. This gives the terminal cost $O(G(1+d/b+J/b^2)+m_-/b^3)$. All tetrahedra remain below $F^+$, so the top guarantee is preserved.

For general position keep both roofs fixed. Shrink bottom projections slightly inside their original triangles, lower the triangles and perturb slightly, preserving nonviolation at each fixed facet for previously nonviolating labels, as well as all empty intersections. The four parameters $I,d,J,m_-$ do not increase. Pass to a vertex limit as in Note 151 §3. The exterior of the frame costs constantly many cells. This proves (2), and (1) follows with $d\le1$, $I=J=m_-=0$. $\square$
