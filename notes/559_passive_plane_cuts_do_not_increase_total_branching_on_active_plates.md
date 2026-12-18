# 559　被动平面可以切出很多小段，不能增加总分叉预算

2026-12-18 · [English proof](#english) · [选定的活跃屋面](542_an_auxiliary_curved_roof_and_a_straight_subsurface_with_injective_homology.md#curved) · [三维精确端的两项费用](558_fixed_degree_linear_zones_and_a_smaller_spatial_subdivision_bound.md#spatial)

<a id="main"></a>

## 1　把分叉记在折棱的岸上

取 [540](540_a_tree_of_constant_degree_edge_partitions_with_short_leaf_descriptions.md#main) 的叶室、[541](541_stopping_in_nonconvex_rooms_by_euler_characteristic_of_the_plates.md#sum) 的 $B_k,v_*$。记
$$
                    D=B_k+v_*,\qquad B_k=(1+k)^2 2^{-k}n^2 .
$$
先只作活跃屋面，选有保留横穿的完整分支。沿全部活跃折棱拆开，按扇区记录每个平面片。在一张片的边界上，原来接合的每条折棱的本侧称为一条岸。遇活跃三重交就分段。板的原边、裁剪边、未接合的真交段侧都不计作岸。

再把每张片沿所有被动三角形的实际截痕切开。一条岸在每个截点处分成两条。所得连通片记为 $U$，包括切口的各自副本。可以任意去掉若干岸的身份，或每条岸改成其内部至多一个非退化子区间。用 $d_U$ 计余下的岸数。$\beta(U)$ 是第一同调秩。

**定理 1。** 两端全部片合计有
$$
           \boxed{\displaystyle \sum_U\big((d_U-2)_++2\beta(U)\big)
                               =O(D).}                             \tag{1}
$$
特别地，在 $d_U\ge3$ 或 $\beta(U)>0$ 的片上，所有岸的总数为 $O(D)$。这个界中没有 [543](543_an_unrestricted_triple_count_in_the_reduction_to_fixed_degree_inner_zones.md#main) 的混合三重交数 $t$，也不需要限制两条被动截痕相交多少次。

<a id="arc"></a>

## 2　每切一条弧时的不等式

取任一带边界连通紧曲面，沿一条简单恰当嵌入弧切开。端点各在边界一条开边上，允许命中岸的内部。若两端都命中岸，要求这两条岸不同。写 $c$ 为命中的端点数。

若没有分开，第一同调秩减一，岸数增加 $c\le2$，故
$$
                       (d-2)_++2\beta
$$
不增。若分成两片，第一同调秩之和不变。这两项拓扑事实也可用每刀使欧拉示性数增加一、每片仍有边界直接得到。新岸数 $a,b$ 满足 $a+b=d+c$ 且 $a,b\ge c$，因为命中的每条岸都在两个孩子里各留一段。因此
$$
                  (a-2)_++(b-2)_+\le(d-2)_+.                      \tag{2}
$$
若双方都至少有两条，用 $c\le2$ 即知。否则取 $a\le1$，有 $b=d+c-a\le d$。逐刀应用。最后去掉岸或缩短岸不会增加费用。

不同岸的条件确实有用。若准许弯曲截痕从同一条岸出发再回到该岸，截出的小片可能只得一岸，而另一片把原岸变成两条。在这里，截痕和岸都是直的，并且横截，所以不会发生。

<a id="spatial"></a>

## 3　逐刀在原板上应用

切被动截痕以前，所选活跃分支拆出的平面片的边界总分段数为 $O(D)$。可分两项计算。

* [540 第 4 节](540_a_tree_of_constant_degree_edge_partitions_with_short_leaf_descriptions.md#format) 与 [541 式 (4)](541_stopping_in_nonconvex_rooms_by_euler_characteristic_of_the_plates.md#trapped) 控制活跃板原边界的复杂度及活跃相交段数，未按三重交打断时合计 $O(B_k)$。交段端点只另加常数次分点。
* 一个活跃三重交只要邻接所选分支的一个扇区，就在紧邻相应腔室的闭包内，已计入 $v_*$。每个点至多涉及常数个扇区。在拆开后片的边界上只按这些实际扇区计费。未邻接所选分支的活跃三重交不细分所选片。

每个拆开的连通片在一张平面板内，内点单值，顶点按扇区分离，故亏格为零。第一同调秩不超过边界圈数，每圈至少用一段，闭曲线无角时另取一个分点。原始势之和因此是 $O(D)$。

每张被动三角形的原边避开本室闭包。它在一张拆开片上只给出直线的有限批区间，开片内无自由端点。按任意顺序画入，遇已画入的截痕便分段。在片中每一刀都是第 2 节的一条弧。截线不可能在同一条直岸上有两个端点。一般位置与正则水平条件保证没有经过旧角、相切或四面共点的例外。于是得到 (1)。对 $\beta(U)>0$ 的片用 $d_U\le(d_U-2)_++2\beta(U)$，其余 $d_U\ge3$ 的片用 $d_U\le3(d_U-2)_+$ 即得末句。$\square$

## 4　界的限制

矩形左右边各指定一岸，画 $h$ 条不交的横截线，每条连接两岸。切开后有 $h+1$ 片，每片两岸，式 (1) 左侧始终是零。因而这项计数直接控制的是分叉。要去掉 558 式 (2) 的 $tW$，还需要处理大量只在两岸间延续的片。

<a id="english"></a>

## English proof

Use the leaf rooms of [540](540_a_tree_of_constant_degree_edge_partitions_with_short_leaf_descriptions.md#english) and put $D=B_k+v_*$ as in [541](541_stopping_in_nonconvex_rooms_by_euler_characteristic_of_the_plates.md#english). On either end take the active roof components carrying selected switches. Unglue along every active fold and separate vertex sectors. A bank on a planar piece is its side of a formerly glued interval, split at active triples. The other sides and the original and clipping boundaries are unmarked.

Cut the pieces by all actual passive traces, splitting banks at each crossing. Optionally delete any banks or shorten each to a single subinterval. For every resulting connected piece $U$ let $d_U$ count its surviving banks and let $\beta(U)$ denote its first Betti number. Then
$$
             \sum_U\big((d_U-2)_++2\beta(U)\big)=O(D)
$$
over both ends. In particular the pieces with at least three banks or positive first Betti number account for only $O(D)$ banks, irrespective of the number of mixed triples.

Initially the boundary complexity after ungluing is $O(D)$. The clipped active boundaries and the pair intervals before subdivision at triples cost $O(B_k)$ by 540 and 541. A triple incident to a selected sector belongs to the closure of the adjacent selected chamber, so only the $v_*$ triples can contribute, each a bounded number of times. Each normalized planar piece has genus zero. Its interior is a planar domain and splitting boundary sectors does not add a handle. The number of boundary circles is bounded by the complexity, counting even a smooth circle once. This bounds the initial sum.

For a single properly embedded arc with $c$ endpoints in open banks, require different banks if $c=2$. Cutting raises the Euler characteristic by one. A nonseparating cut thus reduces the Betti number by one, enough for the $c\le2$ extra banks. A separating cut preserves the sum of the ranks. If the new counts are $a,b$ then $a+b=d+c$ and $a,b\ge c$, as each hit bank leaves one part on each side. It follows that $(a-2)_++(b-2)_+\le(d-2)_+$. When both counts are at least two use $c\le2$. When $a\le1$ use $b\le d$.

The original edges of a passive triangle miss the closed room. Its traces on each planar piece are straight and have no interior ends. Insert them successively, splitting at earlier cuts. Each arc has the required form because no transverse line hits a straight bank twice. General position and the regular levels in 540 exclude incidences with old corners. Thus the sum never increases. Discarding or shortening banks preserves the bound. If $\beta>0$ use $d\le(d-2)_++2\beta$ and otherwise use $d\le3(d-2)_+$ for $d\ge3$.

A rectangle with the left and right sides marked, cut by arbitrarily many disjoint horizontal chords, shows that the number of two-bank disks can still be arbitrarily large.
