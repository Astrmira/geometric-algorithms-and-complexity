# 1397　任意列数的检验可限到同一行表自己的余子式

2026-12-24 UTC · 手册第 2 问 · [有限矩阵条件](1396_a_finite_matrix_condition_for_half_the_homogeneous_dimension_without_height_bounds.md#condition) · [English proof](#english)

<a id="main"></a>

## 1　至多 $M^{p-1}$ 份查询

给定张成 $\mathbb R^r$ 的 $M$ 个向量 $a_i$，$1\le r\le p$。定义
$$
          B_{iJ}=\det(a_i,a_{j_1},\ldots,a_{j_{r-1}}),
                 \quad J=\{j_1<\cdots<j_{r-1}\}.                    \tag{1}
$$
空列组也允许。矩阵有 $M$ 行和 $\binom M{r-1}$ 列，秩至多 $r$。

**命题 1。** $\mathcal C(p)$ 等价于只在所有上述矩阵上要求 1396 式 (1)。甚至在给定行表后，可同时为任意实方向 $x$ 读取 $|a_i\cdot x|$。给行的数表无须看到 $x$。

**证明。** 必要性直接成立。对任意秩 $r$ 的矩阵，分解成行向量 $a_i$ 对列向量 $x$ 的求值。零秩无需检验。考虑固定 $x$，按 $a_i\cdot x$ 的正负零记录取闭锥
$$
   \mathcal K_x=\{w:\ \operatorname{sgn}(a_i\cdot x)\, a_i\cdot w\ge0
       \text{ 当 }a_i\cdot x\ne0,\quad
                a_i\cdot w=0\text{ 当 }a_i\cdot x=0\}.
$$
因行张成，这个锥不含直线。$x\ne0$ 时用线性泛函 $\sum_i\operatorname{sgn}(a_i\cdot x)a_i$ 取高度一的紧截面，其顶点由至少 $r-1$ 个独立行取零决定。因此 $x$ 是至多 $r$ 个带符号的余子式方向的非负组合，所用方向在同一闭锥内。换言之存在与 $i$ 无关的 $s\le r,\lambda_l>0,J_l$，对所有 $i$ 同时有
$$
                    |a_i\cdot x|=\sum_{l=1}^s\lambda_l|B_{iJ_l}|.   \tag{2}
$$
在每行只保留最大项，损失因子至多 $r$。给方向 $x$ 的数表取 $\lambda_l V_{J_l}$ 的并。列数表长度和误差因子各至多放大 $r$ 倍，行表不变。$\square$

<a id="packing"></a>

## 2　要排除的是同一列上的大量不相交集合

对每行选择 $1\le |U_i|\le K$ 个正数。固定 $\lambda\ge1$。对第 $J$ 列每个非零行，考虑实线上的至多 $K$ 点集
$$
                  E_{iJ}=\{\log|B_{iJ}|-\log u:\ u\in U_i\}.
$$
称两个集合分离，若二者间任意两点距离严格大于 $\lambda$。

**命题 2。** 固定 $p$。$\mathcal C(p)$ 等价于对每个 $\gamma>0$ 都可取与 $M$ 无关的 $K,\lambda,C$，为每份行表选同一批 $U_i$，使每列的两两分离子族大小至多 $CM^\gamma$。

若有因子为 $C_0$ 的近似数表，每个集合都有一点距某个列数的对数至多 $\log C_0$，取 $\lambda\ge\max(1,2\log C_0)$ 即可。反向取极大两两分离子族。给本列选取其中全部点的指数，共至多 $K C M^\gamma$ 个数。任一其余集合至少有一个点到这些点的距离至多 $\lambda$，近似因子为 $e^\lambda$。再用命题 1。$\square$

<a id="finite"></a>

## 3　给定行表及常数时的有限判据

若 $K$、列数表长度上限 $L$ 和误差倍数 $C_0$ 均已固定，并给定非零有理矩阵项，可以穷尽每一项所选的两个下标。令 $u$ 为行数的对数，$v$ 为列数对数的相反数，每项只要求
$$
                 \log |B_{iJ}|-\log C_0
                  \le u-v\le
                 \log |B_{iJ}|+\log C_0.                            \tag{3}
$$
每份下标选择可行当且仅当对应差分约束图中没有负环。必要性由沿环相加得到。充分性由添加全零源边后取最短路得到。若 $C_0$ 也是有理数，所有路径比较均可将对数和变成正有理数的乘积比较，无需对数近似。零项完全跳过。该有限判据不提供一致的渐近常数。

<a id="english"></a>

## English proof

For $M$ vectors spanning dimension $r\le p$ it suffices to test the cofactor matrix (1), of rank at most $r$, for the property of 1396. Indeed, for any nonzero query $x$ take the closed cone of its evaluation signs, imposing equality at zeros. It contains no line. Slicing at height one by the sum of the sign-adjusted rows gives a compact polytope. Each vertex has at least $r-1$ independent vanishing rows. By convexity $x$ is a positive combination of at most $r$ signed cofactor vectors in this cone. Thus (2) holds simultaneously in every row. Retaining a largest summand costs at most $r$, and for the query use the union of the corresponding scaled column lists. The row lists are unchanged. Conversely (1) is itself a rank-at-most-$p$ matrix.

For fixed row lists $U_i$ consider the finite sets of logs $E_{iJ}$ in Section 2. A column list of size $L$ with accuracy factor $C_0$ forces every subfamily at pairwise distances greater than $2\log C_0$ to have size at most $L$. Conversely a maximal subfamily at pairwise distances greater than $\lambda$ supplies a column list by exponentiating all its points, at most $K$ per member. Maximality gives factor $e^\lambda$. Constants can be absorbed in 1396.

For any fixed assignment of the two list indices to the nonzero entries, condition (3) is a system of difference constraints. It is feasible exactly when the directed graph has no negative cycle, by summing on cycles and using shortest paths from an added source. For rational nonzero input and rational accuracy factors the tests on sums of logarithms are exact product comparisons. $\square$
