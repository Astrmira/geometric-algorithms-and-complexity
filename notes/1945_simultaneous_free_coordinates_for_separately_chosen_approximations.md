# 1945　允许逐项另选近似集合时，怎样同时取得自由坐标

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [图与小梯度](1944_controlled_charts_and_values_at_small_gradients.md#graphs) · [精度预算](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#budget) · [和的检验](1946_from_scalar_projections_to_joint_polynomial_tests_for_independent_sums.md#main) · [有限核验](../experiments/handbook_20261223/charts_projection_and_joint_walk_readings.py) · [English proof](#english)

<a id="main"></a>

## 1　乘积中的一个大事件

固定正整数 $k,n$。有 $k$ 份独立抽取的有限记录，第 $i$ 份按概率 $\mu_i$，每份记录 $a_i$ 给出一个固定有界盒中的向量 $y_i(a_i)\in\mathbb R^n$，允许重复。随 $m\to\infty$，给一个乘积概率至少 $m^{-o(1)}$ 的事件 $E$，事件内各份记录可以高度相关。

给 $D\ge2,\ H\ge1,\ M=H+\log(2m)$ 及 $L$。用下述序列约定。

* 短公式使用固定个实参数、固定个局部量词，每个整数多项式次数 $D^{O(1)}$，对数系数和 $MD^{O(1)}$。只要固定界一致，可逐份记录换式。实参数的值可随 $m$ 改变，同一张表中它们对所有记录相同。
* 称 $R$ 合格，若 $R\le L$，且对每个固定 $c$ 都有 $R/(MD^c)\to\infty$。假定有合格门槛。写 $R\gg_* S$ 表示 $R/(SD^c)\to\infty$ 对每个固定 $c$ 成立。可按 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#budget) 在 $R$ 与 $M$ 之间插入任意固定多个仍合格的逐级较小门槛。

**定理。** 可以先取子列，再取仍有乘积概率 $m^{-o(1)}$ 的 $E_0\subset E$。有固定维数 $r_i\in[0,n]$ 和合格 $R$，使每个用到的 $a_i$ 有自己的 [1944 引理 1](1944_controlled_charts_and_values_at_small_gradients.md#graphs) 型短公式图 $G_i$ 和图内一个参数 $z_i\in\mathbb R^{r_i}$，满足
$$
                   |G_i(z_i)-y_i(a_i)|\le e^{-R}.                   \tag{1}
$$
图及参数点只依赖 $a_i$，各图都在固定有界盒中，每个一阶偏导的模至多二。记 $z=(z_1,\ldots,z_k)$。

给任意固定个额外公共实参数、任意一致的短整式预算及合格 $S$。在 $E_0$ 内，能使代入全部公共参数后非零的短式满足
$$
                    |P(z)|\le e^{-S}\|P\|_\infty                    \tag{2}
$$
的元组的乘积概率有固定幂节省。可以在每个元组单独选式。结论在任何进一步的子列上都成立，固定幂可依赖所给预算与门槛序列。

<a id="minimal"></a>

## 2　在全部子列上使维数和最小

考虑所有子列、仍有上述概率的子事件、固定个公共实参数、短公式描述的集合及合格门槛。要求第 $i$ 份记录的向量离它的集合至多 $e^{-R}$，该集合维数至多 $r_i$。取 $\sum_i r_i$ 最小。可行性由整个盒子给出。选完以后，对每份记录固定一个集合及近似点。若起初只给了距离，略放宽门槛即可选点。所有集合可截在一个稍大的固定有理开盒内。

用 [1944 引理 1](1944_controlled_charts_and_values_at_small_gradients.md#graphs) 分解每个集合，取包含近似点的那片。若某一因子落在较低维片的元组仍有乘积概率 $m^{-o(1)}$，就可减小维数和。否则去掉全部这些元组仍保持所需概率，得到 $E_0$ 与 (1)。若需要多个公式种类，实际记录各用自己的公式即可，维数和与实参数数目均有固定界。

**固定其他记录时怎样返回原事件。** 设 $E_0$ 中一批概率 $\gamma=m^{-o(1)}$ 的元组给出第 $i$ 个因子的一种特殊性质，允许这种性质还使用其他因子的数据。先去掉那些给定 $a_i$ 后原 $E_0$ 的条件概率低于 $\gamma/2$ 的元组，损失至多 $\gamma/2$。现在固定其他因子的一组记录，使仍有至少 $\gamma/2$ 的 $\mu_i$ 质量有此性质。若它把这些 $a_i$ 各自逼近到低一维，所用的固定个额外实数可以取自这次固定的记录。将这些 $a_i$ 与它们在原 $E_0$ 中的全部搭配一起放回，乘积概率至少 $\gamma^2/4$，就与最小性矛盾。这个步骤只固定证明所需的数据，没有把原事件改成条件独立。

<a id="single"></a>

## 3　先排除一块自由坐标上的小值

若在一批如上元组中，第 $i$ 块 $z_i$ 单独满足 (2)，将它看成一块变量上的非零多项式。可按第 2 节固定其他记录，所以还允许将它们的参数点作为额外公共实数。零维块直接用常数式。以下设 $r_i>0$。

写 $D'$ 为次数上界，取合格 $S'$ 满足 $S\gg_*S'$。在以 $z_i$ 为中心、半径 $e^{-S'}$ 的盒中有一点使多项式模大于 $e^{-S}\|P\|_\infty$。确实，每边等距取 $D'+1$ 点作拉格朗日插值，最大系数模至多为网格最大值乘
$$
                 \exp(O_n(D'(S'+\log(2D')))).
$$
这不容许满盒都小。短式等于非零小门槛的两个水平集
$$
                         P=\pm e^{-S}\|P\|_\infty
$$
合起来维数至多 $r_i-1$，且有短描述。选定实际最大系数及符号即可，$e^{-S}$ 是一个统一附加实参数。非零常数不可能满足 (2)。

从 $z_i$ 沿线段走向上述较大值。若到达水平集仍在开域中，取该水平集在图上的像。若先离开开域或同时到达边界，取图的边界。后一情形在离开前有极限，因线段上偏导有界。两种所得集合都有短描述且维数至多 $r_i-1$，由 [1944](1944_controlled_charts_and_values_at_small_gradients.md#main) 的投影和边界性质。距离原向量至多 $e^{-R}+O_n(e^{-S'})$，仍可取合格门槛。第 2 节的返回步骤给出矛盾。

<a id="joint"></a>

## 4　全部自由坐标

若 (2) 在全部坐标上有完整概率主幂，按最后一块展开，取比 $S$ 逐级较小的合格 $S_1,S_2$。若在实际前缀处每个系数都小于等于 $e^{-S_1}\|P\|_\infty$，取含有最大系数的那一个，得少一块的同类关系。否则最后一块上的归一化残差至多 $e^{-S+S_1}\le e^{-S_2}$，其余参数点可以固定，按第 3 节排除。有限次归纳即得结论。每次断言有固定幂节省，是因为若无此节省，可再取子列使概率至少 $m^{-o(1)}$，仍与最初的最小性矛盾。$\square$

**局部不变性。** 给定一致的短公式预算和额外公共参数。在 $E_0$ 中除去有固定幂节省的一批元组，对合格 $S\gg_*S'$，所有这些公式在 $z$ 的 $e^{-S}$ 邻域都有不变的真值。对每个公式按 [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) 消去局部变量，把所有自由变量层的投影式也视为 $z$ 的式子。代入参数后恒零的式子处处为零。对其他式子应用 (2) 的排除，门槛 $S'$。在固定盒中除以最大系数模后的一阶导数界至多 $\exp(D^{O(1)})$，故在该邻域没有非零式子过零，柱状提升时始终在同一格上。只要预先取足够大的统一预算，这一结论允许同时处理每个元组自行选出的公式。

---

<a id="english"></a>

# Simultaneous free coordinates with a separate approximating set for each record

Fix $k,n\ge1$. Independently sample $k$ finite records $a_i$ with laws $\mu_i$, carrying vectors $y_i(a_i)\in\mathbb R^n$ in a fixed bounded box, with repetitions allowed. As $m\to\infty$ let $E$ be an event of product probability at least $m^{-o(1)}$. The factors can be highly correlated on $E$.

Use $D\ge2,\ H\ge1,\ M=H+\log(2m)$ and $L$. A short formula has bounded numbers of real parameters and local quantifiers and integer polynomials of degree $D^{O(1)}$ and logarithmic norm $MD^{O(1)}$. With uniform bounds the formula may vary per record. Parameter values may vary with $m$ and are common to all records. A threshold $R$ is admissible if $R\le L$ and $R/(MD^c)\to\infty$ for each fixed $c$. Assume such thresholds exist. Write $R\gg_*S$ if $R/(SD^c)\to\infty$ for every fixed $c$. As in [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#budget) one can insert any bounded number of successively smaller admissible thresholds between $R$ and $M$.

**Theorem.** After passage to a subsequence there is a subevent $E_0\subset E$ still of product probability $m^{-o(1)}$. There are fixed $0\le r_i\le n$ and an admissible $R$ such that each used $a_i$ has its own short chart $G_i$ as in [1944, Lemma 1](1944_controlled_charts_and_values_at_small_gradients.md#graphs) and a chart parameter $z_i\in\mathbb R^{r_i}$ with
$$
                       |G_i(z_i)-y_i(a_i)|\le e^{-R}.              \tag{1}
$$
The chart and parameter point depend only on $a_i$. All charts are in a fixed bounded box with each first partial derivative bounded by two. Write $z=(z_1,\ldots,z_k)$.

Allow any bounded number of extra common reals, uniform short polynomial budgets and admissible $S$. Within $E_0$ the tuples admitting a short polynomial nonzero after specialization of all common parameters and satisfying
$$
                  |P(z)|\le e^{-S}\|P\|_\infty                     \tag{2}
$$
have a power saving in product probability. Each tuple can choose its own polynomial. This holds on every further subsequence, with the saving allowed to depend on the budgets and threshold sequence.

**Minimum dimension.** Consider all subsequences, subevents retaining the stated probability, bounded numbers of common real parameters, short-formula sets and admissible thresholds. Require the vector of factor $i$ to have distance at most $e^{-R}$ from its set of dimension at most $r_i$. Minimize $\sum_i r_i$, initially using the whole box. Fix one set and approximant per record, slightly relaxing the threshold to attain the distance bound if needed. Intersect with a slightly larger fixed rational open box.

Apply [1944, Lemma 1](1944_controlled_charts_and_values_at_small_gradients.md#graphs) to each set and take the piece containing the approximant. If a factor falls in a lower-dimensional piece on tuples of product probability $m^{-o(1)}$, reduce the dimension sum. Otherwise discard all such tuples to obtain $E_0$ and (1).

Here is the conditioning step used below. Suppose a subfamily of probability $\gamma=m^{-o(1)}$ in $E_0$ provides a property of factor $i$, possibly involving the other records. Remove tuples where $E_0$ has conditional probability below $\gamma/2$ given $a_i$, losing at most $\gamma/2$. Now fix the other records so at least $\gamma/2$ of the $\mu_i$ mass has the property. If it approximates those $a_i$ in one lower dimension, take the extra boundedly many real parameters from the fixed records. Reinsert these $a_i$ with all their partners in the original $E_0$. The resulting product probability is at least $\gamma^2/4$, contradicting minimality. Independence on the original event was never assumed.

**One block.** Suppose one block $z_i$ satisfies (2) on such a family. By the conditioning step the other parameter points can also serve as extra common reals. A zero-dimensional block uses a constant polynomial. Assume $r_i>0$.

For degree bound $D'$ take admissible $S'$ with $S\gg_*S'$. In the box of radius $e^{-S'}$ about $z_i$ some value exceeds $e^{-S}\|P\|_\infty$ in magnitude. Indeed interpolation at $D'+1$ equally spaced nodes per axis bounds the maximum coefficient by the maximum grid value times
$$
                 \exp(O_n(D'(S'+\log(2D')))).
$$
The two level sets $P=\pm e^{-S}\|P\|_\infty$ together have dimension at most $r_i-1$ and a short description. Select the actual maximizing coefficient and sign and include $e^{-S}$ as a single common parameter. A nonzero constant cannot give (2).

Move on a segment from $z_i$ to the larger value. If the level set is reached within the open domain, use its image on the graph. If the segment exits first or reaches the frontier simultaneously, use the frontier of the graph. In the latter case a limit exists along the segment by bounded derivatives. Both choices have dimension at most $r_i-1$ and short descriptions by the projection and frontier properties of [1944](1944_controlled_charts_and_values_at_small_gradients.md#english). The distance from the original vector is at most $e^{-R}+O_n(e^{-S'})$, still giving an admissible threshold. Apply the conditioning step for a contradiction.

**All blocks.** If (2) has full probability exponent on all coordinates, expand in the last block and take admissible $S\gg_*S_1\gg_*S_2$. If every coefficient at the actual prefix is bounded by $e^{-S_1}\|P\|_\infty$, take one containing a maximum coefficient to get the same type of relation on fewer blocks. Otherwise the last block has normalized residual at most $e^{-S+S_1}\le e^{-S_2}$. Fix the remaining parameter points and apply the single-block argument. Induction proves the claim. Failure of a power saving would give another subsequence of probability at least $m^{-o(1)}$, still contradicting the original minimality. $\square$

**Local constancy.** For uniform short formula budgets and extra common parameters, take admissible $S\gg_*S'$. Except on a power-saving family within $E_0$, all such formulas have constant truth value within $e^{-S}$ of $z$. Project out local variables as in [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#english), including the projection polynomials at all free-variable levels as polynomials in $z$. Identically zero specializations stay zero. Use (2) to exclude small values for all the others at threshold $S'$. On a fixed box the first derivatives normalized by maximum coefficient are bounded by $\exp(D^{O(1)})$. Thus no nonzero specialization crosses zero on this neighborhood, and cylindrical lifting stays in the same cell. With uniform enlarged budgets this applies even to formulas chosen separately by each tuple.
