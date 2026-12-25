# 1470　用纵向最大覆盖权的增量支付多层矩形，在等值线处分出一维问题

2026-12-25 UTC · 手册第 2 问 · [两轴的相反分割](1469_coupling_opposite_coordinate_partitions_for_rectangle_selection.md#main) · [单端熵问题](1452_when_the_entropy_of_just_one_list_suffices_for_rectangle_selection.md#main) · [English proof](#english)

<a id="main"></a>

## 1　矩形穿过一格的内部时如何计费

在有限有序的两轴上取连续分割 $\mathcal X_i,\mathcal Y_i$，$0\le i\le d$。随着 $i$ 增加，横向逐层细分，纵向逐层合并。第 $i\ge1$ 层的矩形 $[p,z]_\Box$ 满足 $p\le z$。它在一个 $\mathcal X_{i-1}\times\mathcal Y_i$ 格内，左边是某个 $\mathcal X_i$ 块的第一列，底边是某个 $\mathcal Y_{i-1}$ 块的第一行。右边和顶边可以在块内任意位置。

记 $S_i$ 为前 $i$ 层矩形的累计覆盖权，$S_0=0$。在 $\mathcal Y_i$ 中含 $y$ 的块内，记
$$
 A_i(x,y)=\max_{v\le y} S_i(x,v),\qquad
 F_i(x,y)=\max_{v\le y} S_{i-1}(x,v),\qquad
 d_i=A_i-A_{i-1}.
$$
这里 $A_{i-1}$ 在它自己较细的纵块上取最大值。于是 $A_{i-1}\le F_i\le A_i$，在每一点都有 $\sum_i d_i\le D$，$D$ 为所有层的最大覆盖权。

**增量引理。** 每一格内 $F_i$ 对横坐标不增，对纵坐标不减。第 $i$ 层中有公共点的任意非空矩形子族，取右边最靠左、顶边最低的两条记录的终点 $z^x,z^y$，允许两者重合。则该子族的总权至多
$$
       A_i(z^x)-A_{i-1}(z^y)
         \ \le\ F_i(z^x)-F_i(z^y)+d_i(z^x)+d_i(z^y).
$$
取 $v$ 实现 $A_{i-1}(z^y)$。所有底边都在旧纵块的第一行，故 $(z^x_x,v)$ 仍在整个子族内。早期覆盖权在当前格内向左移动只会增加或保持，便得第一式。若终点的 $F_i$ 在同一宽 $b$ 的区间内，且 $d_i$ 都不超过 $t$，这批矩形的最大覆盖权至多 $b+2t$。

## 2　边界的费用

把 $F_i$ 以任意阈值切开。若起点和终点在阈值两边，则在曲线 $F_i$ 初次达到阈值的位置上，矩形内有一条以整个横投影或整个纵投影为参数的公共规则曲线。每个方向都能用带权区间估计。起点与终点分别有总质量 $m,n$，点对权不超过两端质量之积，单层覆盖权至多 $D$，则每一阈值上的总跨越权至多 $4\sqrt{Dmn}$。不同格使用各自的阈值也成立。

这使我们可以按起点和终点所在的同一档分组，在每档内只为相应终点的增量付费。增量是在固定终点上对所有层求和，不能换成各层最大值之和。

<a id="english"></a>

# Charging intersecting rectangle layers to increments of a vertical maximum

**Abstract.** We consider successive layers of rectangles on two interval partitions moving in opposite directions. The ends of the rectangles may stop inside the final cells. At each target the increments of a vertical maximum telescope. For a common intersection in a layer only the increments at two targets are needed, provided the targets have close values of a monotone function. The cost of separating different values reduces to interval depth.

## 1. The increment estimate

Let $X,Y$ be finite linearly ordered coordinate sets. A box $[p,z]_\Box$ means the closed product of coordinate intervals, with $p\le z$ in both coordinates. Intersections can be tested on $X\times Y$. Fix interval partitions $\mathcal X_i,\mathcal Y_i$ of $X,Y$, respectively, for $0\le i\le d$. The first partitions refine with increasing $i$, the second coarsen. Equal consecutive partitions are allowed.

At step $i\ge1$ each rectangle is contained in a cell of $\mathcal X_{i-1}\times\mathcal Y_i$. Its left boundary is the first column of a block of $\mathcal X_i$ and its bottom boundary the first row of a block of $\mathcal Y_{i-1}$. There is no boundary condition on its target $z$. Rectangles have nonnegative weights.

Write $S_i$ for the cumulative depth function through step $i$, $S_0=0$, and $D=\max S_d$. Let $J_i(y)$ be the block of $\mathcal Y_i$ containing $y$. Define $A_0=0$ and
$$
 \begin{aligned}
   A_i(x,y)&=\max\{ S_i(x,v):v\in J_i(y),\ v\le y\},\\
   F_i(x,y)&=\max\{ S_{i-1}(x,v):v\in J_i(y),\ v\le y\},\\
   d_i(x,y)&=A_i(x,y)-A_{i-1}(x,y).
 \end{aligned}                                                       \tag{1}
$$
Both the addition of a layer and the enlargement of the vertical block can contribute to the increment.

**Lemma 1.** We have $A_{i-1}\le F_i\le A_i$ and $\sum_i d_i(x,y)\le D$ pointwise. Within each current cell $F_i$ is nonincreasing in $x$ and nondecreasing in $y$. If a nonempty subfamily at step $i$ has a common point, take targets $z^x,z^y$ with minimum first and minimum second coordinate, respectively. Its weight $W$ satisfies
$$
 \begin{aligned}
       W &\le A_i(z^x)-A_{i-1}(z^y)\\
         &\le F_i(z^x)-F_i(z^y)+d_i(z^x)+d_i(z^y).
 \end{aligned}                                                       \tag{2}
$$

*Proof.* The nested maxima give the pointwise inequalities and the increments telescope. Every earlier rectangle has its left boundary at the beginning of a block of a partition coarser than or equal to $\mathcal X_{i-1}$. Thus for fixed ordinate, moving left inside a block of $\mathcal X_{i-1}$ cannot decrease $S_{i-1}$. Taking a prefix maximum inside the current vertical block proves the monotonicities.

The intersecting subfamily is in one current cell. Put $u=z^x_x$ and choose $v$ attaining $A_{i-1}(z^y)$ in the block $J_{i-1}(z^y_y)$. The point $(u,v)$ is in every rectangle of the subfamily. Indeed all horizontal projections contain $u$ by the common intersection. All top coordinates are at least $z^y_y$, and every bottom coordinate is at most $z^y_y$ and is a first element of an old vertical block. Hence each bottom is at most $v$. This is where the old block in $A_{i-1}$ is needed.

Since $u\le z^y_x$ within one block of $\mathcal X_{i-1}$,
$$
                  S_i(u,v)\ge S_{i-1}(z^y_x,v)+W=A_{i-1}(z^y)+W .
$$
The current block at $z^x$ contains $v$, and $v\le z^y_y\le z^x_y$. Thus $A_i(z^x)\ge S_i(u,v)$. This proves the first inequality in (2). The second follows from $A_{i-1}\le F_i\le A_i$. $\square$

In particular, in a subfamily whose target values of $F_i$ lie in an interval of length $b$ and whose target increments are at most $t$, the depth is bounded by $b+2t$. The two extremal targets in (2) can be different.

## 2. Crossing a level of the monotone function

We recall the interval estimate in the required weighted form. Let sources and targets of masses $m,n$ on a line have ordered pairs $u\le v$ with weights at most the products of their two endpoint masses. Suppose the closed intervals have maximum depth at most $D$. Their total weight is at most $2\sqrt{Dmn}$. To see this, fix $a>0$. At each target $v$, the sources with source mass less than $a$ in $[u,v]$ have total mass at most $a$, since these intervals are nested. These short pairs contribute at most $an$. Integrating the depth against the source mass bounds the rest by $Dm/a$. Optimize over $a$. Repeated coordinates cause no problem.

**Lemma 2.** In one layer let source and target lists have masses $m,n$ and use pair weights at most the products of the endpoint masses. At each cell fix a function $F$ nonincreasing in $x$ and nondecreasing in $y$ and a threshold $t$. Pairs belonging to the same cell whose two endpoints lie on opposite sides of the test $F\ge t$ have total weight at most
$$
                                  4\sqrt{Dmn},                        \tag{3}
$$
where $D$ bounds the layer depth. The functions and thresholds can vary by cell.

*Proof.* Work first in one cell. For $F(p)<t\le F(z)$ and $p_x\le x\le z_x$ we have $F(x,p_y)<t\le F(x,z_y)$. The first ordinate in the cell reaching the threshold at $x$ is determined by $x$ and the fixed test, and lies between the two endpoint ordinates. Thus all intervals of first coordinates containing $x$ give rectangles containing a single point. The interval estimate applies.

For $F(z)<t\le F(p)$ use the second coordinates instead. Throughout the vertical projection $F(p_x,y)\ge t>F(z_x,y)$, so the last abscissa satisfying the test at $y$ lies in the rectangle. The same estimate applies. Summing over cells uses $\sum_C\sqrt{m_C n_C}\le\sqrt{mn}$, as their product-grid cells are disjoint. $\square$

In applications the original source can be moved up and right before Lemma 2 is used, provided the move is fixed per source in the layer and each rectangle only shrinks. The original capacities remain valid by keeping the source labels. In particular the values $F_i(p)$ are then independent of which target that source uses.
