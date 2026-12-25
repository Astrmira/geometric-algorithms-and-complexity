# 1517　半空间关联投影少一维，用公共邻点数给凸集弱网作下界

2026-12-25 UTC · 手册第 2 问 · [平方误差方法](1276_a_common_squared_loss_and_a_finite_fourier_proof_for_the_rounded_rows.md) · [有理提升的限制](1301_dimension_thresholds_for_rational_images_of_rounded_hyperplanes.md) · [English proof](#english)

<a id="main"></a>
## 1　只保留关联关系

取 $D\ge2$。在 $\mathbb R^D$ 中有 $m$ 个半空间、$n$ 个标号、$E>0$ 个关联。令 $c_t$ 为任选 $t$ 个半空间时，最多能包含多少个公共标号。写 $B=\max_t t c_t$。用 $f_d(R)$ 表示 $\mathbb R^d$ 中对所有凸集作弱 $1/R$ 网的最坏最小大小。

**定理 1。** 有
$$
 f_{D-1}(2mn/E)\ \ge\
 \frac{E}{C_D\sum_{t=1}^m c_t}
 \ \ge\ \frac{E}{C_D B(1+\log(mn/B))}.                             \tag{1}
$$
常数只依赖 $D$。行长无须相等。也可以只在关联中指定部分边，将式中的 $E$ 换成指定边数，公共邻点数仍按全图计算。

尤其，若实矩阵的正负号恰好给出图的边和非边，实秩至多 $r\ge3$，则 (1) 适用于 $f_{r-2}$，常数只依赖 $r$。这允许随分辨率改变坐标、使用没有精度保证的符号表示。若任意 $a$ 行公共列不到 $b$ 个，行列最大度分别是 $\Delta_L,\Delta_R$，则分母中的和至多为
$$
                 (a-1)\Delta_L+(b-1)\Delta_R .                      \tag{2}
$$

## 2　为什么能投影

将半空间写成 $h\le L_i(x)$，$(x,h)\in\mathbb R^{D-1}\times\mathbb R$。对另一朝向单独计数。把投影后的指定邻点的大子集凸包作为测试。在任意刺点 $z$，把行按 $L_i(z)$ 递减排列。第 $t$ 到 $2t-1$ 行中，每个被刺中的测试都有至多 $D$ 个标号凸组合为 $z$。前 $t$ 行中的每一行都必须包含其中至少一个原标号，否则仿射平均不可能达到所需高度。于是其中有一个标号属于前 $t$ 行的至少 $1/D$ 比例。固定维数的切割把所有此类标号的总数控制在 $O_D(c_{\lceil t/(2D)\rceil})$。按 $t=1,2,4,\ldots$ 求和给出 (1)。

原来需要准确读平方误差的地方，在这里可以只找一个符号矩阵。代价是改用整条公共邻点曲线。下文还给出这种下界证书的幂次上限。该上限不限制一般凸集弱网的真实大小。

<a id="english"></a>
# Projecting halfspace incidences and the profile of common neighbors

**Abstract.** A finite incidence graph of points and halfspaces in dimension $D$ gives a lower bound for weak nets for convex sets in dimension $D-1$. The numerator is the number of incidences. The denominator is the sum, over $t$, of the largest number of common neighbors of $t$ rows. The proof orders the rows separately at each piercing point. The same argument works in dimension $r-2$ for a graph of sign rank at most $r$.

## 1. The graph and the bound

Let $f_d(R)$ be the worst minimum size of a weak $1/R$-net for all convex sets on nonempty finite point sets in $\mathbb R^d$. For a bipartite graph $G$ with $m$ rows and $n$ columns define
$$
 c_t=\max_{|I|=t}\left|\bigcap_{i\in I}N_G(i)\right|,
 \qquad P(G)=\sum_{t=1}^m c_t,\qquad B(G)=\max_{1\le t\le m} t c_t.
$$
Thus $B$ is the largest number of entries in an all-edge rectangle. The profile sum $P$ is invariant under transposition. Indeed it counts the positive integer pairs $(t,s)$ for which there is an all-edge rectangle with $t$ rows and $s$ columns.

**Theorem 1.** Let $D\ge2$ and let $G$ be the incidence graph of $m$ halfspaces and $n$ labeled points in $\mathbb R^D$. Select any $E>0$ of its edges. For every real $R\ge1$,
$$
              E\le mn/R+C_D P(G)f_{D-1}(R).                       \tag{3}
$$
In particular $f_{D-1}(2mn/E)\ge E/(2C_D P(G))$. If $G$ instead has sign rank at most $r\ge3$, the same assertion holds with $D=r-1$ and a constant depending only on $r$. Here sign rank at most $r$ means that a real matrix of rank at most $r$ is strictly positive on the edges and strictly negative elsewhere.

Two useful bounds on $P$ are
$$
 B\le P\le B(1+\log(mn/B)),\qquad
 P\le (a-1)\Delta_L+(b-1)\Delta_R
                 \quad\text{if }c_a<b,                             \tag{4}
$$
where $\Delta_L,\Delta_R$ are the maximum row and column degrees. The first upper bound follows by integrating $\min(n,B/x)$ from $0$ to $m$. For the second, $c_t\le\Delta_L$ always, $c_t<b$ for $t\ge a$, and $c_t=0$ for $t>\Delta_R$. Take $c_t=0$ also for $t>m$.

## 2. A fixed fraction of the rows

We use the shallow cutting theorem of Matoušek in the form stated after [Definition 3.8 of Chan and Har-Peled](https://arxiv.org/pdf/2112.14829#page=7). For $T$ graphs of affine functions in dimension $D$, the points with at most $k$ graphs below them can be covered by
$$
        O_D\big((uk/T+1)^D(T/k)^{\lfloor D/2\rfloor}\big)
$$
simplices, each meeting at most $T/u$ graphs, for $1\le k\le T$ and $1\le u\le T$. We can arrange that all incidence signs on our finite sets are strict, by moving each bounding plane slightly to the appropriate side. General position and distinct projections of the points can then be imposed by arbitrarily small perturbations. All cutting applications below concern only finite incidence data.

Suppose now all rows have the form $h\le L_i(x)$, with $x\in\mathbb R^{D-1}$ and $L_i$ affine. For any $t$ of these rows let $S$ be the columns belonging to at least $t/D$ of them. Then
$$
                  |S|\le A_D c_{\lceil t/(2D)\rceil}.               \tag{5}
$$
For $t<2D$ use the union of the rows. Otherwise take $T=k=t$ and $u=2D$ in the cutting theorem. In each simplex containing a column of $S$, at least $\lceil t/(2D)\rceil$ rows contain every column in that simplex. To see this, discard from the rows containing the given column all bounding planes meeting the simplex. There are only $O_D(1)$ simplices, proving (5).

## 3. The order at a piercing point

Choose a vertical direction making all rows graphs with one of the two orientations. First treat the rows opening downwards. For each such row $i$ let $E_i$ be its set of selected columns. Project the points $(x_p,h_p)$ to $x_p$. On each row use all tests
$$
           \operatorname{conv}\{x_p:p\in W\},\qquad
                        W\subseteq E_i,\quad |W|\ge n/R.
$$
The projected set admits a net of at most $f_{D-1}(R)$ points hitting all these tests. We count marks, each a pair consisting of a row and one of its selected columns. A mark on a row meets a test on that row when its column belongs to the defining subset $W$.

Fix a net point $z$. Order the downward rows by nonincreasing $L_i(z)$, with ties arbitrary. For each power of two $t$ up to the number of rows, consider positions $t$ through $2t-1$, stopping at the last row if needed. Let $S_t$ be the columns in at least $t/D$ of the first $t$ rows, using all incidences. Mark $E_i\cap S_t$ on every row in this block.

If $z$ pierces a test on row $i$ of the block, Carathéodory's theorem gives a subset $U\subseteq W$ of at most $D$ columns and a convex combination $z=\sum_{p\in U}\alpha_p x_p$. For any of the first $t$ rows $j$,
$$
                 \sum_{p\in U}\alpha_p h_p\le L_i(z)\le L_j(z)
                                =\sum_{p\in U}\alpha_p L_j(x_p).
$$
At least one column of $U$ belongs to row $j$. Counting these witnesses over $j$ shows that $U$ meets $S_t$. The mark is in the original test, even though the combination and the order of the rows depend on $z$.

By (5), at most
$$
           A_D\sum_{t=1,2,4,\ldots\,;\ t\le m}
                       t c_{\lceil t/(2D)\rceil}\le 4D A_D P(G)
$$
marks suffice at $z$ for this orientation. For the inequality integrate $c_{\lceil x/(2D)\rceil}$ on the disjoint intervals $(t/2,t]$. Reverse the vertical coordinate for the other orientation. Across all net points fewer than $n/R$ columns can remain unmarked on each row, since otherwise they would define a missed test. This proves (3).

## 4. Sign rank and the scope of the bound

Write a strict sign representation as $u_i\cdot v_p$ in $\mathbb R^r$. Choose a linear functional nonzero on every $v_p$ and split the columns by its sign. Divide by its absolute value, so each group of columns lies in an affine space of dimension $r-1$. Within each group the signs are halfspace incidences, with constant rows allowed. Apply (3) to each nonempty group, using the same $R$. The first terms sum to $mn/R$, and each profile sum is at most $P(G)$. This proves the sign rank assertion.

Here is a ceiling for the certificate, where $q=\lfloor D/2\rfloor$ and $\rho=mn/E$. For every graph in Theorem 1,
$$
                        E/B(G)=O_D(\rho^q).                         \tag{6}
$$
For halfspaces discard rows of selected degree less than $n/(2\rho)$, losing at most half of $E$. Group the others by selected degree in $[k,2k)$ for dyadic $k$. All nonempty groups have $k>n/(4\rho)$. Separate the two orientations. Within each group move each plane parallel to itself until the corresponding halfspace contains exactly $k$ of the original $n$ points, using general position to break ties. The new edges are original incidences, though they need not be selected.

In the space of coefficients of the affine functions the rows are points and the columns are graphs. With the vertical sign chosen suitably, each row point has exactly $k$ graphs below it. For $k\ge2$ use the cutting theorem with $T=n$ and $u=2n/k$. There are $O_D((n/k)^q)$ simplices. In each occupied simplex at least $k/2$ columns are common to all its rows. Thus the number of rows per simplex is at most $2B/k$. For $k=1$ the group has at most $n B$ rows directly. Multiplying by $2k$ and summing the geometric series gives (6). This uses the same cutting argument as [Lemma 3.9 of Chan and Har-Peled](https://arxiv.org/pdf/2112.14829#page=7), with rectangle area as the constraint. For sign rank take the column group containing at least half of the selected edges. Its inverse density is at most $2\rho$, and its largest rectangle has area at most $B(G)$.

The ceiling (6) applies to this lower-bound method. For example with $D=3$ it gives at most a linear certificate for planar weak nets. In particular the method cannot capture even the superlinear planar bounds. It does not bound $f_{D-1}$ from above. $\square$
