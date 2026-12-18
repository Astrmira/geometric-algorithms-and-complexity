# 586　平行连线成对消去后，只剩内部墙接头的分支

2026-12-18 · [English proof](#english) · [二进秩和](584_a_dyadic_sum_of_inner_ranks_for_general_two_color_roofs.md#main) · [固定桥图](585_one_bridge_graph_with_a_summable_tail_for_the_full_cycle_rank.md#main) · [两端填充](193_filling_rectangular_patches_and_exact_cuttings.md#concavity)

<a id="main"></a>

## 1　新的三维判据

取 585 的两端完整图册及图 $G$。仍在一般位置，$N=1+n^2+m$。只保留原格边，不画红对角线。外框提供的屋面另计，那里只有常数个真平面，每格费用为其边数加一的常数倍，合计 $O(N)$。

在每端的原图册上按 192 取特殊点。用以下两类点作**根**。

1. 曲面边界顶点和真正折棱的内分支点。包括真三重交处的屋面内点。
2. 每组连线的首末连线的两端。只有一条连线的组也取其两端。

第二类是新增标记。写 $M$ 为原特殊点和根的并，合计特殊角数仍为 $O(N)$。只按原面同面一步取 $M_t$。在 $M_t$ 诱导的同面图中，令 $U_t$ 为**不含根的连通分支数**，两端相加。

**定理 1。** 取 584 的 $b_t$ 也按两端相加。可取 585 的 $\sigma>0$，使
$$
       b_t\le U_t+O(Nt^{-\sigma})\qquad(t\ge1).
$$
从而三维零冲突单形分割有
$$
       \boxed{\displaystyle \tau_0=O\left(N+\sum_{j\ge0}U_{2^j}\right).}       \tag{1}
$$
每个无根分支都包含一个原内部特殊点。可以只让两道竖墙形成的接头承担这项费用，详见第 4 节。特别地，无须单独为真三重交的内点、几条真交线围成的回路或混合三重交再乘对数。

<a id="image"></a>

## 2　先在闭链空间上取像

固定一端。把 $K_{t+1}$ 的每个顶点送到其所在的标记段，即 $G$ 的一个顶点。每条蓝边的两端在同一段上，映为零。每条红边两端均为普通横穿，按 534 是一条连线，映到它所在组的图边。这样一维闭链都映为图上的闭链，按模二计数。

如果一条红边仍在，沿其一岸从相应接点走到本组首接点，不超过 $w_e$ 步。这里在真交段的开部，除普通横穿外无须保留别的分点，具体约定见第 4 节。根的距离必须大于 $t$，所以 $w_e>t$。由 585 式 (1)，闭链像的维数为 $O(N t^{-\sigma})$。这一步没有要求这个映射在同调商上良定义。只须先在闭链空间上取核，再看核在原同调中的像。

<a id="kernel"></a>

## 3　核里的二维链

设 $c$ 是映为零的闭链。每一组里被选的红连线数为偶数。逐组成对，以两连线和其间两岸子段所围四边形的全部原面作二维链。四边形在一张真面内，开部无真交段；边界由原交叠边拼成，内部可有墙接头。将这些二维链模二相加得 $D$。$\partial D+c$ 只用蓝边，且是闭链。所有用到的蓝边在互不相接的标记段上，这些直段都是区间，故
$$
                              \partial D=c .                       \tag{2}
$$
完整曲面没有非零二维闭链，故 $D$ 唯一并且随 $c$ 线性变化。

在 $M_t$ 的点上，$c$ 不用任何入射边，故 $D$ 在周围各面上的系数相同，边界点处为零。同一原面上的两个这种点因此给出相同数值。它在每个根处为零。

* 对原边界已证。真正的内分支点也不被任何所用四边形碰到，因岸都缩在三重交之间，面内没有障碍。
* 对一条外缘连线的端点，该连线本身因端点是根而不在 $c$ 中。在这条连线发出的指定岸一侧，没有所用四边形能在这个位置给出非零系数。该组用到的两条连线都在外缘以内，其他组在同岸的接点区间与它分离。四边形开部不能遇到这条真交线。因此至少一个邻扇区系数为零，其他扇区也相同。

于是 $D$ 在所有碰到 $M_t$ 的面上的取值，仅由至多 $U_t$ 个系数决定。若这些系数全为零，则 $D$ 只用顶点均不在 $M_t$ 的面，故 (2) 已在 $K_{t+1}$ 中成立。核向 $H_1(K_{t+1})$ 的像的维数至多 $U_t$。加上第 2 节闭链像维数得到定理第一式。两端用 584，再按 193 第 4–5 节顺次取层并填中间凸格。因 $\sum_{j\ge0}2^{-\sigma j}<\infty$，得到 (1)。$\square$

<a id="junction"></a>

## 4　哪些只是图册里的冗余标记

在 191 同步以后，各端可在**本端**略去内部的冗余分点。在同一真面内若仅有两条相反的红射线且没有别的界，两格仍是同一对，合回一条红边。在没有红线的开真折棱上同样略去平直分点。开真折棱处若有墙线，只有一张竖直支撑能经过；两张真支撑和两张竖直支撑共点已由一般位置排除。这里在同一端的开配对面内，红射线只能两条相反，单条会在某一原格内给出大于平角的扇区。真实上界跨两侧都是同两平面取小，故这就是普通横穿。

若 190 在别的角域另记了一次夹在中间的墙，仍可把本端满足普通条件的点作为横穿。与 585 的选定名单相比，由此增加的次数和撤掉的同步分点均为 $O(N)$。在 585 的分组前用上述约定。只要一条连线新增、或跨过略去的红分点，就把它列入该篇每一档的未涂线，每个旧分点只影响常数条。其余代表仍按 540 选，585 式 (4) 不变。真面上应用 534 的理由也不变，因合并处仍在同一真面和同一红支撑上。原格分割、实际墙的延伸及另一端的格界都不用改。

由 335 的内点扇区，在一张开真面上剩余的内部红顶点有至少三条红射线，来自至多两道墙支撑，故为 T 形或十字形接头。每个无根分支都含这样的点，因为从 $M_t$ 的每点沿最短路走回 $M$ 时一直留在本分支。这里仍须计入两墙来自同一标签的情形。

<a id="test"></a>

## 5　等价的可检查费用

将每个端的根全部识别为一个抽象点，对原内部接头及该点作完全图，边权为同面步数，通往抽象点时取到任意根的最小值。不同原分支的点间距离无穷大，各分支均有根。取按距离从小到大贪心的生成树。距离至多 $2t+1$ 的连通分支，恰是同面图中各半径 $t$ 的球相交或相邻所生成的分支。故树上权大于 $2t+1$ 的边数恰是 $U_t$。因此 (1) 的附加项加 $N$ 与
$$
                N+\sum_{\text{树边 }a}\log_2(2+\operatorname{dist}(a))
$$
同阶。该树只按同面距离计费，不要求把这些路径真正画成互不相交的切口。若某个墙次序使此费用为 $O(N)$，即给出三维精确端目标。若一般位置下 $\tau_0/N$ 无界，任何次序都必须留下超线性费用。单独找到一份树费用很高的输入不能反推四面体下界。

<a id="english"></a>

## English proof

Use both complete end atlases and the fixed graph of Note 585. The outer tetrahedron alone has constantly many support planes and costs $O(N)$ across the original cells. Keep original cell boundaries with no red diagonals. Take as roots all surface boundary vertices, genuine interior crease branch points, and both endpoints of the first and last link of each group, including singletons. Let $M$ be the special vertices and these roots. The total corner budget is $O(N)$. Let $U_t$ count components in the cofacial graph induced by $M_t$, the distance-$t$ neighborhood of the marks, that contain no root. Sum over both ends.

**Claim.** For the ranks in Note 584 and the exponent of Note 585,
$$
 b_t\le U_t+O(Nt^{-\sigma})\quad(t\ge1),\qquad
 \tau_0=O\left(N+\sum_{j\ge0}U_{2^j}\right).
$$

**Chains.** Map each surviving vertex of $K_{t+1}$ to the vertex of $G$ representing its marked segment. A blue edge has both ends on the same segment and maps to zero. A red edge is a link and maps to the edge of its group. This sends cycles to cycles over $\mathbb F_2$. A surviving link has $w_e>t$, since on its shore one can walk to the first attachment, a root, in at most $w_e$ steps. Use the subdivision convention below. The dimension of the cycle image is $O(N t^{-\sigma})$ by Note 585. No descent of this map to homology is required.

A cycle $c$ in the kernel uses an even number of links from each group. Pair them within groups and sum the two-chains of original faces in the intervening quadrilaterals, obtaining $D$. Their interiors contain no true intersection segment and their boundaries follow original overlay edges. Then $\partial D+c$ is a cycle supported on disjoint blue intervals, so $\partial D=c$. There are no absolute two-cycles on the full surface. Thus $D$ is unique and linear in $c$.

At each vertex of $M_t$, no incident edge is used by $c$. Hence all incident coefficients of $D$ agree, and they vanish at the boundary. They agree along each cofacial step in $M_t$. At a genuine branch point none of the quadrilaterals occurs, since their shores lie strictly between triples and their interiors avoid obstacles. At an extreme attachment, the extreme link is absent from $c$. On its issuing shore the paired links of that group lie strictly inside the extreme attachments and other groups have disjoint attachment intervals. No quadrilateral interior can meet the true intersection line. Thus at least one sector has coefficient zero and all sectors agree.

The coefficients on faces touching $M_t$ therefore depend on at most $U_t$ bits. If all vanish, $D$ already belongs to $K_{t+1}$, so $c$ vanishes in its homology. The image in homology of the kernel on cycles has dimension at most $U_t$. Adding the cycle image bound proves the first assertion. Sum geometrically in Note 584 and use Sections 4–5 of Note 193 at the two ends for the second.

**Subdivision convention.** After synchronization in Note 191, suppress redundant internal straight points separately at each end. On an open true plane with just two opposite red rays the same two cells continue. Suppress straight points on an open crease with no wall as well. At a wall on an open crease there is at most one vertical support by general position. A single red ray would give a reflex sector in an original convex cell, so there are two opposite rays and the same two roof planes extend by taking their minimum on both sides. Use this ordinary crossing even if a different sector was charged to a middle wall in Note 190. Only $O(N)$ new switches or suppressed synchronization marks arise. Apply Note 585 with these conventions, counting any newly formed link or link crossing a suppressed red mark among the uncolored exceptions at every scale. There are only $O(N)$ such links. The remaining representatives still satisfy Note 540. Suppression stays in the same plane and on the same wall so the link argument of Note 534 is unchanged. Neither the spatial walls nor the opposite atlas are changed.

By the local sectors of Note 335 every remaining nonroot internal red vertex in an open true plane is a T or a crossing of two walls. This includes walls from the same label. Each rootless component contains such a junction by a shortest path to $M$.

**Metric formulation.** On each end take the complete distance graph of these junctions with one extra vertex representing all roots. Use cofacial distance and the minimum distance to any root for the extra vertex. Distances between different components may be infinite but each component has a root. In a minimum spanning tree formed by increasing distances exactly $U_t$ edges have length greater than $2t+1$, since balls of radius $t$ touch or are adjacent exactly up to that threshold. Thus the cost in the claim is comparable to $N$ plus the sum of $\log_2(2+\operatorname{dist})$ over tree edges. This is a sufficient upper bound. A large value alone yields no lower bound on the number of tetrahedra.
