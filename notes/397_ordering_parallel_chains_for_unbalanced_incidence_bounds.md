# 397　按高度重接同组折线，控制点多行少的子表

2026-12-17 · [English proof](#english) · [原折线的交叉计数和分区](380_crossings_and_partitions_for_separated_affine_rows.md#main)

<a id="main"></a>

## 1　任意行数和点数的关联界

在 $N$ 个标号上取 $J\ge1$ 行，行长任意，行内横坐标互异。给每行一个有限闭区间 $I_j$，包含行内所有点对的斜率。只要求
$$
             S_i\cap S_j\ne\varnothing,\quad i\ne j
                \quad\Longrightarrow\quad I_i\cap I_j=\varnothing .
                                                                  \tag{1}
$$
令 $L=\lceil\log_2(2J)\rceil$。

**定理 1。** 任意这样的表都满足
$$
         \boxed{\displaystyle
             \sum_j |S_j|\le J+O\big(N L+(NJ)^{2/3}L^{1/3}\big).}   \tag{2}
$$
特别地，给一份 $j$ 行的非空子族，若 $T\ge C\log(2J)$，则在这份子族中度数至少 $T$ 的所有标号贡献的关联数至多
$$
                            O(j+j^2 L/T^2).                         \tag{3}
$$

[380](380_crossings_and_partitions_for_separated_affine_rows.md#main) 直接画原行，在其分离假设下、行数至少等于标号数时可以省掉对数。这里允许变更每条路径经过的标号。因而 (2) 对删行、删项后的表可重新使用，但新路径不能直接代替原行做分区。

<a id="proof"></a>

## 2　证明

略去空行和单项行，后者的费用已计在 $J$ 内。取每个区间的中点，选它们的一个中位数 $q$。凡包含 $q$ 的区间归为一组。严格在 $q$ 左侧和右侧的区间分别递归。每个子问题的行数至多为父问题的一半，故最多 $L$ 层。

固定一层。每组内各行的标号集两两不交，因为区间有共同方向。不同组的区间凸包两两不交，因为它们在某次递归时落在分隔值的不同侧。将每组的方向凸包稍微扩为开区间，仍保持组间不交。为画图可一般位置扰动点坐标，使全体横坐标互异、无三点共线，行内所有割线斜率仍在所属开区间内。

按横序连接每行的相邻项，在两端沿首末段延长到覆盖全部横坐标的同一闭区间。在同组内，对每个横坐标把函数值从小到大排序，取各秩的函数。每个这样的函数连续分片线性，各段斜率仍在该组开区间内。每个原行标号在它的横坐标处属于同组唯一的一条秩曲线，因为组内标号不重用，非关联线段及其延长线均不通过该点。凡秩曲线上的此类标号，指定给该曲线。

可使同组的秩曲线严格分开。取共同断点表，含两端、所有折点、曲线交点和全部标号的横坐标。在每处把同组并列的高度按秩略微拉开，保持指定标号的高度不动。并列组中没有指定标号。逐段线性插值即可，改动充分小时有限个斜率仍在各自开区间内。不同组的任意两条结果曲线至多相交一次，因为它们的差严格单调。

在每条新曲线上只连接相邻的指定标号。得到简单图，重边不可能出自同组，而不同组间的重边会迫使两条曲线相交两次。每条曲线若在某标号处没有指定关系，原来便不通过它，分离改动仍可保持此性质。共端点的两条边在内部不交，因为同组曲线分开、异组只交一次。多条曲线在非标号处的相交按对计。设本层有 $J_l$ 条行、$I_l$ 次出现，所得边数 $e$ 至少为 $I_l-J_l$，交叉对数至多 $\binom{J_l}2$。

独立以概率 $z$ 取顶点。交叉的两条边有四个不同端点，删边平面化给出
$$
                      z^2 e\le3zN+z^4J_l^2 .
$$
若 $e>6N$，取 $z=6N/e$，得 $e=O((NJ_l)^{2/3})$。合并另一情形并对各层求和，使用 $\sum_l J_l^{2/3}\le L^{1/3}J^{2/3}$ 即得 (2)。

最后只保留指定子族和其中度数至少 $T$ 的标号。若这些标号共贡献 $M$ 次关联，则有至多 $M/T$ 个标号。在 (2) 中代入，吸收 $O(ML/T)$，即得 (3)。$\square$

<a id="english"></a>

## English proof

For $J$ rows of arbitrary lengths on $N$ labels, assume distinct abscissae within each row and a closed bounded interval containing all secant slopes of that row. Rows sharing a label must have disjoint intervals. With $L=\lceil\log_2(2J)\rceil$, the incidence bound is (2), and the contribution of labels of degree at least $T\ge C\log(2J)$ within any $j$ rows is (3).

Discard rows of size at most one at unit cost. Choose a median of interval midpoints. Group all intervals containing it, then recurse separately on those strictly to its left and those strictly to its right. Each child contains at most half the rows. At a fixed depth, the slope hulls of distinct groups are disjoint, and in each group the label sets are pairwise disjoint.

Enlarge the hulls slightly to disjoint open intervals. Perturb the labels generically so all abscissae are distinct, no three labels are collinear and each secant stays in the appropriate open interval. Join consecutive labels along each row and extend the first and last segments to a common domain. Sort the functions in each group by height at every abscissa. Each rank function is continuous piecewise linear with slopes in the group interval. At its own abscissa each original incident label lies on a unique rank function of that group. Assign it to that function.

Separate ties within each group on the finite mesh of all breakpoints, intersections, label abscissae and domain ends. No assigned height is tied there. Keep assigned heights fixed, perturb tied heights into strict rank order, and interpolate linearly. The perturbation may preserve all the open slope constraints and avoid creating any unassigned incidence. Curves in one group are now disjoint and curves in distinct groups meet at most once by strict monotonicity of their difference.

Connect consecutive assigned labels along each curve. This gives a simple graph, since repeated edges would require either repeated labels in a group or two intersections between groups. Edges with a common endpoint have no interior crossing. If there are $J_l$ rows and $I_l$ incidences at the current depth, the graph has $e\ge I_l-J_l$ edges and at most $\binom{J_l}2$ crossing pairs. Sampling vertices independently with probability $z$ and deleting an edge per crossing gives $z^2 e\le 3zN+z^4 J_l^2$. For $e>6N$ use $z=6N/e$. Thus $I_l\le J_l+O(N+(NJ_l)^{2/3})$. Sum over the at most $L$ depths using Hölder's inequality. To get (3), restrict to the $j$ rows and labels contributing $M$ incidences at degree at least $T$. Apply (2) with at most $M/T$ labels and absorb the linear term in $M$. $\square$

The paths just constructed can switch rows. The partition in [380](380_crossings_and_partitions_for_separated_affine_rows.md#cells) still uses the original paths.
