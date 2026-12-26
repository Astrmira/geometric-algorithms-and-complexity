# 1712　用分量端点对消去接近一次幂的局部重数

2026-12-26 UTC · 手册第 2 问 · [同时聚类](1660_removing_local_multiplicity_by_clustering_points_and_lines_at_the_same_scales.md#main) · [割线表](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#apply) · [核验](../experiments/handbook_20261223/cluster_extreme_pairs.py) · [English proof](#english)

<a id="main"></a>

## 1　粗尺度允许的重数

两侧分别至多有 $m^{3+h}$ 个带标号的实点 $(x,y)$ 和直线 $(s,b)$，坐标模至多 $m^5$。指定简单二分图中的旗满足 $|y-sx-b|\le\tau$。取固定 $0<\epsilon,\kappa\le1$，记
$$
 h=\min(\epsilon,\kappa)/1000,\quad k=\lceil32/h\rceil,\quad
 0<\omega\le v\le1,\quad R_0=v/m^{100},\quad R_i=R_{i-1}^{10},
 \qquad r=R_k .
$$
假设有下列三条。

* 任取两侧 $P,D$ 个标号，其间至多有 $m^h((PD)^{2/3}+P+D)$ 条旗。
* 同一行的横坐标和同一束的斜率，两两相距至少 $\omega$。竖直误差满足 $\tau\le\omega r$。
* 同一行的横坐标和同一束的斜率，在长 $v$ 的闭区间内至多有 $m^{1-\epsilon}$ 项。

**定理 1。** 对足够大的 $m$，有一端在同侧最大范数半径 $4r$ 邻域内含至少 $m^\kappa$ 个原标号的旗，合计少于 $m^{4-h}$ 条。此结论无须限制共同邻居数。若两侧共同邻居数至多 $m^h$ 且 $\kappa\le1/2$，则删去至多 $2m^{4-h}$ 条旗，可使同行横距、同束斜率差都大于 $r^2$。

细间距 $\omega$ 只进入误差要求。所得半径是 $v/m^{100}$ 的固定幂。即使 $v$ 上的允许重数接近 $m$，也没有把 $\omega$ 乘入所得半径。

## 2　固定方块重量和旗数

反设有至少 $m^{4-h}$ 条上述旗。写 $n_z(t)$ 为同侧半径 $t$ 的人口，含自身。若 $n_z(R_{i-1})\le m^h n_z(R_i)$，称这一层对 $z$ 正常。每个端点至多有 $(3+h)/h$ 个不正常层。故有一层至少一半所计旗两端正常。只保留这些旗，记 $R=R_{i-1}$，$u=R^{10}$。

在两平面各取边长 $u$ 的半开方格。每格重量为到它距离至多 $4u$ 的所有原标号数，故每侧总重量至多 $121m^{3+h}$。每个用到的方格取一个正常端点为代表。用到的格对各连一条边，代表之间的误差至多 $5m^5u$。同一代表点的相邻代表行中，任何长 $R^2$ 的斜率区间至多有 $25m^h$ 项，同行横坐标亦然。事实上相应代表集合直径加 $u$ 小于 $R$，取其中 $n_z(u)$ 最小的 $z$，所有代表的 $u$ 邻域都落在其 $R$ 邻域内，重叠至多 25 次。按 [1660 §2](1660_removing_local_multiplicity_by_clustering_points_and_lines_at_the_same_scales.md#main) 分色，$20m^5u<R^4$ 保证逐色有割线表示，故任意 $U,V$ 个格之间有至多
$$
                 m^{3h}((UV)^{2/3}+U+V)                            \tag{1}
$$
个用到的格对。

按两个重量及每格对的旗数分二进类，取旗数最多的一类。其三项下端写为 $m^b,m^l,m^a$，上端均为相应下端的两倍。可以假定 $b\ge l$，否则以 $(s,b_{\rm int})$ 为点，以 $(-x,y)$ 为行参数交换两侧，其中 $b_{\rm int}$ 表截距。大邻域给 $b\ge\kappa-h$。这一类有至少 $m^{4-2h}$ 条旗，故有至少 $m^{4-3h-a}$ 个格对。两侧用到的格至多为 $m^{3+2h-b},m^{3+2h-l}$ 个。代入 (1)，再在每个行格内逐条行使用点格的宽度 $u<v$，得
$$
 a\ge\min\{2(b+l)/3,1+l\}-10h,\qquad a\le1+l-\epsilon+h .
$$
所以
$$
 a\ge 2(b+l)/3-10h,\qquad a-l\ge b/3-10h>300h .                    \tag{2}
$$

## 3　一个点对只能付给少数行格

在这一类中的单个格对上只用它的旗。令 $s_*$ 为行格代表斜率。在这张图或它的任一子图中，取一个含至少两个点的连通分量。设横向直径为 $D$，有 $D\ge\omega$，因为分量中有一行接到两个点。任意两个点间沿简单路走，同一行上一步的 $y-s_*x$ 改变量至多 $uD+2\tau$，步数不超过 $m^4$。因此横距至少 $D/2$ 的两点的割线斜率离 $s_*$ 不超过
$$
                   2m^4(u+2\tau/\omega)<R^2/2 .                     \tag{3}
$$
同一行上的两个点也满足这一斜率界，可仅取这两个点与这条行。

以下只记录满足 (3) 的无序点对，每个格对内不重复。同一对点的点格唯一，可能的相邻行格代表都在同一个长 $R^2$ 的方向区间内。由第 2 节，跨格对的重复数至多 $25m^h$。又每点同格伙伴少于 $2m^b$ 个。故总记录数至多
$$
                            m^{3+b+5h}.                             \tag{4}
$$
这里即使有很多条原行同时通过两个点，也只按代表行格计数。

## 4　先处理旗数接近大侧人口或更少的情形

设 $a\le b+50h$。单个格对中用到的不同点数 $P$ 至少为 $m^{a-100h}$。否则 $P\le m^{b-50h}$，行数至多 $m^{l+h}$。原表关联界的两线性项至多 $m^{a-99h}+m^{l+2h}$，混合项至多 $m^{2(b+l)/3-31h}$，由 (2) 总量小于 $m^a$。

每个用到的点任选一条相邻行，分配给它。由平方和下界，各行收到的点所给的不同点对合计至少 $m^{2a-l-202h}$，因为 $a-l>300h$。这些对都满足 (3)。用格对数下界和 (4) 可得
$$
                      a\le b+l-1+210h .
$$
又 $b+l\le 3a/2+15h$，所以 $a\ge2-450h$。另一方面 $b\ge a-50h$ 给 $l\le a/2+65h$，代回 $a\le1+l-\epsilon+h$ 得 $a\le2-2\epsilon+132h$，矛盾。

## 5　旗数远大于两侧人口时反复取端点

设 $a>b+50h$。在单个格对中，只要还剩至少初始一半的旗，总有一个连通分量含至少 $m^{b-45h}$ 个点。否则以 $P_j,D_j$ 记各分量的点、行数，逐分量用原表关联界。由
$$
 \sum_j(P_jD_j)^{2/3}
 \le(\sum_j P_j^2)^{1/3}(\sum_j D_j)^{2/3},
 \quad \sum P_j\le m^{b+h},\quad \sum D_j\le m^{l+h},
$$
含 $m^h$ 因子在内，混合项至多 $m^{2(b+l)/3-13h}$，两线性项至多 $2m^{b+2h}$。由 (2) 总和小于 $m^a/2$。

取这样的分量，在最左、最右两点中选一个，使至少一半的点到它的横距不小于该分量横向直径的一半。记录它与所有这些点的对，然后删去所选端点及其旗，重新取分量，直至旗数少于一半。每对记录时都满足 (3)，且不重复。至少删掉了 $m^{b-45h}$ 个点，否则对删掉的点和全部行直接用原表关联界，上段的估计仍足以说明它们承担不到一半的旗。

故每个格对记录至少 $m^{2b-91h}$ 对。由 (4) 得 $a\ge1+b-99h$，与 $a\le1+l-\epsilon+h$ 矛盾。这证明第一结论。

删去大邻域旗后，同行横距至多 $r^2$ 的点其纵距至多 $m^5r^2+2\tau<4r$，同束情形对偶。若有共同邻居数假设，删除全部这类冲突所涉旗，代价至多 $4m^{3+\kappa+2h}<m^{4-h}$。$\square$

<a id="english"></a>

## Extreme pairs in cells with large local incidence multiplicities

Each side has at most $m^{3+h}$ labelled points $(x,y)$ or lines $(s,b)$, with coordinates bounded in absolute value by $m^5$. A simple bipartite graph of flags satisfies $|y-sx-b|\le\tau$. For fixed $0<\epsilon,\kappa\le1$ put
$$
 h=\min(\epsilon,\kappa)/1000,\quad k=\lceil32/h\rceil,\quad
 0<\omega\le v\le1,\quad R_0=v/m^{100},\quad R_i=R_{i-1}^{10},
 \qquad r=R_k .
$$
Assume that any $P$ points and $D$ lines support at most $m^h((PD)^{2/3}+P+D)$ flags. Assume pairwise gaps at least $\omega$ for abscissae in each row and slopes in each pencil, with $\tau\le\omega r$. In each of these lists, assume that a closed interval of length $v$ contains at most $m^{1-\epsilon}$ entries.

**Theorem 1.** For sufficiently large $m$, fewer than $m^{4-h}$ flags have an endpoint with at least $m^\kappa$ original labels in its closed sup ball of radius $4r$ on the same side. No codegree bound is needed here. If both codegrees are at most $m^h$ and $\kappa\le1/2$, deletion of at most $2m^{4-h}$ flags suffices to make all row and pencil gaps greater than $r^2$. In particular the fine gap $\omega$ is used only to set the tolerance.

**Proof.** Suppose there are at least $m^{4-h}$ flags of the specified kind. Write $n_z(t)$ for the population of the closed ball about $z$ of radius $t$ on its own side, including $z$. Call level $i$ normal for $z$ if $n_z(R_{i-1})\le m^h n_z(R_i)$. At most $(3+h)/h$ levels fail per vertex. At some level at least half the counted flags have both endpoints normal. Retain those flags and set $R=R_{i-1}$ and $u=R^{10}$.

Use half-open square cells of side $u$ in each plane, weighting each by the number of original labels within distance $4u$ of the cell. Total weight on either side is at most $121m^{3+h}$. Pick a normal endpoint in each used cell as representative. Join cells with a retained flag, once per cell pair. The representative residual is at most $5m^5u$. At a point representative, at most $25m^h$ neighbouring line representatives have slopes in any one interval of length $R^2$. The same holds for abscissae at a line representative. Indeed the diameter of the corresponding set of representatives plus $u$ is less than $R$. Take the representative $z$ with smallest $n_z(u)$. All the balls of radius $u$ lie in its ball of radius $R$ with overlap at most 25. As in [1660 §2](1660_removing_local_multiplicity_by_clustering_points_and_lines_at_the_same_scales.md#english), colour to separate such conflicts. Since $20m^5u<R^4$, the secant bound applies in each colour. Thus $U,V$ cells span at most
$$
                         m^{3h}((UV)^{2/3}+U+V)
$$
occupied cell pairs.

Take the class carrying most flags after dyadic subdivision by the two weights and by the number of flags in a cell pair. Write $m^b,m^l,m^a$ for the lower ends of the three bins. Suppose $b\ge l$, interchanging the sides by point coordinates $(s,b_{\rm int})$ and line parameters $(-x,y)$ if necessary, with $b_{\rm int}$ the intercept. We have $b\ge\kappa-h$, at least $m^{4-2h}$ flags and at least $m^{4-3h-a}$ occupied cell pairs in this class. There are at most $m^{3+2h-b},m^{3+2h-l}$ cells on the two sides. Apply the cell bound above. Also apply the window assumption to each original line in the line cell since $u<v$. This gives
$$
 a\ge\min\{2(b+l)/3,1+l\}-10h,\qquad a\le1+l-\epsilon+h .
$$
Consequently
$$
 a\ge2(b+l)/3-10h,\qquad a-l\ge b/3-10h>300h .                     \tag{5}
$$

In a single cell pair let $s_*$ denote the representative slope of the line cell. Consider a component of the graph there or any subgraph there, with at least two points and horizontal diameter $D$. Some line joins two points, so $D\ge\omega$. Along a simple path from one point to another, each step through a line changes $y-s_*x$ by at most $uD+2\tau$. There are at most $m^4$ steps. Thus a pair at horizontal distance at least $D/2$ has secant slope within
$$
                  2m^4(u+2\tau/\omega)<R^2/2
$$
of $s_*$. Any two points on one row also qualify, by using only these two points and the row. Record only pairs satisfying this slope estimate, once per cell pair. A given point pair has a unique point cell and all possible neighbouring line representatives have slopes in an interval of length $R^2$. Hence it can be used at most $25m^h$ times. Since a point has fewer than $2m^b$ partners in its cell, the total number of records is at most
$$
                              m^{3+b+5h}.                            \tag{6}
$$

First let $a\le b+50h$. At least $m^{a-100h}$ points occur in the given cell pair. Otherwise the number is at most $m^{b-50h}$ and there are at most $m^{l+h}$ lines. In the original incidence bound the linear terms total at most $m^{a-99h}+m^{l+2h}$ and the mixed term is at most $m^{2(b+l)/3-31h}$. This contradicts (5) and the flag count. Assign each used point to one incident row. By Cauchy, the pairs within the assigned groups give at least $m^{2a-l-202h}$ distinct records since $a-l>300h$. Summing over the cell pairs and applying (6) gives $a\le b+l-1+210h$. Since $b+l\le 3a/2+15h$, we get $a\ge2-450h$. Yet $b\ge a-50h$ gives $l\le a/2+65h$, and then $a\le1+l-\epsilon+h$ implies $a\le2-2\epsilon+132h$, a contradiction.

Now let $a>b+50h$. While at least half the original flags in a cell pair remain, some component has at least $m^{b-45h}$ points. Otherwise write $P_j,D_j$ for the component sizes. Apply the original incidence bound per component, using
$$
 \sum_j(P_jD_j)^{2/3}
 \le(\sum_j P_j^2)^{1/3}(\sum_j D_j)^{2/3},\qquad
 \sum P_j\le m^{b+h},\quad \sum D_j\le m^{l+h}.
$$
Including the $m^h$ factor, the mixed terms sum to at most $m^{2(b+l)/3-13h}$ and the linear ones to at most $2m^{b+2h}$. By (5) this is less than $m^a/2$ in total.

In such a component pick a leftmost or rightmost point with at least half the points at horizontal distance at least half the diameter. Record its pairs with all those points, delete the chosen point and its flags, and repeat until fewer than half the flags remain. The records meet the slope estimate and are distinct. At least $m^{b-45h}$ points had to be deleted, since otherwise the original incidence bound on those points and all the lines gives less than half the flags by the same estimates. We obtain at least $m^{2b-91h}$ records per cell pair. By (6), $a\ge1+b-99h$, contradicting $a\le1+l-\epsilon+h$.

Finally, after deleting the flags at large balls, points on a row at horizontal distance at most $r^2$ have vertical distance at most $m^5r^2+2\tau<4r$. The dual statement also holds. With the stated codegree bound and $\kappa\le1/2$, deleting all flags in such conflicts costs at most $4m^{3+\kappa+2h}<m^{4-h}$. $\square$
