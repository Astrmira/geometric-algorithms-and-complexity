# 936　把一串蓝并当作一个区域，同一张端线名单内的实际相交对只计一次

2026-12-23 · [区间树](839_extending_merge_intervals_by_a_variable_distance.md#order) · [实际三角形名单](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#price) · [原边费](935_uniform_edge_moments_in_each_scale_of_random_red_insertion.md#main) · [English proof](#english)

<a id="main"></a>

## 1　同一批次的固定名单

用 935 的插入，但本篇几何估计对每次固定抽样、每个次序成立。考虑红拆以后同一侧一次归并的整批，实际宽度为 $D$。它的若干初始块上下相接，按 839 作二叉区间树。记节点 $I$ 的实际图为 $V_I$，延长矩形为 $J_I$。记
$$
     x_I=x_{K[I]},\qquad x'_I=x_{J_I},\qquad
     A_I=1+x_I+x'_I .
$$
只对非真面标签计权 $\mu_i=p+{\bf1}_{i\in G}$，用 $\omega$ 表示闭接触总权。对各个原分界 $z$ 预先取 839 的端线见证，两侧入射需要不同记录时全取。两个外端用 838 引理 1。由 [710 §2–3](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#price)，可以对每个端 $a$ 固定一份真实标签名单 $\mathcal L_a$，重为 $c_a$。具体取该记录所用排的入格原边名单、全真交间隔接触名单及该端的 $J_Q^*$，对常数种入射取并。这里 $J_Q^*$ 中的另一条正线取存在量词。该名单**不依赖树上区间的另一端**，价格受常数个 710 价格之和控制。

对 $I=[a,b]$，所有实际接触 $V_I$ 的非真标签都在
$$
       \mathcal L_a\cup\mathcal L_b\cup\mathcal R_I,\qquad
                     \mu(\mathcal R_I)\le x_I+x'_I .               \tag{1}
$$
$\mathcal R_I$ 是两只闭层的入边名单。确实，710 在 $J_I$ 上使用两端见证。按 [841 §2](841_paying_for_the_swept_layers_of_an_arbitrary_red_order.md#local) 从延长矩形沿缝拆回实际矩形，遇到实际图而未遇延长图的标签必有原边在实际闭层。所有这些闭层由 629 避开 $L$ 的原边，入边名单内每标签只带 $p$。

给每个内节点 $I=[a,b]$ 记其分界为 $z$，孩子为 $I_l,I_r$。在 $a,b$ 中选一端 $v$：

* 非根取父节点的分界，即 935 式 (4) 的端；
* 根任取一端。

另一端记为 $u$。定义
$$
        U_I=A_I+A_{I_l}+A_{I_r}+c_z+c_v,\qquad H_I=c_u.           \tag{2}
$$
$H_I$ 是允许反复沿着一长串子区间出现的价格。该步旧图至新图的整个闭层所遇非真标签，都在 $\mathcal L_u$ 与一份权至多 $U_I$ 的名单之并中。由 629 的追角论证，或者遇一张孩子图，或者有原边进入本节点闭层；对孩子用 (1) 即可。

<a id="pairs"></a>

## 2　整棵子树的实际相交对

取一批互不为祖先的内节点 $B$，每个连同其全部后代一次处理。记 $\mathcal T(B)$ 是它的内节点集合，$\mathcal F(B)$ 是它的叶集合。记 $Z_B$ 是 $V_B$ 到上方各叶图拼接所得图之间的闭区。它恰是各个内节点所扫闭层的并。令 $I_B^\mu$ 计在 $Z_B$ 内实际相交的非真面对的权积，每对至多一次。以 $\mathcal E$ 记本批的所有原分界及两个外端。

**引理 1。** 逐批有
$$
 \sum_B I_B^\mu
 \ \le\ 2\sum_{a\in\mathcal E}c_a^2+
       \sum_B\sum_{I\in\mathcal T(B)}
                      (U_I^2+H_I U_I).                           \tag{3}
$$
这里允许同一对的交段穿过任意多张中间图。

**证明。** 对每个在 $Z_B$ 内相交的标签对，选一个实际公共点和覆盖该点的一步 $I$。若两标号都在 $\mathcal L_u$，把这一对放入 $B$ 内该端的并表，只在并表中按权积求和一次。其余对至少有一个标号属于 (2) 的短名单，逐步用 $U_I^2+H_I U_I$。同一端在同一 $B$ 的并表内至多付 $c_a^2$。若它出现在不同 $B$ 中，必为这些叶区间的端点，因为它也是原归并树上的一个分界。互不为祖先的区间内部不交，故最多两次。即使一份记录的不同入射有不同价格，也已在开头取并。$\square$

若逐次把 $H_I$ 平方，右侧会多出沿树链反复发生的 $\sum H_I^2$。例如根的一端总是固定、其余分界距离严格单调时，树能成为单链。此时外端名单在 (3) 里仍只平方一次。

<a id="cost"></a>

## 3　不用先切出中间图

给一个 $B$ 记 $h_B=|\mathcal F(B)|$，$S_B=\sum_{J\in\mathcal F(B)}\omega(V_J)$。上图由叶图拼成，记为 $F_B$。沿每道接缝两岸都取真值且紧贴处不高于凹的真屋面，因此拼接后仍凹。具体说，任一横截直线在缝处的左斜率不小于真屋面左斜率，右斜率不大于真屋面右斜率。线段沿缝时用连续性。$V_B$ 至多有两张仿射片。按其对角线分割投影，故 $Z_B$ 至多需两只凸父体，每只有 $O(1+h_B)$ 个面。零厚部分不另立满维父体。

**引理 2。** 在以上各批同时使用 631 的记号，总权为 $W_0=\sum_i(p+{\bf1}_{i\in L})$，$M$ 为实际三重交的相应权积和。所有这些开内部互不相交的 $Z_B$，可用
$$
 O\left(1+W_0^2+M+
    \sum_B\bigg[I_B^\mu+h_B(1+x_B)+
         \sum_{J\in\mathcal F(B)}\omega(V_J)^2+
         h_B x_B^2+x_B^3\bigg]\right)                              \tag{4}
$$
只四面体切割，开部避开 $L$ 且各遇至多 $1/p$ 张实际输入。可同时加入其他批次中的这些父体，只要开部仍不交，前三项只收一次。

**证明。** 凸父体内实际入面权至多 $a_B=x_B+S_B$。从接触点所在的下图仿射片，找一角使标签平面在该角不低于下图。此角存在，因为接触处已不低于下图，差值仿射。沿投影线段走向该角，在标签平面上不低于下图。到达角时两图相同，所以必先遇上图或自己的原边。这也是 [814 §2](814_sparse_interpolation_with_a_linear_cost_for_the_coarse_graph.md#middle) 的追角法。

这里需要改进把每个访客乘 $h_B$ 的粗估。每只父体的底面和竖直侧面数有常数界，实际截面各只多付常数条边。其他每个面是某只叶图中的仿射三角片或其裁剪，按叶图接触逐份支付。若多个叶共面，只需按实际所碰片段付费。因此所有加权截面顶点数为 $O(a_B+S_B)$。退化时按 [631 §4](631_the_middle_cutting_can_avoid_all_marked_triangles.md#copies) 在内框作估计。也可将同平面的相邻上片先合并为一个真面，向内平移该面；若入片在极限中碰到合并面，至少碰到原来一份覆盖它的叶图。原来没有闭接触的有限对在充分小扰动后仍无接触。取足够小的简单内框即可。

对父体用 [592 式 (3)](592_absorbing_full_and_short_slice_costs_by_the_growth_of_a_fixed_partition.md#local) 并按 631 在内框处理标记副本。每只父体收 $O(1+h_B)$ 个顶点和至多 $I_B^\mu$ 的实际对费，三重交按全部父体只收一次。入开父体的原边至多 $3x_B/p$，都无标记副本。每次到访的截面边数为 $O(1+h_B)$，实际截段权 $O(a_B)$，有原端点的短段数为 $O(x_B/p)$，短段相交对数为 $O((x_B/p)^2)$。合计至多再收
$$
           O\big(x_B(1+h_B+a_B)+x_B^2+x_B^3\big).
$$
最后用 $2x_BS_B\le h_Bx_B^2+\sum_J\omega(V_J)^2$ 以及 $S_B\le h_B+\sum_J\omega(V_J)^2$，得到 (4)。在各父体内部独立细分，取极限时保开部避让及冲突预算。$\square$

为便于使用，单个常面数层的局部费用也可写成
$$
                    O(1+y^2+x^3),                                \tag{5}
$$
其中 $y$ 是实际非真面闭接触权，$x$ 是实际入边权，仍需全局项 $O(1+W_0^2+M)$。这是同一计算把截面顶点数改用 $O(y)$，相交对用 $O(y^2)$，再用 $xy\le(x^2+y^2)/2$。不把三重交逐层估成 $y^3$。

<a id="english"></a>

## English proof

Fix the original end records for an entire batch. Use the same list of labels at an endpoint whenever it recurs. Note 710 permits this because its opposite positive line is quantified existentially. Apply that note on the extended rectangle and trace the graph back to the actual width. A label missed by the two fixed lists has a rim in the actual or extended layer. This gives (1). At an internal node charge the newly removed divider, the endpoint inherited from the parent divider and the local rim lists to $U_I$. The other endpoint has the fixed list of weight $H_I$.

For an antichain of full subtrees charge each actual intersecting pair in one subtree to an elementary step covering an actual intersection point. Pairs both on the recurring list are counted just once for that endpoint in that subtree. Any endpoint belongs to at most two of the selected intervals. All other pairs cost at most $U_I^2+H_IU_I$ per step. This proves (3) without a square loss for a long run of the same endpoint.

To realize this saving, do not keep the intermediate surfaces. The concatenated leaf graph is concave because it touches the true concave roof on each join. Splitting at the diagonal of the lower graph gives at most two convex parents. A plane visiting a parent can follow its section towards a corner of the lower facet until it meets the upper graph or its own rim. The total visiting weight is at most $x_B+S_B$. Apart from constantly many sides, each facet met by a section is charged to an actual leaf graph it meets. Hence the weighted section size is $O(x_B+S_B)$, without a factor $h_B$. Use the local cutting formula of Note 592 and the marked copies of Note 631. A visiting rim pays $O(1+h_B)$ section edges and the actual slice charges. Summing gives (4), with the triple term taken only once. For constant-size parents the same argument gives (5). $\square$
