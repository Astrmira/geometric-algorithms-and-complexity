# 404　有界有理式的对数只能有线性多个加法独立方向

2026-12-17 · [English proof](#english) · [一次子集和](301_planar_weak_nets_without_horizontal_spread.md#entropy) · [真实偏差与重建偏差](403_one_recovered_point_per_label_preserving_many_error_scales.md#retain)

<a id="main"></a>

## 1　对所有子集乘积再做一次子集和

给定实向量 $z\in\mathbb R^s$。考虑任意有限多个正数
$$
                           a_j=|P_j(z)/Q_j(z)|,
$$
其中 $P_j,Q_j$ 为整系数多项式，总次数至多固定 $d$，系数绝对值之和各至多固定 $H$，所取分子分母均非零。称一组实数为 $b$-分离的，若所有不同下标子集之和两两相差至少 $b$，包括空集。

**定理 1。** 存在 $C=C(d,H)$，使得 $\log_2 a_j$ 中任一 $1$-分离子组的大小至多 $C(s+1)$。若 $y_j$ 满足
$$
             |y_j-\log_2 a_j|\le [4(C+2)(s+1)]^{-1},
$$
则可从 $y_j$ 中取至多 $C(s+1)$ 个值 $b_1,\ldots,b_k$，使每个 $y_j$ 到某个 $\sum_i \lambda_i b_i$ 的距离小于 $2$，其中 $\lambda_i\in\{-1,0,1\}$。

**证明。** 取 $l$ 个符合第一项的数。对每个 $A\subseteq[l]$ 写
$$
                      U_A=\prod_{j\in A}P_j
                                \prod_{j\notin A}Q_j .
$$
在 $z$ 上取绝对值，得到的 $2^l$ 个数排好后相邻之比至少是二，因为所乘公共分母相同。故每项严格大于前面各项之和。按 $U_A(z)$ 的符号调正各多项式，则它们的 $2^{2^l}$ 份子集和在 $z$ 上两两不同，必为两两不同的整系数多项式。每份总次数至多 $dl$，系数绝对值至多 $(2H)^l$。于是
$$
                 2^{2^l}\le \big(2(2H)^l+1\big)^{\binom{s+dl}{s}}.
$$
取两次二进对数，$s\ge1$ 时有
$$
             l\le O_H(\log(2l))
                         +s\log_2\!\big(e(1+d l/s)\big).
$$
第二项除以 $l$ 在 $l/s\to\infty$ 时趋于零，得第一项。$s=0$ 时直接用二项系数为一的原界。

取 $y_j$ 中极大的 $2$-分离子组。若其大小超过 $C(s+1)$，只取前 $\lfloor C(s+1)\rfloor+1$ 项。替换成精确对数后，每个子集和之差改变少于一，违反第一项。最后由极大性，每个未入选值加入后必有两个不同的下标子集之和相差小于二。新值恰在其中一侧，移项即得所称表示。$\square$

<a id="use"></a>

## 2　对同一张表的所有真实误差同时有效

在 [403 定理 1](403_one_recovered_point_per_label_preserving_many_error_scales.md#main) 中取第 3 节所选的全部合格三元组，取真实内插误差的二进对数。**其任一 $2$-分离子组至多有 $O_\sigma(m^{23/24+\sigma})$ 项**，且所有这些对数同时有定理 1 的近似表示，只用这么多个真实误差对数。

事实上，取 $z$ 为全部种子的横纵坐标，$s\le2m^{23/24+\sigma}$。用恢复点计算内插误差，只用三点坐标的固定有理式，故由 [402](402_recovering_both_coordinates_from_fewer_seeds_than_row_length.md#proof) 可以取仅依赖 $\sigma$ 的 $d,H$。其与真实误差之差至多 $22m^{-10}h_b$，而真实误差大于 $h_b/16$。两个对数之差为 $O(m^{-10})$，满足上面的扰动要求。

**限制。** 这条结论约束子集和，不能直接断言有值的二进档本身只有 $O(s)$ 个。例如给 $s=2q$ 个变量分别赋值 $2^i,2^{qj}$，其中 $0\le i,j<q$ 分属两组。两组各取一项相乘，已有 $q^2$ 个不同档。要排除 403 的几何表，尚须使用同一批坐标反复组成近共线长行的条件。

<a id="english"></a>

## English proof

Let $a_j=|P_j(z)/Q_j(z)|>0$ at a common $z\in\mathbb R^s$, with integer polynomials of degree at most $d$ and coefficient $\ell_1$ norm at most $H$. Call a subfamily $b$-separated if all sums over different index subsets, including the empty set, have mutual distance at least $b$.

**Theorem.** Every $1$-separated subfamily of the binary logarithms has size at most $C(s+1)$, $C=C(d,H)$. If the logarithms are perturbed by at most $1/[4(C+2)(s+1)]$, the perturbed values are within distance strictly less than two of signed sums of at most $C(s+1)$ of those values, with coefficients in $\{-1,0,1\}$.

For $l$ members of such a separated subfamily, form all $2^l$ polynomials $U_A$ displayed in Section 1, clearing the same product of denominators. Make each evaluation positive by a sign change. Their sorted values grow by a factor at least two, so all $2^{2^l}$ subset sums differ. These are different integer polynomials of degree at most $dl$ and coefficient magnitudes at most $(2H)^l$. Counting them gives the double exponential inequality in Section 1. Taking logarithms twice yields $l\le O_H(\log(2l))+s\log_2(e(1+dl/s))$ for $s>0$, proving the bound. For $s=0$ the monomial count is one.

A maximal $2$-separated subfamily of perturbed values still has size at most $C(s+1)$, since otherwise the first $\lfloor C(s+1)\rfloor+1$ members would remain $1$-separated after undoing the perturbation. Adding any unselected value creates two subset sums within distance less than two. Only one includes that value, proving the representation.

Apply this to all the good triples in [403](403_one_recovered_point_per_label_preserving_many_error_scales.md#retain) simultaneously. The $s\le2m^{23/24+\sigma}$ real parameters are the seed coordinates. The recovered interpolation errors have bounded rational complexity by 402. Their true counterparts exceed $h_b/16$ and differ by at most $22m^{-10}h_b$, giving logarithmic error $O(m^{-10})$. Consequently every $2$-separated subfamily of the true error logarithms has size $O_\sigma(m^{23/24+\sigma})$ and a common approximate signed-sum representation exists with that many generators. $\square$

The number of occupied dyadic bands alone need not be linear in $s$. Products between two groups of $q$ variables valued at $2^i$ and $2^{qj}$ for $0\le i,j<q$ occupy $q^2$ bands using $2q$ variables.
