# 1573　真关联足够多的每张子表都有整表的符号秩

2026-12-25 UTC · 手册第 2 问 · [任意删选后的带图样](1572_reciprocal_scales_and_finite_patterns_in_arbitrary_subtables_of_rounded_hyperplanes.md#main) · [三层下界](1570_a_borsuk_ulam_bound_for_concatenated_rows_and_rounded_hyperplanes.md#main) · [直线的精确秩](1518_a_sign_rank_six_witness_for_rounded_lines_and_positive_error_density.md#main) · [English proof](#english)

<a id="main"></a>
## 1　稀疏子表上的秩稳定性

固定 $s\ge1$。可以只指定取整值和上下各 $k$ 层，也可以指定全表。具体地，写
$$
                   e=y-b-\lfloor a\cdot x/M\rfloor .
$$
$e=0$ 为正，$1\le |e|\le k$ 为负，其他位置可任意填充。$k=\infty$ 表示全表。

**定理。** 对每个固定的 $s,k$，存在整数 $r_{s,k}$ 和常数 $\sigma,\gamma>0$。对充分大的 $M$，整表和每张含有 $E\ge M^{2s+1-\sigma}$ 个正位置的子表，符号秩都恰好为 $r_{s,k}$。进一步任意取消至多 $\gamma E$ 条符号要求也不降秩。

这个数等于有限实带图样的最大符号秩。全表在 $s=1$ 时为六，$s=2$ 时为九或十。对 $s\ge2$，只检查相邻两层和真值也有
$$
             2s+3+2\lfloor(s+1)/3\rfloor\le r_{s,k}\le\binom{s+3}2.
$$
稳定性本身不依赖我们能否算出这个整数。

## 2　分块也要付出多项式代价

用任意矩形覆盖正位置。矩形可以重叠，每个矩形都可以独立选取低秩矩阵。如果每块的秩都小于 $r_{s,k}$，且块内的符号错误数不超过该块正位置数的 $\gamma$ 倍，覆盖常数比例的正位置至少需要 $\Omega(M^\sigma)$ 块。特别是不能只分成多对数块后在各块独立降一秩。这里要在所选行列的交叉表上检查指定符号。只对选中的正位置负责，不能推出同一结论。

<a id="english"></a>
# Sign rank on every subtable with many incidences

**Abstract.** For rounded hyperplanes the sign rank stabilizes to a constant depending on the dimension. Every rectangular restriction retaining at least a small inverse power of the incidences has the same sign rank, even after a further arbitrary deletion proportional to its incidence count. The conclusion also holds if the required signs are restricted to a fixed number of levels on either side of the rounded value.

## 1. The limiting integer

Fix $s\ge1$ and $k\in\{1,2,\ldots\}\cup\{\infty\}$. In the real model take any finite lists of rows $(\alpha,\beta)$ and columns $(X,Y)$ with $\alpha,X\in\mathbb R^s$ and $\beta,Y\in\mathbb R$. Use
$$
                         D=1+\beta-Y+\alpha\cdot X.
$$
Require all $D$ to be nonintegral. Prescribe a positive sign when $\lfloor D\rfloor=0$, a negative sign when $1\le|\lfloor D\rfloor|\le k$, and no sign elsewhere. Let $r_{s,k}$ be the maximum over these lists of the minimum rank of a real matrix satisfying the prescribed signs strictly.

The maximum exists. The polynomial $D(1-D)$ satisfies the requirements with rank at most $\binom{s+3}2$, by expansion in the $s+1$ column coordinates. Hence the set of possible minimum ranks is a nonempty bounded set of integers. Avoiding all integer boundaries is convenient and allows arbitrary small perturbations of a finite witness.

## 2. Rectangular restrictions

Take integer rows $a\in[M]_0^s,b\in[M]_0$ and columns $x\in[M]_0^s,y\in[(s+1)M]_0$. Now use $D=b-y+a\cdot x/M$ with the same prescriptions, including its boundary values. Thus $-\lfloor D\rfloor=y-b-\lfloor a\cdot x/M\rfloor$.

**Theorem 1.** There are $\sigma,\gamma>0$ depending only on $s,k$ such that for all sufficiently large $M$ the following holds. Let $A\times B$ be any subtable containing $E\ge M^{2s+1-\sigma}$ positive positions. Its prescribed signs have minimum rank $r_{s,k}$. This remains true after canceling the prescriptions at any set of at most $\gamma E$ positions.

**Proof.** Add $1/(2M)$ to every $D$. This preserves every floor and avoids the integers. The new values are in the real model, for example with $\alpha=a/M$, $X=x$, $\beta=b-1+1/(2M)$ and $Y=y$. This proves the upper bound even for the whole table.

Choose finite lists attaining $r_{s,k}$. The minimum distance of their $D$ values from the integers is positive. Apply [Note 1572, Theorem 1](1572_reciprocal_scales_and_finite_patterns_in_arbitrary_subtables_of_rounded_hyperplanes.md#english) with smaller tolerance, $\lambda=1+\beta$, $\mu=-Y$ and the canceled positions as the forbidden set. Every floor is preserved in the selected submatrix. Restriction of a realizing matrix to these rows and columns gives the lower bound. Repeated rows or columns in the lists do not affect rank. $\square$

The whole table has $M^{2s+1}$ positive positions. By [Note 1518](1518_a_sign_rank_six_witness_for_rounded_lines_and_positive_error_density.md#english), $r_{1,\infty}=6$. For $s\ge2$, [Note 1570](1570_a_borsuk_ulam_bound_for_concatenated_rows_and_rounded_hyperplanes.md#english) gives
$$
 2s+3+2\lfloor(s+1)/3\rfloor\le r_{s,1}\le r_{s,k}
                                \le r_{s,\infty}\le\binom{s+3}2.
$$
In particular both $r_{2,1}$ and $r_{2,\infty}$ lie in $\{9,10\}$. The theorem does not assert that they agree.

## 3. Covers and protocols

**Corollary 2.** Let a family of rectangles cover at least $\delta M^{2s+1}$ positive positions, with $0<\delta\le1$. On each rectangle permit a separate matrix of rank below $r_{s,k}$, with at most $\gamma$ times the number of positive positions in that rectangle as its total number of errors at prescribed positions. Then the family has at least $\delta M^\sigma$ rectangles.

Indeed the errors could be canceled. Theorem 1 therefore bounds the number of positive positions in each rectangle by $M^{2s+1-\sigma}$. Sum even if rectangles overlap. $\square$

For example, consider a deterministic binary communication protocol whose two parties hold the row and column. At each leaf allow an independently chosen representation of rank below $r_{s,k}$, required to be correct on every prescribed entry reaching the leaf. A fixed transcript restricts each party's input separately, giving a rectangle. Thus the worst transcript length is at least $\sigma\log_2 M$. More precisely, on a uniformly random positive position every leaf has probability at most $M^{-\sigma}$, so the transcript entropy and the expected length on these positions are at least $\sigma\log_2 M$. The latter uses the prefix property of leaves.

These are restrictions on representing the table. They do not give a weak-net upper bound for arbitrary point placements.
