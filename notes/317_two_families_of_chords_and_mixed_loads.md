# 317　两族弦的同格权积和

2026-12-17 · [English proof](#english) · [合并弦端](312_coalescing_chord_ends_along_polygon_sides.md#match) · [平方负载](316_squared_edge_loads_for_ordered_chord_routes.md#main)

<a id="main"></a>

## 1　同时算一次访问和两次访问

在 [312 定理 1](312_coalescing_chord_ends_along_polygon_sides.md#main) 的凸 $k$ 边形内把带权弦分为红、蓝两族。红弦的单条权至多一，蓝弦无此限制。各弦连接两条不同原边的相对内部，开弦在多边形内部，端点全部相异。仍记总权为 $L$，相交无序对的权积和为 $X$，包括同色对。对三角形 $T$，令 $r_T,b_T$ 分别为进入其开内部的红、蓝弦权和。

**定理 1。** 只需在周界上增加 $O(L)$ 个点，即可给出内部两两不交的三角形分割，满足
$$
  \boxed{\displaystyle
   \sum_T (1+r_T)(1+r_T+b_T)=O(k+L+X).}                 \tag{1}
$$
可同时约束分点的位置。对任一闭凸窗口 $W$，以 $s(W)$ 表示它遇到的原边数，$a(W)$ 表示恰有一端在窗口中的所有弦的权和，$e_R(W)$ 表示窗口中红端点的权和，按端点计。新增点中落在 $W$ 内的至多有
$$
                    O(s(W)+a(W)+e_R(W)) .                        \tag{2}
$$
窗口边界避开弦端。分点可以避开全部弦端。

(1) 的混合项把两条弦即使互不相交、但都经过同一只三角形的费用也算入。只对红弦允许按窗口里的全部端点另付费。比如很多不交的蓝弦穿过同一个窗口，若两端都在里面，(2) 仍只按原边数收取这部分费用。

## 2　先分红端点，再压缩全部需求

沿每条原边扫红端点，每逢累计权首次达到一而后面还有红端点，就在该端点紧后切一次并归零。切点在相邻的全体端点间。这样每段的红权至多二，切点共 $O(L)$ 个。任何一条原边上的区间中至多有二加区间内红端点权那么多的切点，连续两切点之间的红权至少一。新边数为 $O(k+L)$，窗口遇到的新边数为 $O(s(W)+e_R(W))$。

在这些边上用 312 §§2–4 的分块、核心和匹配，暂不选择各区内的树。分点数及 (2) 由 312 和上一段得到。允许共线的连续小边，因中位数、逆序及各弦的交替只用到周界顺序。记 $Q=k+L+X$。整理一下 [312 §4](312_coalescing_chord_ends_along_polygon_sides.md#match) 所给的量。

- 余下特殊需求构成不交匹配，端点都在各自独占的小边上。每条特殊需求的权为 $h$，与它四端交替的其余需求总权为 $t<h$。有 $\sum h\le L$ 及 $\sum t^2\le\sum ht\le 2X$。
- 删去特殊需求后，各叶的普通权 $d_i$ 满足 $\sum d_i^2=O(Q)$。以匹配弦分区，每区把一侧的整条匹配弦变成一个端口，普通弦沿途留下区内需求。所有端口和保留的原叶出现数之和为 $O(k+L)$，各区的叶度平方和为 $O(Q)$，各区内的交替权积合计至多 $X$。同端口出入不计区内路程。
- 任何特殊需求的红色部分至多二。单个小边上所有红端点的总权都至多二，进一步分割不会使它增加。

## 3　接合时只给红权乘总权

各区用 [316 定理 1](316_squared_edge_loads_for_ordered_chord_routes.md#main) 选树。内点处普通总权平方和为 $O(Q)$，一至二叶的平凡区也满足。按 312 将两侧树与一对特殊叶在接合处按圆周次序接起来，一处至多两个三度点。特殊需求只经过本接合处。在一处对应叶 $i,j$ 的接点上，普通总权 $u$ 和普通红权 $v$ 满足
$$
                     u\le t+d_i+d_j,\qquad v\le t+4 .
$$
确实，普通弦只有穿过该匹配弦或从其两个端点之一发出时才会使用该接合处。若一侧为空，省去该侧并压掉二度点，费用不增。故 $\sum u^2=O(Q)$，且该处 (1) 的被加项至多
$$
 (1+v+2)(1+u+h)
        \le C(1+u^2+h+ht).
$$
这里在第一部分用 $v\le u$，在乘 $h$ 的部分用 $v\le t+4$。求和后为 $O(Q)$。全部区内接点因为只用普通弦，按普通权的平方和与点数即可支付。

最后取这棵平面三度树的对偶剖分。在严格凸情形每条弦进入开三角形的集合包含于树路上的内点集。遇到共线分点时同 312 先严格凸化再取极限，原弦进入开内部的事实在微扰下仍成立。只保留非退化三角形，各权及权积非负，故 (1) 传回。证毕。$\square$

<a id="english"></a>

# Two families of chords and mixed loads

Take the chords of [312](312_coalescing_chord_ends_along_polygon_sides.md#main) in a convex $k$-gon. Endpoints are distinct, each chord joins the relative interiors of two different sides and its interior is inside the polygon. Color the chords red or blue, with weights at most one on individual red chords. Let $L$ be the total weight and $X$ the sum of products over intersecting unordered pairs of any colors. For each triangle $T$ let $r_T,b_T$ be the weights by color entering its interior.

**Theorem.** Using $O(L)$ additional boundary points one can partition the polygon into triangles satisfying (1). For every closed convex window $W$ whose boundary avoids the endpoints, the number of additional points in $W$ satisfies (2), where $s$ counts original sides met, $a$ counts the weight of chords with exactly one endpoint inside and $e_R$ counts all red endpoint weight inside.

**Proof.** Scan each original side. Whenever the accumulated red weight first reaches one and further red endpoints remain, cut just after this endpoint, avoiding all endpoints, and reset the sum. Each new side carries red weight at most two. Consecutive cuts on one side enclose red weight at least one, so $W$ meets $O(s(W)+e_R(W))$ new sides. Apply the grouping and matching in 312, deferring the choices of the trees in its regions. This gives (2). The grouping only uses the order, so consecutive collinear sides are allowed.

Write $Q=k+L+X$. The remaining special demands are a noncrossing matching on the final leaves. For each let $h$ be its weight and $t<h$ the total weight alternating with it on four leaves. Then $\sum h\le L$ and $\sum t^2\le\sum ht\le2X$. Ordinary degrees $d_i$ have sum of squares $O(Q)$. Cut along the matching, routing ordinary demands straight and treating each incident matching chord as a port of a region. As in 312 §4 the regional degrees have sum of squares $O(Q)$, the sum of the alternating products is at most $X$, and there are $O(k+L)$ leaf and port occurrences.

Choose a tree in each region by [316](316_squared_edge_loads_for_ordered_chord_routes.md#main). The sum of squared total loads at their internal vertices is $O(Q)$, including trivial regions. Attach both trees and the two special leaves at each matching chord in cyclic order using at most two trivalent vertices. Empty sides can be omitted and degree two vertices suppressed. The special demand uses only its own connector. At either connector vertex the ordinary total load $u$ and ordinary red load $v$ are at most $t+d_i+d_j$ and $t+4$ respectively for matched leaves $i,j$. Every such demand crosses the matching chord or uses one of its ends. Thus $\sum u^2=O(Q)$. The red part of the special demand is at most two. The mixed cost at the vertex is at most $(3+v)(1+u+h)\le C(1+u^2+h+ht)$, using $v\le u$ in the first product and $v\le t+4$ in the second. Summing proves the bound on the tree.

Take the dual triangulation. Every triangle visited in its interior by a chord corresponds to an internal vertex on its route. For collinear boundary points first use strict convexity and then take a limit as in 312. Each original open-interior visit persists under sufficiently small perturbations, and degenerate triangles can be discarded. This proves (1). $\square$
