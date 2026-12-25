# 1480　从链的生成函数构造配对质量，及其在交错长链上的限制

2026-12-25 UTC · 手册第 2 问 · [排列耦合条件](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md#main) · [删点检验](1479_a_leave_one_out_criterion_for_permutation_couplings_and_an_alternating_obstruction.md#main) · [English proof](#english)

<a id="main"></a>

## 1　由链给出一个非负矩阵

把 [排列问题](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md#main) 的两个坐标都反射。现有 $n$ 个点 $z=(x_z,y_z)$，横纵坐标分别为 $[n]$ 的一个排列。查询 $p=(X,Y)$ 选出 $z\le p$，对应矩形 $[z,p]$。两点在逐坐标最大值处提供质量。

给定实数 $k\ge1$，令 $s=\exp(1/k)-1$。记 $N(x,y)$ 为左下闭象限内的点数，令
$$
        Z(x,y)=\sum_C s^{|C|},\qquad H(x,y)=k\ln Z(x,y).
$$
求和包括该象限内所有严格递增链和空链。按末点分组，
$$
        Z(x,y)=1+\sum_{z\le(x,y)} w_z,\qquad
        w_z=s Z(x_z-1,y_z-1).                                     \tag{1}
$$
记 $\Delta$ 为二维向后混合差分，即取本格值减左邻和下邻，再加左下对角邻格。取格点质量
$$
                   \Lambda=\Delta(N-H).
$$

**引理 1。** $\Lambda\ge0$，且每行每列的和均至多一。每个正项都位于提供本格两个坐标的两点的逐坐标最大值。

**证明。** 在输入点处，本行本列在严格较小的另一坐标上都没有点，$Z$ 恰乘以 $1+s$。故 $\Delta H=1$，$\Lambda=0$。在其他位置，若对角邻格的 $Z$ 值为 $A$，两个相邻增量为 $b,c\ge0$，则
$$
             \Delta H=k\ln{A(A+b+c)\over(A+b)(A+c)}\le0 .
$$
严格为负需 $b,c>0$，故两个提供坐标的点都在本格左下方或边上。边际和由差分望远镜得到，例如固定横坐标后的总和为 $1-H(x,n)+H(x-1,n)\le1$。

以横坐标提供者为行、纵坐标提供者为列，将 $\Lambda$ 读成矩阵。将该矩阵和它的转置各取四分之一，剩余边际在对角线上补齐，得双随机矩阵 $P$。每个对角元介于 $1/2$ 和一之间。用 $\lambda_P$ 表示按逐坐标最大值放在格点上的总质量。因此在每个矩形上
$$
               (N+\Lambda)/2\le\lambda_P\le N+\Lambda/2 .
$$

## 2　每个查询的例外数

**定理 2。** 对所有 $p$ 同时有
$$
             |\{z\le p:\lambda_P([z,p])<k/8\}|
                               \le C k\ln Z(p) ,                    \tag{2}
$$
其中 $C$ 为绝对常数。更局部地，只数横纵坐标均严格大于 $u$ 的例外时，右端可改为 $C k\ln(Z(p)/Z(u))$，这里 $u\le p$ 是格点。

**证明。** 记 $W=Z(p)$，
$$
        A_z=Z(x_z-1,Y),\quad B_z=Z(X,y_z-1),\quad
        D_z=Z(x_z-1,y_z-1).
$$
若 $z$ 是例外，则
$$
       N([z,p])+\Lambda([z,p])
             =2N([z,p])+k\ln{A_z B_z\over W D_z}<k/4,              \tag{3}
$$
其中 $N([z,p])$ 表示该矩形的点数。特别地，$N([z,p])<k/4$。由 (1) 该矩形的点对 $W$ 的贡献总和至多 $(k/4)s W<W/2$，这里用了 $ks\le \exp(1)-1$。其余贡献都计入 $A_z$ 或 $B_z$，故至少一个不小于 $W/4$。

若 $A_z\ge W/4$，由 (3) 得 $D_z\ge \exp(-1/4) B_z/4$。沿纵坐标递增时，$Z(X,\cdot)$ 在 $y_z$ 处增加 $sD_z$，至少乘上 $1+\exp(-1/4)/(4k)$。另一种情形沿横坐标有相同增长。每个例外归入一轴，各轴坐标互异，从 $u$ 的对应坐标开始即可相乘，得证。

特别地，若对给定 $k$ 有 $Z(n,n)\le (4n/k)^b$ 且 $1\le k\le n$，则质量阈值 $k/8$ 的例外数至多 $Cb k\ln(4n/k)$。这里需要控制链的生成函数。

## 3　长链之间夹入反链

取正整数 $k,m$。横坐标顺序为 $m$ 组，每组先放一个高点 $d_i$，再放 $k$ 个低点。低点的纵坐标沿全序从 $1$ 增至 $mk$，高点的纵坐标从 $mk+m$ 递减到 $mk+1$。令 $p=(n,n)$，$n=m(k+1)$。

**命题 3。** 对上述对称补齐得到的 $P$，每个高点的矩形 $[d_i,p]$ 获得的质量至多二。

**证明。** 高点不能出现在任何其他点之前的递增链里。低点全为一条链，故
$$
       D_{d_i}=\exp(i-1),\qquad
       {A_{d_i}\over D_{d_i}}
       \le 1+{s\over \exp(1)-1}\le1+1/k .
$$
高点矩形只含自身。用 (3) 的等式和 $B_{d_i}\le W$，得 $\Lambda([d_i,p])\le 1+k\ln(1+1/k)\le2$。再用对角元至多一，结论成立。

令 $m=k^2$ 且 $k$ 增大。这条规则在阈值 $k/8$ 上的例外数可以远大于 $k\ln(4n/k)$，即使查询包含全部点。这是给定规则的限制，未否定 [一般排列条件](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md#main)。

<a id="english"></a>

# A grid of pair masses from the generating function of chains

**Abstract.** A mixed difference of the logarithm of a chain generating function gives a nonnegative grid of pairs with controlled margins. The number of exceptions at every corner is bounded by a local logarithmic growth ratio of the generating function. An antichain interleaved with a long chain shows the limitation of this rule.

## 1. A matrix from chains

Reflect both coordinates in the [permutation problem](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md#english). The points $z=(x_z,y_z)$ have each coordinate a permutation of $[n]$. For a query $p=(X,Y)$ we consider $z\le p$ and the closed rectangles $[z,p]$. A pair puts mass at its coordinatewise maximum.

Fix $k\ge1$ and set $s=\exp(1/k)-1$. Let $N(x,y)$ count the points in the closed lower quadrant, and write
$$
        Z(x,y)=\sum_C s^{|C|},\qquad H(x,y)=k\ln Z(x,y).
$$
The sum is over strictly increasing chains in the quadrant, including the empty chain. Grouping by last point gives
$$
        Z(x,y)=1+\sum_{z\le(x,y)} w_z,\qquad
        w_z=s Z(x_z-1,y_z-1).                                     \tag{1}
$$
Let $\Delta$ be the mixed backward difference in the two coordinates and assign grid mass
$$
                          \Lambda=\Delta(N-H).
$$

**Lemma 1.** The masses are nonnegative and all row and column sums are at most one. Each positive entry is at the coordinatewise maximum of the two points supplying its coordinates.

*Proof.* At an input point neither coordinate occurs with a smaller value of the other one. Hence $Z$ is multiplied by $1+s$, so $\Delta H=1$ and $\Lambda=0$. Elsewhere let $A$ be the value of $Z$ one step down and one step left, and $b,c\ge0$ the two adjacent increments. Then
$$
             \Delta H=k\ln{A(A+b+c)\over(A+b)(A+c)}\le0.
$$
Strict negativity requires $b,c>0$, so both points supplying the coordinates are in the closed lower quadrant of the entry. Summation at fixed abscissa gives $1-H(x,n)+H(x-1,n)\le1$, and similarly on the other axis. $\square$

Index a matrix by the point supplying the first coordinate and the point supplying the second. Take one quarter of the matrix of $\Lambda$ and one quarter of its transpose, and complete the residual margins on the diagonal to obtain $P$. Each diagonal entry is between $1/2$ and one. The resulting measure $\lambda_P$ of coordinatewise maxima satisfies on every rectangle
$$
                    (N+\Lambda)/2\le\lambda_P\le N+\Lambda/2 ,
$$
where $N$ as a measure counts input points.

## 2. Growth and exceptions

**Theorem 2.** Simultaneously at all $p$,
$$
             |\{z\le p:\lambda_P([z,p])<k/8\}|
                               \le C k\ln Z(p) ,                   \tag{2}
$$
with $C$ absolute. Counting only exceptions strictly larger than a grid point $u\le p$ in both coordinates, one can replace the right side by $C k\ln(Z(p)/Z(u))$.

*Proof.* Put $W=Z(p)$ and write
$$
        A_z=Z(x_z-1,Y),\quad B_z=Z(X,y_z-1),\quad
        D_z=Z(x_z-1,y_z-1).
$$
For each exception,
$$
       N([z,p])+\Lambda([z,p])
             =2N([z,p])+k\ln{A_z B_z\over W D_z}<k/4.              \tag{3}
$$
In particular $N([z,p])<k/4$. The weights in (1) from this rectangle sum to at most $(k/4)sW<W/2$, as $ks\le\exp(1)-1$. All other contributions to $W$ are counted in $A_z$ or $B_z$. At least one of them is thus at least $W/4$.

If $A_z\ge W/4$, then $D_z\ge\exp(-1/4)B_z/4$ by (3). The increase of $Z(X,\cdot)$ at $y_z$ is $sD_z$, giving a factor at least $1+\exp(-1/4)/(4k)$. The other case gives the same factor along the first axis. Assign each exception to one of the axes. The coordinates are distinct on each axis, so the factors multiply. For the local assertion start at the corresponding coordinate of $u$. $\square$

For instance, if $1\le k\le n$ and $Z(n,n)\le(4n/k)^b$, then at most $Cb k\ln(4n/k)$ points are exceptions at threshold $k/8$.

## 3. An antichain interleaved with a long chain

Take positive integers $k,m$. In increasing order of the first coordinate put $m$ groups, each with a high point $d_i$ followed by $k$ low points. The low ordinates increase from one to $mk$ throughout the list, while the high ones decrease from $mk+m$ to $mk+1$. Set $n=m(k+1)$ and $p=(n,n)$.

**Proposition 3.** For the symmetric completion $P$ specified above, each $[d_i,p]$ receives mass at most two.

*Proof.* No high point can precede another point in an increasing chain. The low points form a chain, whence
$$
       D_{d_i}=\exp(i-1),\qquad
       {A_{d_i}\over D_{d_i}}
       \le 1+{s\over \exp(1)-1}\le1+1/k .
$$
The rectangle of a high point contains just that input point. The equality in (3) with $B_{d_i}\le W$ gives $\Lambda([d_i,p])\le 1+k\ln(1+1/k)\le2$. The upper bound for the completed measure proves the claim. $\square$

For $m=k^2$ and growing $k$ this particular rule can thus have far more than $k\ln(4n/k)$ exceptions at threshold $k/8$, even at the full corner. This leaves the unrestricted permutation assertion open.
