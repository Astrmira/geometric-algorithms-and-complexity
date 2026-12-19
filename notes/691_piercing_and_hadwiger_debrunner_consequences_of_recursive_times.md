# 691　空凸多边形、边数预算与增长的 Hadwiger–Debrunner 参数

2026-12-19 · [English proof](#english) · [递归下界](688_recursive_improvement_for_planar_weak_nets_and_piercing.md#main) · [时钟坐标](686_uniform_interval_counts_and_coverage_through_every_time_scale.md#cover) · [整数扰动](684_planar_weak_nets_beyond_the_arithmetic_progression_bound.md#precision)

<a id="main"></a>

## 1　所有入选的点恰好是全部迹

沿用 688 的 $\Phi(R)$。对充分大的实数 $R$ 和整数 $b\ge3$，令 $B=\min\{b,\Phi(R)\}$。

**定理 1。** 存在 $N=\Theta(RB)$ 个一般位置整数样本，及一族有限闭凸多边形，满足以下条件。

* 每个多边形恰有相同的 $l=\Theta(B)$ 个顶点，$l\le b$，且 $l\ge N/R$。
* 每个多边形与样本的交恰由其顶点组成。因此这些多边形相对于样本都是空凸多边形，边的相对内部也没有样本。
* 即使刺点可在平面任取，仍需 $\Omega(N)$ 个。分数横截代价至多 $R$。总多边形数至多 $R\,2^{O(B)}$，样本每坐标用 $O(B+\log R)$ 位。

**证明。** 在 [688 §4](688_recursive_improvement_for_planar_weak_nets_and_piercing.md#count) 选择最大 $n$ 时再要求 $q_n/2\le b$。当 $B$ 足够大时，$q_n\asymp B$，因为相邻 $q_n$ 比有界，若下一层受门槛限制，则按 688 的证明有 $q_n\asymp\Phi(R)$。每个副本使用 $l=q_n/2$。

原空间每条被采用的线只含本列的标号。事实上，任何在线上的标号的相应时钟值属于 $D_\nu$，每个这样的时刻已经用了线上唯一的点。在线性投影时要求每个线外标号避开像线。每次只需保证两个独立向量的像行列式非零，可与 [681 §2](681_marking_unequally_spaced_rows_by_two_slope_references.md#proof) 的条件一起满足，多项式总次数仍为 $2^{O(hn)}$。小扰动保持线外标号与整列凸包的不交。

在列内，每个像点都是暴露点。以该点原像为展开中心，其余列点沿对应切线法向的有符号高度为 $\rho E_v\lambda^2>0$，见 [687 式 (3)](687_a_small_slope_correction_shared_by_all_coarse_indices.md#heights)。任何子集都不会覆盖未选的列点，所有选中的点也都是顶点。这些性质和 688 的位数选择相容。分离各副本后仍成立。

总列数至多 $ND/q_n\le N$，每列至多 $2^{q_n}$ 个查询。每点权重 $1/l$ 即可。横截数由 688 的逐列计数得到。$B$ 有界时，取 $\lfloor R\rfloor$ 个分离三角形的顶点，沿抛物线 $y=x^2$ 依次取三点一组即可。$\square$

<a id="hd"></a>

## 2　当 $q$ 随 $p$ 增长

$\mathrm{HD}_2(p,q)$ 表示至少含 $p$ 个集合的有限紧凸集族在任意 $p$ 个中有 $q$ 个共点这一条件下的最坏横截数，$p\ge q\ge3$。以下使用[经典弱网传递](https://arxiv.org/pdf/2611.29166#page=2)，参见 [Keller 的平面应用](https://hexagonmath.org/pdf/2612.03333v1#page=7)及[精确值范围问题](https://arxiv.org/pdf/2611.40068#page=3)。

**推论 2。** 存在绝对常数 $c,c'>0$，使充分大的整数 $p$ 和所有
$$
                 3\le q\le c\,\Phi(p)
$$
均满足
$$
            \mathrm{HD}_2(p,q)\ \ge\ c'\frac p q\,\Phi(p)>p .       \tag{1}
$$
更一般地，若 $3\le q\le c\min\{b,\Phi(p)\}$，则限制到定理 1 的至多 $b$ 边空凸多边形，仍能使横截数达到 $c'(p/q)\min\{b,\Phi(p)\}>p$。

**证明。** 取 $R=p/q$。在上述范围内 $\log(p/q)\sim\log p$ 一致成立，故由 [685 §2](685_two_injective_height_indices_from_recursive_binary_positions.md#size) 得 $\Phi(p/q)\asymp\Phi(p)$。用定理 1 并将 $c$ 取得足够小，横截数下界严格超过 $p$，族中当然至少有 $p$ 个不同成员。任取 $p$ 个，样本与它们的关联总数至少为 $pN/R=qN$，故有一个样本点同时是其中至少 $q$ 个的顶点。$\square$

特别地，$q=o(\Phi(p))$ 时横截数与 $p$ 的比值可趋于无穷。对固定 $q$，[Keller 定理 1.1](https://arxiv.org/pdf/2611.29166#page=2) 已有更高的 $p$ 的幂次。式 (1) 的用途在于一个对增长的 $q$ 一致的范围，以及对同一组样本上空多边形的限制。

<a id="english"></a>

## English proof

Use $\Phi$ of [688](688_recursive_improvement_for_planar_weak_nets_and_piercing.md#english). For large $R$ and an integer $b\ge3$ put $B=\min\{b,\Phi(R)\}$. There are $N=\Theta(RB)$ integer points in general position and a finite family of closed convex polygons each with exactly $l=\Theta(B)$ vertices, $N/R\le l\le b$, meeting the sample precisely in those vertices. The piercing number is $\Omega(N)$ even with unrestricted piercing points. The fractional cost is at most $R$, the number of polygons is at most $R\,2^{O(B)}$ and coordinates have $O(B+\log R)$ bits.

Indeed, in the maximal choice of $n$ in 688 also impose $q_n/2\le b$. For sufficiently large $B$ this gives $q_n\asymp B$ by bounded successive ratios, or by the threshold argument in 688 if the next level violates the threshold. Set $l=q_n/2$. Every source line used contains exactly its listed labels. The corresponding clock of any label on the line must be a time in $D_\nu$, and each such time already determines the unique point on the line. At the linear stage keep each off-line label off the projected line by one nonzero determinant condition. Together with the exclusions of [681](681_marking_unequally_spaced_rows_by_two_slope_references.md#english) these still have total degree $2^{O(hn)}$. Small perturbations preserve disjointness of the off-line label from the full row hull.

Within a row each image point is exposed. Expanding at that label, the other points have strictly positive signed residual $\rho E_v\lambda^2$ above its tangent by [687](687_a_small_slope_correction_shared_by_all_coarse_indices.md#english). Hence the selected points are vertices and no omitted point lies in their hull. These properties persist with the bit choices and separated copies of 688. There are at most $ND/q_n\le N$ rows, each with at most $2^{q_n}$ tests. Give weight $1/l$ per label and use the same piercing count. For bounded $B$, take $\lfloor R\rfloor$ disjoint triangles by grouping consecutive triples of integer points on $y=x^2$ with consecutive abscissae.

For $p\ge q\ge3$ let $\mathrm{HD}_2(p,q)$ be the worst piercing number of a finite family of at least $p$ compact convex sets in the plane such that among any $p$ some $q$ meet. The [weak-net transfer](https://arxiv.org/pdf/2611.29166#page=2) also appears in [Keller's planar application](https://hexagonmath.org/pdf/2612.03333v1#page=7). See the [exact range question](https://arxiv.org/pdf/2611.40068#page=3).

There are absolute constants $c,c'>0$ such that uniformly for large $p$ and $3\le q\le c\Phi(p)$,
$$
               \mathrm{HD}_2(p,q)\ge c'(p/q)\Phi(p)>p .
$$
More generally, replace $\Phi(p)$ in both places by $\min\{b,\Phi(p)\}$ and restrict to the empty polygons with at most $b$ edges just constructed. Indeed, with $R=p/q$ the logarithms of $R$ and $p$ are uniformly asymptotic, so $\Phi(R)\asymp\Phi(p)$ by [685](685_two_injective_height_indices_from_recursive_binary_positions.md#english). For small enough $c$ the piercing lower bound exceeds $p$, ensuring at least $p$ distinct polygons. Any $p$ members have at least $pN/R=qN$ incidences with the sample. Some sample point is therefore a vertex of at least $q$ of them. In particular for $q=o(\Phi(p))$ the ratio to $p$ can diverge. For fixed $q$, [Keller, Theorem 1.1](https://arxiv.org/pdf/2611.29166#page=2) gives a higher power of $p$. Here the estimates are uniform over growing $q$ and also apply to the empty polygons.
