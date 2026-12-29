# 2004　按投影行乘积的加法关系计数，超过半数时只能共用一个增长比

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [曲率乘积](1996_a_dimension_bound_for_products_from_the_curvature.md#product) · [有序比较](1987_at_most_two_chains_of_projection_rows_after_omitting_three_coordinates.md#sorting) · [两行的斜率](2001_one_derivative_constraint_with_an_unknown_common_slope_offset.md#main) · [有限核验](../experiments/handbook_20261223/sumsets_and_inserted_rows.py) · [English proof](#english)

<a id="main"></a>

## 1　从近似相等到有理向量

采用 [1996](1996_a_dimension_bound_for_products_from_the_curvature.md#main) 的记号，或 [2001 第 3 节](2001_one_derivative_constraint_with_an_unknown_common_slope_offset.md#proof) 的版本。这里改用 $S$ 表超过曲率门槛的下标，$s=|S|$，$U_i$ 是 $m$ 个可见坐标。按该篇的构造，有一个维数至多 $2m-s$ 的函数空间 $\mathcal V$，包含 $U_i/H$（所有 $i$）以及每一对 $i,j\in S$ 对应的函数 $T_{ij}$，满足
$$
                   |T_{ij}|\asymp c_{ij} J^2 U_i U_j,\qquad
                                 c_{ij}>0.                         \tag{1}
$$
$c_{ij}$ 是该对的固定常数。使用 [1996](1996_a_dimension_bound_for_products_from_the_curvature.md#product) 原记号时把 $H$ 换成 $h$。比较倍数有统一界。各个可见行之间的组间分离倍率可预先取足够大。

**定理。** 可保留任意预定固定个组及每组的固定正比例，使以下两项之一成立。

1. $4s\le2m+3$。
2. 对 $S$ 中任意两个不同下标 $u,v$ 和任意 $i,j\in S$，存在有理数 $\lambda$ 及正常数 $c$，使
$$
                         U_i/U_j\asymp c (U_u/U_v)^\lambda .        \tag{2}
$$
$\lambda$ 的分子绝对值和正分母均有只依赖 $m$ 的上界。比较倍数也可在预定初始分离倍率以前固定。这里的 $c$ 可随下标和整份目标变化。

**证明。** 对各个 $U_i U_j$（$i,j\in S$），按 [1987 第 2 节](1987_at_most_two_chains_of_projection_rows_after_omitting_three_coordinates.md#sorting) 同时作比较，门槛 $M$ 只须对 $m$ 及 (1) 中的比较倍数充分大。给每个 $i\in S$ 一个形式基向量 $e_i$。在 $\mathbb Q^S$ 中，对每个满足下列条件的四元组记下一行
$$
         e_i+e_j-e_k-e_l,\qquad
          \frac{\max (U_iU_j/(U_kU_l))}
               {\min (U_iU_j/(U_kU_l))}\le M^2 .                    \tag{3}
$$
极值取遍保留标号。以这些行所张的空间为核作商，记 $e_i$ 的像为 $v_i$。

先检查 $v_i$ 两两不同。对于两个标号 $x,y$，取向量
$$
                        b_i=\log U_i(y)-\log U_i(x) .
$$
每个 (3) 中的行与 $b$ 的内积模至多 $2\log M$。若 $v_i=v_j$，则 $e_i-e_j$ 在这些行的有理张成内，可以选一份系数绝对值和至多 $C_m$ 的表示。这样的统一界只需注意下标数有界、备选整行有限，可在每个可能系统上取一次有理解。于是 $U_i/U_j$ 的极值比至多 $M^{2C_m}$，和预留的分离倍率矛盾。

不同的向量和 $v_i+v_j$ 各选一对下标。不同和之间的原乘积比不可能落在 (3) 的情形，故随组强递增或强递减。此比较关系可全排序。由 (1) 和 [1996 第 3 节](1996_a_dimension_bound_for_products_from_the_curvature.md#rank) 的行列式论证，所选的 $T_{ij}$ 线性无关。因此
$$
       |\{v_i+v_j:i,j\in S\}|\le 2m-s .                            \tag{4}
$$
这里只用了不同和给出分离，没有要求向量和相同就一定在最初的 $M^2$ 倍内可比。

<a id="triangulate"></a>

## 2　中点给出三倍计数

若这些点的仿射维数至少二，可在有理数上投到一个平面，保持点互异且至少有三个不共线。这样的投影只须避开有限多个真代数条件。用全部投影点作无交叉直边三角剖分，在线段上已有的点都要用作顶点。可以先剖分凸包，再依次插点。面内插点加三条边，边内插点则拆开边并连到相邻三角形的相对顶点。设边界点数为 $h$。按 Euler 公式及三角形的边计数，边数为 $3s-3-h\ge2s-3$。

各条边的中点互异且均非顶点，因为剖分边的相对内部两两不交并避开所有顶点。用全部顶点和全部边的中点就给出至少 $3s-3$ 个不同的向量和，分别取两倍。由 (4)，$3s-3\le2m-s$，即第一项。

若第一项失败，则 $s\ge2$，商中所有点在同一条仿射直线上。对于 $u\ne v$，$v_i-v_j=\lambda(v_u-v_v)$，$\lambda$ 为有理数。仍用有限多种整行系统，所有需要的 $\lambda$ 的分子绝对值和正分母均可统一限制，且
$$
                           e_i-e_j-\lambda(e_u-e_v)
$$
用 (3) 各行展开的系数绝对值和也有维数界。对上文 $b$ 取内积并固定一个基准标号，即得 (2)。$\square$

---

<a id="english"></a>

## Additive relations of projected products force a single growth ratio beyond half the indices

Use Note 1996 or the version in Note 2001. Let $S$ be the indices above the curvature threshold and $s=|S|$. A space $\mathcal V$ of dimension at most $2m-s$ contains every $U_i/H$ and functions $T_{ij}$ satisfying (1) for all $i,j\in S$. The constants $c_{ij}$ are fixed per pair and comparison factors are uniform.

**Theorem.** Retaining as many groups as prescribed and a fixed positive proportion in each, either $4s\le2m+3$, or any ratio $U_i/U_j$ on $S$ is comparable to a fixed positive multiple of a rational power of any specified $U_u/U_v$ for distinct indices $u,v$ of $S$. Numerators and denominators are bounded in terms of $m$. The comparison factor can be fixed before choosing the initial separation.

**Proof.** Compare all $U_i U_j$ in pairs by Note 1987, Section 2, at a threshold $M$ sufficiently large for $m$ and the comparison factors of (1). Quotient $\mathbb Q^S$ by the span of $e_i+e_j-e_k-e_l$ whenever the ratio $U_iU_j/(U_kU_l)$ varies by at most a factor $M^2$ on the retained labels. Write $v_i$ for the images of the coordinate vectors.

For any two labels $x,y$, the vector with entries $\log U_i(y)-\log U_i(x)$ pairs with these integer rows to modulus at most $2\log M$. If $v_i=v_j$ then $e_i-e_j$ is a rational combination of the rows with bounded sum of absolute coefficients. A uniform bound follows from the finite number of possible integer row systems. Thus $U_i/U_j$ varies by at most $M^{2C_m}$, impossible by the initial separation. The points are distinct.

For every distinct sum $v_i+v_j$ choose one pair. Between different sums the corresponding product ratios grow or decrease strongly since otherwise the defining relation would have been imposed. This gives a total order. By (1) and the determinant argument of Note 1996 the corresponding $T_{ij}$ are independent. Thus there are at most $2m-s$ distinct sums. This implication only uses pairs of different sums.

If the affine dimension is at least two, project to a plane keeping points distinct and some triple noncollinear, by avoiding finitely many proper algebraic conditions. Triangulate with all points as vertices, subdividing edges when inserting points on them. With $h$ boundary points there are $3s-3-h\ge2s-3$ edges by Euler's formula. Their midpoints are distinct and avoid the vertices since the relative interiors of the edges are disjoint and contain no vertices. Doubling the vertices and midpoints gives at least $3s-3$ distinct sums. Hence $4s\le2m+3$.

Otherwise, when this bound fails, there are at least two points on a common affine line. Write $v_i-v_j=\lambda(v_u-v_v)$. Finiteness of the integer row systems bounds the rational numerators and denominators and gives a bounded representation of $e_i-e_j-\lambda(e_u-e_v)$ by the imposed rows. Pair with the log differences and fix one reference label to obtain (2). $\square$
