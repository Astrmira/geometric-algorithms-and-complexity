# 1956　有两个方向的近似读数，何时能选到稳定的互逆分支

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [局部不变性](1950_short_polynomial_tests_with_private_parameters_in_each_box.md#open) · [可逆传递](1954_reading_reversible_marks_from_the_endpoint_coordinates_alone.md#main) · [一面旗](1957_a_joint_test_for_one_extra_real_at_each_end_of_a_flag.md#main) · [有限核验](../experiments/handbook_20261223/inverse_branches_seven_steps_and_polygon_coordinates.py) · [English proof](#english)

<a id="main"></a>

## 1　同一批记录上的短方程

沿用 [1949 第 4 节](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#read) 的序列预算，$D=m^{o(1)}$，$M=H+\log(2m)$。实参数可随整张表改变，取值任意，但对所有记录相同。公式及整式可逐记录改变。温和上界为 $\exp(MD^{O(1)})$，温和下界为其倒数。误差可忽略指统一在 $e^{-R}$ 以内，$R\le L$ 且 $R/(MD^j)\to\infty$ 对每个固定 $j$ 成立。假定存在这样的合格门槛。

记录共 $m^{h+o(1)}$ 份，$h>0$ 固定，坐标个数固定，坐标值一致有界。称一组坐标 $Z$ **避开短方程**，若对任意固定个公共实参数、任意统一短预算和合格 $R$，有
$$
              P\ne0,\qquad |P(Z)|\le e^{-R}\|P\|_\infty            \tag{1}
$$
的记录数至多 $m^{h-\sigma}$，某个 $\sigma>0$ 固定。这里 $P$ 为代参后的短整式，范数为代参后最大系数模。此约定包括所有子列上的选择。各坐标无须按乘积概率抽取。

**引理 1。** 若 $Z$ 避开短方程，则对任意一致的短公式预算与固定个公共参数，存在统一的温和下界 $\rho$，使除有固定幂节省的例外外，所有这些公式在 $Z$ 的半径 $\rho$ 球上真值不变。在中心存在的短单值函数在球上解析。对值在中心有统一常数界的短函数，还可要求球上的一至三阶导数有温和上界。

**证明。** 先将半径取为 $e^{-S}$，$S$ 任意合格。按 [1950 第 4 节](1950_short_polynomial_tests_with_private_parameters_in_each_box.md#open) 的柱状分解证明，使用 (1) 于合格 $S'$，$S\gg_*S'$，得到真值不变及解析性。加上大于中心界的有理常数作值域限制。设 $r=e^{-S}$，将各偏导按阶次分别同 $\pm r^{-2},\pm r^{-4},\pm r^{-6}$ 比较，这些阈值可作新的公共参数，固定阶导数均有短定义。若一阶偏导违反界，整个球上同号违反，沿过球心的轴向线段积分与值域矛盾。再依次对一、二阶偏导积分即得所需界。每个失败记录选一份违反公式即可，无需累加公式数目。

现在对 $r=\exp(-MD^j)$ 取固定整数 $j$。若没有一个 $j$ 能使上述合并结论的失败数有固定幂节省，就对第 $j$ 个要求选任意大的 $m$，使失败数至少 $m^{h-1/j}$ 且 $MD^j\le L$。令 $j$ 沿此子列趋向无穷，$S=MD^j$ 合格，与前段矛盾。这个论证同时给出温和的邻域半径和导数界。$\square$

<a id="inverse"></a>

## 2　用反向近似式指明正向式的哪一个逆

**引理 2。** 设记录为 $(z,u,v)$，其中 $u,v$ 为有界实数，$z$ 为固定维有界向量。$(z,u)$ 和 $(z,v)$ 分别避开短方程。如果有逐记录的短单值读数
$$
                     v\simeq A(z,u),\qquad u\simeq B(z,v),          \tag{2}
$$
则去掉有固定幂节省的例外后，可以保留 $A$，将 $B$ 改为短单值函数 $\widetilde B$。两式仍有 (2) 的精度意义，并在真实输入邻域满足 [1951](1951_three_nearby_references_detect_noncollinear_rates.md#main) 的互逆条件及 [1952](1952_first_order_compatibility_from_two_discrete_affine_fits.md#main) 的三阶界。

**证明。** 由引理 1，$A,B$ 在相应温和半径内有温和的一至三阶导数界。因 $A(z,u)$ 可忽略地接近 $v$，复合 $B(z,A(z,u))$ 在 $(z,u)$ 的较小温和半径球内也有这些界。取合格 $R\gg_*T$ 使中心处
$$
                       |B(z,A(z,u))-u|\le e^{-R}.
$$
把门槛也当作公共实数。按引理 1 的第一段，此不等式在半径 $e^{-T}$ 内成立，除去有固定幂节省的记录。取 $u$ 方向步长 $e^{-T}/2$ 并用二阶导数界，得
$$
                   B_v(z,A(z,u))A_u(z,u)=1+o(1).
$$
故 $|A_u|$ 在中心有温和下界。由二阶界，在另一个温和半径球中它保持同号并仍有这样的下界。

具体选择逆如下。给 $(z',v')$，在所有满足 $A(z',w)=v'$ 的实数中，要求 $w$ 到 $B(z',v')$ 的距离严格小于其余各解的距离。没有唯一最近解时令公式无定义。这是短单值公式。说明它在所需邻域必选中局部逆。取 $K$ 温和且足够大，使上述半径至少 $1/K$，相应导数上界至多 $K$，$|A_u|\ge1/K$，可令 $K\ge m$。在 $|w-u|\le1/(4K)$ 上单调。若 $(z',v')$ 距 $(z,v)$ 至多 $K^{-6}$，则 $|A(z',u)-v'|\le O(K^{-5})$。中值定理给出唯一局部解 $|w-u|\le O(K^{-4})$，而 $|B(z',v')-u|\le O(K^{-5})$。区间外的解都更远。故所选解即局部逆，中心误差可忽略。隐式微分至三阶只用原有温和界与 $1/|A_u|$。适当缩小两个邻域即得双向局部互逆。$\square$

<a id="root"></a>

## 3　一个联合短方程给出两次读取

**推论。** 在引理 2 的两个投影假设下，如果每份记录满足关于 $(z,u,v)$ 的 (1)，则可删去有固定幂节省的例外，直接得到该引理的互逆分支。

**证明。** 按 $v$ 展开代参后的非零式。若在 $(z,u)$ 处所有系数都不超过 $e^{-S}\|P\|_\infty$，取含最大系数的那一项，违反第一个投影的排除，其中 $R\gg_*S$ 合格。其余情形一元归一化残差至多 $e^{-R+S}$。由 [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#root)，某个复根的实部可忽略地接近 $v$，可用短单值公式读出。相反方向同理。这里不要求原多项式的根是单根，也不对两次选到的根预设逆关系。应用引理 2。$\square$

---

<a id="english"></a>

# Stable inverse branches from two approximate readings

Use the sequence budget of [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#english) with $D=m^{o(1)}$, $M=H+\log(2m)$. Moderate upper bounds are $\exp(MD^{O(1)})$, moderate lower bounds their reciprocals. Errors are negligible if uniformly at most $e^{-R}$ for an admissible $R\le L$, meaning $R/(MD^j)\to\infty$ for every fixed $j$. Assume such thresholds exist.

There are $m^{h+o(1)}$ records for fixed $h>0$, in fixed dimension with bounded coordinates. A tuple $Z$ **avoids short equations** if for every bounded number of common real parameters, uniform short budget and admissible $R$, at most $m^{h-\sigma}$ records for some fixed $\sigma>0$ can satisfy
$$
                      P\ne0,\qquad |P(Z)|\le e^{-R}\|P\|_\infty .
$$
Polynomials may change per record and are tested after parameter substitution in largest coefficient norm. Include choices on all subsequences. No independence is assumed.

**Lemma 1.** For such $Z$ and any fixed short budget and common parameters, outside a power-saving exception all allowed formulas have constant truth in a ball with a uniform moderate lower radius bound about $Z$. Single-valued functions defined at the center are analytic there. For such functions bounded by a fixed constant at the center, first through third derivatives can be bounded moderately throughout the ball.

**Proof.** First take any admissible $S$ and radius $r=e^{-S}$. Use cylindrical decomposition as in [1950](1950_short_polynomial_tests_with_private_parameters_in_each_box.md#english) with admissible $S'$ satisfying $S\gg_*S'$ to get constant truth and analyticity. Include a rational value bound larger than the central bound. Compare each derivative of order one, two and three to the corresponding signed thresholds $\pm r^{-2},\pm r^{-4},\pm r^{-6}$, additional common parameters. Derivatives of fixed order have short definitions. A failure of the first bound anywhere would give the same signed failure throughout, contradicting the value bound by integrating along a central coordinate segment. Apply the same argument to first and then second derivatives. One failed formula per record suffices.

If no fixed $j$ gave a power saving on the combined failures at $r=\exp(-MD^j)$, choose arbitrarily large $m$ with at least $m^{h-1/j}$ failures and $MD^j\le L$. Along the resulting subsequence $j\to\infty$, $S=MD^j$ is admissible, contradicting the first part. $\square$

**Lemma 2.** Suppose $u,v$ are scalar marks and both $(z,u)$ and $(z,v)$ avoid short equations. Given short single-valued readings $v\simeq A(z,u),u\simeq B(z,v)$ on each record, discard a power-saving exception and keep $A$ while replacing $B$ by a short single-valued $\widetilde B$ so that the readings remain accurate to negligible error and meet the local inverse and third derivative hypotheses of [1952](1952_first_order_compatibility_from_two_discrete_affine_fits.md#english).

**Proof.** Lemma 1 gives moderate neighborhoods and derivative bounds for both maps and hence for $B(z,A(z,u))$ in a smaller moderate neighborhood. Take admissible $R\gg_*T$ with $|B(z,A(z,u))-u|\le e^{-R}$ at the center. Using the threshold as a common parameter, the first part of Lemma 1 preserves this inequality in the ball of radius $e^{-T}$ off a power-saving exception. Differencing in $u$ at step $e^{-T}/2$ and using the second derivative bound gives $B_v(z,A(z,u))A_u(z,u)=1+o(1)$. Thus $|A_u|$ has a moderate lower bound, persisting with constant sign on a smaller moderate neighborhood.

Given $(z',v')$ select the solution $w$ of $A(z',w)=v'$ strictly closer to $B(z',v')$ than any other solution. Leave the reading undefined without a unique closest solution. This is a short single-valued formula. Choose moderate $K\ge m$ with the above radii at least $1/K$, derivative upper bounds at most $K$ and $|A_u|\ge1/K$. For input distance at most $K^{-6}$, $|A(z',u)-v'|\le O(K^{-5})$. Monotonicity on $|w-u|\le1/(4K)$ gives a unique local solution with $|w-u|\le O(K^{-4})$, and $|B(z',v')-u|\le O(K^{-5})$. All solutions outside the interval are farther. Thus this is the local inverse with negligible central error. Implicit derivatives through order three are moderately bounded using the original estimates and $1/|A_u|$. Shrink neighborhoods as necessary. $\square$

**Corollary.** Under the two projection assumptions, a joint short equation of the displayed accuracy on each record already gives the inverse branches off a power-saving exception.

Expand in $v$. If all coefficients evaluated at $(z,u)$ have modulus at most $e^{-S}\|P\|_\infty$, with admissible $R\gg_*S$, use the coefficient polynomial containing a maximal coefficient to invoke the first projection bound. Otherwise the normalized univariate residual is at most $e^{-R+S}$. A short reading of the real part of a nearby complex root gives $v$ to negligible error by [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#english). Reverse the argument and apply Lemma 2. No simplicity of the original roots or prior agreement between the two root choices is needed. $\square$
