# 1140　用转移表的端点数完整多边形的种类，不乘边数

2026-12-24 UTC · [岸上分组](885_counting_distinct_strips_at_each_bank_by_cutting_the_surface.md#flat) · [连线](1131_the_observed_paths_to_the_roof_have_disjoint_links_on_each_nonreal_triangle.md#size) · [部分单射](1132_the_number_of_complete_paths_on_one_carrier_grows_linearly_with_the_length_cap.md#map) · [补切](1134_removing_passive_traces_from_the_ordered_quadrilaterals_at_the_cost_of_actual_triples.md#cut) · [闭截面](1139_a_closed_empty_polygon_at_a_red_exit_with_every_boundary_point_in_one_leaf.md#main) · [English proof](#english)

<a id="main"></a>

## 1　允许同一条边的两侧都出现多边形

固定同一端向、同一只树，使用 1139 的任意一批多边形，几何上相同者只存一份。用 $m_H$ 计观察表的实际三重交数。给每张片的支撑平面选定正负两侧。

**定理 1。** 可以将这些多边形分组。每组有同一个循环排列的支撑标号表，每张支撑所朝的内侧符号也相同。在任一支撑面上，两成员的对应边与两头实交线的相应子段围成闭凸四边形，除了本支撑和两岸规定的标号外，四边形没有任何 $H$ 接触。不同成员在每条共同实交线上有一致或完全反向的次序。组数至多
$$
                         C(g+m_H),                                  \tag{1}
$$
其中 $g$ 只计活跃片给的岸和连线组，有
$$
      \mathbb E g\ \le\ C N(1+k)^{2\eta}2^{-\eta k},\qquad
      N=r^2+mp^3,                                                    \tag{2}
$$
$\eta>0$ 同 1131。若只要求排除活跃片，(1) 可去掉 $m_H$。两式都不含最大边数。定理按循环表分组，并不要求指定的原出口是表中同一个角。

<a id="arcs"></a>

## 2　在真片和非真片上同时画连线

把多边形的边画在其实际载片上，重合边只画一次。每边两端位于不同的实交线。按 1139，整圈在同一叶室，可把边和全部通向原端的道路同时保留再收紧。每条开边已避开其他 $H$ 片。

同一 $P_e$ 内的多边形是实际截段补集中的有界开面取闭包。因其边界全是实际截段，开部不能再连到面外；故不同开部不交，边只可能重合或开部不交。来自不同 $P_e$ 的两只多边形在本端向没有公共点。若有，沿竖直方向从该点读到真上沿，允许该点本身就在上沿。两者读到的是同一上沿。两张原长列的正侧均经过该位置的投影开部，因为多边形严格高于各自底弦。在普通换面处，两道无关原墙同时遇同一真折线，违反一般位置。若在一张开真面内，沿任一红侧两边都有紧邻空隙的完整扇区。按 1066 第 1 节，这也适用于删去单格以前的对岸。一侧的邻格若在此停止，便给出本列避开的标点。两道不同的横穿墙无法同时把该邻域分完，见 1131 第 2 节。上沿既不含特殊角也不含其他真面原边。该论证同样适用于真片上的边。

因此在每张载片上都有 1131 所需的不交直连线。沿全部活跃片切开。同一实交线在两个定义片上用同一套分点，但各自两岸分列。连线在一个岸侧的端点互异。对用过的开片，从邻接的活跃三重交沿开片到连线端点，随后按 1139 的零绕行通路离开。端点至多另遇一个活跃标号，故 1131 第 3 节的 $B_k+Y_1$ 计数原样成立，得到 (2)。用 885 的空盘分组。再按 1134 在两张载片的岸上一起补切其余 $H$ 三重交。各组在每个固定岸侧的点集区间包不交，补切后岸和连线组数仍至多 $C(g+m_H)$。两条同组连线间的闭四边形恰有定理所述的接触。

<a id="state"></a>

## 3　把转角的内侧也带在状态中

对每只多边形沿两种方向各走一圈。在一处顶点，记状态为

* 有序的到达片 $i$ 和离开片 $j$，以及公共实交线上的开间隔；
* 多边形内部相对于这两张片的侧别 $\sigma_i,\sigma_j$。

每个状态中的点沿实交线排序。同点同状态只可能来自同一只定向多边形。确实此点唯一指定观察墙，两个侧别在该切片内唯一指定一个开扇区。开扇区所接的有界空面唯一。

沿 $j$ 走到下一点，设下一张为 $a$。出发连线在 $j$ 上用 $i$ 的 $\sigma_i$ 侧，到达时用 $a$ 的 $\sigma_a$ 侧。后一符号由该连线组的到达岸确定。沿这条边，$\sigma_j$ 始终不变。故**有向连线组和 $\sigma_j$** 固定时，出发状态和到达状态都固定。对每种这样的转移，只留实际使用的点。按两岸的单调对应，转移是一份保序或反序单射。

在每个出发状态上，各转移的定义域是互不交叠的连续点列。因为该状态已给定出发岸侧和 $\sigma_j$，同岸别组的区间包不交，且每一点都要继续走。类似地，每个到达状态固定了前一条边所在载片、到达岸侧和该载片内侧符号。各转移的像也都是互不交叠的连续点列。这里用到了闭合行走，所有保留点都有前驱和后继。全体点上的后继是一一映射，非空转移表数至多 $C(g+m_H)$。

<a id="cycle"></a>

## 4　一个循环类别总能碰到某张表的端点

将定向循环按依次使用的转移表分组，允许循环移位。每圈不重复任何状态，因为凸多边形每个支撑只用一次。

在每张转移表的定义域标出首末点。假定有一个循环类别始终没有碰到标点。在它的任一状态上，取属于此类的最小点 $v$。该点在转移表内不是首点，故它在状态点列内的紧邻前点 $v'$ 存在，且在同一表内。二者的像在同一到达状态中仍紧邻，可能反序。因为 $v$ 的下一点也不是其所在表的首末点，紧邻的伙伴必与它再用同一转移。

沿整个循环继续，伙伴保持紧邻且使用完全相同的转移。首次回到出发状态时，伙伴也回到该状态，中间未重访。伙伴的多边形同样不重复状态，所以回到的就是 $v'$。这使 $v'$ 属于同一循环类别，与最小性矛盾。

每个标点只属一个定向循环，类别数至多两倍表数。在一类中，从任一状态读到其他状态都是同一串单调单射的复合。选定每只多边形的一种方向再按类留下，便得 (1) 和次序断言。也可把互为反向的类合并。$\square$

这个证明只计**循环种类**。没有同时控制选取每类一只代表以后所有代表的边数之和。

<a id="english"></a>

## English proof

Draw polygon edges on their actual carriers, real or nonreal. At a common point of two different observation planes the nearest real roof on the chosen side would agree. Two distinct regular contacts cannot cross there, and the simultaneous switch is excluded. Within an observation plane the polygons are actual bounded faces. Deduplicated links therefore satisfy the disjointness and access conditions of Note 1131. Cut the banks further at passive triples as in Note 1134.

Orient every polygon both ways. At a corner record the incoming and outgoing carriers, the common bank interval and the interior signs at both carriers. A directed link group and the interior sign of its own carrier specify a transition. These transitions are monotone bijections between consecutive sublists. At each state the domain sublists partition its points and so do the incoming image sublists. Each cycle uses each state at most once.

Mark both ends of every domain sublist. If a cyclic transition word never meets a mark, choose the least point realizing that word at a fixed state. Its preceding neighbour exists. Their images are still neighbours, possibly in reverse order, and they continue to use the same transitions because the first orbit never meets a mark. On returning to the starting state the neighbour has completed its own cycle, as no state repeats. This contradicts minimality. The two marks per transition suffice regardless of the lengths of the polygons.
