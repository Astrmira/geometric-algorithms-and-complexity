# 1997　曲率权重和原坐标顺序不一致时如何布置锚点

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [乘积计数](1996_a_dimension_bound_for_products_from_the_curvature.md#main) · [排序](1987_at_most_two_chains_of_projection_rows_after_omitting_three_coordinates.md#sorting) · [行列式替换](1985_recovering_a_scale_by_separated_columns_of_the_gradient_matrix.md#minor) · [有限核验](../experiments/handbook_20261223/curvature_products_and_anchor_budgets.py) · [English proof](#english)

<a id="main"></a>

## 1　要同时控制的两个量

沿用 [1995](1995_two_basis_choices_for_second_variations_of_anchor_equations.md#main)、[1996](1996_a_dimension_bound_for_products_from_the_curvature.md#main)。$m$ 个投影坐标按原来顺序分为左、右两段，$U_i/h$ 在左段随组强递减，在右段强递增。组数及分离倍率预先取充分大。设 $D$ 为正整数。

**定理。** 若
$$
                              m\ge 9D-4,                            \tag{1}
$$
可用一组下标 $T\subseteq[m]$，为各 $i\in T$ 选一个锚点 $a_i$。锚点依下标顺序，工作组在同一个空隙内，可以预留任意给定固定个。令 $T_0$ 是 $T$ 中在左段且锚点早于工作组，或在右段且锚点晚于工作组的下标，记 $q=|T|,\ q_0=|T_0|$。有
$$
                             m-2q+q_0\ge D .                        \tag{2}
$$
在所有工作标号上同时有以下两个估计。

* 在 [1995 式 (2)](1995_two_basis_choices_for_second_variations_of_anchor_equations.md#main) 的 $\mathcal K$ 中附加 $X_1 a_i=0$，$i\in T$，其中 $X_1$ 表第一行。则
$$
                                J|X_1 a|\lesssim\gamma .            \tag{3}
$$
* 用 $T_0$ 的各行 $U_i$ 插值，令
$$
             U_i(a)=\sum_{j\in T_0}\lambda_j(a) U_i(a_j)
                                         \qquad(i\in T_0).
$$
该方阵可逆，且
$$
                     \sum_{j\in T_0}|\lambda_j(a)|h_j\lesssim h .   \tag{4}
$$

可以只从投影代表中取锚点。在锚点处使用满足 [1995 式 (1)](1995_two_basis_choices_for_second_variations_of_anchor_equations.md#main) 的某个测试和见证 $g_i,h_i,b_i$。见证不进入预选数据。两项估计的常数均不依赖 $\delta$、表长及分割尺度。

<a id="weight"></a>

## 2　有一列可以只作有界倍数的比较

先证一条加权插值事实。给一组下标 $T$，锚点依序各一行数据，在其中插入一行工作数据。各行给正权 $w$。对 $i\in T$ 给一列 $P_i$，模在固定倍数内是 $c_i U_i$，$c_i>0$ 固定。设对锚点排在工作行之前的每一列，$wU_i$ 从任一早行到晚行至多增加固定倍数。对排在工作行之后的列，$wU_i$ 至多下降固定倍数。则对任意 $f\in\operatorname{span}\{P_i:i\in T\}$，
$$
               w(a)|f(a)|\lesssim\max_{j\in T}w(a_j)|f(a_j)|.       \tag{5}
$$
空集时按零解释。

确实，考虑各行乘以 $w$ 的评价矩阵。先只用锚点行，列按下标排列。每次消去逆序后乘积的模都有充分大倍率增长，所以其行列式模至少为对角积模的一半。用工作行替换任一锚点行。为比较乘积，补回被替换的行，给它分配新插入的常数列一，列位置和工作行位置相同。在完整方阵的排列中消去相邻逆序。只涉及原列的交换使乘积模增大，涉及常数列的交换由假设至多带来一个固定倍数的损失。交换数只依赖 $m$。最终对角积仍是原锚点矩阵的对角积。故替换行列式模至多为原行列式模的固定倍数。由 Cramer 法则即得 (5)。同一证明在 $T_0$ 上以 $w=1/h,\ P_i=U_i$ 应用，给出 (4)，包括每个插值系数的界。

<a id="choice"></a>

## 3　按两个分界选取锚点

$J=0$ 时取空集即可。否则，用 [1987 第 2 节](1987_at_most_two_chains_of_projection_rows_after_omitting_three_coordinates.md#sorting) 按固定倍数比较各个 $JU_i$ 与常数一。可安排成先递减后递增，中间至多一项在固定倍数区间内。因为相邻比 $U_{i+1}/U_i$ 已按远大于这些固定倍数的倍率递增。中间项可以划到任一侧。称所得分界为新分界。各列的自比常数只需取固定值，例如以十为排序门槛。$U_i$ 的原分离倍率可更大。

记 $S$ 为 1996 的集合，$s=|S|$。原左右分界与新分界之间属于 $S$ 的指标数为 $l$。若有必要同时反转下标及组的次序，使这 $l$ 项都在原左段而在新分界之后。反序不影响 (3)、(4) 的要求，以下只在选点和计数时使用。记原左、右段长度分别为 $L_0,R_0$，右段中有 $r$ 项在 $S$ 内。

**第一种安排。** 若 $A=m-s-l\ge D$，取 $T=S$，工作组放在新分界。此时 $q=s,\ q_0=s-l$，故 (2) 成立。任取 $X\in\mathcal K$，写 $X_1=\sum_i t_iP_i$，$|t_i|\lesssim1$。$S$ 外各项乘 $J$ 后在锚点及工作标号上均为 $O(\gamma)$。在锚点上 $X_1 a_j=0$，故 $S$ 内各项的和乘 $J$ 也是 $O(\gamma)$。取 $w=J$ 对此和用 (5) 即得 (3)。

**第二种安排。** 设 $A<D$。由 $3s\le2m+1$ 和 (1) 知 $l>0$。在 [1996 式 (2)](1996_a_dimension_bound_for_products_from_the_curvature.md#main) 取新分界以后的全部 $S$ 下标，共 $l+r$ 个。置 $B=R_0-r$。于是
$$
 \begin{split}
               L_0+2(l+r)-1&\le 2m-s,\\
                      2A+B&\ge m-s-1+r\ge(m-4)/3 .
 \end{split}
$$
由 $A\le D-1$ 及 (1) 得 $B\ge D$，最后使用了整数取整。取 $T$ 为原左段全体及原右段中属于 $S$ 的项。工作组放在原分界，则 $T_0=T$ 且 $m-q=B$，仍有 (2)。

固定一个工作标号 $a$。取 $u=L_0+1$，原右段非空。给锚点及工作标号如下权重
$$
    w(x)=
    \begin{cases}
          J(a)U_u(a)/U_u(x),&x\text{ 是早锚点},\\
          J(x),&x=a\text{ 或 }x\text{ 是晚锚点}.
    \end{cases}                                                     \tag{6}
$$
对各原左段列，从早锚点至工作行，$wU_i$ 按 $U_i/U_u$ 递减。对各原右段列，这个比值不减。**从工作行至晚锚点，原左段中可能有些 $JU_i$ 递增。** 下节说明 (5) 对这种情形所需的准确比较范围。

<a id="one-sided"></a>

## 4　替换一行时只有一段会移动

对 (5) 有以下弱化。对工作行以前的列只须比较早锚点到工作行这一侧，对工作行以后的列只须比较工作行到晚锚点这一侧。事实上在补回被换掉的行和常数列以后，先保持常数列在该行，把其余各列在其余各行上按序排好。只交换原列，乘积模不会减小，因为任意两行的 $w$ 在比较时约去。再把常数列移到工作行。若被换掉的是早锚点，它只与工作行以前的列交换，且只在早锚点到工作行之间移动。若是晚锚点则反过来。因此单侧比较即足够。

在 (6) 上，原右段全在新分界以后，故 $wU_i$ 在工作行到晚锚点这一侧至多下降固定倍数。结合第 3 节的早侧比较，可用上述弱化。现在 $T$ 外只有原右段的低项。在工作行和晚锚点它们乘 $w$ 后都为 $O(\gamma)$。在早锚点 $x$，由 $i\ge u$，
$$
       w(x)|P_i(x)|\lesssim J(a)|P_i(a)|
                 \frac{U_i(x)/U_u(x)}{U_i(a)/U_u(a)}
                                  \lesssim\gamma .
$$
用 (5) 于 $T$ 内的和，便得 (3)。

<a id="representatives"></a>

## 5　让锚点可以预先列出

以上讨论可先给每个锚点留出一组。对该组用一份共同测试的一批标号，所占比例可依赖此前表长。对所有用到的正比值，包括 $U_j/U_i,\ U_i/h,\ J U_i$，取该组上的闭极值区间。要求投影代表处存在满足原式 (1) 和这些区间的证人，使 $J>0$，$S$ 相同，且全部 $P_i$ 仍满足 (4) 所指的主项界，即 [1995 式 (4)](1995_two_basis_choices_for_second_variations_of_anchor_equations.md#main)。这里 $P_i$ 作为固定线性形式出现。上述检验仅关于投影，允许真实参数作系数。

这些条件在该批实际标号上满足。用 [1986 第 2 节](1986_derivatives_at_the_first_endpoint_as_anchor_equations.md#representatives) 的投影分割转移，若无部达门槛，每个锚组能选到一个这样的预选代表。可另取充分大的分辨率，费用指数只需超过 $t$。工作标号无须替换。条件保证原来的比较、低项上界及插值证明仍然成立。只枚举所选代表、测试和下标，无须知道区间和证人的值。$\square$

---

<a id="english"></a>

## Placing anchors when curvature weights and the original order disagree

Use Notes 1995 and 1996. On an original left segment $U_i/h$ decreases strongly between groups and on the right it increases strongly. Start with sufficiently many groups and separation. For any integer $D\ge1$ with $m\ge9D-4$ we can choose indices $T$, one anchor $a_i$ per index in order, and any prescribed fixed number of working groups in the same gap. Let $T_0$ consist of the original left indices anchored before the working groups and right indices anchored after them. Put $q=|T|,q_0=|T_0|$. Then $m-2q+q_0\ge D$. Every $X$ in the body of Note 1995 with $X_1 a_i=0$ for all $i\in T$ satisfies $J|X_1a|\lesssim\gamma$ on the working labels. Interpolation in the $U_i$ for $i\in T_0$ is nonsingular and its coefficients in Section 1 satisfy (4). The anchors can be preselected projection representatives with witnesses to Note 1995, equation (1). Constants do not depend on $\delta$, the list length or resolution.

**Weighted interpolation.** Suppose $|P_i|$ is comparable to $c_i U_i$ with $c_i>0$ fixed. Insert a working row among the ordered anchors and give the rows positive weights $w$. For columns assigned before the working row assume that $wU_i$ increases by at most a fixed factor between any earlier and later row up to and including the working row. For columns assigned after it require a drop by at most a fixed factor from the working row onwards. Then (5) holds.

Indeed in the weighted anchor matrix each inversion removal increases the absolute product by a sufficiently large factor, so the absolute determinant is at least half the absolute diagonal product. Replace any row by the working row. For a product in the new determinant restore the removed row and assign it a new column of ones inserted at the position of the working row. Keeping this column assigned there, sort the other columns over the other rows. This cannot decrease the absolute product because the weights cancel in pair comparisons. Now move the constant column to the working row. If an early anchor was removed this involves only early columns and comparisons up to the working row. The late case uses only the opposite side. Each swap loses at most a fixed factor and the final diagonal has the original product. Cramer's rule gives (5). Applied to the indices in $T_0$ with $w=1/h$ and $P_i=U_i$ it gives (4).

**Two choices.** For $J=0$ take the empty set. Otherwise sort the $JU_i$ against one by Note 1987, Section 2, with a fixed comparison threshold. Since the original separation is much larger there is a new cut, with decreasing entries first and increasing entries last. At most one entry stays in a fixed factor band and may go on either side. Write $s=|S|$, and let $l$ count the indices of $S$ between the original and new cuts. Reverse both orders if needed so these indices lie on the original left and after the new cut. Write $L_0,R_0$ for the original segment lengths, $r$ for the number of right indices in $S$.

If $A=m-s-l\ge D$, take $T=S$ and put the working groups at the new cut. Then $q=s,q_0=s-l$. Write $X_1=\sum_i t_i P_i$ with bounded coefficients. Outside $S$ all terms weighted by $J$ are $O(\gamma)$ at anchors and working labels. At anchors the full sum vanishes, so (5) with $w=J$ applied to the sum over $S$ proves (3).

Otherwise $l>0$ by $3s\le2m+1$ and the dimension hypothesis. Apply Note 1996 to the $l+r$ indices in $S$ after the new cut. With $B=R_0-r$ we have $L_0+2(l+r)-1\le2m-s$ and $2A+B\ge m-s-1+r\ge(m-4)/3$. Since $A\le D-1$ and $m\ge9D-4$, integrality gives $B\ge D$. Take all original left indices and the right indices in $S$, placing work at the original cut. Then $T_0=T$ and $m-q=B$.

For each working label $a$ separately set $u=L_0+1$ and use the weights (6). On the early side through $a$ the left columns decrease by comparison to $U_u$. From $a$ to the late side all right columns are after the new cut and their $JU_i$ drop by at most a fixed factor. Thus (5) applies. All omitted indices are right indices outside $S$. Their weighted values are $O(\gamma)$ at $a$ and late anchors. At an early anchor $x$, $w(x)|P_i(x)|\lesssim J(a)|P_i(a)|$ by $i\ge u$ and comparison of $U_i/U_u$. Apply (5) to the included sum to get (3).

**Representatives.** Reserve one group for each anchor. Take a positive fraction there using a common test, allowing this fraction to depend on the preceding list length. Record the extrema of all positive ratios used, including $U_j/U_i,U_i/h,JU_i$. Require witnesses to (1) of Note 1995 respecting these intervals, with $J>0$, the same $S$, and all $P_i$ still satisfying (4) of that note. This is a bounded-complexity test of the projection with actual parameters as coefficients. Transfer as in Note 1986, Section 2, at a sufficiently large projection resolution. Unless a threshold is met each group gives a preselected representative with the required comparisons and bounds. Only indices, representatives and tests need to be enumerated. $\square$
