# 2023　四维与五维一般凸集弱网的单对数上界

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [维数减一](1265_full_proof_of_a_dimension_minus_one_upper_exponent_for_weak_epsilon_nets.md#main) · [全维和投影分割](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) · [梯度列](1986_derivatives_at_the_first_endpoint_as_anchor_equations.md#representatives) · [链分解](1987_at_most_two_chains_of_projection_rows_after_omitting_three_coordinates.md#parameter) · [有限核验](../experiments/handbook_20261223/codimension_two_single_log_and_dimension_twenty_six.py) · [English proof](#english)

<a id="main"></a>

## 1　结果

设 $R=1/\varepsilon\ge2$，$f_d(R)$ 是对任意有限支撑概率，命中所有质量至少 $1/R$ 的凸集所需的最坏弱网大小。则
$$
                 f_4(R)\le C_4R^3\log(2R),\qquad
                 f_5(R)\le C_5R^4\log(2R).                          \tag{1}
$$
在这两维，[1265](1265_full_proof_of_a_dimension_minus_one_upper_exponent_for_weak_epsilon_nets.md#main) 给出的 $R^{d-1}$ 以外的因子是 $\exp(C_d\sqrt{\log(2R)})$。这里用余维二投影，先处理两条未读行，最后才数标记。

<a id="proof"></a>

## 2　两行的相对位置可以任意

取 $P=d-1,\ k=2,\ t=d-2,\ m=t+1$。先在一般位置的工作表上，令标号总数为 $n$，门槛为 $K$，$R=n/K$。使用 [1978 第 2 节](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#select) 的抽取及两端测试，**暂不做其中第 3 节的局部命中**。用 $t$ 维投影上的 $m$ 个齐次坐标对准 $d+1$ 行中的 $m$ 行。全维路径、投影和标号端的费用只要求
$$
                         P>\max\{d/2,t,2k-3\}.
$$
具体地，$d=4,5$ 的全维分割指数 $\beta$ 分别取 $7/12,2/3$，均严格位于 $(1-2/d,1-1/P)$。这一步无需 $P>k+\lfloor(t+2)/2\rfloor$，后一个数用来支付未经下述处理的孤立缺口。

至多还剩两行。若两行 $g,h$ 都未读出，则两端检验处于 [1977 第 2 节](1977_two_coordinate_lines_at_the_second_endpoint_save_three_parameters.md#corner) 的比值分支。在长组序列上有 [1986 式 (1)](1986_derivatives_at_the_first_endpoint_as_anchor_equations.md#main)。按 [1987 第 2、3 节](1987_at_most_two_chains_of_projection_rows_after_omitting_three_coordinates.md#sorting) 比较
$$
                        1,\quad U_i/g,\quad U_i/h\qquad (1\le i\le m).
$$
在 $g$ 先于 $h$ 的次序下，配对只能从下标 $i$ 指向较大的 $j$，故有至少一条链。若链数为 $c_{\rm ch}$，保留一种的全部 $m$ 列和另一种的 $c_{\rm ch}$ 个未配对列，连同常数列已有强分离次序。临时交换两种只改变保留的列。因 $e=k-2=0$，按 [1986 第 2 节](1986_derivatives_at_the_first_endpoint_as_anchor_equations.md#representatives) 选锚和恢复占优行所需的公共实参数数目为
$$
                     2e+m-c_{\rm ch}\le m-1=t<P .
$$
这里用的是 1987 的选列论证，未用该篇把全部费用合并后的严格指数假设。占优行一旦读到，乘除同一标号的比值还可得到另一行。若一开始有一条已由别的长度分支读到，则不要求进一步恢复第二条。以上没有使用 $g,h$ 相邻。

现在最多一处缺口。无缺口时用 [1387](1387_adjacent_blocks_need_only_ratios_between_two_visible_row_growth_rates.md#main) 的相邻分块，至多 $\lceil(d+1)/2\rceil$ 个标记。一处缺口时用 [1972](1972_inserting_a_nonlinear_reading_between_consecutive_unread_rows.md#sum)，不插入新行，标记数至多
$$
                     1+\lfloor(d+1)/2\rfloor=P\quad(d=4,5).
$$
因此局部有界顶点数凸包的强网合计 $O_d(R^P\log(2R))$。

## 3　递归费用与小比值

先定全维基数、次数界及所需组数、分离倍率、保留比例，再增大全维树深度。全维费用比的底数为 $C_db^{d-dP(1-\beta)}$，$b$ 充分大时小于一。依次选择投影分割、参数锥和一维排序的分辨率。对每批分辨率 $v$，子表个数至多 $C v^a\log^C(2v)$，子比值至多 $C'R/v$，其中 $a\le t<P$。常数可以依赖以前各批的选择。故可令全部子比值 $R_j\le R/2$ 且 $\sum R_j^P\le R^P/2$，所有分辨率只依赖维数。单位数与比较倍数先定，选定测试或表内位置所损的固定比例按 [1978 第 2 节](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#select) 和 [1987 第 4 节](1987_at_most_two_chains_of_projection_rows_after_omitting_three_coordinates.md#conclusion) 安排。

工作表太小或门槛有界时直接取全部输入。对 $1\le R\le R_0(d)$ 用固定比例的经典弱网界，尤其 $1\le R_j<2$ 也只需维数常数个点。一般中心点只保证每个过它的闭半空间质量至少 $1/(d+1)$，不能据此推出一个点命中所有质量超过一半的凸集。取充分大的归纳常数，递归项至多占 $C_d R^P\log(2R)$ 的一半，其余足以支付局部项。最后按 [1379 第 12 节](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) 的有限凸包空交保持论证回到任意有限支撑概率。$\square$

---

<a id="english"></a>

# Single-logarithm upper bounds for weak nets in dimensions four and five

For every finitely supported probability distribution and $R=1/\varepsilon\ge2$, the worst-case weak net sizes satisfy (1).

**Proof.** Use $P=d-1$, $k=2$, $t=d-2$, $m=t+1$. On a general-position list apply the extraction and endpoint tests of [1978, Section 2](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#select), deferring local piercing. The full-dimensional, projected and endpoint costs require $P>\max(d/2,t,2k-3)$. Take $\beta=7/12$ in dimension four and $2/3$ in dimension five, strictly between $1-2/d$ and $1-1/P$. The extra exponent for marking all isolated gaps in the combined statement of 1978 is not used at this stage.

The projected rows cover $m$ of the $d+1$ rows. If both remaining rows are unread, the ratio branch of [1977](1977_two_coordinate_lines_at_the_second_endpoint_save_three_parameters.md#corner) gives the hypotheses of [1986](1986_derivatives_at_the_first_endpoint_as_anchor_equations.md#main). Compare $1,U_i/g,U_i/h$ as in [1987, Sections 2 and 3](1987_at_most_two_chains_of_projection_rows_after_omitting_three_coordinates.md#sorting). The matching goes from smaller to larger indices in the original order, so the number of chains $c_{\rm ch}$ is at least one. Retain all columns of one kind and the unmatched columns of the other, interchanging kinds if required by the physical derivative. The separated-column argument of [1986](1986_derivatives_at_the_first_endpoint_as_anchor_equations.md#representatives) uses $2e+m-c_{\rm ch}\le m-1=t<P$ parameters since $e=0$. This uses the column argument before the final marking cost in 1987. It reads the dominant row for arbitrary positions of the two gaps. The ratio then also gives the other row. When a length branch already read one row we only need that one.

With no gap, [1387](1387_adjacent_blocks_need_only_ratios_between_two_visible_row_growth_rates.md#main) uses at most $\lceil(d+1)/2\rceil$ marks. With one gap, [1972](1972_inserting_a_nonlinear_reading_between_consecutive_unread_rows.md#sum) uses at most $1+\lfloor(d+1)/2\rfloor=P$ marks in these two dimensions. Bounded-VC strong nets on the marked lists therefore cost $O_d(R^P\log(2R))$ locally.

Fix the full-dimensional base and degree bounds, group requirements and retained fractions before the tree depth. The base of the leaf cost ratio is $C_db^{d-dP(1-\beta)}<1$ for sufficiently large $b$. Take subsequent resolutions successively large. At each resolution $v$ there are at most $C v^a\log^C(2v)$ sublists of ratios at most $C'R/v$, with $a\le t<P$ and constants allowed to depend on earlier stages. Thus $R_j\le R/2$ and $\sum R_j^P\le R^P/2$. Use the selection order of [1978](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#select) and [1987](1987_at_most_two_chains_of_projection_rows_after_omitting_three_coordinates.md#conclusion) to distinguish common units from label-specific entries.

Use all inputs at bounded threshold or bounded list size. A classical constant-fraction weak net handles bounded ratios, including $1\le R_j<2$. A single centerpoint is not guaranteed to meet all convex sets of mass above one half. Induction absorbs the local term by enlarging the constant. The finite empty-intersection transfer of [1379, Section 12](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) gives the result for arbitrary finitely supported measures. $\square$
