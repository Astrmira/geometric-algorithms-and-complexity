# 1946　每个方向都难读取时，独立向量之和同时避开逐次换式的多项式关系

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [小梯度值](1944_controlled_charts_and_values_at_small_gradients.md#critical) · [坐标选择](1945_simultaneous_free_coordinates_for_separately_chosen_approximations.md#main) · [多项式闭路和](1947_joint_polynomial_tests_for_all_readings_of_a_long_closed_walk.md#main) · [有限核验](../experiments/handbook_20261223/charts_projection_and_joint_walk_readings.py) · [English proof](#english)

<a id="main"></a>

## 1　标量条件与向量结论

采用 [1945 第 1 节](1945_simultaneous_free_coordinates_for_separately_chosen_approximations.md#main) 的短公式和合格门槛。给定固定 $r\ge1$，有 $r$ 个独立抽取的有限记录，每份带一个有界向量 $y_j\in\mathbb R^r$。允许各份分布不同。假定以下条件在任意子列上成立。

> 对任一因子 $j$，任给单位向量 $c$、固定个公共实参数、统一短公式预算和合格门槛 $S$。能用单值公式读到 $c\cdot y_j$、误差至多 $e^{-S}$ 的概率有固定幂节省。公式可逐记录换。方向、公共参数可随 $m$ 变，方向也可给公式使用。

**定理。** 任给固定个公共实参数、统一短整式预算和合格门槛 $B$。对和 $Y=y_1+\cdots+y_r$，每次可另选短整式，代入参数得 $r$ 元多项式 $P$。那么
$$
               \Pr\{\exists P\ne0,\ |P(Y)|\le e^{-B}\|P\|_\infty\}
                                   \le m^{-\sigma}                  \tag{1}
$$
对某个固定 $\sigma>0$ 和充分大的 $m$ 成立。特别地，无需将每个向量先验限制到一条已知代数曲线上，也无需所有记录使用相同的多项式。这里的固定幂节省常数允许依赖给定的序列预算。

还允许每次从公共表中另选一组参数，只要组数为 $m^{o(1)}$，每组大小有固定界。若有反例，固定最常用的组，事件概率的主幂不变。

<a id="tangents"></a>

## 2　每次添一个独立方向

**证明。** 若 (1) 失效，过子列取乘积概率 $m^{-o(1)}$ 的命中事件。在此事件上用 [1945](1945_simultaneous_free_coordinates_for_separately_chosen_approximations.md#main) 的 $E_0$、图 $G_j$、坐标 $z_j$ 和门槛 $R$。用到的每个因子的图和参数点均事先按该因子的记录选定。一切短公式均可使用上述图的公共实参数。取合格门槛
$$
          \min(B,R)\gg_* S_1\gg_* S_2\gg_* S_3\gg_* S_4 .
$$

按 $j=1,\ldots,r$ 顺序，在第 $j$ 个图的导数矩阵中选一列，要求它离已选列张成的空间至少 $e^{-S_4}$。已选列只依赖此前记录，给其空间取一个正交单位向量 $c$。若在此方向上所有新列的内积绝对值都小于 $e^{-S_4}$，按 [1944 引理 2](1944_controlled_charts_and_values_at_small_gradients.md#critical) 可从图的公共参数、$c$ 和 $e^{-S_4}$ 读到 $c\cdot G_j(z_j)$ 至误差 $D^{O(1)}e^{-S_4}$。若图为零维也可以。由 [1945 式 (1)](1945_simultaneous_free_coordinates_for_separately_chosen_approximations.md#main) 的误差界，这就将 $c\cdot y_j$ 读到误差至多 $e^{-S_4/2}$。固定较早记录以后，标量条件给此事件以固定幂节省。这个估计可以统一于 $c$，否则逐 $m$ 选最坏方向再取子列即可。这里只使用原乘积测度的独立性，即使限于 $E_0$，损失的**绝对**概率也至多为同一上界。

故在余下仍有完整概率主幂的元组上，$G(z)=\sum_j G_j(z_j)$ 有一个 $r$ 阶导数子式，模至少 $e^{-rS_4}$。各列的选择可以随元组改变。

<a id="ball"></a>

## 3　在自由参数的邻域上读出矛盾

原命中式的系数代入后可以任意大。除以最大系数模后，它在固定盒内的一阶导数模至多 $\exp(D^{O(1)})$。在实际 $z$ 处，下列条件同时成立。

* 所有自由参数都在相应图的开域上。
* 所选导数子式绝对值至少 $e^{-rS_4}/2$。
* $|P(G(z))|\le e^{-S_1}\|P\|_\infty$。

这些是 $z$ 的短公式条件，可把两种门槛的实数值当作固定的公共参数，选定最大系数及符号，不须对代入前的参数作逼近。按 [1945 第 4 节](1945_simultaneous_free_coordinates_for_separately_chosen_approximations.md#joint) 的局部不变性，用 $S_2,S_3$，去掉有幂次节省的元组之后，上述条件在半径 $e^{-S_2}$ 的整个球上仍然成立。

固定子式外的自由坐标。在余下 $r$ 维球上，$G$ 的一阶导数有界，逆导数范数至多 $C_r e^{rS_4}$。像含以实际 $G(z)$ 为中心、半径 $e^{-2S_2}$ 的球。确实，从中心出发提升目标中的线段，逐步用局部逆。提升的长度至多 $C_r e^{rS_4-2S_2}<e^{-S_2}/2$，若在到达终点前停止，则有球内极限，又可用局部逆继续。

最后一个条件使 $P$ 在这个像球上归一化后处处至多 $e^{-S_1}$。用球内立方体上逐变量的拉格朗日插值，最大系数模至多为立方体最大值乘 $\exp(D^{O(1)}(S_2+\log(2D)))$。因 $S_1\gg_*S_2$，这迫使 $P=0$，矛盾。$\square$

---

<a id="english"></a>

# From scalar projections to joint polynomial tests on sums of independent vectors

Use the short formulas and admissible thresholds of [1945](1945_simultaneous_free_coordinates_for_separately_chosen_approximations.md#english). Take $r\ge1$ fixed independent finite records carrying bounded vectors $y_j\in\mathbb R^r$. Their laws may differ. Suppose the following holds on every subsequence.

> For any factor $j$, unit vector $c$, bounded number of common reals, uniform short formula budgets and admissible threshold $S$, the probability of reading $c\cdot y_j$ to error $e^{-S}$ by a single-valued formula has a power saving. The formula may change per record. The direction and common parameters may vary with $m$, and the formula may use the direction.

**Theorem.** Allow a bounded number of common real parameters, uniform short polynomial budgets and an admissible threshold $B$. At each tuple choose a fresh short integer polynomial specializing to an $r$-variate polynomial $P$. For $Y=y_1+\cdots+y_r$ there is a fixed $\sigma>0$ such that for all sufficiently large $m$,
$$
                \Pr\{\exists P\ne0,\ |P(Y)|\le e^{-B}\|P\|_\infty\}
                              \le m^{-\sigma}.                      \tag{1}
$$
No known algebraic curve for each vector or common polynomial for all records is required. Savings can depend on the given sequence of budgets. One may also choose among $m^{o(1)}$ groups of bounded size from a common table. Along a counterexample fix a most frequent group, preserving the probability exponent.

**One direction per factor.** If (1) fails, pass to a subsequence with a hit event of product probability $m^{-o(1)}$. Use $E_0$, charts $G_j$, parameters $z_j$ and threshold $R$ from [1945](1945_simultaneous_free_coordinates_for_separately_chosen_approximations.md#english). The chart and parameter point for each factor are chosen in advance from that record alone. Allow their common reals throughout. Choose admissible thresholds
$$
              \min(B,R)\gg_* S_1\gg_* S_2\gg_* S_3\gg_* S_4 .
$$

For $j=1,\ldots,r$ choose one derivative column of the next chart at distance at least $e^{-S_4}$ from the preceding span. That span depends only on earlier records. Take a unit vector $c$ orthogonal to it. If all new columns have absolute inner product below $e^{-S_4}$ with $c$, [1944, Lemma 2](1944_controlled_charts_and_values_at_small_gradients.md#critical) reads $c\cdot G_j(z_j)$ from the common chart parameters, $c$ and $e^{-S_4}$ with error $D^{O(1)}e^{-S_4}$. This includes dimension zero. By the approximation estimate in 1945 it reads $c\cdot y_j$ to error at most $e^{-S_4/2}$. Conditional on earlier records the scalar hypothesis gives a power saving. It is uniform in $c$, since otherwise one can take worst directions along a further subsequence. This uses independence under the original product law. Restriction to $E_0$ costs at most the same absolute probability.

Thus on a remaining family with full probability exponent the derivative of $G(z)=\sum_j G_j(z_j)$ has an $r$-minor of magnitude at least $e^{-rS_4}$. Its columns may depend on the tuple.

**An open image.** The specialized coefficients can have any size. After division by maximum absolute coefficient the first derivatives of the polynomial on bounded boxes are at most $\exp(D^{O(1)})$. At the actual $z$ the parameters belong to the open chart domains, the selected minor has magnitude at least $e^{-rS_4}/2$, and
$$
                        |P(G(z))|\le e^{-S_1}\|P\|_\infty .
$$
These are short formula conditions in $z$. Supply the two real thresholds as common parameters and select the maximizing coefficient and sign. By local constancy in [1945, Section 4](1945_simultaneous_free_coordinates_for_separately_chosen_approximations.md#joint) at $S_2,S_3$, after a power-saving loss the conditions hold throughout the ball of radius $e^{-S_2}$.

Fix all coordinates outside the minor. On the remaining $r$-ball the derivative is bounded and the inverse derivative norm is at most $C_r e^{rS_4}$. The image contains a ball of radius $e^{-2S_2}$ about the actual $G(z)$. Indeed lift any target segment from its center by local inverses. The lifted length is at most $C_r e^{rS_4-2S_2}<e^{-S_2}/2$. Stopping before the end would give an interior limit where a local inverse continues the lift.

The normalized polynomial is at most $e^{-S_1}$ throughout this image ball. Lagrange interpolation on an inscribed cube bounds the maximum coefficient by the cube maximum times $\exp(D^{O(1)}(S_2+\log(2D)))$. Since $S_1\gg_* S_2$, this forces $P=0$, a contradiction. $\square$
