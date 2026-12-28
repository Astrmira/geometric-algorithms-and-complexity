# 1901　定次多项式及多项式大小系数，只需检验到固定负幂

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [读数](1895_few_common_real_parameters_cannot_recover_superquadratically_many_early_labels.md#main) · [最小元数](1897_short_integer_relations_on_fixed_length_row_and_pencil_tuples_at_stretched_exponential_precision.md#minimal) · [行内实参数](1898_power_losses_for_row_specific_real_parameters_normalized_residuals_and_cross_ratios.md#main) · [三步传播](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#main) · [有限核验](../experiments/handbook_20261223/angular_blocks_and_six_step_walks.py) · [English proof](#english)

<a id="main"></a>

## 1　精度随次数和系数连续变化

假设平面凸集弱网主幂为 $3/2$。在 [1895 第 1 节](1895_few_common_real_parameters_cannot_recover_superquadratically_many_early_labels.md#main) 的固定早段里，按 [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#main) 再选一次诱导子图，今后只在这张图上工作。其两侧大小为 $m^{3+o(1)}$，所有度为 $m^{1+o(1)}$。仍用母行原先的割线。记
$$
        L=\log(1/\tau)\ge m^{1-o(1)},\quad
        D\ge2,\quad H\ge1,\quad M=H+\log(2m).
$$
允许的整式总次数至多 $D$，系数和范数至多 $e^H$。固定 $\epsilon>0$、非负整数 $p,d$ 和正整数 $r$。

**定理。** 有常数 $C,\sigma>0$，对充分大的 $m$，任取满足
$$
                          B=D^C M\le L                              \tag{1}
$$
的 $D,H$，下列三项同时成立。单值读数使用 [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) 的公式，局部量词至多 $d$ 个。每次读数或检验独立选式，可从给定的至多 $m^\sigma$ 个实数的表中取至多 $p$ 项。

1. 给一张公共表。在任一侧，两个仿射坐标都能读到误差 $e^{-B}$ 的标号少于 $m^{2+\epsilon}$ 个。
2. 按 [1897](1897_short_integer_relations_on_fixed_length_row_and_pencil_tuples_at_stretched_exponential_precision.md#main) 取同行横坐标或共点斜率，统称行参数 $t$。每行给独立实数表。能读到误差 $e^{-B}$ 的旗数至多 $m^{4-\sigma}$。
3. 每行给独立实数表。对每个有序相异同行 $r$ 元组，将所用实参数代入允许的整式，得关于这 $r$ 项的多项式 $P$。至多 $m^{3+r-\sigma}$ 个元组能有
$$
                  P\ne0,\qquad
                  |P(t_1,\ldots,t_r)|\le e^{-B}\|P\|_\infty,        \tag{2}
$$
其中右侧使用代入后的最大系数模。

**特别地，** 对固定次数界、系数和至多 $m^A$ 的整式，$A$ 固定，上述检验精度可取 $m^{-C'}$，$C'$ 为固定常数。若 $D\le(\log m)^a,\ H\le(\log m)^b$，$a,b$ 固定，则 $\exp(-(\log m)^{C''})$ 足够。两项结论的常数均可依赖所固定的参数，均不需要指定后段的最窄尺度。

<a id="budget"></a>

## 2　可反复降低的门槛

若不存在统一 $C,\sigma$，取 $C\to\infty,\ \sigma\downarrow0$ 和趋于无穷的反例，固定失效的一项及方向。于是各表长为 $m^{o(1)}$。下称预算允许放宽，指次数至多 $D^a$、对数范数至多 $M D^a$，$a$ 为任意固定常数，所有实例中一致。称正数 $R$ 合格，若
$$
                       R\le L,\qquad
                 R/(MD^a)\to\infty\quad\text{对每个固定 }a.        \tag{3}
$$
原反例的 $B$ 合格。若 $R$ 合格，$M^{1-\theta}R^\theta$ 对每个固定 $0<\theta<1$ 也合格。因而可在二者之间再插入任意固定多个门槛，使每对相邻者的大者与小者之比超过 $D$ 的任意固定幂并趋于无穷。下文把这样的相邻关系写成 $R_1\gg_* R_2$。

记录三项代价，均不要求 $D$ 本身为次幂。

* 有界次合成、[1894 第 2 节](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) 的固定维投影和 [1896 第 1 节](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#main) 的整数核消元都只增大固定的 $a$。这直接由各自的次数和对数预算式得到，维数固定，式子总数不计入。
* 在任一固定有界盒内，放宽预算的式子及一阶导数模至多 $\exp(MD^{a'})$，$a'$ 固定。误差 $e^{-R}$ 经这些运算后可用 $e^{-R'}$，其中 $R\gg_* R'$ 合格。由组内公共实参数给出的 $q+1$ 个近似读数，可按 1896 消去 $q$ 个参数，得到关于实际值的非零整数关系，门槛同样从 $R$ 降至 $R'$。
* 设某个目标处的值至多 $e^{-R}$，关于目标的最大系数模至少 $e^{-S}$，其中 $R\gg_* R'\gg_* S$，均合格。若输入也有至多 $e^{-R}$ 的误差，扰动后比值至多 $e^{-R/2}$。按 [1896 第 2 节](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#root) 的乘积分解，可读到距离至多 $O(\exp(-R/(2D^a)))\le e^{-R'}$ 的根实部，预算仍仅须放宽。只看已代入的一元式比值时，无须对代入前的实参数作扰动。

<a id="proof"></a>

## 3　公共表只需四轮

先证第一项的序列形式。设至少 $m^{2+\epsilon}$ 个标号有放宽预算、合格门槛 $R$ 的读数。先固定两个分量所用的至多 $2p$ 个下标，仍有至少 $m^{2+\epsilon/2}$ 个这样的标号，因下标选择数为 $m^{o(1)}$。由 [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#main) 四轮后有 $m^{4-o(1)}$ 面旗，两端坐标误差至多 $m^{O(1)}(e^{-R}+\tau)$。使用相同的固定个参数，各读数至多展开十六份初始公式。

取 $R\gg_* R_1\gg_* R_2$ 合格。对每个坐标取包含读数和真值、长度至多 $4e^{-R_2}$ 的闭二进盒，端点位数 $O(R_2)$。要求每面旗的残差至多 $z$，每个读数存在且在相应的盒内。此条件在 $z=e^{-R_1}$ 成立。各子句的局部量词有固定界，次数至多 $D^a$，对数范数至多 $O(R_2+MD^a)$。由 $R_1\gg_* R_2$，[1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) 允许 $z\downarrow0$。取输出极限得同一批旗的精确画法，误差 $O(e^{-R_2})=m^{-\omega(1)}$，与 [1895 第 2 节](1895_few_common_real_parameters_cannot_recover_superquadratically_many_early_labels.md#coarse) 矛盾。

旧的逐轮减半论证须先固定目标亏损 $\eta$，最后令 $\eta\downarrow0$，因而不能在此直接给出固定的消元常数。四轮传播去掉了这个依赖。

## 4　从行上的关系回到公共表

先不允许行内实参数，考虑放宽预算的非零整数关系。若有正元数以某个合格门槛 $R$ 在某子列上达到 $m^{3+r-o(1)}$ 个元组，取这样的最小元数 $r$。取 $R\gg_* R_1\gg_* R_2\gg_* S$ 合格。对较小元数和任一固定放宽预算，门槛 $S$ 的例外总数有固定幂损失，否则取子列即违背最小性。非零常数用整数下界。

按 [1897 第 2 节](1897_short_integer_relations_on_fixed_length_row_and_pencil_tuples_at_stretched_exponential_precision.md#minimal) 的逐行计数，在 $m^{3+o(1)}$ 行上各固定 $r-1$ 个输入，留下 $m^{1+o(1)}$ 个末项，关于末项至少一个系数模达 $e^{-S}$。用第 2 节读根到门槛 $R_1$，再消去公共输入，得到每条所选行的这些末项中任意相异 $r$ 元组满足的非零整数关系，门槛 $R_2$。对新的系数预算再次应用低元数的例外界。删去少数行后，每行有序相异 $k=\max(2,r-1)$ 元组至多 $m^{k-c}$ 个不能作输入，$c>0$ 固定。余下任意输入对每个新目标都可选关系，最大系数模至少 $e^{-S}$。

现在用 [1897 第 4 节](1897_short_integer_relations_on_fixed_length_row_and_pencil_tuples_at_stretched_exponential_precision.md#cut) 的整行切分和 [1893](1893_constant_seeds_for_interpolation_of_arbitrary_fixed_arity_on_long_rows.md#main) 的插值，取固定 $0<\beta<1$ 满足 $\beta(k-2)<1$。只需固定个起点、固定轮数即可到达 $m^{2+2\beta/3}$ 个标号。在 $R_2,S$ 间预留多于计算树深度的门槛，按第 2 节逐步读根，并用间距作仿射插值、连线及求交。最后仍是合格门槛及固定放宽预算。取起点坐标为公共参数，违反第 3 节已经证明的序列结论。

第二项若失效，则逐行固定最常用的至多 $p$ 个下标，由 $p+1$ 个读数消元即违反上段的整数结论。第三项若失效，按 [1898 第 1 节](1898_power_losses_for_row_specific_real_parameters_normalized_residuals_and_cross_ratios.md#main) 取最小元数。对门槛 $R\gg_* S$，若关于末项的每个系数模都小于 $e^{-S}\|P\|_\infty$，则前缀已对含有最大系数的那个系数多项式满足较低元数的归一化关系。否则固定前缀，用余下的一元式比值 $e^{-R+S}$ 读根到二者间的合格门槛，前缀加入本行表即可，违反第二项。这就排除了全部反例。$\square$

本篇把短关系的排除推进到固定负幂精度。常数 $C$ 来自反证，未给出数值。要用它排除主幂 $3/2$，仍须证明足够多的短关系或读数确实存在。

---

<a id="english"></a>

# 1901. Polynomial precision suffices for fixed degree and polynomially bounded coefficients

[Readouts](1895_few_common_real_parameters_cannot_recover_superquadratically_many_early_labels.md#english) · [Minimum arity](1897_short_integer_relations_on_fixed_length_row_and_pencil_tuples_at_stretched_exponential_precision.md#english) · [Row parameters](1898_power_losses_for_row_specific_real_parameters_normalized_residuals_and_cross_ratios.md#english) · [Three steps](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#english) · [中文](#main)

## 1. Trading precision for degree and coefficient size

Assume the planar weak-net exponent for convex sets is $3/2$. Inside the fixed early table of [Note 1895, Section 1](1895_few_common_real_parameters_cannot_recover_superquadratically_many_early_labels.md#english) take the induced subgraph of [Note 1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#english) once and work there. Both sides have $m^{3+o(1)}$ labels and all degrees are $m^{1+o(1)}$. Keep the original row secants. Write
$$
        L=\log(1/\tau)\ge m^{1-o(1)},\quad
        D\ge2,\quad H\ge1,\quad M=H+\log(2m).
$$
Allowed integer polynomials have degree at most $D$ and coefficient norm at most $e^H$. Fix $\epsilon>0$, nonnegative integers $p,d$ and a positive integer $r$.

**Theorem.** There exist $C,\sigma>0$ such that for all sufficiently large $m$, for every $D,H$ with
$$
                          B=D^C M\le L,                             \tag{1}
$$
the three assertions below hold. Use single-valued formulas of [Note 1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#english) with at most $d$ local quantifiers. Each readout or test may choose its polynomials independently and use at most $p$ entries from a given table of at most $m^\sigma$ real numbers.

1. With one common table, fewer than $m^{2+\epsilon}$ labels on either side admit readouts of both affine coordinates to error $e^{-B}$.
2. Use row abscissae or pencil slopes as in [Note 1897](1897_short_integer_relations_on_fixed_length_row_and_pencil_tuples_at_stretched_exponential_precision.md#english), calling either the row parameter $t$. Give each row a private table. At most $m^{4-\sigma}$ flags admit readouts to error $e^{-B}$.
3. Give each row a private table. On each ordered distinct $r$-tuple in a row, substitute the chosen parameters into an allowed polynomial to give a real polynomial $P$ in the $r$ variables. At most $m^{3+r-\sigma}$ tuples can satisfy
$$
                  P\ne0,\qquad
                  |P(t_1,\ldots,t_r)|\le e^{-B}\|P\|_\infty,        \tag{2}
$$
with maximum coefficient modulus measured after substitution.

**In particular**, for fixed degree and coefficient norm at most $m^A$, with fixed $A$, one can use the precision $m^{-C'}$ for some constant $C'$. If $D\le(\log m)^a,\ H\le(\log m)^b$ with fixed $a,b$, precision $\exp(-(\log m)^{C''})$ suffices. Constants can depend on the fixed parameters. Neither statement requires the minimum late width.

## 2. Precision thresholds with room for repeated losses

If uniform $C,\sigma$ fail, choose $C\to\infty,\ \sigma\downarrow0$ and counterexamples with $m\to\infty$, fixing the failing assertion and orientation. Tables then have size $m^{o(1)}$. Call a budget enlarged if it allows degree at most $D^a$ and log norm at most $M D^a$ for some fixed $a$ uniform over the instances. Call a positive threshold $R$ admissible if
$$
                       R\le L,\qquad
                 R/(MD^a)\to\infty\quad\text{for every fixed }a.    \tag{3}
$$
The initial $B$ is admissible. If $R$ is admissible, so is $M^{1-\theta}R^\theta$ for fixed $0<\theta<1$. Thus any fixed number of intermediate thresholds can be inserted so that the larger of every two consecutive ones divided by the smaller grows faster than every fixed power of $D$ and tends to infinity. Denote this comparison by $R_1\gg_* R_2$.

We record three costs without requiring $D$ itself to be subpower.

* Bounded compositions, fixed-dimensional projection in [Note 1894, Section 2](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#english) and integer kernel elimination in [Note 1896, Section 1](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#english) only increase the fixed $a$. This follows from their degree and log norm bounds in fixed dimension, independently of the formula count.
* On a fixed bounded box, polynomials with enlarged budgets and their first derivatives have modulus at most $\exp(MD^{a'})$ for fixed $a'$. Errors $e^{-R}$ after these evaluations can be bounded by $e^{-R'}$ for admissible $R\gg_* R'$. In particular, for $q+1$ approximate readouts from $q$ common reals, eliminate these parameters by Note 1896 to get a nonzero integer relation on actual values with the same threshold change.
* Suppose the value at the target is at most $e^{-R}$ and the largest coefficient modulus in the target variable is at least $e^{-S}$, where $R\gg_* R'\gg_* S$ are admissible. Even input errors at most $e^{-R}$ give a perturbed ratio at most $e^{-R/2}$. The product argument of [Note 1896, Section 2](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#english) reads the real part of a root within $O(\exp(-R/(2D^a)))\le e^{-R'}$, again with enlarged budget. When using an already specialized univariate ratio, the real parameters need no perturbation.

## 3. Four rounds for a common table

First prove the sequence version of assertion 1. Suppose at least $m^{2+\epsilon}$ labels have readouts with enlarged budget and admissible threshold $R$. Fix the at most $2p$ indices used by both components, retaining at least $m^{2+\epsilon/2}$ labels since there are $m^{o(1)}$ choices. By [Note 1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#english), after four rounds there are $m^{4-o(1)}$ flags with both endpoint errors at most $m^{O(1)}(e^{-R}+\tau)$. Each readout uses the same fixed number of parameters and at most sixteen initial formulas when expanded.

Choose admissible $R\gg_* R_1\gg_* R_2$. Enclose each readout and true value in a closed dyadic interval of length at most $4e^{-R_2}$ with $O(R_2)$-bit endpoints. Require every flag residual to be at most $z$ in modulus, and every readout to exist in its box. These conditions hold at $z=e^{-R_1}$. The local quantifier count per clause is bounded, degrees are at most $D^a$ and log norms at most $O(R_2+MD^a)$. Since $R_1\gg_* R_2$, [Note 1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#english) allows $z\downarrow0$. An output limit gives an exact drawing on these flags with displacement $O(e^{-R_2})=m^{-\omega(1)}$, contradicting [Note 1895, Section 2](1895_few_common_real_parameters_cannot_recover_superquadratically_many_early_labels.md#english).

The earlier halving argument had to fix a target deficit $\eta$ and finally let $\eta\downarrow0$, precluding a direct fixed elimination exponent here. Four rounds remove this dependence.

## 4. From row relations to a common table

First disallow real row parameters and consider nonzero integer relations with enlarged budgets. If some positive arity attains $m^{3+r-o(1)}$ tuples on a subsequence at some admissible threshold $R$, take the minimum such $r$. Choose admissible $R\gg_* R_1\gg_* R_2\gg_* S$. For lower arities and each fixed enlarged budget there is a power saving in the total exceptions at threshold $S$, by minimality and taking subsequences. Nonzero constants have the integer lower bound.

By the row count of [Note 1897, Section 2](1897_short_integer_relations_on_fixed_length_row_and_pencil_tuples_at_stretched_exponential_precision.md#english), on each of $m^{3+o(1)}$ rows fix $r-1$ inputs with $m^{1+o(1)}$ last entries, each having a coefficient of modulus at least $e^{-S}$ in its defining univariate polynomial. Read roots to threshold $R_1$ by Section 2 and eliminate the common inputs. Every distinct $r$-tuple of these last entries on each selected row now has a nonzero integer relation at threshold $R_2$. Apply the lower-arity exception bound again to the new coefficient budget. Discarding few rows, at most $m^{k-c}$ ordered distinct $k=\max(2,r-1)$ tuples per row are unusable, for fixed $c>0$. Each remaining input admits a relation for every further target with largest coefficient modulus at least $e^{-S}$.

Now use the whole-row cut of [Note 1897, Section 4](1897_short_integer_relations_on_fixed_length_row_and_pencil_tuples_at_stretched_exponential_precision.md#english) and the interpolation of [Note 1893](1893_constant_seeds_for_interpolation_of_arbitrary_fixed_arity_on_long_rows.md#english), choosing fixed $0<\beta<1$ with $\beta(k-2)<1$. Constantly many seeds and rounds suffice for $m^{2+2\beta/3}$ labels. Reserve more thresholds between $R_2$ and $S$ than the computation depth. Read roots by Section 2 and use the gaps for affine interpolation, joins and intersections. The final threshold remains admissible and the budget enlarged by only a fixed exponent. Taking the seed coordinates as common parameters contradicts Section 3.

If assertion 2 fails, fix on each row the most common list of at most $p$ indices. Elimination from $p+1$ readouts contradicts the integer conclusion above. If assertion 3 fails, take the minimum arity as in [Note 1898, Section 1](1898_power_losses_for_row_specific_real_parameters_normalized_residuals_and_cross_ratios.md#english). At thresholds $R\gg_* S$, if every last-variable coefficient has modulus below $e^{-S}\|P\|_\infty$, the prefix already satisfies a lower-arity normalized relation for a coefficient polynomial containing a largest coefficient. Otherwise fix the prefix and use the remaining univariate ratio $e^{-R+S}$ to read roots at an intermediate admissible threshold. Adding the prefix to the row table contradicts assertion 2. This exhausts the counterexamples. $\square$

The precision for testing short relations has reached a fixed negative power. The constant $C$ is obtained by contradiction without a numerical value. Excluding exponent $3/2$ by this method still requires forcing sufficiently many relations or readouts.
