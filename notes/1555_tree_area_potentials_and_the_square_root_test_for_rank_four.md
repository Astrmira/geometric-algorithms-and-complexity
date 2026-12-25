# 1555　沿树累加有向面积，在秩四剩余问题中排除平方根精度的仿射对应

2026-12-25 UTC · 手册第 2 问 · [逐边精度](1554_edge_scale_transport_and_one_reciprocal_step_for_projective_distances.md#main) · [加法读数](1492_multiplicative_lists_for_sums_of_local_real_readings.md#english) · [五维充分条件](1527_the_five_dimensional_weak_net_cut_needs_only_matrices_of_rank_four.md#main) · [English proof](#english)

<a id="main"></a>
## 1　哪些标量读数现在已能处理

秩四矩阵可以分成有界多个图表，在每个图表上，去掉两端各自的倍数后，读数是
$$
                h_{ij}=y_j-b_i-a_i\cdot x_j,\qquad
                         a_i,x_j\in[-8,8]^2 .
$$
给定 $M\ge2$ 行、任意有限列及 $H\ge1$。只选取满足以下条件的非零项。每项可各自选一个可逆有理仿射变换 $T_{ij}$，有理数分子绝对值与正分母不超过 $2^H$，使
$$
                   \|a_i-T_{ij}(x_j)\|^2\le 2^H |h_{ij}| .        \tag{1}
$$
则这部分已经有 [1527](1527_the_five_dimensional_weak_net_cut_needs_only_matrices_of_rank_four.md#english) 需要的表长，二进对数误差 $O(M^2(H+\log_2 M))$。变换可以逐边更换，主部可以不是对称矩阵。对于任意固定 $A>0$，取 $H=M^A$ 就可只研究**所有**上述对应都失效的非零项。后者必有 $|h_{ij}|\le 2^{-M^A+O(1)}$。

## 2　有向面积为什么出现

把 (1) 中的距离作最小生成森林的边权。沿树把端点坐标搬到根，得到每个端点上的向量 $z_v$。对任一边 $ij$，整条树路都在尺度 $2^{O(MH)}\|a_i-T_{ij}(x_j)\|$ 内。需要估计的是两端任意坐标的乘积。对称部分可用两端的同点乘积相加，再扣除一个二阶误差。反对称部分取
$$
                  P_v=\sum_{u\to w\ {\rm 沿根到}\ v}z_u\wedge z_w .
$$
$P_j-P_i$ 和 $z_i\wedge z_j$ 相差的是闭路的有向面积。以 $z_i$ 为原点三角剖分，该误差仍为二阶。于是所有混合乘积都有只涉及两端局部数据的加法近似。

若二阶误差远小于读数，直接用加法近似。否则，条件 (1) 使距离的平方本身就是足够好的估计，而每个坐标差本来就是加法读数。两种情况各备一套表即可。

该证明还容许任意固定次数的混合多项式。五维用到的是两个二维向量相乘的一次情形。这里没有从极小的标量读数反推 (1)。

<a id="english"></a>
# Area along a spanning tree and a square-root test for rank four

**Abstract.** For a scalar bilinear reading the two endpoints need not be close. We handle the part on which a short rational affine identification does put them within a multiple of the square root of the absolute reading. The identification can vary with the edge and can have nonsymmetric linear part. A sum of oriented areas along a tree reduces mixed products to additive readings with a quadratic error. In the rank-four matrix problem this leaves only very small point-plane residuals for which all such identifications fail.

## 1. Readings and an affine test

Throughout, a rational coefficient has bit bound $H$ if its absolute numerator and positive denominator are at most $2^H$. Let a bipartite graph have $M\ge2$ rows and any finite number of columns. At each vertex take a real vector of fixed dimension $q$, written $a_i$ or $x_j$, with coordinates of magnitude at most $2^H$, $H\ge1$. In addition allow arbitrary real data $u_i,v_j$ of fixed dimensions. On each edge let
$$
             h_{ij}=p_{ij}\cdot u_i+r_{ij}\cdot v_j+F_{ij}(a_i,x_j)
$$
where the polynomials have bounded degree $D$ and all coefficients, including those of the linear parts, are rational of bit bound $H$.

**Theorem 1.** Consider the nonzero entries admitting an invertible affine map $T_{ij}$ with rational coefficients of bit bound $H$ such that
$$
                         d_{ij}^2\le 2^H|h_{ij}|,\qquad
                         d_{ij}=\|a_i-T_{ij}(x_j)\|.                \tag{1}
$$
For each $\gamma>0$ there are lists of positive numbers of lengths $O_\gamma(1)$ at each row and $O_\gamma(M^\gamma)$ at each column, such that for each of these entries some values $U,V$ at its two ends satisfy
$$
                   \left|\log_2\frac{|h_{ij}|}{UV}\right|
                           \le C M^2(H+\log_2 M).                  \tag{2}
$$
Constants may depend on the fixed dimensions and degree. Extra nonzero factors depending on a single endpoint can be restored at the end. The choice of affine map is independent on each edge.

## 2. A local expression for the area of an open path

For vectors $w_v$ on the vertices of a rooted tree in a fixed coordinate space define
$$
             P_v=\sum_{u\to z\ \text{on the path from the root to }v}
                                         w_u\wedge w_z .
$$
This is a vector of alternating two-coordinate products. If all $l+1$ positions on the path $i=v_0,\ldots,v_l=j$ are within $t$ of $w_i$, then
$$
                   \|P_j-P_i-w_i\wedge w_j\|\le l t^2.             \tag{3}
$$
Indeed the common part of the two root paths cancels, and the left-hand vector is
$$
                 \sum_{\nu<l}(w_{v_\nu}-w_i)
                                  \wedge(w_{v_{\nu+1}}-w_i).
$$
For any coordinates $r,s$ it follows that $2w_{i,r}w_{j,s}$ is within $(l+1)t^2$ of
$$
          w_{i,r}w_{i,s}+w_{j,r}w_{j,s}+(P_j-P_i)_{rs}.             \tag{4}
$$
Use the alternating part from (3). The error in the symmetric part is the product $(w_{i,r}-w_{j,r})(w_{i,s}-w_{j,s})$. Each term of (4) is local to one vertex. In particular the construction requires no symmetry of the coefficients used to combine the mixed products.

## 3. Transport and polynomial evaluation

Choose one map per retained edge. Take a minimum spanning forest for the distances $d_e$, including zero distances. Give each component a root. Transport by the affine maps from column to row, and their inverses from row to column, along tree paths to the root. This gives affine maps $P'_v$ with rational coefficients of bit bound $O_q(MH)$, as do their inverses. In fact each path has at most $2M$ edges and one can multiply homogeneous matrices with a common denominator for each factor. Put
$$
                       z_i=P'_i(a_i),\qquad z_j=P'_j(x_j).
$$
The vectors have norm at most $2^{O_q(MH)}$. On a tree edge $e=ij$ we have $P'_i T_e=P'_j$, so
$$
                        \|z_i-z_j\|\le 2^{O_q(MH)} d_e .
$$
For any edge $e$ each tree edge on the path between its ends has distance at most $d_e$ by minimality. Consequently the whole path lies within $2^{O_q(MH)}d_e$ of its first position.

Let $w_v$ be the vector of monomials of degree at most $D$ in $z_v$, including one. By factoring differences of products, the $w$-path stays within $2^{O_{q,D}(MH)}d_e$ of its initial value. Replacing $a_i,x_j$ by the inverse affine transforms of $z_i,z_j$ expresses $F_{ij}$ as a bilinear form in $w_i,w_j$ with rational coefficients of bit bound $O_{q,D}(MH)$. Apply (4) term by term, also on nontree edges. We have expressed each reading up to an error as
$$
          h_{ij}=A_{ij}+E_{ij},\qquad |E_{ij}|\le 2^{C_1 MH}d_{ij}^2 ,
                                                                        \tag{5}
$$
where $A_{ij}$ is an additive reading in fixed-dimensional endpoint data. These data consist of the original local data, the products of pairs of coordinates of $w_v$ and the components of $P_v$ from Section 2. The rational coefficients have bit bound $O(MH)$. In particular no vector of length equal to the degree of a graph vertex occurs here.

## 4. Two uses of the additive estimate

On entries where $2^{C_1 MH}d_{ij}^2\le |h_{ij}|/2$, equation (5) makes $|A_{ij}|$ comparable to $|h_{ij}|$ within factor two. Apply [the additive theorem of Note 1492](1492_multiplicative_lists_for_sums_of_local_real_readings.md#english) with bit bound $O(MH)$, giving (2). It covers a nonzero reading by one entry at one endpoint. Adjoin one at both ends to express this as a product.

On the other entries,
$$
                 2^{-C_1 MH-1}|h_{ij}|<d_{ij}^2\le 2^H|h_{ij}|.
$$
Every coordinate of $a_i-T_{ij}(x_j)$ is already an additive reading in fixed dimension, with one adjoined as a constant coordinate. Apply the same theorem to each coordinate and square the stored positive values. A largest absolute coordinate is at least $d_{ij}/\sqrt q$. The resulting estimate satisfies (2). The union of the lists proves Theorem 1. $\square$

## 5. Restricting the remaining rank-four question

Let $\mathcal L(4)$ be the [matrix hypothesis of Note 1527](1527_the_five_dimensional_weak_net_cut_needs_only_matrices_of_rank_four.md#main). It asks for the lengths of Theorem 1 and error at most $M^B$ on a binary logarithmic scale for every rank-at-most-four matrix, for some fixed $B$ depending on $\gamma$.

**Corollary 2.** Fix any $A>0$. In this hypothesis it is equivalent to require the list bound only for arrays
$$
               h_{ij}=y_j-b_i-a_i\cdot x_j,\qquad
                     a_i,x_j\in[-8,8]^2,\quad y_j,b_i\in[-8,8],
$$
and only on the nonzero entries for which every invertible affine map $T$ of rational bit bound $M^A$ satisfies
$$
                    \|a_i-T(x_j)\|^2>2^{M^A}|h_{ij}|.              \tag{6}
$$

**Proof.** These are restrictions of rank-at-most-four arrays, giving necessity. Conversely factor an arbitrary rank-at-most-four array as dot products of real four-vectors, discard zero vectors, and normalize each by its largest absolute coordinate. Keep the extracted factors at the corresponding endpoints. Absolute entries at least $1/2$ are covered directly by one. For any smaller entry use an index $k$ of a unit absolute coordinate at the row. Some index $l\ne k$ at the column has absolute coordinate at least $1/8$. Otherwise the column has a unit absolute coordinate at $k$, and the absolute dot product is greater than $1-3/8$. Divide the row by its coordinate at $k$ and the column by its coordinate at $l$. Their dot product has the asserted form, using the two remaining coordinates and changing the appropriate signs. The extracted divisors are again vertex factors in each fixed chart.

For each of the twelve charts use the proposed bound on (6) and Theorem 1 with $H=M^A$ elsewhere. Restore local factors and take unions. The extra logarithmic error is polynomial in $M$, as required. This proves the equivalence. $\square$

Taking the identity map in (6) already forces $|h_{ij}|\le 512\,2^{-M^A}$. By [Note 1527](1527_the_five_dimensional_weak_net_cut_needs_only_matrices_of_rank_four.md#english), solving the remaining question for every $\gamma>0$ would give weak nets of size $O_\xi(R^{3+\xi})$ in dimension five. Neither (1) nor a bound on the entries in (6) is automatic from the rank assumption alone.
