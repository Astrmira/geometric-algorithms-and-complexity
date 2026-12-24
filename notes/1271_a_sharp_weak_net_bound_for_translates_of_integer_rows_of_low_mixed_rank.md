# 1271　有序整数函数的平移查询，得到与构造匹配的弱网上界

2026-12-24 UTC · 手册第 2 问 · [按乘积计数的行列覆盖](1270_covering_the_support_of_a_rank_r_matrix_by_rows_and_columns_with_optimal_product.md#main) · [五维下界](1266_a_five_dimensional_weak_epsilon_net_lower_bound_from_a_staircase_covariance.md#main) · [English proof](#english)

<a id="main"></a>

## 1　允许样本位置任意，限制哪些子集可作查询

取正整数 $B,N,m$，高度函数
$$
                  F:\{0,\ldots,m-1\}\times\{0,\ldots,N-1\}
                                      \longrightarrow \mathbb Z .
$$
每个标号 $(x,y)$，$0\le x<N,\ 0\le y<B$，任意映到 $\mathbb R^d$ 中一个点。对每个参数 $a$，允许取任意整数 $b$ 使全行 $y=F(a,x)+b$ 在高度表内。对这行任取至少 $N/2$ 项的像凸包作查询。若某个参数没有合法平移，可先删去该参数。

所有查询的重性至少为 $1/(2B)$。用 $D$ 记删去不用参数后相邻的混合差分，即
$$
          D_{ij}=F(i,j)-F(i-1,j)-F(i,j-1)+F(i-1,j-1)
                                  \quad(i,j\ge1).
$$
这里对参数按剩余顺序重新编号。

**定理 1。** 若 $\operatorname{rank} D\le r$，$\nu=|\operatorname{supp}D|$，则有大小
$$
                       O_{d,r}\big(B(1+\nu)^{r/(r+1)}\big)           \tag{1}
$$
的网。特别地，若 $D$ 同号，则大小为
$$
                            O_{d,r}(B^{1+r/(r+1)}).                 \tag{2}
$$
同号可允许零，也可替换为 $\sum |D_{ij}|=O_r(B)$。这是实际刺点数上界，不限制输入的几何映射、光滑性或坐标位数。

<a id="proof"></a>

## 2　一个矩形只付 $O_d(B)$ 个点

用 [1270 定理 1](1270_covering_the_support_of_a_rank_r_matrix_by_rows_and_columns_with_optimal_product.md#main) 覆盖 $D$ 的支撑，把所选行列当作相邻位置之间的切口。分出 $O_r((1+\nu)^{r/(r+1)})$ 个矩形。在每个矩形 $A\times I$ 内，内部混合差分全零，故
$$
                   F(a,x)=F(a,x_0)+F(a_0,x)-F(a_0,x_0)
                       \quad (a\in A,\ x\in I).
$$
因而一行的平移在 $I$ 上只取决于 $x_0$ 处的整数高度，至多有 $B$ 份局部点表。对每份非空局部点表，按 [固定重性的经典凸集弱网定理](https://arxiv.org/pdf/1702.03676#page=21) 取大小 $O_d(1)$ 的弱 $1/2$ 网。任意合法查询在某个列段内至少选中一半。用其参数所在行段上的这份网即可命中，证明 (1)。

若 $D$ 同号，取每个参数的一份合法平移。此操作不改 $D$。因 $D$ 为整数矩阵，将同号差分求和得到
$$
       \nu\le\sum |D_{ij}|=\left|\sum D_{ij}\right|\le 2(B-1),
$$
最后只剩矩阵四角，平移后各角在 $[0,B-1]$。代入得 (2)。$\square$

<a id="examples"></a>

## 3　哪些条件参与了证明

当参数的任意两个函数之差是单调函数，且都按同一个次序比较时，混合差分同号。反之同时反转一个坐标次序即可将非正混合差分变为非负，此时每对函数之差按参数次序非递减。若 $F(a,x)$ 是 $r$ 个变量分离的乘积项之和，允许附加任意单变量项，则混合差分秩至多 $r$。

对 [1266](1266_a_five_dimensional_weak_epsilon_net_lower_bound_from_a_staircase_covariance.md#main) 的参数 $(a,c)$ 按字典序排列，点位按 $X$ 排列。相邻记录在同一 $a$ 内时，差为 $J$。跨越下一个 $a$ 时差为 $X-(q-1)J$。两种都非递减，混合差分秩至多二。高度 $B=6q^3$。因此 (2) 所得 $O(B^{5/3})$ 与五维的构造匹配。对每一个固定 $r$ 的匹配构造另见下篇。

本定理仅覆盖给定查询模型。即便在同一份样本上，若将全部重凸集都加进来，也不能直接应用此上界。

<a id="english"></a>

## English proof

Take a height table with labels $(x,y)$ for $0\le x<N$, $0\le y<B$, mapped arbitrarily to points of a fixed $\mathbb R^d$. For each ordered parameter $a$ and integer translate $b$ of an integer function $F(a,x)$ staying in the table for all $x$, take as queries the hulls of the images of at least half of this row. Each has mass at least $1/(2B)$. Omit parameters without legal translates and renumber the rest. Let $D$ consist of adjacent mixed differences as in Section 1. If its rank is at most $r$ and it has $\nu$ nonzeros, (1) holds. For differences of one sign this gives (2).

Cover the support by rows and columns as in [1270](1270_covering_the_support_of_a_rank_r_matrix_by_rows_and_columns_with_optimal_product.md#main), using these as cuts between consecutive positions. There are $O_r((1+\nu)^{r/(r+1)})$ rectangles. On each $A\times I$ the interior mixed differences vanish, so
$$
                  F(a,x)=F(a,x_0)+F(a_0,x)-F(a_0,x_0).
$$
A translated row on $I$ is determined by its height at $x_0$. There are at most $B$ such local lists. On each take a weak $1/2$-net of size $O_d(1)$ by the classical convex weak net theorem. Every query selects at least half the positions in some column interval, so it is hit. This proves (1). For one sign, choose one legal translate per parameter without changing $D$. Then $\nu\le\sum|D_{ij}|=|\sum D_{ij}|\le2(B-1)$ by integrality and telescoping to the four corners. This proves (2).

For [1266](1266_a_five_dimensional_weak_epsilon_net_lower_bound_from_a_staircase_covariance.md#main) order $(a,c)$ lexicographically and positions by $X$. Successive row differences are $J$ and $X-(q-1)J$, both nondecreasing. The mixed rank is at most two. Thus (2) gives the matching $O(B^{5/3})$ upper bound for this model. The proof does not cover arbitrary heavy convex sets even on the same samples. $\square$
