# 2072　同时剪掉高杠杆配对和小割，再把所有差写成少数差的有理组合

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [梯度空间](2071_matching_gradients_from_cuts_and_closed_six_step_walks.md#main) · [六步闭路](1899_a_sixth_singular_moment_bound_for_strip_incidences_with_spaced_stars.md#main) · [同时修剪](2018_unscaled_one_point_spectral_gap_and_all_prime_ultrametric_shells.md#main) · [有限核验](../experiments/handbook_20261223/matching_gradients_cuts_and_leverages.py) · [English proof](#english)

<a id="main"></a>

## 1　同一行的非零子式可以差多少

在 [2071](2071_matching_gradients_from_cuts_and_closed_six_step_walks.md#main) 的点行图及行内配对上，设 $T\to\infty$，每侧至多 $T^{3+o(1)}$ 个顶点，最大度至多 $T^{1+o(1)}$，配对共 $T^{4+o(1)}$ 个，原关联图六步闭游走至多 $T^{6+o(1)}$ 条。在每行给一个实矩阵 $C_i$，其行以该行的配对 $E_i$ 为下标，列数至多 $r=T^{o(1)}$。在删减配对时总是限制矩阵行，取 $V_i=\operatorname{im} C_i$。

对每个 $i$、任一组相同的列，考察等阶方子式中非零者的绝对值，定义 $L$ 为所有这些组内最大值与最小值之比的对数的最大值，空组或无非零值的组取零。假设
$$
                              1+L=T^{o(1)}.                         \tag{1}
$$

**定理。** 可只删 $o(|E|)$ 个配对，同时达到 [2071 式 (3)](2071_matching_gradients_from_cuts_and_closed_six_step_walks.md#near) 的分量割界 $h\ge T^{1-o(1)}$ 和杠杆值界 $\lambda\le T^{-1+o(1)}$。故余下配对的梯度空间 $\mathcal Z$ 维数至多 $T^{o(1)}$。这里仍用原来的 $C_i$ 按余项限制，不另选系数。

**证明。** 设 $\epsilon_T\downarrow0$ 充分缓慢。以 $h=T^{1-\epsilon_T},\ \lambda_*=T^{-1+\epsilon_T}$ 为门槛，交替执行任何可用的操作。

* 若某非平凡点分量内有一侧 $S$ 至多占半数、跨边少于 $h|S|$ 的割，删掉这些跨边。
* 若当前有配对的杠杆值超过 $\lambda_*$，删掉它。

割按小侧各点付费。每个点被收费后所在分量至少减半，合计费用至多 $h|P|\log_2(2|P|)$。

固定一行。在秩保持为 $s>0$ 的一段，选取段首一组独立的 $s$ 列，记这些列随删减形成的矩阵为 $C$。在秩下降前它们一直独立，因为段首其它列是这些列的线性组合。跟踪 $\det(C^{\mathsf T}C)$。删掉行向量 $v$ 而保持秩时，它乘上
$$
                    1-v(C^{\mathsf T}C)^{-1}v^{\mathsf T}.
$$
括号中被减项正是当前杠杆值。割删去的配对也只使行列式不增。由 Cauchy–Binet，行列式是所选列上各方子式平方之和。在这一段，首尾非零行列式的对数差至多
$$
                       s\log(2+|E_i|)+2L .
$$
故因杠杆值过大且秩不降而移去的配对数至多是此量除以 $\lambda_*$。降秩至多 $r$ 次。一次割的多行删除可逐个记账。所有行的第二类总费用至多
$$
             |J|\,r\left(1+
                     \frac{r\log(2+|E|)+2L}{\lambda_*}\right).
$$
两个费用都是 $T^{4-\epsilon_T+o(1)}$ 或更小，选择 $\epsilon_T$ 使 $T^{\epsilon_T}$ 盖过输入的全部次幂亏损和对数，即总共为 $o(|E|)$。结束时用 [2071](2071_matching_gradients_from_cuts_and_closed_six_step_walks.md#main)。$\square$

<a id="conditions"></a>

**两种充分条件。**

1. 每个条目是分子、分母位长至多 $T^{o(1)}$ 的有理数。每个非零子式用至多 $r^2$ 个分母清除，下界为 $\exp(-T^{o(1)})$，上界由排列展开，得 (1)。
2. 每个配对的系数只在一列非零。同一列内非零项的最大最小模比至多 $\exp(T^{o(1)})$。每个所计非零子式都是每列一个因子的带符号积，因此 (1) 成立。这里对条目的有理位长没有限制，甚至允许实数。

<a id="cramer"></a>

## 2　保留比例后再计算位长

现在另假设系数全为有理数，分子分母各至多 $H\ge1$ 位，且 (1) 仍成立。允许 $H$ 大于 $T$ 的固定次幂。对第 1 节所留的配对，存在 $s\le T^{o(1)}$ 个指定配对 $e_1,\ldots,e_s$ 和有理数 $a_{ej}$，只取决于图、配对与系数，使每个点函数 $u$ 满足如下结论。若每行有一列任意实数 $\beta_i$ 使
$$
              |(Bu)_e-(C_i\beta_i)_e|\le\eta\quad(e\in E_i),
$$
则
$$
       \left|(Bu)_e-\sum_{j=1}^s a_{ej}(Bu)_{e_j}\right|
                        \le e^W\eta,\qquad
                  W=T^{3+o(1)}(1+H).                               \tag{2}
$$
每一式的系数 $a_{ej}$ 可共用一个正整数分母，分子和该分母的绝对值至多 $e^W$。同一批指定配对及系数适用于所有 $u$，$\beta_i$ 无需有界。

**证明。** 变量取 $u$ 和各 $\beta_i$，总数 $n\le T^{3+o(1)}$。把 $(Bu)_e-(C_i\beta_i)_e$ 的系数行组成矩阵 $D$。把 $(Bu)_e$ 的系数行记作 $L_e$。在 $\ker D$ 上全部 $L_e$ 的秩就是 $\dim\mathcal Z$，因为其联合像恰好为 $\mathcal Z$。选 $D$ 的一组行基，再用 $s$ 个 $L_{e_j}$ 补为两类行合并的行基。

每行独立清分母后，得到对数系数和 $O(rH+\log(2r))$ 的整行，$L_e$ 保持原样。用一个公共的可逆列子式表示每个 $L_e$ 为这组合并基的线性组合。由行列式展开，公共分母及各分子的对数上界为
$$
                  O(n(rH+\log(2n)+\log(2r))).
$$
分母是非零整数。各清分母的 $D$ 行作用在实际输入上至多 $\exp(O(rH))\eta$。相加并扩大 $W$ 即 (2)。即使点图有很多分量，也不为它们的平移各付一个输入。$\square$

---

<a id="english"></a>

# Trimming large leverages and sparse cuts together, then reading differences over the rationals

## 1　Variation of nonzero minors on fixed columns

Use the graph and row matchings of [2071](2071_matching_gradients_from_cuts_and_closed_six_step_walks.md#english). Let $T\to\infty$, with at most $T^{3+o(1)}$ vertices per side, maximum degree at most $T^{1+o(1)}$, $T^{4+o(1)}$ matching edges in total and at most $T^{6+o(1)}$ six-step closed walks of the original incidence graph. For each line give a real matrix $C_i$ with rows indexed by its pairs $E_i$, and at most $r=T^{o(1)}$ columns. Restrict rows when deleting pairs and use $V_i=\operatorname{im} C_i$.

For any $i$ and any fixed set of columns, consider absolute values of nonzero square minors on precisely those columns. Let $L$ be the maximum over those families of the log ratio of largest to smallest such value, with zero for empty families. Assume
$$
                              1+L=T^{o(1)}.                         \tag{1}
$$

**Theorem.** Removing only $o(|E|)$ pairs achieves both the component cut bound $h\ge T^{1-o(1)}$ and the leverage bound $\lambda\le T^{-1+o(1)}$ in Eq. (3) of [2071](2071_matching_gradients_from_cuts_and_closed_six_step_walks.md#english). The resulting gradient space $\mathcal Z$ has dimension at most $T^{o(1)}$. All coefficients are restrictions of the original $C_i$.

**Proof.** Let $\epsilon_T\downarrow0$ sufficiently slowly. With thresholds $h=T^{1-\epsilon_T},\ \lambda_*=T^{-1+\epsilon_T}$, perform either available operation.

* Within a nontrivial point component, if a set $S$ of at most half the vertices has fewer than $h|S|$ outgoing edges, delete those edges.
* Remove a pair if its current leverage exceeds $\lambda_*$.

Charge each cut to its smaller side. A charged vertex sees its component size at least halved, giving total cost at most $h|P|\log_2(2|P|)$.

On one line take a time interval during which the rank remains $s>0$. Choose $s$ independent columns at its start and denote the restricted matrix on these columns by $C$. They stay independent until the rank drops since all other columns are their linear combinations. Track $\det(C^{\mathsf T}C)$. Deleting a row $v$ while preserving rank multiplies this determinant by
$$
                 1-v(C^{\mathsf T}C)^{-1}v^{\mathsf T}.
$$
The subtracted term is the current leverage. Deletions by cuts cannot increase the determinant either. By Cauchy–Binet this determinant is the sum of squares of the full minors on the chosen columns. The change in log determinant from the start to the last nonzero value in the interval is at most
$$
                         s\log(2+|E_i|)+2L.
$$
The number of deletions by high leverage with rank preserved is therefore bounded by this quantity divided by $\lambda_*$. Rank drops at most $r$ times. A cut deleting several rows can be accounted for one row at a time. The total cost of the second operation is at most
$$
             |J|\,r\left(1+
                     \frac{r\log(2+|E|)+2L}{\lambda_*}\right).
$$
Both costs are $T^{4-\epsilon_T+o(1)}$ or smaller. Choose $\epsilon_T$ so that $T^{\epsilon_T}$ dominates all subpower losses and logarithms, giving total cost $o(|E|)$. Apply [2071](2071_matching_gradients_from_cuts_and_closed_six_step_walks.md#english) at termination. $\square$

**Two sufficient conditions.**

1. The entries are rational with numerators and denominators of at most $T^{o(1)}$ bits. Clearing at most $r^2$ denominators gives a lower bound $\exp(-T^{o(1)})$ on nonzero minors. The upper bound follows by permutation expansion.
2. Each pair has a nonzero coefficient in just one column, and the ratio of largest to smallest nonzero moduli within each column is at most $\exp(T^{o(1)})$. Each nonzero minor being compared is a signed product with one factor per column. This gives (1) without restricting rational bit lengths, even for real entries.

## 2　Bit lengths after restriction

Now also require rational coefficients with numerator and denominator bit lengths at most $H\ge1$, still assuming (1). The bit budget $H$ may exceed fixed powers of $T$. On the surviving pairs there are $s\le T^{o(1)}$ designated pairs $e_1,\ldots,e_s$ and rational numbers $a_{ej}$ depending only on the graph, pairs and coefficients, with the following property for every point function $u$. If each line admits a real vector $\beta_i$ with
$$
              |(Bu)_e-(C_i\beta_i)_e|\le\eta\quad(e\in E_i),
$$
then
$$
       \left|(Bu)_e-\sum_{j=1}^s a_{ej}(Bu)_{e_j}\right|
                       \le e^W\eta,\qquad
                 W=T^{3+o(1)}(1+H).                                \tag{2}
$$
The coefficients in each formula can share a positive integer denominator. This denominator and the numerators have moduli at most $e^W$. The same designated pairs and coefficients work for every $u$, with no bound on the $\beta_i$.

**Proof.** Use $u$ and the $\beta_i$ as variables, $n\le T^{3+o(1)}$ in total. Let $D$ have rows for $(Bu)_e-(C_i\beta_i)_e$ and let $L_e$ be the row for $(Bu)_e$. The rank of all $L_e$ restricted to $\ker D$ is exactly $\dim\mathcal Z$ because the joint image is $\mathcal Z$. Choose a row basis of $D$ and supplement it by $s$ rows $L_{e_j}$ to span both families.

Clear denominators independently in each row. This gives integer rows of log coefficient one-norm $O(rH+\log(2r))$ and leaves the $L_e$ unchanged. Use one common nonsingular column minor to express each $L_e$ in the combined basis. Permutation expansion bounds the logs of the common denominator and all numerators by
$$
                  O(n(rH+\log(2n)+\log(2r))).
$$
The denominator is a nonzero integer. Cleared rows of $D$ evaluate to at most $\exp(O(rH))\eta$ on the inputs. Summing and increasing $W$ gives (2), with no input charged for translations of the separate components. $\square$
