# 1652　割线表在多个尺度上同时切分，公共细分的顶点副本数可逐层相加

2026-12-26 UTC · 手册第 2 问 · [整行切分](1302_a_weighted_local_cut_for_rows_and_their_duals.md#english) · [双向切分](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#main) · [English proof](#english)

<a id="main"></a>
## 1　可相加的量

在简单二分关联图中把边称作旗。两侧分别称为点和行，大小为 $N=a^2m$ 和 $J=am^2$，旗数为 $A$，写 $I=(NJ)^{2/3}=a^2m^2$。允许 $a,m$ 为实数。假定两个方向各有割线区间表示。在每份表示里，一侧标号是平面点，每条对侧的行内横坐标互异，行上全部割线斜率在其指定的有界闭区间内。有公共点的行的区间不交。两份坐标可无关。

**定理 1。** 预先给每个顶点的邻居排序。这里指可以从两份表示选定一套顺序，在所有尺度共用。任给有限个三元组 $(t_i,u_i,K_i)$，满足 $1\le t_i\le a,\ 1\le u_i\le m,\ K_i\ge1$，可以同时保留除至多
$$
            C\sum_i \big(K_i I/t_i+I/u_i+e^{-K_i/2}A\big)              \tag{1}
$$
以外的旗。在第 $i$ 层给每条保留旗一个块名。该层至多 $CI/(t_i^2u_i^2)$ 块，每块至多 $2K_i t_i^2u_i$ 个点、$2K_i t_i u_i^2$ 行。

任取非空层集 $L$，再任意删除旗。按 $L$ 中所有块名的元组分块，用非孤立顶点计数。则
$$
 \sum_{\rm 块}\#\{\text{点}\}\le CI\sum_{i\in L}K_i/u_i,\qquad
 \sum_{\rm 块}\#\{\text{行}\}\le CI\sum_{i\in L}K_i/t_i.                \tag{2}
$$
常数绝对。单层块可以不相互包含。这里使用了不同层在同一顶点上的顺序一致性。

## 2　为什么有共同顺序

在一份表示中略扩各行的区间，保持要求的不交性，再对点作一次通用微扰，使对偶直线互异。原来出现的每对同一行的点已有不同横坐标，故所有原割线条件仍成立。每行 $i$ 在区间内固定一个参数 $z_i$，彼此不同，避开所有对偶交点的横坐标。顶点 $v=(x_v,y_v)$ 的邻行按 $z_i$ 排列。在转置表示中同样规定每行的邻点顺序。

按第 1302 篇推论 3 做单向切分。对偶直线是 $l_v(z)=y_v-x_vz$。保留的同一行各段在行区间内两两相交且避开抽到的直线，查询点 $(z_i,l_v(z_i))$ 落在同一开梯形。**各梯形中按 $z_i$ 顺序切分超额的行。** 对一条固定对偶直线，落在一个开梯形内部的参数成区间，因为梯形是凸的。再按参数截断仍是区间。因此，固定 $v$ 后，每个行块在保留邻行中连续。单向切分取的是原参数和原区间，在子表中删旗也不重选。

第 1305 篇先在转置方向以 $a/t_i$ 切分，每个点只在一个第一步块内。再在各第一步块内以 $m/u_i$ 切分，每行在该第一步块内只分给一个最终块。故固定点时只用第二步的连续性，固定行时只用第一步的连续性。该篇的数量估计给出 (1) 和单层规模。每层独立从原表开始，最后对保留集取交。

在每个顶点剩下的有序旗中，元组每换一次值，至少有一个分量改变。第 $i$ 层的连续段数等于该顶点在这层出现的块数。元组的不同取值数至多是各层段数之和。加总后用单层规模界，即得 (2)。$\square$

## 3　同时剥去低度顶点

取 $a=m$，允许两侧不足 $m^3$，在定理 1 中用孤立点将两边补到 $\lceil m^3\rceil$，取其立方根为两侧度数尺度。令 $A\ge\Delta m^4,\ 0<\Delta\le1$。给定 $T$，从 $t_0=T$ 起依次用 $t_j=T^{(5/4)^j}\le m$，取 $u_j=t_j$。在第 $j$ 级按所有 $i\ge j$ 的块名元组分组。

**推论 2。** 有绝对常数 $C_0$，使 $T\ge(C_0/\Delta)^{C_0}$ 时，可以保留至少 $A/2$ 条旗。各级分组逐级变粗，每个非空块内的两侧规模至多 $t_j^{3.01}$，两侧最小度至少 $t_j^{0.99}$。在底层还可以使最小度至少 $c\Delta T$，两侧规模至多 $C T^3$。可以另在最上方添一个含全部保留旗的根，尺度为 $m$，两侧仍有这两个界。

**证明。** 取 $K_j=K_0+10j$，$K_0$ 为足够大的绝对常数。式 (1) 的指数项合计可压至 $A/8$，余项为 $O(I/T)$。单层大小给出所需上界。由 (2)，第 $j$ 级顶点副本总数至多 $C I(1+j)/t_j$。任一副本的当前度数低于该级门槛时从全图删去它的全部当前旗，直至无可删者。每副本至多付一次，含根合计至多
$$
          CI\left(m^{-0.01}+\sum_{j\ge0}(1+j)t_j^{-0.01}\right)
                      =O(I T^{-0.01}).
$$
底层额外剥到最小度 $c\Delta T$，至多多付 $C c\Delta I$，取 $c$ 足够小。底层规模直接用 $K_0$ 固定的单层界。增大 $C_0$ 即可。补点仅使含 $I$ 的估计多一个绝对常数。$\square$

<a id="english"></a>
# Simultaneous secant partitions with additive cost on common refinements

**Abstract.** We cut the original incidence table separately at every scale. Fixed orders on the stars make the total number of vertex copies in a common refinement at most the sum of the individual bounds. A simultaneous deletion of low degrees then gives nested blocks from a scale polynomial in reciprocal density to the original scale.

## 1. The two orders

Let a simple bipartite graph have $N=a^2m$ point labels, $J=am^2$ row labels, $A$ edges called flags, and $I=(NJ)^{2/3}=a^2m^2$. Suppose it has a secant interval representation in each orientation. In one representation the points are planar. On each row the abscissae are distinct and all secant slopes lie in an assigned bounded closed interval. Rows with a common point have disjoint intervals. The other representation reverses the roles and may use unrelated coordinates.

**Theorem 1.** For any finite list $1\le t_i\le a$, $1\le u_i\le m$, $K_i\ge1$, one can discard at most
$$
            C\sum_i \big(K_i I/t_i+I/u_i+e^{-K_i/2}A\big)              \tag{1}
$$
flags and assign each remaining flag to a block at each level. Level $i$ has at most $CI/(t_i^2u_i^2)$ blocks, with at most $2K_i t_i^2u_i$ points and $2K_i t_i u_i^2$ rows per block. For any nonempty set of levels $L$, group flags by the tuple of their blocks at all levels in $L$. Even after arbitrary further flag deletions, the numbers of nonisolated vertex copies obey
$$
 \sum_{\rm groups}\#\{\text{points}\}\le CI\sum_{i\in L}K_i/u_i,\qquad
 \sum_{\rm groups}\#\{\text{rows}\}\le CI\sum_{i\in L}K_i/t_i.           \tag{2}
$$

**Proof.** Enlarge the intervals in the first representation slightly, preserving the required disjointness. Perturb the points once to make the dual lines distinct. Each original secant is continuous under sufficiently small perturbations, so its slope remains in the enlarged interval. For every row $i$ fix a parameter $z_i$ in its interval, distinct across rows and avoiding the abscissae of all dual crossings. At a point $v=(x_v,y_v)$ order the incident rows by $z_i$. In the other representation make the corresponding order of points on every row.

In the [one-sided cut](1302_a_weighted_local_cut_for_rows_and_their_duals.md#english) use the dual lines $l_v(z)=y_v-x_vz$. The surviving segments of each row meet pairwise in its interval and miss the sampled lines, so the queries $(z_i,l_v(z_i))$ are in one open trapezoid. Subdivide each trapezoid into groups of rows in order of $z_i$ to enforce the row cap. Along a fixed dual line the part in a given trapezoid is an interval by convexity. Restricting the parameter to a consecutive group preserves this property. Thus the surviving neighbors of $v$ in each group are consecutive among its surviving neighbors. All restricted tables use the original intervals and parameters.

Apply the [two-sided cut](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#english) at each level on the original table, first on the transpose with parameter $a/t_i$, then within each first block with parameter $m/u_i$. A point has only one first block. Within a first block, a row goes to only one final block. Thus on a point star use consecutiveness in the second cut, and on a row star use it in the first. The cited estimates give (1) and the individual block sizes on intersecting the surviving flag sets.

On each remaining ordered star a change of tuple requires a change in some component. Each component has as many runs as distinct blocks there. The number of distinct tuples is at most the sum of the run counts, including after deletions. Sum over vertices and multiply the individual block counts by their size bounds. This proves (2). $\square$

## 2. Deleting low degrees at every level

Suppose both side sizes are at most $m^3$ with $A\ge\Delta m^4$, $0<\Delta\le1$. For $T\le m$ use
$$
                       t_j=u_j=T^{(5/4)^j}\le m,\qquad j\ge0.
$$
At stage $j$ group flags by all block names with indices $i\ge j$.

**Corollary 2.** For an absolute $C_0$ and $T\ge(C_0/\Delta)^{C_0}$, one can keep at least $A/2$ flags so that the groups coarsen with $j$, and every nonempty group has at most $t_j^{3.01}$ vertices on each side and minimum degree at least $t_j^{0.99}$ on both sides. At the bottom one may also require minimum degree $c\Delta T$ and at most $C T^3$ vertices per side. One can add a root containing all retained edges at scale $m$ with the same bounds.

**Proof.** First take $m^3$ integral and pad with isolates. Use $K_j=K_0+10j$ for a sufficiently large absolute $K_0$. The exponential terms of (1) cost at most $A/8$ and the rest $O(I/T)$. The single-level bounds imply the size caps. By (2) the total number of vertex copies at stage $j$ is at most $CI(1+j)/t_j$. Whenever some copy falls below its degree threshold, remove all its current flags from the entire graph. Charge each copy once. Including the root, this loses at most
$$
          CI\left(m^{-0.01}+\sum_{j\ge0}(1+j)t_j^{-0.01}\right)
                       =O(I T^{-0.01}).
$$
Raising the bottom threshold to at least $c\Delta T$ adds at most $C c\Delta I$, with $c$ sufficiently small. Its size cap follows from the fixed $K_0$ in the individual cut. Increase $C_0$ to obtain the claim. For arbitrary $m$, pad to $\lceil m^3\rceil$ and take both degree parameters equal to its cube root in Theorem 1, keeping the stated levels and root. This changes only absolute constants in the estimates using $I$. $\square$
