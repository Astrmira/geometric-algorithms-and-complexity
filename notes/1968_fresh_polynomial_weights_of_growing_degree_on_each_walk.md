# 1968　逐路重选一组多项式权，权的次数也可增长

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [固定维消元](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) · [逐旗改变](1955_changing_the_polynomial_on_every_flag_with_arbitrary_vertex_potentials.md#main) · [开链](1966_maximum_differential_rank_on_open_chains_and_a_six_step_margin.md#main) · [固定端点](1967_joint_polynomial_tests_for_fixed_ends_within_fourteen_steps_of_dimension.md#main) · [有限核验](../experiments/handbook_20261223/open_chain_ranks_dual_boundaries_and_variable_weights.py) · [English proof](#english)

<a id="main"></a>

## 1　长度由这次要检验的数目决定

假设一般平面弱网主幂为 $3/2$，用 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的固定早段。固定整数 $r\ge1$、$a,b_0\ge0$ 和步数 $l$。给定
$$
               D\ge2,\quad H\ge1,\quad M=H+\log(2m),\quad
                              K=\exp(MD^a).
$$
每条游走先选一组至多 $b_0$ 个实数 $\theta$，再选择 $r$ 个权和一个检验式
$$
                 f_1(\theta;x,s,b),\ldots,f_r(\theta;x,s,b),
                    \qquad P(\theta;Y_1,\ldots,Y_r).
$$
每个都是总次数至多 $D$、系数绝对值和至多 $e^H$ 的整系数多项式。以下条件在代入 $\theta$ 后检查。

* 每个权的系数模至多 $K$。
* 按列并排写出 [1939](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#main) 的 $\mathcal D f_j=(X^2Yf_j,Y^2Xf_j)$ 的单项式系数，两个分量分开编号。这张矩阵有一个 $r$ 阶子式的绝对值至少 $1/K$。可以每路另选子式。

记 $V$ 为这次所选 $r$ 个权的交错和。**定理。** 有 $C,\sigma>0$，使对充分大的 $m$，$D\le m^\sigma$、$B=D^CM\le L$ 时，允许从至多 $m^\sigma$ 组实参数中选择，满足
$$
                  P\ne0,\qquad |P(V)|\le e^{-B}\|P\|_\infty          \tag{1}
$$
的游走数有如下上界。

| 计数范围 | 固定长度条件 | 上界 |
|---|---|---|
| 全图闭游走，参数表全图共用 | 偶数 $l\ge 2\lfloor r/2\rfloor+6$，且 $l\ge8$ | $m^{l-\sigma}$ |
| 任意一对指定起止标号，参数表可逐对给出 | $l\ge 2\lfloor r/2\rfloor+14$ | $m^{l-3-\sigma}$ |

特别地，即使给定的次数很大，逐路只选两个或三个独立的权，在八步闭游走上也可联合检验。无实参数时只要 $r$ 个整系数权模点函数加行函数线性无关，子式条件自动成立，非零整数子式的模至少一。固定的是 $r$，没有声称一次能检验增长次数下的全部基。每个权在一条游走内共用，各路选择可以不同。这与 [1955](1955_changing_the_polynomial_on_every_flag_with_arbitrary_vertex_potentials.md#main) 中每面旗改变多项式、而全图给定两端势的设置不同。

<a id="uniform"></a>

## 2　将定性开像变成统一系数下界

**证明。** 两种情况用同一段消元。闭路用 [1959](1959_all_point_coordinates_on_closed_walks_from_eight_steps.md#main) 的全部点坐标 $Z$。定端情况先只用 [1967 第 2 节](1967_joint_polynomial_tests_for_fixed_ends_within_fourteen_steps_of_dimension.md#middle) 中 $n=\lfloor r/2\rfloor+4$、中段长 $2n$ 的 $Z$。允许定端情形有界盒中的任意两端，行侧可先作对偶。把精确重建后按 $r$ 个权求和的映射记为 $\Phi(Z)$。另允许加平移 $c\in\mathbb R^r$，满足 $\|c\|_\infty\le K^{c_1}$，其中 $c_1$ 为充分大的固定常数，闭路取零。

给每个固定 $m,D,H$ 及每份代参后的权，微分子式条件保证权空间在 [1965](1965_rank_at_one_vertex_of_a_triangle_as_the_neighbor_varies.md#main) 的商中有维数 $r$。由 [1966](1966_maximum_differential_rank_on_open_chains_and_a_six_step_margin.md#main) 和 1967，$\Phi$ 的像含开集。这只是一份有限多项式的秩定理，未对增长次数使用任何渐近一致性。所有除法来自次数固定的几何重建。取其公共分母 $Q$，令 $N=Q^{D^2}P(\Phi+c)$。这里将重建到旗坐标的全部分母预先收入 $Q$，必要时取固定幂，故 $N$ 是多项式。

**断言。** 对两种重建，有固定的 $c_2$ 使
$$
                            \|N\|_\infty
                \ge e^{-MD^{c_2}}\|P\|_\infty .                    \tag{2}
$$

先将 $K$ 放宽为 $\Lambda=2^{\lceil2MD^a\rceil}$，将相应的下界放宽为 $1/\Lambda$。对每个固定的预算，即使权的实系数在这个闭有界范围内任取，只要仍满足放宽的子式条件，$N$ 对非零 $P$ 就非零。事实上，$\Phi+c$ 在无极点处有开像。对 $\|P\|_\infty=1$ 的多项式、上述权系数、端点和允许的平移同时取紧集，$\|N\|_\infty$ 连续且处处正。因此这个固定预算的下确界为正。若没有合格权则无事可证。

现在**固定代入前的整式**，在下列存在条件里只让 $\theta$、两端坐标和 $c$ 变化，加一个正数变量 $z$。要求所有放宽条件成立，端点在固定闭有理盒里，$P\ne0$ 且
$$
                              \|N\|_\infty\le z\|P\|_\infty .
$$
未知数个数与 $D$ 无关。系数不是新的未知数。先逐项展开，每个关于 $Z$ 的系数都是上述固定个未知数的整式。次数至多 $D^{O(1)}$，对数系数和至多 $MD^{O(1)}$。确实，重建的分子分母次数固定，最多嵌套两次次数 $D$ 的代入，$\mathcal D$ 只微分三次。清除 $\Lambda$ 的分母及取固定阶子式都在此预算内。范数比较可枚举最大项及符号，式子个数不计入。若存在 $0<z\le e^{-MD^{c_2}}$ 满足条件，取足够大固定 $c_2$ 后，[1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) 允许 $z$ 任意趋零，与上段紧性矛盾。断言得证。

<a id="counts"></a>

## 3　两种计数

取 $C\to\infty,\sigma\downarrow0$ 的反例列。$D=m^{o(1)}$，$B$ 合格。除由相应坐标一次式排除的零分母外，重建的坐标误差至多 $m^{O_l(1)}\tau$。因权系数和输入范围的上界，在代入 $P$ 及清分母后，结合 (2)，(1) 给
$$
       |N(Z)|/\|N\|_\infty
                  \le\exp(MD^{O(1)})(e^{-B}+\tau).
$$
这里有界几何量的 $D$ 次幂、平移以及分母的 $D^2$ 次幂都只进入 $MD^{O(1)}$。系数范数极小的 $P$ 可先归一化再估计。闭路直接违反 1959。

定端情况按 [1967 第 3 节](1967_joint_polynomial_tests_for_fixed_ends_within_fourteen_steps_of_dimension.md#remove) 在中段两端各留至少三步。固定一对前后缀后，平移 $c$ 是这两段对所选权的交错和。它可随中段的整式选择变化，**不能**把每个不同的 $c$ 各放一组。实际加入每组的是这对前后缀的所有旗坐标和中段端点坐标，共固定个实数。用当次的整式在这些输入上算出 $c$，仍在短预算内，其大小也满足第 2 节的界。于是 1961 对中段的例外端点与所选表无关，其余中段有固定幂节省。前后缀撞入例外端点仍按 1967 的平方和估计计数。相加得到与反例的矛盾。$\square$

---

<a id="english"></a>

# Choosing a fresh family of polynomial weights per walk with growing degree

Assume exponent $3/2$ on the fixed early graph of [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#english). Fix integers $r\ge1$, $a,b_0\ge0$ and length $l$. For $D\ge2,H\ge1$ put $M=H+\log(2m)$ and $K=\exp(MD^a)$. Each walk chooses a group $\theta$ of at most $b_0$ real parameters and integer polynomials $f_1(\theta;x,s,b),\ldots,f_r(\theta;x,s,b),P(\theta;Y_1,\ldots,Y_r)$ of total degree at most $D$ and coefficient sum at most $e^H$ each. After substitution require weight coefficients of modulus at most $K$. Write the coefficients of the two components of $\mathcal D f_j=(X^2Y f_j,Y^2X f_j)$ in separate slots of column $j$. Require some order $r$ minor of modulus at least $1/K$, allowed to vary per walk.

**Theorem.** There exist $C,\sigma>0$ such that for sufficiently large $m$, $D\le m^\sigma,B=D^CM\le L$, choosing from at most $m^\sigma$ groups, the alternating sums $V$ of these $r$ weights satisfy the following tests for $P\ne0,\ |P(V)|\le e^{-B}\|P\|_\infty$ after substitution.

* Among all closed walks of even length $l\ge\max(8,2\lfloor r/2\rfloor+6)$ with a common list, at most $m^{l-\sigma}$ pass.
* For every prescribed pair of ends and its own list, at most $m^{l-3-\sigma}$ walks pass for $l\ge2\lfloor r/2\rfloor+14$.

Thus two or three independent weights of potentially large degree are jointly tested on eight-step closed walks. For integer weights without real parameters, independence modulo point-plus-row functions already implies the minor bound. The number $r$ is fixed. A weight is used throughout its own walk. The setting of [1955](1955_changing_the_polynomial_on_every_flag_with_arbitrary_vertex_potentials.md#english) instead changes polynomials per flag in a test with common vertex potentials.

**Proof.** Use all point coordinates $Z$ of [1959](1959_all_point_coordinates_on_closed_walks_from_eight_steps.md#english) for closed walks. For prescribed ends first use the middle segment of [1967](1967_joint_polynomial_tests_for_fixed_ends_within_fourteen_steps_of_dimension.md#english) of length $2n$, $n=\lfloor r/2\rfloor+4$, and its entries $Z$. Allow arbitrary endpoints in a fixed closed rational box, using duality on the row side. Write $\Phi(Z)$ for the sums after exact reconstruction. In the middle-segment case allow translations $c$ with $\|c\|_\infty\le K^{c_1}$ for a sufficiently large fixed $c_1$. Otherwise take zero.

For each fixed budget and choice of specialized weights the minor condition gives quotient dimension $r$ by [1939](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#english). By [1966](1966_maximum_differential_rank_on_open_chains_and_a_six_step_margin.md#english) and 1967 the image of $\Phi$ contains an open set. This uses only finite-dimensional rank for each choice. Take a common denominator $Q$ for the fixed-degree rational reconstruction of all flag coordinates, increasing by a fixed power as necessary. Then $N=Q^{D^2}P(\Phi+c)$ is polynomial. We claim
$$
                         \|N\|_\infty\ge e^{-MD^{c_2}}\|P\|_\infty
$$
for some fixed $c_2$.

Relax $K$ to $\Lambda=2^{\lceil2MD^a\rceil}$ and the lower minor bound to $1/\Lambda$. For this fixed budget allow arbitrary real weight coefficients subject to the relaxed closed bounds. With $\|P\|_\infty=1$, the allowed coefficient arrays, endpoints and translations form a compact set. On it $\|N\|_\infty$ is continuous and positive by the open image off the poles. Thus it has a positive lower bound whenever the set is nonempty.

Now fix the integer polynomials before substitution. In an existential formula vary only $\theta$, endpoints and $c$, and take a positive free variable $z$. Require the relaxed conditions, endpoint box, $P\ne0$ and $\|N\|_\infty\le z\|P\|_\infty$. The number of variables is independent of $D$. Coefficients are computed expressions, not variables. Expanding in $Z$ gives integer polynomial conditions of degree $D^{O(1)}$ and log coefficient sum at most $MD^{O(1)}$ in those variables. Reconstruction degrees are fixed, there are two nested degree $D$ substitutions and only three differentiations. Clearing denominators in the bounds and fixed-order minors preserves this budget. Norm comparisons enumerate maximal terms and signs. If a positive $z\le e^{-MD^{c_2}}$ worked, for sufficiently large fixed $c_2$ [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#english) would give arbitrarily small positive $z$, contradicting compactness. This proves the claim.

Along counterexamples $C\to\infty,\sigma\downarrow0$, $D=m^{o(1)}$ and $B$ is admissible. Outside the linear zero-denominator exceptions the reconstruction error is at most $m^{O_l(1)}\tau$. The coefficient estimates, after normalizing the specialized $P$, give
$$
             |N(Z)|/\|N\|_\infty\le\exp(MD^{O(1)})(e^{-B}+\tau).
$$
This contradicts 1959 for closed walks. For prescribed ends leave at least three steps on each side as in 1967. After fixing a prefix-suffix pair, its translation may still depend on the polynomials chosen for each walk. Append the actual flag coordinates of the two outer segments and the middle endpoints to each group. Compute the translation with the chosen polynomials at those inputs, within the short budget and the magnitude bound above. This avoids a separate parameter group per translation. The middle exclusions from [1961](1961_recovering_all_free_coordinates_of_long_walks_with_fixed_ends.md#english) are independent of the list. Count the remaining middle segments by that result and exceptional outer segments by the square sum in 1967, a contradiction. $\square$
