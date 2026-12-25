# 1554　最小生成树保留每条边的精度，一次倒数迭代处理任意固定维的射影距离

2026-12-25 UTC · 手册第 2 问 · [射影直线的证明](1553_short_bilinear_readings_and_a_common_fixed_point_on_the_projective_line.md#main) · [加法读数](1492_multiplicative_lists_for_sums_of_local_real_readings.md#english) · [English proof](#english)

<a id="main"></a>
## 1　任意固定维的结论

给每个行、列端点一个任意非零实 $q$ 维向量，每条边一个可逆有理矩阵 $T_{ij}$，位数至多 $H$。$q\ge2$ 固定。对
$$
                       \|X_i\wedge T_{ij}Y_j\|_2
$$
的所有非零值，仍能用行列各自的表中各取一个数相乘来估计。在 $M\ge2$ 行、任意有限列上，行长 $O_{q,\gamma}(1)$、列长 $O_{q,\gamma}(M^\gamma)$，二进对数误差 $O_q(M^2(H+\log_2 M))$。允许指定任意子边集。除以两个向量的长度，换成射影距离也成立。$q=2$ 包含 [1553](1553_short_bilinear_readings_and_a_common_fixed_point_on_the_projective_line.md#english) 的可逆情形。

## 2　两个关键选择

端点单位化，用边的外积长度作权取最小生成森林。搬运到根以后，边 $e$ 两端 $x,y$ 的射影距离以及 $x,L_e y$ 的射影距离都至多为 $2^{O_q(MH)}$ 乘该边本身的权 $w_e$。第一条估计用到了树路上没有更重的边，第二条直接来自线性换元。在精度足够高的边上取同一坐标 $k$ 归一到 $x_k=y_k=1$，写
$$
 \lambda=(L_e y)_k,\qquad b=(L_e^{-1}y)_k,\qquad
 P=2b-\lambda b^2 .
$$
由 $L_e y-\lambda y$ 很小得到 $1-\lambda b$ 很小，一次倒数迭代给出
$$
                        1-\lambda P=(1-\lambda b)^2 .
$$
因此用 $x-P L_e y$ 代替 $x-L_e y/\lambda$ 的误差是该边精度的二次量。现在每个分量只含左端一次项和右端至多四次项，系数是短有理数。直接应用 [1492](1492_multiplicative_lists_for_sums_of_local_real_readings.md#english)。全程不要求共用实不动点，也不用分解特征多项式。

这里的几何条件是两个方向接近。$q\ge3$ 时，单个内积极小只给出接近一个超平面，后者仍然是更一般的问题。

<a id="english"></a>
# Transport at the scale of each edge and short lists for projective distances

**Abstract.** At each vertex take an arbitrary real projective point of fixed dimension. On every edge one may first move the point at one end by a different rational projectivity of bounded bit size. We estimate all resulting nonzero projective distances by products of two entries from short lists. The proof transports points along a minimum spanning forest and uses one polynomial step for a reciprocal. It only needs rational coefficients and works for transformations with multiple eigenvalues.

## 1. Statement

Write $\|x\wedge y\|$ for the Euclidean norm of the two by two minors of the two columns. The projective distance used below is
$$
                    \delta(x,y)=\frac{\|x\wedge y\|}{\|x\|\|y\|}.
$$
It is the sine of the acute angle between the lines. It is within a factor $\sqrt2$ of the smaller distance between unit representatives with either sign. We use the latter metric for summing errors.

**Theorem 1.** Fix an integer $q\ge2$ and $\gamma>0$. On any bipartite graph with $M\ge2$ rows and any finite number of columns give its vertices nonzero real $q$-vectors $X_i,Y_j$. To each edge assign any $T_{ij}\in{\rm GL}_q(\mathbb Q)$ with entries of absolute numerator and positive denominator at most $2^H$, $H\ge1$. For
$$
                            D_{ij}=\|X_i\wedge T_{ij}Y_j\|
$$
there are positive lists of length $O_{q,\gamma}(1)$ on each row and $O_{q,\gamma}(M^\gamma)$ on each column. For every $D_{ij}>0$ some row value $u$ and column value $v$ satisfy
$$
                 \left|\log_2\frac{D_{ij}}{uv}\right|
                         \le C_q M^2(H+\log_2 M).                   \tag{1}
$$
The conclusion holds also for $\delta(X_i,T_{ij}Y_j)$.

The case $q=2$ gives a second proof for the invertible matrices of [Note 1553](1553_short_bilinear_readings_and_a_common_fixed_point_on_the_projective_line.md#english). In larger dimension the theorem concerns all minors together. One small scalar inner product by itself need not imply that two directions are close.

## 2. Transport that preserves the error of every edge

Normalize endpoint vectors to unit norm and write
$$
              w_e=\|X_i\wedge T_e Y_j\|,\qquad e=ij.
$$
The original endpoint norms can be restored by multiplying the respective lists. For projective distance the correction factor on normalized inputs is between $2^{-O_q(H)}$ and $2^{O_q(H)}$, by rational inversion. In the proof let $B=2^{MH}$. All exponents implicit in $B^{O_q(1)}$ below depend only on $q$.

Use a minimum spanning tree in each nontrivial component, allowing zero weights. For any edge $e$ every tree edge of the path between its ends has weight at most $w_e$. Otherwise exchanging a heavier edge for $e$ reduces the weight. Map each vertex to its tree root by the path product $P_v$, using $T_e$ from column to row and $T_e^{-1}$ in reverse. Put
$$
                             L_e=P_i T_e P_j^{-1}.
$$
Thus $L_e=I$ on tree edges. Every simple path has length at most $2M$. The matrices $P_v,L_e$ and their inverses have entries of $O_q(MH)$ bits. Indeed each factor and its inverse have a common denominator and numerators of $O_q(H)$ bits. Multiply these denominators and the corresponding integral matrices. The additional factor in the largest entry for a product of length $l$ is at most $q^l$. Operator norms and inverse norms are consequently at most $B^{O_q(1)}$.

Write $\widehat X_i=P_i X_i$ and $\widehat Y_j=P_j Y_j$. For any edge we have
$$
             B^{-O_q(1)}w_e\le
             \delta(\widehat X_i,L_e\widehat Y_j)
                    \le B^{O_q(1)}w_e.                             \tag{2}
$$
This follows by applying $P_i$ to both columns and bounding its action and the inverse action on exterior squares. On the tree use $L_e=I$. Summing distances on the path between the ends of an arbitrary edge, using the weight bound on that path, yields
$$
                 \delta(\widehat X_i,\widehat Y_j)
                        \le B^{O_q(1)}w_e.                          \tag{3}
$$
Both estimates use the weight of the edge under consideration. A bound in terms of the largest weight of a component would not suffice.

## 3. Removing the denominator

Give every endpoint the value one. This suffices for $w_e\ge B^{-A_q}$, with $A_q$ an appropriately large constant fixed below. Consider a positive smaller edge. Choose an index $k$ of a largest absolute coordinate of $\widehat Y_j$. By (2) and (3), the $k$-th coordinate of both $\widehat X_i$ and $L_e\widehat Y_j$ has absolute value at least $1/(2\sqrt q)$ times the respective norm. Set
$$
 x=\widehat X_i/(\widehat X_i)_k,\qquad
 y=\widehat Y_j/(\widehat Y_j)_k,\qquad
 \lambda=(L_e y)_k,\qquad z=L_e y/\lambda .
$$
In the chart with coordinate $k$ equal to one all three vectors have bounded norm. There Euclidean distance and $\delta$ are comparable with constants depending only on $q$. Indeed the minors with $k$ contain the coordinate differences, and the wedge of two vectors equals the wedge of their difference with the second. In particular
$$
 \begin{aligned}
 \|x-y\|&\le B^{O_q(1)}w_e,\\
 B^{-O_q(1)} w_e&\le\|x-z\|\le B^{O_q(1)} w_e,\\
 \|L_e y-\lambda y\|&\le B^{O_q(1)}w_e .
 \end{aligned}                                                       \tag{4}
$$
The last line uses $|\lambda|\le B^{O_q(1)}$ and the first two lines.

Take $b=(L_e^{-1}y)_k$. Applying $L_e^{-1}$ to the last line of (4) and using $y_k=1$ gives
$$
                     |1-\lambda b|\le B^{O_q(1)}w_e .
$$
Define $P_e(y)=2b-\lambda b^2$. Since $1-\lambda P_e(y)=(1-\lambda b)^2$, we obtain
$$
       \|z-P_e(y)L_e y\|
            =\|z\||1-\lambda P_e(y)|\le B^{O_q(1)} w_e^2 .           \tag{5}
$$
All exponents in (2) through (5) can be fixed before choosing $A_q$. Choose $A_q$ so that the chart bounds hold and the right side of (5) is at most half the lower bound in the second line of (4). It follows that
$$
                  \|x-P_e(y)L_e y\|\asymp\|x-z\|.                   \tag{6}
$$
This is the only reciprocal approximation in the proof. In particular the possible failure of diagonalizability of a path product causes no loss.

## 4. Local data and list lengths

For each $k$ the data on a row are its normalized coordinates $x$ in that chart. On a column use the monomials of degree at most four of the normalized vector $y$. Ignore vertices where the chart is undefined. Each coordinate on the left of (6) before taking the norm is a rational linear reading of the row data plus a rational linear reading of the column data. Indeed $b,\lambda$ are linear in $y$, and $P_e(y)L_e y$ has degree at most four. All coefficients have bit bound $O_q(MH)$ by Section 2.

Apply [Note 1492, Theorem 1](1492_multiplicative_lists_for_sums_of_local_real_readings.md#english) separately to each chart and each coordinate on its assigned edges. This gives lists with the asserted lengths and logarithmic error $O_q(M(MH+\log_2 M))$ for nonzero readings. Adjoin one to allow the selected reading to be stored on either endpoint. Use a largest absolute coordinate in (6), which is within $\sqrt q$ of its Euclidean norm. The losses in (2), (4) and (6) together cost $O_q(MH)$ more in the logarithm. Taking the union over at most $q^2$ choices proves (1), including the initial normalization corrections. $\square$

A maximum norm on all the minors, or the distance between unit representatives minimized over signs, changes the logarithmic estimate by at most a constant depending on $q$.
