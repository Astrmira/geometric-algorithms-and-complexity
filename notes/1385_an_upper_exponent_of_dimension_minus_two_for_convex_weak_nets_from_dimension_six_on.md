# 1385　六维起一般凸集弱网的维数减二上界

2026-12-24 UTC · 手册第 2 问 · [七维起的原证明](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) · [English proof](#english)

<a id="main"></a>

## 1　结论

令 $R=1/\varepsilon\ge2$。对固定 $d\ge6$，任意非空有限 $\mathbb R^d$ 点表关于所有凸集的弱 $\varepsilon$ 网满足
$$
         f_d(R)\le R^{d-2}\exp\!\big(C_d\log^{a_d}(2R)\big),
     \qquad a_d=\begin{cases}2/3&d=6,7,\\1/2&d\ge8.\end{cases}        \tag{1}
$$
也适用于有限支撑的任意概率分布。六维的上界主幂从五降到四，八维在主幂六上把余项指数从 $2/3$ 降到 $1/2$。未得到匹配的下界。

沿用 1379 的定义和证明，只替换其中第 5 节末到第 10 节之间**两缺口分开且都在内部**的处理，并重新计数。下面逐项给出替换逻辑。

<a id="recovery"></a>

## 2　内部的两个缺口，总可多读出一行

令 $t=d-2,\ m=d-1$。按 [1380](1380_two_separated_gaps_and_a_product_bound_for_the_interpolation_errors.md#main) 安排 $m$ 个锚组和两批工作组，第二批再分早、晚。全维树、投影分割、曲线锚点选择与 1379 相同。设两缺口分别在 $L$ 和 $K$ 后，$L<K$，$U=L+1$，允许 $U=K$。对 $i=L,U$ 各用 1379 式 (14) 空出该曲线点，同时测试值与全部物理纯偏导至 $B$ 阶。每份只用其余 $m-1=t$ 个曲线点。另对每份固定曲线对预置 [1384 第二节](1384_two_real_parts_of_complex_projection_values_for_a_single_unknown_direction.md#dimension) 的投影值测试。它也只花参数增长指数 $t$。

在所选曲线点的锥上，删去两份异常表的标号。按 [1381](1381_removing_the_constant_part_of_an_interpolated_row_at_a_gap.md#shift) 对第一批和第二批早段各作固定数目的删组和取子序列。必要的主项指标与符号均可取成组间相同。[1382](1382_extracting_a_row_by_higher_physical_derivatives_when_the_two_scales_go_in_opposite_directions.md#apply) 的偏导与比较法只需再删固定数目的组。

- 若第一批每个剩余标号都满足某份读数判据，在每组取最多的一种，再取同种的组，已在任意预定数目的组、每组固定正比例标号上读出一行。第二批早段亦同。
- 否则两批各取一个同时不满足任何读数判据的标号。对 $i=L,U$，第一批展开的所有含第一变量的项均小，第二批展开的所有含第二变量的项均小。由 [误差乘积界](1380_two_separated_gaps_and_a_product_bound_for_the_interpolation_errors.md#product)、[复投影双盒引理](1383_a_complex_projection_value_for_two_translated_boxes_with_opposite_polynomial_dependence.md#main)、[共同投影方向](1384_two_real_parts_of_complex_projection_values_for_a_single_unknown_direction.md#main)，在第二批晚段得到一个预置测试可读出 $h$。只需再删**一份**实际锥的异常表，在最大项指标上取同色子表。

因此总能得到一行读数。两份偏导锥与一份实部约束锥的例外递归是相加的。它们的选择只在局部读法中相乘。读数比较因子只依赖 $m,B$，所有删组数、颜色数都在选组长度之前有界。先定全维分割的基数及次数 $B$，再定分离倍率、常数组数和保留比例，最后定树深、投影递归及异常表递归的门槛常数。未让非常小的保留比例反过来改变 $B$。

## 3　标号计数与递归

相邻的两行缺失仍由 1379 第 6–9 节读出一行。在已读出一行的情形，1379 第 10–11 节只用至多 $1+\lceil d/2\rceil$ 个标号。

若原先两缺口分开且至少一个在首末端，可直接用两个缺口的版本。当 $d$ 为奇数时，原代价 $2+\lfloor d/2\rfloor$ 已等于 $1+\lceil d/2\rceil$。若 $d$ 偶，则 $d-1$ 个可见行中的一个指定单项在端点。两个指定行不同时，余下 $d-3$ 行分至多两段，配对后至多 $(d-2)/2$ 个标号。两个指定行相同时，余下 $d-2$ 行连成一段，正好可配成 $(d-2)/2$ 对。加两个指定标号，两种都不超过 $1+d/2$。

于是统一标号数上限为
$$
                  b_1=1+\lceil d/2\rceil\le t.
$$
六、七维取等号，八维起严格。1379 式 (6) 的两份严格余量只需 $d>4$。该篇第 12 节所有递归的子问题数量和比值上界保持原式，允许只依赖维数的常数改变。把式 (28) 的 $b_0$ 换为 $b_1$，取 (1) 的 $a_d$，原凹性估计和有限点表、实权重转移逐字适用。$\square$

<a id="english"></a>

## English proof

For each fixed $d\ge6$ the weak $1/R$-net size for all convex sets on arbitrary finite lists in $\mathbb R^d$ is at most the right side of (1). Here $a_d=2/3$ in dimensions six and seven, and $a_d=1/2$ in dimensions eight and higher. The result extends to finitely supported probability measures. The tight order remains open.

Use 1379 with $m=d-1$, $t=d-2$. Replace only the treatment of two distinct internal gaps and the arity count. For gaps after visible indices $L<K$ take the anchor groups and two working batches of 1380, reserving a late part of the second batch. Use the omitted tests (14) of 1379 at $i=L,U=L+1$, including all physical pure partial derivatives up to the fixed degree bound $B$. Each test family uses $m-1=t$ curve parameters. For each pair of curves also preselect the real-part tests of 1384, which have the same function growth exponent.

Remove the two actual omitted-test exception lists. Apply the group deletions and finite choices of 1381 and 1382 on the first batch and the early second batch. If every remaining label of one batch admits a reading, retain the most frequent choice of test, row, powers and summand indices per group, then groups with a common choice. This gives as many groups as required with a fixed fraction of $k$ labels per group and a common reading. Otherwise take one label from each of those two batches admitting no reading. At each of $i=L,U$ every monomial involving the first variable is small in the first expansion and every monomial involving the second variable is small in the second. Apply the product estimate of 1380, the box lemma of 1383 and the common projection construction of 1384. The late second batch then admits a reading of $h$ after removal of a single further exception list and a bounded selection of summand indices. Counts of the separate exception lists add, and only local formulas use products. All comparison factors are bounded in terms of $m,B$, allowing the same order of constants as in 1379.

Consecutive gaps still use Sections 6–9 of 1379. Once one row has been recovered, at most $1+\lceil d/2\rceil$ marks suffice by Sections 10–11 there. If the two gaps are isolated and at least one is external, the original bound $2+\lfloor d/2\rfloor$ suffices for odd $d$. For even $d$ one required singleton is an endpoint among the $d-1$ visible rows. Two distinct required rows leave $d-3$ rows in at most two runs and hence at most $(d-2)/2$ further marks after pairing. Coincident requirements leave one run of $d-2$ rows which can all be paired. Adding the two required marks gives at most $1+d/2$.

Thus $b_1=1+\lceil d/2\rceil\le t$ throughout, strictly for $d\ge8$. The strict margins in (6) of 1379 require only $d>4$. All recursive counts and child ratios in Section 12 there remain valid with modified fixed constants. Replace $b_0$ in (28) by $b_1$, choose $a_d$ as in (1), and apply the same concavity estimate and transfer to arbitrary lists and weights. $\square$
