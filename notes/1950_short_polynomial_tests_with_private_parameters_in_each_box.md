# 1950　每个小块另给实参数，单面旗仍避开短方程

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [分块与预算](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#read) · [读根](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#root) · [柱状分解](1944_controlled_charts_and_values_at_small_gradients.md#main) · [传递](1954_reading_reversible_marks_from_the_endpoint_coordinates_alone.md#main) · [有限核验](../experiments/handbook_20261223/boxes_and_short_flag_tests.py) · [English proof](#english)

<a id="main"></a>

## 1　局部参数可以随块改变

沿用 [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#main) 的主幂 $3/2$ 假设、分块和[序列预算](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#read)。另取 $D=m^{o(1)}$，允许 $D$ 固定。以下“完整主幂”指至少 $m^{4-o(1)}$ 面旗。有固定幂节省指至多 $m^{4-\sigma}$ 面旗，某个 $\sigma>0$ 固定。

**定理。** 存在绝对常数 $\zeta>0$，对每个固定层，每块另给至多 $m^\zeta$ 组实参数，每组维数有固定界。每面旗另选一组及一个短整式，代参得关于 $(x,s,b)$ 的 $P$。对任一合格 $R$，下式成立的旗数有固定幂节省。
$$
                  P\ne0,\qquad |P(x,s,b)|\le e^{-R}\|P\|_\infty .   \tag{1}
$$
范数取代参后的最大系数模。若用 $(x,y,s)$ 检验也一样。可以一次取固定个组，只须组合后的组数符合上限。取 $\zeta$ 不超过 [1949 推论](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#read) 中的常数即可。

先说明一个读取细节。对代参后的非零多项式除以选定的最大系数的绝对值。可在短公式中把参数保持为精确输入，选定系数对应的幂和符号可逐次改变。有界自变量上多项式及任一固定阶导数至多 $\exp(D^{O(1)})$。若代入部分有误差的坐标后，关于一个待求坐标的最大系数模仍至少为 $e^{-S}$，实际残差至多 $e^{-T}$，$T\gg_*S$，则可读到待求坐标，误差至多 $\exp(-T/D^{O(1)})$。用 [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#root) 的复根实部和 [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#read) 的单值选根。若需连续作固定次读取，预留严格居中的合格门槛，令 $S$ 低于全部这些门槛。最后才选择 $S$，所需轮数已由 1948 固定。

<a id="one"></a>

## 2　先处理行坐标之间的关系

假如在完整主幂的旗上，单独 $(s,b)$ 有 (1) 这样的关系。每个块内给每条被用到的行固定一份成功关系 $Q(s,b)$，按上面归一化。只对该块内这些旗操作。若参数按块给出，进入更细的交块时仍可沿用它。

对每个邻点 $(x,y)$ 代入 $b=y-sx$，得到关于 $s$ 的式子。在一条选定行上，除至多次数上界 $d=D^{O(1)}$ 个点外，专门化后的最大系数模大于 $e^{-S}$，其中 $R\gg_*S$ 合格。否则在 $d+1$ 个相隔 $1/m$ 的 $x$ 上，先将 $y$ 换成 $s_i x+b_i$，误差 $O(\tau)\exp(D^{O(1)})$。于是
$$
                    Q(s_i+t,b_i-xt)=\sum_{j=0}^d c_j(x)t^j
$$
的每个 $c_j$ 在这些 $x$ 上都至多 $e^{-S}\exp(D^{O(1)})$。每个 $c_j$ 次数至多 $j$，插值代价至多 $\exp(O(d\log(2m)+d\log(2d)))$。$c_j$ 的系数逐项就是 $Q$ 在 $(s_i,b_i)$ 平移后的 $j$ 次齐次项系数，差符号。逆平移与归一化矛盾。

每层行副本总数至多 $m^{4+o(1)}/A$，所以删掉上述例外仍有完整主幂。从两条已知行求交得点，便可对每条其余邻行用本点坐标读 $s$，再读 $b$。真实残差至多 $e^{-R}+O(\tau)\exp(D^{O(1)})$。用固定步数所需的门槛安排，输入误差不会破坏刚才的系数下界（可减半）。这违反 [1949 推论第二项](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#read) 的对偶形式。对偶运算只交换同一块内的点和行，所有规模界及扩张链仍然有效。

<a id="all"></a>

## 3　再加上横坐标

若 (1) 有完整主幂，逐旗归一化并按 $x$ 展开。取 $R\gg_* S$，在其间为固定步数留足门槛。若代入 $(s_i,b_i)$ 后所有系数都小于 $e^{-S}$，则含最大系数的那个系数多项式在 $(s_i,b_i)$ 上满足第 2 节的检验，只有少数例外。对余旗，由两点读行后，可沿行逐点读 $x$，再由 $y=sx+b+O(\tau)$ 读 $y$。又违反 1949。这里先用第 2 节排除门槛 $S$ 的例外，其证明可另用更低的门槛。

把 $(x,y,s)$ 换成 $(x,s,b)$ 用 $y=sx+b$。这是可逆的多项式代换，正逆系数放大至多 $\exp(D^{O(1)})$，实际代入多出 $O(\tau)\exp(D^{O(1)})$。降低一次门槛即可。若没有固定幂节省，可取子列使成功数有完整主幂，已经排除。$\square$

<a id="open"></a>

## 4　在小球内同时保持真值

**推论。** 固定一致的短公式预算、允许的参数组和合格 $S$。除去有固定幂节省的旗，在 $(x,s,b)$ 及 $(x,y,s)$ 各自半径 $e^{-S}$ 的球内，所有这些公式的真值不变。可以只用其中一个端点的两坐标。若给出的短单值函数在中心存在，也可要求它在相应球内解析。给有限个统一门槛作额外参数不改变结论。

**证明。** 按 [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main)、[1944 第 1 节](1944_controlled_charts_and_values_at_small_gradients.md#main) 消去局部变量，或对函数图将输出放在自变量之后作柱状分解。包括各层投影式，预算仍短。对任意代参后非零的式子，用 (1) 排除门槛 $S'$ 的小值，其中 $S\gg_*S'$ 合格。这个排除同时适用于所有式子，因为允许在失败的旗上另选一式。归一化导数上界保证球内不变号。代参后恒零的式子始终为零。因此球留在同一底格内，单值图为根层。定重数根对低一阶导数为单根，故解析。$\square$

这里实参数可以任意大。推论没有从真值不变直接推出所有函数值或导数有界。

---

<a id="english"></a>

# A short equation on a flag with parameters chosen separately in each box

Assume exponent $3/2$ and use the boxes and sequence budget of [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#english), with $D=m^{o(1)}$, possibly constant. Full exponent means at least $m^{4-o(1)}$ flags.

**Theorem.** For an absolute $\zeta>0$, each box at a fixed level may have its own list of at most $m^\zeta$ groups of boundedly many real parameters. Each flag chooses a group and a short integer polynomial. Write $P$ for the specialized polynomial in $(x,s,b)$. For any admissible $R$, at most $m^{4-\sigma}$ flags, for some fixed $\sigma>0$, satisfy
$$
                  P\ne0,\qquad |P(x,s,b)|\le e^{-R}\|P\|_\infty ,
$$
with the largest coefficient norm after substitution. The same holds for $(x,y,s)$. Several groups may be queried if the combined list fits the bound. Use the exponent allowed in the reading consequence of 1949.

**Proof.** Normalize after exact parameter substitution by the absolute value of a selected maximal coefficient. On bounded inputs the polynomial and any fixed order derivatives are at most $\exp(D^{O(1)})$. If after substituting approximate coordinates the remaining univariate coefficient norm is at least $e^{-S}$ and the residual at the target is at most $e^{-T}$ with $T\gg_*S$, [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#english) and [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#english) read the real part of a nearby complex root with error at most $\exp(-T/D^{O(1)})$. Before choosing the lower cutoff $S$, reserve intermediate admissible thresholds for the bounded number of steps from 1948.

First suppose full exponent for an equation in $(s,b)$ alone. Fix a successful normalized $Q$ for each used row in each box. At a neighboring point substitute $b=y-sx$. Except at most $d=D^{O(1)}$ points per row copy the resulting coefficient norm exceeds $e^{-S}$, for admissible $R\gg_* S$. Otherwise take $d+1$ abscissae separated by $1/m$, with $d$ the degree bound. Replacing $y$ by $s_i x+b_i$ costs $O(\tau)\exp(D^{O(1)})$. In
$$
                   Q(s_i+t,b_i-xt)=\sum_{j=0}^d c_j(x)t^j
$$
each $c_j$ has degree at most $j$ and values at those abscissae at most $e^{-S}\exp(D^{O(1)})$. Interpolation costs at most $\exp(O(d\log(2m)+d\log(2d)))$. The coefficients of $c_j$ are precisely the translated homogeneous coefficients of order $j$ up to sign. Translating back contradicts normalization.

There are at most $m^{4+o(1)}/A$ row copies, so the exceptions are negligible in count. Intersect two known rows. From the resulting point recover each neighboring slope by the root reading, then the intercept. True residuals are at most $e^{-R}+O(\tau)\exp(D^{O(1)})$. With the reserved thresholds the coefficient lower bound survives up to a factor two. This contradicts the dual second reading consequence of 1949, exchanging sides within the same boxes and expansion chain.

Now expand a normalized $P$ in $x$. If all coefficient values at $(s_i,b_i)$ are smaller than $e^{-S}$, the coefficient polynomial containing the maximal coefficient gives the preceding test at threshold $S$, with its own lower cutoffs. On the remaining flags two points give a row and each abscissa can be read along it, hence also the ordinate. This again contradicts 1949. The substitution $y=sx+b$ between triples is polynomially invertible with coefficient amplification at most $\exp(D^{O(1)})$ in both directions, and actual error $O(\tau)\exp(D^{O(1)})$. Relax the threshold once. Failure of a power saving would give full exponent on a subsequence. $\square$

**Local constancy.** For any uniform short budget, allowed groups and admissible $S$, outside a power-saving exceptional set all such formulas have constant truth on the balls of radius $e^{-S}$ about the two triples, or about either endpoint alone. A short single-valued function defined at the center can be taken analytic on that ball. Finitely many common thresholds can be extra parameters.

Indeed eliminate local variables or decompose a function graph with its output after the input, as in [1944](1944_controlled_charts_and_values_at_small_gradients.md#english). Include all projection polynomials. Apply the theorem at $S'$ with $S\gg_*S'$ to all specialized nonzero polynomials simultaneously, using the freedom of choosing one failed test per flag. The normalized derivative bound prevents sign changes. Identically zero specializations stay zero. The ball remains in one base cell. A single-valued graph is a root section, analytic by replacing a constant-multiplicity root with a simple root of the appropriate derivative. This gives no automatic size bound for arbitrary functions or their derivatives. $\square$
