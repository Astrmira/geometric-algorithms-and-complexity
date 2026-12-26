# 1719　用早段邻居扩张压低直带人数，并向其他凹行传递间距

2026-12-26 UTC · 手册第 2 问 · [保序换图](1718_logarithmic_fourth_power_precision_in_balanced_incidence_tables.md#main) · [方向分量](954_simultaneous_power_spread_in_rows_and_pencils.md#incidences) · [跨段传递](1713_transferring_nearly_the_full_height_exponent_to_horizontal_separation.md#main) · [同时聚类](1660_removing_local_multiplicity_by_clustering_points_and_lines_at_the_same_scales.md#main) · [English proof](#english)

<a id="main"></a>

## 1　统一图上的直带

令 $v=\exp(-(\log m)^4)$。用 1718 的输出，假设有小共同度数条件并已作最低度修剪。记活跃点集为 $S$，直线集为 $\mathcal L$，两侧规模均为 $m^{3+o(1)}$，各度为 $m^{1+o(1)}$。点坐标 $(X,Y)$、线参数 $(s,q)$ 的模均至多一，旗的竖直误差为 $v^{\omega(1)}$。记 $w=v^{C_0}$，其中 $C_0\ge1$ 为固定常数。同行横距和同束斜率差均大于 $w$，两侧任意半径 $w$ 的最大范数球人数均小于 $m^{1/4}$，任意宽 $w$ 的欧氏直带人数均至多 $m^{3-\delta}$，$\delta>0$ 固定。保留 1718 第 1 节的矩形关联界。

**引理 1。** 对每个固定 $0<\epsilon<1$，有只依赖 $C_0,\delta,\epsilon$ 的 $C_1$，使得两侧任意宽 $v^{C_1}$ 的欧氏直带至多含 $m^{2+\epsilon}$ 个标号。

**证明。** 在点侧取一个单位法向直带。若带内有 $n=m^\lambda$ 个点且 $\lambda\ge2+\epsilon$，取全部邻行中接到至少两个带内点者。至多丢失 $m^{3+o(1)}$ 条旗，故还有 $m^{1-o(1)}n$ 条旗。设这些行有 $j$ 条，则矩形关联界给出
$$
              j\ge m^{3/2-o(1)} n^{1/2}.
$$
再用这些行的全部邻点，同一估计给其个数至少
$$
                   m^{3/2-o(1)}j^{1/2}
                        \ge m^{9/4-o(1)}n^{1/4}.                   \tag{1}
$$
两次均因旗数比两线性项大固定正幂而可吸收。

设原带为 $|aX+bY+c|\le t$，$a^2+b^2=1$。在一条所选行上，该仿射式离斜截式代入后的线性函数至多原误差。在两个横距大于 $w$ 的点上给定上界，线性插值及外推到 $[-1,1]$ 后，全部邻点仍在同一中心线上半宽 $10t/w$ 的带内，只需原误差小于 $t/10$。

每轮按 (1) 把人数指数到三的差变成原来的四分之一加 $o(1)$。固定取 $k$ 使 $4^{-k}<\delta/2$，起始半宽 $v^{C_1}$ 取 $C_1=(k+2)(C_0+1)$。在这 $k$ 轮里始终可用插值，末带宽仍小于 $w$，人数却超过 $m^{3-\delta}$，矛盾。线侧在 $(s,q)$ 平面使用对偶行 $q=-Xs+Y$ 即可。$\square$

## 2　其他行不必同原图共用方向

给 $S$ 上另一份至多 $m^{3+o(1)}$ 行的表，每行横坐标互异、严格凹。每个标号处的各行割线方向区间两两不交。行可先任取子集。原图只提供点坐标与第 1 节的性质，允许新行完全不用原直线。

**定理 2。** 有固定 $C_2,\theta>0$，可删去至多 $m^{4-\theta}$ 条新旗，使每行横距都大于 $v^{C_2}$。若指定一批新行，每行另有一条仿射中心线，竖直误差在全批一致为 $v^{\omega(1)}$，则同一次删除后，还可使每束中这些中心线的斜率差大于 $v^{C_2}$。中心线也可改取剩余点中任意两点的割线，每次各行独立选择，放大 $C_2$ 一次即可。

**证明。** 选 $\epsilon=1/1000$，置 $u=v^{C_1}$。先删掉每行距本行任一最初端点横距不超过 $u/4$ 的各项。以宽 $u/4$ 分格，每行只为常数格付费。格内点数 $n_j$ 和付费行数 $l_j$ 的和分别至多 $m^{3+o(1)}$，且 $\max n_j\le m^{2+\epsilon}$。由 [1662 引理 1](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#main)，混合项合计至多
$$
     C(\sum n_j^2)^{1/3}(\sum l_j)^{2/3}
                      \le m^{(11+\epsilon)/3+o(1)} .
$$
余项间任意割线斜率被通往原两端的割线夹住，模至多 $8/u$。横距不超过 $uw/20$ 的两项在平面上相距小于 $w$。每对只能共行一次，故再删去全部这类对的两端旗至多付 $2|S|m^{1/4}$。这已证横距结论。

## 3　只用固定次幂放大方向窗口

现在只在指定批内操作。删去长度不足 $m^{1-\epsilon}$ 的行至多付 $m^{4-\epsilon+o(1)}$。余行的中心线参数模至多 $100/(uw)$，由两点及残差得到。将斜率轴按长 $u^2$ 分格，格内按共享标号取行的连通分量。相交两行截距相差至多 $u^2+2v^{\omega(1)}$。沿至多 $m^{3+o(1)}$ 步的路，整分量的点均落在宽小于 $u$ 的一条直带内。

设分量有 $P$ 点、$J$ 行。有 $P\le m^{2+\epsilon}$，故由
$$
       J m^{1-\epsilon}\le C((PJ)^{2/3}+P+J)
$$
得 $J\le m^{1+5\epsilon+o(1)}$。在各分量内标记度数至少 $l=m^{1/100}$ 的点的全部旗。设这样的点有 $A$ 个，旗数为 $F$。由 $Al\le F\le C((AJ)^{2/3}+A+J)$，得 $F\le C'(J^2/l^2+J)$。每行只进一个分量，故总标记量至多
$$
                    m^{4+5\epsilon-2/100+o(1)}+m^{3+o(1)}.
$$
删掉标记后，任一束在长度 $u^2$ 的闭区间内至多有 $2l$ 条行，因为同一格内过该点的行原先在同一分量。

用 [1660 定理 1](1660_removing_local_multiplicity_by_clustering_points_and_lines_at_the_same_scales.md#main)。两侧规模不足时用孤立标号补到共同的 $m^{3+o(1)}$，两度标度同为 $m^{1+o(1)}$。粗窗口 $u^2$ 也小于 $uw/20$。两侧共同邻居数至多一，两项局部重数小于该篇门槛。参数模及倒窗口均为 $v^{-O(1)}$，残差小于所需任一固定次幂，层数有绝对界。故再删掉至多 $m^{4-1/8+o(1)}$ 条旗即有同束间距 $v^{O(1)}$。若要重取割线，再删单项行，斜率改变至多 $40v^{\omega(1)}/(uw)$，可略。所有删除可取 $\theta=1/2000$。$\square$

<a id="english"></a>

# Strip propagation and gap transfer to other concave rows

Put $v=\exp(-(\log m)^4)$. Take the output of [1718](1718_logarithmic_fourth_power_precision_in_balanced_incidence_tables.md#english) under the codegree condition and after minimum-degree trimming. Write $S,\mathcal L$ for the active sides. Each has size $m^{3+o(1)}$, all degrees are $m^{1+o(1)}$, and the rectangle incidence bound is inherited. The coordinates and line parameters are bounded by one, with residual $v^{\omega(1)}$. For $w=v^{C_0}$ with fixed $C_0\ge1$, both incident gaps exceed $w$. On each side sup-norm balls of radius $w$ contain fewer than $m^{1/4}$ labels and Euclidean strips of width $w$ contain at most $m^{3-\delta}$ labels for fixed $\delta>0$.

**Lemma.** For each fixed $0<\epsilon<1$, every Euclidean strip of width $v^{C_1}$ on either side contains at most $m^{2+\epsilon}$ labels, with $C_1$ depending only on $C_0,\delta,\epsilon$.

**Proof.** Suppose a strip contains $n\ge m^{2+\epsilon}$ points. Keep all rows incident to two or more of them. This loses at most $m^{3+o(1)}$ edges, leaving at least $m^{1-o(1)}n$. By the rectangle bound the number $j$ of these rows is at least $m^{3/2-o(1)}n^{1/2}$. Taking all their neighbors gives at least $m^{3/2-o(1)}j^{1/2}\ge m^{9/4-o(1)}n^{1/4}$ points. Both applications absorb the linear terms since the edge counts exceed them by fixed powers.

For a strip $|aX+bY+c|\le t$ with unit normal, substituting a chosen row equation gives a linear function of $X$ up to the residual. Two input abscissas differ by at least $w$. Interpolating and extrapolating on $[-1,1]$ puts all the row's neighbors in the concentric strip of half-width $10t/w$, provided the residual is below $t/10$.

The deficit of the size exponent from three is divided by four up to $o(1)$ at each step. Choose fixed $k$ with $4^{-k}<\delta/2$, and $C_1=(k+2)(C_0+1)$. Starting with half-width $v^{C_1}$, after $k$ steps the strip still has width less than $w$ but exceeds its allowed population. On the dual side use $q=-Xs+Y$. $\square$

**Theorem.** On $S$ consider any other family of at most $m^{3+o(1)}$ strictly concave rows with distinct abscissas within each row and disjoint incident secant intervals at each point. There are fixed $C_2,\theta>0$ such that deleting at most $m^{4-\theta}$ new edges makes every abscissa gap exceed $v^{C_2}$. If a designated subfamily has affine center lines with residual uniformly $v^{\omega(1)}$, the same deletion can make the slope gaps in each pencil of this subfamily exceed $v^{C_2}$. Each center line may also be replaced independently by any secant of its surviving row, increasing $C_2$ once.

**Proof.** Use $\epsilon=1/1000$ and $u=v^{C_1}$. In each row remove entries within horizontal distance $u/4$ of either original endpoint. With abscissa cells of width $u/4$, each row uses only constantly many cells for this deletion. For point counts $n_j$ and charging row counts $l_j$ both sums are at most $m^{3+o(1)}$, and $\max n_j\le m^{2+\epsilon}$. By [1662, Lemma 1](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#main) the total mixed term is at most
$$
         C(\sum n_j^2)^{1/3}(\sum l_j)^{2/3}
                             \le m^{(11+\epsilon)/3+o(1)} .
$$
Remaining secant slopes lie between slopes to the original endpoints by concavity, so have modulus at most $8/u$. An abscissa gap at most $uw/20$ thus implies sup-norm distance less than $w$. Each pair shares at most one row. Deleting both incident edges for all such pairs costs at most $2|S|m^{1/4}$.

Within the designated family discard rows shorter than $m^{1-\epsilon}$ at cost $m^{4-\epsilon+o(1)}$. The surviving center parameters have modulus at most $100/(uw)$ by the abscissa gaps. Partition slopes into cells of width $u^2$ and take components within each cell by sharing labels. Adjacent rows have intercept difference at most $u^2+2v^{\omega(1)}$. Along paths of length at most $m^{3+o(1)}$ this puts the whole component in a strip of width below $u$.

For a component with $P$ points and $J$ rows we have $P\le m^{2+\epsilon}$ and $Jm^{1-\epsilon}\le C((PJ)^{2/3}+P+J)$, hence $J\le m^{1+5\epsilon+o(1)}$. Mark all edges of points with degree at least $l=m^{1/100}$ in this component. For $A$ such points and $F$ marked edges, $Al\le F\le C((AJ)^{2/3}+A+J)$ implies $F\le C'(J^2/l^2+J)$. Each row belongs to just one component, so in total we mark at most
$$
                      m^{4+5\epsilon-2/100+o(1)}+m^{3+o(1)}
$$
edges. After deleting them, any closed slope interval of length $u^2$ contains at most $2l$ entries per pencil. The rows meeting a point in a single cell had belonged to one component.

Use [1660, Theorem 1](1660_removing_local_multiplicity_by_clustering_points_and_lines_at_the_same_scales.md#main), padding both sides with isolated labels to a common size $m^{3+o(1)}$. Its two degree parameters are $m^{1+o(1)}$, the common window $u^2$ is smaller than $uw/20$, codegrees are at most one and both window counts are below the required threshold. Parameters and inverse window are $v^{-O(1)}$, the number of levels is bounded and the residual is sufficiently small. A further deletion of at most $m^{4-1/8+o(1)}$ edges gives slope gaps $v^{O(1)}$. For new secants discard singleton rows. The slope changes by at most $40v^{\omega(1)}/(uw)$, which is negligible. Altogether $\theta=1/2000$ suffices. $\square$
