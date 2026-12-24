# 1467　用原输入上部分中心的方向数据判定平面弱网有幂次改进

2026-12-24 UTC · 手册第 2 问 · [原输入提取](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#main) · [差值尺度](1464_many_scales_of_secant_differences_after_independent_changes_of_direction_parameters.md#main) · [短关系](1465_choosing_independent_endpoints_of_pairs_with_separated_differences.md#main) · [多重和](1466_exact_growth_by_short_relation_free_sets_via_monomial_shadows.md#main) · [English proof](#english)

<a id="main"></a>

## 1　可以直接施加在点集上的条件

给定 $0<\delta<1/4$ 和 $C\ge 1$，存在 $c>0$。设 $\mu$ 为平面有限支撑概率，$R\ge2$，固定仿射坐标。允许先放弃总质量至多 $R^{-\delta}$ 的点。若对剩余支撑中每个大小介于 $R^{3/2-\delta}$ 与 $R^{3/2+\delta}$ 的子集 $S$，至少 $|S|R^{-c}$ 个中心通过下述检验，则存在大小
$$
                              O_{\delta,C}(R^{3/2-c})
$$
的弱 $1/R$-网，范围为全部凸集。若每个保留中心都能用其余全部保留点通过同一检验，显然也够。

在中心 $p$ 删去至多 $R^{1-\delta}$ 个端点。对其余非竖直割线的斜率分至多 $R^c$ 类，每类用一个[复杂度](1463_almost_constant_derivatives_on_dense_subgraphs_of_real_incidence_tables.md#main)不超过 $R^c$ 的方向函数，可取方向角、分式线性函数或非常数有理函数绝对值的对数。忽略定义时去掉的参数。用实数 $z_u$ 记录变换后的读数，允许类内非零差值的双向乘法误差 $2^{R^{\delta/16}}$，每中心另有至多 $R^{3/2-\delta}$ 对完全不受约束。每一类可任选以下一条，记该类记录值集为 $A$。

1. 正差值至多占据 $R^{1/2-\delta}$ 个二进数量级。
2. $A$ 落在 $q$ 个实数的整数组合的平移内，系数绝对值至多 $2^{R^{\delta/16}/2}$，$q\le R^{1/2-\delta}$。
3. 对某非空有限集 $B$ 及某个 $1\le t\le C$ 的整数，$|B|\le R^C$ 且 $|B+tA|\le R^{(1/2-\delta)t}|B|$。
4. 对某非空有限集 $B$，$|B+A|\log_2(2|B|)\le R^{1/2-\delta}|B|$。

例如若每个中心的非零斜率绝对值集与某个多项式大小的非空正数集相乘后，大小至多为后者的 $R^{1/2-\delta}$ 倍，可用第三条。所有点集和参数均可随 $R$ 改变。结论不提供 $c$ 的显式计算，也没有假定任意输入都能通过。

## 2　换参能省去平方根量级的尺度数

取中心为原点，横坐标为 $1$ 的端点纵坐标取 $1/(X_i+u_j)$，其中 $X_i=2^{10hi}$，$u_0=0$，$u_j=2^{-3j}$，$1\le i,j\le h$，并包括 $j=0$。原斜率的差值占据至少 $h^2$ 个数量级。经倒数变换后至多 $4h$ 个。这个例子只比较一个中心的检验。

<a id="english"></a>

# A power saving for planar weak nets from directions at a fraction of the centers

**Abstract.** We give a sufficient condition on the original support for an upper bound with exponent strictly below $3/2$. On every sufficiently large subset in a prescribed size range only a fraction of the centers must pass the test. Alternatives at a center include small additive or multiplicative growth, bounded integer descriptions and few scales of differences. The test allows arbitrary outliers of small total mass, independently chosen charts and errors in pairwise measurements.

## 1. The test

Fix $0<\delta<1/4$ and $C\ge1$. Let $R\ge2$, and write $D=2^{R^{\delta/16}}$. Fix affine coordinates on the plane. For a finite set $S$, a center $p\in S$ and a number $c>0$, use the following test.

Remove at most $R^{1-\delta}$ endpoints from $S\setminus\{p\}$. Ignore vertical secants. Color the other endpoints in at most $R^c$ colors. At each color choose a function $F$ of complexity at most $R^c$ in the [derivative estimate](1463_almost_constant_derivatives_on_dense_subgraphs_of_real_incidence_tables.md#english). Write $v_u=F(s_{pu})$ for the resulting value on the secant slope, omitting any removed parameters in the definition of the function. Use the values themselves or assign real numbers $z_u$ satisfying
$$
                  D^{-1}|v_u-v_w|\le |z_u-z_w|\le D|v_u-v_w|
$$
on all within-color pairs with different defined values, except for a total of at most $R^{3/2-\delta}$ unordered pairs at this center.

The center passes if choices exist for which in every color the set $A$ of assigned numbers satisfies at least one of the following conditions. The choice of condition is separate for each color.

1. **Differences.** At most $R^{1/2-\delta}$ intervals $[2^j,2^{j+1})$, $j\in\mathbb Z$, contain a positive element of $A-A$.
2. **Integer span.** For some real $a,b_i$ and integer $0\le q\le R^{1/2-\delta}$,
$$
               A\subseteq a+\Big\{\sum_{i=1}^q n_i b_i:
                                  n_i\in\mathbb Z,\ |n_i|\le\sqrt D\Big\}.
$$
3. **Growth.** Some finite set $B$ with $1\le |B|\le R^C$ and some integer $1\le t\le C$ satisfy
$$
                         |B+tA|\le R^{(1/2-\delta)t}|B| ,
$$
where $tA$ allows repetitions.
4. **Growth with a larger set.** Some nonempty finite $B$ satisfies
$$
                     |B+A|\log_2(2|B|)\le R^{1/2-\delta}|B|.
$$

For example one may measure angles by $\arctan s$, or use $\log |G(s)|$ for a nonconstant rational function $G$ of bounded degree off its zeros and poles. In the latter case, taking exact readings and exponentiating in condition 3 gives a product test for the set of $|G(s)|$ with any suitable positive set of size at most $R^C$.

## 2. Weak nets

**Theorem 1.** There are $c>0$ and $C_0$ depending only on $\delta,C$ with the following property. Let $\mu$ be a finitely supported planar probability. Discard sites of total probability at most $R^{-\delta}$. Suppose on every subset $S$ of the remaining support of size
$$
                           R^{3/2-\delta}\le |S|\le R^{3/2+\delta}
$$
at least $|S| R^{-c}$ centers pass the test with parameter $c$. Then all convex sets of original mass at least $1/R$ can be hit by at most $C_0 R^{3/2-c}$ points in the plane.

In particular, it suffices that each retained center passes on the full remaining support. All four alternatives are inherited on restriction, using the same choices and witnesses.

*Proof.* Suppose no such pair of constants exists. Choose counterexamples with $c\downarrow0$ and $C_0\to\infty$. The usual finite upper bound uniform in the input for each bounded range of $R$ implies $R\to\infty$, for instance by the [general planar bound](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english). The required size is at least $R^{3/2-o(1)}$.

Apply the [full-scale extraction](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#english) with the discarded sites unavailable. Use its table in the [secant difference theorem](1464_many_scales_of_secant_differences_after_independent_changes_of_direction_parameters.md#english). That proof only deletes sites after extracting the table. It gives $S=X$ of size $R^{3/2+o(1)}$ in the retained support. Thus at least $R^{3/2-o(1)}$ centers pass on this $S$. Fix choices realizing the test at all of them.

Use [Theorem 3 on choosing endpoints](1465_choosing_independent_endpoints_of_pairs_with_separated_differences.md#english) with parameter $\delta/2$. Its positive exponent for complexity and colors exceeds $c$ eventually. Both exception allowances suffice, and its allowed distortion is exactly $D$. At a passing center outside the exceptional set, in one color the proof gives at least
$$
                            k=\lceil R^{1/2-\delta/2}\rceil
$$
numbers with no nontrivial integer relation of maximum coefficient at most $\lfloor D\rfloor$. In this same color it first gives at least $k$ positive differences of assigned numbers increasing by factors greater than two. Thus condition 1 fails.

For condition 2 take all sums of the $k$ independent numbers with coefficients from $0$ to $T=\lfloor D\rfloor$. All $(T+1)^k$ sums are distinct. A description as in condition 2 would give at most
$$
                           (kT+1)(2kT\sqrt D+1)^q
$$
possibilities by summing the coefficients of $a$ and of each $b_i$ separately. Taking logarithms and using $\log k=o(\log D)$ gives $k=O(q+1)$, impossible.

For condition 3 take a fixed integer $h>C/(1/2-\delta/2)$. The [monomial shadow bound](1466_exact_growth_by_short_relation_free_sets_via_monomial_shadows.md#english) gives $|B+tA|/|B|\ge(k/(h+C))^t$ for all the indicated $B,t$ once $R$ is large. This excludes condition 3. Condition 4 fails by the arbitrary-set estimate in the endpoint theorem, which gives at least $k/4$ for the ratio times the indicated logarithm. This contradicts the test in the chosen color. $\square$

The exponent saving is existential. The proof gives no assertion that arbitrary planar supports meet the test.

## 3. Effect of inversion on the first test

At the origin take endpoints at abscissa one with ordinates
$$
       \frac{1}{X_i+u_j},\quad X_i=2^{10hi},\quad
       u_0=0,\quad u_j=2^{-3j}\ (j\ge1),\qquad
                   1\le i\le h,\quad 0\le j\le h ,
$$
where $h\ge2$ is an integer. In a block $i$ the difference from the first slope to slope $j\ge1$ is
$$
                     \frac{u_j}{X_i(X_i+u_j)}
                       \in (2^{-20hi-3j-1},2^{-20hi-3j}) .
$$
These occupy $h^2$ different dyadic intervals. After inversion, within-block differences are either $u_j$ or between $u_j/2$ and $u_j$ for the larger nonzero increment $u_j$. Between blocks the differences are between $X_i/2$ and $2X_i$ for the larger index $i$. Thus at most $4h$ intervals are occupied after inversion. This compares the tests at one center only.
