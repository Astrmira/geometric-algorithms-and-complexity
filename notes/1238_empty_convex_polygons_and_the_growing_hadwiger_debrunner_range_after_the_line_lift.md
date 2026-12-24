# 1238　提升后的线没有额外标号，空凸多边形和增长的 $(p,q)$ 界

2026-12-24 UTC · [此前的传递](691_piercing_and_hadwiger_debrunner_consequences_of_recursive_times.md#main) · [末坐标](1234_selecting_the_first_free_digits_and_separating_their_suffixes_with_one_integer_coordinate.md#lift) · [平面投影](1236_marking_a_pencil_after_a_line_dependent_change_of_speed.md#precision) · [平面下界](1237_a_planar_weak_net_lower_bound_by_choosing_free_positions_on_each_line.md#main) · [English proof](#english)

<a id="main"></a>

## 1　空性

用 1237 的
$$
 G(R)=\frac{(\log_2 R)^4}
 {(\log_2\log_2 R)^2(\log_2\log_2\log_2 R)^{\log_2 3-2/3}} .
$$
给整数边数预算 $b\ge3$，记 $g=\min(b,G(R))$。

**定理。** 对充分大 $R$，存在 $N=\Theta(Rg)$ 个一般位置整点和一族有限闭凸多边形。每个多边形恰有相同的 $l=\Theta(g)$ 个顶点，$N/R\le l\le b$，其与样本的交恰由这些顶点组成。普通横截数为 $\Omega(Rg)$，分数横截数至多 $R$。每坐标只需 $O(g+\log R)$ 位，族大小至多 $R\,2^{O(g)}$。

**证明。** 先处理 1237 的全增益构造。在一条提升线上如有其他源标号，其投影落在同一底层实线上。1234 第 2 节说明，变化只能发生在该线的自由位。比较两点时钟差并乘 $4^{U_j}$，前 $p$ 个自由位贡献整数，尾位贡献绝对值至多 $1/3$。末坐标差是整数，所以尾位贡献为零。由四进唯一性，尾位根本没有改变。所剩选中位的所有组合已经列出，因而线上只有所列 $2^p$ 个标号。

在 1236 的一般线性投影中，另要求每个线外标号不在该线的投影上。每一项只是两个独立向量投影行列式非零，仍只排除 $(N2^p)^{O(1)}$ 项。小弯曲保持这样的标号与整列凸包不交。若在线内，取对应标号为展开点，切线法向量 $(-m,1)$ 在其他列点相对该点的位移上取值
$$
                      \rho E(t'-\tau)^2>0 .
$$
所以列上每个点都是暴露点。最后消三点共线的扰动由 284 的空交余量同时保持单点与其余各子集凸包的空交。于是任取半列凸包，全部选中标号仍为顶点，没有其他标号在其内或边界上。

在参数 $R'$ 的全增益构造中，顶点数 $l\asymp G(R')$，设 $l\le C_1G(R')$，$C_1\ge1$。当 $g$ 大于充分大的绝对常数时，选尾部的 $R'\le R$ 使 $G(R')=g/C_1$。在分离盒内取 $\lfloor R/R'\rfloor$ 份副本，按 1237 保持一般位置。总点数、重性、两种横截数及位数得到所称结论。总列数不超过 $N$，每列至多 $2^{2l}$ 个测试。$g$ 有界时，在抛物线 $y=x^2$ 上顺序取 $3\lfloor R\rfloor$ 个连续整数横坐标，每三点一组作互相分离的三角形即可。$\square$

<a id="hd"></a>

## 2　随 $p$ 增长的 $q$

用 $\mathrm{HD}_2(p,q)$ 表示至少有 $p$ 个成员且任意 $p$ 个中有 $q$ 个共点的有限非空紧凸集族的最坏横截数。在本节 $p,q$ 只表示此问题的参数。

**推论。** 有常数 $c,c'>0$，对充分大的整数 $p$、$b\ge3$ 和
$$
                   3\le q\le c\min\{b,G(p)\}
$$
有
$$
      \mathrm{HD}_2(p,q)\ \ge\ c'\frac pq\min\{b,G(p)\}>p .
$$
见证仍可选用上节的至多 $b$ 边空凸多边形。令 $b\ge G(p)$ 即可取整个范围 $3\le q\le cG(p)$。

**证明。** 令 $R=p/q$。区间中 $\log(p/q)\sim\log p$ 一致成立，故 $G(R)\sim G(p)$。第一节下界给出固定的 $c'$ 后取 $c<c'$。族大小至少为其横截数，因而超过 $p$。任取 $p$ 个多边形，它们与样本的关联总数至少为 $pN/R=qN$，某个样本点为至少 $q$ 个多边形的公共顶点。$\square$

上述传递的价值在于 $q$ 可增长和对空多边形的限制。关于固定 $q$ 的其他下界见 691 第 2 节的文献对照。

<a id="english"></a>

## English proof

With $G$ from Note 1237 let $g=\min(b,G(R))$ for an integer side budget $b\ge3$. We obtain $N=\Theta(Rg)$ integer points in general position and empty convex polygons of a common size $l=\Theta(g)$, with $N/R\le l\le b$. Only the vertices belong to the sample. Integral transversal number is $\Omega(Rg)$, fractional cost at most $R$. There are at most $R\,2^{O(g)}$ tests and coordinates use $O(g+\log R)$ bits.

Every source point on a lifted line projects to its base line, so only the free bits of Note 1234 can vary. Multiply the difference of clock coordinates by $4^{U_j}$. The selected bits give an integer and the remaining bits contribute at most $1/3$ in absolute value. The last coordinate difference is integral, so the latter contribution vanishes. Thus the suffix is fixed and every possible point was already listed.

In the linear projection of Note 1236 avoid each nonincident point-line equality as well. These are nonzero determinant conditions, polynomially many in the sample size and row length. Bending preserves disjointness from off-line labels. Each row point is exposed on its row since the tangent normal gives strictly positive displacement $\rho E(t'-\tau)^2$ at every other point. The final perturbation preserves all empty intersections, including those of a single label and a hull of other labels. Thus every half-row hull has exactly its selected vertices as trace.

Choose $R'\le R$ with $G(R')=g/C_1$ on the increasing tail, where $C_1\ge1$ is an upper constant for the vertex count in Note 1237. Take $\lfloor R/R'\rfloor$ separated copies as there. There are at most $N$ rows and at most $2^{2l}$ tests per row. For bounded $g$ use disjoint consecutive triples on the integer parabola.

Consequently for sufficiently large $p$ and $3\le q\le c\min(b,G(p))$ one has $\mathrm{HD}_2(p,q)\ge c'(p/q)\min(b,G(p))>p$ even with these polygons. Indeed $G(p/q)\sim G(p)$ uniformly. Apply the construction with $R=p/q$ and take $c<c'$ sufficiently small. The family has more than $p$ members by its transversal number. Any $p$ members have at least $pN/R=qN$ incidences with the sample, forcing a common vertex of at least $q$ of them.
