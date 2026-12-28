# 1870　在原多项式计数的整个密度范围内，复画法数和坐标域次数都是次幂

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [图与比较](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#main) · [联合分类](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#main) · [混合矩](1868_sampling_the_two_endpoints_and_their_difference_to_control_a_fourth_moment.md#main) · [换权](1869_grouping_the_weights_in_the_third_moment_of_a_critical_pairing.md#main) · [精确拟合](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#main) · [有限核验](../experiments/handbook_20261223/paired_fourth_moments_and_exact_drawings.py) · [English proof](#english)

<a id="main"></a>

## 1　图上的结论

令 $L=\log m,\ 1+\log(2+L)\le F=o(L)$。取 [1635 定理 1](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#english) 的简单二部图。两侧大小在 $m^3e^{\pm F}$ 内，至少 $m^4e^{-F}$ 条边，最大度 $me^F$ 以内，任意 $u,v$ 个两侧顶点间边数至多 $e^F((uv)^{2/3}+u+v)$，两侧比例 $a,b$ 间的边比例至多 $(ab)^{11/20}$。精确画法在两侧分别单射，要求指定边在复射影平面上关联，允许有额外关联。按共同复射影变换识别，保留标号。

**定理。** 有绝对常数 $C$，使以下三个量均至多
$$
    \boxed{\quad \exp\left(C L(F/L)^{1/4}
                                  \exp(C(F/L)\log L)\right).\quad}   \tag{1}
$$

* 全部精确画法数。
* 任一精确画法在任意四点标架归一后的共同坐标域次数。
* [1635](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#english) 的近似画法覆盖数，沿用该篇全部参数及逐标号比较精度。

第三项具体为仿射量模至多 $B$，边上 $|y-sx-b|\le\tau$，同行横坐标、同束斜率在任一半径 $\omega\le1$ 的盘内各至多 $g=m^{o(1)}$ 项，$B\ge2(N+J)/\omega$，其中 $N,J$ 为两侧大小。写 $\ell=1+\log\log(4m)$，要求 $\tau\le B^{-\ell h_m}$，$h_m\to\infty$。覆盖代表来自给定族，点和线在共同变换后方向误差均至多 $B^{C\ell}\tau$，矩阵与逆的范数至多 $B^C$。

当 $F=O(L/\log L)$ 时，(1) 是
$$
                       \exp O\left(L/(\log L)^{1/4}\right).
$$
[1635](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#main) 在此处是 $m^{O(1)}$。甚至当 $F\le c_1 L\log\log L/\log L$，只要固定 $c_1>0$ 充分小，(1) 仍是 $m^{o(1)}$。例如取 $C c_1<1/8$，即可把 $\exp(C(F/L)\log L)$ 控制在 $(\log L)^{1/8}$ 以下。这里不要求逆对数幂的谱投影精度，也不假设 [1844](1844_a_positive_spectral_band_test_for_complex_drawings_at_vanishing_accuracy.md#main) 的谱带条件。

## 2　每份画法只提取一个标量

按 1635 以同一份权平衡，取均方根距离有固定分离的任意有限代表表。该篇的比较论证保证这足以控制第一及第三项，原边缘与保留边缘全变差趋零。记 $X,Y$ 为两端的秩一投影。按 [1837](1837_the_sharp_complex_flag_inequality_and_classification_of_diffuse_limits.md#main) 及 [1841 第 2 节](1841_a_conditional_three_eighths_exponent_for_all_complex_drawings.md#discard)，标架平衡后的极限均为实均匀型或复均匀型。表可分成两张子表，在每张中任两不同项的任意联合极限都独立。具体地，按模酉分离常数的三分之一连接模反酉距离更小的项，两次反酉比较合成酉比较，故图为匹配。分开每对后用 [1835](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#main)。

在每一份中单独选复单位列 $a$，使下列两个读数
$$
       u=a^*(X-I/3)a,\qquad v=a^*(Y-I/3)a
$$
中 $u$ 的三阶矩极大。该矩有固定正下界。在实型极限取该实型内的 $a$，$a^*Xa$ 的前三阶矩是 $1/3,1/5,1/7$。在复型极限是 $1/3,1/6,1/10$。两种中心三阶矩依次为 $16/945,1/135$。由紧性，有限表最终有 $\mathbb E u^3\ge1/270$。同理在各子表内，不同项的 $(u,v)$ 在两端边缘平均内积下一致有内积 $o(1)$，因为任取子列还可以使两个 $a$ 都收敛，极限读数中心化且独立。

取 [1834](1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md#space) 的负谱窗，宽度 $\delta=K F/L$，$K$ 是充分大的固定常数。令 $d$ 为其维数，按两端平均内积取标准正交基，取值列如 [1868](1868_sampling_the_two_endpoints_and_their_difference_to_control_a_fourth_moment.md#main) 记为 $f,-g$。把 1635 第 2 节的右侧变号即有
$$
           d\le C L^2\exp(C_K(F/L)\log L),\qquad
           \operatorname{dist}((u,v),E)^2\le C/K+O(F/L).           \tag{2}
$$
这里 $E$ 是该标量窗，后一估计先对全部矩阵分量求和，再与 $aa^*$ 配对。距离界的常数及窗中单位方向的四阶矩界均可独立于固定的 $K$，因为所用奇异值最终大于 $1/3$。

记正交投影的系数向量为 $x$。其范数至多一。由四阶矩界及二、四阶插值，先把 $K$ 取得充分大，再令 $m$ 充分大，可使
$$
                \mathbb E(x^\top f)^3\ge1/540,\qquad
                |\langle x,x'\rangle|\le\epsilon_{1/540}            \tag{3}
$$
对同张子表中不同项成立。第二个常数由 [1869](1869_grouping_the_weights_in_the_third_moment_of_a_critical_pairing.md#main) 给出，可再缩小以免投影重合。

## 3　合并及对弱网的限制

用 (3) 在两张子表上应用 1869，$\rho=(K+1)F/L$，表长的对数至多
$$
           O(1+d^{3/8}+(F/L)^{1/4}\sqrt d).
$$
代入 (2)，由 $L^{3/4}\le L(F/L)^{1/4}$ 即得 (1)。对坐标域，由 [1635](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#english) 的标架归一和共轭论证，每个嵌入给出不同的精确射影类，故有同一上界。$\square$

<a id="q2"></a>

**弱网推论。** 若 $\limsup\log f_2(R)/\log R=3/2$，取 [1854](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#main) 中的真实早段及后段参数 $h$。在任何满足第 1 节条件且 $F\le c_1 L\log\log L/\log L$ 的早段子图上，都不可能有一份单射精确复画法，使点经同一射影变换后逐点仿射误差至多 $h/m^3$。否则 (1) 给出次数 $m^{o(1)}$，限制到 1854 所取的子图和它的标架后，仍可在同一个域中定义，而 1854 要求次数至少 $m^{1-o(1)}$。

当前早段只保证损失 $F=o(L)$。[1762](1762_a_cubic_cost_algebraic_model_at_the_short_precision_threshold.md#main) 给出的近似代数模型在相应精度下也可能只满足选出的一组方程。计数界本身不能从一份近似解产生一份精确解。第二问的主幂仍未定。

---

<a id="english"></a>

# Subpower counts of complex drawings throughout the previous polynomial range

## 1. The graph and the bound

Let $L=\log m,\ 1+\log(2+L)\le F=o(L)$. Use the simple bipartite graph of [1635, Theorem 1](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#english). Each side has size in $m^3e^{\pm F}$, there are at least $m^4e^{-F}$ edges, degrees are at most $me^F$, and any rectangle of sizes $u,v$ carries at most $e^F((uv)^{2/3}+u+v)$ edges. Side fractions $a,b$ span an edge fraction at most $(ab)^{11/20}$. An exact drawing is injective on each side and realizes the edges as incidences in the complex projective plane. Extra incidences are allowed. We keep the labels and identify drawings under a common complex projectivity.

**Theorem.** An absolute constant $C$ gives the following upper bound on each of three quantities,
$$
    \boxed{\quad \exp\left(C L(F/L)^{1/4}
                                  \exp(C(F/L)\log L)\right).\quad}   \tag{1}
$$

* The number of exact drawings.
* The degree of the joint coordinate field of any exact drawing normalized at any four-point frame.
* The covering number for approximate drawings with all parameters and the labelwise comparison accuracy of [1635](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#english).

In the last case the affine parameters have moduli at most $B$, with $|y-sx-b|\le\tau$ on edges. In each star any disk of radius $\omega\in(0,1]$ contains at most $g=m^{o(1)}$ neighboring abscissae or slopes. Take $B\ge2(N+J)/\omega$ for side sizes $N,J$. Put $\ell=1+\log\log(4m)$ and require $\tau\le B^{-\ell h_m}$ with $h_m\to\infty$. The representatives come from the given family. The error in direction at each point and line is at most $B^{C\ell}\tau$ after a common projectivity with matrix and inverse norms at most $B^C$.

For $F=O(L/\log L)$ the bound is
$$
                       \exp O\left(L/(\log L)^{1/4}\right).
$$
The bound in [1635](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#english) here was $m^{O(1)}$. Even for $F\le c_1 L\log\log L/\log L$, with sufficiently small fixed $c_1>0$, (1) is $m^{o(1)}$. Indeed $C c_1<1/8$ keeps the inner exponential below $(\log L)^{1/8}$. No inverse logarithmic power of projection error or spectral band hypothesis of [1844](1844_a_positive_spectral_band_test_for_complex_drawings_at_vanishing_accuracy.md#english) is required.

## 2. One scalar from each drawing

Balance with the same law as in 1635. Consider any finite representative list with fixed root mean square separation. The comparison in that note makes this sufficient for the exact and approximate counts. The original and retained marginal laws have vanishing total variation distance. Write $X,Y$ for the rank-one projections at the two ends. By [1837](1837_the_sharp_complex_flag_inequality_and_classification_of_diffuse_limits.md#english) and [1841, Section 2](1841_a_conditional_three_eighths_exponent_for_all_complex_drawings.md#english), every balanced limit is of uniform real or complex type. Split the list in two so that within each part any two distinct entries are independent in every joint limit. Indeed, join entries at distance modulo antiunitaries less than a third of the separation modulo unitaries. Two antiunitary comparisons compose to a unitary one, so the graph is a matching. Separate its pairs and use [1835](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#english).

In each drawing choose a complex unit column $a$ maximizing the third moment of the first of the two readings
$$
       u=a^*(X-I/3)a,\qquad v=a^*(Y-I/3)a.
$$
The maximum has a fixed positive lower bound. In the real limit choose $a$ in the real form. The first three moments of $a^*Xa$ are $1/3,1/5,1/7$ there, and $1/3,1/6,1/10$ in the complex limit. The centered third moments are $16/945,1/135$, respectively. By compactness $\mathbb E u^3\ge1/270$ eventually. Inside each part, the pairs $(u,v)$ for distinct entries have inner products uniformly $o(1)$ in the average of the two marginal spaces. Indeed we may pass to a subsequence where both columns $a$ converge. The limiting readings are centered and independent.

Take the negative spectral window of [1834](1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md#english) with $\delta=K F/L$ for a sufficiently large fixed $K$. Denote its dimension by $d$. Use an orthonormal basis in the averaged inner product, with value columns $f,-g$ as in [1868](1868_sampling_the_two_endpoints_and_their_difference_to_control_a_fourth_moment.md#english). Changing the sign at the right endpoint in Section 2 of 1635 gives
$$
           d\le C L^2\exp(C_K(F/L)\log L),\qquad
           \operatorname{dist}((u,v),E)^2\le C/K+O(F/L).           \tag{2}
$$
Here $E$ is the scalar window. For the distance, first sum the errors of the matrix components and then pair with $aa^*$. Constants in the distance and in the fourth moment estimates on the window are independent of fixed $K$ since the singular values eventually exceed $1/3$.

Let $x$ be the coefficient vector of the orthogonal projection. It has norm at most one. By the fourth moment bounds and interpolation between the second and fourth norms, taking $K$ sufficiently large and then $m$ sufficiently large gives
$$
                \mathbb E(x^\top f)^3\ge1/540,\qquad
                |\langle x,x'\rangle|\le\epsilon_{1/540}            \tag{3}
$$
for distinct entries of the same part. The second constant is from [1869](1869_grouping_the_weights_in_the_third_moment_of_a_critical_pairing.md#english). Decrease it further to exclude coincident projections.

## 3. Combining the estimates

Apply 1869 using (3) in each part, with $\rho=(K+1)F/L$. The log size of the list is at most
$$
           O(1+d^{3/8}+(F/L)^{1/4}\sqrt d).
$$
Substitute (2) and use $L^{3/4}\le L(F/L)^{1/4}$ to get (1). For the degree, the frame normalization and conjugation argument in [1635](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#english) gives a distinct exact projective class for every embedding. $\square$

**Consequence for weak nets.** Suppose $\limsup\log f_2(R)/\log R=3/2$ and use the actual early stage and late parameter $h$ of [1854](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#english). On any early subgraph satisfying Section 1 with $F\le c_1L\log\log L/\log L$, no injective exact complex drawing can have pointwise affine error at most $h/m^3$ after a common projectivity. Otherwise (1) would give degree $m^{o(1)}$. The subgraph and frame in 1854 can still be defined over that same field, while 1854 requires degree at least $m^{1-o(1)}$.

The early stage currently guarantees only $F=o(L)$. Also, the algebraic model of [1762](1762_a_cubic_cost_algebraic_model_at_the_short_precision_threshold.md#english) may solve only a selected subsystem at the available precision. A count of drawings by itself does not turn an approximate drawing into an exact one. The leading power in Question 2 remains open.
