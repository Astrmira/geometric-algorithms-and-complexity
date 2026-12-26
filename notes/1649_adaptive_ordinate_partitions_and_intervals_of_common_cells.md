# 1649　逐列合并纵向区间与两端同格的层数

2026-12-26 UTC · 手册第 2 问 · [深度增量](1470_charging_intersecting_rectangle_layers_to_increments_of_a_vertical_maximum.md#main) · [独立网格](1645_opposite_grids_and_the_product_of_depth_and_coordinate_cost.md#main) · [English proof](#english)

<a id="main"></a>
## 1　条件质量决定纵向划分

在有限有序坐标格上取起点、终点两列概率 $\mu,\nu$。边 $p\le z$ 按坐标逐个比较，重 $0\le w_{pz}\le\mu_p\nu_z$，总重 $e$，对应闭矩形的最大加权深度为 $D$。重复标号可保留。以下假定两轴上每条边都严格递增，$N,W$ 为正整数，$X_0,\ldots,X_N$ 为横轴的逐次细化，$X_0$ 只有一块，每步分支至多 $2^W$。给定 $\beta>0$，每条水平线的终点质量至多 $\beta$。

**引理 1。** 第 $i$ 层可在 $X_{i-1}$ 的每一列 $J$ 内指定一个纵轴区间划分 $Y_{i,J}$，满足以下结论。

1. 单元 $J\times I$ 的终点质量至多 $\beta$。沿任一横坐标所在的列，纵向划分只合并，不拆分。
2. 每对端点同格的层集合为空或为连续整数区间。横坐标在 $X_N$ 已分开的边中，同格层集合为空的边总重至多
$$
                              2N2^W D/\beta .                        \tag{1}
$$
3. 对任意一条剩余的、已横向分开的边，记区间为 $[h,j]$。横坐标恰在 $X_j$ 首次分开。沿起点所在列，两个纵坐标恰在第 $h$ 层首次合并。约定 $Y_0$ 为单点划分。

**证明。** 每列从上一层继承整个纵轴划分，第一层继承单点划分。父列内每块的质量上界在子列中保持。自下而上贪心合并连续旧块，每次尽量延长且保持质量至多 $\beta$，包括零质量旧块。相邻两个新块质量之和大于 $\beta$。故本列内的分界数至多 $2\nu(J\times Y)/\beta$，$Y$ 表示全纵轴。

横坐标在第 $j$ 次细分时首次分开的边，若在第 $j$ 层纵坐标仍未合并，必含一点，其横坐标为列内一个新子列的首坐标，纵坐标为本列一个非首纵块的首坐标。每个纵向分界最多配 $2^W$ 个横坐标。先求和各列再求和各层得到 (1)。在第 $j$ 层之前，两端一直沿同一列向下细分，纵向只能合并。第 $j$ 层之后横向已分开，故同格层数恰如所述。$\square$

## 2　把许多区间放进同一单元

对每个非空整数区间 $[h,j]\subset[1,N]$，取唯一的二幂 $r\le j-h+1<2r$，取 $k$ 为不小于 $h$ 的最小 $r$ 的倍数。于是 $k\in[h,j]$。固定 $r$ 和 $k/r$ 模 $4$ 的余数，把相同 $k$ 的边放在一层。该层所有区间都包含 $k$，并都在
$$
       [a_k,c_k]=[\max(1,k-r+1),\min(N,k+2r-2)]
$$
内。同余的不同 $k$ 对应的这些大区间两两分离。这样的层列下称一条链。在固定 $r$ 下，四条链的层数之和至多 $N/r$。

更一般地，设一条链有若干按 $k$ 递增排列的层，各层有两两分离且按同一方向排列的 $[a_k,c_k]$，每条边满足
$$
                         a_k\le h\le k\le j\le c_k .                  \tag{2}
$$
同一行即同一起点的两条边，若分属先后两层，则早层终点严格偏右且严格偏下。横向用首次分离顺序即可。纵向在早层首次合并时，晚层终点仍在起点上方的另一块。

在第 $k$ 层把每个使用的起点向右、向上移动到以下两条界的交点。

* 横界坐标取 $X_{c_k}$ 中起点块的下一块之首。
* 纵界坐标取起点列上 $Y_{a_k-1}$ 中起点块的下一块之首。

两者都存在且不越过终点。新矩形仍在第 $k$ 层原单元内。移动只依赖原起点和所在层。

<a id="increment"></a>
## 3　纵向划分依赖横列时的深度增量

**引理 2。** 在一条链内任选边的子族，先作上述移动。令 $S_k$ 为该层深度，$R_k=\sum_{l\ge k}S_l$，$R_{>k}=\sum_{l>k}S_l$，层号只对链中实际的层求和。令 $J_k(x)$ 为 $X_{k-1}$ 中含 $x$ 的列，写
$$
 \begin{aligned}
 A_k(x,y)&=\max_{v\le x,\,v\in J_k(x)}R_k(v,y),\\
 F_k(x,y)&=\max_{v\le x,\,v\in J_k(x)}R_{>k}(v,y),\\
 d_k&=A_k-A_{k^+},
 \end{aligned}
$$
其中 $k^+$ 为下一较大层号，末端取 $A_{k^+}=0$。于是 $A_{k^+}\le F_k\le A_k$。每个单元内 $F_k$ 横向不减，纵向不增。若所有保留边原来的深度满足 $S(x,y_z)\le b_z$ 对一切 $x\le x_z$ 成立，则每个终点处
$$
                      \sum_k d_k(z)\le b_z .                         \tag{3}
$$
对同一单元中任意两个终点 $z,w$，取提供最小横、纵坐标者 $z^x,z^y$。两者可以相同，也无需有入边。则
$$
 S_k(z\wedge w)\le A_k(z^y)-A_{k^+}(z^x)
        \le F_k(z^y)-F_k(z^x)+d_k(z^y)+d_k(z^x).                     \tag{4}
$$

**证明。** 后层取最大值的横区间更小，且移动只缩小矩形，故有夹逼与 (3)。固定本列中的 $v$，任何后层覆盖该横坐标的矩形都位于某一后代列内。它的下界是该后代路径上一个较粗纵块的首坐标，因为后层 $a_l-1\ge k$。所以在当前纵块内向下移动不会失去该矩形。所有参与水平最大值的 $v$ 共用当前列的纵块，得到单调性。

取 $v$ 达到 $A_{k^+}(z^x)$，无后层时取 $z^x$ 的横坐标。覆盖 $z\wedge w$ 的本层矩形的左界为 $X_{c_k}$ 块之首。因 $k^+-1\ge c_k$，它们向左到 $v$ 后仍在。后层矩形从 $z^x$ 的纵坐标下降到 $z^y$ 的纵坐标也仍在。此点参与 $A_k(z^y)$ 的最大值，得到 (4)。$\square$

实际上 (4) 右端的两个增量可分别改为 $(A_k-F_k)(z^y)$ 与 $(F_k-A_{k^+})(z^x)$。这两部分非负，在同一终点的合计恰为 $d_k$。下篇用 (3) 与 (4) 估计每层的代价。

<a id="english"></a>
# Adaptive ordinate partitions and intervals of common cells

**Abstract.** Refining the abscissa and merging ordinates separately in each column keeps the target mass of a cell bounded. The levels at which an edge fits in one cell form an interval. Grouping overlapping intervals gives a summable cost by length, and disjoint intervals give telescoping depth increments.

## 1. The cells

Take finite planar lists with probabilities $\mu,\nu$ and weights $0\le w_{pz}\le\mu_p\nu_z$ supported on pairs with $x_p<x_z$ and $y_p<y_z$. Let $D$ denote the maximum weighted depth of their closed rectangles. Work on the finite coordinate grid. Let $X_0,\ldots,X_N$ be refining interval partitions of the abscissae starting with a single block, with at most $2^W$ children per block. Here $N,W$ are positive integers. Suppose the target mass on each horizontal line is at most $\beta>0$.

**Lemma 1.** In each column $J$ of $X_{i-1}$ at level $i\in[1,N]$ one can choose an ordinate partition $Y_{i,J}$ into intervals so that the following properties hold.

1. Each cell $J\times I$ has target mass at most $\beta$. Along each column path the ordinate partitions coarsen.
2. The levels with both ends in the same cell form an interval, possibly empty. Among edges separated by $X_N$, those with empty interval have total weight at most $2N2^W D/\beta$.
3. For a separated edge with nonempty interval $[h,j]$, the abscissae first separate at $X_j$ and the ordinates first merge at level $h$ on the source column path. Take $Y_0$ to be the singleton partition.

In each column inherit the entire ordinate partition of its parent, starting with singletons. Restriction does not increase any mass. Merge consecutive old blocks greedily from the bottom into maximal groups of mass at most $\beta$, including blocks of zero mass. Adjacent new groups have combined mass greater than $\beta$. There are at most $2\nu(J\times Y)/\beta$ boundaries in this column, where $Y$ denotes the full ordinate axis.

For an edge first separated horizontally at $X_j$, if the ordinates still lie apart at level $j$, the rectangle contains a point whose abscissa begins a child column and whose ordinate begins a noninitial ordinate block. At most $2^W$ abscissae are needed per boundary. Sum over columns and levels. Until level $j$ both ends follow the same column path, so the ordinates only merge. After this level the abscissae lie apart. This proves the lemma. $\square$

## 2. Grouping the intervals

For each nonempty interval $[h,j]\subset[1,N]$ take the power of two $r$ with $r\le j-h+1<2r$ and let $k$ be the first multiple of $r$ at least $h$. Then $k\in[h,j]$. For fixed $r$ and fixed residue of $k/r$ modulo four use one layer for each $k$. Its intervals contain $k$ and are contained in
$$
           [a_k,c_k]=[\max(1,k-r+1),\min(N,k+2r-2)] .
$$
These containing intervals are disjoint for different layers of the same residue. Call the resulting sequence a chain. Across the four chains for this $r$ there are at most $N/r$ layers.

More generally, take layers with such disjoint ordered intervals, requiring only
$$
                       a_k\le h\le k\le j\le c_k .
$$
On each source row the targets of an earlier layer are strictly farther right and lower than those of a later layer. The first assertion follows from horizontal separation. At the earlier merge the later ordinate still lies in a block strictly above the source.

In layer $k$ move each source to the first abscissa of its next block in $X_{c_k}$ and the first ordinate of its next block in $Y_{a_k-1}$ on its column path. Both exist. This move depends only on the source and layer and shrinks the rectangles within the level $k$ cell.

## 3. Depth increments

**Lemma 2.** In one chain retain any subset of the edges and make these moves. For the layer depths $S_k$ write $R_k=\sum_{l\ge k}S_l$, $R_{>k}=\sum_{l>k}S_l$. Let $J_k(x)$ be the column of $X_{k-1}$ at $x$ and put
$$
 \begin{aligned}
 A_k(x,y)&=\max_{v\le x,\,v\in J_k(x)}R_k(v,y),\\
 F_k(x,y)&=\max_{v\le x,\,v\in J_k(x)}R_{>k}(v,y),\\
 d_k&=A_k-A_{k^+},
 \end{aligned}
$$
where $k^+$ is the next larger layer and the terminal value of $A_{k^+}$ is zero. Then $A_{k^+}\le F_k\le A_k$. Within each cell $F_k$ is nondecreasing horizontally and nonincreasing vertically. If the original total depth of the retained edges satisfies $S(x,y_z)\le b_z$ for $x\le x_z$, then $\sum_k d_k(z)\le b_z$. For arbitrary targets $z,w$ in the same cell let $z^x,z^y$ supply the lesser abscissa and ordinate, possibly from the same target. No incident edges are required. Then
$$
 S_k(z\wedge w)\le A_k(z^y)-A_{k^+}(z^x)
       \le F_k(z^y)-F_k(z^x)+d_k(z^y)+d_k(z^x).
$$

The maxima use nested columns and the rectangles only shrink. This proves the inequalities for $A,F$ and the sum. At a fixed abscissa $v$ in the current column, any later rectangle covering this abscissa lies in a descendant column. Its bottom begins a block in a coarser ordinate partition along that path, since $a_l-1\ge k$ in every later layer. Moving down within the current ordinate block preserves coverage. All $v$ in the horizontal maximum share this current block, proving monotonicity.

Take $v$ attaining $A_{k^+}(z^x)$ or use the abscissa of $z^x$ at the terminal step. Current rectangles covering the meet start at boundaries of $X_{c_k}$. They still cover the point after moving left to $v$, since $k^+-1\ge c_k$ when there is a next layer. The later rectangles counted at $v$ and the ordinate of $z^x$ are retained on moving down to the ordinate of $z^y$. This is an available point for $A_k(z^y)$, proving the claim. $\square$

In the last bound one may use $(A_k-F_k)(z^y)$ and $(F_k-A_{k^+})(z^x)$ for the respective increments. At one target these two nonnegative parts add up to exactly $d_k$.
