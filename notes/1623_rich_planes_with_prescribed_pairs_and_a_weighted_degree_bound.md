# 1623　平面内部指定大部分点对，富平面数改用邻居质量计费

2026-12-25 UTC · 手册第 2 问 · [有权富空间矩](1602_a_strong_weighted_moment_bound_for_rich_flats_after_one_lower_flat_is_removed.md#main) · [Beck 与富平面](https://arxiv.org/pdf/1708.00039#page=2) · [English proof](#english)

<a id="main"></a>
## 1　指定一张图

在带权实点集上给一张无向简单图，点 $x$ 的邻居总质量为 $d_x$。总质量为 $w$，最大原子为 $\omega$。考虑质量至少 $r$ 的平面，要求每条直线在平面中所占的质量比例都充分小，并且在平面内独立抽取的两点以充分高的概率相邻。抽到同一点算失败。

**定理。** 满足条件的平面数 $N$ 满足
$$
 r^2N\ll \sum_x\mu_x d_x+
              \frac{\omega}{r^2}\sum_x\mu_x d_x^2
 \le \left(1+\frac{\omega w}{r^2}\right)
              \sum_x\mu_x d_x .
$$
这使稀少的点对不能在许多平面上免费复用。关键是从点 $x$ 只投影其邻居。每个被计平面必须在许多投影中都变成富直线。证明允许任意环境维数。

<a id="english"></a>
# Rich planes with prescribed pairs and a weighted degree bound

**Abstract.** We count rich real planes in which almost every ordered pair belongs to a prescribed graph. The first two moments of the neighborhood masses replace powers of the total mass. The graph can be unrelated to the geometry.

## 1. Statement

Let $X$ be a finite set of distinct points of a real projective or affine space. Write $\mu_x$ for the positive weights, $w$ for their sum and $\omega$ for an upper bound on them. Given a simple undirected graph $G$ on $X$, put $d_x=\sum_{y:\,xy\in G}\mu_y$. Missing pairs include the diagonal. For a plane $F$, write $m_F=\mu(F)$.

**Theorem 1.** There are absolute constants $\beta,\epsilon>0$ such that the number $N$ of planes with
$$
 \begin{split}
    m_F&\ge r>0,\qquad \max_{\ell\subset F}\mu(\ell)\le\beta m_F,\\
    \sum_{x,y\in F:\,xy\notin G}\mu_x\mu_y&\le\epsilon m_F^2
 \end{split}
$$
satisfies
$$
     r^2N\ll\sum_x\mu_x d_x+
          \frac{\omega}{r^2}\sum_x\mu_x d_x^2
       \le \left(1+\frac{\omega w}{r^2}\right)\sum_x\mu_x d_x .       \tag{1}
$$
All lines in the maximum are projective lines in the projective version. An affine chart containing the finite input preserves all relevant incidences. In particular the counted planes are spanned by the input.

For the complete graph, the last expression is bounded by $w^2(1+\omega w/r^2)$, as in [Note 1602](1602_a_strong_weighted_moment_bound_for_rich_flats_after_one_lower_flat_is_removed.md). The neighborhood version will allow a separate charge for pairs with large common degree.

## 2. Counting distinct directions from neighbors

First use counting measure. Write $D_x$ for the ordinary degree in the graph. By [Beck's theorem, as stated by Lund](https://arxiv.org/pdf/1708.00039#page=2), there are absolute constants $b,c>0$ such that $k$ points of a plane with at most $bk$ on any line span at least $ck^2$ lines. Suppose also that at most $ck^2/2$ ordered pairs in the plane are missing. At least $ck^2/2$ distinct lines then have an edge of the graph on them. For each such line choose one edge. This graph of chosen edges has at least $c'k$ vertices of degree at least $c'k$ for an absolute $c'>0$, by summing the degrees and using the upper bound $k$ at each vertex.

Fix a vertex $x$ and project its neighbors from $x$ into the space of directions, retaining each distinct direction once. A plane through $x$ corresponds to a line there. At any of the above vertices, the directions of the chosen edges through it are distinct. Hence a plane of size $k\ge h$ contributes, at each of at least $c'h$ vertices, a line with at least $c'h$ directions. Different planes through the same point give different lines. For $h$ above an absolute constant, the Szemerédi–Trotter rich-line bound gives at most
$$
                      C(D_x^2/h^3+D_x/h)
$$
such lines at $x$. The bound holds in any dimension by a generic projection preserving the finite lists. Summing and dividing by $c'h$ bounds the number of these planes by
$$
                 C\sum_x (D_x^2/h^4+D_x/h^2).                       \tag{2}
$$

## 3. Passing to probabilities

We may set $\omega=\max_x\mu_x$ initially. Fix a large absolute constant $K$. First consider $r<K\omega$. Every counted plane supplies ordered independent triples $(x,y,z)$ in it with $xy,xz\in G$ of mass at least $m_F^3/2$. Indeed each of the two edge failures costs at most $\epsilon$, and after $x,y$ are distinct their line has relative mass at most $\beta$. The triple determines $F$, so
$$
                      r^3 N\le 2\sum_x\mu_x d_x^2 .
$$
This implies (1) when $r<K\omega$. Henceforth assume $r\ge K\omega$.

Keep each point independently with probability $\mu_x/\omega$ and take the induced graph. Fix a counted plane and put $k_0=m_F/\omega\ge K$. With probability at least $7/8$ the sample in it has size $k\ge k_0/2$, by the variance bound. The expected number of ordered triples of distinct collinear retained points is at most $\beta k_0^3$ by summing first over two distinct points. If $k\ge k_0/2$ and a line contains more than $bk$ sampled points, it accounts for at least $c_b k_0^3$ such triples for $K$ large enough. The expected number of missing ordered pairs of distinct retained points is at most $\epsilon k_0^2$. On $k\ge k_0/2$, the $k$ diagonal pairs cost at most $ck^2/4$ for $K$ sufficiently large. Choose $\beta,\epsilon$ small in terms of $b,c$. Markov's inequality for the two counts shows that the plane satisfies the conditions of Section 2 with $h=r/(2\omega)$ with probability at least $1/2$.

Conditional on retaining $x$, its sampled degree has mean $d_x/\omega$ and second moment at most $d_x^2/\omega^2+d_x/\omega$. In (2) multiply these conditional bounds by the probability $\mu_x/\omega$ of retaining $x$ and sum. The resulting expected upper bound is
$$
             C\left(\frac{\sum_x\mu_x d_x}{r^2}
                    +\frac{\omega\sum_x\mu_x d_x^2}{r^4}\right),
$$
since $\omega\le r$. The left side in expectation is at least $N/2$. This proves (1), including the version with any larger atom bound. $\square$
