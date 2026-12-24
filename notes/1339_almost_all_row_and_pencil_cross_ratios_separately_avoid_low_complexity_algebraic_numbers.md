# 1339　几乎全部同行交比和几乎全部共点交比分别避开低复杂度代数数

2026-12-24 UTC · 手册第 2 问 · [独立实参数表](1338_a_power_saving_for_independent_local_lists_on_either_side_of_the_early_table.md#main) · [此前的回路二择一](1321_a_bounded_cycle_arithmetic_obstruction_to_the_planar_weak_net_exponent.md#main) · [局部小表的正向逼近](1310_two_sided_local_algebraic_approximation_for_nearly_incident_real_flags.md#main) · [English proof](#english)

<a id="main"></a>

## 1　先选中心方向，再选任意三个位置

用 1338 的早期表、$B=2n/\omega$ 与 $\eta=H_- B^{-\log^2(2m)}$。每条行内取指定邻点的参数 $x_v$，每个点束内取指定邻行的参数 $s_i$。以下对这两种方向**各自**成立。记
$$
          Z(a,b,c;x)=\frac{(x-b)(c-a)}{(x-a)(c-b)},\qquad
          \eta_0=\eta B^{-10}.
$$
约定 $a,b,c$ 彼此距离至少 $\omega$，$x\ne a$。此处每个实参数都在 $[0,1]$。这是行内实际横坐标或线束实际方向的交比，允许各早期关联有非零残差。

**定理 1。** 固定 $0<\gamma<1$。存在 $\sigma>0$，使充分大时以下断言成立。称交比易逼近，指其到某个次数至多 $m^\sigma$、系数绝对值至多 $\exp(m^{1-\gamma})$ 的非零整系数多项式之实根的距离至多 $\eta_0$。各根及方程任意独立选择。

1. 在每个中心各选至多 $m^\sigma$ 个有序三基点。合计至多 $m^{4-\sigma}$ 个**不同的指定关联**能用本中心任一组三基点给出易逼近交比。
2. 对每个中心各枚举全部有序互异标号四元组。全表合计至多 $m^{7-\sigma}$ 个四元组有易逼近交比，允许将任何两参数过近或交比无定义的四元组也计入例外。全部四元组数为 $m^{7+o(1)}$。
3. 对两种中心同时，除了至多 $m^{4-\sigma/2}$ 个关联以外，每个关联在其两端各自遇到的其余三个位置中，只有幂次小比例的选择能产生例外交比。这里可固定该关联在四元组中的任一位置。

**证明。** 先用 1338 取一个足够小的 $c_0>0$，表示阶数固定为 $32$。每个中心把所有已选三基点存入自己的实参数表。若 $|z-Z|\le\eta_0$，代入
$$
                   x'=\frac{a(c-b)z-b(c-a)}{(c-b)z-(c-a)} .       \tag{1}
$$
真分母模为 $|(a-b)(c-a)/(x-a)|\ge\omega^2$，故近似分母模至少为 $\omega^2/2$。直接将分子减 $x$ 乘分母得 $(a-x)(c-b)(z-Z)$。于是 $|x'-x|\le2\eta_0/\omega^2\le\eta$，不需要给真交比加上界。取 $\sigma\le c_0/4$，每中心的参数表长度至多 $3m^\sigma\le m^{c_0}$。1338 给第一项，实际可取上界 $m^{4-c_0}$。

对每个中心只选一组，令它能解释的位置数最大。第一项给这些最大值之和至多 $m^{4-c_0}$。每中心三基点总数至多 $m^{3+o(1)}$，故总例外四元组数至多 $m^{7-c_0+o(1)}$ 加上近距例外。由短区间上界，任何两参数相距小于 $\omega$ 的四元组合计至多 $m^{6+o(1)}$，这也包括不同标号有相同参数的情形。总数则用两侧规模和各度的上下界。取 $c_0<1$ 即得第二项。

固定关联在四元组中的位置。若某关联有至少 $m^{3-c_0/3}$ 个例外补法，对总量计数得此类关联至多 $m^{4-2c_0/3+o(1)}$。每关联补法总数 $m^{3+o(1)}$，对四个位置及两个方向取并即得第三项。$\square$

<a id="compare"></a>

## 2　去掉了哪一项条件

1321 的见证是单行参数和有界长回路乘积的二择一。本篇在带有双侧分散的 1311 表上直接给出两端各自的单行结论，并给出所有四元组中的幂次比例界。新的允许精度为 $\eta_0$，代数系数用自然对数的绝对预算 $m^{1-\gamma}$。与 1321 的带 $Q$ 预算和精度须分别使用。

1310 只给出小表各自的交比逼近。一条长行可能被分入很多不同的小表。当 $T$ 较小时，每个小表只解释长行的少数位置；当 $T=m^{o(1)}$ 时，$\exp(T^{o(1)})$ 也未必低于 $m^\sigma$。因此没有从两条定理直接推出矛盾。

<a id="english"></a>

## English proof

For each row use the abscissae of its designated points. Separately, in each pencil use the slopes of its designated lines. Work on the table of 1338. With the notation of Section 1, fix $0<\gamma<1$. For some $\sigma>0$ call a cross-ratio easy if within $\eta_0$ of a real root of a nonzero integer polynomial of degree at most $m^\sigma$ and coefficient bound $\exp(m^{1-\gamma})$. Choose up to $m^\sigma$ ordered triples of anchors per center with pairwise gaps at least $\omega$. At most $m^{4-\sigma}$ different flags admit an easy cross-ratio relative to any of the anchor triples chosen at their own centers. Among all $m^{7+o(1)}$ ordered quadruples at most $m^{7-\sigma}$ are easy, counting undefined and insufficiently separated quadruples as exceptions as well.

Apply 1338 with complexity 32 and exponent $c_0<1$. Store the three parameters for each chosen triple locally. In (1) the true denominator has magnitude at least $\omega^2$ since it equals $(a-b)(c-a)/(x-a)$. At $|z-Z|\le\eta_0$ its magnitude remains at least $\omega^2/2$. Subtracting $x$ times the denominator from the numerator gives $(a-x)(c-b)(z-Z)$. Thus $|x'-x|\le\eta$ regardless of the size of $Z$. With $\sigma\le c_0/4$ the list fits the budget, so 1338 gives at most $m^{4-c_0}$ explained flags.

Choose the best single triple at each center. Multiply the sum of the maxima by at most $m^{3+o(1)}$ choices per center. The window bound costs another $m^{6+o(1)}$ exceptions. This proves the quadruple bound. In each fixed slot at most $m^{4-2c_0/3+o(1)}$ flags have at least $m^{3-c_0/3}$ exceptional completions. Take the union over the four slots and both orientations. The approximation guarantee in 1310 is local to much smaller sublists, so it does not contradict this result. $\square$
