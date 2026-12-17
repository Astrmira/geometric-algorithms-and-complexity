# 413　跨越同一段面游走的有向线段共同支撑一个凸集

2026-12-17 · [English proof](#english) · [端位分解](347_local_gaps_and_additive_restricted_davenport_schinzel_bounds.md#local) · [相交团](407_single_faces_charged_by_actual_intersecting_cliques.md#main)

<a id="main"></a>

## 1　要保留交叉的方向和位置

平面线段一般位置，沿任一面的一条边界游走，面在左。取 [183 §2](183_dominating_segments_and_single_face_complexity.md#blocks) 的有向标号，每段每向至多两个副本。每个副本的出现次序沿该有向段严格前进。任选一段连续子串 $I$。一个副本若在 $I$ 中、严格之前、严格之后各至少出现一次，称它贯穿 $I$。每次出现取相应开边上任意一点。用 $v_a$ 表有向标号 $a$ 的非零方向向量，以 $\det$ 表有向面积。

**定理 1。** 只读 $I$ 内的贯穿标号，合并连续同号，得到 $a_1,\ldots,a_k$。这些标号来自互不相同的实际线段。对任意 $i<j$，
$$
  \det(v_{a_i},v_{a_j})>0,\qquad
  \ell_{a_i}\cap\ell_{a_j}
       =p_i+t v_{a_i}=p_j-s v_{a_j},\qquad t,s>0,                         \tag{1}
$$
其中 $\ell_a$ 为支撑线，$p_i,p_j$ 可在所选位置的任一次出现上取。这个交点属于两条实际段的相对内部。所有方向都按同一开半圆的角度递增。所有取点都按原次序落在**同一个凸多边形的正向边界**上，所在边的支撑和方向正是原标号的支撑和方向。允许在两次取点之间另有未指定的边。

<a id="sign"></a>

## 2　有向交叉

先证一个四次交替的事实。按游走顺序有 $b,a,b,a$ 四次出现。球面上只保留本圈所在的图连通分支并略加粗，沿边界圈取对应的四个端口。圈的右边是图的一侧。把同一副本两次出现的端口在图带内连接，从第一次走向第二次。各路可在端口短接至原段，在中间沿原段走直线。由于副本的单调性，直线部分沿该副本的正向。

同一原段同向的两个副本由一次切开得到，在原串内不会交替。相反方向的端口可在细带内分走平行的两侧，连接不相交，也不能交替。因此是两条不同的支撑。四个取点在开边内部，短接处可远离另一支撑的实际段。两个端口对在圈上交错，在右边的闭盘中必须相交。所以两段的交点落在各自取点之间，两条连接路也只在这里横交一次。

交叉符号由端口次序决定。把右边闭盘保向映到标准圆盘，沿圈为顺时针。把 $b,a,b,a$ 四个端口依次放在上、右、下、左。第一条路从上到下，第二条从右到左，唯一横交的符号为负。也可把第一条路拉直，此时第二条路穿过它的方向由两端所在侧决定。因此 $\det(v_b,v_a)<0$。

<a id="convex"></a>

## 3　从两两交叉到一个凸多边形

在贯穿投影中不可能出现 $aba$，因为再在区间两侧各补一个 $b$ 就是五次交替。故每个标号只占一串。对 $i<j$，在区间之前取 $a_j$，之后取 $a_i$，中间取指定的 $a_i,a_j$。用 §2 即得 (1)。若 $k\ge2$，把 $v_{a_1}$ 的角取成零，其他角均在 $(0,\pi)$，两两行列式正保证严格递增。

由 (1)，$p_i$ 严格在 $\ell_{a_j}$ 的左侧，$p_j$ 也严格在 $\ell_{a_i}$ 的左侧。这对所有取点成立。取这些左闭半平面的交，再与一只充分大的方框相交。各取点所在的支撑在其邻域是唯一有效约束，故交集有内点，且取点都在相应开边上。正向多边形边界的切向按角度循环递增，取点在同一支撑上也按给定有向次序前进。于是从第一点起可按原串次序依次经过全部取点。空表和单一标号直接处理。$\square$

**限制。** 换一段子串可以换一个凸多边形。没有说原面整体凸，也没有把同一标签的所有出现都放到凸链上。后面使用的是每个区间内公共的支撑顺序。

<a id="english"></a>

## English proof

Walk along one boundary of a face of segments in general position with the face to the left. Use the oriented symbols of [183, §2](183_dominating_segments_and_single_face_complexity.md#blocks) with at most two copies per direction on each segment, strictly increasing along that direction within each copy. In a contiguous interval $I$ call a symbol spanning if it occurs inside, strictly before and strictly after. At every occurrence choose any point of the corresponding open edge.

**Claim.** In the compressed projection of $I$ onto spanning symbols $a_1,\ldots,a_k$, the underlying segments are distinct. Their directions $v_i$ increase in one open semicircle. For $i<j$ and any chosen occurrences $p_i,p_j$ of the indicated symbols in $I$,
$$
        \det(v_i,v_j)>0,\qquad
        \ell_i\cap\ell_j=p_i+t v_i=p_j-s v_j,\qquad t,s>0,
$$
where $\ell_i,\ell_j$ are the supports. This is an actual crossing inside both segments. All selected spanning points occur in order on the positively oriented boundary of a common convex polygon with the indicated directed supports.

For four occurrences $b,a,b,a$, keep the relevant graph component on the sphere and slightly thicken it. Take the four corresponding ports on its boundary circle. The graph lies to the right. Join each pair of equal symbols on the graph side from the earlier to the later occurrence, with short connectors to the segment and the intervening straight segment oriented forward by consistency. Two copies of the same direction on a single segment come from one split and cannot interlace. Opposite directions on one segment can be connected along disjoint parallel sides of its thin strip, also impossible. Thus the supports differ. The short connectors can avoid the other segment because all chosen points are in open edges. Interlacing forces an actual crossing between the two selected positions on each support. It is the unique crossing of the two paths.

The four ports follow clockwise order on the disk to the right. Map them in that order to the top, right, bottom and left of an oriented disk. The first path goes from top to bottom and the second from right to left. Their unique transverse crossing has negative sign, as is also seen by straightening the first path and checking the sides of the two endpoints of the second. Therefore $\det(v_b,v_a)<0$.

The spanning projection cannot contain $aba$, since adding $b$ on either side gives a five-term alternation. Hence each symbol occupies one run. For $i<j$, prepend $a_j$ before $I$ and append $a_i$ after $I$ to the selected occurrences of $a_i,a_j$. The preceding sign and location argument proves the displayed formula. Setting the first direction to angle zero puts all others in $(0,\pi)$ in strictly increasing order.

Each selected point lies strictly to the left of every other indicated support. Intersect their closed left halfplanes with a sufficiently large box. At each selected point only its own constraint is tight. The intersection has interior and its directed boundary edges occur in cyclic angular order. Points on the same support follow their original order. This gives the claimed polygon, with the empty and singleton cases immediate. The polygon may depend on the interval.
