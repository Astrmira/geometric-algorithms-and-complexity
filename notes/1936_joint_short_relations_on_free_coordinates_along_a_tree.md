# 1936　沿树逐边选自由坐标，整组读数也避开逐次改写的方程

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [读根](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#root) · [精度](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#budget) · [逐中心门槛](1935_quadratically_many_common_groups_and_a_cube_root_per_center.md#main) · [三步路](1937_a_matching_criterion_for_coordinate_choices_on_rooted_trees.md#main) · [有限核验](../experiments/handbook_20261223/grouped_closures_and_coordinate_assignments.py) · [English proof](#english)

<a id="main"></a>

## 1　一条边付一个自由坐标

假设一般平面弱网主幂为 $3/2$，取 [1935](1935_quadratically_many_common_groups_and_a_cube_root_per_center.md#main) 的固定早段及 $L,D,H$。给定一棵有根树，$e\ge1$ 条边。指定根的一侧，将树映到图中，边映为旗。允许不同顶点映到相同标号。给每个非根顶点取一个数，点取 $x$，行取 $s$，按任一预定顺序排成 $T$。每步另一个坐标由入边的仿射关系确定到 $O(\tau)$。树的映射数为 $m^{3+e+o(1)}$。

每个实际根标号有一张自己的表，含至多 $m^{1/3-\delta}$ 组，每组至多 $b$ 个任意实数，$0<\delta<1/3$ 与 $b$ 固定。允许每次另取根的两个真实坐标。对每份映射，选一组参数，并选总次数至多 $D$、系数绝对值和至多 $e^H$ 的整系数多项式。代入参数及根坐标后得到 $T$ 上的多项式 $P$。

**定理。** 有 $C,\sigma>0$，只依赖固定数据，使得对充分大的 $m$ 及 $B=D^C(H+\log(2m))\le L$，能做到
$$
                  P\ne0,\qquad
                      |P(T)|\le e^{-B}\|P\|_\infty                 \tag{1}
$$
的映射至多 $m^{3+e-\sigma}$ 份。范数为代入后的最大系数模。每份映射可单独选参数组和方程。

例如两层树可同时涉及一行上的横坐标和各点上另选的斜率。长路径上奇偶相间的所有自由坐标也可放进同一检验。只要求映射保边，不要求不相邻的顶点之间没有额外关联。

<a id="history"></a>

## 2　让表跟随末边的起点

**证明。** 沿反例子列令 $C\to\infty,\sigma\downarrow0$。记 $M=H+\log(2m)$，如 [1901 第 2 节](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#budget)，允许次数 $D^{O(1)}$ 和对数范数 $M D^{O(1)}$，并在门槛 $R\le L$ 满足 $R/(MD^c)\to\infty$ 对每个固定 $c$ 时使用误差 $e^{-R}$。在任意合格 $R$ 与 $M$ 之间，可插入合格的 $R',S$，使 $R/R',R'/S$ 均超过 $D$ 的任意固定幂且趋于无穷。

在能以某个合格 $R$ 和上述预算使 $m^{3+e-o(1)}$ 份映射满足 (1) 的树中，取边数最少者。无边情形没有这样的非零常数式。删一片非根叶，将 $T$ 重排成 $(U,t)$，写
$$
                       P(U,t)=\sum_k P_k(U)t^k .
$$
若在实际前缀处所有 $|P_k(U)|\le e^{-S}\|P\|_\infty$，取一个包含最大系数的 $P_k$。删叶后的树就有一份门槛 $S$ 的关系，且多项式非零。一份前缀至多有 $m^{1+o(1)}$ 个延伸，由最小性，这些映射不可能仍有 $m^{3+e-o(1)}$ 份，允许再取子列。

其余映射满足一元式的归一化残差至多 $e^{-R+S}$。按 [1896 第 2 节](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#root) 取某个复根的实部，以原参数及前缀的真实数值将 $t$ 单值读到误差 $e^{-R'}$。公式次数及对数系数和在允许预算内，局部量词数有固定界。参数模长不参与估计，这里只在代入后的式子上读根。

令 $v$ 是被删叶的父顶点。固定 $v$ 的实际像后，删叶树从 $v$ 向外长，至多有 $m^{e-1+o(1)}$ 份前缀映射。对每个实际 $v$ 分别选一份能给出最多成功末边的前缀，故所得不同末边总数至少
$$
                         m^{3+e-o(1)}/m^{e-1+o(1)}
                                  =m^{4-o(1)} .
$$
一份前缀和一条末边唯一确定全映射，即使有重复标号也如此。对每个实际 $v$，取该前缀指定的根的表，在每组附上根坐标和 $U$。这是该中心自己的表，仍只有 $m^{1/3-\delta}$ 组，每组大小有固定界。由 [1935 第 2 项](1935_quadratically_many_common_groups_and_a_cube_root_per_center.md#main) 矛盾，因为 $R'$ 足够大。$\square$

根处可以有固定张私表，一起使用时只需组数的乘积满足门槛。表若还依赖未固定的其他顶点，第 2 节的降元步骤就未必保留相同假设。

---

<a id="english"></a>

# Joint relations on the free coordinates along a tree

Assume exponent $3/2$ for general planar weak nets. Use the fixed early graph and $L,D,H$ of [1935](1935_quadratically_many_common_groups_and_a_cube_root_per_center.md#english). Fix a rooted tree with $e\ge1$ edges and a side for the root. Map edges to flags, allowing repeated labels. From each nonroot vertex take the abscissa $x$ if a point, the slope $s$ if a row. Collect these in any fixed order in $T$. At each step the other coordinate follows from the affine relation on the incoming edge to error $O(\tau)$. There are $m^{3+e+o(1)}$ maps.

Give each actual root label a private table of at most $m^{1/3-\delta}$ groups of up to $b$ arbitrary reals, with $0<\delta<1/3$ and $b$ fixed. The actual root coordinates are also available. For each map choose a group and an integer polynomial of total degree at most $D$ and coefficient sum norm at most $e^H$. Specialize the group and root coordinates, obtaining a polynomial $P$ in $T$.

**Theorem.** For some $C,\sigma>0$ depending only on the fixed data, for sufficiently large $m$ and $B=D^C(H+\log(2m))\le L$, at most $m^{3+e-\sigma}$ maps admit
$$
                  P\ne0,\qquad |P(T)|\le e^{-B}\|P\|_\infty.
$$
The norm is the maximum absolute coefficient after specialization. The group and equation may change at every map.

A tree of height two can test abscissae on a row jointly with further slopes chosen at those points. On a long path one can test all alternating free coordinates at once. Extra incidences among nonadjacent vertices are allowed.

**Proof.** Along counterexamples let $C\to\infty,\sigma\downarrow0$. Put $M=H+\log(2m)$. As in [1901, Section 2](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#budget), allow degrees $D^{O(1)}$, logarithmic norms $MD^{O(1)}$ and thresholds $R\le L$ such that $R/(MD^c)\to\infty$ for every fixed $c$, with error $e^{-R}$. Between any such $R$ and $M$ insert two more admissible thresholds $R',S$ with both $R/R'$ and $R'/S$ tending to infinity faster than every fixed power of $D$.

Choose a tree with the fewest edges attaining $m^{3+e-o(1)}$ hits along a subsequence with some admissible threshold $R$ and the allowed budgets. A nonzero constant precludes zero edges. Remove a nonroot leaf, write $T=(U,t)$ and expand $P(U,t)=\sum_k P_k(U)t^k$. If all $|P_k(U)|\le e^{-S}\|P\|_\infty$ at the actual prefix, choose a $P_k$ containing a maximum coefficient. This gives a normalized relation on the smaller tree at threshold $S$. Each prefix has at most $m^{1+o(1)}$ extensions, so by minimality this case cannot account for $m^{3+e-o(1)}$ hits even on a further subsequence.

On the remaining maps the univariate normalized residual is at most $e^{-R+S}$. By [1896, Section 2](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#root) take the real part of a nearby complex root, reading $t$ to error $e^{-R'}$ from the original parameters and actual prefix values. This uses a single-valued formula within the enlarged budgets and a bounded number of local quantifiers. Parameter magnitudes are irrelevant since root proximity uses the specialized polynomial.

Let $v$ be the parent of the removed leaf. For each fixed image of $v$, grow the smaller tree from $v$. It has at most $m^{e-1+o(1)}$ prefix maps. For each such center choose a prefix giving the largest number of successful last edges. These give at least $m^{3+e-o(1)}/m^{e-1+o(1)}=m^{4-o(1)}$ distinct last edges in total. A prefix and last edge determine a map even with repeated labels. For each center take the root table selected by its prefix and append the root coordinates and $U$ to each group. This is a private table of at most $m^{1/3-\delta}$ groups of bounded size per center. Part 2 of [1935](1935_quadratically_many_common_groups_and_a_cube_root_per_center.md#english) gives a contradiction since $R'$ is admissible. $\square$

One may combine a fixed number of private tables at the root when the product of their group counts meets the bound. Dependence on further vertices could invalidate the reduction to the smaller tree.
