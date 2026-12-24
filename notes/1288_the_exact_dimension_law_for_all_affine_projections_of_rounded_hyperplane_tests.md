# 1288　取整超平面测试经任意仿射投影，各目标维数的最坏横截数精确阶

2026-12-24 UTC · 手册第 2 问 · [完整提升](1280_rounded_hyperplanes_and_the_dimension_of_weak_net_lower_bounds.md#english) · [少一平方](1281_a_logarithmic_gain_from_the_one_missing_variance_in_rounded_hyperplanes.md#main) · [临界维数](1284_a_rank_locus_for_spaces_of_affine_gradients_and_its_equality_case.md#bound) · [局部覆盖](1285_uniform_linear_scale_coverings_of_the_small_singular_value_sets.md#main) · [归一化](1286_uniform_thickness_of_normalized_moment_hulls_for_every_dense_sublist_of_a_rounded_graph.md#main) · [刺点](1287_a_local_piercing_bound_from_the_singular_values_of_the_lost_moments.md#local) · [English proof](#english)

<a id="main"></a>

## 1　一个模型内部的完整分类

固定 $k\ge2,\ d\ge1$，$M$ 为趋于无穷的整数。用 $j\in[M]_0^{k-1}$，$u=(1,j/M)$，$y$ 遍历 $[kM]_0/M$。提升为
$$
                          (uu^\top,uy).
$$
记 $d_i=\binom{i+2}2-2=i(i+3)/2-1$。提升的仿射维数为 $d_k$，除非 $M$ 太小。任取仿射映射 $\pi$ 到 $\mathbb R^d$，允许依赖 $M$。对每个参数 $p\in[0,1]^k$，取
$$
                         y=\lfloor M p^\top u\rfloor/M.             \tag{1}
$$
取该记录任意至少 $\delta M^{k-1}$ 个位置的像凸包作测试，其中 $0<\delta<1$ 固定。记 $T_{k,d}(M)$ 为此族的最小横截数对 $\pi$ 取上确界。参数也可以只取 $p\in[M]_0^k/M$，下述结果一样。

**定理 1。** 取 $t=\max\{i\le k:d_i\le d\}$。有
$$
 T_{k,d}(M)=
 \begin{cases}
   \Theta_{k,\delta}(M^t\log M),& t<k,\ d=d_{t+1}-1,\\
   \Theta_{k,\delta}(M^t),&\text{其他情形}.
 \end{cases}                                                       \tag{2}
$$
即使只允许在样本上单射、线性部分有最大可能秩的映射，最坏阶仍然一样。

| 目标维数 | 1–2 | 3 | 4–6 | 7 | 8–11 | 12 | 13–17 | 18 |
|---|---|---|---|---|---|---|---|---|
| $k$ 足够大时的阶 | $M$ | $M\log M$ | $M^2$ | $M^2\log M$ | $M^3$ | $M^3\log M$ | $M^4$ | $M^4\log M$ |

这是**指定查询族**的结论。其下界可用于一般凸集弱网，上界不适用于任意凸集。即使只在这张点表上，再允许其他重子集的凸包也已改变问题。

<a id="upper"></a>

## 2　任意线性核的上界

$d\ge d_k$ 时取全部点。否则令 $r=k-t\ge1$，写 $\eta=1/M$，$K=\ker\pi_{\rm lin}$。按定义
$$
                   \dim K\ge d_k-d\ge d_k-d_{t+1}+1 .
$$
按照 [1286](1286_uniform_thickness_of_normalized_moment_hulls_for_every_dense_sublist_of_a_rounded_graph.md#main) 用 $O(M)$ 个点先命中全部小分母例外。其余每份测试经 1286 式 (2) 归一化后含固定半径球。用 [1284](1284_a_rank_locus_for_spaces_of_affine_gradients_and_its_equality_case.md#main) 的 $W_p(H,h)=h-Hp$ 和第 $r$ 个奇异值 $\sigma(p)$。令 $u_*=t$，若 $\dim K>d_k-d_{t+1}+1$ 则改取 $u_*=t-1$。

由 [1285 定理 1](1285_uniform_linear_scale_coverings_of_the_small_singular_value_sets.md#main)，$\sigma(p)\le\eta$ 的参数可用 $O(\eta^{-u_*})$ 个半径 $\eta$ 的球覆盖。每个参数球由 [1287 引理 2](1287_a_local_piercing_bound_from_the_singular_values_of_the_lost_moments.md#local) 只付常数个点。按倍增尺度 $L=2^j\eta,\ j\ge0$ 分剩余参数，使 $L<\sigma(p)\le2L$。由 $p$ 有界，$L$ 有常数上界。每档包含在 $O(L^{-u_*})$ 个半径 $O(L)$ 的球中。$L$ 大于固定常数时直接用有界性。将每球分为常数个半径更小的球，并从每份非空交中取档内参数作中心，可确保覆盖半径至多为 1287 要求的 $c_1 L$。

每个小球用 1287 的费用 $O((L/\eta)^t)$。故总费用不超过常数倍的
$$
             M+\eta^{-u_*}+\eta^{-t}\sum_L L^{t-u_*}.               \tag{3}
$$
若 $u_*=t-1$，几何和有界。否则只多 $O(\log M)$。得到 (2) 的上界，不要求奇异向量的位置在不同档间相容。

<a id="lower"></a>

## 3　各档的下界

先只保留常数与前 $t-1$ 个横坐标对应的完整矩。限制其余参数为零。每个小表中的位置在大表中重复 $M^{k-t}$ 次，取小表中至少 $\delta$ 比例的子集并保留它们的全部副本即可。由 [1274](1274_dual_widths_for_rounded_hyperplanes_double_the_leading_lower_exponent.md#main) 得到 $\Omega(M^t)$。证明中只须把每行最终标记数改为至少 $(1-\delta)$ 倍行长，因为若未标满的补集达到 $\delta$ 倍行长，就有一个未命中测试。这对任意奇偶的 $M$ 成立。$t=1$ 时只保留高度，取 $M$ 份不同常值记录。

若 $t<k$ 且 $d=d_{t+1}-1$，先保留前 $t$ 个横坐标，再去掉最后一个横坐标的平方。用 [1281](1281_a_logarithmic_gain_from_the_one_missing_variance_in_rounded_hyperplanes.md#main) 及 [1283 的零横变量约定](1283_one_linear_cost_per_occupied_dyadic_band_is_sharp_for_the_missing_square_lift.md#main)，新增斜率参数用 $2^i/M<1$ 即可。乘法重复及标记门槛同上。得到 $\Omega(M^t\log M)$，只用所述离散参数。

最后，每个 $M$ 上标号和实际子集均有限。对达到下界的映射作充分小的线性扰动，原任一空交仍为空交，故每个新刺点可由一个旧公共点替换。映射在样本上单射、秩达到 $\min(d,d_k)$ 只需避开有限个非零多项式的零集。因此下界可要求这两项。$\square$

<a id="inverse"></a>

## 4　固定投影实现对数增益的必要条件

固定归一化坐标下的 $\pi$。若 $t<k$ 且横截数不为 $O_\pi(M^t)$，则 $d=d_{t+1}-1$，核维数恰为 $d_k-d_{t+1}+1$。其次
$$
       \dim\{p\in[0,1]^k:\operatorname{rank} W_p<r\}=t .             \tag{4}
$$
否则由 [1285 推论 2](1285_uniform_linear_scale_coverings_of_the_small_singular_value_sets.md#fixed)，(3) 中 $u_*$ 可降为 $t-\alpha$，费用又是 $O_\pi(M^t)$。由 [1284 定理 2](1284_a_rank_locus_for_spaces_of_affine_gradients_and_its_equality_case.md#rigid)，投影必在可逆换元下具有以下形式。先把 $u$ 只保留在一个含 $e_0$ 的 $t+1$ 维子空间上，给高度减去一份固定仿射预测，再保留相应的全部矩，但少一个横坐标的平方。参数盒是否允许沿这一坐标改变斜率，仍要另行检查。

<a id="english"></a>

## English proof

Let $d_i=i(i+3)/2-1$, $k\ge2$ and $t=\max\{i\le k:d_i\le d\}$ for target dimension $d\ge1$. Use the grid and lift of Section 1. Test all sublists of each row (1) of density at least a fixed $0<\delta<1$ by the hulls of their images under one affine map to $\mathbb R^d$. Over all maps the worst piercing number is $\Theta_{k,\delta}(M^t)$ except at $t<k$, $d=d_{t+1}-1$, where it is $\Theta_{k,\delta}(M^t\log M)$. This holds both for all real parameters in the unit cube and for just the first $M$ multiples of $1/M$ in each coordinate.

If $d\ge d_k$, take all the samples. Otherwise put $r=k-t$ and $\eta=1/M$. For the kernel $K$ of the linear part we have $\dim K\ge d_k-d_{t+1}+1$. First pay $O(M)$ points for all the simultaneous small denominator exceptions by 1286. Each remaining test has a ball of constant radius in its normalized image there. Use the $r$-th singular value $\sigma(p)$ of $W_p(H,h)=h-Hp$ on $K$. Put $u_*=t$ or, if the kernel inequality is strict, $u_*=t-1$.

By 1285 the parameters with $\sigma(p)\le\eta$ need $O(\eta^{-u_*})$ balls of radius $\eta$, each costing a constant number of points by 1287. For the dyadic bands $L<\sigma(p)\le2L$ with $L=2^j\eta$, $j\ge0$, we need $O(L^{-u_*})$ balls of radius $c_1L$ centered on the band. This follows from 1285 by subdividing a constant number of times and recentering. All scales are bounded above. Each such ball costs $O((L/\eta)^t)$ by 1287. The total is bounded by (3). The sum is bounded if $u_*=t-1$ and costs one logarithm otherwise.

Conversely retain the full moments on the first $t-1$ horizontal coordinates, setting all unused slopes to zero. Each position of the smaller grid is repeated equally often. Take all copies of any chosen position. Apply 1274 with the final number of marks per row at least $1-\delta$ times the row length, valid for odd or even $M$. This gives $\Omega(M^t)$, using just the distinct constant rows when $t=1$. In the exceptional dimension keep one further horizontal coordinate and omit its square. Use 1281 with the added slopes $2^i/M<1$, including the zero-variable convention of 1283. This gives the additional logarithm. A sufficiently small perturbation of the map preserves all empty intersections of the finitely many hulls and can make the map injective on the labels and of maximal rank.

For fixed projection, if the bound $O_\pi(M^t)$ fails, the kernel inequality must be tight and the rank locus inside the cube must have dimension $t$. Otherwise 1285 gives a positive power saving in the covering estimate, making (3) summable. Thus the normal form of 1284 is necessary. These claims concern the specified tests only.
