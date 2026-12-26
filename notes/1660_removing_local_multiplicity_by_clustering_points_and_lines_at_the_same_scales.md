# 1660　同时聚类点与直线，消去近似关联中的局部重数

2026-12-26 UTC · 手册第 2 问 · [割线关联界](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#english) · [双侧分散](954_simultaneous_power_spread_in_rows_and_pencils.md#english) · [近似关联的对数幂损失](1659_a_logarithmic_loss_required_by_ordered_rows_with_a_later_height_gap.md#main) · [English proof](#english)

<a id="main"></a>
## 1　从低次幂重数到间距

给 $N$ 个实点标号 $(x,y)$ 与 $J$ 个实直线标号 $(s,b)$，坐标绝对值至多 $B\ge2$。在指定旗上有 $|y-sx-b|\le\tau$。记
$$
 I=(NJ)^{2/3},\qquad a=\min(I/N,I/J),\quad M=\max(I/N,I/J).
$$
取 $a$ 充分大，$0<w\le1$。设

* 在每一行的邻点横坐标、每个点的邻行斜率上，长 $w$ 的闭区间均至多含 $a^{1/50}$ 项。
* 每侧任意两个不同标号的共同邻居数至多 $a^{1/50}$。

定义
$$
 k=\left\lceil2000(1+\log M/\log a)\right\rceil,\qquad
 r_0=w/(100B),\qquad r_j=r_{j-1}^{10}\quad(1\le j\le k).
$$

**定理 1。** 若 $\tau\le r_k$，删去至多 $I a^{-1/8}$ 条旗后，所有行内的横距和所有束内的斜率差均大于 $r_k^2$。当 $M\le a^\lambda$，所需的输入精度与所得间距都只是 $w/(100B)$ 的固定幂，幂次可依赖 $\lambda$。

## 2　大邻域能承担多少条旗

在点平面与直线参数平面分别用最大范数。记 $n_v(r)$ 为与标号 $v$ 距离不超过 $r$ 的同侧标号数，含自身。称第 $j$ 层对 $v$ 正常，若
$$
                       n_v(r_{j-1})\le a^{1/100}n_v(r_j).
$$
因 $\max(N,J)\le M^3$，各顶点至多有 $300\log M/\log a$ 层不正常。令 $E_*$ 只含至少一端有 $n_v(4r_k)\ge T=a^{1/2}$ 的旗。仅对 $E_*$ 平均，存在一层 $j$ 使其中至少一半的旗两端都正常。保留这些旗，写 $R=r_{j-1}$，$r=R^{10}$。

两平面各划成边长 $r$ 的半开网格方块。每个用到的方块选一个本次保留旗的端点作为代表，故代表正常。方块的重量是距离该方块至多 $4r$ 的所有原标号数。每侧总重量至多相应标号数的 121 倍，且每条保留旗都至少有一个端点所在方块重量不小于 $T$。

把有保留旗的方块对各连一条边，得到简单二分图。代表上的竖直残差至多 $\tau+(2B+2)r\le5Br$。在一条固定代表行上看横坐标落在同一个长 $h=R^2$ 区间的相邻代表点。任意两点的纵坐标差至多 $Bh+10Br$。对固定代表点的相邻行，斜率在同样的区间内时截距差也有这个上界。故任一这样的代表集合，其直径加 $r$ 小于 $R$。

在集合中选 $n_v(r)$ 最小的 $v$。全部代表的半径 $r$ 邻域都在它的半径 $R$ 邻域中，覆盖重数至多 25，因为每个网格方块只有一个代表。因此代表数至多
$$
                            25 n_v(R)/n_v(r)\le25a^{1/100}.
$$
把同行或同束中参数差小于 $h$ 的边分开，贪心只用 $O(a^{1/100})$ 色。因 $4(5Br)<h^2$，每色均有[割线表示](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#apply)。于是代表图中任意 $u,v$ 个方块之间至多有
$$
                C a^{1/100}((uv)^{2/3}+u+v)                           \tag{1}
$$
条边。

## 3　按两端较小的重量付费

端点方块重量为 $b,l$ 时，对应的原旗数至多 $a^{1/50}\min(b,l)$。这是原表的局部重数条件，因为一个方块的横坐标或斜率跨度至多 $r<w$。先计点方块重至少 $T$ 的边。用二进阈值 $z=1,2,4,\ldots$，记 $U_z,V_z$ 为重量分别至少 $\max(T,z)$ 和 $z$ 的点、行方块数。每条边按所有 $z\le\min(b,l)$ 的 $z$ 加总即可覆盖所需权重。线性项有 $\sum_z z(U_z+V_z)=O(N+J)$。另一项满足
$$
      \sum_z z(U_zV_z)^{2/3}
             \le C I\sum_z{z\over (\max(T,z)z)^{2/3}}
             \le C' I T^{-1/3}.
$$
在 $T$ 的两侧分别求几何级数。交换点和行，再补回所选层之前的因子二，得
$$
              |E_*|\le C a^{3/100}( I T^{-1/3}+N+J)
                        =o(I a^{-1/8}).                             \tag{2}
$$
估计没有随 $M$ 增长的对数因子。

## 4　小邻域逐对删除

删去 $E_*$。若一行中两个不同点的横距至多 $r_k^2$，则纵距至多 $B r_k^2+2\tau$。故这两个点落在彼此的 $4r_k$ 邻域内。相同结论适用于共点且斜率差至多 $r_k^2$ 的两行。

现在一侧每个剩余顶点涉及的此类另一标号少于 $T$ 个，且每对至多有 $a^{1/50}$ 个共同邻居。删除所有这些冲突的两端旗合计至多 $2(N+J)Ta^{1/50}=o(I a^{-1/8})$。合并 (2) 得证。$\square$

<a id="english"></a>
# Removing local multiplicity by clustering points and lines at the same scales

**Abstract.** For approximate real incidences, small powers of the degree scale are allowed in both local multiplicities and codegrees. Removing a power-saving number of flags gives genuine gaps in every row and pencil. At polynomially related degree scales the finer resolution costs a fixed power of the original precision.

## 1. Statement

Consider $N$ real point labels $(x,y)$ and $J$ real line labels $(s,b)$ of coordinate magnitudes at most $B\ge2$, with $|y-sx-b|\le\tau$ on prescribed edges called flags. Set
$$
 I=(NJ)^{2/3},\qquad a=\min(I/N,I/J),\quad M=\max(I/N,I/J).
$$
Take $a$ sufficiently large and $0<w\le1$. Assume the following.

* On every row and pencil, each closed interval of length $w$ contains at most $a^{1/50}$ neighboring abscissae or slopes respectively.
* Any two distinct labels on the same side have at most $a^{1/50}$ common neighbors.

Define
$$
 k=\left\lceil2000(1+\log M/\log a)\right\rceil,\qquad
 r_0=w/(100B),\qquad r_j=r_{j-1}^{10}\quad(1\le j\le k).
$$

**Theorem 1.** If $\tau\le r_k$, one can delete at most $I a^{-1/8}$ flags to make all abscissa gaps within rows and slope gaps within pencils greater than $r_k^2$. When $M\le a^\lambda$, both the input precision and the output gap use fixed powers of $w/(100B)$ depending only on $\lambda$.

## 2. Charging flags near large clusters

In the point and line parameter planes use maximum norm. Write $n_v(r)$ for the number of same-side labels within distance $r$ of $v$, including $v$. Level $j$ is regular at $v$ if
$$
                       n_v(r_{j-1})\le a^{1/100}n_v(r_j).
$$
Each vertex has at most $300\log M/\log a$ irregular levels since $\max(N,J)\le M^3$. Let $E_*$ consist of flags with $n_v(4r_k)\ge T=a^{1/2}$ at some endpoint. Averaging only over $E_*$ gives a level $j$ at which at least half these flags have two regular endpoints. Keep those flags for the count. Set $R=r_{j-1}$ and $r=R^{10}$.

Use half-open grid squares of side $r$ in each plane. In each used square choose an endpoint of a kept flag as representative, hence a regular label. Give the square weight equal to the number of original labels at distance at most $4r$ from the square. Total weight on either side is at most 121 times its label count, and every kept flag touches at least one square of weight at least $T$.

Use a simple edge for each square pair supporting a kept flag. On representatives the vertical residual is at most $\tau+(2B+2)r\le5Br$. On a representative row consider all neighboring point representatives with abscissae in one interval of length $h=R^2$. Any two ordinates differ by at most $Bh+10Br$. At a point representative the same bound holds for intercept differences when neighboring slopes are in such an interval. The diameter of either collection plus $r$ is less than $R$.

Choose $v$ minimizing $n_v(r)$ in that collection. All its members' radius-$r$ neighborhoods are contained in the radius-$R$ neighborhood of $v$, with overlap at most 25 by the one representative per square rule. Thus the collection has size at most
$$
                            25 n_v(R)/n_v(r)\le25a^{1/100}.
$$
Greedily color edges to separate parameter gaps below $h$ at either endpoint, using $O(a^{1/100})$ colors. Since $4(5Br)<h^2$, each color has a [secant representation](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#apply). Hence between any $u,v$ squares on the two sides the representative graph has at most
$$
                C a^{1/100}((uv)^{2/3}+u+v)                           \tag{1}
$$
edges.

## 3. Paying the smaller endpoint weight

With endpoint square weights $b,l$, at most $a^{1/50}\min(b,l)$ original flags are represented by one edge. Indeed a square has abscissa or slope span at most $r<w$, so the original local bounds apply. Count first the edges with point weight at least $T$. For dyadic $z=1,2,4,\ldots$ let $U_z,V_z$ count the point and line squares of weights at least $\max(T,z)$ and $z$ respectively. Charging $z$ at every $z\le\min(b,l)$ covers the smaller weight. For the linear terms $\sum_z z(U_z+V_z)=O(N+J)$. The remaining term satisfies
$$
      \sum_z z(U_zV_z)^{2/3}
             \le C I\sum_z{z\over(\max(T,z)z)^{2/3}}
             \le C' I T^{-1/3},
$$
by geometric sums on the two sides of $T$. Interchange point and line weights and include the factor two for choosing the regular level. This gives
$$
              |E_*|\le C a^{3/100}( I T^{-1/3}+N+J)
                        =o(I a^{-1/8}).                             \tag{2}
$$
There is no logarithmic factor in $M$.

## 4. Deleting close pairs in small clusters

Remove $E_*$. If two points of one row have abscissa gap at most $r_k^2$, their ordinate gap is at most $B r_k^2+2\tau\le4r_k$. They lie in each other's radius-$4r_k$ neighborhoods. The same holds for lines in a pencil at slope gap at most $r_k^2$.

Each remaining vertex has fewer than $T$ such other labels on its side. Each pair has at most $a^{1/50}$ common neighbors. Removing both flags of all conflicts costs at most $2(N+J)Ta^{1/50}=o(I a^{-1/8})$. Combine with (2). $\square$
