# 1553　两端各一个射影参数的双线性读数，闭路共用一个不动点

2026-12-25 UTC · 手册第 2 问 · [加法读数](1492_multiplicative_lists_for_sums_of_local_real_readings.md#main) · [五维的秩四条件](1527_the_five_dimensional_weak_net_cut_needs_only_matrices_of_rank_four.md#english) · [English proof](#english)

<a id="main"></a>
## 1　结论

行端、列端各有一个任意实射影参数。任意指定的边 $ij$ 给出
$$
             d_{ij}=X_i^{\mathsf T}D_{ij}Y_j,\qquad
               X_i,Y_j\in\mathbb R^2,\quad D_{ij}\in\mathbb Q^{2\times2}.
$$
各边的矩阵可完全不同，分子绝对值与正分母至多 $2^H$，$H\ge1$。有 $M\ge2$ 行，任意有限列。给定 $\gamma>0$，可在行上存 $O_\gamma(1)$ 个正数、列上存 $O_\gamma(M^\gamma)$ 个正数。每条非零边可用两端各一数的乘积估计，二进对数误差至多
$$
                        C M^2(H+\log_2 M).                           \tag{1}
$$
允许另乘任意行因子和列因子。边上的乘积项可与另外三项任意相消。矩阵 $D_{ij}$ 逐边改变，整个读数阵的普通秩可以任意大。

## 2　极小非零数的共同坐标

归一化端点，清除分母，将读数写成 $\det(X_i,T_{ij}Y_j)$。零秩边无事可做，秩一边分解成两端短整线性读数。每个端点只用最小非零量和一个普通尺度即可，见下文。可逆边上只需处理绝对值小于 $2^{-C_0 MH}$ 的极小值，$C_0$ 为足够大的绝对常数。

在极小边图的每个分量取生成树，把每个端点沿树搬到根，树路长度至多 $2M$。搬运矩阵 $P_v$、每条边的闭路矩阵
$$
                         L_{ij}=P_i T_{ij} P_j^{-1}
$$
都有 $O(MH)$ 位。树上相邻两点搬到根以后射影距离都极小。于是每个二次式 $Q_{ij}(Z)=\det(Z,L_{ij}Z)$ 清分母后在同一个实单位向量上都极小。如果没有共同的复射影根，选一个非零式和另至多两个式的短整线性组合就能得到两个互素二次式。它们的四个一次单项式倍数张成所有三次式，整矩阵行列式绝对值至少一，与单位向量上同时极小矛盾。

把共同根送到无穷远点。变换只用同一个至多二次的数域，所有边同时上三角化。若变换后的端点是 $(u_i,v_i),(u_j,v_j)$，则行列式化为
$$
                 v_i v_j(d\,u_i/v_i-a\,u_j/v_j-b).
$$
括号内是加法问题。把至多二次的系数在基底中展开，实、虚部分别应用 [1492 的定理 1](1492_multiplicative_lists_for_sums_of_local_real_readings.md#english)。取绝对值较大的分量。分母为零时直接分离乘积。详见下文。

这个条件容许任意多个彼此独立的端点实数。把一般秩四非零读数写成这类边仍是额外假设。

<a id="english"></a>
# Short bilinear readings and a common fixed point on the projective line

**Abstract.** Each endpoint carries an arbitrary real two-vector. Each edge carries its own rational bilinear form of bounded bit size. We approximate nonzero values by products from two short lists, one per endpoint. The logarithmic error is polynomial in the number of rows and linear in the coefficient bit bound, independently of the number of columns. On each connected component of sufficiently small invertible readings, transport along a spanning tree makes every edge transformation fix the same projective point. This reduces the problem to additive readings over one field of degree at most two.

## 1. The estimate

There are $M\ge2$ rows and any finite number of columns. Specify any subset of the entries and put
$$
       d_{ij}=X_i^{\mathsf T}D_{ij}Y_j,\qquad
       X_i,Y_j\in\mathbb R^2,\quad D_{ij}\in\mathbb Q^{2\times2}.
$$
Assume that all absolute numerators and positive denominators in the matrices are at most $2^H$, with $H\ge1$. The matrices may be different on every edge.

**Theorem 1.** For each $\gamma>0$ there are lists of positive numbers, of lengths $O_\gamma(1)$ per row and $O_\gamma(M^\gamma)$ per column, such that for every specified $d_{ij}\ne0$ some row entry $u$ and column entry $v$ satisfy
$$
                  \left|\log_2\frac{|d_{ij}|}{uv}\right|
                       \le C M^2(H+\log_2 M).                      \tag{1}
$$
Here $C$ is absolute. Additional arbitrary row and column factors are allowed. In particular the reading can have four terms $a_{ij}x_i y_j+b_{ij}x_i+c_{ij}y_j+d'_{ij}$ with the two parameters arbitrary and real.

We use the [additive theorem of Note 1492](1492_multiplicative_lists_for_sums_of_local_real_readings.md#english). For readings $p_{ij}\cdot x_i+q_{ij}\cdot y_j$ in fixed endpoint dimensions with rational coefficients of bit bound $B$, it supplies lists of the indicated lengths with logarithmic error $O(M(B+\log_2 M))$. More specifically, for each nonzero reading one number from one of the endpoint lists suffices. One can use one on the other endpoint. That result follows from [leading positions of sums of subspaces](1491_leading_positions_of_sums_of_subspaces.md#english). Below we use no restriction on the ordinary rank of the array of readings.

## 2. Normalization and short transport

Drop zero endpoint vectors and give the others Euclidean norm one. At the end multiply back their norms and any additional absolute factors. Clearing denominators separately and applying a fixed quarter turn gives the readings
$$
                              \det(X_i,T_{ij}Y_j)
$$
with integral $T_{ij}$ of entries at most $2^{O(H)}$ in absolute value. Returning to the original scale costs $O(H)$ in (1) even if this factor depends on the edge.

For rank one, split the bilinear form into two integer linear forms divided by a nonzero integer pivot, all of bit size $O(H)$. At each unit vector $Z$, the nonzero $|w\cdot Z|$ with integer $w$ of that size are covered by two values within factors $2^{O(H)}$. Indeed take a vector attaining the smallest nonzero value among the allowed forms. All proportional forms differ from it by factors $2^{O(H)}$. For any independent pair the larger reading is at least $2^{-O(H)}$ by inversion of an integral matrix of determinant at least one in magnitude. Thus one and the smallest nonzero value suffice. This settles rank one, and rank zero has no nonzero entries.

Use one for each endpoint on invertible edges of magnitude at least
$$
                              \epsilon=2^{-C_0 MH},
$$
where $C_0$ will be an absolute constant. Consider each connected component of the remaining invertible edges, including zeros if desired. Orient the map of an edge from its column to its row, using the inverse in the other direction. Fix a root and a spanning tree. Write $P_v$ for the product mapping vertex $v$ to the root along its tree path, with $P_{\rm root}=I$. Every simple path has at most $2M$ edges because it alternates between the sides. Products of that length have rational entries with a common denominator and absolute numerators of $O(MH)$ bits. This follows by using scalar denominators for each matrix and multiplying integral matrices of bounded size. The same estimates hold for their inverses, and for
$$
                        L_{ij}=P_i T_{ij}P_j^{-1}.                  \tag{2}
$$
All constants in such height bounds are independent of $C_0$.

For unit representatives in the real projective line use distance $\min(\|x-y\|,\|x+y\|)$. It is a metric, and is at most $\sqrt2|\det(x,y)|$. Write $Z_v$ for the unit normalization of the original vector transported by $P_v$. Norms of transported unit vectors before normalization lie between $2^{-O(MH)}$ and $2^{O(MH)}$ by the bounds on both matrices and inverses. For an edge, the determinant of $P_i X_i$ and $L_{ij}P_jY_j$ is $\det(P_i)\det(X_i,T_{ij}Y_j)$. Thus
$$
                        |\det(Z_i,L_{ij} Z_j)|
                                \le 2^{O(MH)}\epsilon.
$$
On tree edges $L_{ij}=I$. Summing along a tree path shows that all $Z_v$ have distance at most $2^{O(MH)}\epsilon$ from the root vector $Z$. Changing signs as needed and using the matrix bounds now gives
$$
                  |Q_{ij}(Z)|\le 2^{O(MH)}\epsilon,\qquad
                  Q_{ij}(z)=\det(z,L_{ij}z),                       \tag{3}
$$
also after clearing each quadratic's denominator.

## 3. The common fixed point

**Lemma 2.** For an absolute choice of $C_0$, all matrices (2) of a component fix a common point of the complex projective line. That point has homogeneous coordinates in a single number field of degree at most two and logarithmic height $O(MH)$ in the explicit sense used below.

**Proof.** If the quadratics are all zero take the point $(1,0)$. Otherwise take a nonzero integral quadratic $Q$ among them. Suppose there is no common projective root. At each of its at most two distinct complex roots choose an integral quadratic nonzero there. A combination $Q'=Q_1+tQ_2$ with $t\in\{0,1,2\}$ avoids both roots, since each root forbids at most one value. For a single root one chosen quadratic suffices.

The four cubics $z_1Q,z_2Q,z_1Q',z_2Q'$ are independent. Any dependence would give a linear multiple of $Q$ equal to a linear multiple of $Q'$, impossible by coprimality unless both vanish identically. Their coefficient matrix in the binary cubic monomials has nonzero integral determinant, and inverse entries of magnitude at most $2^{O(MH)}$ by cofactors. By (3) all cubic monomials at $Z$ have magnitude at most $2^{O(MH)}\epsilon$. At least one has magnitude at least $2^{-3/2}$. Fixing $C_0$ greater than the absolute constants in these estimates gives the contradiction.

At a common root other than $(1,0)$ write the point as $(\alpha,1)$. The number $\alpha$ satisfies an integer polynomial of degree at most two and bit size $O(MH)$. Thus it has magnitude at most $2^{O(MH)}$. If rational it has numerator and denominator of $O(MH)$ bits. Otherwise use the basis $1,\alpha$, with the expression for $\alpha^2$ in that basis having rational coefficients of $O(MH)$ bits. This proves the assertion. $\square$

## 4. An additive problem in one chart

Choose $S=I$ for the root $(1,0)$ and otherwise take
$$
                    S=\begin{pmatrix}0&1\\1&-\alpha\end{pmatrix}.
$$
It sends the chosen point to $(1,0)$ and has determinant of modulus one. Every $S L_{ij} S^{-1}$ now has the form
$$
                         \begin{pmatrix}a&b\\0&d\end{pmatrix},
                         \qquad ad\ne0.
$$
The three coefficients have rational coordinates of $O(MH)$ bits in the indicated field basis, by (2) and Lemma 2. Each of $a,d$ has absolute value between $2^{-O(MH)}$ and $2^{O(MH)}$, using their product $\det L_{ij}$ for the lower bound.

Use unnormalized vectors $(u_i,v_i)=SP_iX_i$ and $(u_j,v_j)=SP_jY_j$. The new determinant differs by the nonzero factor $\det(SP_i)$ from the determinant before transport. Its magnitude factor costs $O(MH)$ on a logarithmic scale. If $v_i v_j\ne0$ the new determinant equals
$$
                   v_i v_j\left(d\,u_i/v_i-a\,u_j/v_j-b\right).    \tag{4}
$$
For an endpoint with $v\ne0$ put $z=u/v$ there. In the quadratic case supply the real and imaginary parts of $z,\alpha z,1,\alpha$ as local data. In the rational case $z,1$ suffice. Both parts of the parenthesis in (4) are additive readings of bounded dimension with rational coefficient bit bound $O(MH)$, by expanding $a,b,d$ in the field basis. Apply the additive theorem to each part and take the union of the lists, adjoining one before scaling by $|v|$ at each endpoint. A nonzero complex number has a real or imaginary part of magnitude at least its modulus divided by $\sqrt2$. This proves (1) for (4).

When $v_i=0$ the determinant is $d u_i v_j$, and when $v_j=0$ it is $-a v_i u_j$. The nonzero local magnitudes $|u|,|v|$ suffice by the coefficient bounds. Each vertex belongs to just one component of the small-edge graph. Hence the component choices do not accumulate at a vertex. Adding the lists for the other cases and undoing the initial normalizations proves Theorem 1. $\square$

The theorem allows arbitrary bilinear cancellation when the endpoints each supply one projective parameter and the coefficients have the stated height. The [rank-four condition in dimension five](1527_the_five_dimensional_weak_net_cut_needs_only_matrices_of_rank_four.md#english) would require a representation or estimate for more general readings.
