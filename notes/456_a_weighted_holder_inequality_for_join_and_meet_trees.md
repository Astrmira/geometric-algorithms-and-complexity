# 456　交替连线、求交的整棵树满足一个带权 Hölder 界

2026-12-18 · [English proof](#english) · [原来的单标号计数](399_a_two_thirds_saving_in_alternating_join_and_meet_trees.md#main) · [带重叠的抽样](457_sampling_overlapping_tables_by_a_cubic_moment.md#main)

<a id="main"></a>

## 1　允许每个叶位有一份权重

使用 399 的点、行交替树。标号集 $U$ 有限，行长至多 $c$，不同的两行至多共用一项。根标号固定。每个非叶点有两个行孩子，各在 $h$ 条经过该点的行上均匀选择，给定来路后独立。每个行孩子再带两个点孩子，在该行内互异且不同于上方点。两点由这条行及从根到它的路径确定。不同子树的抽样只依赖相应路径，使用独立随机量。

经过 $t\ge1$ 层行后有 $l=4^t$ 个点叶位，随机标号记为 $X_1,\ldots,X_l$。置
$$
          a_t=\frac23(1-4^{-t}),\qquad p_t=1/a_t .
$$
下文范数均对计数测度。

**定理 1。** 对任意非负函数 $f_j:U\to\mathbb R$，
$$
 \boxed{\displaystyle
    \mathbb E\prod_{j=1}^l f_j(X_j)
           \le (c/h)^{l a_t}\prod_{j=1}^l\|f_j\|_{p_t}.}          \tag{1}
$$
特别地，若 $|U|\le m^{1+o(1)}$，$h\ge m^{1-o(1)}$，$c=m^{o(1)}$，$t$ 固定，则
$$
        \mathbb E\prod_{j=1}^l f_j(X_j)
           \le m^{o(1)}\prod_{j=1}^l
                    \left(\frac{\sum_u f_j(u)^{p_t}}{m}\right)^{1/p_t}.
                                                                    \tag{2}
$$
可以只在部分叶位放权重，其余取一。若某个权重是大小为 $b$ 的集的示性函数，式 (2) 给它的因子为 $(b/m)^{a_t}$。直接枚举该集合内的 $b$ 个标号会损失更大的因子。

<a id="row"></a>

## 2　只估计一次选行

固定一个行结点的位置，对每个可能的父点 $u$ 可任取一份通往该点的合法来路。把子点的联合分布记作 $M_{u v w}$，没有来路的行置零。由不重对和子点互异，
$$
        \sum_w M_{u v w}\le 1/h,\qquad
        \sum_v M_{u v w}\le 1/h,\qquad
        \sum_u M_{u v w}\le c/h .                                \tag{3}
$$
第三式因为给定 $v,w$ 后行唯一，父点至多有 $c$ 种。即使各父点取来的清单不同，(3) 仍成立。

写 $T(f,g)(u)=\sum_{v,w}M_{u v w} f(v)g(w)$。柯西不等式及直接求和给出
$$
        \|T(f,g)\|_\infty\le h^{-1}\|f\|_2\|g\|_2,\qquad
        \|T(f,g)\|_1\le (c/h)\|f\|_1\|g\|_1.
$$
给定 $0\le z\le1$，取 $p=2/(1+z)$。由 Hölder，
$$
 T(f,g)\le T(f^{p/2},g^{p/2})^{1-z}\,T(f^p,g^p)^z,
 \qquad
        \|T(f,g)\|_{1/z}\le c^z h^{-1}\|f\|_p\|g\|_p.           \tag{4}
$$
端点直接取上两式。对每个 $u$ 取使 $T(f,g)(u)$ 最大的来路即可把 (4) 用于逐点最大值。

<a id="iterate"></a>

## 3　同一个点发出两次选择

从根向下编号，令 $a_0=0$，则
$$
                      a_d=\tfrac12+a_{d-1}/4 .
$$
对第 $d-1$ 层的点，给定来路，两棵行子树的条件期望相乘。先逐个子点将其下方期望换成该子点所有来路上的最大值，再对两个行孩子分别用 (4)，取 $z=a_{d-1}/2$。得到的两个向量的乘积在 $\ell^{1/a_{d-1}}$ 中的范数至多是四个子点向量在 $\ell^{1/a_d}$ 中的范数之积，乘 $(c/h)^2$。这里只将 $c^z$ 放宽到 $c$。根层用无穷范数。

由叶向根作完这些估计，总选行次数为 $2(4^t-1)/3=l a_t$，得到 (1)。$\square$

幂次中的深度损失有直接来源。取一棵合法树的全部叶标号作单点限制，得到这份输出的概率至少 $h^{-l a_t}$。对固定 $t,c$，只要存在 $h$ 任意大的表，就不能将 $h$ 的幂再统一改善。这样的表可直接给每个点分配两组新行，每行添两个此前未使用的子点，直到指定深度，取 $c=3$。

<a id="english"></a>

## English proof

### A weighted estimate

Use the alternating tree in [399](399_a_two_thirds_saving_in_alternating_join_and_meet_trees.md#english). Rows on a finite set $U$ have size at most $c$, and distinct rows share at most one label. At each nonterminal point two row children are chosen independently given the path, each uniformly on $h$ incident rows. Each row has two distinct point children different from the parent, fixed given the path to this row. Subtrees use independent randomness with rules depending only on the respective paths.

Fix the root label. After $t\ge1$ row levels, let $X_1,\ldots,X_l$ be the labels at the $l=4^t$ leaf positions. Put $a_t=2(1-4^{-t})/3$ and $p_t=1/a_t$.

**Theorem 1.** For nonnegative functions on $U$, with counting measure,
$$
         \mathbb E\prod_{j=1}^l f_j(X_j)
                \le (c/h)^{l a_t}\prod_{j=1}^l\|f_j\|_{p_t}.
$$
When $|U|\le m^{1+o(1)}$, $h\ge m^{1-o(1)}$, $c=m^{o(1)}$ and $t$ is fixed, this is bounded by
$$
           m^{o(1)}\prod_{j=1}^l
              \left(\frac1m\sum_u f_j(u)^{p_t}\right)^{1/p_t}.
$$
Taking a function identically one leaves that position unrestricted. An indicator of a set of size $b$ contributes $(b/m)^{a_t}$.

### One row choice

At a fixed row position, select an arbitrary legal history for each possible parent $u$. Let $M_{uvw}$ give the law of the child pair, zero if there is no history. We have
$$
       \sum_w M_{uvw}\le1/h,\qquad
       \sum_v M_{uvw}\le1/h,\qquad
       \sum_u M_{uvw}\le c/h.
$$
Any two of the three distinct labels pin down the row, and there are at most $c$ possible parents given the children. The histories may differ among parents.

For $T(f,g)(u)=\sum_{v,w}M_{uvw}f(v)g(w)$, Cauchy–Schwarz and summation give
$$
       \|T(f,g)\|_\infty\le h^{-1}\|f\|_2\|g\|_2,\qquad
       \|T(f,g)\|_1\le(c/h)\|f\|_1\|g\|_1.
$$
For $0<z<1$, put $p=2/(1+z)$. Hölder gives
$$
 T(f,g)\le T(f^{p/2},g^{p/2})^{1-z} T(f^p,g^p)^z,\qquad
       \|T(f,g)\|_{1/z}\le c^z h^{-1}\|f\|_p\|g\|_p.
$$
The endpoints are the original bounds. Choosing a maximizing history separately at each parent gives the same estimate for pointwise maxima.

### Iteration

Number point levels from the root. We have $a_0=0$ and $a_d=1/2+a_{d-1}/4$. At level $d-1$ the conditional averages of the two row subtrees multiply given the path. Majorize the message at each child point by its maximum over histories, then apply the last bound to both row children with $z=a_{d-1}/2$. Hölder bounds the $\ell^{1/a_{d-1}}$ norm of the product by $(c/h)^2$ times the product of the four child norms in $\ell^{1/a_d}$, using $c^z\le c$. At the root use the infinity norm. Work from the leaves to the root. The number of row choices is $2(4^t-1)/3=l a_t$, as claimed. $\square$

For fixed depth, fixing the outputs of one legal tree by singleton indicators gives probability at least $h^{-l a_t}$. This exponent of $h$ cannot be improved uniformly even for $c=3$. Assign each point two lists of fresh rows, each row containing two new children, up to the required depth.
