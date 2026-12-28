# 2009　对数微分有界即可从已有的量级读出新量级

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [绝对误差的估值](1984_a_finite_list_from_a_small_logarithmic_differential.md#main) · [随参数移动的编码](1990_weak_nets_with_codes_moving_independently_for_each_target.md#differential) · [有限核验](../experiments/handbook_20261223/log_cones_and_ordered_derivatives.py) · [English proof](#english)

<a id="main"></a>

## 1　容许同阶误差

给实多项式 $Z,F_1,\ldots,F_b,G_1,\ldots,G_e$，自变量 $w$，外部参数 $u$。也允许在考察处有定义的有理式。变量数、式数和次数均有给定上界。微分只对 $w$ 作。以下所有结论只用于 $Z\ne0$。

**定理。** 给定任意 $L\ge1$，存在 $\epsilon_0>0$ 及有限张预选公式，仅依赖上述复杂度和 $L$。若在所考察处有
$$
       dZ=\sum_i\lambda_i dF_i+\sum_j\mu_j dG_j,\quad
       \sum_i |\lambda_i F_i|\le L|Z|,\quad
       \sum_j |\mu_j G_j|\le\epsilon_0 |Z| ,                         \tag{1}
$$
则可以在固定倍数内给出
$$
       \boxed{\qquad |Z|\asymp
            \left|\frac{P(u)}{Q(u)}\right|^{1/k}
               \prod_{i\in I}|F_i|^{a_i/k},\qquad
                 I=\{i:F_i\ne0\} .\qquad}                           \tag{2}
$$
$P,Q$ 在实际处非零，$k\ge1$ 及 $a_i$ 为有界整数，允许负指数。$P,Q$ 是已知的有界次多项式，各原式的系数可以一起作为 $u$。公式所用下标和幂次可以逐次选择。所比较的真实 $F_i$ 只须已知绝对值至固定倍数。零值只在定义 $I$ 时区分。$G_j$ 无需提供读数，可含任意实际成立的等式。

特别地，无第二批 $G_j$ 时，若对一切变化 $X$ 都有
$$
                 |dZ(X)|/|Z|
                     \le L\max_i |dF_i(X)|/|F_i| ,                 \tag{3}
$$
则 (2) 成立。这里对 $F_i=0$ 的行先限制 $dF_i(X)=0$，再从最大值中略去这些行，空最大值为零。对数微分的常数 $L$ 可以很大。仅直接用 [1984 式 (1)](1984_a_finite_list_from_a_small_logarithmic_differential.md#main)，所得区间可能包含零。

<a id="proof"></a>

## 2　同时扰动全部已知量

有理式按 [1998 第 2 节](1998_estimating_slope_and_intercept_with_the_same_variation_body.md#support) 用倒数变量和实际等式处理。给 $i\in I$ 引入独立的外部参数 $z_i$。把第一批式子换成 $F_i-z_i$，不在 $I$ 内的仍用 $F_i$。微分等式不变。取 [1984](1984_a_finite_list_from_a_small_logarithmic_differential.md#main) 的常数 $C\ge1$，取
$$
                  \epsilon_0=1/(8C),\qquad
                              \eta=1/(8CL).
$$
对所有满足 $|z_i-F_i|\le\eta |F_i|$ 的 $z$，都有
$$
       C\left(\sum_{i\in I}|\lambda_i(F_i-z_i)|
                        +\sum_j|\mu_j G_j|\right)\le |Z|/4 .
$$
故关于参数 $(u,z)$ 的同一有限值表在这整个盒内都能给出模介于 $3|Z|/4$ 和 $5|Z|/4$ 的值。按 [1984 第 4 节](1984_a_finite_list_from_a_small_logarithmic_differential.md#reading)，盒中每个 $z$ 均有一份比较
$$
                   |Z|\asymp |P_*(u,z)/Q_*(u,z)|^{1/k}             \tag{4}
$$
其中两式在该处非零。这里共有固定多份候选式，选中的一份不必在盒上固定。

写 $z_i=F_i t_i$，$t_i\in[1-\eta,1+\eta]$。将 (4) 所有候选分子和分母都展开为 $z$ 的单项式。存在一组 $t_i$，使每个代入后非零的多项式
$$
                      W(u,Ft)=\sum_\alpha p_\alpha(u)F^\alpha t^\alpha
$$
的模同时与 $\max_\alpha |p_\alpha(u)F^\alpha|$ 可比。上界由三角不等式。下界只看代入后不恒零的式子，将每个按其最大系数模归一。这些多项式的系数表在一个紧集内。对于固定份数，函数
$$
               (W_1,\ldots,W_j)\longmapsto
                 \max_{t\in[1-\eta,1+\eta]^{|I|}}\min_l|W_l(t)|
$$
连续且严格正，因为有限个非零多项式的零集不能覆盖一个开盒。因此有统一正下界。各可能份数取最小值即可。$I$ 为空时直接取非零常数。

在这样一个 $t$ 上选 (4) 的有效分支。用分子和分母各自的一个最大系数代入，得到 (2)。选择 $t$ 只证明某份单项式公式可用，$t$ 自己从未进入最终的表。最后由 (3) 在各 $dF_i/|F_i|$ 的像空间上作保范延拓，并为零值行补上等式微分，即得 (1)。$\square$

<a id="cost"></a>

## 3　用于弱网的读数

若每个标号的 $u$ 是已知数据，各 $|F_i|$ 有预选读数至有界个共同正单位，则 (2) 只用这些单位的有界有理次幂及乘积。若 $u$ 还含 $c$ 个未知公共实参数，则另按 [1976 第 4 节](1976_reading_one_of_two_affine_forms_or_their_quotient.md#cones) 选参数锥，费用指数只需超过 $c$。$u$ 为移动编码和一份目标公共参数、原式关于编码的系数表为目标共用时，可按 [1989](1989_sample_representatives_for_codes_moving_with_common_parameters.md#main) 读 $P,Q$，仍用该篇的维数和参数预算。所有输出只需逐标号有一份合格公式。

例如 $Z=x-y$，第一批式为 $F_1=x,F_2=y$。若 $x,y$ 同号且极接近，(3) 的所需常数可能任意大。若外部参数另给 $a$，并已有 $|x-a|,|y-a|$ 的读数，则可改用这两个差来检验。引理要求有**统一**的 $L$，两数各有读数本身不能保证它们的差也可读。

---

<a id="english"></a>

## Bounded logarithmic differentials recover scales from other scales

Let $Z,F_1,\ldots,F_b,G_1,\ldots,G_e$ be polynomials of bounded complexity in $w$ with external parameters $u$. Allow rational functions defined at the point. Differentiate in $w$ only and assume $Z\ne0$.

**Theorem.** For any $L\ge1$ there are $\epsilon_0>0$ and finite preselected formulas of bounded complexity such that (1) implies (2). Here $I$ is the set of nonzero $F_i$, $P,Q$ are polynomials nonzero at the actual parameters, $k\ge1$ and the $a_i$ are bounded integers, possibly negative for the latter. The coefficients may be included in $u$. Absolute values of the $F_i$ up to fixed factors suffice. No reading is required for the $G_j$, which may include exact equalities. In particular (3) suffices when the second batch is absent. For zero $F_i$ first restrict variations by $dF_i(X)=0$ and omit the corresponding ratios.

**Proof.** Use reciprocal variables with exact equations for rational functions as in Note 1998. Introduce independent external values $z_i$ for $i\in I$ and replace $F_i$ by $F_i-z_i$, keeping zero-valued rows unchanged. This preserves the differential identity. With $C\ge1$ from Note 1984, choose $\epsilon_0=1/(8C)$ and $\eta=1/(8CL)$. On the whole box $|z_i-F_i|\le\eta |F_i|$ the absolute error in that note is at most $|Z|/4$. Thus for each $z$ a finite semialgebraic list in $(u,z)$ gives a value of modulus between $3|Z|/4$ and $5|Z|/4$. By the root comparison of Note 1984, at each $z$ some formula (4) applies, with nonzero numerator and denominator. There are boundedly many formulas and the branch may vary.

Write $z_i=F_i t_i$ for $1-\eta\le t_i\le1+\eta$. For every candidate numerator and denominator expand in monomials of $z$. After substitution discard identically zero polynomials in $t$ and divide each remaining polynomial by its maximum absolute coefficient. For any fixed number of such polynomials the normalized coefficient lists form a compact set. The maximum over the box of the minimum absolute value of the polynomials is a continuous and strictly positive function of those lists, since a finite union of zero sets of nonzero polynomials cannot cover an open box. Take a uniform positive lower bound over all possible list lengths. The upper bound follows by the triangle inequality. Thus at one common $t$ each nonzero polynomial $W(u,Ft)=\sum p_\alpha(u)F^\alpha t^\alpha$ has modulus comparable to its largest $|p_\alpha(u)F^\alpha|$. For $I$ empty just use nonzero constants.

Choose a valid branch of (4) at that $t$ and substitute largest coefficients in the numerator and denominator. This yields (2), with no $t$ in the final formulas. To deduce (1) from (3), extend the functional on the image of the normalized differentials with the maximum norm and add multiples of the zero-valued differentials. $\square$

For weak-net readings, preselected $|F_i|$ up to boundedly many common positive units now require only bounded rational powers and products of those units. Known label data in $u$ cost nothing. If $u$ also contains $c$ common parameters, read $P,Q$ by Note 1976 with exponent above $c$. For a moving code with shared output tests as in Note 1989, its original dimension and parameter budget suffice. The logarithmic bound must be uniform. Two individual readings alone do not ensure that their difference is readable.
