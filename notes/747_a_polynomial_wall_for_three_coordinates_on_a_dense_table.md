# 747　三维提升必须在同一个低次多项式上取极小值

2026-12-19 · [English proof](#english) · [小值传播](746_polynomial_values_on_expanding_tables_of_approximate_lines.md#main) · [原来的高维二分](573_only_constantly_many_small_singular_directions_under_row_spread.md#main) · [平面性](748_three_small_singular_values_for_row_interpolation.md#main)

<a id="main"></a>

## 1　能多放几个沿行仿射的坐标

沿用 746 的全部条件与可忽略量的约定，将该篇式 (1) 的指数改记为 $\alpha_0,\beta_0$。只在本篇另加一对固定指数 $0<\alpha,\beta<1$，要求对两侧任意占比 $a,b$ 的顶点集，其间的关联占比至多 $a^\alpha b^\beta+o(1)$，余项一致。两对指数可以相同。允许加性余项是为了容纳小规模的星形子图。给每个标号一个 $Z_u\in[-1,1]^d$，$d$ 固定。每行 $i$ 有以 $x$ 为参数的仿射映射 $L_i:\mathbb R\to\mathbb R^d$，所有项的 $\|Z_u-L_i(x_u)\|_\infty$ 都可忽略。**不要求存在精确共线的整体扰动。**

**定理 1。** 假设
$$
                           \alpha+(1-1/d)\beta>1.                  \tag{1}
$$
可选固定的 $D=D(d,\alpha,\beta)$，使每张充分大的表都有一个实多项式 $P$，次数至多 $D$，系数无穷范数为一，并使全体 $P(Z_u)$ 及全部单变量多项式 $P\circ L_i$ 的系数都可忽略。这里 $P$ 可随表改变。

特别地，$d=3$ 时只需 $3\alpha+2\beta>3$，对称时只需 $\alpha=\beta>3/5$。证明使用 [Guth–Katz §4 的有限多项式二分](https://arxiv.org/pdf/1011.4105#page=20)。下文把每行经过的符号类数直接代入双侧密度界。

<a id="partition"></a>

## 2　把行数和标号数分开加总

取充分大的固定 $h$，写 $T=2^h$。第 $j$ 轮用同一个非零多项式 $P_j$ 同时二分前面至多 $2^{j-1}$ 个开符号类，使每类在每个严格侧至多剩下一半。重合项可先分开再取极限，系数取无穷范数一。只需次数 $d_j$ 满足 $\binom{d+d_j}{d}>2^{j-1}$，故可取
$$
                1+\sum_{j=1}^h d_j\le C_d T^{1/d}=:R.
$$
最终开符号类有至多 $T$ 个，每类至多 $N/T$ 项。

令 $e$ 为所有 $P_j(Z_u)$ 与同行对应 $P_j(L_i(x_u))$ 之差的绝对值上界。因次数固定及点值有界，可取 $e$ 可忽略。暂删去有某个 $|P_j(Z_u)|\le e$ 的标号。在一行的所有余项，符号均由对应单变量多项式给出。若某个多项式恒零，本行无余项。否则按横序至多有 $\sum d_j$ 次变号，故一行至多遇 $R$ 类。

记第 $l$ 个类中余项的标号占比为 $a_l$，有至少一个余项在此类的行占比为 $b_l$。有 $\sum b_l\le R$。用带加性余项的密度界，始终用删前分母，余项所占关联比例至多
$$
          \sum_l a_l^\alpha b_l^\beta+o(1)
           \le T^{-\alpha}T^{1-\beta}R^\beta+o(1)
           \le C_d^\beta T^{1-\alpha-(1-1/d)\beta}+o(1)<1/2 .
$$
最后一步由 (1) 及 $h$ 的选择得到，$T$ 固定。于是至少有一个 $P_j$ 在占边至少 $1/(2h)$ 的标号上取绝对值至多 $e$ 的值。这些标号的占比至少为 $(2h)^{-1/\alpha_0}$（用无加性项的密度界）。对该多项式用 746 引理 1 即得结论。$\square$

这里只得到一个多项式。它的梯度可能接近零，且多项式的实零集未必经过任何一个给定点。下一步需直接从小值控制沿行导数。

<a id="english"></a>

## English proof

Use the hypotheses and negligible scales of 746 with exponents $\alpha_0,\beta_0$. Also assume a density bound $a^\alpha b^\beta+o(1)$ uniformly over pairs of vertex sets of fractions $a,b$, with fixed $\alpha,\beta\in(0,1)$. The exponents can coincide with the original ones. The additive error accommodates small stars. For fixed $d$ let $Z_u\in[-1,1]^d$ and suppose that on each row $i$ these vectors agree up to negligible error with an affine map $L_i(x_u)$. If $\alpha+(1-1/d)\beta>1$, there is a polynomial $P$ of degree bounded only in terms of $d,\alpha,\beta$, of coefficient sup norm one, whose values at all labels and all coefficients of all $P\circ L_i$ are negligible. The polynomial can vary with the table. No exact collinear realization is required. In dimension three the condition is $3\alpha+2\beta>3$.

Take $h$ large but fixed and put $T=2^h$. Use the [finite polynomial ham sandwich theorem in Guth–Katz §4](https://arxiv.org/pdf/1011.4105#page=20) in round $j$ to bisect all previous open sign classes simultaneously with a nonzero polynomial $P_j$ of coefficient sup norm one. Coincidences follow by perturbation and a limit. It suffices that $\binom{d+d_j}{d}>2^{j-1}$ for the degree bound $d_j$, so we can take $1+\sum_j d_j\le C_d T^{1/d}=:R$. Each final open class has at most $N/T$ labels.

Let $e$ bound the absolute differences between $P_j(Z_u)$ and $P_j(L_i(x_u))$ on incidences. Fixed degree and bounded arguments make $e$ negligible. Remove labels with some $|P_j(Z_u)|\le e$. Along a row all remaining signs are those of the corresponding univariate polynomials. An identically zero restriction leaves no surviving incidence on the row. Otherwise the row visits at most $R$ open classes by root counting. If $a_l$ is the fraction of labels remaining in class $l$ and $b_l$ the fraction of rows visiting it, then $\sum b_l\le R$. With original denominators, the remaining fraction of incidences is at most
$$
          \sum_l a_l^\alpha b_l^\beta+o(1)
          \le T^{1-\alpha-\beta} R^\beta+o(1)
          \le C_d^\beta T^{1-\alpha-(1-1/d)\beta}+o(1)<1/2
$$
by the choice of $h$. Some $P_j$ therefore has absolute value at most $e$ on labels accounting for at least $1/(2h)$ of the incidences, hence on at least a $(2h)^{-1/\alpha_0}$ fraction of labels by the bound without additive error. Apply Lemma 1 of 746. $\square$
