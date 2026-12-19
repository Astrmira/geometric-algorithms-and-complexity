# 746　双侧扩张时，沿行传播固定次数的多项式小值

2026-12-19 · [English proof](#english) · [两侧交替增长](597_two_sided_density_and_stable_propagation_on_affine_rows_and_pencils.md#propagate) · [斜率的分量论证](596_slope_spread_from_a_horizontal_quantile_and_a_growing_component.md#component) · [三维提升](747_a_polynomial_wall_for_three_coordinates_on_a_dense_table.md#main)

<a id="main"></a>

## 1　允许行长不同

给一列二部关联表，标号侧 $U$ 有 $N$ 项，行侧 $V$ 有 $J$ 项，边集 $E$ 大小 $I$。记 $n=N+J\to\infty$。设 $0<\alpha,\beta<1$ 固定，$\alpha+\beta>1$，对任意 $S\subseteq U,T\subseteq V$ 有
$$
              |E\cap(S\times T)|/I\le (|S|/N)^\alpha(|T|/J)^\beta .       \tag{1}
$$
两侧最小度数分别至少为 $\alpha I/N,\beta I/J$，在 (1) 中去掉一个顶点即可。标号有 $x_u\in[0,1]$。给 $0<w\le1,\ \rho=o(1)$，每行至少占 $\rho$ 比例的任意子集，其横向跨度都至少为 $w$。取
$$
                  A=(2n/w)^{\,1+\log\log(4n)} .
$$
下文把一致为 $A^{-\omega(1)}$ 的量称作可忽略的，即比每个固定的 $A^{-C}$ 都小。允许取子序列。放大 $A^{O(1)}$ 倍、相加 $n^{O(1)}$ 项都保持这个性质。

**引理 1。** 一组数 $f_u$ 在每行上都与横坐标的一个至多 $d$ 次多项式相差可忽略，$d$ 固定。若至少固定正比例的标号有可忽略的 $|f_u|$，则全表的 $|f_u|$ 都可忽略。每行相应多项式的所有系数也可忽略。

**证明。** 若一行中固定正比例的值绝对值至多 $t$，可选出 $d+1$ 个这样的横坐标，两两至少相距 $w$。只需在剩余项中每次取最小值 $z$，删去 $[z,z+w)$，每次少于本行的 $\rho$ 比例。设原误差上界为 $\epsilon$。拉格朗日公式把行上多项式的系数和全行数值控制到 $C_d w^{-d}(t+\epsilon)$，因为节点全在 $[0,1]$。

初始标号占比至少 $\gamma>0$ 时，它们占边至少 $\alpha\gamma$。故邻点中至少 $\alpha\gamma/2$ 比例已标的行占比至少 $(\alpha\gamma/2)^{1/\beta}$，用 (1) 即得。把这些行全部标出。再按 [597 §3](597_two_sided_density_and_stable_propagation_on_affine_rows_and_pencils.md#propagate) 用充分小的固定比例在两侧交替标记，$O_{\alpha,\beta,\gamma}(1+\log\log(4n))$ 轮内覆盖全表。行向标号只需抄值，标号向行用上述插值。累计放大至多 $A^{O(1)}$，最后每行再插值一次即可。$\square$

<a id="pencils"></a>

## 2　任一非仿射坐标都提供分开的方向

**引理 2。** 假设 $f_u$ 在每行 $i$ 上与 $s_i x+b_i$ 相差可忽略，且到 $\operatorname{span}(1,x)$ 的无穷范数距离至少为 $A^{-C}$，$C$ 固定。对任意可忽略的正长度 $h$，长度为 $h$ 的区间至多含 $o(J)$ 个 $s_i$。对任意固定 $\eta>0$，除 $o(N)$ 个标号以外，每束中落在任一此类区间的行少于本束的 $\eta$ 比例。例外标号所占边为 $o(I)$。

**证明。** 在一个区间内按共用标号把行分成连通分量。取区间左端 $s$。在每个分量的标号上，$f-sx$ 与一个常数相差可忽略，沿长度至多 $n$ 的简单路相加即可。若一个分量覆盖固定正比例的标号，在 $f-sx$ 减去该常数后用引理 1，违反距离条件。因此分量的最大标号占比为 $o(1)$，对区间一致。分量占两侧的比例为 $a,b$ 时，$\beta b\le a^\alpha b^\beta$，即 $b\le C_\beta a^{\alpha/(1-\beta)}$。指数大于一，分量的标号集互不交，求和得第一项。

按长度 $h$ 将实轴分成半开格。每个例外标号指派给含有本束至少 $\eta/2$ 比例的一个格。记第 $j$ 格的行占比为 $b_j$，指派标号占比为 $a_j$，总占比为 $a$。最小度数与 (1) 给
$$
            \alpha\eta a/2\le \sum_j a_j^\alpha b_j^\beta
                    \le a^\alpha(\max b_j)^{\alpha+\beta-1}=o(1).
$$
最后再用 (1) 得边数结论。$\square$

<a id="component"></a>

## 3　允许先去掉少量关联

**引理 3。** 任意删掉 $o(I)$ 条边后，有一个分量含 $I-o(I)$ 条边及两侧各 $1-o(1)$ 比例的顶点。

**证明。** 包括孤点在内，记各分量占比为 $a_j,b_j$。同样有 $1-o(1)\le\sum_j a_j^\alpha b_j^\beta\le(\max b_j)^{\alpha+\beta-1}$。取最大的一项 $b_j=1-o(1)$，其外各行原来合计只占 $o(I)$ 条边，由 (1) 可知。此分量因而含几乎所有边，再用 (1) 得 $a_j=1-o(1)$。$\square$

<a id="english"></a>

## English proof

Write $N,J,I$ for the numbers of labels, rows and incidences, $n=N+J\to\infty$. Assume (1), with fixed exponents in $(0,1)$ of sum greater than one. Deleting one vertex in (1) gives minimum degrees at least $\alpha I/N,\beta I/J$. The abscissae belong to $[0,1]$. Any fraction at least $\rho=o(1)$ of a row spans at least $w\in(0,1]$ horizontally. Call a uniform bound negligible if it is $A^{-\omega(1)}$ for $A=(2n/w)^{1+\log\log(4n)}$. All assertions also apply on subsequences.

**Propagation.** Suppose label values $f$ agree up to negligible error $\epsilon$ on each row with a polynomial in $x$ of fixed degree at most $d$. Negligible values on any fixed positive fraction of the labels imply negligible values everywhere, including all coefficients on every row.

Indeed, from any fixed positive fraction of a row with values bounded by $t$ in absolute value, pick the leftmost remaining abscissa $z$ and discard $[z,z+w)$ repeatedly. Each step removes less than a $\rho$ fraction of the row, giving $d+1$ nodes at mutual distances at least $w$. Lagrange interpolation bounds the coefficients and all row values by $C_d w^{-d}(t+\epsilon)$. For an initial fraction $\gamma>0$ of labels, at least an $\alpha\gamma$ fraction of incidences meet them. Rows with at least an $\alpha\gamma/2$ fraction of such neighbors thus make up at least $(\alpha\gamma/2)^{1/\beta}$ of the rows by (1). Mark them in full. Apply the alternating growth argument of 597 §3 at a sufficiently small fixed neighbor fraction. In $O_{\alpha,\beta,\gamma}(1+\log\log(4n))$ rounds all vertices are marked. Pass values unchanged to incident labels and interpolate at newly marked rows. One last interpolation bounds all the coefficients. The total loss is at most $A^{O(1)}$.

**Slope spread.** Suppose $f$ agrees up to negligible error with $s_i x+b_i$ on row $i$ and has sup distance at least $A^{-C}$ from $\operatorname{span}(1,x)$ for fixed $C$. In any interval of negligible positive length $h$ there are $o(J)$ slopes, uniformly. Moreover for each fixed $\eta>0$ only $o(N)$ labels can have an $\eta$ fraction of their incident slopes in any such interval, which can depend on the label. They account for $o(I)$ incidences.

To see this, group the rows with slopes in the interval by connectivity through shared labels. For its left endpoint $s$, the oscillation of $f-sx$ on each component is negligible by summation on simple paths. Propagation after subtraction of a constant precludes a positive fraction of the labels in any component, even on a subsequence. For a component with label and row fractions $a,b$ we have $\beta b\le a^\alpha b^\beta$. The exponent $\alpha/(1-\beta)>1$ and disjointness of the label sets give the first claim by summation. Partition the real axis into half-open cells of length $h$. Assign each exceptional label to a cell containing at least an $\eta/2$ fraction of its incident slopes. For label and row fractions $a_j,b_j$ in each cell, put $a=\sum a_j$. Then
$$
        \alpha\eta a/2\le\sum_j a_j^\alpha b_j^\beta
             \le a^\alpha(\max b_j)^{\alpha+\beta-1}=o(1).
$$
Apply (1) once more to bound the exceptional incidences.

**Connectivity after deletion.** After deleting $o(I)$ edges, include isolated vertices in the component list and denote component fractions by $a_j,b_j$. Now $1-o(1)\le\sum a_j^\alpha b_j^\beta\le(\max b_j)^{\alpha+\beta-1}$. Rows outside the component with largest $b_j$ have $o(I)$ edges by (1). This component has $I-o(I)$ edges and hence a $1-o(1)$ fraction of each vertex class. $\square$
