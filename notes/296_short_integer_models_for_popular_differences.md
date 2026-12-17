# 296　反复出现的点差有短整数模型

2026-12-17 · [English proof](#english) · [等差列的方向熵](275_progressions_sparse_supports_and_entropy.md#main) · [去掉共同步幅的应用](297_modular_anchors_for_polynomially_many_steps.md#main)

<a id="main"></a>

## 1　需要同时保留哪些关系

给定 $P\subset\mathbb R^m$，$|P|=N\ge2$，以及非零点差集合 $V$。固定 $0<\delta\le1$，假设
$$
             |\{x\in P:x+v\in P\}|\ge\delta N
                    \quad(v\in V).
 \tag{1}
$$
实数坐标可以没有任何位数限制。下文的点、向量和关系都是有限的。

**定理 1。** 对任意整数 $B\ge1$，存在整数 $d_v$，每个只需
$$
           O\!\left(\delta^{-1}\log(2N)\log(2NB)\right)
 \tag{2}
$$
位，且对每组 $\sum_{v\in V}|n_v|\le B$ 的整数系数都有
$$
        \sum_{v\in V} n_v v=0
                 \quad\Longleftrightarrow\quad
        \sum_{v\in V} n_v d_v=0 .
 \tag{3}
$$
因此存在单射 $\phi:P\to\mathbb Z$，像点各用 $O(\delta^{-1}\log^2(2N))$ 位，使对每一个 $v\in V$ 有一个固定非零整数 $d_v$ 满足
$$
          \phi(x+v)-\phi(x)=d_v\qquad (x,x+v\in P).
 \tag{4}
$$
(4) 同时适用于出现该步向量的一切列。它只保证指定点差的平移规则。若希望所有点差都保持同样的平移规则，(1) 一般无法给出固定的 $\delta$。

这里用一组少量实际点差作为生成元，先计数，再解小整数方程组。熵的用法可以同 [Tao 的熵和集不等式](https://arxiv.org/abs/0906.4387) 对照。保留有界长度加法关系的背景可参见 [Tao–Vu，第 5 章](https://www.cs.umd.edu/~gasarch/COURSES/752/S25/BOOKS/AddComb.pdf#page=255)。

<a id="digits"></a>

## 2　短生成表

**引理 2。** 在 (1) 下，存在 $u_1,\ldots,u_k\in V$，使每个 $v\in V$ 都能写成
$$
          v=\sum_{i=1}^k c_i(v)u_i,\qquad
          c_i(v)\in\{-1,0,1\},\qquad k\le\delta^{-1}\log_2 N .
 \tag{5}
$$

**证明。** 在 $V$ 中选一个极大表，使它的全部子集和互不相同。不能再添向量便给出 (5) 的表示。令 $Z$ 均匀取自 $P$，各个 $U_i$ 均匀取 $0,u_i$，全部独立。用以二为底的熵。每次加独立噪声会降低互信息，故
$$
 \begin{aligned}
  k-\log_2 N
  &\le H(Z+\textstyle\sum_i U_i)-H(Z)\\
  &=\sum_i I(U_i; Z+U_1+\cdots+U_i)
       \le\sum_i I(U_i;Z+U_i).
 \end{aligned}
$$
首个不等式用给定 $Z$ 后子集和互异。给定 $Z+U_i$，在 $P$ 与 $P+u_i$ 的重叠处 $U_i$ 的两个值等可能，在其余部分可唯一读出。重叠处的概率正好是交集大小除以 $N$。所以
$$
         I(U_i;Z+U_i)=1-\frac{|P\cap(P+u_i)|}{N}.
$$
因此各生成元重叠比例之和至多 $\log_2 N$，代入 (1) 即得 (5)。$\square$

<a id="relations"></a>

## 3　短关系的整数解

假设 $V$ 非空。令 $T:\mathbb R^k\to\mathbb R^m$ 把第 $i$ 个单位向量送至 $u_i$。固定 (5) 中的表示 $c(v)$。取
$$
        \mathcal D=\big\{\textstyle\sum_v n_v c(v):
                       n_v\in\mathbb Z,\ \sum_v|n_v|\le B\big\}.
$$
这些整向量的坐标绝对值至多 $B$。在 $\mathcal D\cap\ker T$ 中取极大线性无关组作为矩阵 $M$ 的行，行数 $r<k$。取整数列向量 $w$，希望 $Mw=0$ 且每个 $z\in\mathcal D$ 在 $Tz\ne0$ 时都满足 $z^\top w\ne0$。

取一个非奇异的 $r$ 阶主元子矩阵，其行列式为 $\Delta$，$r=0$ 时取一。依次使一个自由变量为 $\Delta$、其余为零，解出主元变量。由 Cramer 公式和行列式展开，所得 $\ker M$ 的基 $w_1,\ldots,w_{k-r}$ 均为整向量，坐标绝对值至多 $k! B^k$。若 $Tz\ne0$，则 $z$ 不在 $M$ 的行空间中，故
$$
                      z^\top\sum_j t_j w_j=0
$$
对 $(t_j)$ 是一个真超平面条件。这样的条件至多 $(2B+1)^k$ 个。令各个 $t_j$ 在 $\{0,\ldots,(2B+1)^k\}$ 中取值，每个条件禁掉的比例至多为 $1/((2B+1)^k+1)$。取一个避开全部条件的选择，置 $w=\sum_j t_j w_j$。则 $d_v=c(v)^\top w$ 满足 (3)，绝对值至多
$$
                   k^2 (2B+1)^k k! B^k.
$$
由 $k\le |V|\le N^2$ 及引理 2，得 (2)。

<a id="paths"></a>

## 4　不同路径必须给同一点相同的像

取 $B=2N$。在 $P$ 上连出所有 $x\to x+v$ 的边，赋值 $d_v$，反向走时加 $-d_v$。每个连通分支选一棵带根生成树。由根沿树路累加，得到标号 $\phi$。任一原边与两条根路径给出的闭行走长度至多 $2N-1$。其点差和为零，由 (3) 得整数和也为零，故所有边都满足 (4)。两个不同点之间的树路的点差和非零，(3) 的另一方向保证整数标号不同。在各分支整体平移标号，使其所在整数区间互不相交。路径累加及平移至多多用 $O(\log(2N))$ 位。空 $V$ 时直接编号。定理得证。$\square$

**用于等差列时。** 如果有互不相交的 $q$ 项等差列用步向量 $v$ 覆盖至少 $\delta N$ 项，那么 (1) 中对应的比例至少是 $(1-1/q)\delta$。这一转换对所有步向量同时成立。

<a id="english"></a>

## A short integer model for popular differences

Let $P\subset\mathbb R^m$ have $N\ge2$ points. Suppose $V$ is a set of nonzero differences such that $|P\cap(P+v)|\ge\delta N$ for each $v\in V$.

**Theorem.** For each integer $B\ge1$ there are integers $d_v$, each having $O(\delta^{-1}\log(2N)\log(2NB))$ bits, for which
$$
         \sum_v n_v v=0\quad\Longleftrightarrow\quad
         \sum_v n_v d_v=0
       \qquad(n_v\in\mathbb Z,\ \textstyle\sum_v |n_v|\le B).
$$
Consequently $P$ admits an injection into the integers using $O(\delta^{-1}\log^2(2N))$ bits per label, under which each prescribed difference $v$ becomes one fixed nonzero integer difference $d_v$ wherever it occurs. This assertion only requires preserving the translations in $V$.

**Proof.** The case $V=\varnothing$ is immediate. Choose a maximal list $u_1,\ldots,u_k$ in $V$ with all subset sums distinct. Each $v\in V$ is then the image of some $c(v)\in\{-1,0,1\}^k$ under the linear map $T$ taking the coordinate vectors to $u_i$. Take independent random variables $Z$ uniform on $P$ and $U_i$ uniform on $\{0,u_i\}$. In bits, by conditioning on $Z$, telescoping and data processing,
$$
 k-\log_2 N\le H(Z+\textstyle\sum U_i)-H(Z)
     \le\sum_i I(U_i;Z+U_i)
     =\sum_i(1-|P\cap(P+u_i)|/N).
$$
The last identity holds because the two choices of $U_i$ are equiprobable on the overlap and the choice is determined elsewhere. Thus $k\le\delta^{-1}\log_2 N$.

Let $\mathcal D$ be the set of all sums $\sum_v n_v c(v)$ with the allowed coefficients. Its elements are integral with coordinates of magnitude at most $B$. Form a matrix $M$ whose rows are a maximal independent list in $\mathcal D\cap\ker T$. Its rank $r$ is less than $k$. Set one free variable at a time to the determinant of a nonsingular pivot submatrix of order $r$ and the others to zero, using determinant one when $r=0$. Cramer's rule gives an integral basis of the real nullspace, each entry of magnitude at most $k!B^k$.

Every $z\in\mathcal D$ with $Tz\ne0$ is outside the row space. Orthogonality to $z$ forbids one proper hyperplane in the coefficients of a linear combination of this basis. There are at most $(2B+1)^k$ such conditions. Choose all coefficients from $\{0,\ldots,(2B+1)^k\}$. Each condition excludes at most a $1/((2B+1)^k+1)$ fraction, so a combination $w$ avoiding them all exists. The integers $d_v=c(v)^\top w$ have the desired equivalence and magnitude at most $k^2(2B+1)^k k!B^k$. The bit bound follows from the entropy estimate and $k\le N^2$.

Use $B=2N$ and join every pair $x,x+v$ in $P$ with weight $d_v$ in the forward direction and $-d_v$ in reverse. Integrate these weights along a rooted spanning tree of each connected component. Each edge and the two root paths give a closed walk of length at most $2N-1$. Its integer weight is zero by the forward implication. The reverse implication on a tree path separates distinct vertices. Translate the component intervals to be disjoint, which together with the path sums costs only $O(\log(2N))$ extra bits. $\square$

Disjoint $q$-term progressions of step $v$ covering at least $\delta N$ labels give overlap at least $(1-1/q)\delta N$. In particular the construction gives the same integer increment on every such progression, independently of its starting point.
