# 1082　一张稀疏小格表同时检验所有完整矩形

2026-12-23 UTC · [完整矩形](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#main) · [两岸](1066_only_marks_of_the_facing_gaps_are_needed_to_keep_a_long_column.md#main) · [原边三种出口](1071_one_interior_crease_tests_both_unknown_blue_ends.md#events) · [观察表](1075_sampling_the_unmarked_pairs_without_moving_any_wall.md#inspection) · [长截线](1080_long_actual_traces_on_a_long_row_are_ordered_across_the_whole_row.md#main) · [English proof](#english)

<a id="main"></a>

## 1　与宽度、插入次序均无关的标记

在 1066 的原长列曲面上用 $H\supseteq L$ 表示任一观察表。可取 1075 的独立扩表。上、下端分开，先谈上端。用 629 的完整矩形 $K$，即在同一曲面副本上连续直通的若干行和列组成的完整方格阵列。投影是凸四边形，$U$ 是真实上界，$V_K$ 为四角的上凸壳，记 $Y_K=[V_K,U]$。两条蓝端上 $V_K=U$。$m_H$ 为观察表中的实际相交三元组数。

**定理 1。** 可在原曲面中标记一批小格 $\mathcal D_H$，同时适用于事后选出的每一只完整矩形。计两个端，有
$$
               |\mathcal D_H|\le C(1+|H|^2+m_H).                 \tag{1}
$$
在 1075 的抽样下其期望为 $O(N)$。若 $K$ 中没有被标记的小格，则有以下结论。

1. 闭层 $Y_K$ 避开 $H$ 中所有实际原边。
2. $H\setminus R$ 在 $K$ 的真上界上给出的实际截线，两两不交。每一条都在单行中从一条红侧通到另一条红侧，不触蓝侧。横穿每条内部红分隔时，逐行有序名单相同。
3. 任一 $H\setminus R$ 标签若碰到 $Y_K$，必在上述名单中。每一标号在整只 $K$ 的各行名单中合计至多出现两次。不能只数标号而漏掉一张面在两个不同的行上同时相交的情况。

这里没有假设每一张 $H\setminus R$ 输入的支撑平面都能代替该输入。也没有把 (1) 乘上可选矩形的数目。

<a id="marks"></a>

## 2　只用实际点

在有标记原边的闭层上已经由 1066 回避 $L$ 原边。因此下面前两类中只需补看 $H\setminus L$ 的边和顶点。对每个下面列出的事件，把其指定的真上界点所在的所有闭小格标记。

* 实际原边碰到真上界，取碰到的点。
* 一个实际顶点，或一条实际原边与一张 $L$ 原边的整张竖平面的横交点。对每个这样的点 $x$，若它在某一真上界紧下方的真空隙里，取它正上方的该上界点。也就是同列严格高于 $x$ 的最低实际真高度。等高接触已由前一款覆盖。
* 非真观察片实际碰到蓝边，或两张非真观察片在真上界上相交。取实际三重交点。这里蓝边包括真折线上的边界小边。

每个上界点按真面和本端只有常数个闭小格扇区。在真面内部，紧贴该高度下方的开部在一侧只有一个实际空隙。开侧只给两岸，投影角仅有有界个原墙相接，普通真折线只有两张真支撑。一般位置排除无关支撑在该点共现。沿同一竖平面的墙片即使有多份，也是按实际空隙取格，不按施工记录复制小格。原顶点及原边面交、原边与原边竖平面的横交合计 $O(1+|H|^2)$。第三款每个标号三元组只给一个点。由 927 第 1 节，两条蓝边均在输入的普通真交线之上。一端仅有两个框面且与输入不相交，框不增加实际三重交。即得 (1)。

若 $Y_K$ 碰到 $H$ 原边，取碰到的一点。不是已列事件时，沿该原边取使其高度减 $V_K$ 不降的一向。这样的方向存在，因为差是分段仿射凸函数。走到原顶点、真上界或外红侧。若先到蓝侧，两图相等，已经碰到真上界。行走一直留在闭层中。在 $U$ 以下的点用 1071 引理 2 的真空隙结论。具体地，$V_K$ 在每一长列上不低于其四角图，后者严格高于真底。若在竖侧处有真实截段终止在该点上方、$U$ 下方，那里已有 $L$ 原边进入闭层，矛盾。真面内点可以由邻近开格核对。因而终点给出前两款中位于 $K$ 内的标记。这里用的是闭小格，包括 $K$ 的外侧。证明了第 1 条。

<a id="traces"></a>

## 3　从层中走上真图

在任一行，实际截线若有原端，由第一款标记；若在蓝边上有端，或两线相交，由第三款标记。剩下的只能是横贯两条红侧的完整弦。同一行内的内部红分隔也连接两蓝侧，故逐次读取的名单次序相同。贴一条外红侧只到一个点若非原端就须是蓝角，或与该侧共线。前两种已排除，后者由一般位置和墙主的原边回避排除。

现在取 $y\in T_i\cap Y_K$，$i\in H\setminus R$。若不在真图上，在其投影处取 $V_K$ 的一张仿射上支撑 $g$，可取一片当前取等的面。记 $h_i$ 为 $T_i$ 支撑平面的高度。$h_i-g$ 仿射，在此处非负，故有一个角 $v$ 的值至少一样大。朝该角直走，在到达真图以前处处有 $h_i\ge g\ge V_K$。实际片若提前终止，则有观察原边入层，已排除。该角处 $V_K=U$，故最迟在角上到达真图。若出发就在外红侧且所选角使路沿侧，结论相同。

最后在 $K$ 内从第一行走到最后一行，取一条直横截线。可在两红侧间连两蓝侧的一般相对内点，让直线不沿任何等高线。沿它 $U-h_i$ 凹，各条实际弦所给的根均在单行内部且横截。每一条实际弦贡献一个根，故至多有两个。$\square$

<a id="english"></a>

## English proof

Use any observation list $H\supseteq L$. Mark every original unit incident to a roof hit by an extra rim, to a real roof point immediately above an extra vertex or an extra rim crossing an original wall plane in its real gap, or to a triple formed on the roof by an extra face at a crease or two extra faces in a row. The three lists have total size $O(1+|H|^2+m_H)$. Count at actual heights and with bounded local incidences. Mark closed units, including units meeting an event only on their boundary.

If an observed rim meets the closed layer of a complete rectangle, follow it in a direction in which height minus the four-corner lower graph does not decrease. At a vertex, a red side or the roof one of the listed events occurs. The blue ends have zero thickness. Note 1071 verifies the real gap also on vertical sides. Therefore every rectangle avoiding the marked units is rim-free for all observed labels.

A trace on the roof can then end only at opposite red sides in one row, and traces cannot meet. For any actual layer contact below the roof choose an affine upper support of the concave lower graph, tight there. Move toward a corner where the difference of the input plane and this affine support does not decrease. The contact reaches the roof before leaving the layer, since no actual rim is available. Finally restrict the real roof minus the input plane to a straight transversal between the blue ends. Concavity and transverse zeros give at most two actual row traces per label. This is a simultaneous statement over all complete rectangles.
