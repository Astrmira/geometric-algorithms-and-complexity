# 1509　给测试族限定大小时的弱网紧阶，空凸多边形与增长的交数

2026-12-25 UTC · 手册第 2 问 · [新下界](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md#main) · [线上空性](1238_empty_convex_polygons_and_the_growing_hadwiger_debrunner_range_after_the_line_lift.md#main) · [此前的交数传递](691_piercing_and_hadwiger_debrunner_consequences_of_recursive_times.md#hd) · [English proof](#english)

<a id="main"></a>
## 1　有限测试族的紧阶范围

在非空有限平面样本上，给定至多 $M$ 个凸集，每个至少含 $1/R$ 比例的样本点。用 $T(R,M)$ 表示所需最少实刺点数的最坏值。再用 $T_b(R,M)$ 表示加上以下限制的最坏值：所有测试都是闭凸多边形，至多 $b$ 个顶点，其与样本的交恰是顶点集。特别是边的相对内部不含样本。对充分大的 $R$、整数 $M\ge R$ 和 $b\ge3$，令
$$
         G(R)=\frac{(\log_2 R)^4}{(\log_2\log_2 R)^{7869/4000}},
         \qquad L=1+\log_2(M/R).
$$

**定理。** 有绝对常数使
$$
      cR\min\{b,L,G(R)\}\ \le\ T_b(R,M)\
                    \le C R\min\{b,L\}.                               \tag{1}
$$
因此当 $\min\{b,L\}\le G(R)$ 时，得到紧阶 $\Theta(R\min\{b,L\})$。若 $L\le G(R)$，去掉空性和边数限制仍有 $T(R,M)=\Theta(RL)$。对 $1\le M<R$ 两个量都等于 $M$。

上界的 $L$ 项对任意有限集合系统也成立。独立均匀抽 $\lceil R\ln(M/R)\rceil$ 个样本，平均至多 $R$ 个测试漏掉，各补一点。空多边形情形任一测试最多含 $b$ 个样本，故非空族的样本量至多 $Rb$。这里的 $b$ 项依赖对迹的限制。

## 2　恰好只有入选顶点

取 $g=\min\{b,G(R)\}$。先不限制 $M$。可在 $N=\Theta(Rg)$ 个一般位置整点上构造至多 $R\,2^{C_2g}$ 个测试，每个恰有同样多个顶点 $l=\Theta(g)$，$N/R\le l\le b$，其余样本在测试外，所需横截数为 $\Omega(Rg)$，分数横截数至多 $R$。每坐标用 $O(\log R+g)$ 位。

确实，1508 保留了 1234 的原线和最后一个整数坐标。在同一条提升实线上，投回原直积时，只有自由位可以改变。时钟差乘以最后的速度 $4^{U_j}$，前 $j$ 位给整数，尾部的绝对值至多 $1/3$。末坐标差为整数，故尾部不变。最先选出的自由位已取遍全部组合。因此线上恰好只有列出的标号。

在线性投影阶段，再对每个线外标号避开其像落在像线上的事件。这只增加多项式个非零行列式条件。小弯曲保持这些点在整列凸包外。对每个列内标号，在它处展开，切线法向 $(-\lambda,1)$ 在列内其余点位移上的值是 $\rho E_v(\tau-\tau_0)^2>0$。这是 1508 的单平方项投影所需的全部暴露性。消去共线的扰动同时保持上述单点与各凸包的空交。于是半列凸包具有要求的精确迹。

在 1508 的全增益构造中取 $l\le C_1G(R)$，$C_1\ge1$。对充分大的 $g$，改从 $G(R')=g/C_1$ 的递增支出发，取 $\lfloor R/R'\rfloor$ 个分离副本即可。列数至多为 $N$，每列测试数至多 $2^{2l}$。$g$ 有界时，用整数抛物线上连续三点作一组，取 $\lfloor R\rfloor$ 个分离三角形。

现在令 $g_*=\min\{b,L,G(R)\}$。当 $g_*$ 足够大时，在上段改用边数预算 $\lfloor g_* /(2C_2)\rfloor$，其中可取 $C_2\ge1$。测试数至多 $R\,2^{g_*/2}\le M$，横截数仍为 $\Omega(Rg_*)$。当 $g_*$ 有界或 $M<R$，用 $\min(M,\lfloor R\rfloor)$ 个分离三角形即可。这证明 (1)。

<a id="hd"></a>
## 3　增长的 Hadwiger–Debrunner 参数

对充分大的整数 $p$ 和
$$
                 3\le q\le c_0\min\{b,G(p)\}
$$
有
$$
         \mathrm{HD}_2(p,q)\ge c_1\frac pq\min\{b,G(p)\}>p .          \tag{2}
$$
这里 $\mathrm{HD}_2(p,q)$ 是至少有 $p$ 个成员且任意 $p$ 个中有 $q$ 个共点的非空紧凸集族的最坏横截数，见证可取上面的空凸多边形。用 $R=p/q$，一致有 $G(R)\sim G(p)$。先由第 2 节取定 $c_1>0$，再取 $0<c_0<c_1$，使族大小因横截数已大于 $p$。任取其中 $p$ 个，共有至少 $pN/R=qN$ 次样本关联，于是某个样本点是至少 $q$ 个多边形的公共顶点。这里强调可随 $p$ 增大的范围以及空性。

<a id="english"></a>
# Finite test families, empty convex polygons and growing intersection parameters

## 1. Sharp bounds for a range of family sizes

On a finite nonempty planar sample take at most $M$ convex tests, each containing at least a $1/R$ fraction of the points. Write $T(R,M)$ for the worst minimum number of arbitrary real stabbing points. For $T_b(R,M)$ require in addition that each test be a closed convex polygon with at most $b$ vertices, meeting the sample in exactly its vertices. For sufficiently large $R$, integers $M\ge R$ and $b\ge3$, set
$$
         G(R)=\frac{(\log_2 R)^4}{(\log_2\log_2 R)^{7869/4000}},
         \qquad L=1+\log_2(M/R).
$$

**Theorem.** With absolute constants,
$$
      cR\min\{b,L,G(R)\}\ \le\ T_b(R,M)\
                    \le C R\min\{b,L\}.                              \tag{1}
$$
Consequently $T_b(R,M)=\Theta(R\min\{b,L\})$ when $\min\{b,L\}\le G(R)$. If $L\le G(R)$, the unrestricted quantity $T(R,M)$ is $\Theta(RL)$. For $1\le M<R$ both quantities equal $M$.

The bound involving $L$ holds for arbitrary set systems. A uniform sample of $\lceil R\ln(M/R)\rceil$ independent points leaves in expectation at most $R$ tests unhit. Add one point for each miss. Under the additional trace restriction any test contains at most $b$ points, so a nonempty family has sample size at most $Rb$.

## 2. Exact traces

Put $g=\min\{b,G(R)\}$, for now ignoring $M$. On $N=\Theta(Rg)$ general-position integer points we can realize at most $R\,2^{C_2g}$ tests, each with the same number $l=\Theta(g)$ of vertices, $N/R\le l\le b$. There are no other sample points in any test. The transversal number is $\Omega(Rg)$ and the fractional cost at most $R$. Coordinates require $O(\log R+g)$ bits.

Note 1508 retains the lines and final integer coordinate of Note 1234. On a lifted real line only free digits can vary in the original product. Multiply the clock difference by the final speed $4^{U_j}$. The first $j$ digits contribute an integer, and the remaining contribution is at most $1/3$ in absolute value. The final coordinate difference is integral, so the suffix stays fixed. All combinations of the earlier free digits were already listed.

In the linear projection also avoid the image of any off-line sample point lying on the corresponding image line. This adds only polynomially many nonzero determinant conditions. Small bending keeps these points outside the full row hull. For a label on the row, the tangent normal $(-\lambda,1)$ evaluates on every other row displacement to $\rho E_v(\tau-\tau_0)^2>0$. This proves exposure under the modified projection of Note 1508. Preserve all these empty point-hull intersections in the final perturbation removing collinearities. Every half-row hull now has exactly the required trace.

Let $l\le C_1G(R)$ in the full construction of Note 1508, where $C_1\ge1$. For large $g$ start on the increasing branch at $G(R')=g/C_1$ and use $\lfloor R/R'\rfloor$ separated copies. The row count is at most $N$, and each row has at most $2^{2l}$ tests. For bounded $g$ use $\lfloor R\rfloor$ disjoint triangles of consecutive triples on the integer parabola.

Now put $g_*=\min\{b,L,G(R)\}$. For large $g_*$ use side budget $\lfloor g_* /(2C_2)\rfloor$, taking $C_2\ge1$. The number of tests is at most $R\,2^{g_*/2}\le M$, and the transversal number is still $\Omega(Rg_*)$. For bounded $g_*$ or $M<R$ use $\min(M,\lfloor R\rfloor)$ disjoint triangles. This proves (1).

## 3. Growing Hadwiger-Debrunner parameters

For sufficiently large integers $p$ and $3\le q\le c_0\min\{b,G(p)\}$,
$$
           \mathrm{HD}_2(p,q)\ge c_1\frac pq\min\{b,G(p)\}>p.         \tag{2}
$$
Here $\mathrm{HD}_2(p,q)$ is the worst transversal number for finite families of at least $p$ nonempty compact convex sets in which some $q$ of every $p$ meet. Empty polygons as above suffice. Take $R=p/q$. Uniformly in the indicated range $G(R)\sim G(p)$. Choose $c_1>0$ from Section 2 and then $0<c_0<c_1$. The family has more than $p$ members since its transversal number exceeds $p$. Any $p$ members have at least $pN/R=qN$ incidences with the sample, so a sample point is a common vertex of at least $q$ of them.
