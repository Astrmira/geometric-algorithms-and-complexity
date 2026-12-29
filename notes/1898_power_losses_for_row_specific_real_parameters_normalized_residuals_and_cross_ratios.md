# 1898　任意逐行实参数、归一化残差和局部交比的幂次损失

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [旧交比精度](1339_almost_all_row_and_pencil_cross_ratios_separately_avoid_low_complexity_algebraic_numbers.md#main) · [实读数](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) · [消去参数](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#main) · [整数关系](1897_short_integer_relations_on_fixed_length_row_and_pencil_tuples_at_stretched_exponential_precision.md#main) · [有限核验](../experiments/handbook_20261223/short_relations_and_projective_parameters.py) · [English proof](#english)

<a id="main"></a>

## 1　逐行选择实参数

用 [1897 第 1 节](1897_short_integer_relations_on_fixed_length_row_and_pencil_tuples_at_stretched_exponential_precision.md#main) 的反设、真实表、两种方向及参数 $t$。固定 $0\le\rho<\min(\delta,1)$，固定非负整数 $p,d$ 和正整数 $r$。每行任选一张至多 $m^\sigma$ 个实数的表，允许逐次调用至多 $p$ 项。下文整系数多项式的次数至多 $m^\sigma$，对数系数和至多 $m^\rho$。每次调用可选不同的下标与多项式。

**定理。** 可取固定 $\sigma>0$ 使下列两条同时成立。

1. 若一面旗的 $t$ 可用该行参数经 [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) 的单值公式读到误差 $e^{-m^\delta}$，就称其可读，允许至多 $d$ 个局部实量词。可读旗总数至多 $m^{4-\sigma}$。
2. 取有序相异同行 $r$ 元组。将行表参数代入一个允许的整系数多项式，得到关于 $r$ 项的实多项式 $P$。满足下式的元组总数至多 $m^{3+r-\sigma}$。
$$
             P\ne0,\qquad |P(t_1,\ldots,t_r)|
                   \le e^{-m^\delta}\|P\|_\infty .                  \tag{1}
$$
这里 $\|P\|_\infty$ 是**代入后**的最大系数模。逐行换表、逐元组换式。无须对表中实数或代入后最大系数模作任何上下界。

**第一条的证明。** 取 $\sigma\downarrow0$ 的反例列。参数表长为 $m^{o(1)}$。在 $m^{3+o(1)}$ 行中，每行都有 $m^{1+o(1)}$ 个可读项。在各行选用得最多的一组至多 $p$ 个下标，仍各有 $m^{1+o(1)}$ 项。任意 $p+1$ 个相异这样的项，按 [1896 第 1 节](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#main) 消去这 $p$ 个实数，实际参数满足非零短整数关系，残差至多 $e^{-m^{\lambda}}$，其中 $\rho<\lambda<\min(\delta,1)$。所得元组数为 $m^{3+p+1+o(1)}$。将对数预算幂从 $\rho$ 提到 $\rho$ 与 $\lambda$ 之间以吸收次幂因子，与 [1897](1897_short_integer_relations_on_fixed_length_row_and_pencil_tuples_at_stretched_exponential_precision.md#main) 矛盾。

**第二条的证明。** 再用序列形式，表长和次数是 $m^{o(1)}$，对数预算至多 $m^{\rho+o(1)}$。在有反例的元数中取最小 $r$，允许门槛指数取任意固定 $\lambda\in(\rho,1)$。写
$$
              P(T,X)=\sum_j A_j(T)X^j,\qquad T=(T_1,\ldots,T_{r-1}).
$$
对每个合格元组固定一份见证，选 $j$ 使 $\|A_j\|_\infty=\|P\|_\infty>0$。固定 $\rho<\nu<\lambda$。若
$$
               \max_l |A_l(t_1,\ldots,t_{r-1})|
                           < e^{-m^\nu}\|P\|_\infty ,
$$
则前 $r-1$ 项对 $A_j$ 已满足归一化条件。这对 $r=1$ 不可能。对 $r>1$，若此类元组有 $m^{3+r-o(1)}$ 个，每个前缀至多有 $m^{1+o(1)}$ 个末项，便违反最小性。

因而有 $m^{3+o(1)}$ 行各能固定一个前缀，得到 $m^{1+o(1)}$ 个余下的不同末项。把每行的前缀数值加入行表。关于末项的实际一元式，目标处函数值除以最大系数模至多 $e^{-m^\lambda+m^\nu}$。按 [1896 第 2 节](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#root) 取根的实部，即可读到误差 $e^{-m^{\lambda'}}$，其中 $\nu<\lambda'<\lambda$。读数公式仍只用短式和至多 $p+r-1$ 个行参数。对数预算幂可稍增而仍小于 $\lambda'$。与已经证明的第一条矛盾。$\square$

<a id="cross"></a>

## 2　两个应用

**交比。** 对每个相异四元组写
$$
             Z=\frac{(t_4-t_2)(t_3-t_1)}{(t_4-t_1)(t_3-t_2)}.
$$
即使各自选独立的非零一元整式 $F$，次数和对数范数同上，满足 $|F(Z)|\le e^{-m^\delta}$ 或与 $F$ 的一个复根相距至多 $e^{-m^\delta}$ 的四元组总数也至多 $m^{7-\sigma'}$，某 $\sigma'>0$。确实各差有界，分母模大于 $m^{-2}$，故 $|Z|=O(m^2)$。根的情形用导数界，清分母后对数范数至多 $m^\rho+O(\deg F)$。代入的有理函数非常数，故清分母所得整式非零。按序列形式稍降精度幂、稍增对数预算幂后用 1897 即得。

这把 [1339](1339_almost_all_row_and_pencil_cross_ratios_separately_avoid_low_complexity_algebraic_numbers.md#main) 的实际后段宽度精度放宽到任意固定 $\delta>0$ 的指数精度。交比在每行各自的一维射影换元下不变。若改为每行只选 $m^\sigma$ 组基点，问这些基点能解释多少**不同的旗**，答案至多 $m^{4-\sigma}$，缩小 $\sigma$ 即可。把三基点加入表，清分母后将第四参数作为变量。该变量的系数范数可能很小，但逆分式在真实交比邻域内误差至多放大 $m^{O(1)}$，由三基点及目标间距和 [1339 式 (1)](1339_almost_all_row_and_pencil_cross_ratios_separately_avoid_low_complexity_algebraic_numbers.md#main) 可见。先按 1896 取 $F$ 的邻近根实部，再代逆式，应用第一条。

**逐行归一化。** 每行指定任意原点和非零单位，或任意一维射影变换。对变换后的 $r$ 元组用任意短整数关系作检验，按各变量的次数清去分母，将结果作为原变量上的实多项式。以这个式子的最大系数模作单位，则 (1) 的幂次节省仍成立。代入前只须将变换的四项作为形式变量，次数和对数范数的增加都落在上述序列预算内。分式可逆保证所得式非零。换元后若只量未归一化的绝对残差，任意缩小单位就可能改变检验。

这里的每项结论都以主幂达到 $3/2$ 为条件。它们没有断言每张临界表都含有足够多的短关系。

---

<a id="english"></a>

# 1898. Power losses for row-specific real parameters, normalized residuals and local cross ratios

[Previous precision](1339_almost_all_row_and_pencil_cross_ratios_separately_avoid_low_complexity_algebraic_numbers.md#english) · [Readouts](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#english) · [Elimination](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#english) · [Integer relations](1897_short_integer_relations_on_fixed_length_row_and_pencil_tuples_at_stretched_exponential_precision.md#english) · [中文](#main)

## 1. Independent parameters on each row

Use the hypothesis, actual table, two orientations and parameters $t$ of [Note 1897, Section 1](1897_short_integer_relations_on_fixed_length_row_and_pencil_tuples_at_stretched_exponential_precision.md#english). Fix $0\le\rho<\min(\delta,1)$, nonnegative integers $p,d$ and a positive integer $r$. Give each row a private table of at most $m^\sigma$ arbitrary reals, using at most $p$ entries per call. Integer polynomials below have degrees at most $m^\sigma$ and log coefficient norms at most $m^\rho$. Each call may use different indices and polynomials.

**Theorem.** Some fixed $\sigma>0$ gives both conclusions below.

1. Call a flag readable if its $t$ can be recovered to error $e^{-m^\delta}$ from its row parameters by a single-valued formula of [Note 1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#english), with at most $d$ local real quantifiers. There are at most $m^{4-\sigma}$ readable flags.
2. For ordered distinct $r$-tuples on a row, substitute the row parameters in an allowed integer polynomial to obtain a real polynomial $P$ in the $r$ entries. At most $m^{3+r-\sigma}$ tuples satisfy
$$
             P\ne0,\qquad |P(t_1,\ldots,t_r)|
                   \le e^{-m^\delta}\|P\|_\infty .                  \tag{1}
$$
Here $\|P\|_\infty$ is the maximum coefficient modulus **after** substitution. Tables vary by row and polynomials by tuple. Neither the real entries nor the maximum coefficient modulus need upper or positive lower bounds.

**Proof of the first assertion.** Take counterexamples with $\sigma\downarrow0$. The table sizes are $m^{o(1)}$. There are $m^{3+o(1)}$ rows each with $m^{1+o(1)}$ readable entries. In each take a most frequently used list of at most $p$ indices, retaining $m^{1+o(1)}$ entries. For any $p+1$ distinct retained entries eliminate these $p$ reals by [Note 1896, Section 1](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#english). The actual parameters satisfy a nonzero short integer relation to residual $e^{-m^{\lambda}}$ for fixed $\rho<\lambda<\min(\delta,1)$. There are $m^{3+p+1+o(1)}$ such tuples. Raising the log norm exponent slightly within $(\rho,\lambda)$ absorbs the subpower factor and contradicts [Note 1897](1897_short_integer_relations_on_fixed_length_row_and_pencil_tuples_at_stretched_exponential_precision.md#english).

**Proof of the second assertion.** Again use the sequence formulation with table sizes and degrees $m^{o(1)}$ and log norm budget $m^{\rho+o(1)}$. Take the least counterexample arity $r$ allowing any fixed threshold exponent $\lambda\in(\rho,1)$. Write
$$
              P(T,X)=\sum_j A_j(T)X^j,\qquad T=(T_1,\ldots,T_{r-1}).
$$
For each qualifying tuple fix one witness and choose $j$ with $\|A_j\|_\infty=\|P\|_\infty>0$. Fix $\rho<\nu<\lambda$. If
$$
               \max_l |A_l(t_1,\ldots,t_{r-1})|
                           < e^{-m^\nu}\|P\|_\infty ,
$$
the first $r-1$ entries already satisfy the normalized condition for $A_j$. This is impossible for $r=1$. For $r>1$ having $m^{3+r-o(1)}$ such tuples contradicts minimality since each prefix has at most $m^{1+o(1)}$ extensions.

Consequently on each of $m^{3+o(1)}$ rows we can fix a prefix with $m^{1+o(1)}$ distinct remaining last entries. Add the prefix values to the row table. In the actual univariate polynomial in the last entry the value at the target divided by the maximum coefficient modulus is at most $e^{-m^\lambda+m^\nu}$. Taking the real part of a root by [Note 1896, Section 2](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#english) gives error $e^{-m^{\lambda'}}$ for $\nu<\lambda'<\lambda$. These formulas still use short polynomials and at most $p+r-1$ row parameters. Increase the log norm exponent slightly while keeping it below $\lambda'$. This contradicts the first assertion. $\square$

## 2. Two applications

**Cross ratios.** For each distinct quadruple put
$$
             Z=\frac{(t_4-t_2)(t_3-t_1)}{(t_4-t_1)(t_3-t_2)}.
$$
Even allowing independent nonzero univariate integer polynomials $F$ with the budgets above, at most $m^{7-\sigma'}$ quadruples have $|F(Z)|\le e^{-m^\delta}$ or lie within $e^{-m^\delta}$ in cross ratio of a complex root of $F$, for some $\sigma'>0$. Indeed the differences are bounded and the denominator has modulus greater than $m^{-2}$, so $|Z|=O(m^2)$. In the root case use the derivative bound. After clearing denominators the log norm is at most $m^\rho+O(\deg F)$. The rational function substituted is nonconstant, so the resulting integer polynomial is nonzero. Apply Note 1897 in sequence form with slightly decreased precision exponent and slightly increased log norm exponent.

This relaxes the actual late-width precision of [Note 1339](1339_almost_all_row_and_pencil_cross_ratios_separately_avoid_low_complexity_algebraic_numbers.md#english) to stretched exponential accuracy for any fixed $\delta>0$. The cross ratio is invariant under independent projective coordinate changes on each row. If each row chooses only $m^\sigma$ base triples, the number of **distinct flags** they can explain is at most $m^{4-\sigma}$ after decreasing $\sigma$. Add the base triples to the table and regard the fourth parameter as the variable. The cleared coefficient norm might be small, but near the true cross ratio the inverse fraction amplifies errors by at most $m^{O(1)}$ by the gaps and [Note 1339, (1)](1339_almost_all_row_and_pencil_cross_ratios_separately_avoid_low_complexity_algebraic_numbers.md#english). First take the real part of a nearby root of $F$ using Note 1896, then apply the inverse fraction and the first assertion.

**Normalization by row.** Give each row an arbitrary origin and nonzero unit or an arbitrary projectivity. Test a short integer relation on transformed $r$-tuples. Clear the denominators to the degrees in the respective variables and regard the result as a real polynomial in the original variables. Measuring in units of its maximum coefficient modulus gives the power saving of (1). Treating the four matrix entries formally before substitution only increases degrees and log norms within the sequence budgets. Invertibility preserves nonvanishing. Without normalization arbitrary rescaling could change the test.

These conclusions are conditional on exponent $3/2$. They do not show that every critical table must contain enough short relations.
