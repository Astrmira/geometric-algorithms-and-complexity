# 533　两条标记段之间的四边形面可以整排合并

2026-12-18 · [English proof](#english) · [保留拼合段](521_two_polynomial_partitions_and_permanent_cuts_through_slits.md#protect) · [永久切口的计价方式](463_extreme_contacts_for_many_permanent_cuts_on_actual_roofs.md#main)

<a id="main"></a>

## 1　只保留需要的部分

在闭三角形 $T$ 内画有限平面直线图 $B$，包含外框 $\partial T$。令 $h$ 为不通外框的连通分支数。取 $g$ 条两两不交的闭直段作为标记段，都在 $T$ 的开内部且包含于 $B$。在每一条标记段的某个邻域内，$B$ 只在该段的支撑线上。各标记段指定一侧。

另有 $r$ 条闭直段称为连线。每条连线横向接在两条不同标记段的相对内部，从各自的指定侧到达。连线两两不交，端点互异，开部不碰 $B$。允许在标记段相对内部任意多指定点，包括这些接点。

**定理 1。** 可以在指定侧保留一批多边形区域，满足下列条件。

1. 每条标记段都带一条单侧矩形窄带，整段为带的一条边。所保留区域只在标记段上碰 $B$。
2. 除至多 $10g+2h$ 条连线，其余连线的开部全部在所保留区域的二维内部，两个端点各在标记段相对内部。若把标记段从另一张图的对应窄带一侧接回，这些闭连线和所有指定点都在拼起的曲面内部。
3. 保留区域连同标记段的直线边界、相容三角剖分和第一同调秩合计 $O(g+h)$。不要求在指定点分段。界与 $r$、原图的边数以及三角形内交段相交次数无关。

在应用中，每条被舍弃的连线只会使一条红小段失去保证。每个指定点仍在拼合的开部，保留的其余连线也没有被截短。

<a id="count"></a>

## 2　先不画障碍的其余部分

只画标记段和连线，得平面图 $G$。若没有标记段，结论为空。否则令 $c$ 为它的连通分支数。$G$ 有 $2g+2r$ 个顶点和 $g+3r$ 条边，故有
$$
                              F=r-g+c
$$
个有界面。每条连线按两侧计，若两侧同面也计两次。写 $d(U)$ 为一个面收到的连线侧数。每个有界面至少收到两侧。确实，外界游走要围出面积，必含简单圈，而一条连线不能从同一标记段回到自身。于是
$$
             d(\infty)+\sum_{U\ \text{有界}}(d(U)-2)=2g-2c .       \tag{1}
$$
无界面和 $d(U)\ge3$ 的有界面共收到至多 $6g$ 侧，因为 $d\le3(d-2)$ 对 $d\ge3$ 成立。有界二侧面中，再除去边界碰到任一标记段端点的面。每个这样的端点度数为一，仅在一个面的边界上，这一步至多去掉 $4g$ 侧。

余下每个面都是一只凸四边形，两条对边为不同连线，另两条边各为一条标记段的子段。具体说，圈内所需的两条连线已用尽全部预算，只有两条标记段能闭合此圈。悬枝、其余边界圈或内部岛若再用连线就会增加侧数，若只用标记段则会遇到其端点。直边上允许有另一侧连线造成的平直分点，可直接合并。四个角都是横向接点，标记段在接点两侧直通，故所占角严格小于 $\pi$。

<a id="holes"></a>

## 3　一个被阻挡的四边形至少用掉一个完整分支

现在恢复 $B$。若上述四边形的开内部遇到 $B$，里面的图分支无法走到其边界。连线开部没有碰撞，另两边乃至四个角的邻域内，$B$ 只能沿标记直线走。四边形严格位于 $T$ 内。因此每个被阻挡面至少占用一个不通外框的独立分支。各面开部不交，至多再去掉 $2h$ 个连线侧。

称留下者为好面。只要连线两侧都是好面，就能保住整条开连线。其余连线的数量至多为被去掉的侧数，合计至多 $10g+2h$。

<a id="bands"></a>

## 4　不按好面的数目收费

两只好面沿公共连线相接时，另两边所在的标记段相同。每面恰有两个连线侧。沿公共连线相邻的关系只形成路径，因为在任一条固定标记段上，接点沿路径严格单调。确实，相邻两面的标记子段从公共接点向相反两边走，它们都在标记段的同一侧。故不存在回路。

每条极大路径的两个外侧各邻接一个被去掉的连线侧。路径总数至多 $(10g+2h)/2$。整条路径的闭并仍是一只凸四边形，只保留首末连线和标记段上的两条直边。内部连线全部成为二维内点，沿标记段的中间分点也不保留。

最后在每条标记段的指定侧放一条充分窄的闭矩形带。它们两两不交，只遇到以各自标记段为边的合并四边形，且与 $B$ 恰交于底边。存在这种宽度是因为图有限，非关联闭集分离，且在标记段附近 $B$ 只有其支撑线。每只合并四边形只需与两个矩形带相交，各为常数复杂度。不同四边形的开部不交，在同一侧的标记子段也不会相交。取并后按扇区记录必要的边界点，合计 $O(g+h)$。带孔多边形按直边数线性三角化，第一同调秩也至多是这一量级。窄带使所有标记段上的相对内点在两岸接回后都有完整内邻域。$\square$

证明中先数平面图 $G$ 的连线侧，再查实际障碍。若直接把 $B$ 的所有细分点作为平面图的顶点付费，就会丢掉与原图复杂度无关这一项。

[整数复算](../experiments/verify_seam_quadrilaterals.py)在 517 张图上按面遍历，覆盖 5,093 条标记段、4,514 条连线和 92 条内部障碍，核对 2,588 个有界面、2,484 个合并前的好四边形与 920 条合并路径，含一组嵌套内岛。

<a id="english"></a>

## English proof

Let $B$ be a finite plane straight-line graph inside a closed triangle $T$, containing its boundary. Write $h$ for the number of components disjoint from the boundary. Mark $g$ pairwise disjoint closed segments of $B$ in the interior of $T$. Near each marked segment $B$ lies on its supporting line. Choose one bank per mark. Add $r$ pairwise disjoint straight connectors with distinct endpoints, each meeting two different marks transversely in their relative interiors on the chosen banks. Their open parts avoid $B$.

**Theorem.** There is a polygonal region on the chosen banks meeting $B$ only along the marks and containing a thin one-sided rectangle along each whole mark. The open parts of all but at most $10g+2h$ connectors lie in its interior. Its boundary size, compatible triangulation size and first Betti number are $O(g+h)$, independently of $r$ and of the size of $B$. Gluing each mark to its matching bank puts every relative interior point of the mark and every guaranteed closed connector in the surface interior. Arbitrarily many designated points in the relative interiors of the marks require no subdivision.

**Counting sides.** Draw just the marks and connectors as a graph $G$ with $c$ components, $2g+2r$ vertices and $g+3r$ edges. The empty case is immediate. Euler's formula gives $F=r-g+c$ bounded faces. Let $d(U)$ count connector sides incident to a face, counting both sides even when they belong to the same face. Every bounded face has an outer walk containing a simple cycle, which requires at least two connectors. Therefore
$$
           d(\infty)+\sum_{U\ {\rm bounded}}(d(U)-2)=2g-2c .
$$
The unbounded face and all faces of degree at least three in this count use at most $6g$ sides, since $d\le3(d-2)$ for $d\ge3$. Discard the remaining two-sided faces incident to endpoints of marks. Each of the $2g$ endpoints is a leaf on the boundary of only one face, so this costs at most $4g$ more sides.

Every remaining face is a convex quadrilateral. Its cycle uses up both connectors and has two subsegments of marks as the other sides. An additional boundary component or spur would either use a connector side or encounter an endpoint of a mark. Suppress straight subdivisions. Each corner has angle less than $\pi$ because the mark continues straight through the transverse junction.

**Obstructions.** Restore $B$. If the open quadrilateral meets $B$, a component inside cannot reach its boundary. The open connectors avoid $B$, and along the other sides including all four corners the graph is locally confined to the supporting lines. The whole quadrilateral lies inside $T$. Distinct obstructed faces therefore use distinct components disjoint from the frame. Discarding them costs at most $2h$ sides. Call the remaining faces good.

**Contraction.** Adjacency of good faces across connectors gives paths. Two neighbours use the same two marks. On either mark the successive attachment points advance strictly along it, since the two marked subsegments at a shared connector extend in opposite directions on the same bank. This excludes cycles. The two ends of each maximal path use distinct discarded sides across the end connectors. There are at most $(10g+2h)/2$ paths. Each closed path union is one convex quadrilateral bounded by the first and last connectors and two straight sides. Every connector with two good sides is interior along its open part. At most $10g+2h$ connectors lack this guarantee.

Add sufficiently thin disjoint one-sided rectangular collars along the complete marks. By finiteness they avoid nonincident quadrilaterals and meet $B$ just along their bases. Each contracted quadrilateral meets only its two collars. Their intersections have constant complexity. Distinct quadrilaterals have disjoint interiors and disjoint marked intervals on each bank. Thus the union has $O(g+h)$ boundary size, with sectors taken separately when needed. Triangulation of polygonal regions with holes and the first Betti number have the same upper bound. The collars give the claimed neighbourhoods after gluing. $\square$

The [integer checks](../experiments/verify_seam_quadrilaterals.py) trace the faces of 517 drawings including a nested island. They cover 5,093 marks, 4,514 connectors, 92 interior obstacles, 2,588 bounded faces, 2,484 good quadrilaterals and 920 merged bands.
