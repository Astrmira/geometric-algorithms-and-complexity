# 1134　每个实交三元组至多打断常数份有序表，分组之间可以排除被动片

2026-12-24 UTC · [活跃标号](540_a_tree_of_constant_degree_edge_partitions_with_short_leaf_descriptions.md#main) · [载片](1131_the_observed_paths_to_the_roof_have_disjoint_links_on_each_nonreal_triangle.md#main) · [整条路径](1132_the_number_of_complete_paths_on_one_carrier_grows_linearly_with_the_length_cap.md#map) · [English proof](#english)

<a id="main"></a>

## 1　只在已有的岸上计数

固定观察表 $H$、一棵叶室树和 1131 的分组，$m_H$ 是 $H$ 中有实际公共点的无序三元组数。被动标号指本室内不活跃的 $H$ 标号。仍取一般位置。可以把分组分细至以下程度。

**定理 1。** 用 $O(g+m_H)$ 份岸和组即够，使 1132 的两种完整记录数都不超过 $O(l(g+m_H))$。对于同一条完整记录的任意两个不同出发点，在同一载片上把两条路径的相应连线按岸相接。每一对相应连线围出的闭凸四边形有以下性质。

* 在其相对内部，除载片外没有任何 $H$ 实际片。
* 在两条岸的相应闭子段上恰有载片和该岸的另一张定义片。连线的开部也不遇其他片。
* 同一条路径记录的这些四边形在该载片上内点不交，逐道公共岸相接，从一开始的两张非真片的交段通到终止的真实交线。

这里 $g$ 如 1132。只是对每一个具体载片给出二维结论，不断言围出的空间体积避开 $H$。

<a id="cut"></a>

## 2　穿过四边形内部必在岸上留下点

在 1131 的每条岸上按所有 $H$ 实际三重交点追加分界。每个三重交点在这棵树上至多位于一个开叶室中，在三张载片的各个岸侧只给常数个分点。载片是否非真只会删去其中一些。因为按实际位置在同一条交线上取开室间隔，不能在同一位置重复计入不同的分支。各组在给定岸侧的区间包互不交叠，因此插入一个分点，在这个岸侧至多需要把一组分为前后两份。

原连线接点不会恰在新增分点上。普通接点由两片和一张观察墙给出，第三片再经过不符合一般位置。墙主若来接触本点只会在原边上，原长列已避开。若既在入岸又在出岸补分界，用组内的单调对应取两表在连线次序上的共同分段，新增组数仍至多新增分点的常数倍。相对两岸的分点取同一套，越过一条交线仍有对面状态。1132 的合并证明不变。

现在看分细后两条不同连线围成的四边形 $Q$。其闭包在同一开室内，活跃板的痕迹已由 1131 处理。被动片在室内没有实际原边。若它进入 $Q$ 的相对内部，在载片上的直截痕就必须贯穿至 $Q$ 的边界。不能在内部停下，因为那会给出本室中的原边。两道连线的开部已在所有 $H$ 截点处分段，不可能被它穿过，角点也已排除。于是至少到达一道岸，给出真实三重交，违反相应子段未被打断。沿岸重合由一般位置排除。得到前两项。

<a id="join"></a>

## 3　相继的四边形

每条路径沿一条实际直线前进。它与同一张其他片最多有一个普通横穿，遇到的标号没有重复。相邻两组使用公共交线的两个岸侧，故两只四边形在共同岸的相反两边。还要检查能否绕到早先一只四边形里面。

同一载片、同一室中两份组的空盘内部如果相遇，则它们在沿活跃截痕拆开的同一片里。该片上的连线开部不相交。任一连线若进入另一份空盘，必须从盘的一道岸直通到另一道岸，不可能穿过两侧连线，也不能从同一条直岸进出。因而它也在该组中。若两盘内点相交而没有任何外连线进入另一盘，则在同一开片内两盘重合，或一盘没有内部边界而占满另一盘相交的整个开部分。后者沿任一内点到本盘外连线相对内部的路径检查，也迫使外连线重合。这里岸属于开片的边界，故从交叠内部在任一盘内走到另一盘边界时，在开片内只能遇到外连线。于是不同组的开盘互不相交，分细同一组所得的不同开盘也不相交。一条路径不重复使用同一对岸，故得到最后一项。$\square$

上界中的 $m_H$ 只付在一棵树上。若按宽度和路径长度换树，须逐档重新付这部分。

<a id="english"></a>

## English proof

Subdivide the active banks at every observed triple, including those with a passive third face. On a fixed bank side the interval hulls of the groups are disjoint. Splitting the lists at either end in their common order therefore adds $O(m_H)$ groups over one tree. The ordered merging argument is unchanged.

A passive trace entering a resulting quadrilateral cannot end inside it, since its physical rim would then enter the leaf. Both connector interiors are free of observed crossings. Reaching a bank would give one of the added triple points. Thus the strip is empty on its carrier. The disks of different groups in the same cut face have disjoint interiors, since a connector entering a disk has to traverse it between its two banks and hence belong to that group. Consecutive strips lie on opposite sides of their shared bank, and a straight path never uses the same pair of banks twice.
