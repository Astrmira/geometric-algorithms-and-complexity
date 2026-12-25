# 1520　非负仿射损失只付最大矩形，取整超平面的两种证书相差一个对数

2026-12-25 UTC · 手册第 2 问 · [公共邻点曲线](1517_projecting_halfspace_incidences_and_the_profile_of_common_neighbors.md#main) · [符号下界](1518_a_sign_rank_six_witness_for_rounded_lines_and_positive_error_density.md#main) · [傅里叶证明](1276_a_common_squared_loss_and_a_finite_fourier_proof_for_the_rounded_rows.md) · [English proof](#english)

<a id="main"></a>
## 1　非负损失可以去掉求和

给 $n$ 个点 $x_j\in\mathbb R^d$、公用高度 $g_j$ 和 $m$ 个仿射函数 $L_i$，记
$$
                       a_{ij}=g_j-L_i(x_j)\ge0 .
$$
指定 $E>0$ 个 $a_{ij}\le1$ 的位置。令 $B_u$ 是全部位置满足 $a_{ij}\le u$ 的最大子矩形面积，行列允许任意选。若矩阵秩为 $r\ge1$，则
$$
                       f_d(2mn/E)\ge E/(4B_{4r}).                  \tag{1}
$$
若只愿意把门槛放宽到 $1+\delta$，$0<\delta\le1$，仍有
$$
             f_d(2mn/E)\ge c_d\delta^{\lfloor(d+1)/2\rfloor+2}
                                    E/B_{1+\delta}.                \tag{2}
$$
这不需要控制所有中间大小矩形。对一处刺点，任意命中行上的表示，在所有命中行上的期望损失都至多二。给所有命中行指定同一批列，取其中平均损失至多二的列就够。选绝对行列式最大的列基后，至少一半命中行在整批列上的损失同时有界。

## 2　一个能看出差别的例子

在 [取整超平面表](1274_dual_widths_for_rounded_hyperplanes_double_the_leading_lower_exponent.md#grid)上，行列数均为 $\Theta_s(M^{s+1})$，关联数是 $M^{2s+1}$。用未取整残差的平方为损失，任意固定 $u\ge1$ 都有 $B_u=\Theta_{s,u}(M^s)$。精确取整图的公共邻点数之和却是 $\Theta_s(M^s\log M)$。所以 (1) 恢复一般下界 $f_{\binom{s+3}2-2}(R)=\Omega_s(R^{s+1})$，而只用 [公共邻点数求和](1517_projecting_halfspace_incidences_and_the_profile_of_common_neighbors.md#main)会少一个对数。比较的是两份证书，弱网下界本身没有再次提高。

<a id="english"></a>
# A rectangle bound for nonnegative affine losses

**Abstract.** For a nonnegative loss given by a common height minus an affine function, we bound the cost of a piercing point by a single maximum rectangle area at an enlarged threshold. The enlargement may be arbitrarily small at a cost depending on the dimension and the enlargement. On the rounded hyperplane construction this recovers the power lower bound without a logarithmic loss. The sum of the common-neighbor profile of the exact graph is larger by a logarithmic factor.

## 1. Two bounds using rectangle area

Let $x_j\in\mathbb R^d$ be a list of $n$ points, and let $L_i$, $1\le i\le m$, be affine functions. Given heights $g_j$, assume
$$
                 a_{ij}=g_j-L_i(x_j)\ge0\quad\text{for all }i,j .
$$
Select any $E>0$ positions with $a_{ij}\le1$. Let $B_u$ be the largest area $|I||J|$ such that $a_{ij}\le u$ throughout $I\times J$. Write $f_d(R)$ for the worst minimum size of a weak $1/R$-net for all convex sets. Lists with repetitions are allowed. The same bound for lists follows from the set version by perturbing the labels, taking nets in a fixed compact ball, and passing to a limit for the finitely many subset hulls.

**Theorem 1.** Put $r=\max(1,\operatorname{rank} a)$ and $q=\lfloor(d+1)/2\rfloor$. For all $R\ge1$ and $0<\delta\le1$ we have
$$
 E\le mn/R+ f_d(R)\min\{2B_{4r},\ C_d\delta^{-q-2}B_{1+\delta}\}.      \tag{3}
$$

Use on each row all hulls of at least $n/R$ selected columns. Fix a piercing point $z$ of a net, and let $I$ be the rows on which it pierces at least one test. Skip an empty $I$. For every pierced test on row $i$ take any convex representation of $z$ by columns of that test, with distribution $\lambda$. Then
$$
                  L_h(z)\le\mathbb E_\lambda g\le L_i(z)+1
                                                \quad(h\in I).
$$
Thus the $L_i(z)$ on $I$ lie in an interval of length at most one, and $\mathbb E_\lambda a_{hj}\le2$ for all $h\in I$, with $j$ drawn from $\lambda$.

Let $S$ consist of all columns with mean over $I$ at most two. Each pierced test on every row of $I$ contains a column of $S$, by averaging over its own representation. In the submatrix on $I\times S$ take a nonsingular minor of maximum absolute determinant among minors of the full submatrix rank $r'$. If $r'=0$ the entire rectangle is available. Otherwise each column on $I$ is a linear combination of the $r'$ basis columns with all coefficients of absolute value at most one, by column replacement. At least half the rows have sum at most $4r'$ across those basis columns. Nonnegativity implies all entries of these rows throughout $S$ are at most $4r'$. Hence $|I||S|\le2B_{4r}$. Mark the selected columns in $S$ on every row in $I$.

For the other bound partition $I$ into at most $1+2/\delta$ groups of $L_i(z)$-diameter at most $\delta/2$. In one such group $I'$ of size $t$ the expectation of every group loss under each of its representations is at most $1+\delta/2$. As before it suffices to mark columns of mean group loss at most $1+\delta/2$. Each such column has at least $\delta t/4$ group entries at most $1+\delta$, by Markov's inequality.

The columns lie in $\mathbb R^{d+1}$ with coordinates $(x_j,g_j)$, and the latter incidences are halfspace tests. At most
$$
                        C_d\delta^{-q-1}B_{1+\delta}/t              \tag{4}
$$
columns have that many incidences. Indeed, in a degree class $[k,2k)$ with $k$ dyadic, $k\ge2$, use a $2k$-shallow cutting with at most $k/2$ crossing planes per cell, taking depth $\min(t,2k)$. It has $O_d((t/k)^q)$ cells by the shallow cutting theorem as stated in [Chan and Har-Peled, Section 3.1](https://arxiv.org/pdf/2112.14829#page=7). In each occupied cell $k/2$ halfspaces contain all its columns. Thus there are at most $2B_{1+\delta}/k$ such columns per cell. Bound the class $k=1$ by $t B_{1+\delta}$ and sum over $k>\delta t/8$. Finite signs can be made strict before taking the cutting as in Note 1517. This gives (4).

The number of marks per group is at most $t$ times (4). Summing over the groups gives the second cost in (3). Either choice of marks leaves fewer than $n/R$ unmarked selected columns on each row after using all net points, which proves the theorem. $\square$

## 2. A sharp profile gap

Take integer rows $(a,b)\in[0,M)^s\times[0,M)$ and columns $(x,y)\in[0,M)^s\times[0,(s+1)M)$ for fixed $s\ge1$. Let the selected graph $G$ have $y=b+\lfloor a\cdot x/M\rfloor$, and use
$$
                   a_{(a,b),(x,y)}=(y-b-a\cdot x/M)^2 .
$$
In this formula $a$ inside the parentheses denotes the slope vector. The number of selected entries is $M^{2s+1}$. Expanding the square uses common height $y^2$ and affine functions on the coordinates $x,y,(x_i x_j)_{i\le j},(x_i y)_i$. Thus $d=\binom{s+3}2-2$ and $r\le d+2$.

**Proposition 2.** For every fixed $u\ge1$,
$$
                 B_u=\Theta_{s,u}(M^s),\qquad
                 P(G)=\Theta_s(M^s\log(2M)),                       \tag{5}
$$
where $P$ is the sum over $t$ of the largest number of common neighbors of $t$ rows.

For a rectangle at threshold $u$ let $A,X$ be its sets of slope and horizontal vectors. Each such vector accounts for at most $2\sqrt u+1$ choices of its remaining coordinate, by comparison with one entry on the opposite side. For all pairs of slopes and pairs of horizontal vectors,
$$
                  |(a-a')\cdot(x-x')|\le4\sqrt u\,M .               \tag{6}
$$
This follows by subtracting four signed residuals. Thicken each vector by adding $[-1/2,1/2]^s$. Let $K,H$ be the convex hulls of the thickened sets $A,X$, respectively. Then $\operatorname{vol}(K)\ge|A|$ and $\operatorname{vol}(H)\ge |X|$ by disjoint interiors. Inequality (6) continues to hold with $C_{s,u} M$ on $(K-K)\times(H-H)$ by expansion and convexity.

Choose $s$ vectors $v_i\in K-K$ of maximum absolute determinant $V>0$. By column replacement $K-K$ is contained in the image of $[-1,1]^s$ under the matrix of columns $v_i$. Thus $\operatorname{vol}(K)\le2^s V$. The set $H-H$ satisfies $|v_i\cdot h|\le C_{s,u}M$ for each $i$, so $\operatorname{vol}(H)\le(2C_{s,u}M)^s/V$. This proves the rectangle upper bound. One complete selected row gives the lower bound.

Now $P(G)=O_s(M^s\log(2M))$ by the rectangle bound at $u=1$ and the harmonic sum. For each $1\le t\le M$ use the $t$ rows with zero intercept and slope vectors $j e_1$, $0\le j<t$. They all contain every column with $y=0$ and $0\le x_1<M/t$. This gives at least $M^s/t$ common columns at each $t$, proving (5).

Taking $R=2(s+1)M$ in (3) recovers $f_d(R)=\Omega_s(R^{s+1})$, also for all sufficiently large $R$ by rounding $M$ down. Formula (5) shows exactly the extra logarithm paid by the profile certificate on this graph. The weak-net exponent itself was established in Note 1274. $\square$
