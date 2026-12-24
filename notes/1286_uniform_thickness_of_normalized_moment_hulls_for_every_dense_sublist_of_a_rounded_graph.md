# 1286　任意多横变量的取整图，重子表在归一化矩坐标中含定半径球

2026-12-24 UTC · 手册第 2 问 · [单变量情形](1282_a_uniform_tetrahedron_or_a_bounded_denominator_for_every_dense_rounded_line.md#main) · [投影的核](1284_a_rank_locus_for_spaces_of_affine_gradients_and_its_equality_case.md#main) · [English proof](#english)

<a id="main"></a>

## 1　整数方格，实参数

固定 $k\ge2$ 及 $0<\delta\le1$。令 $M$ 为正整数，$[M]_0=\{0,\ldots,M-1\}$，$\eta=1/M$，$p\in[0,1]^k$。令
$$
    j\in[M]_0^{k-1},\quad u=(1,j/M),\quad
    y=\lfloor Mp^\top u\rfloor/M,\quad
    S=uu^\top,\quad v=uy.
$$
测试取任意至少 $\delta M^{k-1}$ 个位置在 $(S,v)$ 中的凸包。$S_{00}=1$，用 1284 的欧氏结构。坐标在 $y$ 和横坐标上均按 $M$ 缩放，未缩放的高度为 $0,\ldots,kM-1$。以下球均在各自的仿射空间里取。

**引理 1。** 存在仅依赖 $k,\delta$ 的正整数 $B$ 和 $\rho>0$。除去满足下式的参数
$$
           \exists q\in\{1,\ldots,B\},\ \exists b\in\{0,\ldots,q\}^{k-1}
              \quad \max_{1\le i<k}|q M p_i-M b_i|\le B,           \tag{1}
$$
对每个测试都有一个半径 $\rho$ 的球包含在其如下仿射像中。
$$
                 (S,v)\longmapsto\big(S,\ (v-Sp)/\eta\big).          \tag{2}
$$
满足 (1) 的**全部**测试合在一起，只需 $O_{k,\delta}(M)$ 个刺点。任意共同仿射投影后，这批刺点的像仍然适用。

<a id="regular"></a>

## 2　联合分布与独立坐标

反设对 $B=l\to\infty,\rho=1/l$ 有不满足 (1) 但没有球的测试。必有 $M\to\infty$。对每个固定整数 $h\ne0$ 有
$$
           \max_{1\le i<k}\operatorname{dist}(h M p_i,M\mathbb Z)
                                \longrightarrow\infty .
$$
对 $j$ 的任一坐标长方盒，$\exp(2\pi\mathrm i h M p^\top u)$ 的总和除以 $M^{k-1}$ 后趋零。沿达到最大距离的一个坐标用 [等比和估计](1282_a_uniform_tetrahedron_or_a_bounded_denominator_for_every_dense_rounded_line.md#limit)，其余各维用平凡界即可。故整表的 $(j/M,e)$ 在 $[0,1]^{k-1}\times[-1,0]$ 上趋于均匀分布，这里 $e=M(y-p^\top u)$。具体地先对固定盒上的三角多项式取极限，再用一致逼近，切开圆周的端点极限质量为零。

对所选子表保持单点质量 $M^{-(k-1)}$，取弱极限。它被体积支配，质量至少为 $\delta$。(2) 后的坐标为 $(uu^\top,ue)$，连同常数而不重复对称项，恰是横变量的所有二次以下单项式及 $e$ 乘横变量的一次以下单项式。没有非零线性组合在正体积集上恒为零。确实非零多项式的零集体积为零，可按变量数逐次使用一元结论和 Fubini 定理。因此极限像支撑仿射张满。在其内选一组仿射基，每项取足够小的开邻域。每个邻域最终都有所选点，它们张成的单形由重心坐标连续性含一个固定正半径的球，矛盾。

<a id="exception"></a>

## 3　小分母方向合计只用线性费用

若 (1) 成立，在 $j$ 各坐标模 $q$ 的同一余数类中，$b^\top j/q$ 的小数部分固定。于是
$$
                 My=b^\top j/q+\lambda
$$
中 $\lambda$ 在一条记录的这个余数类中有至多 $2(k-1)B+3$ 种取值。因为 $\sum_{i\ge1}|p_i-b_i/q|\, j_i\le(k-1)B/q$。故有一张指定 $q,b$、余数类和 $\lambda$ 的表，包含至少 $\delta' M^{k-1}$ 个被选标号，$\delta'>0$ 只依赖 $k,\delta$。$\lambda$ 为分母整除 $q$ 的有理数，绝对值至多 $2kM$。相应的整份清单总共只有 $O_{k,\delta}(M)$ 张。

在每份清单内 $y$ 是 $u$ 的线性函数，故 $(S,v)$ 只是 $S$ 的线性像。对横网格中**任意**至少 $\delta' M^{k-1}$ 个位置，其 $S$ 凸包在 $S_{00}=1$ 中含一个固定正半径球，假设 $M$ 足够大。否则取极限如第 2 节，这次只用横坐标的均匀分布及其二次以下单项式的独立性。给定整个 $S$ 盒上一份足够细的常数网格，在每份清单中取其像即可命中。$M$ 有界时直接取全表。$\square$

<a id="english"></a>

## English proof

Fix $k\ge2$ and density $\delta>0$. Write $\eta=1/M$, $u=(1,j/M)$ with $j$ in the first $M$ nonnegative integers in each of $k-1$ coordinates, $p\in[0,1]^k$, $y=\lfloor Mp^\top u\rfloor/M$, $S=uu^\top$, $v=uy$. A test is the hull in these coordinates of a sublist of size at least $\delta M^{k-1}$. Except for the simultaneous small denominator condition (1), every test after (2) contains a ball of fixed positive radius in the affine space $S_{00}=1$. All exceptional tests together can be pierced by $O_{k,\delta}(M)$ points.

Suppose (1) fails with $B\to\infty$. For each nonzero fixed integer $h$, the maximum over $i\ge1$ of $\operatorname{dist}(h M p_i,M\mathbb Z)$ tends to infinity. On every rectangular box of positions the sum of $\exp(2\pi\mathrm i h M p^\top u)$ divided by $M^{k-1}$ tends to zero. Use the geometric series bound of 1282 along a maximizing coordinate. Approximation by trigonometric polynomials on fixed boxes gives joint equidistribution of the horizontal coordinates and $e=M(y-p^\top u)$ in the product of the unit cube and $[-1,0]$. The cut of the circle has limiting mass zero.

Give each selected position mass $M^{-(k-1)}$. A weak limit has mass at least $\delta$ and is dominated by volume. The coordinates after (2) are $(uu^\top,ue)$. With the constant and without duplications they are distinct monomials, so their image measure affinely spans the entire indicated space. Indeed no nonzero polynomial vanishes on positive volume. Choose an affine basis in the support. All sufficiently small open neighborhoods of its members eventually contain selected points, whose simplex contains a fixed positive radius ball. This contradicts a sequence of counterexamples with radii tending to zero.

In case (1), on each residue class of $j$ modulo $q$ the value $\lambda=My-b^\top j/q$ takes at most $2(k-1)B+3$ values per row. Its denominator divides $q$ and its magnitude is at most $2kM$. Some list with fixed $q,b$, residue and $\lambda$ contains a fixed positive fraction of all $M^{k-1}$ positions as selected labels. There are $O_{k,\delta}(M)$ lists in total. On each list $(S,v)$ is a linear image of $S$. Every fixed positive fraction of the horizontal grid has an $S$-hull containing a ball of constant positive radius for sufficiently large $M$, by the same limiting argument with horizontal monomials alone. Use the image of a constant mesh for each list. For bounded $M$ take all labels. $\square$
