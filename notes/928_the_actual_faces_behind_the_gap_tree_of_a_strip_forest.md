# 928　带图为森林时，缺口树的点就是实际的面

2026-12-19 · [English proof](#english) · [单调画法](900_a_strictly_monotone_plane_drawing_for_ordered_strip_forests.md#draw) · [透镜](909_bottleneck_lenses_with_distinct_private_faces_control_the_red_budget.md#main) · [两套坐标](923_two_coordinate_systems_for_the_cycles_of_the_cell_table.md#main) · [配对缺口](924_a_gap_graph_for_ordered_strips_even_when_the_strip_graph_has_cycles.md#main) · [树价](925_exact_separation_into_a_gap_spanning_tree_and_a_strip_cycle_integral.md#main)

<a id="main"></a>

## 1　保留行断口直到认出所有面

取 924 的表，假定带图 $H$ 为森林。可先将整高列合组。以下在删单行列或删其他列**以前**作图。以 $D^0$ 记收缩所有行断口边后的缺口图，仍可有环边。对列图用 900 的画法。面按平面补集的连通分支计，所有树共用一个无界面。

**定理 1。** $D^0$ 的点与这份列图画法的面一一对应，含 $o$ 的点对应无界面。只取红边，$D^0$ 就是列图的平面对偶，每条红接触对应自己的对偶边。每段蓝接触的两个端点在 $D^0$ 中指向该段以前和以后的面，极端空缺取无界面。这里沿带边的配对次序读，两个点允许相同。

**证明。** 从 900 的水平表和蓝竖段开始。先把相继格心之间的水平段全部画上，包括所有行断口。每条带边 $\lambda$ 有 $q_\lambda$ 对配对。相继两根配对竖线和两张表上的水平段围成一只空矩形。两张表的相向岸在该段内均不能再给其他邻带配对。按 900 的递归矩形画法，面对父带一岸的子矩形躲开整段父配对范围。其余子矩形在背面或横向分开。故这些开矩形确是互异的面。

把每张表暂作一棵路径树计数，图的环秩为
$$
                        \sum_\lambda(q_\lambda-1).
$$
因为将各路径收缩后是把森林的每边换成 $q_\lambda$ 条平行边。平面图有界面数等于环秩，所以上述矩形已列尽全部有界面。水平分隔段在每岸所见的面正是 924 的前缀规则所指的点，包括接触内的临时点。在没有跨过该分隔的配对时，所见的是无界面。

现在删除行断口的水平段。每删一段就将两侧的面合并，已在同一面则不动。对偶上恰收缩该免费边。每根蓝竖段都在一根列路径中，逐根收缩不改变面，仍保留红单位边各自两侧的面。此时同一红接触中连续两单位之间夹着一个二边面，正是那只临时矩形。临时点没有断口入射，故都保留到这一步。每道红接触只留一个代表，删去其他单位边。对偶中相应地收缩其余边，即把内部点全为临时点的串压成一条边。两端已相同时也成立。没有永久缺口点因这一步与另一个永久缺口点合并。900 将竖线收成点的局部改画保持这样的面次序。

每段蓝接触的前后两面从最初矩形读出，经过相同的断口合并。这正给出 924 的蓝边两端。$\square$

<a id="lens"></a>

## 2　透镜有一处可查的真实缺口

对 909 的每只有私有面的透镜，从一只私有面所给的等价类里任选一个未收缩时的永久缺口。这样选到的缺口互异。每处由一条带边的两段相继蓝接触夹出，至少在一岸换行或留有未配对位置，否则这两段本应是同一段。不同透镜连同一断口等价类都不会重用。

更直接地，给整幅图的有界面取位，外面取零。对应的环向量在任意红边上恰为其两侧位之和，在蓝接触上恰为两端位之和。前一项是平面边界，后一项来自 924 且 $y=0$。故一只透镜的边界在某段蓝接触上的坐标为一，当且仅当这一段所指的两个面恰有一个在透镜内。这里判别的是整段坐标，单个蓝单位未必有不依赖代表的值。

由 925，任意允许的两色费用下，最小混合基价恰等于 $D^0$ 的生成树价。只允许红边时，一条从面到无界面的对偶路中最贵边的最小可能价格，等于把此面包在里面的简单圈的最大瓶颈值，无圈取零。事实上只用价至多 $t$ 的边走不到外面，取能到的所有面，其边界是全由价大于 $t$ 的边构成的偶度集。分拆成简单圈后，至少一圈包住起始面，可用从该面到外面的普通弧计交奇偶。逆向由分离立即成立。单点瓶颈不能逐面直接相加当作树价，多个面可以共用一个昂贵出口。

<a id="english"></a>

## English proof

Use the ordered tables of 924 with a forest of strips. Whole columns of identical extent may first be grouped. Work before discarding any columns. Contract the row breaks of the gap graph to obtain $D^0$. Its vertices are exactly the faces of the drawing in 900, with the class of $o$ corresponding to the unbounded face. Its red edges give the ordinary plane dual, including loops. Each blue contact joins the faces immediately before and after the contact in the order of matches on its strip edge.

In the drawing with vertical matches, first connect consecutive slots on every table even across a row break. For a strip edge with $q_\lambda$ matches, consecutive vertical matches bound $q_\lambda-1$ empty rectangles with the two tables. The intervals used on the facing banks exclude other neighbors. In the construction of 900, child rectangles on the bank facing the parent avoid the entire parent matching range. All other descendants lie on the far side or in horizontally disjoint rectangles. Thus these open rectangles are distinct faces. Contracting the table paths for counting gives the forest with $q_\lambda$ copies of each edge, so the cycle rank is $\sum_\lambda(q_\lambda-1)$. This exhausts the bounded faces. The two sides of each horizontal segment now see exactly the vertices in the prefix rule of 924, including temporary vertices. A side with no straddling match range sees the unbounded face.

Deleting the artificial row breaks merges just their incident faces. Contracting each vertical path preserves the faces. Successive units of a red contact now enclose a digon from a temporary rectangle, untouched by the breaks. Keeping one representative per contact merges these digons away, suppressing the series of dual edges with temporary internal vertices even when the two ends have already been identified. No two remaining permanent classes merge in this operation. The local redrawing at the contracted paths in 900 keeps these incidences. The faces before and after a blue contact follow the same identifications. This proves the dictionary.

Every private face in 909 can therefore be represented by an actual gap between consecutive blue contacts on one strip edge. At least one bank changes row or skips a position there. Distinct private faces use distinct classes. Assign a bit to every face with the outside fixed to zero. A red coordinate is the sum of the two incident bits. A blue coordinate is the sum of the bits before and after the contact by 924 with $y=0$. Thus for the boundary of a lens the latter coordinate is one exactly when just one of these faces lies inside.

By 925 the mixed basis price is the spanning tree price of $D^0$. With red edges alone, the minimax path price from a face to the outside equals the largest minimum edge price of a simple cycle enclosing the face, with empty maximum zero. If the outside cannot be reached at threshold $t$, the boundary of the reachable faces is an even subgraph of edges dearer than $t$. Decompose it into simple cycles. A generic arc to infinity has odd intersection parity with the boundary, hence with at least one cycle. Conversely such a cycle separates the face from the outside. Different faces may share one expensive exit, so these single-face values need not sum to the tree price.
