# 944　高维分割能否拼起来，只在顶点核对有向平面截面

2026-12-23 · [手册第 47.6 节第 7 问](https://arxiv.org/pdf/1702.03676#page=22) · [维数传递的方向](173_dimension_transfer_for_unrestricted_cuttings.md#result) · [凸扩张](153_convex_extensions_with_crossing_chords.md#convex) · [平面计费](945_counting_high_dimensional_cuttings_by_planar_terminations_and_crossings.md#main) · [有限核验](../experiments/handbook_20261223/section_gluing.py) · [English proof](#english)

<a id="main"></a>

## 1　支撑固定以后，哪些局部决定能拼起来

[手册原题](151_handbook47_cuttings_and_exact_subdivisions.md)量化每个固定的 $d\ge3$。173 可以把低维的难例放进高维。从三维的上界反推高维，还需要一种拼接机制。本篇给出一种机制及其精确的相容条件。**它没有证明廉价的选择一定能相容。**

取闭 $d$ 维单形 $W$，内部记 $U$。在 $W$ 的壁面支撑之外给定有限个仿射超平面，合在一起记作 $\mathcal H$。先设排列简单，即每个交点处的全部过点支撑都有线性无关的法向量。空交允许。以下在 $W$ 中取排列的闭室及它们的各维面，称为原室和原面。只讨论满维原室。允许超平面根本不进 $U$。

两个相邻原室之间的整个原侧面只有两种标记。**开**表示打通，**闭**表示留下。外壁恒闭。所谓实现，是把原室分成若干组，每组的并是一个凸多胞体，且两相邻原室同组当且仅当它们之间的原侧面开。各组的内部互不重叠。允许相邻两组在公共边界上的分面不同。

**定理 1。** 下列条件等价。

1. 标记有实现。
2. 在 $U$ 中每个余维二原面的相对内部，横向四个室排成一个四边形。**只要两条相邻的邻接边开，四条都开。**

满足条件时，各组就是按开侧面连通的原室分支。外壁处同样可以检查条件 2，把框外的一切邻接都视为闭。

**证明。** 先看必要性。在横向小圆盘内凸集若包含三个开象限，则在第四象限内也有开点。最后一个室必须同组。外壁阻止绕到另一侧，不会产生额外条件。

在任一点附近把全部过点支撑化成坐标面，至多有 $d$ 张。局部室图是一个立方体，外壁固定若干符号。每个二维子面都是上述四边形。开连通分支必为一个子立方体，且内部的邻接全开。事实上，沿一条开路的任意两个相邻异向步都能换序，换序后两步仍开。给定一条从某顶点出发、经过本分支内全部开边的游走，取游走中使用过的方向集 $D$。从中选任意若干互异方向，各取一步，可把它们稳定移到最前面并任意排序。由这些前缀得到翻转 $D$ 的任意子集的全部顶点和全部边。没有使用的方向不可能改变。由此得到局部凸块，每一块在小球内只给未打通的坐标固定符号。

下面排除同一全局分支远绕后同时占据两个不同的局部凸块。令 $Z$ 为外壁及全部闭原侧面的并，取 $U\setminus Z$。上述局部描述给出开凸分支，打通方向的低维接缝也在开集内。全局连通分支等于原室按开边连通所得的开部。确切地说，每个点可在其局部开分支中走到原室内，路径又可分成有限段，在每一段上只有一个局部开分支。

在一个全局分支内取内点 $x,y$。取长度趋于下确界 $D_0$ 的折线，用常速在 $[0,1]$ 上参数化。紧性给出一致收敛的子列，极限的 Lipschitz 常数至多为 $D_0$。在极限曲线每一点的上述小球内取一段短参数区间。充分靠后的每条折线在该区间都落在一个局部开凸分支，允许直线替换。故极限在区间两端的距离必须等于 $D_0$ 乘区间长，否则可省下固定正长度。这迫使极限局部为匀速直线，进而全局为线段。若首次碰到 $Z$，在该处附近取一小段跨越碰点，再取子列固定近似曲线所在的局部凸分支。线段前端在该开分支内，后端在闭包内，开线段仍在分支内，矛盾。于是全局开分支凸，且不能横穿任何闭侧面。取闭包得到所需有限个凸多胞体。其侧面支撑来自 $\mathcal H$，简单性保证各多胞体也是简单的。$\square$

<a id="sections"></a>

## 2　每张平面只问四条边

选 $d-2$ 张有共同点的支撑 $J$，记交平面为 $L_J$。给 $J$ 中每张支撑指定贴近它的一个开侧，合记 $\sigma$。若 $J$ 中含外壁，只准取框内侧。以 $W\cap L_J$ 的二维部分为窗。在其中画其余支撑的交线，平面图依原室排列而定。

开二维格贴向 $\sigma$ 后确定唯一的原室。在平面中相邻的两格经这样选侧后也在高维相邻，它们之间的状态取自原侧面。此处贴向只用符号，不需要对整张图作一个有限平移。特别是，不能把墙两侧各自的剖分叠成一张图再计复杂度。以下称 $(J,\sigma)$ 为有向截面。

也可以从相反方向出发，先在每一张有向截面上独立给开线段标记。在每个平面交点检查定理 1 的四边形条件，窗边恒闭。平面交点 $v$ 是原排列顶点。设过 $v$ 的 $d$ 张支撑为 $D(v)$。在 $v$ 的小邻域内，一个原侧面的入射指定为

* 该侧面的支撑 $h\in D(v)$；
* 其余 $d-1$ 张支撑的侧别，符合外壁限制。

称此为一次侧面入射。对每个 $g\in D(v)\setminus\{h\}$，在 $J=D(v)\setminus\{h,g\}$ 上用已指定的侧别作 $\sigma$，读 $h$ 线上朝 $g$ 的指定侧走出的线段。只计在框内有该入射的情形。

**定理 2。** 各张平面都通过四边形检查后，它们恰好来自一个共同的高维实现，当且仅当**每次侧面入射的 $d-1$ 种读法同值**。只须在顶点核对。

**证明。** 必要性由定义。反过来，每个顶点给每个关联原侧面唯一状态。若顶点 $v,v'$ 在该侧面的同一原棱两端，取含棱的 $d-1$ 张支撑中除 $h$ 外的 $d-2$ 张为 $J$。取该侧面指定的 $\sigma$。两端读到的是同一条平面线段，故状态相同。原侧面是有界凸多胞体，棱图连通，故整面状态确定。每条平面线段至少有一端可这样读，原标记全被恢复。

每个内部余维二原面有顶点。在其中一个顶点处，令两张定义支撑作平面上的两条线，其余 $d-2$ 张支撑取向该原面相对内部的符号。对应的二维检查正是该余维二原面所需的四边形检查。由定理 1 得证。$\square$

外壁处若某次选取使 $W\cap L_J$ 只有一侧，仍有该侧的线段可读。简单性使小邻域中允许的坐标可以独立取值，不会出现只剩孤点的读法。

<a id="example"></a>

## 3　每张截面单独线性仍可能不相容

考虑三维，三张原平面 $x=0,y=0,z=0$，外框是一只充分大的通用四面体。在 $x=0$ 上放三角形，$(y,z)$ 坐标为 $(1,-1),(1,1),(3,0)$。在另两张平面上各放一张小三角形，分别避开其余两张平面。若需在排列中沿三角形的每条边分出原面，可对每条边加入一张通用的过边辅助平面。选取这些辅助平面均不过原点。

在每个平面截面中，把看得见的输入截段沿自身直线伸到第一条实段、已伸好的墙或窗边。没有输入的辅助线可以全开。原点附近，在 $z=0$ 的截面中，$x=0$ 上有一段真实区间 $1\le y\le3$，会延长到 $y<0$，故标闭。在 $y=0$ 的截面上，$x=0$ 上没有实段，故标开。选 $y<0,z>0$ 的侧面入射，两种读法相反。过边辅助平面只把所读线段分细，不改变这些决定。若把 $J$ 自身所属的整张输入也放进平面图里会误解这个例子。所读的是**其余**支撑的线，截面自身的支撑只指定靠哪一侧。

这里仅展示一组不相容的选择。没有给一致选择的代价下界。更一般地，在任意一张固定的二维窗内，直线各带至多一个真实区间时，上述伸长法只新增至多两倍线数的端点。所有双线都贯通的交点来自两段真的相交。第一个伸到另一条线段处的端点若原本就在交点，按接触位置停止即可。直线没有三线共点。原段在窗边结束时无需另收费。下一篇将只对不由真实交支付的部分计费。

<a id="english"></a>

## English proof

Work in a simplex with a simple hyperplane arrangement. Open a common facet to join two chambers. Mark the remaining facets closed. The necessary and sufficient condition for convex groups with exactly these adjacencies is that two consecutive open edges on a local four-cycle force the entire cycle open.

Indeed, every local chamber graph is a cube with some exterior coordinates fixed. Consecutive steps in distinct directions on an open walk commute. In a walk visiting all open edges of a component, move any ordered list of distinct used directions to the front. This yields all vertices and all edges of a subcube. Locally the open components are therefore convex. A limit of constant-speed paths tending to the intrinsic distance is locally straight by chord replacement. At a first contact with the closed walls, a short piece of the limiting segment would run from an interior point of a local convex component to a point of its closure and touch the boundary in between. This is impossible. The global components are convex.

Select $d-2$ supports and look from a prescribed side of each. Each remaining line in this plane records a facet decision. At a vertex, one incident facet on $h$ has $d-1$ readings, one for each other support left in the plane. Agreement of those readings propagates along every edge of the facet, using the common plane containing that edge and omitting $h$ from the defining supports. Connectivity of the edge graph gives one decision per facet. Every local four-cycle occurs in such a plane, so the planar checks suffice. Section 3 gives planar choices of linear extra cost that fail the agreement test at the origin.
